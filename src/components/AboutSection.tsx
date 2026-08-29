import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Zap, Code2, Users } from 'lucide-react';

interface AboutSectionProps {
  darkMode: boolean;
  onOpenQuote: () => void;
}

const skills = [
  { name: 'IT Consulting', percentage: 90 },
  { name: 'Web Development', percentage: 75 },
  { name: 'UX Design', percentage: 70 },
  { name: 'Cloud & Cyber Security', percentage: 85 },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  darkMode,
  onOpenQuote,
}) => {
  return (
    <section
      id="about"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-[#020b22]' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story & Animated Progress Bars matching Screenshot 3 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            {/* Tagline */}
            <span className="text-sm font-bold uppercase tracking-wider text-sky-400 mb-2">
              About Our Company
            </span>

            {/* Main Headline */}
            <h2
              className={`text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.18] mb-6 font-display ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              We&apos;re Passionate About Delivering Quality That Elevates Your Business.
            </h2>

            {/* Description */}
            <p
              className={`text-base sm:text-lg leading-relaxed mb-8 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Founded with the vision to bridge visionary business ideas with high-performance software engineering, ITAgency brings over two decades of technical craftsmanship. We build digital ecosystems that scale effortlessly, convert visitors into lifelong advocates, and protect critical assets.
            </p>

            {/* Skills & Progress Bars */}
            <div className="w-full space-y-6">
              {skills.map((skill, idx) => (
                <div key={skill.name} className="w-full">
                  <div className="flex justify-between items-center mb-2">
                    <span
                      className={`text-sm font-bold tracking-wide ${
                        darkMode ? 'text-slate-100' : 'text-slate-800'
                      }`}
                    >
                      {skill.name}
                    </span>
                    <span className="text-sm font-bold font-mono text-blue-500">
                      {skill.percentage}%
                    </span>
                  </div>

                  {/* Progress Track */}
                  <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800/80 rounded-full overflow-hidden p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: idx * 0.15, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 rounded-full shadow-sm shadow-sky-500/50"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* CTA action */}
            <div className="mt-10 flex items-center gap-4">
              <motion.button
                id="about-learn-more-btn"
                onClick={onOpenQuote}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-md shadow-blue-500/25 cursor-pointer"
              >
                Schedule Consultation
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Visual Tech Display with Rounded Silhouette matching Screenshot 3 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Image Container with custom rounded curvature */}
            <div className="relative rounded-[28px] overflow-hidden border border-blue-900/50 shadow-2xl shadow-blue-950/60 group">
              <img
                src="/src/assets/images/tech_developer_1787988540955.jpg"
                alt="ITAgency Developer & Holographic Screens"
                className="w-full h-[460px] sm:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Ambient Blue Overlay Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020b22]/90 via-[#020b22]/20 to-transparent" />

              {/* Floating Hologram Badge 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute top-6 right-6 p-3.5 rounded-xl bg-[#061536]/85 border border-cyan-400/40 backdrop-blur-md text-white shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-cyan-300">Security Assured</div>
                  <div className="text-[11px] text-slate-300">ISO 27001 Certified</div>
                </div>
              </motion.div>

              {/* Floating Hologram Badge 2 */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute bottom-6 left-6 p-4 rounded-xl bg-[#061536]/90 border border-blue-500/40 backdrop-blur-md text-white shadow-xl flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/40">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">Top 1% Engineering</div>
                  <div className="text-xs text-slate-300">Senior Full-Stack Talent</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
