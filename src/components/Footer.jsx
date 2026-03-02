import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="pt-20 pb-10 px-5 md:px-[60px] max-w-[1920px] mx-auto bg-studio-beige border-t-0">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
                {/* Left Side: Contact */}
                <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-outfit text-lg md:text-xl text-studio-black">Say hello</span>
                        <motion.span
                            animate={{ rotate: [0, 20, 0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                            className="text-xl"
                        >
                            👋
                        </motion.span>
                    </div>
                    <a href="mailto:hello@gmail.com" className="font-outfit text-xl md:text-2xl text-studio-black hover:opacity-70 transition-opacity no-underline">
                        hello@gmail.com
                    </a>
                </div>

                {/* Right Side: Social Links */}
                <div className="flex flex-col items-start md:items-end gap-1">
                    {['LinkedIn', 'Instagram', 'Twitter'].map((social) => (
                        <a
                            key={social}
                            href="#"
                            className="font-outfit text-base md:text-lg text-studio-black hover:opacity-70 transition-opacity no-underline"
                        >
                            {social}
                        </a>
                    ))}
                </div>
            </div>

            {/* Bottom Giant Text */}
            <div className="w-full flex justify-center bg-[#111111] rounded-[24px] py-6 md:py-10 px-4 mt-8">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-[12vw] xl:text-[200px] leading-[0.8] tracking-tighter font-druk uppercase text-[#cfc1ae] m-0 text-center w-full"
                >
                    PHOTOGRAPHY
                </motion.h1>
            </div>
        </footer>
    );
};

export default Footer;
