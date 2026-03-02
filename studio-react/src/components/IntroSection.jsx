import React from 'react';

const IntroSection = () => {
    return (
        <section id="content" className="grid grid-cols-1 md:grid-cols-2 m-[60px] gap-10 items-stretch h-[50vh] min-h-[400px]">
            <div className="bg-studio-black text-studio-beige p-[60px] rounded-[30px] flex flex-col justify-between font-outfit">
                <h1 className="text-studio-beige text-[40px] uppercase font-druk m-0">
                    Aura Studio is a premier creative agency
                </h1>
                <p className="text-studio-beige text-2xl lg:text-[28px] leading-[1.2] font-medium m-0">
                    specializing in lifestyle, portrait, and documentary photography. Based in the heart of London, we bring a cinematic perspective to every project.
                </p>
                <h1 className="text-studio-beige text-[40px] uppercase font-druk m-0">
                    EST. 2024 -
                </h1>
            </div>
            <div className="p-0">
                <img
                    src="/img/hero.jpg"
                    alt="Studio Hero"
                    className="w-full h-full object-cover rounded-[30px]"
                />
            </div>
        </section>
    );
};

export default IntroSection;
