import type { Property, User } from '../data/mockData';
import { MOCK_PROPERTIES, MOCK_USER } from '../data/mockData';

const USERS_KEY = 'estate_hub_users';
const PROPERTIES_KEY = 'estate_hub_properties';
const SESSION_KEY = 'estate_hub_session';

// Initialize storage with mock data if empty
const initializeStorage = () => {
    if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify([MOCK_USER]));
    }
    if (!localStorage.getItem(PROPERTIES_KEY)) {
        localStorage.setItem(PROPERTIES_KEY, JSON.stringify(MOCK_PROPERTIES));
    }
};

initializeStorage();

export const AuthService = {
    register: async (userData: Omit<User, 'id' | 'wishlist' | 'cart' | 'avatar'>): Promise<User> => {
        const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        if (users.find(u => u.email === userData.email)) {
            throw new Error('User already exists');
        }

        const newUser: User = {
            ...userData,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
            wishlist: [],
            cart: [],
            role: userData.role || 'user'
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
        return newUser;
    },

    login: async (email: string): Promise<User> => {
        const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const user = users.find(u => u.email === email);
        if (!user) throw new Error('User not found');

        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        return user;
    },

    logout: () => {
        localStorage.removeItem(SESSION_KEY);
    },

    getCurrentUser: (): User | null => {
        const session = localStorage.getItem(SESSION_KEY);
        return session ? JSON.parse(session) : null;
    },

    updateUser: (user: User) => {
        const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const index = users.findIndex(u => u.email === user.email);
        if (index !== -1) {
            users[index] = user;
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
            localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        }
    }
};

export const PropertyService = {
    getAll: async (): Promise<Property[]> => {
        return JSON.parse(localStorage.getItem(PROPERTIES_KEY) || '[]');
    },

    getById: async (id: string): Promise<Property | null> => {
        const properties: Property[] = JSON.parse(localStorage.getItem(PROPERTIES_KEY) || '[]');
        return properties.find(p => p.id === id) || null;
    },

    add: async (property: Omit<Property, 'id'>): Promise<Property> => {
        const properties: Property[] = JSON.parse(localStorage.getItem(PROPERTIES_KEY) || '[]');
        const newProperty = {
            ...property,
            id: Math.random().toString(36).substr(2, 9)
        };
        properties.push(newProperty);
        localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties));
        return newProperty;
    },

    delete: async (id: string): Promise<void> => {
        const properties: Property[] = JSON.parse(localStorage.getItem(PROPERTIES_KEY) || '[]');
        const filtered = properties.filter(p => p.id !== id);
        localStorage.setItem(PROPERTIES_KEY, JSON.stringify(filtered));
    },

    update: async (id: string, property: Partial<Property>): Promise<Property> => {
        const properties: Property[] = JSON.parse(localStorage.getItem(PROPERTIES_KEY) || '[]');
        const index = properties.findIndex(p => p.id === id);
        if (index === -1) throw new Error('Property not found');

        const updatedProperty = {
            ...properties[index],
            ...property
        };
        properties[index] = updatedProperty;
        localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties));
        return updatedProperty;
    }
};

export const StorageService = {
    uploadImage: async (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }
};
