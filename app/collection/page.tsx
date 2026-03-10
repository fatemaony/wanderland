"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image"; // Note: we'll just use <img> tags to save complex next/image config for external URLs

interface CollectionItem {
  id: number;
  title: string;
  category: string;
  brandName: string;
  designerName: string;
  article: string;
  image: string;
}

export default function Collections() {
  const [items, setItems] = useState<CollectionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/collection');
        const data = await res.json();
        setItems(data);
      } catch (error) {
        console.error("Failed to fetch collections", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();

    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['all', ...Array.from(new Set(items.map(item => item.category)))];

  const filteredItems = filter === 'all'
    ? items
    : items.filter(item => item.category === filter);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fafafa]">
        <div className="h-[1px] w-24 bg-black animate-pulse mb-4"></div>
        <p className="text-xs tracking-[0.3em] uppercase font-serif">Loading Editorial</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa] text-black">

      {/* Sticky Filter Nav - Editorial style */}
      <div className={`sticky top-0 z-8 bg-[#fafafa]/90 backdrop-blur-md border-b border-black/10 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'} px-6 md:px-12 flex justify-center overflow-x-auto hide-scrollbar`}>
        <div className="flex gap-8 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs md:text-sm uppercase tracking-[0.2em] pb-1 border-b transition-all duration-500 hover:text-black ${filter === cat
                  ? 'border-black text-black font-semibold'
                  : 'border-transparent text-black/40'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Grid */}
      <section className="px-6 md:px-12 py-16 max-w-screen-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-8">
          {filteredItems.map((item, index) => {
            // Logic for a dynamic magazine layout
            const ModLayout = index % 5;
            let colSpanClasses = "";
            let imgAspect = "";
            let textLayout = "flex-col";
            let titleSize = "text-3xl md:text-4xl";

            if (ModLayout === 0) {
              // The Feature (Spans 8 columns)
              colSpanClasses = "md:col-span-8";
              imgAspect = "aspect-[16/10]";
              titleSize = "text-4xl md:text-6xl";
            } else if (ModLayout === 1) {
              // The Tall Portrait Sidebar (Spans 4 columns next to feature)
              colSpanClasses = "md:col-span-4";
              imgAspect = "aspect-[3/4] md:aspect-[3/4]";
              titleSize = "text-2xl md:text-3xl lg:text-4xl";
            } else if (ModLayout === 2 || ModLayout === 3) {
              // Medium Features (Span 6 columns each)
              colSpanClasses = "md:col-span-6";
              imgAspect = "aspect-square md:aspect-[4/3]";
              titleSize = "text-3xl";
            } else if (ModLayout === 4) {
              // Full Width Pull Quote/Feature (Spans 12 columns)
              colSpanClasses = "md:col-span-12";
              imgAspect = "aspect-[12/8]";
              textLayout = "flex-col md:flex-row items-center gap-12";
              titleSize = "text-4xl md:text-7xl";
            }

            return (
              <article
                key={item.id}
                className={`group flex flex-col ${colSpanClasses} ${ModLayout === 4 ? textLayout : 'flex-col'}`}
              >
                {/* Image Box */}
                <div className={`relative ${imgAspect} overflow-hidden bg-black/5 ${ModLayout === 4 ? 'md:w-3/5 shrink-0' : 'w-full mb-6'}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="object-cover w-full h-full transform transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Category overlay */}
                  <div className="absolute top-0 left-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <span className="px-3 py-1 bg-white/90 text-black text-[9px] uppercase tracking-[0.2em]">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Typography Box */}
                <div className={`flex flex-col flex-grow ${ModLayout === 4 ? 'md:w-2/5 p-4 md:p-8 border-l border-black/10' : ''}`}>
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-black/50">
                      N° {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                      {item.brandName}
                    </span>
                  </div>

                  <h2 className={`${titleSize} font-serif leading-[1.1] mb-6 group-hover:text-black/70 transition-colors duration-500`}>
                    {item.title}
                  </h2>

                  <p className="text-sm md:text-base font-serif italic text-black/70 leading-relaxed max-w-xl mb-8 flex-grow">
                    {item.article}
                  </p>

                  <div className="pt-4 border-t border-black/20 flex justify-between items-center text-xs uppercase tracking-[0.1em]">
                    <span className="text-black/50">Designer</span>
                    <span className="font-medium">{item.designerName}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="py-40 text-center flex flex-col items-center">
            <span className="text-6xl font-serif mb-4 text-black/20">∅</span>
            <p className="text-xs uppercase tracking-[0.2em] text-black/50">
              The archive is currently empty for this curation.
            </p>
          </div>
        )}
      </section>

      {/* Editor's Note Footer inside Collection */}
      <footer className="border-t border-black/10 py-16 px-6 md:px-12 flex flex-col items-center text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-4 text-black/50">Editor's Note</span>
        <p className="font-serif italic text-lg max-w-xl text-black/80">
          "Every garment holds a narrative. Our curation seeks to bring the most profound sartorial stories directly to you. Updated seasonally."
        </p>
      </footer>
    </main>
  );
}