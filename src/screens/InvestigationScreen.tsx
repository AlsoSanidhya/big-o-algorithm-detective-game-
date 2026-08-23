import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Crosshair, 
  Activity, 
  Terminal, 
  Cpu, 
  Search, 
  BookOpen, 
  FileCode2, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { PlayerStats, ScreenId } from '../types';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface InvestigationScreenProps {
  stats: PlayerStats;
  onNavigate: (screen: ScreenId) => void;
  onBackToDashboard: () => void;
  onAwardXp: (amount: number) => void;
}

export const InvestigationScreen: React.FC<InvestigationScreenProps> = ({
  stats,
  onNavigate,
  onBackToDashboard,
  onAwardXp,
}) => {
  const [analyzed, setAnalyzed] = useState(false);
  const [dataSize, setDataSize] = useState<number>(1000);

  const runDiagnostics = () => {
    setAnalyzed(true);
    onAwardXp(25);
  };

  return (
    <div className="relative min-h-screen flex flex-col z-10 select-none pb-16">
      {/* Top Header */}
      <header className="w-full bg-cyber-black/80 border-b border-cyber-border backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={onBackToDashboard}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-cyber-navy border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 font-mono text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-glow-cyan-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>COMMAND CENTER</span>
            </button>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan">
                <Crosshair className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-wider uppercase">
                  ACTIVE INVESTIGATION
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  DOSSIER #001 // THE COMPLEXITY FILES
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-mono text-xs">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-slate-200">
              <span className="text-slate-400">STATUS:</span>
              <span className="text-cyber-cyan font-bold">ACTIVE CASE</span>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-amber-300 font-bold">
              {stats.currentXp} XP
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex flex-col gap-8">
        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs mb-3">
            <Search className="w-3.5 h-3.5" />
            <span>FIELD INVESTIGATION IN PROGRESS</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-2">
            THE COMPLEXITY FILES
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            "Investigate algorithm behavior, diagnose computational growth, and resolve the system bottleneck."
          </p>
        </motion.div>

        {/* 2-Column Investigation Docket */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left: Case Briefing & Diagnostics */}
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />
              
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5 font-mono text-xs">
                <span className="text-cyber-cyan font-bold flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> CASE REPORT // INCIDENT LOG #849
                </span>
                <span className="text-slate-400">LEVEL 1 PRIORITY</span>
              </div>

              <p className="font-sans text-sm text-slate-300 leading-relaxed mb-4">
                The central database mainframe is reporting severe CPU spikes when running unoptimized nested search queries on customer record archives. Your mission is to master asymptotic growth laws and optimize query logic.
              </p>

              {/* Live Profiler Ticker */}
              <div className="p-4 rounded-xl bg-cyber-black border border-white/10 space-y-3 font-mono text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Target Dataset Size (n):</span>
                  <span className="text-cyber-cyan font-bold">{dataSize.toLocaleString()} items</span>
                </div>

                <div className="flex items-center gap-2">
                  {[100, 1000, 10000, 100000].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => {
                        setDataSize(sz);
                        setAnalyzed(false);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        dataSize === sz
                          ? 'bg-cyber-cyan text-cyber-black'
                          : 'bg-cyber-navy border border-white/10 text-slate-300 hover:border-cyber-cyan/40'
                      }`}
                    >
                      n={sz >= 1000 ? `${sz/1000}k` : sz}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px]">
                  <div className="p-2.5 rounded bg-cyber-navy/80 border border-white/5">
                    <span className="text-slate-400 block">Linear Scan O(n):</span>
                    <span className="text-sky-300 font-bold">{dataSize.toLocaleString()} steps</span>
                  </div>
                  <div className="p-2.5 rounded bg-cyber-navy/80 border border-white/5">
                    <span className="text-slate-400 block">Nested Search O(n²):</span>
                    <span className="text-amber-400 font-bold">{(dataSize * dataSize).toLocaleString()} steps</span>
                  </div>
                </div>

                <button
                  onClick={runDiagnostics}
                  className="w-full mt-2 py-2.5 rounded-lg bg-gradient-to-r from-cyber-cyan to-sky-400 text-cyber-black font-display font-bold text-xs tracking-wider uppercase shadow-glow-cyan cursor-pointer hover:opacity-90 flex items-center justify-center gap-2"
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>RUN SYSTEM DIAGNOSTICS (+25 XP)</span>
                </button>

                {analyzed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 rounded bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between"
                  >
                    <span>✓ DIAGNOSTICS COMPLETE: Quadratic bottleneck confirmed in query pipeline.</span>
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Mission Quick Actions */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-4">
            <div className="p-5 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl space-y-4">
              <div className="font-mono text-xs text-cyber-cyan font-bold uppercase tracking-wider pb-2 border-b border-white/5">
                INVESTIGATION NEXT STEPS
              </div>

              {/* Enter Academy */}
              <button
                onClick={() => onNavigate('academy')}
                className="w-full p-3.5 rounded-xl bg-cyber-navy/80 border border-cyber-cyan/30 hover:border-cyber-cyan text-left flex items-center justify-between group cursor-pointer transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display text-xs font-bold text-white group-hover:text-cyber-cyan">
                      DETECTIVE ACADEMY
                    </div>
                    <div className="font-mono text-[10px] text-slate-400">
                      Learn core Big-O foundations
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-cyber-cyan group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Case Files */}
              <button
                onClick={() => onNavigate('cases')}
                className="w-full p-3.5 rounded-xl bg-cyber-navy/80 border border-cyber-violet/30 hover:border-cyber-violet text-left flex items-center justify-between group cursor-pointer transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-cyber-violet/10 text-cyber-violet-light border border-cyber-violet/30">
                    <FileCode2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display text-xs font-bold text-white group-hover:text-cyber-violet-light">
                      CASE FILES ARCHIVE
                    </div>
                    <div className="font-mono text-[10px] text-slate-400">
                      Inspect algorithm code snippets
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-cyber-violet-light group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Hardware Status */}
            <div className="p-4 rounded-xl bg-cyber-card/60 border border-white/5 font-mono text-xs text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-300">
                <Cpu className="w-3.5 h-3.5 text-cyber-cyan" /> PROFILING ENGINE
              </span>
              <span className="text-emerald-400 font-bold">ONLINE</span>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};
