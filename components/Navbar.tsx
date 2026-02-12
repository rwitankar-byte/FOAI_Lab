"use client";

import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-pagani-black/30 border-b border-white/10"
        >
            <div className="flex items-center gap-2">
                <span className="font-orbitron text-xl md:text-2xl font-bold tracking-widest text-white">
                    LAMBORGHINI
                </span>
            </div>

            <button className="relative overflow-hidden group px-6 py-2 bg-transparent border border-white/20 hover:border-pagani-gold transition-colors duration-300">
                <span className="font-rajdhani font-semibold text-sm md:text-base tracking-[0.2em] uppercase text-white group-hover:text-pagani-gold transition-colors">
                    Inquire Now
                </span>
                <div className="absolute inset-0 bg-pagani-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
        </motion.nav>
    );
}
