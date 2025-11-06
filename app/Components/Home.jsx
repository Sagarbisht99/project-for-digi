"use client";
import React, { useState } from "react";
import Navbar from "./Navbar";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedTooltip } from "./ui/animated-tooltip";

const people = [
  {
    id: 1,
    name: "John Doe",
    designation: "Software Engineer",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=3387&q=80",
  },
  {
    id: 2,
    name: "Robert Johnson",
    designation: "Product Manager",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    name: "Jane Smith",
    designation: "Data Scientist",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Emily Davis",
    designation: "UX Designer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 5,
    name: "Tyler Durden",
    designation: "Soap Developer",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=3540&q=80",
  },
  {
    id: 6,
    name: "Dora",
    designation: "The Explorer",
    image:
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=3534&q=80",
  },
];

const Home = () => {
  const images = [
    "https://images.pexels.com/photos/2266533/pexels-photo-2266533.jpeg",
    "https://images.pexels.com/photos/34578403/pexels-photo-34578403.jpeg",
    "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg",
  ];

  const [bgImage, setBgImage] = useState("https://images.pexels.com/photos/2266533/pexels-photo-2266533.jpeg");

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-white">
      <Navbar />

      {/* Background Animation */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={bgImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={bgImage}
              alt="Background"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-transparent"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hero Section */}
      <div className="absolute inset-0 flex flex-col justify-center items-start px-4 sm:px-6 md:px-12 lg:px-24 pr-4 sm:pr-6 md:pr-10 space-y-2 sm:space-y-4">
        {/* Line 1 — STYLE IS + Tooltip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-wrap items-center gap-2 sm:gap-3"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[5rem] font-extrabold tracking-tight">
            <span className="text-yellow-400">STYLE</span> IS
          </h1>
          <div className="flex gap-3">
            <AnimatedTooltip items={people} />
          </div>
        </motion.div>

        {/* Line 2 — THE NEW POWER */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[5rem] font-extrabold leading-tight"
        >
          THE NEW POWER.
        </motion.h2>

        {/* Line 3 — Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-sm sm:text-base md:text-lg text-gray-300 mt-2 sm:mt-4 max-w-xs sm:max-w-md md:max-w-lg"
        >
          Discover the modern world of fashion and creativity.  
          Unfold the elegance that defines your identity.
        </motion.p>
      </div>

      {/* Bottom Right Thumbnails */}
      <div className="absolute bottom-4 sm:bottom-8 md:bottom-16 right-2 sm:right-4 md:right-10 flex gap-2 sm:gap-4 md:gap-6 flex-wrap justify-end">
        {images.map((img, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1, y: -10 }}
            onClick={() => setBgImage(img)}
            className="cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl w-24 h-32 sm:w-36 sm:h-48 md:w-44 md:h-60 lg:w-52 lg:h-72 shadow-xl border border-gray-700 bg-white/10 backdrop-blur-md"
          >
            <motion.img
              src={img}
              alt={`model${index}`}
              className="w-full h-full object-cover"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5 + index * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;