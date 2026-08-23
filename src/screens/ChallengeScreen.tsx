import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Crosshair, ShieldCheck, Terminal } from 'lucide-react';
import { PlayerStats } from '../types';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface ChallengeScreenProps {
  stats: PlayerStats;
  onBackToDashboard: () => void;
}

export const ChallengeScreen: React.FC<ChallengeScreenProps> = ({
  stats,
  onBackToDashboard,
}) => {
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
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Crosshair className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-wider uppercase">
                  ALGORITHM DETECTIVE
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  CHALLENGE MODE // FIELD INVESTIGATION EXERCISES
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
            ALGORITHM DETECTIVE
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            "Put your knowledge to the test across intense time-pressured investigations."
          </p>
        </motion.div>

        {/* Challenges Grid */}
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              id: 'c1',
              title: 'The Speed Trap',
              desc: 'Spot hidden nested iterations disguised inside helper functions before the clock expires.',
              reward: '+100 XP',
              status: 'READY'
            },
            {
              id: 'c2',
              title: 'Memory Leak Mystery',
              desc: 'Identify spatial complexity bottlenecks and runaway recursive callstacks.',
              reward: '+120 XP',
              status: 'READY'
            },
            {
              id: 'c3',
              title: 'Infinite Branching',
              desc: 'Prune exponential brute force routines into linearithmic divide-and-conquer logic.',
              reward: '+150 XP',
              status: 'READY'
            }
          ].map((challenge) => (
            <div
              key={challenge.id}
              className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/5 font-mono text-xs">
                  <span className="text-amber-400 font-bold">{challenge.reward}</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> {challenge.status}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {challenge.title}
                </h3>
                <p className="font-sans text-xs text-slate-300 leading-relaxed mb-6">
                  {challenge.desc}
                </p>
              </div>

              <button
                className="w-full py-2.5 rounded-xl bg-cyber-navy border border-amber-400/40 text-amber-300 font-display text-xs font-bold uppercase tracking-wider hover:bg-amber-400 hover:text-cyber-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>COMMENCE CHALLENGE</span>
              </button>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  );
};
