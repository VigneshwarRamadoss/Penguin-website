"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const STILLS = [
    { src: "/stills/still-01-white-expanse.jpg", cap: "FIELD STILL 01 — WHITE EXPANSE" },
    { src: "/stills/still-02-the-approach.jpg", cap: "FIELD STILL 02 — THE APPROACH" },
    { src: "/stills/still-03-the-pause.jpg", cap: "FIELD STILL 03 — THE PAUSE" },
    { src: "/stills/still-04-the-drift.jpg", cap: "FIELD STILL 04 — THE DRIFT" },
];

export default function GalleryStripStills() {
    return (
        <section className="bg-[#050505]">
            {STILLS.map((still, i) => (
                <div key={i} className="relative h-screen w-full overflow-hidden flex flex-col">
                    <motion.div
                        initial={{ opacity: 0, scale: 1 }}
                        whileInView={{ opacity: 1, scale: 1.03 }}
                        transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
                        viewport={{ once: false, amount: 0.4 }}
                        className="relative flex-1 w-full"
                    >
                        <Image
                            src={still.src}
                            alt={still.cap}
                            fill
                            className="object-cover"
                            sizes="100vw"
                        />
                    </motion.div>
                    <div className="absolute bottom-10 left-10 z-20">
                        <p className="text-[10px] tracking-[0.5em] text-white/60 font-medium">
                            {still.cap}
                        </p>
                    </div>
                </div>
            ))}
        </section>
    );
}
