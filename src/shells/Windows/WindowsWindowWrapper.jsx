import React, { useLayoutEffect, useRef } from 'react';
import useWindowStore from "#store/Window.jsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

const WindowsWindowWrapper = (Component, windowKey) => {
    const Wrapper = (props) => {
        const { focusWindow, closeWindow, windows } = useWindowStore();
        const { isOpen, zIndex } = windows[windowKey];
        const ref = useRef(null);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen) return;
            el.style.display = "block";
        }, [isOpen]);

        useGSAP(() => {
            const el = ref.current;
            if (!el) return;
            const [instance] = Draggable.create(el, {
                onPress: () => focusWindow(windowKey),
                type: "x,y",
                bounds: window,
                force3D: true
            });
            return () => instance.kill();
        }, []);

        useLayoutEffect(() => {
            if (ref.current) ref.current.style.display = isOpen ? "block" : "none";
        }, [isOpen]);

        return (
            <section
                ref={ref}
                className="absolute bg-white/80 backdrop-blur-2xl rounded-lg border border-white/50 shadow-2xl overflow-hidden"
                style={{ zIndex, width: '600px', height: '400px', top: '100px', left: '100px' }}
            >
                <Component {...props} />
            </section>
        );
    };
    return Wrapper;
};

export default WindowsWindowWrapper;
