import React from 'react';
import { motion } from 'framer-motion';

export const CyberGridBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-cyber-black">
      {/* Deep Navy / Cyan Radial Gradients */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% 20%, rgba(0, 240, 255, 0.12) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 50%), radial-gradient(circle at 20% 90%, rgba(12, 20, 39, 0.9) 0%, transparent 60%)'
        }}
      />

      {/* Sci-Fi Perspective Grid */}
      <div 
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 240, 255, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 240, 255, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Cyber Noise / Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-cyber-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-black/60 via-transparent to-cyber-black/60" />

      {/* Subtle Animated Floating Glow Nodes */}
      <motion.div 
        className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-[120px]"
        animate={{
          x: [-20, 20, -20],
          y: [-15, 15, -15],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/3 w-[30rem] h-[30rem] rounded-full bg-cyber-violet/5 blur-[140px]"
        animate={{
          x: [25, -25, 25],
          y: [20, -20, 20],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};
