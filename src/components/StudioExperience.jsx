import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const StudioExperience = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start center", "end center"]
    });

    // The text reveals word by word or line by line by changing opacity from 0.1 to 1 based on scroll
    const text1Opacity = useTransform(scrollYProgress, [0, 0.2], [0.1, 1]);
    const text2Opacity = useTransform(scrollYProgress, [0.1, 0.4], [0.1, 1]);
    const text3Opacity = useTransform(scrollYProgress, [0.3, 0.6], [0.1, 1]);
    const text4Opacity = useTransform(scrollYProgress, [0.5, 0.8], [0.1, 1]);

    const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section id="studio" ref={sectionRef} className="py-32 px-6 md:px-20 lg:px-40 min-h-[150vh] bg-[#141414] text-[#cfc1ae] relative overflow-hidden font-outfit">
            <div className="max-w-[1200px] mx-auto z-10 relative mt-[20vh]">
                <h3 className="text-3xl md:text-5xl lg:text-7xl font-medium leading-[1.2] tracking-tight m-0">
                    <motion.span style={{ opacity: text1Opacity }} className="block mb-4">
                        We don't just take pictures.
                    </motion.span>
                    <motion.span style={{ opacity: text2Opacity }} className="block mb-4">
                        We craft visual narratives that
                    </motion.span>
                    <motion.span style={{ opacity: text3Opacity }} className="block mb-4">
                        resonate, endure, and provoke.
                    </motion.span>
                    <motion.span style={{ opacity: text4Opacity }} className="block font-light italic text-[#cfc1ae]/80">
                        Welcome to Aura Studio.
                    </motion.span>
                </h3>
            </div>

            {/* Floating Image Parallax */}
            <motion.div
                style={{ y: imageY }}
                className="absolute right-[-10vw] md:right-10 top-1/4 w-[60vw] md:w-[400px] h-[600px] rounded-[30px] overflow-hidden opacity-30 pointer-events-none z-0 mix-blend-luminosity"
            >
                <img
                    src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop"
                    alt="Abstract Photography Setup"
                    className="w-full h-full object-cover grayscale"
                />
            </motion.div>
        </section>
    );
};

export default StudioExperience;
