import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const navLinks = ['Portfolio', 'Our Vision', 'Clients', 'Contact'];

    return (
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-[60px] py-5 z-[1000] bg-studio-beige/80 backdrop-blur-md font-outfit">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-[22px] uppercase font-druk font-extrabold"
            >
                <a href="/" className="text-studio-black">Aura Studio</a>
            </motion.div>

            <div className="flex gap-[15px]">
                {navLinks.map((link, index) => (
                    <motion.a
                        key={link}
                        href={`#${link.toLowerCase().replace(' ', '-')}`}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                        className="px-5 py-2 border border-studio-black/20 rounded-[30px] text-sm text-studio-black no-underline transition-all duration-300 hover:bg-studio-black hover:text-studio-beige hover:border-studio-black font-medium"
                    >
                        {link}
                    </motion.a>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
