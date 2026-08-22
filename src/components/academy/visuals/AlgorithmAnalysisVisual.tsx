import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, RefreshCw, Gauge, ArrowDown } from 'lucide-react';

export const AlgorithmAnalysisVisual: React.FC = () => {
  const [inputSize, setInputSize] = useState<number>(5);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [processedCount, setProcessedCount] = useState<number>(5);

  const handleSimulate = (size: number) => {
    setInputSize(size);
    setIsSimulating(true);
    setProcessedCount(0);

    let count = 0;
    const intervalTime = Math.max(15, 400 / size);
    const interval = setInterval(() => {
      count++;
      setProcessedCount(count);
      if (count >= size) {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, intervalTime);
  };

  return (
    <div className="w-full rounded-xl bg-cyber-navy/80 border border-cyber-border p-4 sm:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-cyber-cyan animate-pulse" />
          <span className="font-mono text-xs text-cyber-cyan font-bold uppercase tracking-wider">
            LIVE SIMULATION // WORKLOAD VS INPUT SIZE
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          OPERATIONS: <span className="text-white font-bold">{processedCount}</span> / {inputSize}
        </span>
      </div>

      {/* Conceptual Comparison Cards */}
      <div className="grid grid-cols-2 gap-3 mb-4 font-mono text-center text-xs">
        <div className="p-3 rounded-lg bg-cyber-black/80 border border-cyber-cyan/30">
          <span className="text-cyber-cyan font-bold block mb-1">SMALL INPUT</span>
          <ArrowDown className="w-3.5 h-3.5 mx-auto text-slate-400 my-0.5" />
          <span className="text-slate-300 text-[11px]">FEWER OPERATIONS</span>
        </div>

        <div className="p-3 rounded-lg bg-cyber-black/80 border border-cyber-violet/30">
          <span className="text-cyber-violet-light font-bold block mb-1">LARGE INPUT</span>
          <ArrowDown className="w-3.5 h-3.5 mx-auto text-slate-400 my-0.5" />
          <span className="text-slate-300 text-[11px]">MORE OPERATIONS</span>
        </div>
      </div>

      {/* Input Size Selectors */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-mono text-xs text-slate-400 mr-2">Select Dataset Size:</span>
        {[5, 15, 30, 60].map((size) => (
          <button
            key={size}
            onClick={() => handleSimulate(size)}
            disabled={isSimulating}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              inputSize === size
                ? 'bg-cyber-cyan text-cyber-black shadow-glow-cyan-sm'
                : 'bg-cyber-card border border-white/10 text-slate-300 hover:border-cyber-cyan/40 hover:text-white'
            }`}
          >
            n = {size} {size <= 5 ? '(Small)' : size >= 60 ? '(Large)' : ''}
          </button>
        ))}
      </div>

      {/* Visualization Canvas */}
      <div className="relative min-h-[120px] rounded-lg bg-cyber-black/70 border border-white/5 p-4 flex flex-col justify-between overflow-hidden">
        {/* Active Operation Dots Matrix */}
        <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
          {Array.from({ length: inputSize }).map((_, index) => {
            const isProcessed = index < processedCount;
            return (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`w-3.5 h-3.5 rounded-sm transition-all duration-150 ${
                  isProcessed
                    ? 'bg-cyber-cyan shadow-[0_0_8px_rgba(0,240,255,0.8)]'
                    : 'bg-slate-800/80 border border-white/10'
                }`}
              />
            );
          })}
        </div>

        {/* Dynamic Metric Comparison Bar */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-300 gap-2">
          <div className="flex items-center space-x-2">
            <Gauge className="w-3.5 h-3.5 text-cyber-violet-light" />
            <span>
              {inputSize <= 5 ? '⚡ Small Input: Negligible resource load' : '🔥 Large Input: Significant CPU cycles required'}
            </span>
          </div>

          <button
            onClick={() => handleSimulate(inputSize)}
            disabled={isSimulating}
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan text-[11px] hover:bg-cyber-cyan/10 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>RERUN TEST</span>
          </button>
        </div>
      </div>
    </div>
  );
};
