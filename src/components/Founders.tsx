"use client";

import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Founders Data
const founders = [
    {
        name: "Dhruv Chawla",
        photo: "https://moleculebars.in/images/img/test/dhruv.png",
        quote: "Our vision is to continuously innovate and elevate the nightlife scene, creating dynamic spaces that leave a lasting impact.",
        direction: -1 // slide from left
    },
    {
        name: "Jugendra Singh",
        photo: "https://moleculebars.in/images/img/test/jugendra.png",
        quote: "Molecule is a fusion of creativity and energy, where every element from food to ambiance comes together to craft an unforgettable experience.",
        direction: 1 // slide from right
    }
];

// Three.js Particle Field
function Particles() {
    const count = 200;
    const mesh = useRef<THREE.InstancedMesh>(null);
    const dummy = useMemo(() => new THREE.Object3D(), []);

    // Generate random positions and phases
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = (Math.random() - 0.5) * 5;
            const factor = 0.5 + Math.random() * 1.5;
            const speed = 0.01 + Math.random() / 200;
            temp.push({ x, y, z, factor, speed });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (!mesh.current) return;

        // Mouse parallax
        const mouseX = (state.pointer.x * state.viewport.width) / 5;
        const mouseY = (state.pointer.y * state.viewport.height) / 5;

        particles.forEach((particle, i) => {
            // Upward drift
            particle.y += particle.speed;
            if (particle.y > 10) particle.y = -10;

            // Sway
            const sway = Math.sin(state.clock.elapsedTime * particle.factor + i) * 0.1;

            dummy.position.set(
                particle.x + mouseX * 0.2 + sway,
                particle.y + mouseY * 0.2,
                particle.z
            );
            dummy.updateMatrix();
            mesh.current!.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            <circleGeometry args={[0.02, 16]} />
            <meshBasicMaterial color="#C9A84C" transparent opacity={0.6} depthWrite={false} />
        </instancedMesh>
    );
}

function FounderCard({ founder }: { founder: typeof founders[0] }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: founder.direction * 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full max-w-sm mx-auto group rounded-xl p-[2px] overflow-hidden"
        >
            {/* Electric Border Background */}
            <div className="absolute inset-0 bg-transparent group-hover:bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,#C9A84C_30%,transparent_50%)] animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Inner Card content */}
            <div className="relative bg-dark rounded-[14px] p-8 h-full border border-white/5 flex flex-col items-center text-center overflow-hidden">
                {/* Photo Container */}
                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-2 border-gold/30 group-hover:border-gold/80 transition-colors duration-500">
                    <img
                        src={founder.photo}
                        alt={founder.name}
                        className="w-full h-full object-cover grayscale transition-all duration-800 ease-out group-hover:grayscale-0 group-hover:scale-105"
                    />
                </div>

                <h3 className="font-display text-3xl text-white mb-2">{founder.name}</h3>
                <p className="font-sans text-xs tracking-widest text-gold uppercase mb-6">Founder</p>

                <div className="w-full h-px bg-gold/30 mb-6 group-hover:bg-gold/80 transition-colors duration-500" />

                <p className="font-display text-xl leading-relaxed italic text-gold/80">
                    &quot;{founder.quote}&quot;
                </p>
            </div>
        </motion.div>
    );
}

export default function Founders() {
    return (
        <section id="founders" className="relative z-10 bg-dark py-32 md:py-48 min-h-screen border-t border-white/5 overflow-hidden flex flex-col items-center justify-center">
            {/* Three.js Background */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
                <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                    <Particles />
                </Canvas>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="font-display text-5xl md:text-6xl font-extralight text-center text-white mb-24"
                >
                    The Visionaries
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">
                    {founders.map((founder, i) => (
                        <FounderCard key={i} founder={founder} />
                    ))}
                </div>
            </div>
        </section>
    );
}
