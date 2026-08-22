import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, CheckCircle2 } from 'lucide-react';

export const ConstantTimeVisual: React.FC = () => {
  const [arraySize, setArraySize] = useState<number>(10);
  const [accessed, setAccessed] = useState<boolean>(true);

  const handleAccess = (size: number) => {
    setArraySize(size);
    setAccessed(false);
    setTimeout(() => {
      setAccessed(true);
    }, 150);
  };

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-wider">
            O(1) CONSTANT TIME BENCHMARK
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] font-bold">
          CONSTANT 1 STEP
        </span>
      </div>

      {/* Code Snippet Box */}
      <div className="mb-4 p-2.5 rounded-lg bg-cyber-black border border-white/10 font-mono text-xs text-slate-300">
        <span className="text-cyber-violet-light font-bold">const</span> value = array[<span className="text-cyber-cyan font-bold">0</span>]; <span className="text-slate-400">// Direct memory address lookup</span>
      </div>

      {/* Array Size Selector */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-mono text-xs text-slate-400 mr-1">Select Array Size:</span>
        {[10, 100, 1000, 1000000].map((size) => (
          <button
            key={size}
            onClick={() => handleAccess(size)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              arraySize === size
                ? 'bg-emerald-500 text-cyber-black shadow-glow-cyan-sm'
                : 'bg-cyber-card border border-white/10 text-slate-300 hover:border-emerald-400/40 hover:text-white'
            }`}
          >
            n = {size >= 1000000 ? '1,000,000' : size >= 1000 ? '1,000' : size}
          </button>
        ))}
      </div>

      {/* Visual Memory Strip Representation */}
      <div className="p-4 rounded-lg bg-cyber-black/70 border border-white/5 flex flex-col justify-between space-y-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          {/* Index 0 Target */}
          <motion.div
            initial={false}
            animate={{ scale: accessed ? [1, 1.15, 1] : 1 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300 font-mono font-bold flex flex-col items-center justify-center text-xs shadow-[0_0_12px_rgba(16,185,129,0.4)]"
          >
            <span>[0]</span>
            <span className="text-[10px] text-white">42</span>
          </motion.div>

          {/* Subsequent Dummy Indices */}
          {[1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-800/40 border border-white/5 text-slate-400 font-mono text-xs flex flex-col items-center justify-center"
            >
              <span>[{idx}]</span>
            </div>
          ))}
          <span className="text-slate-400 font-mono px-2">... up to [{arraySize - 1}]</span>
        </div>

        {/* Status Verification */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-300 pt-2 border-t border-white/5">
          <div className="flex items-center space-x-2 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Lookup Step: Exactly 1 Op</span>
          </div>
          <span className="text-slate-400">Time Taken: &lt; 0.001 ms (Invariant)</span>
        </div>
      </div>
    </div>
  );
};
