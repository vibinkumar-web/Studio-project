import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="pt-8 pb-10">
            {/* Header Text */}
            <div className="mb-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-[12vw] xl:text-[180px] leading-[0.85] tracking-tighter font-druk uppercase text-studio-black m-0"
                >
                    CAPTURING
                </motion.h1>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="flex justify-between items-center border-t-2 border-b-2 border-studio-black py-2 mt-2"
                >
                    <p className="text-sm md:text-base lg:text-xl font-bold font-druk uppercase tracking-wide m-0">
                        THE MOMENTS THAT CAPTIVATE YOUR HEART
                    </p>
                </motion.div>
            </div>

            {/* Split Content */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 h-auto md:h-[500px]">
                {/* Left Dark Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="bg-[#111111] text-[#cfc1ae] rounded-[24px] p-8 md:p-10 flex flex-col justify-between h-full min-h-[300px]"
                >
                    <p className="font-outfit text-base md:text-lg lg:text-xl font-light leading-relaxed">
                        Amelia Allen is a lifestyle, portrait and documentary photographer from Somerset who now lives and works in London.
                    </p>

                    <a href="#about" className="group flex items-center gap-3 text-sm font-druk uppercase tracking-widest mt-8 hover:opacity-80 transition-opacity">
                        ABOUT US
                        <span className="w-8 h-8 rounded-full bg-[#cfc1ae] flex items-center justify-center text-[#111111] group-hover:bg-white transition-colors">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </a>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="rounded-[24px] overflow-hidden h-full min-h-[300px]"
                >
                    <img
                        src="https://images.unsplash.com/photo-1554046920-90dcac41d9ee?q=80&w=2000&auto=format&fit=crop"
                        alt="Photographer at work"
                        className="w-full h-full object-cover grayscale-[30%]"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
