import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AppleHero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    });

    // Typography Opacity and Scale Effects driven by scroll
    const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
    const titleY = useTransform(scrollYProgress, [0, 0.4], [0, -100]);

    const subtitleOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.8], [0, 1, 0]);
    const subtitleY = useTransform(scrollYProgress, [0.1, 0.5, 0.8], [50, 0, -50]);

    const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
    const imageOpacity = useTransform(scrollYProgress, [0.5, 1], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-[200vh] bg-[#cfc1ae]">
            <div className="sticky top-0 h-screen w-full flex flex-col items-center overflow-hidden">

                {/* Background Image that scales as you scroll */}
                <motion.div
                    style={{ scale: imageScale, opacity: imageOpacity }}
                    className="absolute inset-0 z-0 origin-center"
                >
                    <img
                        src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop"
                        alt="Background Studio Lens"
                        className="w-full h-full object-cover grayscale-[30%] opacity-20"
                    />
                </motion.div>

                {/* Primary Huge Title */}
                <motion.div
                    style={{ opacity: titleOpacity, y: titleY }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4 z-10 flex flex-col items-center justify-center text-center"
                >
                    <h1 className="text-[15vw] md:text-[200px] leading-[0.8] tracking-tighter font-druk uppercase text-[#141414] m-0 drop-shadow-sm">
                        VISION
                    </h1>
                    <p className="font-outfit text-sm md:text-lg tracking-[8px] md:tracking-[16px] uppercase font-bold text-[#141414] mt-6">
                        Creative Studio & Photography
                    </p>
                </motion.div>

                {/* Secondary Reveal Title */}
                <motion.div
                    style={{ opacity: subtitleOpacity, y: subtitleY }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-6 md:px-20 z-20 flex flex-col items-center justify-center text-center"
                >
                    <h2 className="text-4xl md:text-7xl lg:text-8xl leading-tight tracking-tight font-outfit font-light text-[#141414] m-0 max-w-[1200px]">
                        We capture <span className="font-medium italic">emotion</span>.<br />
                        We frame <span className="font-bold underline decoration-2 underline-offset-8">time</span>.
                    </h2>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: titleOpacity }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] uppercase font-bold tracking-widest font-outfit text-[#141414]">Scroll</span>
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="w-[1px] h-12 bg-[#141414]"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default AppleHero;
