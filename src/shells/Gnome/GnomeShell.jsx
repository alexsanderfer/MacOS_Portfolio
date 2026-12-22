import React, { useState, useEffect } from 'react';
import ShellSelector, { ThemeToggleIcon } from '../../shared/components/ShellSelector';
import useWindowStore from "#store/Window.jsx";
import { Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos } from "#windows";
import { Home, Introduction } from "#components";

const GnomeShell = () => {
    const { openWindow, closeAll } = useWindowStore();
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const apps = ['finder', 'contact', 'terminal'];

    useEffect(() => {
        closeAll();
    }, []);

    return (
        <div className="h-screen w-screen overflow-hidden bg-[#241f31] text-gray-100 font-sans flex flex-col">
            <ShellSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />

            {/* Render Windows */}
            <Terminal />
            <Safari />
            <Resume />
            <Finder />
            <Photos />
            <Text />
            <Image />
            <Contact />

            {/* Top Bar */}
            <div className="h-8 bg-black/30 flex items-center justify-between px-4 text-sm z-50 text-gray-200">
                 <div className="font-bold cursor-pointer hover:text-white" onClick={() => openWindow('finder')}>Atividades</div>
                <div>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>

            {/* Desktop Area */}
            <div className="flex-1 relative overflow-hidden">
                <Introduction />
                <Home />
            </div>

            {/* GNOME Dock (Dash to Dock) */}
            <div className="flex-none mb-4 mx-auto bg-black/40 backdrop-blur-md rounded-2xl p-2 flex gap-4 items-center z-50">
                 {apps.map(appId => (
                    <button key={appId} onClick={() => openWindow(appId)} className="hover:bg-white/10 rounded-lg p-1">
                        <img src={`/images/${appId}.png`} alt={appId} className="size-12" />
                    </button>
                ))}
                <div className="w-px h-8 bg-white/20 mx-2" />
                <ThemeToggleIcon onClick={() => setIsSelectorOpen(!isSelectorOpen)} />
            </div>
        </div>
    );
};

export default GnomeShell;
