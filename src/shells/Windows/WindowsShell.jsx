import React, { useState } from 'react';
import StartMenu from './components/StartMenu';
import { useShell } from '../../context/ShellContext';
import ShellSelector from '../../shared/components/ShellSelector';
import useWindowStore from "#store/Window.jsx";
import { Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos } from "#windows";

const WindowsShell = () => {
    const { openWindow } = useWindowStore();
    const [isStartOpen, setIsStartOpen] = useState(false);
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);

    // Mapeamento dos novos ícones para Windows
    const windowsIcons = {
        finder: 'folders.png',
        contact: 'peoples.png',
        terminal: 'terminal-windows.png'
    };

    return (
        <div className="h-screen w-screen overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 font-sans">
            <ShellSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />
            <div className="absolute inset-0 z-0">
                <div className="h-full w-full bg-[url('/images/wallpaper.png')] bg-cover bg-center opacity-50" />
            </div>

            <StartMenu isOpen={isStartOpen} onClose={() => setIsStartOpen(false)} />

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
            <div className="absolute bottom-0 left-0 right-0 h-14 bg-black/20 backdrop-blur-md flex items-center justify-center px-4 z-50">
                <div className="flex items-center gap-1 bg-[#E4E4E4]/80 backdrop-blur-xl border border-white/40 rounded-xl px-2 py-1 shadow-lg">
                    <button
                        onClick={() => setIsStartOpen(!isStartOpen)}
                        className={`p-2 rounded-md transition-all ${isStartOpen ? 'bg-black/10' : 'hover:bg-black/10'}`}
                    >
                        <img src="/images/Logo_Windows_11.webp" alt="Start" className="size-6" />
                    </button>

                    {/* Pesquisar Placeholder */}
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/60 rounded-md text-gray-500 text-sm">
                         Pesquisar
                    </div>

                    {/* Seletor de Sistema */}
                    <button
                        onClick={() => setIsSelectorOpen(!isSelectorOpen)}
                        className="p-2 hover:bg-black/10 rounded-md transition-all"
                        title="Alterar sistema"
                    >
                        <img src="/images/task-view-windows11.png" alt="Sistema" className="size-8" />
                    </button>

                    <div className="w-px h-8 bg-black/10 mx-1" />

                    <div className="flex items-center gap-2">
                        {['finder', 'contact', 'terminal'].map(appId => (
                            <button key={appId} onClick={() => openWindow(appId)} className="p-2 hover:bg-black/10 rounded-md">
                                <img src={`/images/${windowsIcons[appId]}`} alt={appId} className="size-8" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Relógio */}
                <div className="absolute right-4 px-3 py-1 bg-black/10 rounded-lg text-xs font-medium text-black/80">
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </div>
    );
};

export default WindowsShell;
