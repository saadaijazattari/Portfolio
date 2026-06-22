"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, ShoppingBag, Heart, Users } from 'lucide-react';
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Leximed",
    desc: "An AI-driven clinic management system. It streamlines patient-doctor workflows with automated scheduling and leverages OpenAI & Gemini for intelligent disease prediction.",
    tech: ["Express.js", "OpenAI", "Mongoose", "PDFKit"],
    icon: <Sparkles size={22} />,
    link: "https://leximed-frontend.vercel.app/",
    git_link: "https://github.com/saadaijazattari/LEXIMED-frontend"
  },
  {
    title: "Zyntho",
    desc: "A modern e-commerce application built for speed and seamless user experience. Features include dynamic product catalogs and secure JWT-based authentication.",
    tech: ["React 19", "Vite", "Axios", "Tailwind v4"],
    icon: <ShoppingBag size={22} />,
    link: "https://zynto-ecommerce.vercel.app/",
    git_link: "https://github.com/saadaijazattari/ZYNTO-Ecommerce"
  },
  {
    title: "HelpHive",
    desc: "An AI-enhanced community support platform where users can post help requests and receive crowdsourced solutions with AI-powered suggestions.",
    tech: ["Next.js 16", "Google AI", "MongoDB", "Framer Motion"],
    icon: <Heart size={22} />,
    link: "https://help-hive-iota.vercel.app/",
    git_link: "https://github.com/saadaijazattari/HelpHive"
  },
  {
    title: "LinkUp",
    desc: "A real-time social networking architecture focused on connectivity. It implements live interactions using Socket.io and Cloudinary for media management.",
    tech: ["Socket.io", "Cloudinary", "Express.js", "JWT"],
    icon: <Users size={22} />,
    link: "https://social-media-app-chi-olive.vercel.app/",
    git_link: "https://github.com/saadaijazattari/social-media-app"
  }
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  return (
    <section id="work" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* Section Header Animation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-left"
        >
          <p className="text-primary font-mono text-sm tracking-[0.3em] mb-3 uppercase">02. Selected Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tighter">
            Featured <span className="text-muted/40">Projects.</span>
          </h2>
        </motion.div>

        {/* Professional Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative bg-card/40 border border-border/50 rounded-[2.5rem] p-8 md:p-10 hover:border-primary/30 transition-all duration-500"
            >
              {/* Animated Glow Border */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem]" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex justify-between items-start mb-10">
                    <motion.div 
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      className="p-4 bg-primary/10 rounded-2xl border border-primary/20 text-primary"
                    >
                      {project.icon}
                    </motion.div>
                    
                    <div className="flex gap-3">
                      <motion.a 
                      target="_blank"           
                      rel="noopener noreferrer"
                        whileHover={{ y: -3, color: "var(--primary)" }}
                        href={project.git_link} 
                        className="p-2 text-muted transition-colors"
                      >
                        <FaGithub size={20} />
                      </motion.a>
                      <motion.a 
                        target="_blank"           
                        rel="noopener noreferrer"
                        whileHover={{ y: -3, color: "var(--primary)" }}
                        href={project.link} 
                        className="p-2 text-muted transition-colors"
                      >
                        <ExternalLink size={20} />
                      </motion.a>
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted/80 text-sm md:text-base leading-relaxed mb-10">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Badges with hover effect */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <motion.span 
                      key={t}
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(79, 239, 255, 0.15)" }}
                      className="px-4 py-1.5 text-[9px] font-black border border-primary/10 bg-primary/5 rounded-full text-primary uppercase tracking-widest"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
