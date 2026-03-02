import React from 'react';
import { motion } from 'framer-motion';

const StudioPhilosophy = () => {
    return (
        <section id="philosophy" className="py-32 md:py-48 px-6 md:px-20 bg-studio-bg relative border-t border-white/5">
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">

                {/* Left Side: Large Statement */}
                <div>
                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-4xl md:text-6xl lg:text-7xl font-druk uppercase text-studio-text leading-[1.1] tracking-tight m-0"
                    >
                        BEYOND <br />
                        THE <span className="text-studio-accent italic font-outfit font-light lowercase">obvious</span>
                    </motion.h2>
                </div>

                {/* Right Side: Philosophy Text */}
                <div className="flex flex-col gap-8">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="font-outfit text-lg md:text-xl text-studio-muted leading-relaxed font-light"
                    >
                        Our studio is built on the belief that photography is not merely documenting reality, but elevating it. We strip away the unnecessary, seeking the profound beauty in structure, light, and raw human emotion.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="font-outfit text-lg md:text-xl text-studio-muted leading-relaxed font-light"
                    >
                        With over a decade of luxury editorial experience, we partner with brands and individuals who demand uncompromising cinematic quality and visionary art direction.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        viewport={{ once: true }}
                        className="mt-4"
                    >
                        <a href="#contact" className="inline-flex items-center gap-4 text-studio-accent font-outfit uppercase tracking-[4px] text-xs md:text-sm hover:text-white transition-colors group pb-2 border-b border-studio-accent/30 hover:border-white">
                            Read Full Story
                            <span className="w-8 h-[1px] bg-studio-accent group-hover:bg-white transition-colors group-hover:w-12 duration-300"></span>
                        </a>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default StudioPhilosophy;
