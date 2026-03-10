import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const Advartise = () => {
  const items = [
    { id: 1, title: 'The art of gifting', image: '/picture1.jpeg', link: 'Discover' },
    { id: 2, title: 'The personalisation atelier', image: '/pricture2.png', link: 'Discover' },
    { id: 3, title: 'Trial sizes', image: '/picture3.jpg', link: 'Discover' },
    { id: 4, title: 'Special deliveries', image: '/picture5.jpg', link: 'Discover' },
    { id: 5, title: 'Bespoke services', image: '/model3.jpg', link: 'Discover' }
  ];

  return (
    <section className="relative w-full bg-[#fafafa] py-16 lg:py-24 flex flex-col justify-center border-y border-black/5 overflow-hidden">
      {/* Background pattern matching the reference image */}
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(45deg, #d1d5db 1px, transparent 1px), linear-gradient(-45deg, #d1d5db 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          backgroundPosition: 'center center'
        }}
      />

      <div className="w-full max-w-[1920px] mx-auto flex flex-col lg:flex-row items-stretch relative">
        {/* Left Side Static Content */}
        <div className="w-full lg:w-[35%] px-8 md:px-12 lg:pl-16 xl:pl-32 z-10 flex flex-col justify-center flex-shrink-0 py-12 lg:py-0">
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-6xl font-serif text-[#333] leading-[1.15] mb-6" style={{ fontVariantLigatures: 'common-ligatures' }}>
            The <br />
            finishing <br />
            touch
          </h2>
          <p className="text-[#444] font-sans font-light text-base md:text-lg leading-relaxed max-w-[280px]">
            Perfection is in the details. Take advantage of Wanderland services to prolong the magic.
          </p>
        </div>

        {/* Right Side Scrolling Carousel */}
        <div className="w-full lg:w-[65%] relative z-10 pl-8 lg:pl-0">
          <div className="flex gap-4 md:gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory pr-8 lg:pr-32 pb-12 pt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex-none w-[75vw] sm:w-[45vw] md:w-[35vw] lg:w-[320px] xl:w-[360px] aspect-[4/5] relative snap-center group cursor-pointer overflow-hidden bg-gray-100"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Gradient Overlay precisely mimicking luxury layouts */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>

                {/* Text Content */}
                <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center justify-end text-white text-center h-1/2">
                  <h3 className="text-lg md:text-xl font-medium mb-4 tracking-wide">{item.title}</h3>
                  <div className="relative inline-block mt-1">
                    <span className="uppercase text-[12px] font-semibold tracking-[0.05em] pb-[2px]">{item.link}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-white transform origin-center transition-transform duration-500"></span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Navigation Reference */}
          <div className="hidden lg:flex absolute bottom-0 right-[15%] items-center gap-6 pb-2">
            <button className="text-gray-400 hover:text-black transition-colors p-2"><ChevronLeft size={20} strokeWidth={1.5} /></button>
            <span className="text-sm font-sans tracking-[0.2em] text-[#333]">1 / 5</span>
            <button className="text-gray-400 hover:text-black transition-colors p-2"><ChevronRight size={20} strokeWidth={1.5} /></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advartise;
