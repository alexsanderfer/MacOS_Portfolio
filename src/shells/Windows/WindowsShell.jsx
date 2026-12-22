import React, { useState, useEffect } from 'react';
import StartMenu from './components/StartMenu';
import ShellSelector from '../../shared/components/ShellSelector';
import useWindowStore from "#store/Window.jsx";
import { Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos } from "#windows";
import { Home, Introduction } from "#components";

const WindowsShell = () => {
    const { openWindow, closeAll } = useWindowStore();
    const [isStartOpen, setIsStartOpen] = useState(false);
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);

    useEffect(() => {
        closeAll();
    }, []);

    // Mapeamento dos ícones para Windows
    const windowsIcons = {
        finder: 'folder.png',
        contact: 'contact.png',
        terminal: 'terminal.png'
    };

    return (
        <div className="h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 font-sans">
            <ShellSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />
            <div className="absolute inset-0 z-0">
                <div className="h-full w-full bg-[url('/images/wallpaper.png')] bg-cover bg-center opacity-50" />
                <Introduction />
                <Home />
            </div>

            <StartMenu isOpen={isStartOpen} onClose={() => setIsStartOpen(false)} openWindow={openWindow} />

            {/* Render Windows */}
            <Terminal />
            <Safari />
            <Resume />
            <Finder />
            <Photos />
            <Text />
            <Image />
            <Contact />

            {/* Windows Taskbar */}
            <div className="absolute bottom-0 left-0 right-0 h-14 bg-gray-100/60 backdrop-blur-3xl border-t border-white/30 flex items-center justify-center px-4 z-50">
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setIsStartOpen(!isStartOpen)}
                        className={`p-2 rounded-md hover:bg-black/10 transition-all ${isStartOpen ? 'bg-black/10' : ''}`}
                    >
                        <img src="/images/Logo_Windows_11.webp" alt="Start" className="size-8" />
                    </button>

                    <button
                        onClick={() => openWindow('finder')}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white/60 rounded-md text-gray-500 text-sm border border-white/50 hover:bg-white/80 transition-all"
                    >
                        🔍 Pesquisar
                    </button>

                    <button
                        onClick={() => setIsSelectorOpen(true)}
                        className="p-2 rounded-md hover:bg-black/10 transition-all"
                    >
                        <img src="/images/task-view-windows11.png" alt="Switch Shell" className="size-8" />
                    </button>

                    <div className="flex items-center gap-1 mx-2">
                        {['finder', 'contact', 'terminal'].map(appId => (
                            <button key={appId} onClick={() => openWindow(appId)} className="p-2 hover:bg-black/10 rounded-md transition-all group flex flex-col items-center">
                                <img src={`/images/${windowsIcons[appId]}`} alt={appId} className="size-9" />
                                <div className="w-1 h-1 rounded-full bg-gray-700 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Relógio e Bandeja */}
                <div className="absolute right-4 flex items-center gap-3 px-3 py-1 bg-white/30 backdrop-blur-xl rounded-lg text-xs font-medium text-gray-800 border border-white/20">
                    <div className="flex items-center gap-2">
                        <span>📶</span>
                        <span>🔊</span>
                        <span>🔋</span>
                    </div>
                    <div className="flex flex-col items-end border-l border-black/10 pl-2">
                        <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span>{new Date().toLocaleDateString([], { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WindowsShell;
