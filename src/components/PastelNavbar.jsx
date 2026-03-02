import React from 'react';
import { motion } from 'framer-motion';

const PastelNavbar = () => {
    const navLinks = ['Work', 'Vibe', 'Contact'];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] flex justify-between items-center px-6 py-4 z-[1000] bg-white/40 backdrop-blur-xl rounded-full border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
        >
            <div className="flex items-center gap-2">
                <a href="/" className="text-sm md:text-base uppercase font-druk font-bold text-pastel-dark no-underline tracking-wide">
                    AURA*
                </a>
            </div>

            <div className="flex gap-4 md:gap-8">
                {navLinks.map((link, index) => (
                    <motion.a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-xs md:text-sm text-pastel-dark no-underline uppercase tracking-widest font-bold"
                    >
                        {link}
                    </motion.a>
                ))}
            </div>

            <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "#BFFCC6" }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:block px-5 py-2 bg-pastel-dark text-white rounded-full text-xs font-bold uppercase tracking-widest transition-colors"
            >
                Hire Us
            </motion.button>
        </motion.nav>
    );
};

export default PastelNavbar;
