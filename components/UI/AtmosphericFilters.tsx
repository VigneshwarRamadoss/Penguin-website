"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function AtmosphericFilters() {
    const { scrollYProgress } = useScroll();

    const frostScale = useTransform(scrollYProgress, [0.4, 0.7, 0.9], [0, 3, 1]);
    const aberrationOffset = useTransform(scrollYProgress, [0, 0.5, 1], [0.05, 0.2, 0.1]); // Extremely subtle

    const springConfig = { damping: 40, stiffness: 150 };
    const smoothFrost = useSpring(frostScale, springConfig);
    const smoothAberration = useSpring(aberrationOffset, springConfig);
    const negativeAberration = useTransform(smoothAberration, (v) => -v);

    return (
        <>
            <svg className="pointer-events-none fixed inset-0 h-0 w-0 opacity-0">
                <defs>
                    {/* Chromatic Aberration Filter */}
                    <filter id="chromatic-aberration">
                        <motion.feOffset in="SourceGraphic" dx={smoothAberration} dy="0" result="red" />
                        <motion.feOffset in="SourceGraphic" dx={negativeAberration} dy="0" result="blue" />
                        <feColorMatrix in="red" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red-only" />
                        <feColorMatrix in="blue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue-only" />
                        <feBlend in="red-only" in2="SourceGraphic" mode="screen" result="red-blend" />
                        <feBlend in="blue-only" in2="red-blend" mode="screen" />
                    </filter>

                    {/* Frost / Distortion Filter */}
                    <filter id="frost-filter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
                        <motion.feDisplacementMap in="SourceGraphic" in2="noise" scale={smoothFrost} xChannelSelector="A" yChannelSelector="A" />
                    </filter>
                </defs>
            </svg>

            {/* The Vignette / Frost Layer */}
            <motion.div
                style={{
                    filter: "url(#chromatic-aberration) url(#frost-filter)",
                    opacity: useTransform(scrollYProgress, [0.3, 0.6], [0, 0.4])
                }}
                className="pointer-events-none fixed inset-0 z-[9998] border-[10vw] border-transparent shadow-[inset_0_0_15vh_rgba(255,255,255,0.1)]"
            />
        </>
    );
}
