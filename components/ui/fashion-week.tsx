"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { MessageCircle, ChevronRight } from "lucide-react";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const FashionWeek = () => {
  const mainArticles = [
    {
      image: "/model2.jpg",
      date: "MARCH 2, 2026",
      comments: 2,
      category: "CLOTHING",
      title: (
        <>
          <span className="italic font-light">Pastel Shoots</span> for <strong>V Magazine</strong> October '21
        </>
      ),
      description:
        "Consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua ut wisi enim ad minim veniam. Nulla velit esse molestie dolore magna aliquyam.",
    },
    {
      image: "/perfume.jpg",
      date: "MARCH 2, 2026",
      comments: 1,
      category: "BEAUTY, PERFUME",
      title: (
        <span className="text-pink-400">
          <strong>Guerlain:</strong> <span className="italic font-light">Charming Mix of Fruits and Spices</span>
        </span>
      ),
      description:
        "Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eos et accusam. Labore et dolore magna aliquyam erat takimata facilisis.",
    },
    {
      image: "/male.jpg",
      date: "MARCH 2, 2026",
      comments: 1,
      category: "CLOTHING",
      title: (
        <>
          <span className="italic font-light">Sven de Vries</span> Becomes <strong>The Autumn Face</strong> of Brioni
        </>
      ),
      description:
        "Stet clita kasd gubergren, no sea takimata sanctus est laboreta dolore magna aliquyam erat and lorem ipsum dolor sit amet sadipscing elitr, sed diam nonumy. Duis autem vel eum iriure dolor in hendrerit vultate.",
    },
  ];

  return (
    <section className="w-full bg-[#f8f8f8] px-10 py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Left Column - Main Articles */}
          <div className="w-full lg:w-[70%] flex flex-col gap-8">
            {mainArticles.map((article, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-col md:flex-row bg-white shadow-sm overflow-hidden"
              >
                {/* Image Container */}
                <div className="relative w-full md:w-[45%] h-[300px] md:h-auto min-h-[350px]">
                  <Image
                    src={article.image}
                    alt="Article Image"
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>

                {/* Content Container */}
                <div className="w-full md:w-[55%] p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-xs text-gray-500 font-bold tracking-widest mb-3">
                    <span>{article.date}</span>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-3 h-3 fill-current" />
                      <span>{article.comments}</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-gray-400 font-bold tracking-widest mb-4 uppercase">
                    {article.category}
                  </div>

                  <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-[1.1]">
                    {article.title}
                  </h2>

                  <p className="text-gray-600 text-sm leading-relaxed mb-6 pe-4">
                    {article.description}
                  </p>

                  <a href="#" className="text-pink-400 text-xs font-bold tracking-widest uppercase hover:text-pink-600 transition-colors">
                    / READ MORE /
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column - Sidebar */}
          <div className="w-full lg:w-[30%] flex flex-col gap-8">

            {/* Search Bar */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white p-5 flex items-center shadow-sm"
            >
              <input
                type="text"
                placeholder="TYPE KEYWORD TO SEARCH"
                className="w-full text-xs font-bold tracking-widest placeholder-gray-500 text-gray-700 outline-none"
              />
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </motion.div>

            {/* Selected Posts Header */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-[#4a3442] text-white text-center py-5 text-sm font-bold tracking-widest shadow-sm"
            >
              SELECTED POSTS
            </motion.div>

            {/* Sidebar Top Post (Cafe) */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white flex flex-col shadow-sm"
            >
              <div className="relative w-full h-[350px]">
                <Image src="/cafe.jpg" alt="Cafe" fill sizes="(max-width: 1280px) 100vw, 30vw" className="object-cover" />
              </div>
              <div className="p-8 text-center bg-white">
                <div className="text-xs text-gray-500 font-bold tracking-widest mb-3">MARCH 2, 2026</div>
                <h3 className="text-2xl font-serif text-gray-900 mb-4 leading-snug">
                  A <strong>Journey</strong> to Secret Places of <span className="italic font-light">New Orleans</span>
                </h3>
                <div className="flex items-center justify-center gap-1 text-xs text-gray-500 font-bold">
                  <MessageCircle className="w-3 h-3 fill-current" />
                  <span>3</span>
                </div>
              </div>
            </motion.div>

            {/* Sidebar Secondary Post (Female) */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white flex shadow-sm h-32"
            >
              <div className="relative w-1/3 h-full">
                <Image src="/female.jpg" alt="Female" fill sizes="10vw" className="object-cover" />
              </div>
              <div className="w-2/3 p-5 flex flex-col justify-center items-center text-center">
                <h4 className="text-[15px] font-serif text-gray-900 leading-snug">
                  <strong>Max Mara's</strong> Inspiration:<br />
                  <span className="italic font-light text-gray-600">Rebel Italian Soul</span>
                </h4>
              </div>
            </motion.div>

            {/* Sidebar Text Only Post */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white p-8 shadow-sm text-center"
            >
              <h4 className="text-[15px] font-serif text-gray-900 leading-snug">
                Milano Streets With<br />
                Ferragni's <span className="italic font-light text-gray-600">Sparkling<br />Touches</span>
              </h4>
            </motion.div>

            {/* Sidebar Bottom Post */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white flex flex-col shadow-sm"
            >
              <div className="relative w-full h-[400px] overflow-hidden group cursor-pointer">
                <Image src="/female.jpg" alt="Fashion Detail" fill sizes="(max-width: 1280px) 100vw, 30vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center p-8 text-center pointer-events-none">
                  <h3 className="text-4xl text-white font-serif italic font-light drop-shadow-md leading-tight">
                    Golden Details<br />
                    The Bringer of<br />
                    Jazz Age in<br />
                    Fashion
                  </h3>
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white flex flex-col shadow-sm"
            >
              <div className="relative w-full h-[300px] overflow-hidden group cursor-pointer">
                <Image src="/perfume2.jpg" alt="Fashion Detail" fill sizes="(max-width: 1280px) 100vw, 30vw" className="object-cover" />

              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FashionWeek;
