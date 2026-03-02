import React from 'react';
import { motion } from 'framer-motion';

const PlayfulFooter = () => {
    return (
        <footer id="contact" className="bg-pastel-green py-20 md:py-40 px-6 md:px-20 border-t-4 border-pastel-dark flex flex-col items-center justify-center relative overflow-hidden">

            {/* Background Decor */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="absolute top-[-20%] right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-pastel-pink rounded-full blur-[100px] opacity-60 z-0"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                className="absolute bottom-[-10%] left-[-10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-pastel-blue rounded-full blur-[100px] opacity-60 z-0"
            />

            {/* Massive Playful Contact */}
            <div className="z-10 text-center flex flex-col items-center">
                <motion.a
                    href="mailto:hello@aurastudio.com"
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-[12vw] md:text-[180px] lg:text-[220px] font-druk uppercase text-pastel-dark leading-[0.8] tracking-tighter hover:text-white transition-colors cursor-pointer drop-shadow-xl no-underline"
                >
                    SAY HELLO
                </motion.a>

                <div className="mt-12 flex flex-wrap justify-center gap-4 md:gap-8">
                    {['Instagram', 'Twitter', 'Dribbble', 'Behance'].map((social, index) => (
                        <motion.a
                            key={index}
                            href="#"
                            whileHover={{ y: -5, scale: 1.1, backgroundColor: "#FFB5E8" }}
                            className="px-6 md:px-8 py-3 bg-white text-pastel-dark font-bold font-outfit uppercase tracking-widest text-sm md:text-base rounded-full shadow-lg transition-colors border-2 border-transparent hover:border-pastel-dark no-underline"
                        >
                            {social}
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Bottom Copyright */}
            <div className="absolute bottom-6 w-full text-center z-10 font-outfit text-pastel-dark/60 text-xs md:text-sm uppercase tracking-widest font-bold px-4">
                © {new Date().getFullYear()} AURA STUDIO. PLAYING AROUND ON THE INTERNET.
            </div>
        </footer>
    );
};

export default PlayfulFooter;
