import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookCheck, Flame, Compass, CheckCircle2 } from 'lucide-react';
import { PlayerStats } from '../types';
import { fadeIn } from '../animations/transitions';

interface ProgressPanelProps {
  stats: PlayerStats;
}

export const ProgressPanel: React.FC<ProgressPanelProps> = ({ stats }) => {
  return (
    <motion.div
      variants={fadeIn}
      className="w-full rounded-xl bg-cyber-card/70 border border-cyber-border p-5 backdrop-blur-md relative overflow-hidden"
    >
      {/* Subtle top laser scanning accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/40 to-transparent" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Award className="w-4 h-4 text-cyber-cyan" />
          <h3 className="font-mono text-xs tracking-wider text-slate-200 uppercase font-bold">
            DETECTIVE PROGRESS
          </h3>
        </div>
        <div className="flex items-center space-x-1.5 font-mono text-xs text-cyber-cyan">
          <span>MASTERY:</span>
          <span className="font-bold">{stats.overallMastery}%</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Concepts Mastered */}
        <div className="p-3 rounded-lg bg-cyber-navy/60 border border-white/5">
          <div className="flex items-center space-x-1.5 text-slate-400 font-mono text-[11px] mb-1">
            <BookCheck className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>Concepts</span>
          </div>
          <div className="font-display text-lg font-bold text-white">
            {stats.conceptsMastered} <span className="text-xs font-mono text-slate-400">/ {stats.totalConcepts}</span>
          </div>
        </div>

        {/* Cases Solved */}
        <div className="p-3 rounded-lg bg-cyber-navy/60 border border-white/5">
          <div className="flex items-center space-x-1.5 text-slate-400 font-mono text-[11px] mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyber-violet-light" />
            <span>Cases Solved</span>
          </div>
          <div className="font-display text-lg font-bold text-white">
            {stats.casesSolved} <span className="text-xs font-mono text-slate-400">/ {stats.totalCases}</span>
          </div>
        </div>

        {/* Best Streak */}
        <div className="p-3 rounded-lg bg-cyber-navy/60 border border-white/5">
          <div className="flex items-center space-x-1.5 text-slate-400 font-mono text-[11px] mb-1">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Best Streak</span>
          </div>
          <div className="font-display text-lg font-bold text-amber-400">
            {stats.bestStreak}
          </div>
        </div>

        {/* Overall Mastery */}
        <div className="p-3 rounded-lg bg-cyber-navy/60 border border-white/5">
          <div className="flex items-center space-x-1.5 text-slate-400 font-mono text-[11px] mb-1">
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span>Mastery</span>
          </div>
          <div className="font-display text-lg font-bold text-emerald-400">
            {stats.overallMastery}%
          </div>
        </div>
      </div>

      {/* Animated Overall Progress Bar */}
      <div className="mt-4 pt-3 border-t border-white/5">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1.5">
          <span>TOTAL INVESTIGATION COMPLETION</span>
          <span className="text-cyber-cyan font-bold">{stats.overallMastery}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-white/5">
          <motion.div 
            className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-violet to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(stats.overallMastery, 2)}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};
