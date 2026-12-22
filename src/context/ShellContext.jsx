import React, { createContext, useState, useContext, useEffect } from 'react';

const ShellContext = createContext();

export const ShellProvider = ({ children }) => {
    const [currentShell, setCurrentShell] = useState(() => {
        const saved = localStorage.getItem('portfolio-shell');
        if (saved) return saved;

        // Default to MacOS for now until other shells are fully verified
        return 'MacOS';

        /*
        const ua = navigator.userAgent.toLowerCase();
        if (ua.includes('android')) return 'Android';
        if (ua.includes('iphone') || ua.includes('ipad')) return 'iOS';
        if (ua.includes('win')) return 'Windows';
        if (ua.includes('linux')) return 'Linux';
        return 'MacOS';
        */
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
