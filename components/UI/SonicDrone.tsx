"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useVelocity, useTransform, useSpring, useMotionValueEvent } from "framer-motion";

export default function SonicDrone() {
    const [isActive, setIsActive] = useState(false);
    const audioCtx = useRef<AudioContext | null>(null);
    const noiseSource = useRef<AudioBufferSourceNode | null>(null);
    const filter = useRef<BiquadFilterNode | null>(null);
    const gainNode = useRef<GainNode | null>(null);

    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);

    // Transform velocity to a manageable range for audio modulation
    // Absolute velocity to handle both up and down scroll
    const smoothVelocity = useSpring(useTransform(scrollVelocity, [-3000, 3000], [1, 1]), {
        damping: 50,
        stiffness: 400
    });

    const absVelocity = useTransform(scrollVelocity, (v) => Math.abs(v));
    const normalizedVelocity = useTransform(absVelocity, [0, 3000], [0, 1]);
    const smoothNormalized = useSpring(normalizedVelocity, { damping: 50, stiffness: 200 });

    useEffect(() => {
        if (isActive) {
            initAudio();
        } else {
            stopAudio();
        }
        return () => stopAudio();
    }, [isActive]);

    const initAudio = async () => {
        if (!audioCtx.current) {
            audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }

        if (audioCtx.current.state === "suspended") {
            await audioCtx.current.resume();
        }

        // Create White Noise
        const bufferSize = audioCtx.current.sampleRate * 2;
        const buffer = audioCtx.current.createBuffer(1, bufferSize, audioCtx.current.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        noiseSource.current = audioCtx.current.createBufferSource();
        noiseSource.current.buffer = buffer;
        noiseSource.current.loop = true;

        // Filter for "Wind" texture
        filter.current = audioCtx.current.createBiquadFilter();
        filter.current.type = "bandpass";
        filter.current.frequency.value = 400; // Deep hum base
        filter.current.Q.value = 0.5;

        // Gain for Volume control
        gainNode.current = audioCtx.current.createGain();
        gainNode.current.gain.value = 0.05; // Very subtle base

        noiseSource.current.connect(filter.current);
        filter.current.connect(gainNode.current);
        gainNode.current.connect(audioCtx.current.destination);

        noiseSource.current.start();
    };

    const stopAudio = () => {
        noiseSource.current?.stop();
        noiseSource.current = null;
        audioCtx.current?.close();
        audioCtx.current = null;
    };

    // React to scroll velocity shifts
    useMotionValueEvent(smoothNormalized, "change", (v) => {
        if (!filter.current || !gainNode.current) return;

        // Frequency goes higher as we scroll (wind "howl")
        // Map 0-1 velocity to 400Hz - 1200Hz
        filter.current.frequency.setTargetAtTime(400 + v * 800, audioCtx.current?.currentTime || 0, 0.1);

        // Volume increases slightly
        // Map 0-1 velocity to 0.05 - 0.15 gain
        gainNode.current.gain.setTargetAtTime(0.05 + v * 0.1, audioCtx.current?.currentTime || 0, 0.1);
    });

    return (
        <div className="fixed bottom-10 right-10 z-[10000] flex items-center gap-4">
            <button
                onClick={() => setIsActive(!isActive)}
                className="group flex flex-col items-end gap-2"
            >
                <div className="flex gap-1 h-4 items-end">
                    {[...Array(4)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                height: isActive ? [4, 12, 6, 16, 4][(i + Math.floor(Math.random() * 5)) % 5] : 1
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.5 + i * 0.1,
                                ease: "easeInOut"
                            }}
                            className="w-[1px] bg-white/40 group-hover:bg-white transition-colors"
                        />
                    ))}
                </div>
                <span className="text-[8px] tracking-[0.3em] uppercase text-white/40 group-hover:text-white/80 transition-colors">
                    {isActive ? "Audio On" : "Audio Off"}
                </span>
            </button>
        </div>
    );
}
