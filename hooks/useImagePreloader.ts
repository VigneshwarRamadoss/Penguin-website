"use client";
import { useEffect, useState } from "react";

export function useImagePreloader(images: string[]) {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const totalCount = images.length;

        if (totalCount === 0) {
            setLoaded(true);
            return;
        }

        images.forEach((src) => {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalCount) {
                    setLoaded(true);
                }
            };
            img.onerror = () => {
                loadedCount++;
                if (loadedCount === totalCount) {
                    setLoaded(true);
                }
            };
        });
    }, [images]);

    return loaded;
}
