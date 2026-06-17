import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder, FaCircle } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: "easeOut" 
      } 
    }
  };

  // Helper component to render a premium vector tech illustration for each project
  const ProjectIllustration = ({ title, tags, gradient }) => {
    return (
      <div className={`relative h-48 w-full overflow-hidden bg-gradient-to-br ${gradient} border-b border-white/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}>
        {/* Terminal Header */}
        <div className="absolute top-2 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
          <span className="text-[9px] font-mono text-white/30 tracking-wider">PROJECT_VIEWER</span>
        </div>

        {/* Outer Grid overlay inside image area */}
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

        {/* Tech Icon Visuals / Floating Elements */}
        <div className="flex flex-col items-center justify-center space-y-2 p-6 text-center select-none">
          <FaFolder className="text-4xl text-purple-400/40 group-hover:text-purple-400/80 duration-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]" />
          <h4 className="text-lg font-mono font-bold tracking-wider text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            {title.toLowerCase()}.config
          </h4>
          <div className="flex flex-wrap gap-1 items-center justify-center opacity-70">
            {tags.slice(0, 3).map((t) => (
              <span key={t} className="text-[8px] font-mono bg-black/40 text-purple-200 border border-white/5 px-1.5 py-0.5 rounded">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Floating Scanner Bar */}
        <div className="absolute left-0 right-0 h-[1px] bg-cyan-400/40 shadow-[0_0_8px_rgba(6,182,212,0.8)] top-0 group-hover:top-full transition-all duration-1000 ease-in-out" />
      </div>
    );
  };

  return (
    <section 
      id="projects" 
      className="py-24 px-6 relative max-w-7xl mx-auto border-t border-white/5"
    >
      {/* Section Header */}
      <div className="text-center md:text-left space-y-2 mb-16">
        <span className="text-sm font-mono tracking-widest text-purple-400 font-bold uppercase">
          // SHIPMENTS
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono uppercase">
          FEATURED PROJECTS
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded mx-auto md:mx-0" />
      </div>

      {/* Projects Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            className={`group bg-[#090d16]/75 border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:translate-y-[-8px] hover:border-purple-500/20 shadow-xl hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] ${project.glowColor}`}
          >
            {/* Project Image / Illustration Header */}
            <div className="overflow-hidden relative h-48 border-b border-white/5">
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <ProjectIllustration 
                  title={project.title} 
                  tags={project.tags} 
                  gradient={project.bgGradient}
                />
              )}
              
              {/* Glowing overlay grid pattern & scan laser line on hover */}
              <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
              
              {/* Mini Terminal Window Control Bar overlay */}
              <div className="absolute top-2 left-3 right-3 flex items-center justify-between pointer-events-none">
                <div className="flex space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500/50" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <span className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
                <span className="text-[8px] font-mono text-white/30 tracking-wider">PROJECT_VIEWER</span>
              </div>
              
              {/* Sweeping laser scan line */}
              <div className="absolute left-0 right-0 h-[1.5px] bg-cyan-400/50 shadow-[0_0_8px_rgba(6,182,212,0.8)] top-0 group-hover:top-full transition-all duration-[1200ms] ease-in-out pointer-events-none" />
            </div>

            {/* Card Info Content */}
            <div className="p-6 flex flex-col flex-grow text-left space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-wider text-purple-400 uppercase font-bold flex items-center space-x-1">
                  <FaCircle size={6} className="text-purple-500 animate-pulse" />
                  <span>{project.subtitle}</span>
                </span>
                <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-purple-300 transition-colors duration-300">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed line-clamp-4 flex-grow">
                {project.description}
              </p>

              {/* Tag Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="text-[10px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2.5 py-0.5 rounded-full font-medium shadow-[0_0_10px_rgba(168,85,247,0.05)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Buttons Footer */}
            <div className="px-6 pb-6 pt-2 flex items-center space-x-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-transparent border border-gray-700 hover:border-purple-500/50 hover:bg-white/5 rounded-lg text-xs font-semibold text-gray-300 hover:text-white transition duration-300"
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg text-xs font-semibold text-white transition duration-300 shadow-[0_0_15px_rgba(168,85,247,0.2)] hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                <FaExternalLinkAlt size={12} />
                <span>Live Demo</span>
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
