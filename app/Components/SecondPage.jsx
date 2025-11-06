"use client";
import React from "react";

const SecondPage = () => {
  const categories = [
    {
      id: 1,
      image:
        "https://images.pexels.com/photos/7679461/pexels-photo-7679461.jpeg",
    },
    {
      id: 2,
      image:
        "https://images.pexels.com/photos/4145034/pexels-photo-4145034.jpeg",
    },
    {
      id: 3,
      image:
        "https://images.pexels.com/photos/5325582/pexels-photo-5325582.jpeg",
    },
  ];

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#C79839] via-[#B78C35] to-[#1B1B1B] px-4 sm:px-6 md:px-8 lg:px-12 py-12 sm:py-16 md:py-20">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center text-center mb-8 sm:mb-10 md:mb-12">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#F5E3B3] tracking-[1px] sm:tracking-[2px] uppercase px-4">
          Shop By Categories
        </h1>
        <p className="text-xs sm:text-sm text-[#f3e3b1]/80 mt-1">helpus@mertox.com</p>
      </div>

      {/* Category Cards */}
      <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 w-full max-w-7xl">
        {categories.map((item) => (
          <div
            key={item.id}
            className="border border-[#f3e3b1]/50 p-2 sm:p-3 md:p-4 w-full sm:w-[280px] md:w-80 h-[320px] sm:h-[380px] md:h-[420px] flex flex-col items-center justify-between transition-transform hover:scale-[1.03] duration-500"
          >
            <img
              src={item.image}
              alt="category"
              className="w-full h-[85%] object-cover"
            />
            <p className="text-xs sm:text-sm text-[#f3e3b1]/90 mt-2">
              helpus@mertox.com
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecondPage;