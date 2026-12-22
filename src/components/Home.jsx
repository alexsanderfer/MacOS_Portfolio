import React from 'react'
import {locations} from "#constants/index.js";
import clsx from "clsx";
import {useGSAP} from "@gsap/react";
import {Draggable} from "gsap/Draggable";
import useWindowStore from "#store/Window.jsx";
import useLocationStore from "#store/Location.jsx";

const projects = locations.work?.children ?? [];

const Home = () => {
    const {setActiveLocation} = useLocationStore()
    const {openWindow} = useWindowStore()

    const handleFolderClick = (project) => {
        setActiveLocation(project)
        openWindow("finder")
    }

    useGSAP(() => {
        // GSAP animation
        Draggable.create(".folder")
    }, []);


    return (
        <section id="home" className="p-8 grid grid-cols-6 gap-6">
            {projects.map((project) => (
                <div
                    key={project.id}
                    className="flex flex-col items-center gap-2 cursor-pointer group"
                    onClick={() => handleFolderClick(project)}
                >
                    <img src="/images/folder.png" alt={project.name} className="size-16 group-hover:opacity-80 transition-opacity" />
                    <p className="text-white text-sm text-center bg-black/10 px-2 py-0.5 rounded">{project.name}</p>
                </div>
            ))}

            {/* Ícone de Reciclagem */}
            <div className="flex flex-col items-center gap-2 cursor-pointer group">
                 <img src="/images/trash.png" alt="Recycle Bin" className="size-16 group-hover:opacity-80 transition-opacity" />
                 <p className="text-white text-sm text-center bg-black/10 px-2 py-0.5 rounded">Recycle Bin</p>
            </div>
        </section>
    )
}

export default Home
