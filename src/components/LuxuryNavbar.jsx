import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';

const LuxuryNavbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setScrolled(latest > 50);
        });
    }, [scrollY]);

    const navLinks = ['Philosophy', 'Gallery', 'Projects', 'Contact'];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 w-full z-[1000] px-6 md:px-12 py-5 flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-studio-bg/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent'}`}
        >
            {/* Logo */}
            <div className="flex items-center">
                <a href="/" className="text-studio-text no-underline flex flex-col items-start gap-1 group">
                    <span className="font-druk text-lg md:text-xl uppercase tracking-widest leading-none">AURA</span>
                    <span className="font-outfit text-[8px] md:text-[10px] tracking-[4px] text-studio-accent uppercase group-hover:text-studio-text transition-colors">Studios</span>
                </a>
            </div>

            {/* Links */}
            <div className="hidden md:flex gap-10 items-center">
                {navLinks.map((link, index) => (
                    <motion.a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 + (index * 0.1) }}
                        className="font-outfit text-sm font-bold text-studio-muted hover:text-studio-text no-underline uppercase tracking-widest transition-colors relative group"
                    >
                        {link}
                        <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-studio-accent transition-all duration-300 group-hover:w-full"></span>
                    </motion.a>
                ))}
            </div>

            {/* CTA */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="px-6 py-2 border border-white/50 text-white text-xs font-outfit font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300"
            >
                Inquire
            </motion.button>
        </motion.nav>
    );
};

export default LuxuryNavbar;
