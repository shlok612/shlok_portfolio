import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MouseTracker() {
  // Motion values to track absolute cursor positions (start off-screen)
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Springs for smooth lag/inertia effect
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  // Spring for the large soft spotlight in the background (slower spring for fluid tracking)
  const spotlightX = useSpring(mouseX, { damping: 50, stiffness: 80 });
  const spotlightY = useSpring(mouseY, { damping: 50, stiffness: 80 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* 1. Cybernetic Pointer ring cursor (visible on desktop) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-purple-500/40 pointer-events-none z-50 hidden md:block -ml-4 -mt-4 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
        style={{
          x: ringX,
          y: ringY,
        }}
      />
      
      {/* 2. Micro Dot inside ring */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-purple-400 pointer-events-none z-50 hidden md:block -ml-[3px] -mt-[3px] shadow-[0_0_8px_rgba(168,85,247,0.8)]"
        style={{
          x: ringX,
          y: ringY,
        }}
      />

      {/* 3. Glowing radial interactive spotlight in the background */}
      <motion.div
        className="fixed top-0 left-0 w-[450px] h-[450px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-[-5] -ml-[225px] -mt-[225px] hidden md:block mix-blend-screen"
        style={{
          x: spotlightX,
          y: spotlightY,
        }}
      />
    </>
  );
}
