"use client";
import React from 'react'
import { FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { motion } from "framer-motion"; 
import Link from 'next/link';

const MotionLink = motion.create(Link);

const Hero = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2, 
      }
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Glow Effect (Optional but looks great) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10" />

      <motion.div 
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="flex flex-col gap-6 items-center max-w-3xl px-6 text-center"
      >
        
        {/* 1. Small Badge */}
        <motion.div 
          variants={fadeInUp}
          className="flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-[10px] uppercase tracking-widest text-muted font-medium">Available for work</span>
        </motion.div>

        {/* 2. Main Heading */}
        <motion.h1 
          variants={fadeInUp}
          className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground"
        >
          Saad <span className="text-primary inline-block">Aijaz</span>
        </motion.h1>

        {/* 3. Sub-text */}
        <motion.p 
          variants={fadeInUp}
          className="text-base md:text-lg text-muted leading-relaxed max-w-2xl"
        >
          Full-Stack Developer crafting high-performance web applications and 
          <span className="text-foreground"> seamless digital experiences</span>. 
          Turning complex problems into elegant, scalable code.
        </motion.p>

        {/* 4. Actions & Socials */}
        <motion.div 
          variants={fadeInUp}
          className="flex flex-wrap items-center justify-center gap-5 mt-4"
        >
          <MotionLink
          href="#work"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-background px-6 py-2.5 rounded-full font-bold text-sm shadow-[0_0_20px_var(--primary-glow)] cursor-pointer"
          >
            View Projects
          </MotionLink>
          
          <MotionLink 
          href="#contact"
            whileHover={{ backgroundColor: "rgba(var(--card), 1)" }}
            whileTap={{ scale: 0.95 }}
            className="border border-border text-foreground px-6 py-2.5 rounded-full font-medium text-sm transition-all cursor-pointer"
          >
            Get in Touch
          </MotionLink>

          {/* Vertical Divider */}
          <div className="hidden sm:block w-[1px] h-8 bg-border"></div>

          {/* Social Icons */}
          <div className="flex gap-4 items-center">
            <motion.a 
            target="_blank"           
  rel="noopener noreferrer"
              whileHover={{ y: -3, color: "var(--primary)" }}
              href="https://github.com/saadaijazattari" 
              className="text-muted transition-colors cursor-pointer"
            >
              <FaGithub size={22} />
            </motion.a>
            <motion.a 
            target="_blank"          
  rel="noopener noreferrer"
              whileHover={{ y: -3, color: "var(--primary)" }}
              href="https://www.linkedin.com/in/saad-aijaz-a270ba371/" 
              className="text-muted transition-colors cursor-pointer"
            >
              <FaLinkedinIn size={22} />
            </motion.a>
          </div>
        </motion.div>

      </motion.div> 
    </section>
  )
}

export default Hero
