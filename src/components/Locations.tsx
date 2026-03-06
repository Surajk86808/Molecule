"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const locations = [
    { name: "Gurgaon", img: "https://moleculebars.in/images/img/location/gurgaon.jpg" },
    { name: "Faridabad", img: "https://moleculebars.in/images/img/location/faridabad.jpg" },
    { name: "Noida", img: "https://moleculebars.in/images/img/location/noida.jpg" },
    { name: "Varanasi", img: "https://moleculebars.in/images/img/location/varanasi.jpg" },
    { name: "Lucknow", img: "https://moleculebars.in/images/img/location/lucknow.jpg" },
    { name: "Jhansi", img: "https://moleculebars.in/images/img/location/jhansi.jpg" },
    { name: "Agra", img: "https://moleculebars.in/images/img/location/agra.jpg" },
    { name: "Kanpur", img: "https://moleculebars.in/images/img/location/kanpur.png" },
    { name: "Meerut", img: "https://moleculebars.in/images/img/location/meerut.jpg" },
    { name: "Gwalior", img: "https://moleculebars.in/images/img/location/gwalior.jpg" },
    { name: "Bhopal", img: "https://moleculebars.in/images/img/location/bhopal.jpg" },
    { name: "Mathura", img: "https://moleculebars.in/images/img/location/mathura.jpg" },
    { name: "Allahabad, Guwahati, Bhiwadi", img: "https://moleculebars.in/images/img/location/coming-soon.jpg", upcoming: true }
];

function LocationCard({ loc }: { loc: typeof locations[0] }) {
    return (
        <div className="group relative w-full md:w-[400px] h-[500px] md:h-[600px] flex-shrink-0 rounded-2xl overflow-hidden p-[2px]">
            {/* Electric Border Background - only visible on hover */}
            <div className="absolute inset-0 bg-transparent group-hover:bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,#C9A84C_25%,transparent_50%)] animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Inner Card */}
            <div className="absolute inset-[2px] rounded-[14px] overflow-hidden bg-dark">
                <img
                    src={loc.img}
                    alt={loc.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-gold/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end h-full">
                    {loc.upcoming && (
                        <span className="self-start mb-4 px-4 py-1.5 bg-gold text-dark text-xs font-sans tracking-widest font-bold uppercase rounded-full">
                            Coming Soon
                        </span>
                    )}
                    <h3 className="font-display text-4xl text-white font-light mt-auto">
                        {loc.name}
                    </h3>
                </div>
            </div>
        </div>
    );
}

export default function Locations() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Handle horizontal scroll sizing based on items

    const { scrollYProgress } = useScroll({
        target: containerRef,
    });

    // Scroll x transformation
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]); // -85% ensures we don't scroll completely off-screen

    return (
        <section id="locations" className="relative z-10 bg-dark w-full border-t border-white/5">

            {/* Mobile Grid View */}
            <div className="md:hidden py-32 px-6">
                <div className="mb-16">
                    <h2 className="font-display text-5xl text-white mb-2">Where We Are</h2>
                    <p className="font-sans text-xs text-gold tracking-widest uppercase">&amp; Where We&apos;re Headed Next</p>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {locations.map((loc, i) => (
                        <LocationCard key={i} loc={loc} />
                    ))}
                </div>
            </div>

            {/* Desktop Horizontal Scroll View */}
            <div ref={containerRef} className="hidden md:block h-[400vh]">
                <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-32">

                    <div className="px-20 mb-16 shrink-0">
                        <h2 className="font-display text-7xl text-white mb-4">Where We Are</h2>
                        <p className="font-sans text-sm text-gold tracking-[0.4em] uppercase">&amp; Where We&apos;re Headed Next</p>
                    </div>

                    <motion.div style={{ x }} className="flex gap-8 px-20 relative">
                        {locations.map((loc, i) => (
                            <LocationCard key={i} loc={loc} />
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
