import React from 'react';

const About = () => {
    return (
        <>
            <section className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-[60px] px-[60px] py-[100px] font-outfit">
                <div className="font-druk text-2xl uppercase">
                    OUR VISION
                </div>
                <div className="text-[28px] leading-[1.4] text-[#8e8e93]">
                    We believe that every moment has a soul worth capturing. Our team of elite creators is dedicated to pushing the boundaries of visual storytelling, ensuring that every frame tells a compelling story.
                </div>
            </section>

            <section className="flex flex-col md:flex-row justify-between px-[60px] gap-[30px] mb-[100px]">
                {['l1.jpg', 'l2.jpg', 'dwn3.jpg'].map((img, i) => (
                    <img
                        key={i}
                        src={`/img/${img}`}
                        alt={`Vision ${i + 1}`}
                        className="w-full h-[450px] object-cover rounded-[20px]"
                    />
                ))}
            </section>
        </>
    );
};

export default About;
