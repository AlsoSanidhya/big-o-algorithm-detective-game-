import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  FileCode2, 
  Terminal, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Code2, 
  HelpCircle, 
  ArrowRight,
  TrendingUp,
  RotateCcw
} from 'lucide-react';
import { PlayerStats, ScreenId } from '../types';
import { CASE_FILES_DATA } from '../data/gameData';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface CaseFilesScreenProps {
  stats: PlayerStats;
  solvedCaseIds: number[];
  onSolveCase: (caseId: number, xpReward: number) => void;
  onNavigate: (screen: ScreenId) => void;
  onBackToDashboard: () => void;
}

export const CaseFilesScreen: React.FC<CaseFilesScreenProps> = ({
  stats,
  solvedCaseIds,
  onSolveCase,
  onNavigate,
  onBackToDashboard,
}) => {
  const [activeCaseId, setActiveCaseId] = useState<number>(1);
  const [selectedGuess, setSelectedGuess] = useState<string | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const activeCase = CASE_FILES_DATA.find((c) => c.id === activeCaseId) || CASE_FILES_DATA[0];
  const isCaseSolved = solvedCaseIds.includes(activeCase.id);
  const totalSolved = solvedCaseIds.length;
  const isAllCasesSolved = totalSolved >= CASE_FILES_DATA.length;

  const handleVerifyGuess = (guess: string) => {
    if (isCaseSolved && feedback?.isCorrect) return;

    setSelectedGuess(guess);
    const correct = guess === activeCase.complexity;

    if (correct) {
      setFeedback({
        isCorrect: true,
        message: activeCase.explanation,
      });
      if (!solvedCaseIds.includes(activeCase.id)) {
        onSolveCase(activeCase.id, activeCase.xpReward);
      }
    } else {
      setFeedback({
        isCorrect: false,
        message: activeCase.wrongExplanation,
      });
    }
  };

  const handleRetry = () => {
    setSelectedGuess(null);
    setFeedback(null);
  };

  const handleNextCase = () => {
    const nextCase = CASE_FILES_DATA.find((c) => c.id > activeCaseId);
    if (nextCase) {
      setActiveCaseId(nextCase.id);
      setSelectedGuess(null);
      setShowHint(false);
      setFeedback(null);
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
                {totalSolved} / {CASE_FILES_DATA.length} SOLVED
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
              <span>{CASE_FILES_DATA.length} FILES</span>
            </div>

            <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
              {CASE_FILES_DATA.map((caseItem) => {
                const isSolved = solvedCaseIds.includes(caseItem.id);
                const isActive = activeCaseId === caseItem.id;

                return (
                  <button
                    key={caseItem.id}
                    onClick={() => {
                      setActiveCaseId(caseItem.id);
                      setSelectedGuess(null);
                      setShowHint(false);
                      setFeedback(null);
                    }}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-cyber-navy border-cyber-violet-light shadow-[0_0_15px_rgba(139,92,246,0.3)] ring-1 ring-cyber-violet'
                        : isSolved
                        ? 'bg-cyber-navy/50 border-emerald-500/30 hover:border-emerald-400'
                        : 'bg-cyber-card/60 border-cyber-border hover:border-cyber-violet/40 hover:bg-cyber-navy/50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-mono text-xs font-bold text-cyber-violet-light">
                        {caseItem.caseNumber}
                      </span>
                      <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold ${
                        isSolved
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {isSolved ? '✓ SOLVED' : caseItem.difficulty}
                      </span>
                    </div>

                    <div className="font-display text-xs sm:text-sm font-bold text-white line-clamp-1">
                      {caseItem.title}
                    </div>

                    <div className="font-mono text-[10px] text-slate-400 truncate">
                      {caseItem.description}
                    </div>
                  </button>
                );
              })}
            </div>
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

                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> +{activeCase.xpReward} XP
                  </span>

                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="px-2.5 py-1 rounded bg-cyber-navy border border-white/10 hover:border-cyber-cyan text-slate-300 hover:text-cyber-cyan font-mono text-xs flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showHint ? 'HIDE HINT' : 'HINT'}</span>
                  </button>
                </div>
              </div>

              <p className="font-sans text-sm text-slate-300 mb-3 leading-relaxed">
                {activeCase.description}
              </p>

              {/* Hint Callout */}
              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 p-3 rounded-lg bg-cyber-navy/80 border border-cyber-cyan/30 text-xs font-mono text-cyan-200"
                  >
                    💡 <strong>Detective Hint:</strong> {activeCase.hint}
                  </motion.div>
                )}
              </AnimatePresence>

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
                  {['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'].map((notation) => {
                    const isSelected = selectedGuess === notation;
                    const isCorrectOption = notation === activeCase.complexity;

                    let btnStyle = 'bg-cyber-navy/70 border-white/10 text-slate-200 hover:border-cyber-violet hover:bg-cyber-navy';
                    if (feedback) {
                      if (isCorrectOption) {
                        btnStyle = 'bg-emerald-500 text-cyber-black font-black shadow-[0_0_15px_rgba(16,185,129,0.5)] border-emerald-400';
                      } else if (isSelected && !feedback.isCorrect) {
                        btnStyle = 'bg-rose-500 text-white font-black shadow-[0_0_15px_rgba(244,63,94,0.5)] border-rose-400';
                      }
                    }

                    return (
                      <button
                        key={notation}
                        onClick={() => handleVerifyGuess(notation)}
                        disabled={isCaseSolved && feedback?.isCorrect}
                        className={`p-3 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer text-center ${btnStyle}`}
                      >
                        {notation}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback Banner & Navigation Actions */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-5 p-4 rounded-xl border backdrop-blur-md ${
                      feedback.isCorrect
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2 font-display text-sm font-bold tracking-wider">
                        {feedback.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            <span className="text-emerald-400">✓ ANALYSIS CONFIRMED</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-5 h-5 text-rose-400" />
                            <span className="text-rose-400">⚠ CLASSIFICATION ERROR</span>
                          </>
                        )}
                      </div>

                      {feedback.isCorrect && (
                        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
                          +{activeCase.xpReward} XP AWARDED
                        </span>
                      )}
                    </div>

                    <p className="font-sans text-xs sm:text-sm leading-relaxed mb-4">
                      {feedback.message}
                    </p>

                    <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                      {!feedback.isCorrect ? (
                        <button
                          onClick={handleRetry}
                          className="px-4 py-2 rounded-lg bg-cyber-card border border-rose-500/40 text-rose-300 text-xs font-mono font-bold hover:bg-rose-950/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>RETRY DOSSIER</span>
                        </button>
                      ) : activeCaseId < CASE_FILES_DATA.length ? (
                        <button
                          onClick={handleNextCase}
                          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-sky-400 text-cyber-black font-display text-xs font-bold tracking-wider uppercase shadow-glow-cyan flex items-center gap-1.5 hover:opacity-90 transition-all cursor-pointer"
                        >
                          <span>NEXT CASE DOSSIER</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => onNavigate('growth-arena')}
                          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyber-cyan text-cyber-black font-display text-xs font-bold tracking-wider uppercase shadow-glow-cyan flex items-center gap-1.5 hover:opacity-90 transition-all cursor-pointer"
                        >
                          <span>PROCEED TO GROWTH ARENA</span>
                          <TrendingUp className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* All Cases Solved Banner */}
              {isAllCasesSolved && (
                <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-emerald-950/50 via-cyber-navy to-emerald-950/50 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
                  <div className="flex items-center space-x-2 text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold">ALL 8 CASE DOSSIERS SOLVED // GROWTH ARENA UNLOCKED</span>
                  </div>
                  <button
                    onClick={() => onNavigate('growth-arena')}
                    className="px-4 py-2 rounded-lg bg-emerald-400 text-cyber-black font-display font-bold uppercase tracking-wider hover:bg-emerald-300 transition-colors cursor-pointer"
                  >
                    ENTER GROWTH ARENA
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};
