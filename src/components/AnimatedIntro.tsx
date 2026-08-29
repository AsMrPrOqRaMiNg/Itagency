import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AnimatedIntroProps {
  onComplete: () => void;
  darkMode?: boolean;
}

export const AnimatedIntro: React.FC<AnimatedIntroProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1800; // 1.8s smooth and fast intro

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            onComplete();
          }, 500);
        }, 200);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 300);
  };

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#020718] text-white select-none font-sans overflow-hidden"
        >
          {/* Subtle Ambient Glowing Background Aura */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.18)_0%,rgba(6,182,212,0.06)_40%,transparent_70%)] pointer-events-none" />

          {/* Minimalist Skip Button */}
          <div className="absolute top-6 right-6 z-20">
            <button
              type="button"
              onClick={handleSkip}
              className="px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
            >
              <span>Skip</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Central Minimalist Animated Core */}
          <div className="relative z-10 flex flex-col items-center max-w-sm w-full px-6 text-center">
            {/* Animated Glowing Logo Emblem */}
            <div className="relative w-28 h-28 flex items-center justify-center mb-6">
              {/* Rotating Minimal Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-cyan-400/40"
              />

              {/* Counter Rotating Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                className="absolute inset-2 rounded-full border border-dotted border-blue-500/40"
              />

              {/* Pulsing Soft Glow */}
              <div className="absolute inset-4 rounded-full bg-cyan-500/20 blur-lg animate-pulse" />

              {/* Logo Card */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[1.5px] shadow-lg shadow-cyan-500/30"
              >
                <div className="w-full h-full bg-[#03091e] rounded-[14px] flex items-center justify-center">
                  <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-display">
                    IT
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Brand Title & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="space-y-1.5 mb-8"
            >
              <div className="flex items-center justify-center gap-1">
                <span className="text-2xl font-extrabold tracking-tight text-white font-display">
                  <span className="text-cyan-400">IT</span>AGENCY
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium tracking-wide">
                Next-Gen Digital Solutions & Cloud Systems
              </p>
            </motion.div>

            {/* Clean, Simple Progress Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="w-full space-y-2"
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-400 px-1">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  <span>Loading</span>
                </span>
                <span className="font-mono text-slate-300 font-semibold">{progress}%</span>
              </div>

              <div className="h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden p-[1px] border border-white/5">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'linear' }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
