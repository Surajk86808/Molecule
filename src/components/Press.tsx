"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const awards = [
    { title: "Outstanding Ambience & Design North", year: "2023", org: "ET Hospitality World" },
    { title: "Best Lounge Bar", year: "2017", org: "Times of India" },
    { title: "Best Restobar of the Year", year: "2017", org: "Elite Delhi" },
    { title: "Popular Choice Best Debut", year: "2016", org: "The Big F" },
    { title: "Noteworthy Newcomer", year: "2016", org: "Times of India" },
    { title: "Most Innovative Brewer", year: "2017", org: "Elite Delhi" }
];

const pressLogos = [
    "https://moleculebars.in/images/img/press/et-hospitality-world.png",
    "https://moleculebars.in/images/img/press/times-of-india.png",
    "https://moleculebars.in/images/img/press/elite-delhi-magazine.png",
    "https://moleculebars.in/images/img/press/the-big-f.png"
];

export default function Press() {
    const duplicatedAwards = [...awards, ...awards, ...awards];

    return (
        <section id="press" className="relative z-10 bg-black py-32 md:py-40 border-t border-white/5 overflow-hidden">

            <div className="max-w-7xl mx-auto px-8 mb-20 text-center">
                <h2 className="font-display text-5xl md:text-7xl font-extralight text-white mb-20">Recognition</h2>

                {/* Press Logos */}
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 mb-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {pressLogos.map((logo, i) => (
                        <img key={i} src={logo} alt="Press Logo" className="h-12 md:h-16 object-contain hover:opacity-100 transition-opacity" />
                    ))}
                </div>
            </div>

            {/* Awards Marquee */}
            <div className="relative flex overflow-hidden group">
                <motion.div
                    className="flex gap-6 w-max"
                    animate={{ x: ["0%", "-33.33%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                    style={{ paddingLeft: "1.5rem" }}
                >
                    {duplicatedAwards.map((award, i) => (
                        <div
                            key={i}
                            className="w-[300px] md:w-[380px] shrink-0 p-8 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 flex flex-col items-start hover:bg-white/[0.05] hover:border-gold/30 transition-all duration-300 transform group-hover:[animation-play-state:paused]"
                        >
                            <Trophy className="w-10 h-10 text-gold mb-6" strokeWidth={1} />
                            <p className="font-sans text-xs tracking-widest text-gold uppercase mb-4">{award.org}</p>
                            <h3 className="font-display text-2xl text-white mb-8 leading-snug">{award.title}</h3>
                            <p className="font-display text-xl text-white/50 italic mt-auto">{award.year}</p>
                        </div>
                    ))}
                </motion.div>
            </div>

        </section>
    );
}
