import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileCode2, Terminal, ShieldAlert, Sparkles, Code2 } from 'lucide-react';
import { PlayerStats } from '../types';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface CaseFilesScreenProps {
  stats: PlayerStats;
  onBackToDashboard: () => void;
  onAwardXp: (amount: number) => void;
}

interface CaseItem {
  id: number;
  caseNumber: string;
  title: string;
  difficulty: 'ROOKIE' | 'INTERMEDIATE' | 'ADVANCED';
  complexity: string;
  snippet: string;
  description: string;
  solved: boolean;
}

const INITIAL_CASES: CaseItem[] = [
  {
    id: 1,
    caseNumber: 'CASE #101',
    title: 'The Linear Search Mystery',
    difficulty: 'ROOKIE',
    complexity: 'O(n)',
    snippet: `function searchKey(archive, target) {\n  for (let i = 0; i < archive.length; i++) {\n    if (archive[i].id === target) return archive[i];\n  }\n  return null;\n}`,
    description: 'A single-pass scanner checking archive entries sequentially until finding target.',
    solved: false,
  },
  {
    id: 2,
    caseNumber: 'CASE #102',
    title: 'Instant Cache Address',
    difficulty: 'ROOKIE',
    complexity: 'O(1)',
    snippet: `function getHeadSignal(signals) {\n  return signals[0]; // Instant index lookup\n}`,
    description: 'Retrieving the leading byte of a datastream directly by constant offset.',
    solved: false,
  },
  {
    id: 3,
    caseNumber: 'CASE #103',
    title: 'Matrix Overload Protocol',
    difficulty: 'INTERMEDIATE',
    complexity: 'O(n²)',
    snippet: `function crossAnalyze(grid) {\n  const n = grid.length;\n  for (let r = 0; r < n; r++) {\n    for (let c = 0; c < n; c++) {\n      compare(grid[r], grid[c]);\n    }\n  }\n}`,
    description: 'Nested loops traversing an n × n matrix grid creating pairwise cross-comparisons.',
    solved: false,
  },
  {
    id: 4,
    caseNumber: 'CASE #104',
    title: 'Subdivision Binary Filter',
    difficulty: 'INTERMEDIATE',
    complexity: 'O(log n)',
    snippet: `function binarySearch(sortedLogs, timestamp) {\n  let low = 0, high = sortedLogs.length - 1;\n  while (low <= high) {\n    let mid = Math.floor((low + high) / 2);\n    if (sortedLogs[mid] === timestamp) return mid;\n    if (sortedLogs[mid] < timestamp) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}`,
    description: 'Repeatedly bisecting the sorted database partition in logarithmic steps.',
    solved: false,
  },
];

export const CaseFilesScreen: React.FC<CaseFilesScreenProps> = ({
  stats,
  onBackToDashboard,
  onAwardXp,
}) => {
  const [cases, setCases] = useState<CaseItem[]>(INITIAL_CASES);
  const [activeCaseId, setActiveCaseId] = useState<number>(1);
  const [selectedGuess, setSelectedGuess] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const activeCase = cases.find((c) => c.id === activeCaseId) || cases[0];
  const solvedCount = cases.filter((c) => c.solved).length;

  const handleVerifyGuess = (guess: string) => {
    setSelectedGuess(guess);
    const correct = guess === activeCase.complexity;

    if (correct) {
      setFeedback({
        isCorrect: true,
        message: `✓ COMPLEXITY VERIFIED: ${activeCase.title} confirmed as ${activeCase.complexity}. +75 XP awarded!`,
      });
      if (!activeCase.solved) {
        onAwardXp(75);
        setCases((prev) =>
          prev.map((c) => (c.id === activeCase.id ? { ...c, solved: true } : c))
        );
      }
    } else {
      setFeedback({
        isCorrect: false,
        message: `⚠ CLASSIFICATION ERROR: This snippet does not match ${guess}. Examine the loop depth and branching behavior.`,
      });
    }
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
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-cyber-violet/30 flex items-center justify-center text-cyber-violet-light">
                <FileCode2 className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-wider uppercase">
                  CASE FILES
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  TRAINING PROTOCOL // CODE COMPLEXITY ANALYSIS
                </div>
              </div>
            </div>
          </div>

          {/* Stats Badges */}
          <div className="flex items-center space-x-3 font-mono text-xs">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-slate-200">
              <span className="text-slate-400">DOSSIERS:</span>
              <span className="text-cyber-violet-light font-bold">
                {solvedCount} / {cases.length} SOLVED
              </span>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-amber-300 font-bold">
              {stats.currentXp} XP
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex flex-col gap-8">
        {/* Title */}
        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-2">
            CASE FILES // DOSSIER ARCHIVE
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            "Analyze real algorithm snippets, identify bottlenecks, and classify runtime complexity."
          </p>
        </motion.div>

        {/* 2-Column Inspector Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: Dossier List */}
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/5 font-mono text-xs text-slate-400">
              <span>AVAILABLE CASE DOSSIERS</span>
              <span>{cases.length} FILES</span>
            </div>

            {cases.map((caseItem) => (
              <button
                key={caseItem.id}
                onClick={() => {
                  setActiveCaseId(caseItem.id);
                  setSelectedGuess(null);
                  setFeedback(null);
                }}
                className={`w-full p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                  activeCaseId === caseItem.id
                    ? 'bg-cyber-navy border-cyber-violet-light shadow-[0_0_15px_rgba(139,92,246,0.3)] ring-1 ring-cyber-violet'
                    : caseItem.solved
                    ? 'bg-cyber-navy/40 border-emerald-500/30 hover:border-emerald-400'
                    : 'bg-cyber-card/60 border-cyber-border hover:border-cyber-violet/40 hover:bg-cyber-navy/50'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-xs font-bold text-cyber-violet-light">
                    {caseItem.caseNumber}
                  </span>
                  <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold ${
                    caseItem.solved
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {caseItem.solved ? '✓ SOLVED' : caseItem.difficulty}
                  </span>
                </div>

                <div className="font-display text-sm font-bold text-white">
                  {caseItem.title}
                </div>

                <div className="font-mono text-[11px] text-slate-400 truncate">
                  {caseItem.description}
                </div>
              </button>
            ))}
          </motion.div>

          {/* Right Column: Code Inspection & Classification Docket */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" className="lg:col-span-2 space-y-6">
            {/* Active Dossier Inspection Card */}
            <div className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-violet to-transparent" />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/5">
                <div>
                  <span className="font-mono text-xs text-cyber-violet-light font-bold mr-2">
                    {activeCase.caseNumber}
                  </span>
                  <span className="font-display text-lg font-bold text-white">
                    {activeCase.title}
                  </span>
                </div>

                <span className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> +75 XP
                </span>
              </div>

              <p className="font-sans text-sm text-slate-300 mb-4 leading-relaxed">
                {activeCase.description}
              </p>

              {/* Code Snippet Box */}
              <div className="rounded-xl bg-cyber-black border border-white/10 p-4 font-mono text-xs text-slate-200 overflow-x-auto relative mb-6">
                <div className="flex items-center space-x-2 text-cyber-cyan text-[11px] mb-2 font-bold">
                  <Code2 className="w-4 h-4" />
                  <span>ALGORITHM SNIPPET SOURCE</span>
                </div>
                <pre className="text-slate-100 font-mono leading-relaxed">{activeCase.snippet}</pre>
              </div>

              {/* Complexity Classifier Options */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 font-mono text-xs text-cyber-cyan font-bold">
                  <Terminal className="w-4 h-4" />
                  <span>CLASSIFY TIME COMPLEXITY:</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'].map((notation) => (
                    <button
                      key={notation}
                      onClick={() => handleVerifyGuess(notation)}
                      className={`p-3 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer text-center ${
                        selectedGuess === notation
                          ? selectedGuess === activeCase.complexity
                            ? 'bg-emerald-500 text-cyber-black shadow-[0_0_15px_rgba(16,185,129,0.5)] border-emerald-400'
                            : 'bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)] border-rose-400'
                          : 'bg-cyber-navy/70 border-white/10 text-slate-200 hover:border-cyber-violet hover:bg-cyber-navy'
                      }`}
                    >
                      {notation}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback Banner */}
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-5 p-4 rounded-xl border font-mono text-xs flex items-center space-x-3 ${
                    feedback.isCorrect
                      ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/50 border-rose-500/40 text-rose-200'
                  }`}
                >
                  <ShieldAlert className={`w-5 h-5 flex-shrink-0 ${feedback.isCorrect ? 'text-emerald-400' : 'text-rose-400'}`} />
                  <span>{feedback.message}</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};
