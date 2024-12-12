// SelectedObjContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SelectedObjContextType {
    selectedObj: any;
    setSelectedObj: React.Dispatch<React.SetStateAction<any>>;
    handleSelect: any;
}

// Create context with a default value
const SelectedObjContext = createContext<SelectedObjContextType | undefined>(undefined);

// Provider component
export const SelectedObjProvider = ({ children }: { children: ReactNode }) => {
    const [selectedObj, setSelectedObj] = useState<any>(null);

    const handleSelect = (payload: any) => {

        const id = payload.id;
        const key = payload.key;
        const filters: any = payload.segmentFilters;
        const isAnyFilterTrue = Object.values(filters).some(value => value === true);

        let selectedKey = null;
        let selected = null;
        let selectedRow = null;

        let selectedSegments = null;

        if (isAnyFilterTrue) {
            selectedKey = parseInt(key);
        }
        selected = parseInt(id);
        let r: any = payload.data.find((item: any) => item.id === parseInt(id));

        if (r) {
            selectedRow = r;
            selectedSegments = [r]
        }

        setSelectedObj({ selectedKey, selected, selectedRow, selectedSegments });
    };

    return (
        <SelectedObjContext.Provider value={{ selectedObj, setSelectedObj, handleSelect }}>
            {children}
        </SelectedObjContext.Provider>
    );
};

// Custom hook to use the context
export const useSelectedObj = () => {
    const context = useContext(SelectedObjContext);
    if (!context) {
        throw new Error('useSelectedObj must be used within a SelectedObjProvider');
    }
    return context;
};
