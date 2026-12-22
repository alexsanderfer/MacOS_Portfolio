import React, { useState } from 'react';
import {Dock, Home, Navbar, Welcome, StatusBar, HomeIndicator, Notch} from "#components";
import {Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos} from "#windows";
import ShellSelector, { ThemeToggleIcon } from '../../shared/components/ShellSelector';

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
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
                <Dock />
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-2 flex items-center">
                    <ThemeToggleIcon onClick={() => setIsSelectorOpen(!isSelectorOpen)} />
                </div>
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
