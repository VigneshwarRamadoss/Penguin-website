"use client";
import { useEffect, useRef } from "react";
import { useScroll, useVelocity, useMotionValueEvent } from "framer-motion";

export default function Blizzard() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll();
    const scrollVelocity = useVelocity(scrollYProgress);

    // Ref to track velocity value for the canvas loop to avoid re-renders
    const velocityRef = useRef(0);

    useMotionValueEvent(scrollVelocity, "change", (v) => {
        velocityRef.current = v;
    });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];
        const particleCount = 150;

        class Particle {
            x: number = 0;
            y: number = 0;
            size: number = 0;
            baseVX: number = 0;
            baseVY: number = 0;
            opacity: number = 0;

            constructor() {
                this.reset(true);
            }

            reset(randomY = false) {
                this.x = Math.random() * window.innerWidth;
                this.y = randomY ? Math.random() * window.innerHeight : -10;
                this.size = Math.random() * 1.5 + 0.5;
                // Base drift
                this.baseVX = Math.random() * 0.5 - 0.25;
                this.baseVY = Math.random() * 2 + 1;
                this.opacity = Math.random() * 0.4 + 0.1;
            }

            update(velocity: number) {
                // Horizontal force based on scroll velocity
                // The faster we scroll, the more "wind" pulls particles horizontally
                const windX = velocity * -50; // Increased multiplier for cinematic blizzard

                this.x += this.baseVX + windX;
                this.y += this.baseVY;

                // Wrap around vertical
                if (this.y > window.innerHeight) {
                    this.reset();
                }

                // Wrap around horizontal
                if (this.x < -100) this.x = window.innerWidth + 100;
                if (this.x > window.innerWidth + 100) this.x = -100;
            }

            draw(ctx: CanvasRenderingContext2D, velocity: number) {
                // If speed is high, draw "streaks" instead of dots
                const isBlizzard = Math.abs(velocity) > 0.01;

                ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.lineWidth = this.size;

                if (isBlizzard) {
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    // Lead streak based on velocity
                    ctx.lineTo(this.x + (velocity * 200), this.y - 2);
                    ctx.stroke();
                } else {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }

        const init = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = Array.from({ length: particleCount }, () => new Particle());
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const vel = velocityRef.current;

            particles.forEach((p) => {
                p.update(vel);
                p.draw(ctx, vel);
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", handleResize);
        init();
        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-[50]"
            style={{ opacity: 0.6 }} // Subtle overall opacity
        />
    );
}
