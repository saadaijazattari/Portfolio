"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { SiExpress, SiFramer, SiHtml5, SiJavascript, SiMongodb, SiPostgresql, SiPrisma, SiReactquery, SiTypescript } from 'react-icons/si';
import { Sparkles } from 'lucide-react';
import { FaCss3Alt, FaNodeJs, FaReact } from 'react-icons/fa6';
import { RiTailwindCssFill } from 'react-icons/ri';
import { TbBrandGit, TbBrandNextjs } from 'react-icons/tb';
import { DiMongodb } from 'react-icons/di';

const skillRows = [
  [
    { name: "Next.js", icon: <TbBrandNextjs /> },
    { name: "React", icon: <FaReact /> },
    { name: "Tailwind", icon: <RiTailwindCssFill /> },
    { name: "TanStack Query", icon: <SiReactquery /> },
    { name: "Lucide React", icon: <Sparkles size={20} /> },
    { name: "Framer Motion", icon: <SiFramer /> },
  ],
  [
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express.js", icon: <SiExpress />},
    { name: "MongoDB", icon: <DiMongodb /> },
    { name: "Mongoose", icon: <SiMongodb /> }, 
    { name: "Prisma", icon: <SiPrisma /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
  ],
  [
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "HTML5", icon: <SiHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> }, 
    { name: "Git", icon: <TbBrandGit /> },
  ]
];

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] as const 
    } 
  }
};

  return (
    <section id="about" className="py-28 relative overflow-hidden bg-background">
      
      {/* 1. Bio Section */}
      <motion.div 
        className="max-w-5xl mx-auto px-6 mb-24"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 items-start">
          <motion.div variants={itemVariants} className="space-y-4">
            <p className="text-primary font-mono text-sm tracking-widest uppercase">01. About Me</p>
            <motion.h2 className="text-4xl md:text-6xl font-bold text-foreground tracking-tighter">
              Full-Stack <br /> <span className="text-muted/50">Developer.</span>
            </motion.h2>
          </motion.div>
          
          <motion.div variants={itemVariants} className="space-y-8 text-muted text-lg leading-relaxed">
            <p>
              I am a <span className="text-foreground font-semibold">Full-Stack Developer</span> who loves building digital products from the ground up. I focus on creating fast, responsive, and user-friendly web applications that solve real-world problems through clean and efficient code.
            </p>
            <p>
              With <span className="text-primary/90">one year of dedicated experience</span>, I have mastered the art of turning complex ideas into functional prototypes. I am a self-taught engineer obsessed with performance, UI/UX details, and learning new technologies every single day.
            </p>

            <motion.div 
              variants={itemVariants}
              className="flex gap-10 pt-4 border-t border-white/5"
            >
               <div className="group cursor-default">
                  <motion.h4 whileHover={{ scale: 1.1, color: "#4fefff" }} className="text-foreground font-bold text-2xl transition-colors">1</motion.h4>
                  <p className="text-xs uppercase tracking-wider group-hover:text-primary transition-colors">Year Learning</p>
               </div>
               <div className="group cursor-default">
                  <motion.h4 whileHover={{ scale: 1.1, color: "#4fefff" }} className="text-foreground font-bold text-2xl transition-colors">20+</motion.h4>
                  <p className="text-xs uppercase tracking-wider group-hover:text-primary transition-colors">Practice Projects</p>
               </div>
               <div className="group cursor-default">
                  <motion.h4 whileHover={{ scale: 1.1, color: "#4fefff" }} className="text-foreground font-bold text-2xl transition-colors">100%</motion.h4>
                  <p className="text-xs uppercase tracking-wider group-hover:text-primary transition-colors">Commitment</p>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* 2. Technical Stack Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center px-6 mb-12"
      >
        <h3 className="text-sm uppercase tracking-[0.3em] text-muted font-medium mb-4">My Digital Toolbox</h3>
      </motion.div>

      {/* 3. Infinite Floating Grid (Animation preserved) */}
      <div className="flex flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"> 
        {skillRows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex overflow-hidden">
            <motion.div 
              className="flex whitespace-nowrap gap-4"
              animate={{ x: [0, -1200] }}
              transition={{
                repeat: Infinity,
                duration: 15 + rowIndex * 2, 
                ease: "linear",
              }}
              style={{ marginLeft: rowIndex === 1 ? "-100px" : "0px" }}
            >
              {[...row, ...row, ...row, ...row].map((skill, index) => (
                <motion.div 
                  key={index} 
                  whileHover={{ y: -5, borderColor: "rgba(79, 239, 255, 0.4)", backgroundColor: "rgba(79, 239, 255, 0.05)" }}
                  className="flex items-center gap-2.5 px-4 py-2 bg-card/20 border border-border/40 rounded-lg backdrop-blur-md transition-colors duration-300"
                >
                  <span className="text-lg text-primary/70">{skill.icon}</span>
                  <span className="text-foreground/80 text-sm font-medium tracking-tight">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
