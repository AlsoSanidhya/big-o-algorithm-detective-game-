import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Layers } from 'lucide-react';

export const LinearVisual: React.FC = () => {
  const [n, setN] = useState<number>(10);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const startScan = (size: number) => {
    setN(size);
    setCurrentIdx(0);
    setIsRunning(true);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning) {
      timer = setInterval(() => {
        setCurrentIdx((prev) => {
          if (prev + 1 >= n) {
            setIsRunning(false);
            return n;
          }
          return prev + 1;
        });
      }, 90);
    }
    return () => clearInterval(timer);
  }, [isRunning, n]);

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Layers className="w-4 h-4 text-sky-400" />
          <span className="font-mono text-xs text-sky-400 font-bold uppercase tracking-wider">
            O(n) LINEAR WORK SIMULATION
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono text-[10px] font-bold">
          n = {n} → {n} OPERATIONS
        </span>
      </div>

      {/* Code Snippet */}
      <div className="mb-4 p-2.5 rounded-lg bg-cyber-black border border-white/10 font-mono text-xs text-slate-300">
        <span className="text-cyber-violet-light font-bold">for</span> (int i = 0; i &lt; <span className="text-sky-300 font-bold">n</span>; i++) &#123;<br/>
        &nbsp;&nbsp;<span className="text-cyber-cyan">process();</span><br/>
        &#125;
      </div>

      {/* Input Selector */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-mono text-xs text-slate-400 mr-1">Select n:</span>
        {[5, 10, 20].map((size) => (
          <button
            key={size}
            onClick={() => startScan(size)}
            className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              n === size
                ? 'bg-sky-400 text-cyber-black shadow-[0_0_12px_rgba(56,189,248,0.5)]'
                : 'bg-cyber-card border border-white/10 text-slate-300 hover:border-sky-400/40 hover:text-white'
            }`}
          >
            n = {size} ({size} ops)
          </button>
        ))}
      </div>

      {/* Linear Dot Scanner Grid */}
      <div className="p-4 rounded-lg bg-cyber-black/70 border border-white/5 flex flex-col space-y-3">
        <div className="flex flex-wrap gap-2 min-h-[50px] items-center">
          {Array.from({ length: n }).map((_, index) => {
            const isProcessed = index < currentIdx;
            const isCurrent = index === currentIdx && isRunning;
            return (
              <motion.div
                key={index}
                initial={{ scale: 0.8 }}
                animate={{ scale: isCurrent ? 1.25 : 1 }}
                className={`w-6 h-6 rounded-full font-mono text-[10px] font-bold flex items-center justify-center transition-all ${
                  isCurrent
                    ? 'bg-white text-cyber-black ring-2 ring-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]'
                    : isProcessed
                    ? 'bg-sky-400 text-cyber-black'
                    : 'bg-slate-800 border border-white/10 text-slate-500'
                }`}
              >
                ●
              </motion.div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-white/5">
          <span>Processed: <strong className="text-white">{currentIdx} / {n}</strong> dots</span>
          <button
            onClick={() => startScan(n)}
            disabled={isRunning}
            className="flex items-center space-x-1 px-2.5 py-1 rounded bg-cyber-card border border-sky-400/30 text-sky-300 hover:bg-sky-500/10 text-[11px] cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${isRunning ? 'animate-spin' : ''}`} />
            <span>RESTART SCAN</span>
          </button>
        </div>
      </div>
    </div>
  );
};
