"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer id="contact" className="relative z-10 bg-dark pt-32 pb-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col"
                    >
                        <h2 className="font-display text-5xl md:text-7xl font-extralight text-white mb-12">Find Us</h2>

                        <div className="space-y-8">
                            <div>
                                <p className="font-sans text-xs tracking-widest text-gold uppercase mb-2">Phone</p>
                                <a href="tel:+919910888123" className="font-display text-3xl text-white hover:text-gold transition-colors">
                                    +91 99108 88123
                                </a>
                            </div>

                            <div>
                                <p className="font-sans text-xs tracking-widest text-gold uppercase mb-2">Email</p>
                                <a href="mailto:molecule.corporate@gmail.com" className="font-display text-3xl text-white hover:text-gold transition-colors">
                                    molecule.corporate@gmail.com
                                </a>
                            </div>

                            <div>
                                <p className="font-sans text-xs tracking-widest text-gold uppercase mb-2">Address</p>
                                <p className="font-display text-3xl text-white">
                                    Ghitorni, New Delhi
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full h-[400px] rounded-xl overflow-hidden border border-white/10"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.234!2d80.347351!3d26.4782439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c3904fa3c2361%3A0x31587c2b47e96c43!2sMolecule%20Kanpur!5e0!3m2!1sen!2sin"
                            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.2)", width: "100%", height: "100%" }}
                            allowFullScreen
                            loading="lazy"
                        />
                    </motion.div>
                </div>

                {/* Footer Bottom */}
                <div className="flex flex-col items-center">
                    <img
                        src="https://moleculebars.in/images/logo/logo.PNG"
                        alt="Molecule Logo"
                        className="h-16 object-contain mb-12 opacity-80"
                    />

                    <div className="flex flex-wrap justify-center gap-8 mb-12">
                        {["Franchise", "Careers", "Privacy Policy", "FAQ"].map((link) => (
                            <a key={link} href="#" className="font-sans text-xs tracking-widest text-white/70 hover:text-gold transition-colors uppercase">
                                {link}
                            </a>
                        ))}
                    </div>

                    <p className="font-sans text-xs tracking-widest flex items-center gap-2 text-gray-600 uppercase">
                        © 2025-26 Molecule. All Rights Reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}
