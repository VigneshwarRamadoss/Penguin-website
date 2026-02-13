"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function DriftPinned() {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    const hazeOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.4, 0.6]);
    const text01Opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.4], [0, 1, 0]);
    const text02Opacity = useTransform(scrollYProgress, [0.6, 0.8, 0.9], [0, 1, 0]);

    return (
        <section ref={container} className="relative h-[300vh]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <Image
                    src="/drift/great-drift.jpg"
                    alt="The Great Drift"
                    fill
                    className="object-cover"
                />

                {/* Haze Overlay */}
                <motion.div
                    style={{ opacity: hazeOpacity }}
                    className="absolute inset-0 bg-white/20 backdrop-blur-sm transition-colors"
                />

                {/* Narrative Layers */}
                <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                    <motion.p
                        style={{ opacity: text01Opacity }}
                        className="text-xl md:text-2xl tracking-[0.3em] font-light uppercase"
                    >
                        EVEN IF NOTHING MATTERS…
                    </motion.p>
                    <motion.p
                        style={{ opacity: text02Opacity }}
                        className="absolute text-xl md:text-2xl tracking-[0.3em] font-light uppercase"
                    >
                        …HE MOVES.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
