import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      } 
    }
  };

  return (
    <section 
      id="skills" 
      className="py-24 px-6 relative max-w-7xl mx-auto border-t border-white/5"
    >
      {/* Section Header */}
      <div className="text-center md:text-left space-y-2 mb-16">
        <span className="text-sm font-mono tracking-widest text-purple-400 font-bold uppercase">
          // TECH ARSENAL
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono uppercase">
          SKILLS & PROFICIENCIES
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded mx-auto md:mx-0" />
      </div>

      {/* Skills Responsive Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        {skills.map((skill, index) => {
          const IconComponent = skill.icon;
          return (
            <motion.div
              key={skill.name}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.08,
                borderColor: skill.color,
                boxShadow: `0 0 25px ${skill.shadowColor}`
              }}
              className="glass-card border border-white/5 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 group cursor-default text-left relative overflow-hidden"
            >
              {/* Dynamic decorative backdrop radial glow */}
              <div 
                className="absolute -top-12 -left-12 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ background: skill.color, filter: 'blur(20px)' }}
              />

              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center space-x-4">
                  {/* Rotating Logo on Hover */}
                  <motion.div
                    className="p-3 rounded-xl bg-white/5 text-gray-300 group-hover:scale-110 duration-300"
                    style={{ color: skill.color }}
                    whileHover={{ rotate: 15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    <IconComponent size={28} />
                  </motion.div>
                  <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-purple-200">
                    {skill.name}
                  </h3>
                </div>
                
                <span className="text-sm font-mono font-bold text-gray-500 group-hover:text-white transition-colors duration-300">
                  {skill.percentage}%
                </span>
              </div>

              {/* Progress Bar Container */}
              <div className="space-y-2 relative z-10">
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.1 }}
                    className="h-full rounded-full"
                    style={{ 
                      background: `linear-gradient(to right, ${skill.color}, #a855f7)` 
                    }}
                  />
                </div>
                
                {/* Micro status helper log */}
                <div className="flex items-center justify-between text-[9px] font-mono text-gray-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>MODULE: RUNNING</span>
                  <span>SYS_STABILITY_100%</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
