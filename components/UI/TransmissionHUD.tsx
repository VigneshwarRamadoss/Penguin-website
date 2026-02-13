import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

function SignalBar({ progress, index, total }: { progress: MotionValue<number>, index: number, total: number }) {
    const threshold = index / total;
    const bgColor = useTransform(
        progress,
        [threshold, threshold + 0.05],
        ["rgba(255,255,255,0.1)", "rgba(255,255,255,0.8)"]
    );

    return (
        <motion.div
            style={{
                height: `${20 + index * 8}%`,
                backgroundColor: bgColor,
            }}
            className="w-[2px]"
        />
    );
}

export default function TransmissionHUD() {
    const { scrollYProgress } = useScroll();
    const [mounted, setMounted] = useState(false);
    const [displayPercentage, setDisplayPercentage] = useState(0);

    useEffect(() => {
        setMounted(true);
    }, []);

    const smoothProgress = useSpring(scrollYProgress, {
        damping: 30,
        stiffness: 200,
    });

    const percentage = useTransform(smoothProgress, (v) => Math.floor(v * 100));

    useMotionValueEvent(percentage, "change", (v) => {
        setDisplayPercentage(v);
    });

    const bars = Array.from({ length: 10 }, (_, i) => i);

    if (!mounted) return null;

    return (
        <div className="fixed top-10 right-10 z-[10001] flex flex-col items-end gap-3 pointer-events-none select-none">
            {/* HUD Header */}
            <div className="flex flex-col items-end gap-1">
                <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="text-[8px] tracking-[0.4em] text-white/60 uppercase"
                >
                    Transmitting Data...
                </motion.span>
                <div className="h-[1px] w-24 bg-white/10" />
            </div>

            {/* Signal Meter */}
            <div className="flex items-end gap-[3px] h-12">
                {bars.map((i) => (
                    <SignalBar key={i} progress={smoothProgress} index={i} total={bars.length} />
                ))}
            </div>

            {/* Digital Readout */}
            <div className="flex items-baseline gap-2 font-mono">
                <span className="text-[14px] text-white/90">
                    {displayPercentage}%
                </span>
                <span className="text-[8px] tracking-[0.2em] text-white/40 uppercase">
                    Complete
                </span>
            </div>

            {/* Connection Status Sub-text */}
            <div className="flex flex-col items-end">
                <span className="text-[7px] tracking-[0.3em] text-white/30 uppercase">
                    Antarctic_Relay_Station_04
                </span>
                <span className="text-[7px] tracking-[0.3em] text-white/30 uppercase">
                    Signal: Stable
                </span>
            </div>
        </div>
    );
}
