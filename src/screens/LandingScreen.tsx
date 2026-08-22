import React from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  Radio, 
  Binary, 
  Crosshair, 
  CheckCircle2 
} from 'lucide-react';
import { fadeIn, staggerContainer } from '../animations/transitions';

export const LandingScreen: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-between p-6 md:p-12 z-10 select-none">
      {/* Top HUD Header */}
      <motion.header 
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="w-full flex items-center justify-between border-b border-cyber-border pb-4"
      >
        <div className="flex items-center space-x-3">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-cyber-navy border border-cyber-cyan/40 shadow-glow-cyan-sm">
            <Radio className="w-5 h-5 text-cyber-cyan animate-pulse" />
          </div>
          <div>
            <div className="font-display text-xs tracking-widest text-cyber-cyan uppercase">
              System // Protocol Active
            </div>
            <div className="font-mono text-[10px] text-slate-400">
              LOC: SEC-01 // DETECTIVE_HQ
            </div>
          </div>
        </div>

        {/* Development build badge */}
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyber-navy/80 border border-cyber-border text-xs font-mono text-slate-300 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping mr-1" />
          <span className="text-cyber-cyan font-semibold">STATUS:</span>
          <span>Development build</span>
        </div>
      </motion.header>

      {/* Main Hero Showcase */}
      <main className="flex-1 flex flex-col items-center justify-center my-12">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl w-full text-center flex flex-col items-center"
        >
          {/* Top Mission Directive pill */}
          <motion.div 
            variants={fadeIn}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyber-violet/10 border border-cyber-borderViolet text-cyber-violet-light font-mono text-xs mb-6 shadow-glow-violet backdrop-blur-md"
          >
            <Crosshair className="w-3.5 h-3.5 text-cyber-violet-light" />
            <span className="tracking-wider uppercase">Detective Academy Clearance Level 1</span>
          </motion.div>

          {/* Core Title */}
          <motion.div variants={fadeIn} className="relative mb-3">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 drop-shadow-[0_0_35px_rgba(0,240,255,0.3)]">
              BIG-O
            </h1>
            <div className="font-display text-2xl md:text-4xl lg:text-5xl font-bold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-white to-cyber-violet-light uppercase mt-1">
              Algorithm Detective
            </div>
          </motion.div>

          {/* Subtitle / Mission */}
          <motion.p 
            variants={fadeIn}
            className="font-sans text-lg md:text-xl text-slate-300 max-w-xl mb-10 leading-relaxed font-normal"
          >
            "Your mission: master algorithm complexity."
          </motion.p>

          {/* HUD Mission File Card Preview */}
          <motion.div 
            variants={fadeIn}
            className="w-full max-w-xl rounded-xl bg-cyber-card/70 border border-cyber-border p-6 backdrop-blur-lg shadow-2xl relative overflow-hidden text-left"
          >
            {/* Top decorative scanning bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-80" />

            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-cyber-cyan" />
                <span className="font-mono text-xs tracking-wider text-slate-300 uppercase">
                  CLASSIFIED MISSION BRIEFING
                </span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-danger/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-amber/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan/80" />
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs text-slate-300">
              <div className="flex items-center justify-between text-slate-400">
                <span>// TARGET SUBJECT:</span>
                <span className="text-cyber-cyan font-bold">Asymptotic Complexity & Notation</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>// THREAT LEVEL:</span>
                <span className="text-cyber-danger font-semibold">O(n!) Worst-Case Scenarios</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>// FOUNDATION STATUS:</span>
                <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Engine Online & Ready
                </span>
              </div>
            </div>

            {/* Asymptotic Spectra mini HUD */}
            <div className="mt-5 pt-4 border-t border-white/5 grid grid-cols-5 gap-2 text-center font-mono text-[10px]">
              <div className="p-1.5 rounded bg-cyber-navy/80 border border-cyber-cyan/20 text-cyber-cyan">
                O(1)
              </div>
              <div className="p-1.5 rounded bg-cyber-navy/80 border border-cyber-cyan/20 text-cyber-cyan/80">
                O(log n)
              </div>
              <div className="p-1.5 rounded bg-cyber-navy/80 border border-cyber-violet/20 text-cyber-violet-light">
                O(n)
              </div>
              <div className="p-1.5 rounded bg-cyber-navy/80 border border-cyber-amber/20 text-cyber-amber">
                O(n²)
              </div>
              <div className="p-1.5 rounded bg-cyber-navy/80 border border-cyber-danger/20 text-cyber-danger">
                O(2ⁿ)
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Futuristic HUD Footer */}
      <motion.footer 
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-cyber-border text-xs font-mono text-slate-400 gap-3"
      >
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <Cpu className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>REACT 19 + VITE + TAILWIND</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <Binary className="w-3.5 h-3.5 text-cyber-violet-light" />
            <span>TYPESCRIPT STRICT</span>
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-slate-400">© BIG-O DETECTIVE // ALL SYSTEMS NOMINAL</span>
        </div>
      </motion.footer>
    </div>
  );
};
