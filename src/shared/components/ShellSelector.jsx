import React, { useState } from 'react';
import { useShell } from '../../context/ShellContext';
import { Settings } from 'lucide-react';

export const ThemeToggleIcon = ({ onClick }) => (
    <button
        onClick={onClick}
        className="p-2 rounded-md hover:bg-white/20 transition-all text-white/70 hover:text-white"
        title="Trocar tema"
    >
        <Settings size={20} />
    </button>
);

const ShellSelector = ({ isOpen, onClose }) => {
    const { currentShell, setCurrentShell } = useShell();

    const shells = [
        { id: 'MacOS', label: 'macOS' },
        { id: 'Windows', label: 'Windows' },
        { id: 'Linux', label: 'Linux' },
        { id: 'Android', label: 'Android' },
        { id: 'iOS', label: 'iOS' }
    ];

    if (!isOpen) return null;

    return (
        <div className="absolute bottom-20 right-4 z-[9999] flex items-center gap-2 bg-black/80 backdrop-blur-md p-2 rounded-full border border-white/20 shadow-2xl">
            {shells.map((shell) => (
                <button
                    key={shell.id}
                    onClick={() => { setCurrentShell(shell.id); onClose(); }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        currentShell === shell.id
                            ? 'bg-white text-black'
                            : 'text-white/70 hover:bg-white/10'
                    }`}
                >
                    {shell.label}
                </button>
            ))}
        </div>
    );
};

export default ShellSelector;
