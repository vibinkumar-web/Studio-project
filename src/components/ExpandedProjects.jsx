import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectModal from './ProjectModal';

const ExpandedProjects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            title: "TRADITIONAL",
            category: "Classic Ceremony",
            year: "2024",
            image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1974&auto=format&fit=crop"
        },
        {
            title: "CANDID",
            category: "Unposed Moments",
            year: "2023",
            image: "https://images.unsplash.com/photo-1512412046733-1eb15eb81744?q=80&w=2074&auto=format&fit=crop"
        },
        {
            title: "COUPLE SHOOT",
            category: "Pre-Wedding",
            year: "2023",
            image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop"
        },
        {
            title: "DRONE SHOOTS",
            category: "Aerial Perspectives",
            year: "2022",
            image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop"
        },
        {
            title: "VIDEOGRAPHY",
            category: "Cinematic Films",
            year: "2022",
            image: "https://images.unsplash.com/photo-1518110924976-163e9f4a0a4b?q=80&w=2000&auto=format&fit=crop"
        }
    ];

    return (
        <section id="projects" className="py-40 md:py-32 px-6 md:px-20 bg-studio-bg">
            <div className="max-w-[1430px] mx-auto">
                <div className="border-b border-white/10 pb-6 mb-12 flex justify-between items-end">
                    <h2 className="text-3xl md:text-5xl font-druk uppercase text-studio-text m-0">
                        FEATURED <span className="text-studio-muted">CASE STUDIES</span>
                    </h2>
                    <span className="font-outfit text-studio-accent uppercase tracking-widest text-xs md:text-sm hidden sm:block">Explore the work</span>
                </div>

                <div className="flex flex-col">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            onClick={() => setSelectedProject(project)}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            viewport={{ once: true }}
                            className="group flex flex-col md:flex-row items-center border-b border-white/5 py-10 gap-8 md:gap-16 hover:bg-white/5 transition-colors cursor-pointer px-4 md:px-8 rounded-2xl"
                        >
                            {/* Project Counter */}
                            <div className="hidden lg:block font-outfit text-studio-muted/50 text-xl font-light w-12">
                                0{index + 1}
                            </div>

                            {/* Image Reveal */}
                            <div className="w-full md:w-1/3 aspect-[4/3] rounded-xl overflow-hidden relative shadow-2xl">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop";
                                    }}
                                    className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105"
                                />
                            </div>

                            {/* Project Details */}
                            <div className="w-full md:w-2/3 flex flex-col justify-center">
                                <div className="flex justify-between items-start mb-4 overflow-hidden">
                                    <h3 className="text-3xl md:text-5xl lg:text-7xl font-druk uppercase text-studio-text m-0 group-hover:text-studio-accent transition-colors duration-500 text-left break-words min-w-0 pr-4">
                                        {project.title}
                                    </h3>
                                    <span className="font-outfit text-studio-muted font-light mt-2 hidden sm:block shrink-0">{project.year}</span>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="font-outfit text-xs md:text-sm text-studio-muted uppercase tracking-[4px] border border-studio-muted/30 px-4 py-1 rounded-full group-hover:border-studio-accent/50 transition-colors">
                                        {project.category}
                                    </span>
                                    <span className="w-12 h-[1px] bg-studio-muted group-hover:bg-studio-accent group-hover:w-24 transition-all duration-500 hidden md:block"></span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Render Modal outside normal flow */}
            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
};

export default ExpandedProjects;
