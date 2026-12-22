import React, {useRef} from 'react'
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

const FONT_WEIGHTS = {
    subtitle: {min: 100, max: 400, default: 100},
}

const renderText = (text, className, baseWeight = 400) => {
    return [...text].map((char, i) =>
        <span
            key={i}
            className={className}
            style={{fontVariationSettings: `'wght' ${baseWeight}`}}
        >
            {char === " " ? "\u00A0" : char}
        </span>)
}

const setupTextHover = (container, type) => {
    if (!container) return () => {
    };

    const letters = container.querySelectorAll("span");
    const {min, max, default: base} = FONT_WEIGHTS[type]

    const animateLetter = (letter, weight, duration = 0.25) => {
        return gsap.to(letter, {
            duration,
            ease: "power2.out",
            fontVariationSettings: `'wght' ${weight}`
        });
    }

    const handleMouseMove = (e) => {
        const {left} = container.getBoundingClientRect();
        const mouseX = e.clientX - left

        letters.forEach((letter) => {
            const {left: l, width: w} = letter.getBoundingClientRect();
            const distance = Math.abs(mouseX - (l - left + w / 2));
            const intensity = Math.exp(-(distance ** 2) / 20000);

            animateLetter(letter, min + (max - min) * intensity)
        })
    }

    const handleMouseLeave = () => letters.forEach((letter) => animateLetter(
        letter, base, 0.3
    ))

    container.addEventListener("mousemove", handleMouseMove)
    container.addEventListener("mousemove", handleMouseLeave)

    return () => {
        container.removeEventListener("mousemove", handleMouseMove)
        container.removeEventListener("mousemove", handleMouseLeave)
    }
}

function Introduction() {
    const subTitleRef = useRef(null);

    useGSAP(() => {
        const subtitleCleanUp = setupTextHover(subTitleRef.current, 'subtitle');

        return () => {
            subtitleCleanUp()
        }
    }, [])

    return (
        <section id="introduction" className="flex flex-col items-center justify-center w-full h-full pointer-events-none">
            <h1 className="text-4xl font-bold text-white mb-2">Alexsander</h1>
            <h2 className="text-2xl text-gray-300 mb-6">Full Stack Developer</h2>
            <p ref={subTitleRef} className="text-white text-center mb-8 max-w-lg">
                {renderText("Seixal, Portugal. Web and Android apps for local businesses.", 'text-lg font-georama', 100)}
            </p>
            <div className="flex gap-4 pointer-events-auto">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">View Projects</button>
                <a href="/files/curriculo-alexsander-pt.pdf" download className="px-6 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition">Download CV</a>
            </div>
        </section>
    )
}

export default Introduction
