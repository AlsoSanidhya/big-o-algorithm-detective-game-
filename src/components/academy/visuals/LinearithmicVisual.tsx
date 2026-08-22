import React, { useState } from 'react';
import { GitMerge } from 'lucide-react';

export const LinearithmicVisual: React.FC = () => {
  const [activeLevel, setActiveLevel] = useState<number>(1);

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <GitMerge className="w-4 h-4 text-violet-400" />
          <span className="font-mono text-xs text-violet-400 font-bold uppercase tracking-wider">
            O(n log n) MULTI-LEVEL DIVIDE & CONQUER
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-violet-500/10 border border-violet-500/30 text-violet-300 font-mono text-[10px] font-bold">
          n = 8 ITEMS × 3 LEVELS = 24 OPS
        </span>
      </div>

      {/* Level Controller */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="font-mono text-xs text-slate-400">Examine Layer:</span>
        <div className="flex space-x-2">
          {[1, 2, 3].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setActiveLevel(lvl)}
              className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                activeLevel === lvl
                  ? 'bg-violet-500 text-white shadow-glow-violet'
                  : 'bg-cyber-card border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              Level {lvl} ({lvl === 1 ? 'Halve' : lvl === 2 ? 'Sub-Halve' : 'Process'})
            </button>
          ))}
        </div>
      </div>

      {/* Layered Visual Hierarchy */}
      <div className="p-4 rounded-lg bg-cyber-black/80 border border-white/5 space-y-2.5">
        {/* Level 1 */}
        <div className={`p-2.5 rounded-lg border transition-all ${
          activeLevel === 1 ? 'bg-violet-950/40 border-violet-400 shadow-glow-violet' : 'bg-slate-900/50 border-white/5 opacity-60'
        }`}>
          <div className="flex justify-between font-mono text-[10px] text-violet-300 mb-1">
            <span>LEVEL 1 (log n factor)</span>
            <span>8 items partitioned into 2 groups of 4</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs text-white">
            <div className="p-1 rounded bg-violet-800/40 border border-violet-500/30">[4 Items] (4 ops)</div>
            <div className="p-1 rounded bg-violet-800/40 border border-violet-500/30">[4 Items] (4 ops)</div>
          </div>
        </div>

        {/* Level 2 */}
        <div className={`p-2.5 rounded-lg border transition-all ${
          activeLevel === 2 ? 'bg-violet-950/40 border-violet-400 shadow-glow-violet' : 'bg-slate-900/50 border-white/5 opacity-60'
        }`}>
          <div className="flex justify-between font-mono text-[10px] text-violet-300 mb-1">
            <span>LEVEL 2 (log n factor)</span>
            <span>4 groups of 2 items</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[11px] text-white">
            <div className="p-1 rounded bg-violet-800/30 border border-violet-500/20">[2]</div>
            <div className="p-1 rounded bg-violet-800/30 border border-violet-500/20">[2]</div>
            <div className="p-1 rounded bg-violet-800/30 border border-violet-500/20">[2]</div>
            <div className="p-1 rounded bg-violet-800/30 border border-violet-500/20">[2]</div>
          </div>
        </div>

        {/* Level 3 */}
        <div className={`p-2.5 rounded-lg border transition-all ${
          activeLevel === 3 ? 'bg-violet-950/40 border-violet-400 shadow-glow-violet' : 'bg-slate-900/50 border-white/5 opacity-60'
        }`}>
          <div className="flex justify-between font-mono text-[10px] text-violet-300 mb-1">
            <span>LEVEL 3 (log n factor)</span>
            <span>8 individual elements merged in order</span>
          </div>
          <div className="grid grid-cols-8 gap-1 text-center font-mono text-[10px] text-white">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="p-1 rounded bg-violet-600/40 border border-violet-400/40">{i+1}</div>
            ))}
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-400 border-t border-white/5">
          <span>Height = log₂ n (3 levels)</span>
          <span className="text-violet-300 font-bold">Total Work = n × log n = 24 steps</span>
        </div>
      </div>
    </div>
  );
};
