import React from 'react';

const Services = () => {
    const services = [
        { title: 'Cinematography', img: '/img/sony3.jpg' },
        { title: 'Photography', img: '/img/canon.jpg' },
        { title: 'Production', img: '/img/sonyfx30.jpg' },
    ];

    return (
        <section className="px-[60px] py-[100px] bg-studio-black text-studio-beige mx-[60px] mb-[100px] rounded-[30px] grid grid-cols-1 md:grid-cols-3 gap-5">
            <h2 className="col-span-1 md:col-span-3 text-center text-[5vw] font-druk uppercase mb-[60px]">
                Services
            </h2>
            {services.map((service, i) => (
                <div
                    key={i}
                    className="h-[400px] p-[60px_30px] flex items-end rounded-[20px] text-2xl font-druk uppercase relative overflow-hidden bg-[#1a1a1a]"
                    style={{
                        background: `linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent), url('${service.img}') no-repeat center center/cover`
                    }}
                >
                    <h3 className="text-white relative z-10">{service.title}</h3>
                </div>
            ))}
        </section>
    );
};

export default Services;
