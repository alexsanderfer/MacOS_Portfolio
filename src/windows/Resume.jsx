import React, { useState } from 'react';
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { WindowControls } from "#components/index.js";
import { Download, FileText } from "lucide-react";

const Resume = () => {
    const isPt = navigator.language?.startsWith('pt');
    const [currentLang, setCurrentLang] = useState(isPt ? 'PT' : 'EN');

    const toggleLang = () => {
        setCurrentLang(prev => prev === 'PT' ? 'EN' : 'PT');
    };

    const getFileName = (lang) => lang === 'PT' ? 'Curriculo-Alexsander-PT.pdf' : 'Curriculo-Alexsander-EN.pdf';
    const filePath = `/files/${getFileName(currentLang)}`;

    return (
        <>
            <div id="window-header">
                <WindowControls target="resume"/>
                <h2 className="text-sm font-bold">{getFileName(currentLang)}</h2>
                <a href={filePath} download className="cursor-pointer" title="Download">
                    <Download className="size-4" />
                </a>
            </div>

            <div className="p-5 space-y-6 bg-white h-full">
                <div className="flex gap-4">
                    <button
                        onClick={() => setCurrentLang('PT')}
                        className={`flex items-center gap-2 p-3 rounded-lg border ${currentLang === 'PT' ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}
                    >
                        <FileText className="size-6 text-blue-600" />
                        <span className="text-sm font-medium">Português</span>
                    </button>
                    <button
                        onClick={() => setCurrentLang('EN')}
                        className={`flex items-center gap-2 p-3 rounded-lg border ${currentLang === 'EN' ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}
                    >
                        <FileText className="size-6 text-blue-600" />
                        <span className="text-sm font-medium">English</span>
                    </button>
                </div>

                <p className="text-sm text-gray-600">
                    O download será feito na versão {currentLang === 'PT' ? 'em Português' : 'em Inglês'}.
                </p>
            </div>
        </>
    )
}

const ResumeWindow = WindowWrapper(Resume, "resume")
export default ResumeWindow
