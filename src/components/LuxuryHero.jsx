import React from 'react';
import { motion } from 'framer-motion';

const LuxuryHero = () => {
    return (
        <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-studio-bg">

            {/* Moody Background Image */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.4 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                {/* High quality fashion/editorial photography */}
                <img
                    src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop"
                    alt="Dark Studio Setup"
                    className="w-full h-full object-cover grayscale brightness-50"
                />
            </motion.div>

            {/* Vignette Overlay for extra darkness around edges */}
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-studio-bg opacity-90 z-10"></div>

            {/* Main Content */}
            <div className="z-20 flex flex-col items-center text-center px-4 max-w-[1200px] mt-10">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="font-outfit text-white text-sm md:text-base tracking-[6px] md:tracking-[10px] uppercase mb-6 font-black drop-shadow-lg"
                >
                    Excellence in Stillness
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-5xl md:text-8xl lg:text-[140px] leading-[0.85] font-druk uppercase text-white tracking-tighter drop-shadow-2xl"
                >
                    CAPTURING <br />
                    <span className="text-studio-muted/80">ETERNITY</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="font-outfit text-sm md:text-lg text-white mt-8 max-w-[600px] leading-relaxed font-normal bg-black/30 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/10"
                >
                    A premium creative agency specializing in high-end editorial, fashion, and architectural photography.
                </motion.p>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
            >
                <span className="text-[10px] text-studio-muted uppercase tracking-[4px] font-outfit">Discover</span>
                <motion.div
                    animate={{ height: ["0px", "40px", "0px"], y: [0, 20, 40], opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="w-[1px] bg-studio-accent"
                />
            </motion.div>

        </section>
    );
};

export default LuxuryHero;
