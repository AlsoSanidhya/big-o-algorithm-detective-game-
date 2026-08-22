import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  FileCode2, 
  TrendingUp, 
  Crosshair, 
  Skull, 
  Lock, 
  Unlock, 
  ChevronRight 
} from 'lucide-react';
import { MissionModule } from '../types';
import { cardHoverVariants } from '../animations/transitions';

interface MissionCardProps {
  module: MissionModule;
  onSelect: (module: MissionModule) => void;
}

export const MissionCard: React.FC<MissionCardProps> = ({ module, onSelect }) => {
  const isLocked = module.status === 'locked';

  const getIcon = () => {
    switch (module.iconName) {
      case 'academy':
        return <GraduationCap className="w-5 h-5 text-cyber-cyan" />;
      case 'cases':
        return <FileCode2 className="w-5 h-5 text-cyber-violet-light" />;
      case 'arena':
        return <TrendingUp className="w-5 h-5 text-sky-400" />;
      case 'detective':
        return <Crosshair className="w-5 h-5 text-amber-400" />;
      case 'boss':
        return <Skull className="w-5 h-5 text-cyber-danger" />;
    }
  };

  const getCategoryColor = () => {
    switch (module.category) {
      case 'LEARN':
        return 'text-cyber-cyan bg-cyber-cyan/10 border-cyber-cyan/30';
      case 'TRAINING':
        return 'text-cyber-violet-light bg-cyber-violet/10 border-cyber-borderViolet';
      case 'VISUAL LAB':
        return 'text-sky-300 bg-sky-500/10 border-sky-500/30';
      case 'CHALLENGE MODE':
        return 'text-amber-300 bg-amber-500/10 border-amber-500/30';
      case 'FINAL MISSION':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      default:
        return 'text-slate-400 bg-slate-800/40 border-slate-700';
    }
  };

  return (
    <motion.div
      variants={cardHoverVariants}
      initial="rest"
      whileHover={isLocked ? "rest" : "hover"}
      whileTap={isLocked ? "rest" : "tap"}
      onClick={() => onSelect(module)}
      className={`group relative flex flex-col justify-between p-5 rounded-xl border transition-all duration-200 backdrop-blur-md ${
        isLocked
          ? 'bg-cyber-card/40 border-white/5 opacity-65 cursor-not-allowed'
          : 'bg-cyber-card/80 border-cyber-border/70 hover:border-cyber-cyan/50 hover:bg-cyber-cardHover/90 cursor-pointer shadow-lg'
      }`}
    >
      {/* Corner Tech Bracket Accent */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white/15 group-hover:border-cyber-cyan/60 transition-colors" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-white/15 group-hover:border-cyber-cyan/60 transition-colors" />

      {/* Card Header: Icon & Category */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2.5">
            <div className={`p-2 rounded-lg bg-cyber-navy border ${isLocked ? 'border-white/10' : 'border-white/20 group-hover:border-cyber-cyan/40'}`}>
              {getIcon()}
            </div>
            <span className={`px-2 py-0.5 rounded font-mono text-[10px] tracking-wider uppercase font-semibold border ${getCategoryColor()}`}>
              {module.category}
            </span>
          </div>

          {/* Status Badge */}
          <div className="flex items-center space-x-1">
            {isLocked ? (
              <span className="flex items-center space-x-1 px-2 py-0.5 rounded bg-slate-900/80 border border-white/10 text-[10px] font-mono text-slate-400">
                <Lock className="w-3 h-3 text-slate-400" />
                <span>LOCKED</span>
              </span>
            ) : (
              <span className="flex items-center space-x-1 px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 font-semibold">
                <Unlock className="w-3 h-3 text-emerald-400" />
                <span>UNLOCKED</span>
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className={`font-display text-base font-bold tracking-wide mb-1.5 transition-colors ${
          isLocked ? 'text-slate-300' : 'text-white group-hover:text-cyber-cyan'
        }`}>
          {module.title}
        </h3>

        {/* Description */}
        <p className="font-sans text-xs text-slate-400 leading-relaxed mb-4">
          {module.description}
        </p>
      </div>

      {/* Card Footer: Progress or Action Indicator */}
      <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
        {module.progress ? (
          <div className="w-full flex items-center justify-between text-[11px] text-slate-400">
            <span>PROGRESS</span>
            <span className="text-cyber-violet-light font-bold">
              {module.progress.current} / {module.progress.total}
            </span>
          </div>
        ) : isLocked ? (
          <span className="text-[10px] text-slate-400 italic">Clear prerequisites to unlock</span>
        ) : (
          <div className="w-full flex items-center justify-between text-[11px] text-cyber-cyan font-semibold group-hover:translate-x-0.5 transition-transform">
            <span>LAUNCH MODULE</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </motion.div>
  );
};
