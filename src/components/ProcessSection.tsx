import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STEPS } from '../data';
import { Code, Monitor, ShieldCheck, Handshake, CheckCircle2, ArrowRight } from 'lucide-react';

interface ProcessSectionProps {
  darkMode: boolean;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ darkMode }) => {
  const [activeStep, setActiveStep] = useState(1);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Code':
        return (
          <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[2]">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        );
      case 'Monitor':
        return (
          <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[2]">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
            <polyline points="9 8 7 10 9 12" />
            <polyline points="15 8 17 10 15 12" />
          </svg>
        );
      case 'ShieldCheck':
        return (
          <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[2]">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        );
      case 'Handshake':
        return (
          <svg viewBox="0 0 24 24" className="w-12 h-12 stroke-current fill-none stroke-[2]">
            <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
            <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.8l-3.6 3.4" />
            <path d="M2 13l3.6-3.4c.8-.8 1.8-1.2 2.8-1.2h4" />
          </svg>
        );
      default:
        return <Code className="w-12 h-12" />;
    }
  };

  return (
    <section
      id="processes"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-[#030d22]' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title matching Screenshot 5 */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-500">
            How We Work
          </span>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-1 font-display ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Our Processes
          </h2>
          <p
            className={`mt-3 text-base ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            A disciplined, transparent 4-stage engineering methodology designed for predictable on-time delivery.
          </p>
        </div>

        {/* Process Diagram: Central Circular VR graphic surrounded by 4 Step Modules matching Screenshot 5 */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Circular Image */}
          <div className="flex justify-center mb-12 lg:mb-0 lg:my-8">
            <div className="relative group">
              {/* Outer Orbit Rings */}
              <div className="absolute -inset-6 rounded-full border border-dashed border-blue-500/30 animate-spin-slow pointer-events-none" />
              <div className="absolute -inset-12 rounded-full border border-blue-500/10 pointer-events-none" />

              {/* Central VR Image with Glowing Border */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/30 relative z-10"
              >
                <img
                  src="/src/assets/images/vr_headset_process_1787988553330.jpg"
                  alt="VR Technology Process"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                {/* Glowing cyber overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />
              </motion.div>
            </div>
          </div>

          {/* 4 Process Items Grid surrounding matching Screenshot 5 layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-8">
            {PROCESS_STEPS.map((step) => {
              const isSelected = activeStep === step.number;
              return (
                <motion.div
                  key={step.number}
                  id={`process-step-${step.number}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: step.number * 0.1 }}
                  onClick={() => setActiveStep(step.number)}
                  className={`p-6 sm:p-8 rounded-2xl cursor-pointer transition-all duration-300 border flex gap-6 items-start ${
                    isSelected
                      ? 'border-blue-500 shadow-xl shadow-blue-500/15'
                      : darkMode
                      ? 'border-blue-900/30 hover:border-blue-700/50'
                      : 'border-slate-100 hover:border-slate-300'
                  } ${
                    darkMode
                      ? isSelected
                        ? 'bg-[#081b45]'
                        : 'bg-[#061536]/60'
                      : isSelected
                      ? 'bg-blue-50/70'
                      : 'bg-slate-50/80'
                  }`}
                >
                  {/* Big Step Icon matching Screenshot 5 */}
                  <div
                    className={`p-3 rounded-2xl flex-shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : darkMode
                        ? 'bg-blue-950 text-sky-400'
                        : 'bg-white text-slate-800 shadow-sm'
                    }`}
                  >
                    {renderIcon(step.iconName)}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <h3
                      className={`text-lg sm:text-xl font-extrabold tracking-tight font-display mb-2 ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-3 ${
                        darkMode ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {step.description}
                    </p>

                    {/* Deliverables tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {step.deliverables.map((item) => (
                        <span
                          key={item}
                          className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${
                            darkMode
                              ? 'bg-blue-900/40 text-sky-300 border border-blue-800/40'
                              : 'bg-blue-100/70 text-blue-700'
                          }`}
                        >
                          ✓ {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
