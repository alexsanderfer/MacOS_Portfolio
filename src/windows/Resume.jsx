import React, {useState} from 'react';
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import useWindowStore from "#store/Window.jsx";

const RESUME_PT = "curriculo-alexsander-pt.pdf";
const RESUME_EN = "curriculo-alexsander-en.pdf";

function Resume() {
    const [pdfFile, setPdfFile] = useState(() => {
        // Default: Portuguese version if browser language starts with 'pt', else English.
        return navigator.language?.startsWith('pt') ? RESUME_PT : RESUME_EN;
    });

    const fileType = pdfFile.endsWith('.pdf') ? 'pdf' : null;

    return (
        <>
            <div id="window-header">
                <WindowControls target="resume"/>
                <h2>{pdfFile === RESUME_PT ? 'Curriculo-Alexsander-PT.pdf' : 'Curriculo-Alexsander-EN.pdf'}</h2>
            </div>

            <div className="p-5 space-y-6 bg.white">

                {fileType && (
                    <div className="w-full">
                        <img src={pdfFile} alt={pdfFile} className="w-full h-auto rounded" />
                    </div>
                )}

                {pdfFile !== RESUME_PT && !pdfFile.startsWith(RESUME_PT) && (
                    <button
                        onClick={() => setPdfFile(pdfFile)}
                        className="rounded border border-gray-300 px-3 py-1 text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                        Alternar versão
                    </button>
                )}

                {[RESUME_PT, RESUME_EN].find(version => version === pdfFile || (version === RESUME_PT && pdfFile === RESUME_EN)) && (
                    <p className="text-xs text-muted-foreground">Selecione manualmente a outra versão</p>
                )}

            </div>
        </>
    );
}

const Text = () => {
    const {windows} = useWindowStore()
    const data = windows.txtfile?.data

    if (!data) return null

    const {name, image, subtitle, description} = data

    return (
        <>
            <div id="window-header">
                <WindowControls target="txtfile"/>
                <h2>{name}</h2>
            </div>

            <div className="p-5 space-y-6 bg.white">

                {image ? (
                    <div className="w-full">
                        <img src={image} alt={name} className="w-full h-auto rounded"/>
                    </div>
                ) : null}

                {subtitle ? (
                    <h3 className="text-lg font-semibold">{subtitle}</h3>
                ) : null}

                {Array.isArray(description) && description.length > 0 ? (
                    <div className="space-y-3 leading-relaxed text-base text-gray-800">
                        {description.map((para, index) => (
                            <p key={index}>{para}</p>
                        ))}
                    </div>
                ) : null}
            </div>
        </>
    )
}

const TextWindow = WindowWrapper(Text, "txtfile")

export default TextWindow