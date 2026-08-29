import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticleCanvas } from './ParticleCanvas';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Code2,
  Shield,
  Zap,
  Layers,
  ChevronRight,
  Cpu,
  Activity,
  Globe,
  Radio,
} from 'lucide-react';

interface HeroSectionProps {
  darkMode?: boolean;
  onOpenQuote: () => void;
  onExploreClick: () => void;
}

const rotatingSubtitles = [
  { text: 'In Mobile App Development', color: 'from-blue-400 via-indigo-300 to-purple-400', tag: 'iOS & Android' },
  { text: 'In Modern Web Solutions', color: 'from-cyan-400 via-sky-300 to-blue-400', tag: 'Next-Gen SPAs' },
  { text: 'In Cloud Infrastructure', color: 'from-amber-400 via-orange-300 to-rose-400', tag: 'Multi-Cloud DevOps' },
  { text: 'In AI & Data Analytics', color: 'from-fuchsia-400 via-pink-300 to-violet-400', tag: 'Neural ML & LLMs' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  darkMode = true,
  onOpenQuote,
  onExploreClick,
}) => {
  const [currentSubtitleIndex, setCurrentSubtitleIndex] = useState(0);
  const [interactivePulse, setInteractivePulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSubtitleIndex((prev) => (prev + 1) % rotatingSubtitles.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  const currentSub = rotatingSubtitles[currentSubtitleIndex];

  return (
    <section
      id="hero"
      className={`relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 lg:py-0 transition-colors duration-500 ${
        darkMode ? 'bg-[#020b22]' : 'bg-gradient-to-b from-blue-50/70 via-white to-slate-50'
      }`}
    >
      {/* Background Graphic: Cyber Hand & High-Tech Overlays */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
        {/* The Intricate Cybernetic Hand Artwork */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            scale: [1.02, 1.05, 1.02],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute inset-0 bg-cover bg-left md:bg-center transition-all duration-1000 ${
            darkMode
              ? 'opacity-75 md:opacity-90 mix-blend-screen'
              : 'opacity-35 md:opacity-45 mix-blend-multiply filter contrast-125 saturate-150'
          }`}
          style={{
            backgroundImage: `url('/src/assets/images/cyber_hero_complex_1787990154518.jpg')`,
            backgroundPosition: 'left center',
          }}
        />

        {/* Dynamic Multi-Color Ambient Glow Spheres */}
        {darkMode ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#020b22]/90 via-[#020b22]/55 to-[#020b22]/95" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020b22] via-transparent to-[#020b22]/70" />
            
            {/* Neon Cyan Orb */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.25, 0.45, 0.25],
                x: [0, 25, 0],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/3 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/25 rounded-full blur-3xl"
            />
            {/* Electric Purple Orb */}
            <motion.div
              animate={{
                scale: [1.1, 0.9, 1.1],
                opacity: [0.2, 0.4, 0.2],
                y: [0, -25, 0],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/25 rounded-full blur-3xl"
            />
            {/* Magenta/Rose Accent Orb */}
            <motion.div
              animate={{
                scale: [0.9, 1.15, 0.9],
                opacity: [0.15, 0.35, 0.15],
              }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-rose-500/20 rounded-full blur-3xl"
            />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/90" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-white/60" />
            <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-sky-300/30 rounded-full blur-3xl" />
            <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl" />
          </>
        )}
      </div>

      {/* Interactive Constellation Particle Grid */}
      <ParticleCanvas
        className="absolute inset-0 z-10 pointer-events-auto"
        particleCount={darkMode ? 65 : 45}
        colorMode={darkMode ? 'multi' : 'light'}
      />

      {/* Main Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Visual Area with Holographic Interactive Telemetry HUD */}
        <div className="hidden lg:block lg:col-span-5 relative">
          {/* Holographic Radar Scanner Node */}
          <div className="relative w-full h-[460px] flex items-center justify-center pointer-events-auto">
            {/* Spinning Neon Energy Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute w-72 h-72 rounded-full border border-cyan-500/30 border-dashed"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="absolute w-88 h-88 rounded-full border border-purple-500/25 border-dotted"
            />

            {/* Pulsing Core Hologram Button */}
            <motion.div
              onClick={() => setInteractivePulse(true)}
              onAnimationComplete={() => setInteractivePulse(false)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className={`relative z-20 cursor-pointer p-6 rounded-3xl backdrop-blur-xl border transition-all duration-300 ${
                darkMode
                  ? 'bg-[#061438]/85 border-cyan-400/40 shadow-2xl shadow-cyan-950/70 hover:border-cyan-400'
                  : 'bg-white/90 border-blue-200 shadow-xl hover:border-blue-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/40">
                  <Cpu className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[11px] font-bold tracking-widest uppercase text-cyan-400">
                      Neural Engine
                    </span>
                  </div>
                  <div className="text-sm font-extrabold font-display text-white mt-0.5">
                    Quantum AI v5.4
                  </div>
                </div>
              </div>

              {/* Live Simulated Telemetry Stream */}
              <div className="mt-4 pt-3 border-t border-cyan-500/20 grid grid-cols-2 gap-3 text-left">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Processing Speed</div>
                  <div className="text-xs font-bold text-cyan-300 font-mono">0.08ms Latency</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">System Health</div>
                  <div className="text-xs font-bold text-emerald-400 font-mono">99.99% Normal</div>
                </div>
              </div>
            </motion.div>

            {/* Floating Multi-Color Floating Micro Badges */}
            <motion.div
              animate={{ y: [0, -12, 0], x: [0, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute -top-4 -right-2 px-4 py-2.5 rounded-2xl backdrop-blur-md border shadow-xl flex items-center gap-2.5 text-xs font-semibold ${
                darkMode
                  ? 'bg-[#091f4d]/90 border-purple-500/40 text-purple-300 shadow-purple-950/50'
                  : 'bg-white/95 border-purple-200 text-purple-700 shadow-slate-200'
              }`}
            >
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span>Multi-Cloud Security</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0], x: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className={`absolute -bottom-6 -left-4 px-4 py-2.5 rounded-2xl backdrop-blur-md border shadow-xl flex items-center gap-2.5 text-xs font-semibold ${
                darkMode
                  ? 'bg-[#071942]/90 border-amber-500/40 text-amber-300 shadow-amber-950/50'
                  : 'bg-white/95 border-amber-200 text-amber-700 shadow-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>25 Yrs Enterprise Trust</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className={`absolute top-1/4 -left-10 px-3.5 py-2 rounded-xl backdrop-blur-md border text-[11px] font-bold flex items-center gap-2 ${
                darkMode
                  ? 'bg-[#091b3e]/85 border-rose-500/30 text-rose-300 shadow-rose-950/30'
                  : 'bg-white border-rose-200 text-rose-600'
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-rose-400" />
              <span>Live Dev Ready</span>
            </motion.div>
          </div>
        </div>

        {/* Right Content Area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Top Pill with multi-color neon aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full backdrop-blur-md border shadow-lg text-xs font-bold uppercase tracking-wider mb-5 ${
              darkMode
                ? 'bg-[#071942]/80 border-cyan-500/40 text-cyan-300 shadow-cyan-950/50'
                : 'bg-white/90 border-blue-200 text-blue-700 shadow-blue-100'
            }`}
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>Next-Gen Enterprise Architecture</span>
            <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 text-[10px] text-white font-extrabold ml-1">
              PRO
            </span>
          </motion.div>

          {/* Main Title */}
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-[60px] font-extrabold tracking-tight leading-[1.12] ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Technology Solutions{' '}
            <span
              className={
                darkMode
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300'
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-purple-600'
              }
            >
              Excellence
            </span>
          </h1>

          {/* Dynamic Multi-Color Animated Subheading with Tag */}
          <div className="h-14 sm:h-16 mt-2 overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSubtitleIndex}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex flex-wrap items-center gap-3"
              >
                <h2
                  className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r ${currentSub.color}`}
                >
                  {currentSub.text}
                </h2>
                <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-400/30 text-xs font-semibold text-sky-300 hidden sm:inline-block">
                  {currentSub.tag}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Description Paragraph */}
          <p
            className={`mt-3 text-base sm:text-lg max-w-xl leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Helping you grow through strategy, creativity and technology. We engineer scalable web applications, mobile ecosystems, and automated digital solutions built for enterprise performance.
          </p>

          {/* Social Media Link Icons with Colorful Glow Hovers */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center gap-3 mt-7"
          >
            {/* X / Twitter */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X Twitter"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:scale-115 cursor-pointer ${
                darkMode
                  ? 'bg-[#091f4d]/80 border border-blue-700/40 hover:border-cyan-400 hover:bg-cyan-500/20 text-cyan-300 hover:text-white shadow-cyan-950/30'
                  : 'bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600'
              }`}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:scale-115 cursor-pointer ${
                darkMode
                  ? 'bg-[#091f4d]/80 border border-blue-700/40 hover:border-blue-400 hover:bg-blue-600/30 text-blue-300 hover:text-white shadow-blue-950/30'
                  : 'bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600'
              }`}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:scale-115 cursor-pointer ${
                darkMode
                  ? 'bg-[#091f4d]/80 border border-blue-700/40 hover:border-indigo-400 hover:bg-indigo-600/30 text-indigo-300 hover:text-white shadow-indigo-950/30'
                  : 'bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600'
              }`}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:scale-115 cursor-pointer ${
                darkMode
                  ? 'bg-[#091f4d]/80 border border-blue-700/40 hover:border-pink-400 hover:bg-pink-600/30 text-pink-300 hover:text-white shadow-pink-950/30'
                  : 'bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 hover:text-blue-600'
              }`}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </motion.div>

          {/* Action CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            {/* Get Quotes (Multi-Color Gradient Solid Button) */}
            <motion.button
              id="hero-get-quotes-btn"
              onClick={onOpenQuote}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 15px 35px -5px rgba(6, 182, 212, 0.55)',
              }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all cursor-pointer shadow-lg shadow-cyan-500/30 flex items-center gap-2.5 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10">Get Quotes</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            {/* Get Started (Outline Button with Neon Edge) */}
            <motion.button
              id="hero-get-started-btn"
              onClick={onExploreClick}
              whileHover={{
                scale: 1.03,
                backgroundColor: darkMode ? 'rgba(15, 33, 77, 0.9)' : 'rgba(239, 246, 255, 0.9)',
                borderColor: 'rgba(56, 189, 248, 0.9)',
              }}
              whileTap={{ scale: 0.98 }}
              className={`px-8 py-3.5 rounded-2xl font-bold transition-all cursor-pointer shadow-md flex items-center gap-2 ${
                darkMode
                  ? 'text-white bg-[#0c1f4a]/90 border border-blue-500/60 hover:border-cyan-400'
                  : 'text-slate-800 bg-white border border-slate-300 hover:border-blue-500'
              }`}
            >
              <span>Explore Services</span>
              <ChevronRight className="w-4 h-4 text-cyan-400" />
            </motion.button>
          </motion.div>

          {/* Key Metrics Pill Summary */}
          <div
            className={`grid grid-cols-3 gap-6 mt-12 pt-8 border-t w-full max-w-lg ${
              darkMode ? 'border-blue-900/40' : 'border-slate-200'
            }`}
          >
            <div>
              <div
                className={`text-2xl sm:text-3xl font-extrabold font-display ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                99.9%
              </div>
              <div className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Uptime Guarantee
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 font-display">
                500+
              </div>
              <div className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Apps Delivered
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-display">
                25 Yrs
              </div>
              <div className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Industry Trust
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


