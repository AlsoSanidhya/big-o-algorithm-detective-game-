import React from 'react';
import { motion } from 'framer-motion';
import { Play, BookOpen, FileText, Crosshair, Sparkles } from 'lucide-react';
import { fadeIn, primaryButtonVariants } from '../animations/transitions';

interface HeroSectionProps {
  onBeginInvestigation: () => void;
  onEnterAcademy: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBeginInvestigation,
  onEnterAcademy,
}) => {
  return (
    <section className="relative w-full max-w-5xl mx-auto text-center pt-6 pb-8 px-4">
      {/* Detective Welcome Header */}
      <motion.div variants={fadeIn} className="mb-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs mb-3 shadow-glow-cyan-sm backdrop-blur-md">
          <Crosshair className="w-3.5 h-3.5 text-cyber-cyan" />
          <span className="tracking-widest uppercase font-semibold">Active Detective Docket</span>
        </div>
        
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400">
          WELCOME, DETECTIVE.
        </h1>
        
        <p className="font-sans text-sm sm:text-base md:text-lg text-slate-400 max-w-xl mx-auto mt-2 font-normal">
          "Your mission: understand how algorithms grow."
        </p>
      </motion.div>

      {/* Current Case Dossier Card */}
      <motion.div 
        variants={fadeIn}
        className="max-w-2xl mx-auto mt-6 p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl shadow-2xl relative overflow-hidden text-left"
      >
        {/* Subtle top laser scanning accent */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-80" />
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-cyan"></span>
            </span>
            <span className="font-mono text-xs tracking-widest text-cyber-cyan font-bold uppercase">
              CURRENT CASE // DOSSIER #001
            </span>
          </div>
          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-cyber-navy border border-white/10 text-slate-400 uppercase">
            PRIORITY ALPHA
          </span>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white mb-2 flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyber-cyan" />
          THE COMPLEXITY FILES
        </h2>

        <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
          Investigate algorithm behavior, identify its growth pattern, and master Big-O notation.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 border-t border-white/5">
          {/* Primary CTA */}
          <motion.button
            variants={primaryButtonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onClick={onBeginInvestigation}
            className="relative group flex-1 inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan via-cyan-400 to-cyber-cyan text-cyber-black font-display font-black text-sm tracking-wider uppercase shadow-glow-cyan transition-all duration-200 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Play className="w-4 h-4 fill-cyber-black" />
            <span>BEGIN INVESTIGATION</span>
            <Sparkles className="w-3.5 h-3.5 text-cyber-black animate-spin" style={{ animationDuration: '8s' }} />
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            variants={primaryButtonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onClick={onEnterAcademy}
            className="flex-1 inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl bg-cyber-navy/80 border border-cyber-borderViolet/80 hover:border-cyber-violet hover:bg-cyber-violet/10 text-slate-200 hover:text-cyber-violet-light font-display font-bold text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-cyber-violet-light" />
            <span>◈ ENTER ACADEMY</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
