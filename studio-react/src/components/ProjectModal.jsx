import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Generates an array of varied Unsplash image URLs for the masonry grid
const generateGalleryImages = (count) => {
    const baseImages = [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop", // Portrait
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop", // Landscape
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop", // Abstract
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop", // Portrait 
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop", // Lifestyle
        "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",  // Architecture
        "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1972&auto=format&fit=crop", // Fashion
        "https://images.unsplash.com/photo-1512412046733-1eb15eb81744?q=80&w=2074&auto=format&fit=crop", // Moody
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop", // Closeup
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop", // Interior
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop", // Detail
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop", // Detail
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop", // Fashion editorial
        "https://images.unsplash.com/photo-1558507652-2d9626c4e67a?q=80&w=1974&auto=format&fit=crop", // Portrait
        "https://images.unsplash.com/photo-1585848208759-dd9a9edc11df?q=80&w=1983&auto=format&fit=crop", // Abstract fashion
        "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop", // Lighting
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", // Sneaker
        "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop", // Winter
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2070&auto=format&fit=crop", // Portrait
        "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1974&auto=format&fit=crop"  // Detail shot
    ];

    // Create an array of 50 images by repeating the base high-quality ones
    const gallery = [];
    for (let i = 0; i < count; i++) {
        gallery.push(baseImages[i % baseImages.length]);
    }

    // Simple shuffle to make it look randomized and balance columns
    return gallery.sort(() => Math.random() - 0.5);
};

const ProjectModal = ({ project, isOpen, onClose }) => {
    const [images, setImages] = useState([]);

    useEffect(() => {
        if (isOpen) {
            // Lock body scroll
            document.body.style.overflow = 'hidden';
            // Generate 50 images for the gallery when opened
            setImages(generateGalleryImages(50));
        } else {
            // Restore body scroll
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && project && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-[2000] bg-studio-bg overflow-y-auto overflow-x-hidden"
                >
                    {/* Sticky Header */}
                    <div className="sticky top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-6 bg-studio-bg/90 backdrop-blur-md border-b border-white/10">
                        <div className="flex flex-col">
                            <span className="font-outfit text-studio-accent text-xs uppercase tracking-widest mb-1">{project.category} // {project.year}</span>
                            <h2 className="font-druk text-3xl md:text-5xl uppercase text-white m-0 tracking-tighter mix-blend-difference">{project.title}</h2>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="group flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:border-studio-accent transition-colors duration-300"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white group-hover:text-studio-accent transition-colors">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Massive Masonry Gallery (50 Images) */}
                    <div className="max-w-[1920px] mx-auto px-4 md:px-8 py-12">
                        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                            {images.map((src, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: (index % 10) * 0.05 }}
                                    viewport={{ once: true, margin: "200px" }}
                                    className="relative w-full rounded-xl overflow-hidden group mb-4 break-inside-avoid shadow-lg bg-studio-surface"
                                >
                                    <img
                                        src={src}
                                        alt={`${project.title} gallery item ${index + 1}`}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop";
                                        }}
                                        className="w-full h-auto object-cover grayscale-[20%] brightness-90 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100"
                                        loading="lazy"
                                    />
                                    {/* Number Overlay */}
                                    <div className="absolute top-4 left-4 font-outfit text-white/50 text-xs font-light tracking-widest mix-blend-difference">
                                        {String(index + 1).padStart(2, '0')} // 50
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Footer Marker */}
                    <div className="w-full border-t border-white/10 py-12 flex justify-center">
                        <span className="font-druk text-4xl text-white/20 uppercase tracking-tighter">END OF ARCHIVE</span>
                    </div>

                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
