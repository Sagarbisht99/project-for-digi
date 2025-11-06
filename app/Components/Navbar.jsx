"use client";
import React, { useState } from "react";
import { VscMenu, VscChromeClose } from "react-icons/vsc";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Parent animation for list
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // delay between each link
        delayChildren: 0.3, // start delay
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.1,
        staggerDirection: -1, // reverse order on exit
      },
    },
  };

  // Child animation for each link
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.3, ease: "easeIn" } },
  };

  return (
    <nav className="w-full px-4 sm:px-6 md:px-12 lg:px-24 py-4 sm:py-6 md:py-10 flex items-center justify-between relative z-50">
      <h1 className="text-lg sm:text-xl md:text-2xl font-bold">MATRIX-CODE</h1>

      <ul className="flex items-center gap-3 sm:gap-5 md:gap-7 lg:gap-9 font-semibold text-sm sm:text-base md:text-lg">
        <li className="hidden sm:block hover:text-green-400 transition-colors">
          business@gmail.com
        </li>
        <li className="hidden md:block hover:text-green-400 transition-colors cursor-pointer">
          Hire me
        </li>
        <li
          className="hover:text-green-400 transition-transform transform hover:scale-110 cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          <VscMenu size={24} className="sm:w-7 sm:h-7" />
        </li>
      </ul>

      {/* Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-white flex flex-col justify-center items-center gap-6 sm:gap-8 md:gap-10 text-gray-900 text-2xl sm:text-3xl md:text-4xl font-semibold z-50"
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-10 md:right-14 text-gray-800 hover:text-black"
              onClick={() => setIsOpen(false)}
            >
              <VscChromeClose size={28} className="sm:w-8 sm:h-8 md:w-9 md:h-9" />
            </button>

            {/* Menu Items with stagger animation */}
            <motion.ul
              variants={listVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col items-center gap-6"
            >
              {["Home", "About", "Services", "Products", "Contact"].map(
                (item, index) => (
                  <motion.li
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, color: "#16a34a" }}
                    transition={{ type: "spring", stiffness: 300 }}
                    onClick={() => setIsOpen(false)}
                    className="cursor-pointer"
                  >
                    {item}
                  </motion.li>
                )
              )}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
