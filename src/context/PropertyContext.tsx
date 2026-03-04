import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Property } from '../data/mockData';
import { PropertyService } from '../lib/api';

interface PropertyContextType {
    properties: Property[];
    addProperty: (property: Omit<Property, 'id'>) => Promise<void>;
    updateProperty: (id: string, property: Partial<Property>) => Promise<Property>;
    deleteProperty: (id: string) => Promise<void>;
    isLoading: boolean;
    refreshProperties: () => Promise<void>;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [properties, setProperties] = useState<Property[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const refreshProperties = async () => {
        setIsLoading(true);
        const data = await PropertyService.getAll();
        setProperties(data);
        setIsLoading(false);
    };

    useEffect(() => {
        refreshProperties();
    }, []);

    const addProperty = async (property: Omit<Property, 'id'>) => {
        await PropertyService.add(property);
        await refreshProperties();
    };

    const updateProperty = async (id: string, property: Partial<Property>) => {
        const updated = await PropertyService.update(id, property);
        await refreshProperties();
        return updated;
    };

    const deleteProperty = async (id: string) => {
        await PropertyService.delete(id);
        await refreshProperties();
    };

    return (
        <PropertyContext.Provider value={{ properties, addProperty, updateProperty, deleteProperty, isLoading, refreshProperties }}>
            {children}
        </PropertyContext.Provider>
    );
};

export const useProperties = () => {
    const context = useContext(PropertyContext);
    if (context === undefined) {
        throw new Error('useProperties must be used within a PropertyProvider');
    }
    return context;
};
