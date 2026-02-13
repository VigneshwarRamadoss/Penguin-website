"use client";
import { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";

export function useLenis(callback?: (lenis: Lenis) => void) {
    const [lenis, setLenis] = useState<Lenis | null>(null);

    useEffect(() => {
        // This is a bit tricky because the lenis instance is created in app/page.tsx
        // However, for this simple implementation, we can just look for the lenis instance
        // or provide a new one if this hook is used independently.
        // In a real project, we might use a Context Provider.

        // For now, let's just make it a listener hook if needed.
        // If we want to share the instance, we should use Context.
    }, []);

    return lenis;
}
