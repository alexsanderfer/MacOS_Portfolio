import React, { useState } from 'react';
import {Dock, Home, Navbar, Welcome, StatusBar, HomeIndicator, Notch} from "#components";
import {Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos} from "#windows";
import ShellSelector from '../../shared/components/ShellSelector';

const MacOSShell = () => {
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);

    return (
        <main>
            <Notch/>
            <StatusBar/>
            <Navbar/>
            <Welcome/>
            <Home/>

            {/* Dock integrado */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-2xl p-2">
                <Dock />
                <div className="w-px h-8 bg-white/20" />
                <button className="p-2 hover:bg-white/10 rounded-xl transition-all" onClick={() => setIsSelectorOpen(!isSelectorOpen)}>
                     <img src="/images/settings.png" alt="Settings" className="size-8" />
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
