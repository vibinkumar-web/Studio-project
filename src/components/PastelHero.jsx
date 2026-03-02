import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const PastelHero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax movements for background floating shapes/images
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, 300]);

    return (
        <section ref={containerRef} className="relative h-screen w-full bg-pastel-pink overflow-hidden flex flex-col items-center justify-center pt-20">

            {/* Massive Foreground Typography */}
            <div className="z-10 text-center flex flex-col items-center px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: "spring", bounce: 0.4, duration: 1 }}
                    className="overflow-hidden"
                >
                    <h1 className="text-[12vw] md:text-[150px] leading-[0.8] tracking-tighter font-druk uppercase text-pastel-dark m-0 mix-blend-overlay opacity-90">
                        STUDIO
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: "spring", bounce: 0.4, duration: 1, delay: 0.2 }}
                >
                    <h1 className="text-[12vw] md:text-[150px] leading-[0.8] tracking-tighter font-druk uppercase text-white m-0 drop-shadow-xl relative z-20">
                        VIBES
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="font-outfit text-sm md:text-xl text-pastel-dark font-bold tracking-[4px] md:tracking-[8px] uppercase mt-8 bg-white/50 px-6 py-2 rounded-full backdrop-blur-sm"
                >
                    Making the internet fun again.
                </motion.p>
            </div>

            {/* Parallax Floating Images */}

            {/* Image 1: Top Left */}
            <motion.div
                style={{ y: y1 }}
                className="absolute top-[15%] left-[5%] md:left-[15%] w-[120px] md:w-[250px] h-[160px] md:h-[350px] rounded-[30px] overflow-hidden shadow-2xl rotate-[-12deg] z-0"
            >
                <img src="https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1974&auto=format&fit=crop" alt="Abstract Pastel" className="w-full h-full object-cover" />
            </motion.div>

            {/* Image 2: Bottom Right */}
            <motion.div
                style={{ y: y2 }}
                className="absolute bottom-[10%] right-[5%] md:right-[15%] w-[150px] md:w-[300px] h-[200px] md:h-[400px] rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl rotate-[8deg] z-30"
            >
                <img src="https://images.unsplash.com/photo-1505909182942-e2f09aee3e89?q=80&w=2072&auto=format&fit=crop" alt="Pastel Geometry" className="w-full h-full object-cover" />
            </motion.div>

            {/* Image 3: Center Left Background */}
            <motion.div
                style={{ y: y3 }}
                className="absolute top-[60%] left-[2%] md:left-[25%] w-[80px] md:w-[150px] h-[100px] md:h-[200px] rounded-full overflow-hidden shadow-lg rotate-[25deg] z-0 blur-[2px]"
            >
                <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop" alt="Abstract Blur" className="w-full h-full object-cover" />
            </motion.div>

            {/* Bottom Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-pastel-dark font-bold uppercase tracking-widest text-[10px]"
            >
                Scroll Down
                <div className="w-1 h-8 bg-pastel-dark rounded-full"></div>
            </motion.div>

        </section>
    );
};

export default PastelHero;
