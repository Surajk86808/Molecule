"use client";

import { motion } from "framer-motion";
import { Utensils, Martini, Music } from "lucide-react";
import React, { useRef, useState } from "react";

const cards = [
    {
        title: "BITES",
        body: "Culinary mastery in every bite, blending global techniques with local flavors.",
        icon: Utensils,
    },
    {
        title: "COCKTAILS",
        body: "Signature concoctions crafted with precision, science, and flair.",
        icon: Martini,
    },
    {
        title: "EXPERIENCES",
        body: "High-energy nights, curated music, and unforgettable moments.",
        icon: Music,
    },
];

function TiltCard({ card, index }: { card: typeof cards[0], index: number }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate rotation between -5 and 5 degrees
        const rY = ((x / rect.width) - 0.5) * 10;
        const rX = ((y / rect.height) - 0.5) * -10;

        setRotateX(rX);
        setRotateY(rY);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                delay: index * 0.15,
                duration: 0.8,
                ease: "easeOut"
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{
                rotateX,
                rotateY,
            }}
            whileHover={{
                scale: 1.03,
            }}
            style={{
                transformStyle: "preserve-3d",
            }}
            className="group relative flex flex-col items-center text-center p-12 rounded-[20px] bg-white/[0.02] backdrop-blur-[20px] border border-gold/15 transition-colors duration-500 hover:border-gold/50 cursor-pointer"
        >
            <div className="absolute inset-0 rounded-[20px] transition-opacity duration-500 opacity-0 group-hover:opacity-100 shadow-[0_0_60px_rgba(201,168,76,0.12)] -z-10 bg-gold/5" />

            <div style={{ transform: "translateZ(30px)" }}>
                <card.icon className="w-16 h-16 text-gold mb-8 mx-auto" strokeWidth={1} />
                <h3 className="font-sans text-xs tracking-[0.3em] text-gold uppercase mb-6">
                    {card.title}
                </h3>
                <p className="font-display text-xl text-white/70 leading-relaxed font-light">
                    {card.body}
                </p>
            </div>
        </motion.div>
    );
}

export default function SignatureExperience() {
    return (
        <section id="experience" className="relative z-10 bg-dark py-32 md:py-48 px-8 md:px-20 border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="font-display text-4xl md:text-5xl font-extralight text-center text-white mb-20"
                >
                    The Molecule Experience
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 perspective-[1000px]">
                    {cards.map((card, idx) => (
                        <TiltCard key={card.title} card={card} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
