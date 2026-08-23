import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Lock, Unlock, Skull, ChevronRight } from 'lucide-react';
import { fadeIn } from '../animations/transitions';

interface BossAlertProps {
  isUnlocked?: boolean;
  onLaunchBoss?: () => void;
}

export const BossAlert: React.FC<BossAlertProps> = ({
  isUnlocked = false,
  onLaunchBoss,
}) => {
  return (
    <motion.div
      variants={fadeIn}
      onClick={() => {
        if (isUnlocked && onLaunchBoss) onLaunchBoss();
      }}
      className={`relative w-full rounded-xl bg-gradient-to-r from-cyber-card/90 via-rose-950/20 to-cyber-card/90 border border-cyber-danger/30 p-5 backdrop-blur-md overflow-hidden shadow-glow-danger transition-all ${
        isUnlocked ? 'cursor-pointer hover:border-cyber-danger hover:shadow-[0_0_25px_rgba(244,63,94,0.4)]' : ''
      }`}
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
              <span className="font-mono text-[10px] text-slate-400">
                {isUnlocked ? 'CLEARANCE GRANTED' : 'LEVEL 05 CLEARANCE REQUIRED'}
              </span>
            </div>

            <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-wide flex items-center gap-2">
              THE COMPLEXITY BOSS
            </h3>

            <p className="font-sans text-xs text-slate-400 mt-1 max-w-xl">
              Final assessment — survive the rapid-fire asymptotic challenge against the Overlord.
            </p>
          </div>
        </div>

        {/* Right: Status Badge */}
        <div className="flex items-center space-x-2">
          {isUnlocked ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onLaunchBoss) onLaunchBoss();
              }}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-rose-500 text-white font-display text-xs font-bold uppercase tracking-wider shadow-glow-danger hover:bg-rose-400 transition-colors cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>ENGAGE BOSS</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-cyber-navy/90 border border-cyber-danger/30 text-xs font-mono text-slate-300 self-stretch md:self-auto justify-center">
              <Lock className="w-3.5 h-3.5 text-cyber-danger" />
              <span className="text-slate-400">STATUS:</span>
              <span className="text-cyber-danger font-bold tracking-wider uppercase">LOCKED</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
