"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Logo / Name */}
        <div className="flex flex-col items-center md:items-start">
          <div className="text-xl font-bold tracking-tighter text-foreground">
            <span className="text-primary">&lt;</span> Saad Aijaz <span className="text-primary">/&gt;</span>
          </div>
          <p className="text-muted text-xs mt-2 font-mono uppercase tracking-widest">
            Building digital futures.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex gap-8 text-sm font-medium text-muted">
          {['Home', 'About', 'Work', 'Contact'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-primary transition-colors">
              {link}
            </a>
          ))}
        </div>

        {/* Back to Top & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <motion.button 
            whileHover={{ y: -5 }}
            onClick={scrollToTop}
            className="p-3 rounded-full cursor-pointer bg-white/5 border border-white/10 text-primary hover:bg-primary/10 transition-colors"
          >
            <ArrowUp size={20} />
          </motion.button>
          <p className="text-muted text-[10px] uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

      </div>
      
      {/* Bottom Aesthetic Line */}
      <div className="max-w-7xl mx-auto mt-12 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </footer>
  );
};

export default Footer;
