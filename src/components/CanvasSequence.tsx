"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { Atom, ChevronDown } from "lucide-react";

const TOTAL_FRAMES = 608;

export default function CanvasSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [loadedFrames, setLoadedFrames] = useState(0);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollY } = useScroll();
    // We'll calculate progress manually for LERP, but use Framer Motion for text overlays

    // Current frame state for LERP calculation
    const currentFrameRef = useRef(0);
    const targetFrameRef = useRef(0);
    const requestRef = useRef<number>();

    useEffect(() => {
        let isCancelled = false;

        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);
            let loadedCount = 0;

            // Load images in smaller batches to avoid overwhelming the browser/server
            const batchSize = 10;

            for (let i = 0; i < TOTAL_FRAMES; i += batchSize) {
                if (isCancelled) break;

                const batch = [];
                for (let j = 0; j < batchSize && i + j < TOTAL_FRAMES; j++) {
                    const index = i + j + 1;
                    const paddedIndex = index.toString().padStart(4, "0");
                    const url = `/molecules/frame_${paddedIndex}.png`;

                    batch.push(
                        new Promise<void>((resolve) => {
                            const img = new Image();
                            img.src = url;
                            img.onload = () => {
                                loadedImages[i + j] = img;
                                loadedCount++;
                                setLoadedFrames(loadedCount);
                                resolve();
                            };
                            img.onerror = () => {
                                console.error(`Failed to load frame ${index}`);
                                resolve(); // Resolve anyway to not block the whole sequence
                            };
                        })
                    );
                }

                await Promise.all(batch);
            }

            if (!isCancelled) {
                // @ts-ignore
                setImages(loadedImages);
                setIsLoaded(true);
            }
        };

        loadImages();

        return () => {
            isCancelled = true;
        };
    }, []);

    useEffect(() => {
        if (!isLoaded || images.length === 0) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        const render = () => {
            // LERP calculation
            currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.08;

            let frameIndex = Math.floor(currentFrameRef.current);
            if (frameIndex < 0) frameIndex = 0;
            if (frameIndex >= TOTAL_FRAMES) frameIndex = TOTAL_FRAMES - 1;

            const img = images[frameIndex];
            if (img) {
                // Draw image cover mode
                const canvasRatio = canvas.width / canvas.height;
                const imgRatio = img.width / img.height;
                let drawWidth = canvas.width;
                let drawHeight = canvas.height;
                let offsetX = 0;
                let offsetY = 0;

                if (canvasRatio > imgRatio) {
                    drawHeight = canvas.width / imgRatio;
                    offsetY = (canvas.height - drawHeight) / 2;
                } else {
                    drawWidth = canvas.height * imgRatio;
                    offsetX = (canvas.width - drawWidth) / 2;
                }

                ctx.fillRect(0, 0, canvas.width, canvas.height); // Black background
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }

            requestRef.current = requestAnimationFrame(render);
        };

        render();

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isLoaded, images]);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const scrollProgress = -rect.top / (rect.height - window.innerHeight);

            let target = scrollProgress * TOTAL_FRAMES;
            if (target < 0) target = 0;
            if (target >= TOTAL_FRAMES) target = TOTAL_FRAMES - 1;

            targetFrameRef.current = target;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        // Trigger initial calculation
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, [isLoaded]);

    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const progressPercent = Math.round((loadedFrames / TOTAL_FRAMES) * 100);

    return (
        <div ref={containerRef} className="relative w-full" style={{ height: `${TOTAL_FRAMES}vh` }}>
            {/* Loading Screen */}
            <motion.div
                className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark"
                initial={{ opacity: 1 }}
                animate={{ opacity: isLoaded ? 0 : 1 }}
                transition={{ duration: 0.8 }}
                style={{ pointerEvents: isLoaded ? 'none' : 'auto' }}
            >
                <Atom className="w-24 h-24 text-gold animate-spin-slow mb-8" />
                <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden mb-4">
                    <div
                        className="h-full bg-gold transition-all duration-300 ease-out"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
                <p className="font-display tracking-[0.2em] text-gold uppercase">
                    Crafting Your Experience... {progressPercent}%
                </p>
            </motion.div>

            {/* Canvas */}
            <div className="sticky top-0 h-screen w-full overflow-hidden -z-10 bg-dark">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full"
                />

                {/* Text Overlays */}
                {isLoaded && <HeroOverlays scrollY={scrollY} containerRef={containerRef} />}
            </div>
        </div>
    );
}

function HeroOverlays({ scrollY, containerRef }: { scrollY: MotionValue<number>, containerRef: React.RefObject<HTMLDivElement> }) {
    // Phase 1 (0-17%)
    const calculateRange = (startPercent: number, endPercent: number) => {
        // total height is TOTAL_FRAMES * vh. total scrollable is (TOTAL_FRAMES - 1) * vh
        // Safely access window.innerHeight only on client side.
        const vh = typeof window !== 'undefined' ? window.innerHeight : 0;
        const totalScroll = vh * (TOTAL_FRAMES - 1);
        return [totalScroll * startPercent, totalScroll * endPercent];
    };

    // Phase 1 (0-17%)
    const phase1Opacity = useTransform(scrollY, calculateRange(0, 0.17), [1, 0]);
    const phase1Y = useTransform(scrollY, calculateRange(0, 0.17), [0, -50]);

    // Phase 2 (17-50%) is empty canvas

    // Phase 3 (50-83%)
    const phase3Opacity = useTransform(
        scrollY,
        [...calculateRange(0.45, 0.5), ...calculateRange(0.8, 0.85)],
        [0, 1, 1, 0]
    );
    const phase3X = useTransform(
        scrollY,
        calculateRange(0.45, 0.55),
        [100, 0]
    );

    // Phase 4 (83-100%)
    const phase4Opacity = useTransform(scrollY, calculateRange(0.83, 0.9), [0, 1]);
    const phase4Y = useTransform(scrollY, calculateRange(0.83, 0.9), [50, 0]);

    // Bounce indicator (0-8% roughly frame 50)
    const bounceOpacity = useTransform(scrollY, calculateRange(0, 0.08), [1, 0]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-center px-4">
            {/* Phase 1 */}
            <motion.div style={{ opacity: phase1Opacity, y: phase1Y }} className="absolute flex flex-col items-center justify-center">
                <motion.img
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    src="/images/logo.PNG" // User provided logo URL
                    alt="Molecule Logo"
                    className="w-32 md:w-48 mb-6"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                <motion.h1
                    className="font-display font-thin text-white tracking-[0.2em] text-[clamp(4rem,10vw,9rem)] leading-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                >
                    WHERE SCIENCE
                </motion.h1>
                <motion.h1
                    className="font-display font-thin text-white tracking-[0.2em] text-[clamp(4rem,10vw,9rem)] leading-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                >
                    MEETS THE NIGHT
                </motion.h1>
                <motion.p
                    className="font-sans text-sm tracking-[0.4em] text-gold mt-8 uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3, duration: 1 }}
                >
                    Air Bar | Brewery | Kitchen
                </motion.p>
            </motion.div>

            {/* Phase 3 */}
            <motion.div style={{ opacity: phase3Opacity, x: phase3X }} className="absolute flex flex-col items-center justify-center">
                <h2 className="font-display text-gold text-7xl md:text-9xl tracking-wider">11 LOCATIONS</h2>
                <h3 className="font-display font-thin text-white text-4xl md:text-6xl tracking-[0.2em] mt-2">ACROSS INDIA</h3>
            </motion.div>

            {/* Phase 4 */}
            <motion.div style={{ opacity: phase4Opacity, y: phase4Y }} className="absolute flex flex-col items-center justify-center pointer-events-auto">
                <h2 className="font-display text-white text-6xl md:text-8xl tracking-widest uppercase mb-4">ONE EXPERIENCE</h2>
                <p className="font-display italic text-gold text-2xl md:text-4xl mb-12">Unforgettable. Every time.</p>
                <button className="border border-gold text-gold px-8 py-4 font-sans text-sm tracking-[0.3em] uppercase transition-all duration-300 hover:bg-gold hover:text-black">
                    EXPLORE MOLECULE
                </button>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                style={{ opacity: bounceOpacity }}
                className="absolute bottom-10 flex flex-col items-center"
            >
                <p className="font-sans text-xs tracking-[0.3em] text-white/50 mb-4 font-light">SCROLL TO EXPLORE</p>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                    <ChevronDown className="text-gold w-6 h-6 opacity-70" />
                </motion.div>
            </motion.div>
        </div>
    );
}
