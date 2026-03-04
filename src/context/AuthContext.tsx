import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../data/mockData';
import { AuthService } from '../lib/api';

interface AuthContextType {
    user: User | null;
    login: (email: string) => Promise<void>;
    register: (userData: Omit<User, 'id' | 'wishlist' | 'cart' | 'avatar'>) => Promise<void>;
    logout: () => void;
    updateUser: (user: User) => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const currentUser = AuthService.getCurrentUser();
        setUser(currentUser);
        setIsLoading(false);
    }, []);

    const login = async (email: string) => {
        const loggedInUser = await AuthService.login(email);
        setUser(loggedInUser);
    };

    const register = async (userData: Omit<User, 'id' | 'wishlist' | 'cart' | 'avatar'>) => {
        const newUser = await AuthService.register(userData);
        setUser(newUser);
    };

    const logout = () => {
        AuthService.logout();
        setUser(null);
    };

    const updateUser = (updatedUser: User) => {
        AuthService.updateUser(updatedUser);
        setUser(updatedUser);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, updateUser, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
