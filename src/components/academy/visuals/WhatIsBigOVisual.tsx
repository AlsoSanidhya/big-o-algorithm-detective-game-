import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Sliders } from 'lucide-react';

export const WhatIsBigOVisual: React.FC = () => {
  const [n, setN] = useState<number>(5);
  const sizes = [1, 5, 10, 20];

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-cyber-cyan" />
          <span className="font-mono text-xs text-cyber-cyan font-bold uppercase tracking-wider">
            ASYMPTOTIC GROWTH CONTROLLER
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          GROWTH FACTOR: <span className="text-cyber-cyan font-bold">{n}×</span>
        </span>
      </div>

      {/* Input Size Control Buttons */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="font-mono text-xs text-slate-400 mr-1 flex items-center gap-1">
          <Sliders className="w-3.5 h-3.5" /> Select n:
        </span>
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => setN(size)}
            className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              n === size
                ? 'bg-gradient-to-r from-cyber-cyan to-sky-400 text-cyber-black shadow-glow-cyan-sm scale-105'
                : 'bg-cyber-card border border-white/10 text-slate-300 hover:border-cyber-cyan/40 hover:text-white'
            }`}
          >
            n = {size}
          </button>
        ))}
      </div>

      {/* Workload Growth Visualization Bar */}
      <div className="space-y-3 rounded-lg bg-cyber-black/70 border border-white/5 p-4">
        <div>
          <div className="flex justify-between font-mono text-xs mb-1.5">
            <span className="text-slate-300">Total Computational Operations:</span>
            <span className="text-cyber-cyan font-bold">{n} ops</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-white/10 relative">
            <motion.div
              className="h-full bg-gradient-to-r from-cyber-cyan via-sky-400 to-cyber-violet-light rounded-full"
              initial={false}
              animate={{ width: `${(n / 20) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Growth takeaway info */}
        <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-400 border-t border-white/5">
          <span>Input scaled by: <strong className="text-slate-200">{n}×</strong></span>
          <span className="text-cyber-violet-light font-semibold">Work scaled proportionally: {n}× (Linear O(n))</span>
        </div>
      </div>
    </div>
  );
};
