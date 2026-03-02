import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GalleryScroll = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    }); // This tracks scroll natively for the element's height

    // We translate the x-axis from 0% to the end of the container
    // Because we have 4 images + spacing, we want to scroll leftwards significantly
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

    const images = [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2000&auto=format&fit=crop", // abstract art
        "https://images.unsplash.com/photo-1520114002476-b6b677a29583?q=80&w=2000&auto=format&fit=crop", // holding camera
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop", // portrait
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop", // interior
        "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?q=80&w=1974&auto=format&fit=crop", // sculpture
    ];

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[#cfc1ae]">
            {/* The sticky container that holds the horizontal track */}
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-8 px-6 md:px-20 lg:px-40 pb-20 pt-20">

                    {/* Header Card / Intro to Gallery */}
                    <div className="min-w-[300px] md:min-w-[500px] flex flex-col justify-center">
                        <h2 className="text-4xl md:text-6xl lg:text-8xl font-druk uppercase text-[#141414] leading-[0.85] tracking-tighter m-0 mb-6">
                            SELECTED<br />WORKS
                        </h2>
                        <p className="font-outfit text-base md:text-xl text-[#141414]/80 max-w-[400px]">
                            A curated selection of our finest moments. Scroll down to journey through the gallery.
                        </p>
                    </div>

                    {/* Image Cards */}
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="relative min-w-[75vw] md:min-w-[600px] lg:min-w-[800px] h-[50vh] md:h-[70vh] rounded-[30px] overflow-hidden group shadow-2xl"
                        >
                            <img
                                src={src}
                                alt={`Gallery Item ${index + 1}`}
                                className="w-full h-full object-cover grayscale-[20%] transition-transform duration-1000 group-hover:scale-105"
                            />
                            {/* Hover Overlay Title (Optional Aesthetic) */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <span className="text-[#cfc1ae] font-druk text-xl md:text-3xl tracking-widest uppercase opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                    View Project
                                </span>
                            </div>
                        </div>
                    ))}

                    {/* Spacer for the end of the scroll */}
                    <div className="min-w-[10vw]"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default GalleryScroll;
