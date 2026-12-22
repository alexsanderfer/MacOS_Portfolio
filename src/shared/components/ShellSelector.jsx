import React from 'react';
import { useShell } from '../../context/ShellContext';

const ShellSelector = () => {
    const { currentShell, setCurrentShell } = useShell();

    const shells = [
        { id: 'MacOS', label: 'macOS' },
        { id: 'Windows', label: 'Windows' },
        { id: 'Linux', label: 'Linux' },
        { id: 'Android', label: 'Android' },
        { id: 'iOS', label: 'iOS' }
    ];

    return (
        <div className="fixed top-4 right-4 z-[9999] hidden items-center gap-2 bg-black/80 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-2xl overflow-hidden scale-75 sm:scale-100 origin-top-right">
            <span className="pl-3 pr-1 text-[10px] uppercase tracking-widest text-white/50 font-bold hidden sm:inline">
                Ver como:
            </span>
            <div className="flex gap-1">
                {shells.map((shell) => (
                    <button
                        key={shell.id}
                        onClick={() => setCurrentShell(shell.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                            currentShell === shell.id
                                ? 'bg-white text-black shadow-lg'
                                : 'text-white/70 hover:bg-white/10 hover:text-white'
                        }`}
                    >
                        {shell.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ShellSelector;
