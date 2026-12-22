import React from 'react';

const StartMenu = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const apps = ['finder', 'contact', 'terminal'];

    return (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-80 h-96 bg-white/90 backdrop-blur-2xl rounded-2xl border border-white/30 shadow-2xl z-50 p-6">
            <h3 className="text-sm font-semibold text-gray-500 mb-4">Pinned</h3>
            <div className="grid grid-cols-3 gap-4">
                {apps.map(app => (
                    <button key={app} onClick={onClose} className="flex flex-col items-center gap-1 p-2 hover:bg-black/5 rounded-lg">
                        <img src={`/images/${app}.png`} alt={app} className="size-10" />
                        <span className="text-xs capitalize">{app}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default StartMenu;
