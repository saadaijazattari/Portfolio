"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const MotionLink = motion.create(Link);
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  };


  return (
    <motion.nav 
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 
      ${scrolled ? "py-3 bg-black/60 backdrop-blur-xl border-b border-white/5" : "py-6 bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-xl md:text-2xl font-bold tracking-tighter cursor-pointer"
        >
          <span className="text-white">&lt;</span>
          <span className="text-[#4fefff]">Saad Aijaz</span>
          <span className="text-white"> /&gt;</span>
        </motion.div>

        {/* Navigation Links using Next.js Link */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'About', 'Work', 'Contact'].map((item) => (
            <Link 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-sm font-medium text-gray-400 hover:text-white transition-colors group"
            >
              <motion.span 
                className="block"
                whileHover={{ y: -2 }}
              >
                {item}
                {/* Animated Underline */}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#4fefff] transition-all duration-300 group-hover:w-full"></span>
              </motion.span>
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <MotionLink
        href="#contact"
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0px 0px 20px rgba(79, 239, 255, 0.6)"
          }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 text-sm font-bold text-black bg-[#4fefff] rounded-full transition-all"
        >
          Hire Me
        </MotionLink>

      </div>
    </motion.nav>
  );
};

export default Navbar;