import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Sparkles, 
  Terminal, 
  RotateCcw,
  Code2
} from 'lucide-react';
import { AcademyLesson } from '../../types';
import { fadeIn, staggerContainer } from '../../animations/transitions';
import { AlgorithmAnalysisVisual } from './visuals/AlgorithmAnalysisVisual';
import { WhatIsBigOVisual } from './visuals/WhatIsBigOVisual';
import { ConstantTimeVisual } from './visuals/ConstantTimeVisual';
import { LogarithmicVisual } from './visuals/LogarithmicVisual';
import { LinearVisual } from './visuals/LinearVisual';
import { LinearithmicVisual } from './visuals/LinearithmicVisual';
import { QuadraticVisual } from './visuals/QuadraticVisual';
import { ExponentialVisual } from './visuals/ExponentialVisual';

interface LessonViewerProps {
  lesson: AcademyLesson;
  isCompleted: boolean;
  onCompleteLesson: (lessonId: number, xpReward: number) => void;
  onNextLesson?: () => void;
  hasNextLesson: boolean;
  onLaunchExam?: () => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({
  lesson,
  isCompleted,
  onCompleteLesson,
  onNextLesson,
  hasNextLesson,
  onLaunchExam,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [awardedXP, setAwardedXP] = useState<boolean>(isCompleted);

  // Reset answer state when lesson changes
  useEffect(() => {
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setIsCorrect(false);
    setAwardedXP(isCompleted);
  }, [lesson.id, isCompleted]);

  const handleSelectOption = (optionId: string) => {
    if (isAnswerSubmitted && isCorrect) return; // already solved

    setSelectedOptionId(optionId);
    setIsAnswerSubmitted(true);

    const correct = optionId === lesson.question.correctOptionId;
    setIsCorrect(correct);

    if (correct && !awardedXP) {
      onCompleteLesson(lesson.id, lesson.xpReward);
      setAwardedXP(true);
    }
  };

  const handleRetry = () => {
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setIsCorrect(false);
  };

  const renderVisual = () => {
    switch (lesson.id) {
      case 1:
        return <AlgorithmAnalysisVisual />;
      case 2:
        return <WhatIsBigOVisual />;
      case 3:
        return <ConstantTimeVisual />;
      case 4:
        return <LogarithmicVisual />;
      case 5:
        return <LinearVisual />;
      case 6:
        return <LinearithmicVisual />;
      case 7:
        return <QuadraticVisual />;
      case 8:
        return <ExponentialVisual />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="w-full space-y-6"
    >
      {/* 1. CONCEPT & CORE EXPLANATION */}
      <motion.div variants={fadeIn} className="rounded-2xl bg-cyber-card/80 border border-cyber-border p-6 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />
        
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs font-bold">
              LESSON {lesson.code}
            </span>
            <span className="font-mono text-xs text-slate-400">
              FORMAL NOTATION: <span className="text-cyber-violet-light font-semibold">{lesson.conceptTag}</span>
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>+{lesson.xpReward} XP</span>
            </span>
          </div>
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-wide mb-2">
          {lesson.title}
        </h2>

        <p className="font-sans text-base sm:text-lg text-slate-200 leading-relaxed font-normal mb-4">
          "{lesson.explanation}"
        </p>

        {/* Simple Example / Code Snippet */}
        {lesson.snippet && (
          <div className="mt-3 p-3 rounded-xl bg-cyber-black/80 border border-white/10 font-mono text-xs text-slate-300">
            <div className="flex items-center space-x-1.5 text-cyber-cyan text-[11px] mb-1 font-bold">
              <Code2 className="w-3.5 h-3.5" />
              <span>EXAMPLE CODE / STRUCTURE</span>
            </div>
            <pre className="text-slate-200 font-mono leading-relaxed">{lesson.snippet}</pre>
          </div>
        )}

        {/* Detailed Notes */}
        {lesson.detailedNotes && (
          <div className="mt-3 pt-3 border-t border-white/5 space-y-1.5">
            {lesson.detailedNotes.map((note, index) => (
              <div key={index} className="flex items-start space-x-2 text-xs font-mono text-slate-300">
                <span className="text-cyber-cyan mt-0.5">▹</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* 2. VISUAL EXPLANATION & INTERACTIVE SIMULATION */}
      <motion.div variants={fadeIn}>
        {renderVisual()}
      </motion.div>

      {/* 3. INTERACTIVE QUESTION & KNOWLEDGE CHECK */}
      <motion.div variants={fadeIn} className="rounded-2xl bg-cyber-card/80 border border-cyber-border p-6 backdrop-blur-xl relative overflow-hidden">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5 font-mono text-xs">
          <div className="flex items-center space-x-2 text-cyber-cyan">
            <Terminal className="w-4 h-4" />
            <span className="uppercase font-bold tracking-wider">KNOWLEDGE VERIFICATION CHALLENGE</span>
          </div>
          <span className="text-slate-400">SELECT CORRECT NOTATION</span>
        </div>

        {/* Question Prompt */}
        <h3 className="font-display text-base sm:text-lg font-bold text-white mb-5 leading-snug">
          {lesson.question.prompt}
        </h3>

        {/* 4 Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          {lesson.question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const isOptionCorrect = option.id === lesson.question.correctOptionId;

            let optionStyle = 'bg-cyber-navy/60 border-white/10 hover:border-cyber-cyan/40 hover:bg-cyber-navy text-slate-200';
            if (isAnswerSubmitted) {
              if (isOptionCorrect) {
                optionStyle = 'bg-emerald-950/60 border-emerald-400 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
              } else if (isSelected && !isOptionCorrect) {
                optionStyle = 'bg-rose-950/60 border-rose-500 text-rose-200 shadow-[0_0_15px_rgba(244,63,94,0.3)]';
              } else {
                optionStyle = 'bg-cyber-navy/30 border-white/5 text-slate-400 opacity-50';
              }
            }

            return (
              <button
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                disabled={isAnswerSubmitted && isCorrect}
                className={`p-4 rounded-xl border font-sans text-left transition-all flex items-center space-x-3 cursor-pointer ${optionStyle}`}
              >
                <div className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                  isAnswerSubmitted && isOptionCorrect
                    ? 'bg-emerald-500 text-cyber-black'
                    : isAnswerSubmitted && isSelected && !isOptionCorrect
                    ? 'bg-rose-500 text-white'
                    : 'bg-cyber-card border border-white/10 text-slate-300'
                }`}>
                  {option.label}
                </div>
                <span className="font-medium text-xs sm:text-sm">{option.text}</span>
              </button>
            );
          })}
        </div>

        {/* 4. FEEDBACK & 5. CONTINUE / UNLOCK NEXT LESSON */}
        <AnimatePresence>
          {isAnswerSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`p-4 sm:p-5 rounded-xl border backdrop-blur-md ${
                isCorrect
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                  : 'bg-rose-950/40 border-rose-500/40 text-rose-200 shadow-[0_0_20px_rgba(244,63,94,0.2)]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2 font-display text-sm font-bold tracking-wider">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-400">✓ ANALYSIS CONFIRMED</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-5 h-5 text-rose-400" />
                      <span className="text-rose-400">⚠ ANALYSIS FAILED</span>
                    </>
                  )}
                </div>

                {isCorrect && (
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
                    +50 XP AWARDED
                  </span>
                )}
              </div>

              <p className="font-sans text-xs sm:text-sm leading-relaxed mb-4">
                {isCorrect ? lesson.question.explanation : lesson.question.wrongExplanation}
              </p>

              {/* Completion Banner & Next Button */}
              {isCorrect && (
                <div className="mb-4 p-3 rounded-lg bg-emerald-900/30 border border-emerald-500/20 flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-300 font-bold">✓ CASE SOLVED</span>
                  <span className="text-slate-300">
                    {hasNextLesson ? 'NEXT CLEARANCE UNLOCKED' : 'ALL CONCEPTS MASTERED // EXAM UNLOCKED'}
                  </span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                {!isCorrect ? (
                  <button
                    onClick={handleRetry}
                    className="px-4 py-2 rounded-lg bg-cyber-card border border-rose-500/40 text-rose-300 text-xs font-mono font-bold hover:bg-rose-950/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>RETRY QUESTION</span>
                  </button>
                ) : hasNextLesson ? (
                  <button
                    onClick={onNextLesson}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-sky-400 text-cyber-black font-display text-xs font-bold tracking-wider uppercase shadow-glow-cyan flex items-center gap-1.5 hover:opacity-90 transition-all cursor-pointer"
                  >
                    <span>NEXT LESSON</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={onLaunchExam}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-cyber-black font-display text-xs font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(251,191,36,0.5)] flex items-center gap-1.5 hover:opacity-90 transition-all cursor-pointer"
                  >
                    <span>ALL CONCEPTS CLEARED // TAKE EXAM</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
