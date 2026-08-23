import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Play, Sliders, Activity } from 'lucide-react';
import { PlayerStats } from '../types';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface GrowthArenaScreenProps {
  stats: PlayerStats;
  onBackToDashboard: () => void;
}

export const GrowthArenaScreen: React.FC<GrowthArenaScreenProps> = ({
  stats,
  onBackToDashboard,
}) => {
  const [n, setN] = useState<number>(10);
  const [isRacing, setIsRacing] = useState<boolean>(false);

  const calculateOps = (notation: string, val: number) => {
    switch (notation) {
      case 'O(1)':
        return 1;
      case 'O(log n)':
        return Math.round(Math.log2(val || 1));
      case 'O(n)':
        return val;
      case 'O(n log n)':
        return Math.round(val * Math.log2(val || 1));
      case 'O(n²)':
        return val * val;
      case 'O(2ⁿ)':
        return Math.pow(2, Math.min(20, val));
      default:
        return val;
    }
  };

  const curves = [
    { notation: 'O(1)', name: 'Constant', color: 'bg-emerald-400', textColor: 'text-emerald-400', border: 'border-emerald-500/40' },
    { notation: 'O(log n)', name: 'Logarithmic', color: 'bg-cyan-400', textColor: 'text-cyan-300', border: 'border-cyan-500/40' },
    { notation: 'O(n)', name: 'Linear', color: 'bg-sky-400', textColor: 'text-sky-300', border: 'border-sky-500/40' },
    { notation: 'O(n log n)', name: 'Linearithmic', color: 'bg-violet-400', textColor: 'text-violet-300', border: 'border-violet-500/40' },
    { notation: 'O(n²)', name: 'Quadratic', color: 'bg-amber-400', textColor: 'text-amber-300', border: 'border-amber-500/40' },
    { notation: 'O(2ⁿ)', name: 'Exponential', color: 'bg-rose-500', textColor: 'text-rose-400', border: 'border-rose-500/40' },
  ];

  const handleStartRace = () => {
    setIsRacing(true);
    setTimeout(() => setIsRacing(false), 800);
  };

  return (
    <div className="relative min-h-screen flex flex-col z-10 select-none pb-16">
      {/* Top Header */}
      <header className="w-full bg-cyber-black/80 border-b border-cyber-border backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={onBackToDashboard}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-cyber-navy border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 font-mono text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-glow-cyan-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>COMMAND CENTER</span>
            </button>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-sky-400/30 flex items-center justify-center text-sky-400">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-wider uppercase">
                  GROWTH ARENA
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  VISUAL LAB // ASYMPTOTIC RUNTIME SIMULATOR
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-mono text-xs">
            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-amber-300 font-bold">
              {stats.currentXp} XP
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex flex-col gap-8">
        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-2">
            GROWTH ARENA
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            "Watch complexity curves compete as input grows."
          </p>
        </motion.div>

        {/* Interactive Growth Simulator */}
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
          <div className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-white/5 font-mono text-xs">
              <div className="flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-sky-400" />
                <span className="text-white font-bold">INPUT SIZE CONTROLLER:</span>
              </div>

              <div className="flex items-center gap-2">
                {[5, 10, 20, 50, 100].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setN(sz)}
                    className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                      n === sz
                        ? 'bg-sky-400 text-cyber-black shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                        : 'bg-cyber-navy border border-white/10 text-slate-300 hover:border-sky-400/40'
                    }`}
                  >
                    n = {sz}
                  </button>
                ))}
              </div>

              <button
                onClick={handleStartRace}
                disabled={isRacing}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyber-cyan text-cyber-black font-display font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-glow-cyan hover:opacity-90"
              >
                <Play className="w-3.5 h-3.5 fill-cyber-black" />
                <span>RACE CURVES</span>
              </button>
            </div>

            {/* Complexity Curve Race Bars */}
            <div className="space-y-4">
              {curves.map((curve) => {
                const ops = calculateOps(curve.notation, n);
                // Normalized scale for display
                const maxDisplay = n > 20 ? 2500 : 400;
                const percentage = Math.min(100, (ops / maxDisplay) * 100);

                return (
                  <div key={curve.notation} className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <div className="flex items-center space-x-2">
                        <span className={`font-bold ${curve.textColor}`}>{curve.notation}</span>
                        <span className="text-slate-400">({curve.name})</span>
                      </div>
                      <span className="text-white font-bold">{ops.toLocaleString()} ops</span>
                    </div>

                    <div className="w-full h-3.5 rounded-full bg-slate-900 overflow-hidden border border-white/10 relative">
                      <motion.div
                        className={`h-full ${curve.color} rounded-full`}
                        initial={false}
                        animate={{ width: `${Math.max(2, percentage)}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-sky-400" />
                <span>Asymptotic Scaling Hierarchy</span>
              </span>
              <span>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ)</span>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
