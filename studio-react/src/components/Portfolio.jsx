import React from 'react';

const Portfolio = () => {
    const items = [
        { src: '/img/s1.jpg', span: 'col-span-4 row-span-1' },
        { src: '/img/s2.jpg', span: 'col-span-4 row-span-1' },
        { src: '/img/pt1.jpg', span: 'col-span-4 row-span-2' },
        { src: '/img/dwn1.jpg', span: 'col-span-8 row-span-1' },
        { src: '/img/dwn2.jpg', span: 'col-span-12 row-span-1' },
    ];

    return (
        <section id="portfolio">
            <div className="flex justify-between items-end px-[60px] pt-[100px] pb-10">
                <h2 className="font-druk uppercase text-6xl">Portfolio</h2>
                <a href="#" className="font-outfit text-lg font-semibold border-b-2 border-studio-black pb-[5px]">
                    View all projects
                </a>
            </div>

            <div className="px-[60px] pb-[100px]">
                <div className="grid grid-cols-4 md:grid-cols-12 auto-rows-[300px] gap-5">
                    {items.map((item, i) => (
                        <img
                            key={i}
                            src={item.src}
                            alt={`Portfolio ${i}`}
                            className={`w-full h-full object-cover rounded-[20px] ${item.span}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
