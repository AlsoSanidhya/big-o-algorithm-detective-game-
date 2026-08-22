import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors, RotateCcw } from 'lucide-react';

export const LogarithmicVisual: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const totalElements = 64;

  const currentElements = Math.max(1, Math.floor(totalElements / Math.pow(2, step)));
  const percentage = (100 / Math.pow(2, step)).toFixed(1);

  const handleNextStep = () => {
    if (currentElements > 1) {
      setStep((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setStep(0);
  };

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Scissors className="w-4 h-4 text-cyan-400" />
          <span className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider">
            O(log n) REPEATED HALVING SIMULATOR
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-[10px] font-bold">
          STEP {step} (log₂ 64 = 6 MAX)
        </span>
      </div>

      {/* Metric Breakdown */}
      <div className="grid grid-cols-3 gap-2 mb-4 text-center font-mono text-xs">
        <div className="p-2 rounded bg-cyber-black/70 border border-white/5">
          <span className="text-slate-400 text-[10px] block">REMAINING ITEMS</span>
          <span className="text-white font-bold text-sm">{currentElements} / {totalElements}</span>
        </div>
        <div className="p-2 rounded bg-cyber-black/70 border border-white/5">
          <span className="text-slate-400 text-[10px] block">SEARCH SPACE</span>
          <span className="text-cyan-400 font-bold text-sm">{percentage}%</span>
        </div>
        <div className="p-2 rounded bg-cyber-black/70 border border-white/5">
          <span className="text-slate-400 text-[10px] block">STEPS TAKEN</span>
          <span className="text-cyber-violet-light font-bold text-sm">{step}</span>
        </div>
      </div>

      {/* Visual Search Space Bars */}
      <div className="p-4 rounded-lg bg-cyber-black/80 border border-white/5 flex flex-col space-y-3">
        <div className="w-full h-8 rounded-lg bg-slate-900 overflow-hidden border border-white/10 relative flex">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 to-cyber-cyan relative flex items-center justify-center font-mono text-[11px] text-cyber-black font-bold"
            initial={false}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {currentElements > 4 ? `${currentElements} items` : ''}
          </motion.div>
          <div className="flex-1 bg-rose-950/20 flex items-center justify-center font-mono text-[10px] text-slate-400">
            {step > 0 ? 'ELIMINATED' : ''}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={handleNextStep}
            disabled={currentElements <= 1}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              currentElements > 1
                ? 'bg-cyan-400 text-cyber-black hover:bg-cyan-300 shadow-glow-cyan-sm'
                : 'bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>{currentElements > 1 ? 'HALVE PROBLEM SPACE' : 'TARGET FOUND (1 ITEM)'}</span>
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-lg bg-cyber-card border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 text-xs font-mono flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET (64 ITEMS)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
