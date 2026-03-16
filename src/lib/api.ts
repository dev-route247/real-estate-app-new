import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut,
    updateProfile as updateFirebaseProfile
} from 'firebase/auth';
import { 
    collection, 
    doc, 
    getDoc, 
    getDocs, 
    setDoc,
    addDoc, 
    deleteDoc, 
    updateDoc 
} from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { auth, db, storage } from './firebase';
import type { Property, User } from '../data/mockData';

const SESSION_KEY = 'estate_hub_session';

export const AuthService = {
    register: async (userData: Omit<User, 'id' | 'wishlist' | 'cart' | 'avatar'>): Promise<User> => {
        const password = 'temporaryPassword123!'; // Real apps would take a password from a registration form
        const userCredential = await createUserWithEmailAndPassword(auth, userData.email, password);
        const firebaseUser = userCredential.user;

        const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`;
        
        await updateFirebaseProfile(firebaseUser, {
            displayName: userData.name,
            photoURL: avatar
        });

        const newUser: User = {
            name: userData.name,
            email: userData.email,
            avatar,
            wishlist: [],
            cart: [],
            role: userData.role || 'user'
        };

        // Create user profile in Firestore
        await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
        
        localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
        return newUser;
    },

    login: async (email: string): Promise<User> => {
        const password = 'temporaryPassword123!'; // Real apps would take a password from a login form
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        
        if (!userDoc.exists()) {
             throw new Error('User profile not found in database');
        }

        const user = userDoc.data() as User;
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        return user;
    },

    logout: async () => {
        await signOut(auth);
        localStorage.removeItem(SESSION_KEY);
    },

    getCurrentUser: (): User | null => {
        const session = localStorage.getItem(SESSION_KEY);
        return session ? JSON.parse(session) : null;
    },

    updateUser: async (user: User) => {
        if (!auth.currentUser) return;
        
        await setDoc(doc(db, 'users', auth.currentUser.uid), user, { merge: true });
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
};

export const PropertyService = {
    getAll: async (): Promise<Property[]> => {
        const querySnapshot = await getDocs(collection(db, 'properties'));
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Property));
    },

    getById: async (id: string): Promise<Property | null> => {
        const docRef = doc(db, 'properties', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Property;
        }
        return null;
    },

    add: async (property: Omit<Property, 'id'>): Promise<Property> => {
        const docRef = await addDoc(collection(db, 'properties'), property);
        return { id: docRef.id, ...property } as Property;
    },

    delete: async (id: string): Promise<void> => {
        await deleteDoc(doc(db, 'properties', id));
    },

    update: async (id: string, property: Partial<Property>): Promise<Property> => {
        const docRef = doc(db, 'properties', id);
        await updateDoc(docRef, property);
        
        // Return updated property (this implies another fetch or local merge, assuming local merge for simplicity here)
        const updatedPropSnap = await getDoc(docRef);
        return { id: updatedPropSnap.id, ...updatedPropSnap.data() } as Property;
    }
};

export const StorageService = {
    uploadImage: async (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = async () => {
                try {
                    const base64String = reader.result as string;
                    const storageRef = ref(storage, `images/${Date.now()}_${file.name}`);
                    await uploadString(storageRef, base64String, 'data_url');
                    const downloadURL = await getDownloadURL(storageRef);
                    resolve(downloadURL);
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }
};
