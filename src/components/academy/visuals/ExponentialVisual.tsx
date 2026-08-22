import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitFork, AlertOctagon } from 'lucide-react';

export const ExponentialVisual: React.FC = () => {
  const [n, setN] = useState<number>(3);
  const operations = Math.pow(2, n);

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <GitFork className="w-4 h-4 text-rose-400" />
          <span className="font-mono text-xs text-rose-400 font-bold uppercase tracking-wider">
            O(2ⁿ) EXPONENTIAL BRANCHING GROWTH
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-400 font-mono text-[10px] font-bold">
          2^{n} = {operations} POSSIBILITIES
        </span>
      </div>

      {/* Progression Ribbon (1 -> 2 -> 4 -> 8 -> 16 -> 32 -> 64) */}
      <div className="mb-4 p-2.5 rounded-lg bg-cyber-black border border-white/10 flex items-center justify-between overflow-x-auto text-xs font-mono">
        <span className="text-slate-400 text-[10px] mr-2">POWERS OF 2:</span>
        {[1, 2, 4, 8, 16, 32, 64].map((val, idx) => (
          <div
            key={val}
            className={`px-2 py-1 rounded font-bold transition-all ${
              operations === val
                ? 'bg-rose-500 text-white shadow-[0_0_10px_rgba(244,63,94,0.6)]'
                : 'text-slate-400'
            }`}
          >
            n={idx}: {val}
          </div>
        ))}
      </div>

      {/* Selector */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-mono text-xs text-slate-400 mr-1">Select n:</span>
        {[0, 1, 2, 3, 4, 5, 6].map((depth) => (
          <button
            key={depth}
            onClick={() => setN(depth)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              n === depth
                ? 'bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.6)]'
                : 'bg-cyber-card border border-white/10 text-slate-300 hover:border-rose-400/40 hover:text-white'
            }`}
          >
            n = {depth} ({Math.pow(2, depth)})
          </button>
        ))}
      </div>

      {/* Visual Branching Density */}
      <div className="p-4 rounded-lg bg-cyber-black/80 border border-white/5 space-y-3">
        <div className="space-y-1.5 max-h-36 overflow-y-auto">
          {Array.from({ length: Math.max(1, n) }).map((_, levelIndex) => {
            const nodesInLevel = Math.pow(2, levelIndex);
            return (
              <div key={levelIndex} className="flex items-center space-x-2 text-xs font-mono">
                <span className="text-slate-400 w-16 text-[10px]">Level {levelIndex + 1} ({nodesInLevel}):</span>
                <div className="flex-1 flex flex-wrap gap-1">
                  {Array.from({ length: Math.min(32, nodesInLevel) }).map((_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.8)]"
                    />
                  ))}
                  {nodesInLevel > 32 && <span className="text-rose-400 text-[10px]">+{nodesInLevel - 32} more</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Hazard Warning Bar */}
        <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-300 border-t border-white/5">
          <div className="flex items-center space-x-1.5 text-rose-400">
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Multiplies with every additional input</span>
          </div>
          <span className="text-slate-400">Total Possibilities: <strong className="text-white">{operations}</strong></span>
        </div>
      </div>
    </div>
  );
};
