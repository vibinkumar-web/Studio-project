import React from 'react';
import { motion } from 'framer-motion';

const LuxuryFooter = () => {
    return (
        <footer id="contact" className="bg-black pt-32 pb-12 px-6 md:px-20 border-t border-white/5">
            <div className="max-w-[1400px] mx-auto flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-24"
                >
                    <span className="font-outfit text-studio-accent text-sm md:text-base tracking-[8px] uppercase mb-8">Ready to Elevate</span>
                    <h2 className="text-5xl md:text-8xl lg:text-[120px] font-druk uppercase text-studio-text leading-[0.8] m-0 mb-12 hover:text-studio-accent transition-colors cursor-pointer">
                        WORK <br /> <span className="text-studio-muted">WITH US</span>
                    </h2>
                    <a href="mailto:inquiries@aurastudios.com" className="font-outfit text-lg md:text-2xl text-studio-text border-b border-studio-accent/50 pb-2 hover:text-studio-accent hover:border-studio-accent transition-all no-underline">
                        inquiries@aurastudios.com
                    </a>
                </motion.div>

                {/* Grid Links and Copyright */}
                <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-white/10 text-center md:text-left">
                    <div className="flex flex-col gap-2">
                        <span className="font-outfit font-bold text-studio-text text-sm uppercase mb-4 tracking-widest">Studios</span>
                        <span className="font-outfit text-studio-muted text-sm font-light">London</span>
                        <span className="font-outfit text-studio-muted text-sm font-light">New York</span>
                        <span className="font-outfit text-studio-muted text-sm font-light">Paris</span>
                    </div>

                    <div className="flex flex-col gap-2">
                        <span className="font-outfit font-bold text-studio-text text-sm uppercase mb-4 tracking-widest">Connect</span>
                        <a href="#" className="font-outfit text-studio-muted text-sm hover:text-studio-accent no-underline transition-colors">Instagram</a>
                        <a href="#" className="font-outfit text-studio-muted text-sm hover:text-studio-accent no-underline transition-colors">Behance</a>
                        <a href="#" className="font-outfit text-studio-muted text-sm hover:text-studio-accent no-underline transition-colors">LinkedIn</a>
                    </div>

                    <div className="flex flex-col justify-end items-center md:items-end font-outfit tracking-wider text-xs text-studio-muted/50 uppercase">
                        <span>© {new Date().getFullYear()} AURA STUDIOS INC.</span>
                        <span className="mt-2">All Rights Reserved.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default LuxuryFooter;
