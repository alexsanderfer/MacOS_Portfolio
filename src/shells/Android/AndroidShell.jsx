import React from 'react';
import ShellSelector from '../../shared/components/ShellSelector';

const AndroidShell = () => {
    const apps = ['finder', 'contact', 'terminal'];

    return (
        <div className="h-screen w-screen overflow-hidden bg-[#F0F4F9] font-sans flex flex-col">
            <ShellSelector />
            {/* Android Wallpaper/Theme (Simplified Material You) */}
            <div className="flex-1 p-6 grid grid-cols-4 gap-6 pt-12">
                {apps.map(appId => (
                    <button key={appId} className="flex flex-col items-center gap-2">
                        <div className="size-16 rounded-3xl bg-blue-100 flex items-center justify-center shadow-lg">
                            <img src={`/images/${appId}.png`} alt={appId} className="size-10" />
                        </div>
                        <span className="text-xs text-gray-700 capitalize">{appId}</span>
                    </button>
                ))}
            </div>

            {/* Android Dock */}
            <div className="h-28 mx-4 mb-8 bg-white/60 backdrop-blur-md rounded-[32px] flex items-center justify-around px-6">
                 {apps.map(appId => (
                    <img key={appId} src={`/images/${appId}.png`} alt={appId} className="size-14 rounded-2xl" />
                ))}
            </div>
        </div>
    );
};

export default AndroidShell;
