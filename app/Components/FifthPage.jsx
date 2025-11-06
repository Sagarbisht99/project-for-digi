"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "./ui/stateful-button"; // ✅ using your custom button

const FifthPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://fakestoreapi.com/products?limit=6");
      const data = await res.json();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#103B36] via-[#1B1B1B] to-[#103B36] text-[#F4E9CD] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-10">
      {/* Header Section */}
      <div className="text-center mb-10 sm:mb-12 md:mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wide mb-3 sm:mb-4 px-4"
        >
          OUR <span className="text-[#E8A93A]">FEATURED</span> PRODUCTS
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-xs sm:text-sm text-[#F4E9CD]/70 tracking-widest"
        >
          helpus@mertox.com
        </motion.p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-white/5 border border-[#F4E9CD]/20 p-4 sm:p-5 md:p-6 backdrop-blur-md shadow-2xl transition-all duration-500 group"
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#E8A93A]/0 to-[#E8A93A]/0 group-hover:from-[#E8A93A]/10 group-hover:to-transparent transition-all duration-500 rounded-2xl -z-10"></div>

            {/* Product Image */}
            <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden mb-3 sm:mb-4">
              <motion.img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#E8A93A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Product Info */}
            <div className="space-y-2 sm:space-y-3">
              <h2 className="text-base sm:text-lg font-semibold text-[#F4E9CD] line-clamp-2 tracking-wide">
                {product.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#F4E9CD]/60 line-clamp-2 leading-relaxed">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 text-[#E8A93A]">
                {Array.from({ length: Math.round(product.rating?.rate || 4) }).map(
                  (_, i) => (
                    <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-[#E8A93A]" />
                  )
                )}
                <span className="text-[#F4E9CD]/70 text-[10px] sm:text-xs ml-2">
                  ({product.rating?.count || 200}+)
                </span>
              </div>

              {/* Price + Add to Cart */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#F4E9CD]/10 gap-3 sm:gap-0">
                <p className="text-xl sm:text-2xl font-semibold text-[#E8A93A] tracking-wide">
                  ${product.price}
                </p>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#E8A93A] text-[#103B36] text-sm sm:text-base font-semibold hover:bg-yellow-300 transition w-full sm:w-auto"
                >
                  Add to Cart
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FifthPage;
