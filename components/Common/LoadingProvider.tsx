'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import Loading from './Loading';

interface LoadingContextType {
    isLoading: boolean;
    setLoading: (loading: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const useLoading = () => {
    const context = useContext(LoadingContext);
    if (!context) {
        throw new Error('useLoading must be used within a LoadingProvider');
    }
    return context;
};

interface LoadingProviderProps {
    children: ReactNode;
}

export default function LoadingProvider({ children }: LoadingProviderProps) {
    const [isLoading, setIsLoading] = useState(false);

    // Custom loading function for manual control
    const setLoading = (loading: boolean) => {
        setIsLoading(loading);
    };

    return (
        <LoadingContext.Provider value={{ isLoading, setLoading }}>
            {isLoading && (
                <div className="fixed inset-0 z-50 bg-white">
                    <Loading />
                </div>
            )}
            {children}
        </LoadingContext.Provider>
    );
}
