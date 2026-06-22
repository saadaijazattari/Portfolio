"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import { Mail, Phone, Send, Loader2 } from 'lucide-react'; 
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus(""); 

    // Form data access karne ka sahi tareeka
    const form = e.currentTarget;
    const formData = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        form.reset(); // 'e.target.reset()' ki jagah 'form.reset()' use karna behtar hai
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(""), 5000);
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="contact" className="py-28 px-6 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            className="text-primary font-mono text-sm uppercase mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter"
          >
            Let's build something <br /> <span className="text-muted/30 italic">extraordinary.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-10"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Contact Details</h3>
              <p className="text-muted text-lg max-w-md">
                Have a project in mind? Feel free to reach out. I'm always open to discussing new projects or creative ideas.
              </p>
            </motion.div>

            {/* CONTACT LINKS */}
            <motion.div variants={itemVariants} className="space-y-4">
              {/* Email */}
              <div className="flex items-center gap-4 text-muted group w-fit">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <Mail size={20} className="text-primary" />
                </div>
                <span className="text-lg font-medium">saad.aijaz1234@gmail.com</span>
              </div>

              {/* WhatsApp Link */}
              <motion.a 
                whileHover={{ x: 10 }}
                href="https://wa.me/923238808608" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-muted hover:text-green-500 transition-all group w-fit"
              >
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-green-500/10 transition-colors border border-white/5">
                  <Phone size={20} className="text-green-500" />
                </div>
                <span className="text-lg font-medium">+92 323 8808608</span>
              </motion.a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={itemVariants} className="flex gap-6 pt-6">
              {[
                { icon: <FaLinkedinIn size={24} />, link: "https://www.linkedin.com/in/saad-aijaz-a270ba371/" },
                { icon: <FaGithub size={24} />, link: "https://github.com/saadaijazattari/" }
              ].map((social, i) => (
                <motion.a 
                  target="_blank"            
                  rel="noopener noreferrer"
                  key={i}
                  whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(79,239,255,0.1)" }}
                  whileTap={{ scale: 0.9 }}
                  href={social.link} 
                  className="p-4 bg-card border border-border rounded-2xl text-muted hover:text-primary hover:border-primary/50 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-card/40 border border-border/50 p-8 md:p-10 rounded-[32px] backdrop-blur-sm relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted ml-1">Name</label>
                  <input name='name' required placeholder='Ahmed Raza' type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-foreground focus:outline-none focus:border-primary/50 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted ml-1">Email</label>
                  <input name='email' required placeholder='ahmed@gmail.com' type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-foreground focus:outline-none focus:border-primary/50 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted ml-1">Message</label>
                <textarea name='message' required placeholder="Tell me about your project..." rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-foreground focus:outline-none focus:border-primary/50 transition-all resize-none"></textarea>
              </div>
              
              <motion.button 
                disabled={loading}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                className={`w-full font-bold py-4 cursor-pointer rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg
                  ${loading ? 'bg-primary/50 cursor-not-allowed text-black/50' : 'bg-primary text-black shadow-primary/20 hover:shadow-primary/40'}`}
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <Loader2 size={20} />
                  </motion.div>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </motion.button>

              <AnimatePresence>
                {status && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`text-center font-medium text-sm mt-4 ${status === "success" ? "text-primary" : "text-red-400"}`}
                  >
                    {status === "success" ? "Message Sent Successfully! " : "Failed to send message. Please try again. ❌"}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;