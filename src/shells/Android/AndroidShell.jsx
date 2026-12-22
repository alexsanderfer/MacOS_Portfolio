import React, { useState } from 'react';
import ShellSelector, { ThemeToggleIcon } from '../../shared/components/ShellSelector';
import useWindowStore from "#store/Window.jsx";
import { Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos } from "#windows";

const AndroidShell = () => {
    const { openWindow } = useWindowStore();
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);

    return (
        <div className="h-screen w-screen overflow-hidden bg-gray-900 text-white font-sans flex flex-col relative">
            <ShellSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />

            {/* Barra de Status */}
            <div className="h-8 flex justify-between items-center px-4 text-xs font-semibold z-10">
                <span>9:41</span>
                <span>📶 🔋</span>
            </div>

            {/* Ecrã Inicial */}
            <div className="flex-1 p-6 grid grid-cols-4 gap-4 content-start z-10">
                {['finder', 'contact', 'terminal', 'photos'].map(appId => (
                    <button key={appId} onClick={() => openWindow(appId)} className="flex flex-col items-center gap-1">
                        <div className="size-16 rounded-2xl bg-gray-800 flex items-center justify-center shadow-lg border border-white/10 hover:scale-105 transition-all">
                            <img src={`/images/${appId}.png`} alt={appId} className="size-10" />
                        </div>
                        <span className="text-xs capitalize">{appId}</span>
                    </button>
                ))}
            </div>

            {/* Dock */}
            <div className="h-24 mx-6 mb-6 bg-gray-800/80 backdrop-blur-md rounded-[32px] flex items-center justify-around px-6 z-10">
                {['finder', 'contact', 'terminal'].map(appId => (
                    <button key={appId} onClick={() => openWindow(appId)}>
                        <img src={`/images/${appId}.png`} alt={appId} className="size-14" />
                    </button>
                ))}
                <ThemeToggleIcon onClick={() => setIsSelectorOpen(!isSelectorOpen)} />
            </div>

            {/* Render Windows (Full Screen) */}
            <div className="absolute inset-0 z-50">
                <Terminal />
                <Safari />
                <Resume />
                <Finder />
                <Photos />
                <Text />
                <Image />
                <Contact />
            </div>
        </div>
    );
};

export default AndroidShell;
