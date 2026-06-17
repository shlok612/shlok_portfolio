import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { FaJava } from 'react-icons/fa';
import { SiSpringboot, SiRedis, SiReact, SiNodedotjs, SiMysql } from 'react-icons/si';
import resumeImg from '../assets/shlok-resume.png';

const words = [
  "Java Backend Developer",
  "Spring Boot Developer",
  "Full Stack Builder",
  "Problem Solver"
];

export default function Hero() {
  // --- Typing Loop Animation Logic ---
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentWord = words[currentWordIndex];

    if (!isDeleting) {
      // Typing characters
      timer = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        setTypingSpeed(100); // stable typing pace
      }, typingSpeed);

      if (displayedText === currentWord) {
        // Wait at full word before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1500);
      }
    } else {
      // Deleting characters
      timer = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        setTypingSpeed(50); // delete faster
      }, typingSpeed);

      if (displayedText === '') {
        setIsDeleting(false);
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentWordIndex, typingSpeed]);

  // --- Interactive 3D Card Hover Logic ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Rotate limits: +/- 15 degrees
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const handleScrollTo = (id) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative pt-20 px-6 overflow-hidden md:py-0"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side: Developer Info */}
        <div className="lg:col-span-7 text-left space-y-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full text-purple-400 text-xs md:text-sm font-mono tracking-wider shadow-[0_0_15px_rgba(168,85,247,0.1)] w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>AVAILABLE FOR INTERNSHIPS & SDE ROLES</span>
          </motion.div>

          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 text-lg md:text-xl font-mono"
            >
              Hi, I'm
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-none font-mono"
            >
              SHLOK <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-purple-400 to-blue-400 glow-text-purple">KATIYAR</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-8 md:h-12 flex items-center"
          >
            <span className="text-xl md:text-3xl text-gray-300 font-medium font-sans">
              I'm a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-bold font-mono">{displayedText}</span>
              <span className="inline-block w-[3px] h-[22px] md:h-[30px] ml-1 bg-cyan-400 animate-pulse align-middle" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-400 max-w-lg text-sm md:text-base leading-relaxed"
          >
            Strong Java Backend Engineer & Spring Boot Developer with a passion for designing scalable backends, real-time architectures, and full-stack integration. Hackathon Winner, builder, and problem solver.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollTo('#projects')}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-lg font-medium tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              View Projects
            </button>
            <a
              href={resumeImg}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#0a0f1d]/60 border border-purple-500/30 text-purple-300 hover:text-white rounded-lg font-medium tracking-wide transition-all duration-300 hover:bg-purple-500/10 hover:border-purple-500/60 active:scale-[0.98] flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.05)] hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] cursor-pointer"
            >
              View Resume
            </a>
            <button
              onClick={() => handleScrollTo('#contact')}
              className="px-6 py-3 bg-transparent border border-gray-600 hover:border-purple-500/50 text-gray-300 hover:text-white rounded-lg font-medium tracking-wide transition-all duration-300 hover:bg-white/5 active:scale-[0.98] cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right Side: 3D Developer Card & Tech Badges */}
        <div className="lg:col-span-5 flex justify-center items-center relative h-[450px]">
          {/* Orbital Badges in Background */}
          
          {/* Java Badge */}
          <motion.div
            animate={{ y: [0, -10, 0], x: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[8%] left-[8%] bg-cyan-950/45 backdrop-blur-md border border-cyan-500/30 p-2.5 rounded-xl text-cyan-400 flex items-center space-x-1 shadow-[0_0_15px_rgba(6,182,212,0.15)] z-20"
          >
            <FaJava size={20} />
            <span className="text-xs font-mono font-bold">Java</span>
          </motion.div>

          {/* Spring Boot Badge */}
          <motion.div
            animate={{ y: [0, 12, 0], x: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[5%] right-[5%] bg-green-950/45 backdrop-blur-md border border-green-500/30 p-2.5 rounded-xl text-green-400 flex items-center space-x-1 shadow-[0_0_15px_rgba(34,197,94,0.15)] z-20"
          >
            <SiSpringboot size={20} />
            <span className="text-xs font-mono font-bold">Spring Boot</span>
          </motion.div>

          {/* Redis Badge */}
          <motion.div
            animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[20%] left-[-4%] bg-red-950/45 backdrop-blur-md border border-red-500/30 p-2.5 rounded-xl text-red-400 flex items-center space-x-1 shadow-[0_0_15px_rgba(239,68,68,0.15)] z-20"
          >
            <SiRedis size={20} />
            <span className="text-xs font-mono font-bold">Redis</span>
          </motion.div>

          {/* React Badge */}
          <motion.div
            animate={{ y: [0, 10, 0], x: [0, 10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute bottom-[25%] right-[-5%] bg-sky-950/45 backdrop-blur-md border border-sky-500/30 p-2.5 rounded-xl text-sky-400 flex items-center space-x-1 shadow-[0_0_15px_rgba(56,189,248,0.15)] z-20"
          >
            <SiReact size={20} />
            <span className="text-xs font-mono font-bold">React</span>
          </motion.div>

          {/* Node Badge */}
          <motion.div
            animate={{ y: [0, -8, 0], x: [0, -8, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-[5%] left-[20%] bg-emerald-950/45 backdrop-blur-md border border-emerald-500/30 p-2.5 rounded-xl text-emerald-400 flex items-center space-x-1 shadow-[0_0_15px_rgba(16,185,129,0.15)] z-20"
          >
            <SiNodedotjs size={20} />
            <span className="text-xs font-mono font-bold">Node</span>
          </motion.div>

          {/* MySQL Badge */}
          <motion.div
            animate={{ y: [0, 8, 0], x: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
            className="absolute bottom-[5%] right-[20%] bg-blue-950/45 backdrop-blur-md border border-blue-500/30 p-2.5 rounded-xl text-blue-400 flex items-center space-x-1 shadow-[0_0_15px_rgba(59,130,246,0.15)] z-20"
          >
            <SiMysql size={20} />
            <span className="text-xs font-mono font-bold">MySQL</span>
          </motion.div>

          {/* Interactive Card */}
          <motion.div
            style={{
              rotateX: rotateX,
              rotateY: rotateY,
              transformStyle: "preserve-3d"
            }}
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
            className="w-[280px] sm:w-[320px] h-[380px] rounded-2xl glass-card border-purple-500/20 p-6 flex flex-col justify-between relative cursor-grab active:cursor-grabbing hover:border-purple-500/40 glow-border-purple duration-300"
          >
            {/* Holographic scanner light effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent opacity-40 pointer-events-none rounded-2xl" />
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-[pulse_2s_infinite]" />

            {/* Card Header */}
            <div className="space-y-4" style={{ transform: "translateZ(30px)" }}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                  SYS CORE v4.2
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-mono text-emerald-400 tracking-wider">ONLINE</span>
                </span>
              </div>
              
              <div className="border-b border-white/5 pb-3">
                <h3 className="text-lg font-mono font-bold text-white flex items-center space-x-2">
                  <span>shlok_katiyar.sh</span>
                </h3>
                <p className="text-[11px] font-mono text-gray-500 mt-1">
                  Location: Bhubaneswar, India
                </p>
              </div>
            </div>

            {/* Card Content - Code / Logs Visual */}
            <div className="space-y-2.5 font-mono text-[11px]" style={{ transform: "translateZ(40px)" }}>
              <div className="flex justify-between items-center text-gray-400 border-b border-white/5 pb-1">
                <span>ROLE:</span>
                <span className="text-purple-300 font-bold text-right">BACKEND ENGINEER</span>
              </div>
              <div className="flex justify-between items-center text-gray-400 border-b border-white/5 pb-1">
                <span>EXP LEVEL:</span>
                <span className="text-cyan-300 font-bold">3RD YEAR CSIT STUDENT</span>
              </div>
              <div className="flex justify-between items-center text-gray-400 border-b border-white/5 pb-1">
                <span>HACKATHONS:</span>
                <span className="text-yellow-300 font-bold">1ST PLACE (ADVAITA '26)</span>
              </div>
              <div className="flex justify-between items-center text-gray-400">
                <span>DOCKER STATUS:</span>
                <span className="text-emerald-400 font-bold">RUNNING</span>
              </div>
            </div>

            {/* Card Footer - Terminal Simulation */}
            <div className="bg-black/45 border border-white/5 p-3 rounded-lg font-mono text-[9px] text-gray-400 mt-2 space-y-1" style={{ transform: "translateZ(20px)" }}>
              <div className="flex items-center text-purple-400 font-bold">
                <span>$ cat skills.json</span>
              </div>
              <div className="truncate text-gray-300 font-medium">
                [ "Spring Boot", "Redis", "JWT", "SQL" ]
              </div>
              <div className="flex items-center space-x-1.5 text-gray-500">
                <span>$ status:</span>
                <span className="text-emerald-400 animate-pulse">Building SaaS Backend...</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
