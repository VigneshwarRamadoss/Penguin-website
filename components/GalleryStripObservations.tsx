"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import Caption from "@/components/UI/Caption";

const OBSERVATIONS = [
    // ... existing entries ...
    { src: "/observations/01.jpg", cap: "OBSERVATION 01 — RADIUS CHECK" },
    { src: "/observations/02.jpg", cap: "OBSERVATION 02 — THERMAL SCAN" },
    { src: "/observations/03.jpg", cap: "OBSERVATION 03 — VECTOR TRACK" },
];

export default function GalleryStripObservations() {
    const [coords, setCoords] = useState<{ x: number; y: number }[]>([]);

    useEffect(() => {
        setCoords(
            OBSERVATIONS.map(() => ({
                x: Math.floor(Math.random() * 900),
                y: Math.floor(Math.random() * 900),
            }))
        );
    }, []);

    return (
        <section className="bg-[#050505] space-y-20 py-20">
            {OBSERVATIONS.map((obs, i) => (
                <div key={i} className="relative h-screen w-full px-6 md:px-20 overflow-hidden group flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="relative flex-1 w-full border border-white/10"
                    >
                        <Image
                            src={obs.src}
                            alt={obs.cap}
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                            sizes="90vw"
                        />
                        {/* HUD Elements */}
                        <div className="absolute top-6 left-6 flex flex-col gap-1">
                            <span className="text-[8px] tracking-[0.2em] text-white/40 uppercase">REC [12:00:23]</span>
                            <div className="w-12 h-[1px] bg-white/20" />
                        </div>
                        <div className="absolute top-6 right-6 text-[8px] tracking-[0.2em] text-white/40 uppercase">
                            SCANNING...
                        </div>
                        <div className="absolute bottom-6 right-6 text-[8px] tracking-[0.2em] text-white/40 uppercase">
                            COORD {coords[i]?.x ?? "000"} / {coords[i]?.y ?? "000"}
                        </div>
                    </motion.div>
                    <div className="mt-6 flex justify-between items-center text-[10px] tracking-[0.3em] text-white/60">
                        <Caption text={obs.cap} />
                        <Caption text="NO DATA DETECTED" className="font-mono text-white/30" />
                    </div>
                </div>
            ))}
        </section>
    );
}
