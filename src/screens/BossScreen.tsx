import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Skull, AlertTriangle, Shield, Flame } from 'lucide-react';
import { PlayerStats } from '../types';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface BossScreenProps {
  stats: PlayerStats;
  onBackToDashboard: () => void;
}

export const BossScreen: React.FC<BossScreenProps> = ({
  stats,
  onBackToDashboard,
}) => {
  return (
    <div className="relative min-h-screen flex flex-col z-10 select-none pb-16">
      {/* Top Header */}
      <header className="w-full bg-cyber-black/80 border-b border-cyber-danger/30 backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={onBackToDashboard}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-cyber-navy border border-cyber-danger/40 hover:border-cyber-danger text-rose-400 hover:bg-rose-950/30 font-mono text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>COMMAND CENTER</span>
            </button>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-cyber-danger/50 flex items-center justify-center text-cyber-danger">
                <Skull className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-rose-400 tracking-wider uppercase">
                  COMPLEXITY BOSS
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  FINAL MISSION // RAPID-FIRE GAUNTLET
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-mono text-xs">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-rose-950/40 border border-cyber-danger/40 text-rose-300">
              <AlertTriangle className="w-3.5 h-3.5 text-cyber-danger animate-pulse" />
              <span>PRIORITY ALPHA</span>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-amber-300 font-bold">
              {stats.currentXp} XP
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex flex-col gap-8">
        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 font-mono text-xs mb-3 shadow-glow-danger">
            <Flame className="w-3.5 h-3.5 text-cyber-danger animate-pulse" />
            <span>FINAL CLEARANCE ASSESSMENT</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-rose-100 to-rose-400 mb-2">
            THE COMPLEXITY BOSS
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            "Survive the rapid-fire complexity challenge. Identify runtime classes under countdown pressure."
          </p>
        </motion.div>

        {/* Boss Battle Arena Card */}
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-2xl mx-auto w-full">
          <div className="p-8 rounded-2xl bg-gradient-to-b from-cyber-card via-rose-950/20 to-cyber-card border border-cyber-danger/40 backdrop-blur-xl shadow-glow-danger text-center space-y-6">
            <div className="w-24 h-24 mx-auto rounded-2xl bg-cyber-navy border-2 border-cyber-danger/50 flex items-center justify-center text-cyber-danger shadow-[0_0_30px_rgba(244,63,94,0.4)]">
              <Skull className="w-12 h-12 animate-pulse" />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                OVERLORD // ASYMPTOTIC ANOMALY
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Rapidly evaluate 10 randomized algorithm scenarios in 60 seconds with only 3 shields remaining.
              </p>
            </div>

            {/* Battle Stats Metrics */}
            <div className="grid grid-cols-3 gap-3 font-mono text-xs text-left">
              <div className="p-3 rounded-lg bg-cyber-black/70 border border-white/10">
                <span className="text-slate-400 block text-[10px]">TIME LIMIT:</span>
                <span className="text-rose-400 font-bold">60 SECONDS</span>
              </div>
              <div className="p-3 rounded-lg bg-cyber-black/70 border border-white/10">
                <span className="text-slate-400 block text-[10px]">SHIELDS:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> 3 LIVES
                </span>
              </div>
              <div className="p-3 rounded-lg bg-cyber-black/70 border border-white/10">
                <span className="text-slate-400 block text-[10px]">REWARD:</span>
                <span className="text-amber-300 font-bold">+500 XP</span>
              </div>
            </div>

            <button
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 text-white font-display font-black text-sm uppercase tracking-wider shadow-glow-danger hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center gap-2"
            >
              <Skull className="w-4 h-4" />
              <span>ENGAGE COMPLEXITY BOSS</span>
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
