"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { TextScrollDemo } from "./TextScrollDemo";

const FourthSection = () => {
  const images = [
    { src: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg", label: "Woman 1" },
    { src: "https://images.pexels.com/photos/1317712/pexels-photo-1317712.jpeg", label: "Woman 2" },
    { src: "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg", label: "Man 1" },
    { src: "https://images.pexels.com/photos/27118152/pexels-photo-27118152.jpeg", label: "Woman 3" },
  ];

  return (
    <section className="relative w-full border-t border-white min-h-screen bg-gradient-to-b from-[#0f3b36] via-[#305c45] to-[#b48d4f] flex justify-center items-center overflow-hidden text-white px-6 sm:px-10 md:px-16">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-0">
        {/* LEFT TEXT CONTENT */}
        <div className="w-full lg:w-1/3 text-center lg:text-left mb-8 lg:mb-0">
          <h2 className="text-3xl sm:text-4xl font-semibold text-yellow-100 tracking-wide mb-6 leading-tight">
            SHOP BY <br className="hidden sm:block" /> CATEGORIES
          </h2>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-md mx-auto lg:mx-0">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit,
            sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
          </p>
        </div>

        {/* RIGHT IMAGE COLLECTION */}
        <div className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-end gap-4 sm:gap-6 items-end">
          {images.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ duration: 0.4 }}
              className={`relative overflow-hidden  bg-white/10 backdrop-blur-md
              ${
                // Original laptop/desktop design preserved
                index === 0
                  ? "lg:w-[280px] lg:h-[420px]"
                  : index === 1
                  ? "lg:w-[130px] lg:h-[380px]"
                  : index === 2
                  ? "lg:w-[130px] lg:h-[460px]"
                  : "lg:w-[130px] lg:h-[360px]"
              }
              // Mobile/tablet resizing only
              w-[140px] h-[200px] sm:w-[180px] sm:h-[260px]
              `}
              style={{ boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7)" }}
            >
              <Image src={img.src} alt={img.label} fill className="object-cover" />
              {index === 0 && (
                <button className="absolute top-3 left-3 bg-[#7d5424] text-white text-[10px] sm:text-xs px-3 py-1 sm:px-4 sm:py-2 rounded-md tracking-widest">
                  BUY NOW
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* TOP HEADING */}
      <div className="absolute top-6 sm:top-10 w-full text-center">
        <h3 className="text-lg sm:text-2xl font-light text-yellow-100 tracking-[0.2em] sm:tracking-[0.3em]">
          TRENDING COLLECTION
        </h3>
        <p className="text-xs sm:text-sm text-gray-300 mt-2">helpus@mertox.com</p>
      </div>

      {/* TEXT SCROLL DEMO AT BOTTOM */}
      <div className="absolute bottom-4 sm:bottom-6 w-full flex justify-center">
        <TextScrollDemo />
      </div>
    </section>
  );
};

export default FourthSection;
