import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MasonryGallery = () => {
    // High-Quality Unsplash Fashion/Editorial Images
    // Reordered to mathematically balance CSS columns and close gaps
    const allImages = [
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop", // Portrait 
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop", // Abstract macro
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop", // Fashion wide
        "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1972&auto=format&fit=crop", // Fashion 2

        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop", // Lifestyle
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop", // Portrait tall
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop", // Interior architectural
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop", // Fashion details

        "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",  // Architecture
        "https://images.unsplash.com/photo-1512412046733-1eb15eb81744?q=80&w=2074&auto=format&fit=crop", // Moody portrait
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop", // Face closeup
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop", // Details

        // Additional images for Load More
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2070&auto=format&fit=crop", // Minimalist portrait
        "https://images.unsplash.com/photo-1558507652-2d9626c4e67a?q=80&w=1974&auto=format&fit=crop", // Portrait
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop", // Fashion editorial
        "https://images.unsplash.com/photo-1585848208759-dd9a9edc11df?q=80&w=1983&auto=format&fit=crop", // Abstract fashion
        "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop", // Creative lighting
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", // Sneaker / lifestyle
        "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop", // Winter fashion
        "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1974&auto=format&fit=crop"  // Detail shot
    ];

    const [visibleCount, setVisibleCount] = useState(12);

    const loadMore = () => {
        setVisibleCount(prev => Math.min(prev + 8, allImages.length));
    };

    const displayedImages = allImages.slice(0, visibleCount);

    return (
        <section id="gallery" className="py-20 md:py-32 px-4 md:px-8 bg-studio-surface border-t border-white/5">
            <div className="max-w-[1920px] mx-auto">

                {/* Header */}
                <div className="flex flex-col items-center mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl lg:text-8xl font-druk uppercase text-studio-text tracking-tighter m-0 pb-4"
                    >
                        THE <span className="text-studio-accent italic font-outfit font-light lowercase px-4">archive</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="font-outfit text-studio-muted text-sm md:text-base uppercase tracking-[6px]"
                    >
                        Selected Works 2021-2024
                    </motion.p>
                </div>

                {/* Pinterest Style Masonry Grid */}
                {/* We use CSS columns for authentic masonry. Break-inside-avoid prevents images cutting in half. */}
                <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    {displayedImages.map((src, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: (index % 4) * 0.1 }} // Staggered reveal based on column approx
                            viewport={{ once: true, margin: "100px" }}
                            className="relative w-full rounded-xl overflow-hidden group mb-4 break-inside-avoid shadow-[0_10px_40px_rgba(0,0,0,0.5)] bg-studio-bg"
                        >
                            <img
                                src={src}
                                alt={`Gallery item ${index + 1} `}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop";
                                }}
                                className="w-full h-auto object-cover grayscale-[30%] brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105"
                                loading="lazy"
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                                <span className="text-studio-accent font-outfit text-xs uppercase tracking-widest mb-1">Editorial</span>
                                <span className="text-white font-druk text-xl uppercase tracking-wider">View Series</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Load More Button */}
                {visibleCount < allImages.length && (
                    <div className="flex justify-center mt-20">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={loadMore}
                            className="px-10 py-4 border border-studio-muted/30 text-studio-text font-outfit uppercase tracking-widest text-sm hover:border-studio-accent hover:text-studio-accent transition-colors duration-300 cursor-pointer"
                        >
                            Load More Archives
                        </motion.button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default MasonryGallery;
