import React from 'react';

const StartMenu = ({ isOpen, onClose, openWindow }) => {
    if (!isOpen) return null;

    const apps = [
        { id: 'finder', name: 'File Explorer', icon: 'folder.png' },
        { id: 'contact', name: 'People', icon: 'contact.png' },
        { id: 'terminal', name: 'Terminal', icon: 'terminal.png' },
        { id: 'safari', name: 'Browser', icon: 'safari.png' },
        { id: 'photos', name: 'Photos', icon: 'photos.png' }
    ];

    const handleAppClick = (appId) => {
        openWindow(appId);
        onClose();
    };

    return (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[400px] h-[450px] bg-gray-50/90 backdrop-blur-3xl rounded-2xl border border-white/50 shadow-2xl z-50 p-6 flex flex-col">
            <div className="relative mb-6">
                <input type="text" placeholder="🔍 Pesquisar" className="w-full bg-white/70 rounded-md py-2 px-3 text-sm border border-white/50" />
            </div>

            <h3 className="text-sm font-semibold text-gray-700 mb-4">Pinned apps</h3>
            <div className="grid grid-cols-4 gap-4">
                {apps.map(app => (
                    <button key={app.id} onClick={() => handleAppClick(app.id)} className="flex flex-col items-center gap-1 p-2 hover:bg-black/5 rounded-lg transition-all">
                        <img src={`/images/${app.icon}`} alt={app.name} className="size-10" />
                        <span className="text-xs text-gray-700 text-center">{app.name}</span>
                    </button>
                ))}
            </div>

            <div className="mt-auto pt-6 border-t border-gray-200/50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <img src="/images/eu.jpeg" alt="User" className="size-8 rounded-full object-cover" />
                    <span className="text-sm font-medium">Alexsander</span>
                </div>
                <button className="text-sm hover:bg-gray-200 p-2 rounded">⏻</button>
            </div>
        </div>
    );
};

export default StartMenu;
