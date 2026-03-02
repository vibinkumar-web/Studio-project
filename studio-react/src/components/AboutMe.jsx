import React from 'react';
import { motion } from 'framer-motion';

const AboutMe = () => {
    return (
        <section id="about" className="py-20 border-b-2 border-studio-black">
            {/* Top Section: Title & Text */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 mb-12">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-2xl md:text-3xl lg:text-4xl font-druk uppercase m-0 leading-tight tracking-wider"
                >
                    ABOUT ME
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <p className="font-outfit text-base md:text-lg leading-relaxed m-0 text-studio-black/80 max-w-[800px]">
                        Starting her career in fashion photography at the age of 18. It was on the sets of high-end brand campaigns and fashion shows that Amelia learnt the technicalities of what has become her signature style. Having always been drawn to sociological documentary photography, Amelia applies her classic and energetic style seamlessly to her portraiture and documentary projects.
                    </p>
                </motion.div>
            </div>

            {/* Bottom Section: 3 Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[300px] md:h-[400px]">
                {[
                    "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop", // Camera lens
                    "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop", // Nature/Leaves (similar vibe)
                    "https://images.unsplash.com/photo-1626244795551-39656a42a03f?q=80&w=2070&auto=format&fit=crop"  // Hands holding camera
                ].map((src, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
                        viewport={{ once: true }}
                        className="rounded-[24px] overflow-hidden group h-full"
                    >
                        <img
                            src={src}
                            alt={`About portfolio ${index + 1}`}
                            className="w-full h-full object-cover grayscale-[20%] transition-transform duration-700 group-hover:scale-105"
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default AboutMe;
