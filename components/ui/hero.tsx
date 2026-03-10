"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { px } from "framer-motion";

const slides = [
  {
    title: "MAKEUP",
    image: "/makeup.jpg",
  },
  {
    title: "WEDDING",
    image: "/wedding.jpg",
  },
  {
    title: "WINTER COLLECTION",
    image: "/winter.jpg",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[calc(100vh-150px)]">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${slide.image}')`,
            }}
          >
            {/* Global dark overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Horizontal band with title */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-black/30 py-10 sm:py-16 backdrop-blur-[2px]">
              <div className="flex justify-center items-center h-full">
                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-wide md:tracking-widest uppercase">
                  {slide.title}
                </h1>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-6 h-6 flex items-center justify-center border border-white/50 transition-all ${index === currentSlide
              ? "bg-transparent"
              : "bg-transparent hover:border-white"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {index === currentSlide && (
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            )}
          </button>
        ))}
      </div>


    </div>
  );
};

export default Hero;