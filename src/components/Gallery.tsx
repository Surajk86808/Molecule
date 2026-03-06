"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";

const images = Array.from({ length: 10 }, (_, i) => `https://moleculebars.in/images/img/gallery/${i + 1}.png`);

function MarqueeRow({ items, direction = "left", isHovered }: { items: string[], direction?: "left" | "right", isHovered: boolean }) {
    const duplicatedItems = [...items, ...items];
    const controls = useAnimationControls();

    useEffect(() => {
        if (!isHovered) {
            controls.start({
                x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
                transition: {
                    repeat: Infinity,
                    ease: "linear",
                    duration: 40,
                }
            });
        } else {
            controls.stop();
        }
    }, [isHovered, controls, direction]);

    return (
        <div className="relative flex overflow-hidden">
            <motion.div
                animate={controls}
                className="flex gap-6 w-max"
                style={{ paddingLeft: "1.5rem" }}
            >
                {duplicatedItems.map((src, i) => (
                    <div
                        key={i}
                        className="relative w-[300px] md:w-[450px] h-[250px] md:h-[350px] rounded-xl overflow-hidden shrink-0 filter brightness-75 transition-all duration-500 hover:brightness-100 hover:scale-105"
                    >
                        <img src={src} alt="Gallery" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gold/20 mix-blend-overlay opacity-0 hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute inset-0 border border-gold/0 hover:border-gold/50 transition-colors duration-500 rounded-xl pointer-events-none" />
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

export default function Gallery() {
    const [isHovered, setIsHovered] = useState(false);
    const row2Images = [...images].reverse();

    return (
        <section
            id="gallery"
            className="relative z-10 bg-dark py-32 md:py-40 border-t border-white/5 overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="text-center mb-16">
                <h2 className="font-display text-5xl md:text-7xl text-white font-light">Inside Molecule</h2>
            </div>

            <div className="flex flex-col gap-6">
                <MarqueeRow items={images} direction="left" isHovered={isHovered} />
                <MarqueeRow items={row2Images} direction="right" isHovered={isHovered} />
            </div>
        </section>
    );
}
