import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid } from 'lucide-react';

export const QuadraticVisual: React.FC = () => {
  const [n, setN] = useState<number>(5);
  const totalOps = n * n;

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Grid className="w-4 h-4 text-amber-400" />
          <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider">
            O(n²) QUADRATIC EXPANDING GRID
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[10px] font-bold">
          n × n = n² ({n} × {n} = {totalOps})
        </span>
      </div>

      {/* Code snippet */}
      <div className="mb-4 p-2.5 rounded-lg bg-cyber-black border border-white/10 font-mono text-xs text-slate-300">
        <span className="text-cyber-violet-light">for</span> (int i = 0; i &lt; <span className="text-amber-400 font-bold">n</span>; i++) &#123;<br/>
        &nbsp;&nbsp;<span className="text-cyber-violet-light">for</span> (int j = 0; j &lt; <span className="text-amber-400 font-bold">n</span>; j++) &#123;<br/>
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-slate-300">process();</span><br/>
        &nbsp;&nbsp;&#125;<br/>
        &#125;
      </div>

      {/* Selector */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-mono text-xs text-slate-400 mr-1">Select Dimension:</span>
        {[3, 5, 10].map((size) => (
          <button
            key={size}
            onClick={() => setN(size)}
            className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              n === size
                ? 'bg-amber-400 text-cyber-black shadow-[0_0_12px_rgba(251,191,36,0.5)]'
                : 'bg-cyber-card border border-white/10 text-slate-300 hover:border-amber-400/40 hover:text-white'
            }`}
          >
            n = {size} ({size} × {size} = {size * size})
          </button>
        ))}
      </div>

      {/* Matrix Grid Visualization */}
      <div className="p-4 rounded-lg bg-cyber-black/80 border border-white/5 flex flex-col items-center">
        <div 
          className="grid gap-1.5 max-h-[160px] overflow-y-auto p-1"
          style={{
            gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
            width: `${Math.min(280, n * 28)}px`
          }}
        >
          {Array.from({ length: totalOps }).map((_, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: (index % n) * 0.02 }}
              className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-amber-500/20 border border-amber-400/40 hover:bg-amber-400 hover:text-cyber-black flex items-center justify-center font-mono text-[8px] text-amber-300"
            >
              {index + 1}
            </motion.div>
          ))}
        </div>

        <div className="w-full mt-4 pt-3 flex items-center justify-between text-xs font-mono text-slate-400 border-t border-white/5">
          <span>n × n = n² Growth</span>
          <span className="text-amber-400 font-bold">{totalOps} total cell operations</span>
        </div>
      </div>
    </div>
  );
};
