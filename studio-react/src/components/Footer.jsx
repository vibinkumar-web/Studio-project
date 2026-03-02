import React from 'react';

const Footer = () => {
    return (
        <footer className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] px-[60px] py-[100px] border-t border-studio-black/10 gap-10 md:gap-[60px] font-outfit">
            <div className="flex flex-col justify-between h-full">
                <div className="text-[40px] font-druk leading-[1.1] uppercase">
                    LET'S CREATE <span className="block text-lg font-outfit font-medium mt-2.5 opacity-70 normal-case">info@aurastudio.com</span>
                </div>
                <p className="text-xs opacity-40 mt-10">© 2024 Aura Studio. All rights reserved.</p>
            </div>

            <div>
                <h3 className="font-druk text-xs uppercase tracking-[2px] mb-[30px] opacity-50">Navigation</h3>
                <div className="flex flex-col gap-[15px]">
                    {['Portfolio', 'Our Vision', 'Clients', 'Contact'].map(link => (
                        <a key={link} href="#" className="text-sm no-underline text-studio-black opacity-80 font-medium transition-opacity duration-300 hover:opacity-100">{link}</a>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-druk text-xs uppercase tracking-[2px] mb-[30px] opacity-50">Services</h3>
                <div className="flex flex-col gap-[15px]">
                    {['Photography', 'Videography', 'Digital Art', 'Branding'].map(link => (
                        <a key={link} href="#" className="text-sm no-underline text-studio-black opacity-80 font-medium transition-opacity duration-300 hover:opacity-100">{link}</a>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-druk text-xs uppercase tracking-[2px] mb-[30px] opacity-50">Connect</h3>
                <div className="flex flex-col gap-[15px]">
                    {['Instagram', 'Behance', 'Vimeo', 'LinkedIn'].map(link => (
                        <a key={link} href="#" className="text-sm no-underline text-studio-black opacity-80 font-medium transition-opacity duration-300 hover:opacity-100">{link}</a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
