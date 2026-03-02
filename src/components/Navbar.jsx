import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const navLinks = ['Work', 'Studio', 'Contact'];

    return (
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-12 py-4 z-[1000] bg-[#cfc1ae]/60 backdrop-blur-xl font-outfit border-b border-[#141414]/10">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="flex items-center gap-2"
            >
                <a href="/" className="text-[11px] md:text-[13px] uppercase font-druk font-bold tracking-widest text-[#141414] no-underline">
                    AURA STUDIO
                </a>
            </motion.div>

            <div className="flex gap-6 md:gap-10">
                {navLinks.map((link, index) => (
                    <motion.a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                        className="text-[11px] md:text-[13px] text-[#141414] no-underline uppercase tracking-widest hover:opacity-50 transition-opacity font-medium"
                    >
                        {link}
                    </motion.a>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
