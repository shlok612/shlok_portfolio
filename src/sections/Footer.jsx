import React from 'react';
import { FaChevronUp } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-8 px-6 border-t border-white/5 bg-[#070a11]/90 backdrop-blur-md relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Side: System status indicator logs */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          <span className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>SYS_OK</span>
          </span>
          <span className="hidden sm:inline text-white/10">|</span>
          <span>LATENCY: 12ms</span>
          <span className="hidden sm:inline text-white/10">|</span>
          <span>UPTIME: 99.99%</span>
        </div>

        {/* Center: Copyright */}
        <div className="text-center font-mono text-xs text-gray-400">
          <span>&copy; {new Date().getFullYear()} </span>
          <a href="#home" className="hover:text-purple-400 transition duration-300 font-bold">
            SHLOK KATIYAR
          </a>
          <span>. ALL RIGHTS RESERVED.</span>
        </div>

        {/* Right Side: Back to top button */}
        <a
          href="#home"
          onClick={scrollToTop}
          className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-purple-400 hover:border-purple-500/30 transition duration-300"
          aria-label="Back to Top"
        >
          <FaChevronUp size={12} />
        </a>
      </div>
    </footer>
  );
}
