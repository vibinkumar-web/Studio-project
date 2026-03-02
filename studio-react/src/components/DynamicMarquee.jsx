import React from 'react';
import { motion } from 'framer-motion';

const DynamicMarquee = () => {
    // We duplicate the text multiple times to create a seamless loop
    const text = " WE BUILD DIGITAL EXPERIENCES · WE BUILD DIGITAL EXPERIENCES · WE BUILD DIGITAL EXPERIENCES ·";

    return (
        <section className="bg-pastel-yellow py-10 md:py-20 overflow-hidden border-y-4 border-pastel-dark flex items-center">
            <div className="relative flex whitespace-nowrap">
                {/* First Marquee Track */}
                <motion.div
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                    className="flex text-[10vw] md:text-[8vw] font-druk uppercase text-pastel-dark leading-none tracking-widest pl-4"
                >
                    {text}
                </motion.div>

                {/* Second Marquee Track (Follows immediately after the first for seamless loop) */}
                <motion.div
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                    className="flex text-[10vw] md:text-[8vw] font-druk uppercase text-pastel-dark leading-none tracking-widest absolute top-0 left-full"
                >
                    {text}
                </motion.div>
            </div>
        </section>
    );
};

export default DynamicMarquee;
