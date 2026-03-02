import React from 'react';
import { motion } from 'framer-motion';

const AppleFooter = () => {
    return (
        <footer id="contact" className="bg-[#cfc1ae] flex flex-col items-center justify-between pb-8 pt-32 px-6 md:px-20 border-t border-[#141414]/10">

            {/* Massive Call to Action */}
            <div className="w-full max-w-[1200px] flex flex-col items-center text-center mb-24">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-8xl lg:text-9xl font-druk uppercase text-[#141414] leading-[0.8] m-0 mb-6"
                >
                    LET'S TALK
                </motion.h2>
                <motion.a
                    href="mailto:hello@aurastudio.com"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-lg md:text-2xl font-outfit text-[#141414] hover:opacity-50 transition-opacity no-underline border-b border-[#141414]"
                >
                    hello@aurastudio.com
                </motion.a>
            </div>

            {/* Minimalist Bottom Bar */}
            <div className="w-full max-w-[1920px] flex flex-col md:flex-row justify-between items-center gap-6 text-[#141414] font-outfit text-xs md:text-sm uppercase tracking-widest pt-8 border-t border-[#141414]/10">
                <div className="flex gap-6">
                    <a href="#" className="hover:opacity-50 transition-opacity no-underline">Instagram</a>
                    <a href="#" className="hover:opacity-50 transition-opacity no-underline">Twitter</a>
                    <a href="#" className="hover:opacity-50 transition-opacity no-underline">LinkedIn</a>
                </div>
                <div>
                    &copy; {new Date().getFullYear()} Aura Studio. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default AppleFooter;
