"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "./ui/stateful-button";

const products = [
  {
    id: 1,
    title: "PRINTED BOMBER JACKET",
    desc: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    price: "$145/-",
    image: "https://images.pexels.com/photos/10657071/pexels-photo-10657071.jpeg",
  },
  {
    id: 2,
    title: "CLASSIC LEATHER JACKET",
    desc: "Experience timeless elegance with our crafted leather jacket — durable, comfortable, and effortlessly stylish.",
    price: "$199/-",
    image: "https://images.pexels.com/photos/6311572/pexels-photo-6311572.jpeg",
  },
  {
    id: 3,
    title: "URBAN STREET STYLE",
    desc: "Bold and fearless. Designed for those who set trends, not follow them. Perfect for the modern explorer.",
    price: "$129/-",
    image: "https://images.pexels.com/photos/8148571/pexels-photo-8148571.jpeg",
  },
];

const ThirdPage = () => {
  const [index, setIndex] = useState(0);

  const handleClick = () => {
    return new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });
  };

  const next = () => setIndex((prev) => (prev + 1) % products.length);
  const prev = () => setIndex((prev) => (prev - 1 + products.length) % products.length);

  const product = products[index];

  return (
    <div className="w-full min-h-screen bg-[#103B36] flex justify-center items-center overflow-hidden text-[#F4E9CD] px-6 py-12 sm:px-10 md:px-16">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between relative gap-12">
        {/* Left: Image with golden circle */}
        <div className="relative w-full md:w-1/2 flex justify-center items-center">
          <motion.div
            key={product.image}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-b from-yellow-600 to-yellow-300 blur-2xl opacity-50 -z-10"></div>
            <img
              src={product.image}
              alt={product.title}
              className="w-[260px] h-[340px] sm:w-[300px] sm:h-[400px] md:w-[380px] md:h-[480px] object-cover rounded-lg shadow-2xl"
            />
          </motion.div>
        </div>

        {/* Right: Product Info */}
        <div className="w-full md:w-1/2 flex flex-col justify-center gap-6 text-center md:text-left">
          <motion.h1
            key={product.title}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-2xl sm:text-3xl md:text-4xl font-serif tracking-wider"
          >
            {product.title}
          </motion.h1>

          {/* Dots */}
          <div className="flex justify-center md:justify-start gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-600"></div>
          </div>

          {/* Description */}
          <motion.p
            key={product.desc}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-sm sm:text-base text-[#d4c9a9] leading-relaxed max-w-md mx-auto md:mx-0"
          >
            {product.desc}
          </motion.p>

          {/* Buttons and Price */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-6">
            <Button onClick={handleClick}>ADD TO CART</Button>
            <p className="text-lg sm:text-xl font-medium">{product.price}</p>
          </div>

          {/* SALE text */}
          <h2 className="text-5xl sm:text-6xl font-serif tracking-widest mt-4">SALE</h2>
        </div>

        {/* Arrows */}
        <div className="absolute bottom-6 right-6 md:bottom-auto md:right-10 md:flex md:flex-col items-center gap-4 hidden sm:flex">
          <button
            onClick={prev}
            className="p-2 rounded-full bg-[#F4E9CD]/10 hover:bg-[#F4E9CD]/20"
          >
            <ChevronUp size={24} />
          </button>
          <button
            onClick={next}
            className="p-2 rounded-full bg-[#F4E9CD]/10 hover:bg-[#F4E9CD]/20"
          >
            <ChevronDown size={24} />
          </button>
        </div>

        {/* Mobile Arrows */}
        <div className="flex sm:hidden justify-center gap-6 mt-6">
          <button
            onClick={prev}
            className="p-2 rounded-full bg-[#F4E9CD]/10 hover:bg-[#F4E9CD]/20"
          >
            <ChevronUp size={20} />
          </button>
          <button
            onClick={next}
            className="p-2 rounded-full bg-[#F4E9CD]/10 hover:bg-[#F4E9CD]/20"
          >
            <ChevronDown size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThirdPage;
