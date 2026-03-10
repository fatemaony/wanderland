"use client"
import React, { useState } from 'react';
import LightRays from '../LightRays';
import { Search, ChevronDown } from 'lucide-react';
import Link from 'next/link';

const navbar = () => {
  const [isBrandsOpen, setIsBrandsOpen] = useState(false);
  const [isDesignersOpen, setIsDesignersOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const topBrands = ["Gucci", "Chanel", "Dior", "Prada", "Louis Vuitton"];
  const topDesigners = ["Virgil Abloh", "Marc Jacobs", "Tom Ford", "Vera Wang", "Donatella Versace"];
  const aboutLinks = ["History", "Team", "FAQ", "Contact"];

  return (
    <div>
      <div style={{ width: '100%', height: '150px', position: 'relative' }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={2.5}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          className="custom-rays"
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
        <h1 className='text-4xl md:text-5xl font-serif uppercase tracking-tight text-black text-center absolute top-10 left-0 right-0 bottom-0 ' style={{ fontVariantLigatures: 'common-ligatures' }}>Wanderland</h1>
        <div className='absolute top-[90px] left-0 right-0 z-10 font-bold text-black'>
          <ul className='flex px-2 py-3 md:px-10 justify-center gap-2 sm:gap-4 md:gap-8 lg:gap-12 items-center flex-wrap text-sm md:text-base'>
            <Link href="/">
              <li className='hover:text-black hover:underline hover:underline-offset-4 cursor-pointer'>Home</li>
            </Link>

            <Link href="/collection">
              <li className='hover:text-black hover:underline hover:underline-offset-4 cursor-pointer'>Collections</li>
            </Link>

            {/* Brands Dropdown */}
            <li className='relative'>
              <span
                className='hover:text-black hover:underline hover:underline-offset-4 cursor-pointer flex items-center gap-1'
                onClick={() => setIsBrandsOpen(!isBrandsOpen)}
              >
                Brands
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isBrandsOpen ? 'rotate-180' : ''}`} />
              </span>

              {isBrandsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-40 bg-white/95 backdrop-blur shadow-lg rounded-lg py-2 z-10 border border-gray-100">
                  <ul className="flex flex-col text-center">
                    {topBrands.map((brand, idx) => (
                      <li key={idx} className="px-4 py-2 hover:bg-gray-100 hover:text-black cursor-pointer text-gray-700 text-sm font-medium transition-colors">
                        {brand}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            {/* Designers Dropdown */}
            <li className='relative'>
              <span
                className='hover:text-black hover:underline hover:underline-offset-4 cursor-pointer flex items-center gap-1'
                onClick={() => setIsDesignersOpen(!isDesignersOpen)}
              >
                Designers
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDesignersOpen ? 'rotate-180' : ''}`} />
              </span>

              {isDesignersOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-white/95 backdrop-blur shadow-lg rounded-lg py-2 z-10 border border-gray-100">
                  <ul className="flex flex-col text-center">
                    {topDesigners.map((designer, idx) => (
                      <li key={idx} className="px-4 py-2 hover:bg-gray-100 hover:text-black cursor-pointer text-gray-700 text-sm font-medium transition-colors">
                        {designer}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>



            {/* About Dropdown */}
            <li className='relative'>
              <span
                className='hover:text-black hover:underline hover:underline-offset-4 cursor-pointer flex items-center gap-1'
                onClick={() => setIsAboutOpen(!isAboutOpen)}
              >
                About
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isAboutOpen ? 'rotate-180' : ''}`} />
              </span>

              {isAboutOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-32 bg-white/95 backdrop-blur shadow-lg rounded-lg py-2 z-10 border border-gray-100">
                  <ul className="flex flex-col text-center">
                    {aboutLinks.map((link, idx) => (
                      <li key={idx} className="px-4 py-2 hover:bg-gray-100 hover:text-black cursor-pointer text-gray-700 text-sm font-medium transition-colors">
                        {link}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            <li className='ml-4 md:ml-8 hidden md:block'>
              <div className="relative group flex items-center">
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border border-black/50 hover:border-black rounded-full pl-4 pr-10 py-1.5 focus:outline-none focus:ring-1 focus:ring-black text-sm placeholder:text-black/60 w-32 md:w-48 lg:w-64 transition-all"
                />
                <Search className="w-4 h-4 absolute right-3 text-black group-hover:text-black cursor-pointer" />
              </div>
            </li>
          </ul>
        </div>
      </div>


    </div>
  )
}

export default navbar