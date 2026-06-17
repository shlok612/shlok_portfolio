import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaAward } from 'react-icons/fa';
import { certificates } from '../data/portfolioData';

export default function Certificates() {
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
    hidden: { opacity: 0, scale: 0.95, y: 20 },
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
      id="certificates" 
      className="py-24 px-6 relative max-w-7xl mx-auto border-t border-white/5"
    >
      {/* Section Header */}
      <div className="text-center md:text-left space-y-2 mb-16">
        <span className="text-sm font-mono tracking-widest text-purple-400 font-bold uppercase">
          // CREDENTIALS
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono uppercase">
          CERTIFICATIONS
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded mx-auto md:mx-0" />
      </div>

      {/* Certificates Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {certificates.map((cert) => (
          <motion.div
            key={cert.id}
            variants={cardVariants}
            whileHover={{ 
              scale: 1.05, 
              borderColor: cert.accentColor.replace('0.4', '0.6') 
            }}
            className="group bg-[#090d16]/75 border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-[0_10px_35px_rgba(0,0,0,0.5)] shine-overlay"
          >
            {/* Visual Vector Certificate Preview / Image Preview */}
            <div className={`h-40 w-full overflow-hidden bg-gradient-to-br ${cert.bgClass} border-b border-white/5 flex items-center justify-center relative`}>
              {cert.image ? (
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center space-y-2 relative z-10 p-6">
                  <FaAward className="text-4xl text-purple-400/50 group-hover:text-purple-400/90 duration-500 group-hover:scale-110" />
                  <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-gray-400 group-hover:text-purple-200 duration-300">
                    VERIFIED CREDENTIAL
                  </h4>
                  <div className="w-8 h-[1px] bg-purple-500/30" />
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">
                    ID: CERT-MOCK
                  </span>
                </div>
              )}
              
              {/* Decorative stamp grid */}
              <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />
              
              {/* Security Border lines */}
              <div className="absolute inset-2 border border-white/5 rounded-xl pointer-events-none" />
              
              {/* Glowing decorative seal */}
              <div className="absolute bottom-2 right-4 w-9 h-9 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <FaCertificate className="text-purple-400/40 text-sm" />
              </div>
            </div>

            {/* Content area */}
            <div className="p-6 flex flex-col flex-grow text-left space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-purple-300 transition-colors duration-300 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-purple-400 font-semibold uppercase">
                  {cert.issuer}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-xs font-mono text-gray-500">
                  Issued: {cert.date}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
