import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaMapMarkerAlt, FaFileCode } from 'react-icons/fa';
import shlokProfileImg from '../assets/shlok-profile.png';
import shlokres from '../assets/shlokres.png';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section 
      id="about" 
      className="py-24 px-6 relative max-w-7xl mx-auto border-t border-white/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: About Me text content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          <motion.div variants={itemVariants} className="flex flex-row items-center justify-between gap-6 pb-2 border-b border-white/5">
            <div className="space-y-2">
              <span className="text-sm font-mono tracking-widest text-purple-400 font-bold uppercase">
                // INTRODUCTION
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono">
                ABOUT ME
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded" />
            </div>
            
            {/* Glowing circular avatar profile photo */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.25)] hover:border-purple-500/60 hover:scale-105 duration-300 pointer-events-none select-none flex-shrink-0">
              <img 
                src={shlokres} 
                alt="Shlok Katiyar Profile" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4 text-gray-300 text-sm md:text-base leading-relaxed">
            <p>
              I am a <strong className="text-white font-semibold">3rd-year CSIT student</strong> at ITER-SOA, Bhubaneswar, who'd rather ship something real than just learn theory. I thrive on building highly responsive backend logic and integrating robust real-time communication systems.
            </p>
            <p className="border-l-2 border-purple-500/40 pl-4 bg-purple-500/5 py-2.5 rounded-r-lg">
              Built a <strong className="text-purple-300">multi-tenant SaaS backend</strong> in Spring Boot — utilizing JWT authentication, Redis caching, ThreadLocal tenant isolation, API rate limiting, all packaged into a Dockerized multi-container deployment.
            </p>
            <p>
              🏆 Won <strong className="text-yellow-300">1st place</strong> at <strong className="text-white">ADVAITA 2026</strong> (IIIT Bhubaneswar) for <strong className="text-purple-300">Signal 86</strong>, a real-time multiplayer location-tracking game built with React, Node.js, WebSockets, and Machine Learning models.
            </p>
            <p>
              Also designed and shipped <strong className="text-cyan-300">KatConnect</strong> and <strong className="text-cyan-300">QuickDrop</strong>, two live production-grade full-stack applications.
            </p>
            <p className="font-mono text-xs text-gray-400 mt-6 flex items-center space-x-2">
              <FaFileCode className="text-purple-400" />
              <span>Languages: Java/Spring, JavaScript, Node.js, React, SQL, MongoDB, Redis. Open to SDE internships & full-time roles.</span>
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side: Achievements / Education Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          className="lg:col-span-5 grid grid-cols-1 gap-6 w-full"
        >
          
          {/* Card 1: High School */}
          <motion.div
            variants={itemVariants}
            className="glass-card hover:border-purple-500/30 p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:translate-y-[-5px] hover:shadow-[0_8px_30px_rgba(168,85,247,0.15)] glow-border-purple group text-left"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-110 duration-300">
                  <FaGraduationCap size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">Education</h4>
                  <h3 className="text-base font-bold text-white">High School</h3>
                </div>
              </div>
              <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-mono">
                90%
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-2 border border-white/5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "90%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full"
              />
            </div>
          </motion.div>

          {/* Card 2: B.Tech */}
          <motion.div
            variants={itemVariants}
            className="glass-card hover:border-blue-500/30 p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:translate-y-[-5px] hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] glow-border-blue group text-left"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 duration-300">
                  <FaGraduationCap size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">University</h4>
                  <h3 className="text-base font-bold text-white">B.Tech CSIT</h3>
                </div>
              </div>
              <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-mono">
                8.8 CGPA
              </span>
            </div>
            
            <p className="text-xs text-gray-500 font-mono mb-2">ITER-SOA, Bhubaneswar</p>
            
            {/* Progress Bar (8.8/10.0 CGPA -> 88%) */}
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-2 border border-white/5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "88%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full"
              />
            </div>
          </motion.div>

          {/* Card 3: Location */}
          <motion.div
            variants={itemVariants}
            className="glass-card hover:border-cyan-500/30 p-5 rounded-2xl flex items-center justify-between transition-all duration-300 hover:translate-y-[-5px] hover:shadow-[0_8px_30px_rgba(6,182,212,0.15)] group text-left"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 duration-300 animate-[bounce_3s_infinite]">
                <FaMapMarkerAlt size={20} />
              </div>
              <div>
                <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">Location</h4>
                <h3 className="text-base font-bold text-white">Bhubaneswar, Odisha</h3>
              </div>
            </div>
            
            <div className="flex flex-col text-right font-mono text-[10px] text-gray-500">
              <span>20.2961° N</span>
              <span>85.8245° E</span>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
