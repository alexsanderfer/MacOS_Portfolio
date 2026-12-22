import React from 'react';
import ShellSelector from '../../shared/components/ShellSelector';

const GnomeShell = () => {
    return (
        <div className="h-screen w-screen overflow-hidden bg-[#241f31] text-white font-sans flex flex-col">
            <ShellSelector />
            {/* Top Bar */}
            <div className="h-8 bg-black/30 flex items-center justify-between px-4 text-sm z-50">
                <div className="font-bold">Atividades</div>
                <div>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>

            {/* Desktop Area */}
            <div className="flex-1 flex items-center justify-center">
                {/* Apps Grid Placeholder */}
                <div className="grid grid-cols-4 gap-8">
                     {['finder', 'contact', 'terminal'].map(appId => (
                        <div key={appId} className="size-24 rounded-2xl bg-white/10 flex items-center justify-center">
                            <img src={`/images/${appId}.png`} alt={appId} className="size-16" />
                        </div>
                    ))}
                </div>
            </div>

            {/* GNOME Dock (Dash to Dock) */}
            <div className="mb-4 mx-auto bg-black/40 backdrop-blur-md rounded-2xl p-2 flex gap-4">
                 {['finder', 'contact', 'terminal'].map(appId => (
                    <img key={appId} src={`/images/${appId}.png`} alt={appId} className="size-12" />
                ))}
            </div>
        </div>
    );
};

export default GnomeShell;
