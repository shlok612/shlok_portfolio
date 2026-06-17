import React from 'react';
import { motion } from 'framer-motion';

const codeSnippets = [
  { text: "{ Java }", top: "12%", left: "8%", size: "text-xs md:text-sm", delay: 0 },
  { text: "<SpringBoot />", top: "25%", left: "75%", size: "text-xs md:text-sm", delay: 2 },
  { text: "const developer = 'Shlok';", top: "45%", left: "12%", size: "text-sm md:text-base", delay: 4 },
  { text: "Redis.get('tenant:1');", top: "72%", left: "82%", size: "text-xs md:text-sm", delay: 1 },
  { text: "Docker.run('postgres');", top: "60%", left: "5%", size: "text-xs", delay: 5 },
  { text: "const wonADVAITA = true;", top: "85%", left: "15%", size: "text-xs md:text-sm", delay: 3 },
  { text: "JWT.verify(token);", top: "8%", left: "80%", size: "text-xs", delay: 6 },
  { text: "@RestController", top: "35%", left: "88%", size: "text-sm", delay: 7 },
  { text: "new ThreadLocal<>();", top: "90%", left: "70%", size: "text-xs md:text-sm", delay: 8 },
  { text: "WebSocket.send(payload);", top: "52%", left: "68%", size: "text-xs", delay: 9 }
];

export default function CyberBackground() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden bg-[#080b12] z-[-10]">
      {/* Moving Cyber Grid */}
      <div className="cyber-grid animate-grid-move w-full h-full opacity-60" />

      {/* Radial Gradient overlay to fade edges */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_20%,#080b12_95%] w-full h-full" />

      {/* Background Neon Glow Blobs */}
      <div className="absolute top-[-10%] left-[20%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-purple-600/10 blur-[100px] md:blur-[130px] animate-blob-1 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-blue-600/10 blur-[100px] md:blur-[130px] animate-blob-2 pointer-events-none" />
      <div className="absolute top-[40%] left-[-5%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full bg-cyan-600/5 blur-[90px] md:blur-[110px] animate-blob-1 pointer-events-none" />

      {/* Subtle Floating Code Snippets */}
      <div className="absolute inset-0 w-full h-full opacity-[0.25]">
        {codeSnippets.map((snippet, i) => (
          <motion.div
            key={i}
            className={`absolute font-mono font-bold tracking-wider text-purple-400/70 select-none ${snippet.size}`}
            style={{
              top: snippet.top,
              left: snippet.left
            }}
            initial={{ y: 0, opacity: 0.3 }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8 + (i % 3) * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: snippet.delay
            }}
          >
            {snippet.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
