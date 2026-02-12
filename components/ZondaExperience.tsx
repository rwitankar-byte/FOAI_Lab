"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    // Opacity Transforms for sections
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -50]);
    const heroPointerEvents = useTransform(scrollYProgress, (v) => (v < 0.3 ? "auto" : "none"));

    const designOpacity = useTransform(scrollYProgress, [0.3, 0.35, 0.6, 0.65], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.35, 0.6, 0.65], [50, 0, 0, -50]);

    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.7, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.65, 0.7], [50, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10 font-rajdhani text-white">
            {/* SECTION 1: HERO */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents }}
                className="absolute inset-0 flex flex-col justify-center items-start px-8 md:px-24"
            >
                <div className="border-l-2 border-pagani-gold pl-6 py-2 bg-black/40 backdrop-blur-sm">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="font-orbitron text-4xl md:text-7xl font-bold tracking-widest mb-2"
                    >
                        {carData.name}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="text-2xl md:text-3xl text-pagani-gold font-semibold tracking-wider mb-6"
                    >
                        {carData.price}
                    </motion.p>
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="pointer-events-auto px-8 py-3 border border-white/30 hover:bg-pagani-gold hover:text-black hover:border-pagani-gold transition-all duration-300 uppercase tracking-[0.2em] text-sm md:text-base"
                    >
                        Inquire Now
                    </motion.button>
                </div>

                {/* HUD Elements */}
                <div className="absolute bottom-12 right-12 flex gap-4 text-xs tracking-widest opacity-60">
                    <div>SCROLL TO EXPLORE</div>
                    <div className="animate-bounce">↓</div>
                </div>
            </motion.div>

            {/* SECTION 2: DESIGN */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute inset-0 flex flex-col justify-center items-end px-8 md:px-24 text-right"
            >
                <div className="max-w-xl border-r-2 border-pagani-gold pr-6 py-4 bg-black/40 backdrop-blur-sm">
                    <h2 className="font-orbitron text-3xl md:text-5xl font-bold tracking-widest mb-4 text-pagani-gold">
                        {carData.design.title}
                    </h2>
                    <p className="text-lg md:text-xl leading-relaxed text-gray-200">
                        {carData.design.description}
                    </p>
                </div>
            </motion.div>

            {/* SECTION 3: ENGINE */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute inset-0 flex flex-col justify-center items-end px-8 md:px-24"
            >
                <div className="w-full max-w-md border border-pagani-gold/30 bg-black/60 backdrop-blur-md p-8 relative overflow-hidden">
                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-pagani-gold" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-pagani-gold" />

                    <h2 className="font-orbitron text-3xl md:text-5xl font-bold tracking-widest mb-8 text-white border-b border-white/10 pb-4">
                        {carData.engine.title}
                    </h2>

                    <div className="space-y-4">
                        {Object.entries(carData.engine.specs).map(([key, value]) => (
                            <div key={key} className="flex justify-between items-center border-b border-white/5 pb-2">
                                <span className="uppercase text-pagani-gold tracking-wider text-sm">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                <span className="font-orbitron text-lg tracking-wide">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
