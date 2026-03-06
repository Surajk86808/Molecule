"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function StatItem({ value, label }: { value: number, label: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (isInView) {
            const controls = animate(0, value, {
                duration: 2,
                ease: "easeOut",
                onUpdate: (v) => setCount(Math.round(v)),
            });
            return () => controls.stop();
        }
    }, [isInView, value]);

    return (
        <div ref={ref} className="flex flex-col items-start md:items-center">
            <div className="text-5xl md:text-7xl font-display text-gold mb-2">
                {count}+
            </div>
            <div className="font-sans text-white/70 text-sm tracking-widest uppercase">
                {label}
            </div>
        </div>
    );
}

export default function About() {
    return (
        <section id="about" className="relative z-10 bg-dark py-32 md:py-48 px-8 md:px-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                    >
                        <div className="w-16 h-px bg-gold mb-8"></div>
                        <h2 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-8">
                            Revolutionizing India&apos;s Nightlife
                        </h2>
                        <p className="font-sans text-base text-gray-400 leading-relaxed mb-12 max-w-xl">
                            Molecule is not just a bar — it&apos;s a movement redefining India&apos;s food and nightlife culture.
                            With a perfect balance of mass appeal, premium quality, and a cool edgy vibe, we have crafted
                            a space where culinary artistry meets high-energy entertainment.
                        </p>

                        <div className="grid grid-cols-2 gap-y-12 gap-x-8 md:gap-x-16">
                            <StatItem value={175} label="Members" />
                            <StatItem value={11} label="Locations" />
                            <StatItem value={20} label="Upcoming" />
                            <StatItem value={150} label="Delicacies" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="absolute inset-0 border border-gold/30 rounded-xl translate-x-4 translate-y-4"></div>
                        <img
                            src="https://moleculebars.in/images/img/home/about.png"
                            alt="Molecule Atmosphere"
                            className="relative rounded-xl w-full h-auto object-cover border border-white/10 shadow-[0_0_40px_rgba(201,168,76,0.1)]"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
