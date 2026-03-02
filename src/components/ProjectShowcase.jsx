import React from 'react';
import { motion } from 'framer-motion';

const ProjectShowcase = () => {
    const projects = [
        {
            title: "NEON DREAMS",
            category: "Art Direction",
            bgColor: "bg-pastel-blue",
            textColor: "text-pastel-dark",
            image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=1974&auto=format&fit=crop" // Abstract pastel mesh
        },
        {
            title: "SOFT FOCUS",
            category: "Photography",
            bgColor: "bg-pastel-purple",
            textColor: "text-pastel-dark",
            image: "https://images.unsplash.com/photo-1518110924976-163e9f4a0a4b?q=80&w=2000&auto=format&fit=crop" // Videographer
        },
        {
            title: "URBAN ZEN",
            category: "Campaign",
            bgColor: "bg-pastel-yellow",
            textColor: "text-pastel-dark",
            image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop" // Nature/Leaves
        }
    ];

    return (
        <section id="work" className="py-20 md:py-40 px-6 md:px-20 bg-white">
            <div className="max-w-[1400px] mx-auto">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
                    <h2 className="text-5xl md:text-8xl lg:text-[120px] font-druk uppercase text-pastel-dark leading-[0.85] tracking-tighter m-0">
                        OUR<br />WORK
                    </h2>
                    <p className="font-outfit text-base md:text-xl text-pastel-dark/80 max-w-[400px] font-medium">
                        A collection of projects where color meets motion. We love pushing boundaries.
                    </p>
                </div>

                {/* Project Cards Grid / Stack */}
                <div className="flex flex-col gap-20 md:gap-40">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true, margin: "-100px" }}
                            className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
                        >
                            {/* Image Container */}
                            <div className={`w-full md:w-3/5 aspect-[4/3] md:aspect-auto md:h-[600px] rounded-[40px] overflow-hidden p-4 md:p-8 ${project.bgColor}`}>
                                <div className="w-full h-full rounded-[24px] overflow-hidden relative group shadow-2xl">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                                    />
                                    {/* Playful Hover Sticker */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="bg-pastel-pink text-pastel-dark font-druk text-xl uppercase tracking-widest px-8 py-4 rounded-full rotate-[-10deg] shadow-lg">
                                            VIEW
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Text Container */}
                            <div className="w-full md:w-2/5 flex flex-col justify-center">
                                <span className="font-outfit text-sm md:text-base font-bold uppercase tracking-widest text-pastel-dark mb-4 border border-pastel-dark/20 px-4 py-1 rounded-full w-max">
                                    {project.category}
                                </span>
                                <h3 className="text-4xl md:text-6xl lg:text-7xl font-druk uppercase text-pastel-dark leading-none tracking-tight m-0 hover:text-pastel-blue transition-colors cursor-pointer">
                                    {project.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default ProjectShowcase;
