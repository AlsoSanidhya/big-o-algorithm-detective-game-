import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Lock, Skull, ShieldAlert } from 'lucide-react';
import { fadeIn } from '../animations/transitions';

export const BossAlert: React.FC = () => {
  return (
    <motion.div
      variants={fadeIn}
      className="relative w-full rounded-xl bg-gradient-to-r from-cyber-card/90 via-rose-950/20 to-cyber-card/90 border border-cyber-danger/30 p-5 backdrop-blur-md overflow-hidden shadow-glow-danger"
    >
      {/* Subtle Danger Scanning Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-danger to-transparent opacity-70" />
      
      {/* Ambient Pulsing Hazard Background Glow */}
      <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-cyber-danger/5 blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Left: Icon & Alert Info */}
        <div className="flex items-start space-x-3.5">
          <div className="relative p-2.5 rounded-lg bg-cyber-navy border border-cyber-danger/40 text-cyber-danger mt-0.5">
            <Skull className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-danger opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyber-danger"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="flex items-center space-x-1 font-mono text-[10px] tracking-widest text-cyber-danger uppercase font-bold">
                <AlertTriangle className="w-3 h-3 text-cyber-danger animate-pulse" />
                <span>HIGH PRIORITY MISSION</span>
              </span>
              <span className="text-slate-600">•</span>
              <span className="font-mono text-[10px] text-slate-400">LEVEL 05 CLEARANCE REQUIRED</span>
            </div>

            <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-wide flex items-center gap-2">
              THE COMPLEXITY BOSS
            </h3>

            <p className="font-sans text-xs text-slate-400 mt-1 max-w-xl">
              Final assessment — identify algorithm complexity under pressure.
            </p>
          </div>
        </div>

        {/* Right: Locked Status Badge */}
        <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-cyber-navy/90 border border-cyber-danger/30 text-xs font-mono text-slate-300 self-stretch md:self-auto justify-center">
          <Lock className="w-3.5 h-3.5 text-cyber-danger" />
          <span className="text-slate-400">STATUS:</span>
          <span className="text-cyber-danger font-bold tracking-wider uppercase">LOCKED</span>
        </div>
      </div>
    </motion.div>
  );
};
