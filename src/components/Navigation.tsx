"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    // Show nav background after scrolling a bit

    // Show nav background after scrolling a bit
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = ["About", "Locations", "Gallery", "Founders", "Contact"];

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1 }}
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-6 transition-all duration-500 ${isScrolled ? "bg-dark/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
                }`}
        >
            <div className="flex-shrink-0">
                {/* We can use an img or raw text if logo fails to load */}
                <img src="https://moleculebars.in/images/logo/logo.PNG" alt="Molecule" className="h-8 object-contain" />
            </div>

            <div className="hidden md:flex items-center gap-10">
                {navLinks.map((link) => (
                    <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="font-sans text-xs tracking-[0.3em] text-white hover:text-gold transition-colors duration-300 uppercase"
                    >
                        {link}
                    </a>
                ))}
            </div>

            {/* Mobile Menu Button - simple placeholder */}
            <div className="md:hidden flex flex-col gap-1.5 cursor-pointer">
                <span className="w-6 h-px bg-white block"></span>
                <span className="w-6 h-px bg-white block"></span>
                <span className="w-6 h-px bg-white block"></span>
            </div>
        </motion.nav>
    );
}
