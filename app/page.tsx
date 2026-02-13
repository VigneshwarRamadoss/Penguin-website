"use client";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import ColdOpen from "@/components/ColdOpen";
import GalleryStripStills from "@/components/GalleryStripStills";
import MicroCopyBeat from "@/components/MicroCopyBeat";
import GalleryStripObservations from "@/components/GalleryStripObservations";
import DriftPinned from "@/components/DriftPinned";
import LastFrame from "@/components/LastFrame";
import FooterCredits from "@/components/FooterCredits";
import Grain from "@/components/UI/Grain";
import SonicDrone from "@/components/UI/SonicDrone";
import AtmosphericFilters from "@/components/UI/AtmosphericFilters";
import TransmissionHUD from "@/components/UI/TransmissionHUD";
import Blizzard from "@/components/UI/Blizzard";
import Epigraph from "@/components/UI/Epigraph";

export default function Home() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
        return () => lenis.destroy();
    }, []);

    return (
        <main className="relative min-h-screen">
            <Grain />
            <SonicDrone />
            <AtmosphericFilters />
            <TransmissionHUD />
            <Blizzard />
            <ColdOpen />
            <GalleryStripStills />
            <Epigraph />
            <MicroCopyBeat text="DISTANCE IS A FORM OF SILENCE." />
            <GalleryStripObservations />
            <DriftPinned />
            <LastFrame />
            <FooterCredits />
        </main>
    );
}
