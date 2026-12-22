import React, { useState, useEffect } from 'react';
import ShellSelector, { ThemeToggleIcon } from '../../shared/components/ShellSelector';
import useWindowStore from "#store/Window.jsx";
import { Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos } from "#windows";
import { Home, Introduction } from "#components";

const AndroidShell = () => {
    const { openWindow, closeAll } = useWindowStore();
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);

    useEffect(() => {
        closeAll();
    }, []);

    return (
        <div className="h-screen w-screen overflow-hidden bg-[url('/images/wallpaper.png')] bg-cover text-white font-sans flex flex-col relative">
            <ShellSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />

            {/* Barra de Status */}
            <div className="h-8 flex justify-between items-center px-4 text-xs font-semibold z-10 bg-black/20">
                <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <span>📶 🔋</span>
            </div>

            {/* Ecrã Inicial */}
            <div className="flex-1 relative">
                <Introduction />
                <Home />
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

            {/* Render Windows */}
            <Terminal />
            <Safari />
            <Resume />
            <Finder />
            <Photos />
            <Text />
            <Image />
            <Contact />
        </div>
    );
};

export default AndroidShell;
