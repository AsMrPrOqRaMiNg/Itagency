import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Lightbulb, Handshake, MessageSquare, ArrowRight } from 'lucide-react';
import { STATS } from '../data';

interface StatsSectionProps {
  darkMode?: boolean;
  onExploreClick: () => void;
}

// Counter helper hook with spring-like smooth step counting
const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const stepTime = 25;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-mono">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatsSection: React.FC<StatsSectionProps> = ({
  darkMode = true,
  onExploreClick,
}) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Lightbulb':
        return <Lightbulb className="w-9 h-9 text-sky-400 stroke-[1.8]" />;
      case 'Handshake':
        return <Handshake className="w-9 h-9 text-sky-400 stroke-[1.8]" />;
      case 'MessageSquare':
        return <MessageSquare className="w-9 h-9 text-sky-400 stroke-[1.8]" />;
      default:
        return <Lightbulb className="w-9 h-9 text-sky-400 stroke-[1.8]" />;
    }
  };

  return (
    <section
      id="stats"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        darkMode
          ? 'bg-[#020b22] text-white'
          : 'bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white'
      }`}
    >
      {/* Background Graphic: Cyber Hand Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/src/assets/images/cyber_hand_hero_1787988525708.jpg')`,
            backgroundPosition: 'center 40%',
          }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-r ${
            darkMode
              ? 'from-[#020b22] via-[#020b22]/70 to-[#020b22]'
              : 'from-slate-900 via-slate-900/80 to-slate-900'
          }`}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column matching Screenshot 4 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              Proven Track Record
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight font-display mb-4">
              Have <span className="text-sky-400">25 Years</span> of Experiences
            </h2>

            <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-md">
              Delivering high-stakes software engineering, digital product design, and continuous technical innovation for worldwide enterprises.
            </p>

            <motion.button
              id="stats-get-started-btn"
              onClick={onExploreClick}
              whileHover={{ scale: 1.04, backgroundColor: '#0e265c', boxShadow: '0 10px 25px -5px rgba(56, 189, 248, 0.3)' }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3.5 rounded-xl font-semibold text-white bg-[#0a1b42]/90 border border-blue-500/60 hover:border-sky-400 transition-all cursor-pointer shadow-lg shadow-blue-950/50 flex items-center gap-2 group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Right Column: 3 Stat Cards in a row matching Screenshot 4 */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.id}
                id={`stat-card-${stat.id}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{
                  y: -8,
                  borderColor: 'rgba(56, 189, 248, 0.8)',
                  boxShadow: '0 20px 30px -10px rgba(14, 165, 233, 0.3)',
                }}
                className="p-6 sm:p-7 rounded-2xl bg-[#071942]/80 border border-blue-800/50 backdrop-blur-md flex flex-col items-center text-center justify-center transition-all duration-300 shadow-xl shadow-blue-950/40 group relative overflow-hidden"
              >
                {/* Subtle top glow */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-sky-500/20 rounded-full blur-xl group-hover:bg-sky-500/40 transition-all" />

                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="mb-4 p-3 rounded-2xl bg-blue-500/15 group-hover:bg-blue-500/25 transition-colors relative z-10"
                >
                  {renderIcon(stat.icon)}
                </motion.div>

                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2 font-display relative z-10">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>

                <div className="text-xs sm:text-sm font-medium text-slate-300 relative z-10">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
