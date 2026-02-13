"use client";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export default function Epigraph() {
    const prefersReducedMotion = usePrefersReducedMotion();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.4,
            },
        },
    };

    const itemVariants: any = {
        hidden: {
            opacity: 0,
            filter: prefersReducedMotion ? "none" : "blur(10px)",
            y: prefersReducedMotion ? 0 : 12
        },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as any }
        },
    };

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center bg-[#050505] py-24 px-6 overflow-hidden">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="max-w-[680px] w-full flex flex-col gap-20"
            >
                {/* First Epigraph */}
                <motion.div variants={itemVariants} className="flex flex-col gap-6 text-center">
                    <p className="text-xl md:text-2xl font-light text-white/85 leading-relaxed tracking-[0.05em]">
                        “And if thou gaze long into an abyss, the abyss will also gaze into thee.”
                    </p>
                    <span className="text-[10px] md:text-[11px] font-medium text-white/60 tracking-[0.4em] uppercase">
                        — Friedrich Nietzsche, Beyond Good and Evil
                    </span>
                </motion.div>

                {/* Divider Line */}
                <div className="flex justify-center">
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "circOut", delay: 0.8 }}
                        className="w-24 h-[1px] bg-white/20 origin-center"
                    />
                </div>

                {/* Second Epigraph */}
                <motion.div variants={itemVariants} className="flex flex-col gap-6 text-center">
                    <p className="text-xl md:text-2xl font-light text-white/85 leading-relaxed tracking-[0.05em]">
                        “Human nature acts as a whole… and, even if it goes wrong, it lives.”
                    </p>
                    <span className="text-[10px] md:text-[11px] font-medium text-white/60 tracking-[0.4em] uppercase">
                        — Fyodor Dostoevsky, Notes from the Underground
                    </span>
                </motion.div>
            </motion.div>
        </section>
    );
}
