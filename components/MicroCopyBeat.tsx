"use client";
import { motion, Variants } from "framer-motion";

interface MicroCopyBeatProps {
    text: string;
}

export default function MicroCopyBeat({ text }: MicroCopyBeatProps) {
    const letters = text.split("");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.1 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 12,
                stiffness: 200,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring" as const,
                damping: 12,
                stiffness: 200,
            },
        },
    } satisfies Variants;

    return (
        <section className="h-[60vh] flex items-center justify-center bg-[#050505] px-10">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                className="flex flex-wrap justify-center overflow-hidden"
            >
                {letters.map((letter, index) => (
                    <motion.span
                        variants={child}
                        key={index}
                        className="text-lg md:text-2xl tracking-[0.4em] font-light uppercase inline-block whitespace-pre"
                    >
                        {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                ))}
            </motion.div>
        </section>
    );
}
