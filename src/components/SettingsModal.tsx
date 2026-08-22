import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Eye, Shield, RotateCcw, Check } from 'lucide-react';
import { modalVariants } from '../animations/transitions';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
  onResetProgress,
}) => {
  const [showResetConfirm, setShowResetConfirm] = React.useState(false);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-cyber-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative w-full max-w-md bg-cyber-card border border-cyber-border rounded-2xl p-6 shadow-2xl z-10 overflow-hidden"
        >
          {/* Top laser scan accent */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />

          {/* Modal Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-cyber-cyan" />
              <h3 className="font-display font-bold text-base text-white tracking-wider">
                COMMAND SETTINGS
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Settings Options */}
          <div className="space-y-4 font-sans text-sm">
            {/* Audio Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-cyber-navy/60 border border-white/5">
              <div className="flex items-center space-x-3">
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-cyber-cyan" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-500" />
                )}
                <div>
                  <div className="font-medium text-slate-200 text-xs">Audio SFX</div>
                  <div className="text-[11px] text-slate-400">Cyber interface feedback</div>
                </div>
              </div>
              <button
                onClick={onToggleSound}
                className={`px-3 py-1 rounded-md text-xs font-mono font-bold transition-all ${
                  soundEnabled
                    ? 'bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan'
                    : 'bg-slate-800 border border-white/10 text-slate-400'
                }`}
              >
                {soundEnabled ? 'ENABLED' : 'MUTED'}
              </button>
            </div>

            {/* Reduced Motion Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-cyber-navy/60 border border-white/5">
              <div className="flex items-center space-x-3">
                <Eye className="w-4 h-4 text-cyber-violet-light" />
                <div>
                  <div className="font-medium text-slate-200 text-xs">Reduced Motion</div>
                  <div className="text-[11px] text-slate-400">Minimize animations</div>
                </div>
              </div>
              <button
                onClick={onToggleReducedMotion}
                className={`px-3 py-1 rounded-md text-xs font-mono font-bold transition-all ${
                  reducedMotion
                    ? 'bg-cyber-violet/20 border border-cyber-violet/40 text-cyber-violet-light'
                    : 'bg-slate-800 border border-white/10 text-slate-400'
                }`}
              >
                {reducedMotion ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Reset Progress */}
            <div className="p-3 rounded-xl bg-cyber-navy/60 border border-white/5">
              {!showResetConfirm ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <RotateCcw className="w-4 h-4 text-slate-400" />
                    <div>
                      <div className="font-medium text-slate-200 text-xs">Reset Progress</div>
                      <div className="text-[11px] text-slate-400">Clear rank, level, and case history</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="px-3 py-1 rounded-md text-xs font-mono text-rose-400 hover:bg-rose-950/30 border border-rose-500/20 hover:border-rose-500/40 transition-all"
                  >
                    RESET
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-rose-400 font-mono">Confirm full reset?</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        onResetProgress();
                        setShowResetConfirm(false);
                      }}
                      className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold transition-colors"
                    >
                      CONFIRM
                    </button>
                    <button
                      onClick={() => setShowResetConfirm(false)}
                      className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 font-mono text-xs hover:bg-slate-700 transition-colors"
                    >
                      CANCEL
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-cyber-cyan text-cyber-black font-display font-bold text-xs tracking-wider uppercase hover:bg-cyan-300 transition-colors"
            >
              CLOSE
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
