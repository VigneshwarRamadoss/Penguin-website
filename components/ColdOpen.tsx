"use client";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ColdOpen() {
    const { scrollY } = useScroll();
    const cueOpacity = useTransform(scrollY, [0, 100], [1, 0]);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover scale-105"
            >
                <source src="/hero/cold-open.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/20" />

            <motion.div
                style={{ opacity: cueOpacity }}
                className="absolute bottom-12 flex flex-col items-center gap-4"
            >
                <span className="text-[10px] tracking-[0.4em] uppercase font-medium">Scroll</span>
                <div className="w-[1px] h-12 bg-white/40" />
            </motion.div>
        </section>
    );
}
