"use client";
import { motion } from "framer-motion";

export default function LastFrame() {
    return (
        <section className="h-screen flex items-center justify-center bg-[#050505]">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2, ease: [0.33, 1, 0.68, 1] }}
                viewport={{ once: false }}
                className="flex flex-col items-center gap-6"
            >
                <div className="w-[1px] h-20 bg-white/20 mb-4" />
                <h2 className="text-2xl md:text-3xl tracking-[0.5em] font-light uppercase">
                    END OF REPORT.
                </h2>
                <div className="flex gap-4 mt-10">
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-white/30 rounded-full animate-pulse delay-75" />
                    <div className="w-2 h-2 bg-white/10 rounded-full animate-pulse delay-150" />
                </div>
            </motion.div>
        </section>
    );
}
