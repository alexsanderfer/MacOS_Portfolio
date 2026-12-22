import React, { useState, useEffect } from 'react';
import {Dock, Home, Navbar, Welcome, StatusBar, HomeIndicator, Notch} from "#components";
import {Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos} from "#windows";
import ShellSelector, { ThemeToggleIcon } from '../../shared/components/ShellSelector';
import useWindowStore from "#store/Window.jsx";

const MacOSShell = () => {
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const { closeAll } = useWindowStore();

    useEffect(() => {
        closeAll();
    }, []);

    return (
        <main className="relative h-screen w-screen overflow-hidden">
            <Notch/>
            <StatusBar/>
            <Navbar/>
            <Welcome/>
            <Home/>

            {/* Dock integrado */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 bg-white/20 backdrop-blur-md rounded-2xl p-2 flex items-center gap-2">
                <Dock />
                <div className="w-px h-12 bg-white/20" />
                <button className="p-2 hover:bg-white/10 rounded-xl transition-all" onClick={() => setIsSelectorOpen(!isSelectorOpen)}>
                     <img src="/icons/mode.svg" alt="Settings" className="size-10" />
                </button>
            </div>

            <ShellSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />

            <Terminal/>
            <Safari/>
            <Resume/>
            <Finder/>
            <Photos/>

            <Text/>
            <Image/>

            <Contact/>

            <HomeIndicator/>
        </main>
    );
};

export default MacOSShell;
