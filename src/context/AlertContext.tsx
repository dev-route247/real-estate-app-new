import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface AlertConfig {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

interface AlertContextType {
    confirm: (title: string, message: string) => Promise<boolean>;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [config, setConfig] = useState<AlertConfig | null>(null);

    const confirm = (title: string, message: string): Promise<boolean> => {
        return new Promise((resolve) => {
            setConfig({
                title,
                message,
                onConfirm: () => {
                    setConfig(null);
                    resolve(true);
                },
                onCancel: () => {
                    setConfig(null);
                    resolve(false);
                }
            });
        });
    };

    return (
        <AlertContext.Provider value={{ confirm }}>
            {children}
            <AnimatePresence>
                {config && (
                    <ModernAlert
                        title={config.title}
                        message={config.message}
                        onConfirm={config.onConfirm}
                        onCancel={config.onCancel}
                    />
                )}
            </AnimatePresence>
        </AlertContext.Provider>
    );
};

export const useAlert = () => {
    const context = useContext(AlertContext);
    if (!context) throw new Error('useAlert must be used within AlertProvider');
    return context;
};

const ModernAlert: React.FC<AlertConfig> = ({ title, message, onConfirm, onCancel }) => {
    return (
        <div className="modal-overlay">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onCancel}
                className="absolute inset-0"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.2 }}
                className="modal-content max-w-322"
            >
                {/* Clean Header - No Border */}
                <div className="modal-header relative flex justify-center border-none" style={{ paddingTop: '4px', paddingBottom: '16px' }}>
                    <h2 className="text-xl font-bold">{title}</h2>
                    <button
                        onClick={onCancel}
                        className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg text-text-muted transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body Content - No Border */}
                <div className="modal-body px-10 py-8 text-center border-none">
                    <p className="text-text-main leading-relaxed font-medium opacity-90">
                        {message}
                    </p>
                </div>

                {/* Footer - No Border, Spaced Buttons */}
                <div className="modal-footer px-8 pt-4 pb-8 justify-between gap-0 border-none bg-transparent">
                    <button
                        onClick={onCancel}
                        className="btn btn-secondary px-10 font-bold h-11 min-w-[130px]"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="btn-danger px-10 font-bold h-11 min-w-[130px]"
                    >
                        Delete
                    </button>
                </div>
            </motion.div>
        </div>
    );
};
