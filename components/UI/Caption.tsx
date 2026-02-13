"use client";
import { motion } from "framer-motion";

interface CaptionProps {
    text: string;
    className?: string;
    delay?: number;
}

export default function Caption({ text, className = "", delay = 0 }: CaptionProps) {
    const letters = text.split("");

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.02, delayChildren: delay },
        },
    };

    const child = {
        visible: {
            opacity: 1,
            transition: { duration: 0.1 },
        },
        hidden: {
            opacity: 0,
        },
    };

    return (
        <motion.p
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className={`flex flex-wrap ${className}`}
        >
            {letters.map((letter, index) => (
                <motion.span
                    key={index}
                    variants={child}
                    className="inline-block whitespace-pre"
                >
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </motion.p>
    );
}
