import React, { createContext, useState, useContext, useEffect } from 'react';

const ShellContext = createContext();

export const ShellProvider = ({ children }) => {
    const [currentShell, setCurrentShell] = useState(() => {
        return localStorage.getItem('portfolio-shell') || 'MacOS';
    });

    useEffect(() => {
        localStorage.setItem('portfolio-shell', currentShell);
    }, [currentShell]);

    return (
        <ShellContext.Provider value={{ currentShell, setCurrentShell }}>
            {children}
        </ShellContext.Provider>
    );
};

export const useShell = () => useContext(ShellContext);
