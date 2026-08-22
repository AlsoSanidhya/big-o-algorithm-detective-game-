import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, GraduationCap, Radio, Terminal, Cpu, Clock, CheckCircle2 } from 'lucide-react';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface AcademyPlaceholderScreenProps {
  onBack: () => void;
}

export const AcademyPlaceholderScreen: React.FC<AcademyPlaceholderScreenProps> = ({ onBack }) => {
  return (
    <div className="relative min-h-screen flex flex-col justify-between p-6 md:p-12 z-10 select-none">
      {/* Top Navigation */}
      <motion.header 
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="w-full flex items-center justify-between border-b border-cyber-border pb-4"
      >
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-cyber-navy/80 border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 font-mono text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-glow-cyan-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO COMMAND CENTER</span>
        </button>

        <div className="flex items-center space-x-2 font-mono text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-cyber-violet animate-pulse" />
          <span className="text-cyber-violet-light">MODULE: ACADEMY_CORE</span>
        </div>
      </motion.header>

      {/* Main Academy Content */}
      <main className="flex-1 flex flex-col items-center justify-center my-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-2xl w-full text-center flex flex-col items-center"
        >
          {/* Academy Badge */}
          <motion.div
            variants={fadeIn}
            className="w-20 h-20 rounded-2xl bg-cyber-navy border border-cyber-cyan/40 flex items-center justify-center text-cyber-cyan mb-6 shadow-glow-cyan"
          >
            <GraduationCap className="w-10 h-10" />
          </motion.div>

          <motion.h1 
            variants={fadeIn}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-3"
          >
            DETECTIVE ACADEMY
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="font-mono text-base sm:text-lg text-cyber-cyan mb-8 tracking-wide flex items-center justify-center gap-2"
          >
            <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
            <span>"Training module initializing..."</span>
          </motion.p>

          {/* Holographic Briefing Card */}
          <motion.div
            variants={fadeIn}
            className="w-full rounded-2xl bg-cyber-card/80 border border-cyber-border p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden text-left"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5 font-mono text-xs text-slate-300">
              <span className="flex items-center gap-2 text-cyber-cyan">
                <Terminal className="w-4 h-4" />
                ACADEMY CURRICULUM SYLLABUS
              </span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> COMPILED
              </span>
            </div>

            <div className="space-y-3 font-sans text-sm text-slate-300">
              <p className="leading-relaxed">
                The full Detective Academy lessons and interactive step-by-step Big-O visualizations will be deployed in the next update.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <div className="p-3 rounded-lg bg-cyber-navy/70 border border-white/5 font-mono text-xs">
                  <span className="text-cyber-cyan font-bold block mb-1">LESSON 01:</span>
                  <span className="text-slate-300">Introduction to Asymptotic Growth & Big-O</span>
                </div>
                <div className="p-3 rounded-lg bg-cyber-navy/70 border border-white/5 font-mono text-xs">
                  <span className="text-cyber-violet-light font-bold block mb-1">LESSON 02:</span>
                  <span className="text-slate-300">Dominant Terms & Dropping Constants</span>
                </div>
                <div className="p-3 rounded-lg bg-cyber-navy/70 border border-white/5 font-mono text-xs">
                  <span className="text-sky-300 font-bold block mb-1">LESSON 03:</span>
                  <span className="text-slate-300">Nested Loops vs Sequential Execution</span>
                </div>
                <div className="p-3 rounded-lg bg-cyber-navy/70 border border-white/5 font-mono text-xs">
                  <span className="text-amber-300 font-bold block mb-1">LESSON 04:</span>
                  <span className="text-slate-300">Divide & Conquer & Logarithmic Steps</span>
                </div>
              </div>
            </div>

            {/* Bottom button */}
            <div className="mt-6 pt-4 border-t border-white/5 flex justify-center">
              <button
                onClick={onBack}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-sky-400 text-cyber-black font-display font-bold text-xs tracking-wider uppercase shadow-glow-cyan hover:opacity-90 transition-opacity cursor-pointer"
              >
                RETURN TO DASHBOARD
              </button>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="w-full flex items-center justify-between pt-4 border-t border-cyber-border text-xs font-mono text-slate-400"
      >
        <span className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-cyber-cyan" />
          <span>SECURITY PROTOCOL ENCRYPTED</span>
        </span>
        <span>ACADEMY // BUILD v0.1.0</span>
      </motion.footer>
    </div>
  );
};
