import React, { Suspense, lazy } from 'react';
import { ShellProvider, useShell } from './context/ShellContext';
import ShellSelector from './shared/components/ShellSelector';
import { Draggable } from "gsap/Draggable";
import gsap from "gsap";

gsap.registerPlugin(Draggable);

const MacOSShell = lazy(() => import('./shells/MacOS/MacOSShell'));
const WindowsShell = lazy(() => import('./shells/Windows/WindowsShell'));
const AndroidShell = lazy(() => import('./shells/Android/AndroidShell'));
const GnomeShell = lazy(() => import('./shells/Gnome/GnomeShell'));

const ShellSwitcher = () => {
    const { currentShell } = useShell();

    const renderShell = () => {
        switch (currentShell) {
            case 'MacOS':
                return <MacOSShell />;
            case 'Windows':
                return <WindowsShell />;
            case 'Android':
                return <AndroidShell />;
            case 'Linux':
                return <GnomeShell />;
            default:
                return <MacOSShell />;
        }
    };


    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center bg-black text-white">A carregar interface...</div>}>
            <ShellSelector />
            {renderShell()}
        </Suspense>
    );
};

function App() {
    return (
        <ShellProvider>
            <ShellSwitcher />
        </ShellProvider>
    );
}

export default App;
