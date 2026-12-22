import React, { useState } from 'react';
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { WindowControls } from "#components/index.js";
import { Download, FileText } from "lucide-react";

const Resume = () => {
    const isPt = typeof navigator !== 'undefined' && navigator.language?.startsWith('pt');
    const [currentLang, setCurrentLang] = useState(localStorage.getItem('cv-lang') || (isPt ? 'PT' : 'EN'));

    const getFileName = (lang) => lang === 'PT' ? 'curriculo-alexsander-pt.pdf' : 'curriculo-alexsander-en.pdf';
    const filePath = `/files/${getFileName(currentLang)}`;

    const handleLangChange = (lang) => {
        setCurrentLang(lang);
        localStorage.setItem('cv-lang', lang);
    }

    return (
        <>
            <div id="window-header" className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
                <div className="flex items-center">
                    <WindowControls target="resume"/>
                </div>
                <h2 className="text-sm font-bold truncate flex-1 px-4 text-center">{getFileName(currentLang)}</h2>
                <a href={filePath} download className="cursor-pointer px-2 flex items-center gap-1 bg-blue-600 text-white rounded p-1" title="Download CV">
                    <Download className="size-4" />
                    <span className="text-xs">Download CV</span>
                </a>
            </div>

            <div className="p-5 space-y-6 bg-white h-full flex flex-col">
                <div className="flex gap-4">
                    <a
                        href={`/files/${getFileName('PT')}`}
                        download
                        className={`flex flex-1 flex-col items-center gap-2 p-4 rounded-lg border ${currentLang === 'PT' ? 'bg-blue-50 border-blue-200' : 'bg-gray-100 border-gray-300'}`}
                        onClick={() => handleLangChange('PT')}
                    >
                        <FileText className="size-8 text-blue-800" />
                        <span className="text-sm font-bold text-gray-900">Português</span>
                    </a>
                    <a
                        href={`/files/${getFileName('EN')}`}
                        download
                        className={`flex flex-1 flex-col items-center gap-2 p-4 rounded-lg border ${currentLang === 'EN' ? 'bg-blue-50 border-blue-200' : 'bg-gray-100 border-gray-300'}`}
                        onClick={() => handleLangChange('EN')}
                    >
                        <FileText className="size-8 text-blue-800" />
                        <span className="text-sm font-bold text-gray-900">English</span>
                    </a>
                </div>

                <p className="text-sm text-gray-600">
                    {currentLang === 'PT' ? 'Versão de download: ' : 'Download version: '}
                    <strong>{currentLang === 'PT' ? 'Português' : 'English'}</strong>
                </p>
            </div>
        </>
    )
}

const ResumeWindow = WindowWrapper(Resume, "resume")
export default ResumeWindow
