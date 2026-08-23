import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock, Award, Zap } from 'lucide-react';
import { ACADEMY_LESSONS } from '../../data/academyData';

interface AcademyMapProps {
  unlockedLessons: number[];
  completedLessons: number[];
  activeLessonId: number;
  onSelectLesson: (lessonId: number) => void;
  examUnlocked: boolean;
  onSelectExam: () => void;
  isExamActive: boolean;
}

export const AcademyMap: React.FC<AcademyMapProps> = ({
  unlockedLessons,
  completedLessons,
  activeLessonId,
  onSelectLesson,
  examUnlocked,
  onSelectExam,
  isExamActive,
}) => {
  return (
    <div className="w-full bg-cyber-card/60 border border-cyber-border/80 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4 text-cyber-cyan" />
          <h3 className="font-mono text-xs tracking-wider text-slate-200 uppercase font-bold">
            MISSION PROGRESSION MAP
          </h3>
        </div>
        <span className="font-mono text-[11px] text-cyber-cyan font-semibold">
          {completedLessons.length} / 8 CONCEPTS MASTERED
        </span>
      </div>

      {/* Nodes Map Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 relative">
        {ACADEMY_LESSONS.map((lesson) => {
          const isUnlocked = unlockedLessons.includes(lesson.id);
          const isCompleted = completedLessons.includes(lesson.id);
          const isActive = activeLessonId === lesson.id && !isExamActive;

          return (
            <div key={lesson.id} className="relative flex flex-col items-center">
              {/* Node Button */}
              <motion.button
                whileHover={isUnlocked ? { scale: 1.04, y: -2 } : {}}
                whileTap={isUnlocked ? { scale: 0.96 } : {}}
                onClick={() => isUnlocked && onSelectLesson(lesson.id)}
                disabled={!isUnlocked}
                className={`w-full relative flex flex-col items-center p-3 rounded-xl border transition-all text-center cursor-pointer ${
                  isActive
                    ? 'bg-cyber-navy border-cyber-cyan shadow-glow-cyan ring-1 ring-cyber-cyan'
                    : isCompleted
                    ? 'bg-cyber-navy/80 border-emerald-500/40 text-emerald-300 hover:border-emerald-400'
                    : isUnlocked
                    ? 'bg-cyber-navy/60 border-cyber-border text-slate-200 hover:border-cyber-cyan/50 hover:bg-cyber-navy'
                    : 'bg-slate-900/40 border-white/5 text-slate-400 opacity-50 cursor-not-allowed'
                }`}
              >
                {/* Node Status Icon Badge */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 font-mono text-xs font-bold ${
                  isActive
                    ? 'bg-cyber-cyan text-cyber-black shadow-glow-cyan-sm animate-pulse'
                    : isCompleted
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : isUnlocked
                    ? 'bg-slate-800 text-slate-200 border border-white/10'
                    : 'bg-slate-900 text-slate-400'
                }`}>
                  {isCompleted ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : isUnlocked ? (
                    <span>{lesson.code}</span>
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>

                {/* Lesson Title */}
                <span className="font-display text-[10px] sm:text-[11px] font-bold tracking-tight text-center leading-tight line-clamp-2 h-7 flex items-center justify-center">
                  {lesson.title}
                </span>

                {/* Subtitle / Status Tag */}
                <span className="font-mono text-[9px] text-slate-400 mt-0.5">
                  {isCompleted ? '✓ CLEARED' : isActive ? '● ACTIVE' : isUnlocked ? 'UNLOCKED' : 'LOCKED'}
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Final Exam Unlock Banner */}
      <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className={`p-2 rounded-lg ${examUnlocked ? 'bg-amber-500/20 text-amber-400 border border-amber-400/40 shadow-[0_0_12px_rgba(251,191,36,0.3)]' : 'bg-slate-900 text-slate-400'}`}>
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="text-slate-200 font-bold">ACADEMY FINAL EXAM</div>
            <div className="text-[10px] text-slate-400">
              {examUnlocked ? 'All 8 concepts cleared — ready for final certification.' : 'Complete all 8 concepts to unlock final certification.'}
            </div>
          </div>
        </div>

        <button
          onClick={onSelectExam}
          disabled={!examUnlocked}
          className={`px-5 py-2.5 rounded-xl font-display text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
            isExamActive
              ? 'bg-amber-400 text-cyber-black shadow-[0_0_20px_rgba(251,191,36,0.6)] ring-2 ring-amber-300'
              : examUnlocked
              ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-cyber-black hover:from-amber-300 hover:to-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.4)]'
              : 'bg-slate-900/60 border border-white/5 text-slate-400 cursor-not-allowed'
          }`}
        >
          {examUnlocked ? '⚡ LAUNCH FINAL EXAM' : '🔒 EXAM LOCKED'}
        </button>
      </div>
    </div>
  );
};
