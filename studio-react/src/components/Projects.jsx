import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
    return (
        <section id="projects" className="py-20 border-b-2 border-studio-black">
            <div className="flex justify-between items-end mb-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl lg:text-7xl font-druk uppercase m-0 leading-none tracking-wider text-studio-black"
                >
                    PROJECTS
                </motion.h2>
                <motion.a
                    href="#all-projects"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="group flex items-center gap-2 text-sm md:text-base font-druk uppercase tracking-widest text-studio-black hover:opacity-70 transition-opacity no-underline mb-2"
                >
                    SHOW ALL
                    <span className="w-6 h-6 rounded-full bg-studio-black flex items-center justify-center text-studio-beige group-hover:bg-[#111111] transition-colors">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </motion.a>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[250px_250px_400px] gap-4 h-auto md:h-[950px]">

                {/* 1. Top Left Square (Landscape/Path) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="md:col-span-1 md:row-span-1 rounded-[24px] overflow-hidden group h-[250px] md:h-full"
                >
                    <img
                        src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=2070&auto=format&fit=crop"
                        alt="Project 1"
                        className="w-full h-full object-cover grayscale-[20%] transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* 2. Top Middle Square (Portrait) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="md:col-span-1 md:row-span-1 rounded-[24px] overflow-hidden group h-[250px] md:h-full"
                >
                    <img
                        src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop"
                        alt="Project 2"
                        className="w-full h-full object-cover grayscale-[20%] transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* 3. Top Right Tall Rectangle (Interior) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="md:col-span-2 md:row-span-2 rounded-[24px] overflow-hidden group h-[500px] md:h-full"
                >
                    <img
                        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop"
                        alt="Project 3"
                        className="w-full h-full object-cover grayscale-[20%] transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* 4. Middle Left Wide Rectangle (Desk Setup) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="md:col-span-2 md:row-span-1 rounded-[24px] overflow-hidden group h-[250px] md:h-full"
                >
                    <img
                        src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070&auto=format&fit=crop"
                        alt="Project 4"
                        className="w-full h-full object-cover grayscale-[20%] transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

                {/* 5. Bottom Full Width Rectangle (Sculpture Grayscale) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="md:col-span-4 md:row-span-1 rounded-[24px] overflow-hidden group h-[300px] md:h-full"
                >
                    <img
                        src="https://images.unsplash.com/photo-1544984243-ec57ea16fe25?q=80&w=1974&auto=format&fit=crop"
                        alt="Project 5"
                        className="w-full h-full object-cover grayscale-[80%] transition-transform duration-700 group-hover:scale-105"
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default Projects;
