import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap } from 'lucide-react';
import { BIG_O_CONCEPTS } from '../data/gameData';
import { fadeIn } from '../animations/transitions';

export const KnowledgeStrip: React.FC = () => {
  return (
    <motion.section variants={fadeIn} className="w-full">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center space-x-2">
          <Layers className="w-3.5 h-3.5 text-cyber-cyan" />
          <h3 className="font-mono text-xs tracking-wider text-slate-300 uppercase font-bold">
            BIG-O COMPLEXITY SPECTRUM
          </h3>
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          6 Core Target Notations
        </span>
      </div>

      {/* Grid of 6 Complexity Items */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {BIG_O_CONCEPTS.map((concept, index) => (
          <div
            key={concept.notation}
            className={`relative p-3 rounded-xl bg-cyber-card/60 border ${concept.glowColor} backdrop-blur-md flex flex-col justify-between overflow-hidden transition-all duration-200 hover:border-opacity-60`}
          >
            {/* Subtle glow background */}
            <div className={`absolute top-0 right-0 w-12 h-12 rounded-full ${concept.bgGlow} blur-xl pointer-events-none`} />

            {/* Top row: index & category */}
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
              <span>0{index + 1}</span>
              <span className="truncate max-w-[85px]">{concept.category}</span>
            </div>

            {/* Middle: Big-O notation */}
            <div className={`font-mono text-base sm:text-lg font-bold tracking-tight ${concept.accentColor}`}>
              {concept.notation}
            </div>

            {/* Bottom: Name */}
            <div className="text-[11px] font-sans text-slate-300 font-medium mt-1">
              {concept.name}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};
