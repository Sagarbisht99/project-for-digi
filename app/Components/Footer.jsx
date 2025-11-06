"use client";
import { FaPinterest, FaInstagram, FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function FooterSection() {
  return (
    <footer className="w-full">
      {/* Main Footer Section - Dark Teal/Green Background */}
      <div className="bg-[#1E4A4A] text-[#F5F5F0] py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
          {/* Left Column - Links */}
          <div className="space-y-2 sm:space-y-3 text-center md:text-left">
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              ALL PRODUCTS
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              FIND A DESIGNER
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              SOCIAL MEDIA MARKETING
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              PRIVACY POLICY & SUPPORT
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              DIGITAL MARKETING
            </a>
          </div>

          {/* Center Column - Brand Info */}
          <div className="text-center order-first md:order-none">
            {/* Brand Name with Special R Styling */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-3 sm:mb-4 tracking-wide">
              ME<span className="text-4xl sm:text-5xl md:text-6xl inline-block relative -top-1 font-bold">R</span>TOX
            </h2>
            
            {/* Description */}
            <p className="text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 px-4 max-w-md mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut aliquip.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex justify-center items-center gap-3 sm:gap-4 md:gap-5">
              <FaPinterest className="text-lg sm:text-xl hover:opacity-80 transition-opacity cursor-pointer" />
              <FaInstagram className="text-lg sm:text-xl hover:opacity-80 transition-opacity cursor-pointer" />
              <FaFacebook className="text-lg sm:text-xl hover:opacity-80 transition-opacity cursor-pointer" />
              <FaLinkedin className="text-lg sm:text-xl hover:opacity-80 transition-opacity cursor-pointer" />
              <FaTwitter className="text-lg sm:text-xl hover:opacity-80 transition-opacity cursor-pointer" />
            </div>
          </div>

          {/* Right Column - Links (Duplicate of Left) */}
          <div className="space-y-2 sm:space-y-3 text-center md:text-left">
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              ALL PRODUCTS
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              FIND A DESIGNER
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              SOCIAL MEDIA MARKETING
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              PRIVACY POLICY & SUPPORT
            </a>
            <a href="#" className="block text-xs sm:text-sm hover:opacity-80 transition-opacity">
              DIGITAL MARKETING
            </a>
          </div>
        </div>
      </div>

      {/* Golden-Brown Bottom Strip */}
      <div className="bg-[#8B6914] h-3 w-full"></div>
    </footer>
  );
}
