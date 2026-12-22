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
        <section id="introduction" className="flex flex-col items-center justify-center h-screen pointer-events-none">
            <p ref={subTitleRef} className="text-white text-center">
                {renderText("Hey, I'm Alexsander! Full Stack Developer — Seixal, Portugal. Web and Android apps for local businesses.", 'text-2xl sm:text-3xl font-georama', 100)}
            </p>
        </section>
    )
}

export default Introduction
