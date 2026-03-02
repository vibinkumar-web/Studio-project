import React from 'react';
import { motion } from 'framer-motion';

const FeaturedWorks = () => {
    const works = [
        {
            title: "ART DIRECTOR",
            year: "2021",
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2000&auto=format&fit=crop" // Abstract/Art studio vibe
        },
        {
            title: "PHOTOGRAPHER",
            year: "2021",
            image: "https://images.unsplash.com/photo-1520114002476-b6b677a29583?q=80&w=2000&auto=format&fit=crop" // Holding camera
        },
        {
            title: "VIDEOGRAPHER",
            year: "2022",
            image: "https://images.unsplash.com/photo-1518110924976-163e9f4a0a4b?q=80&w=2000&auto=format&fit=crop" // Videography vibe
        }
    ];

    return (
        <section className="py-20 border-b-2 border-studio-black">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-7xl font-druk uppercase mb-16 text-studio-black text-center"
            >
                FEATURED WORKS
            </motion.h2>

            <div className="flex flex-col gap-4">
                {works.map((work, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="relative h-[120px] md:h-[180px] lg:h-[220px] rounded-[24px] overflow-hidden group cursor-pointer"
                    >
                        {/* Background Image */}
                        <div className="absolute inset-0 w-full h-full">
                            <img
                                src={work.image}
                                alt={work.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Dark Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
                        </div>

                        {/* Content */}
                        <div className="relative h-full flex justify-between items-center px-8 md:px-12 z-10">
                            <h3 className="text-white text-2xl md:text-4xl lg:text-5xl font-druk uppercase tracking-wider m-0">
                                {work.title}
                            </h3>
                            <span className="text-white font-outfit text-sm md:text-base tracking-widest font-bold">
                                {work.year}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedWorks;
