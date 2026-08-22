import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Settings, Flame, Trophy, Activity } from 'lucide-react';
import { PlayerStats } from '../types';

interface TopHUDProps {
  stats: PlayerStats;
  onOpenSettings: () => void;
}

export const TopHUD: React.FC<TopHUDProps> = ({ stats, onOpenSettings }) => {
  const xpPercentage = Math.min(100, Math.round((stats.currentXp / stats.nextLevelXp) * 100));

  return (
    <header className="w-full bg-cyber-black/80 border-b border-cyber-border/80 backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6">
        
        {/* LEFT: System Indicator & Logo */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-md bg-cyber-navy border border-cyber-cyan/30 text-cyber-cyan shadow-glow-cyan-sm">
              <Shield className="w-4 h-4 text-cyber-cyan" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 font-mono text-[10px] tracking-wider text-emerald-400 uppercase font-semibold">
                <Activity className="w-3 h-3 animate-pulse" />
                <span>SYSTEM // ONLINE</span>
              </div>
              <div className="font-display font-bold text-xs md:text-sm tracking-wider text-slate-100 uppercase">
                BIG-O <span className="text-cyber-cyan font-black">//</span> ALGORITHM DETECTIVE
              </div>
            </div>
          </div>

          {/* Mobile Settings Trigger */}
          <button
            onClick={onOpenSettings}
            className="md:hidden p-2 rounded-lg bg-cyber-navy/70 border border-cyber-border text-slate-400 hover:text-cyber-cyan transition-colors"
            title="Settings"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* CENTER: Player Identity & XP Bar */}
        <div className="w-full md:w-auto flex-1 max-w-md flex flex-col items-center justify-center px-3 py-1.5 rounded-lg bg-cyber-navy/40 border border-white/5">
          <div className="w-full flex items-center justify-between font-mono text-xs mb-1">
            <div className="flex items-center space-x-2">
              <span className="text-cyber-cyan font-bold tracking-wider">{stats.rank}</span>
              <span className="text-slate-500">•</span>
              <span className="text-cyber-violet-light font-semibold">LEVEL 0{stats.level}</span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              XP: <span className="text-slate-200 font-semibold">{stats.currentXp}</span> / {stats.nextLevelXp}
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-white/10 relative">
            <motion.div 
              className="h-full bg-gradient-to-r from-cyber-cyan via-sky-400 to-cyber-violet-light rounded-full relative"
              initial={{ width: 0 }}
              animate={{ width: `${xpPercentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/80 blur-[1px]" />
            </motion.div>
          </div>
        </div>

        {/* RIGHT: Stats Indicators & Settings */}
        <div className="hidden md:flex items-center space-x-3 font-mono text-xs">
          {/* Streak Indicator */}
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-cyber-navy/70 border border-cyber-border text-amber-400">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
            <span className="text-[11px] font-bold tracking-wider">STREAK {stats.streak}</span>
          </div>

          {/* Badges Indicator */}
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-cyber-navy/70 border border-cyber-border text-cyber-violet-light">
            <Trophy className="w-3.5 h-3.5 text-cyber-violet-light" />
            <span className="text-[11px] font-bold tracking-wider">BADGES {stats.badges}</span>
          </div>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-md bg-cyber-navy/70 border border-cyber-border text-slate-400 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all duration-200"
            title="System Settings"
            aria-label="System Settings"
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="text-[11px] font-bold tracking-wider">SETTINGS</span>
          </button>
        </div>

      </div>
    </header>
  );
};
