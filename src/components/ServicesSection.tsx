import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';
import {
  Code2,
  Smartphone,
  Cloud,
  TrendingUp,
  PenTool,
  Database,
  ArrowRight,
  CheckCircle2,
  X,
  Sparkles,
  Layers,
  Zap,
} from 'lucide-react';

interface ServicesSectionProps {
  darkMode: boolean;
  onOpenQuote: (serviceName?: string) => void;
}

const serviceColorConfigs: Record<
  string,
  {
    gradient: string;
    border: string;
    text: string;
    glow: string;
    tagBg: string;
    iconBg: string;
  }
> = {
  'web-dev': {
    gradient: 'from-cyan-500 to-blue-600',
    border: 'hover:border-cyan-400 group-hover:shadow-cyan-500/20',
    text: 'text-cyan-400',
    glow: 'bg-cyan-500/10',
    tagBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    iconBg: 'bg-cyan-500/10 text-cyan-400 group-hover:bg-gradient-to-tr group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white',
  },
  'mobile-app': {
    gradient: 'from-indigo-500 to-purple-600',
    border: 'hover:border-purple-400 group-hover:shadow-purple-500/20',
    text: 'text-purple-400',
    glow: 'bg-purple-500/10',
    tagBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    iconBg: 'bg-purple-500/10 text-purple-400 group-hover:bg-gradient-to-tr group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white',
  },
  'cloud-solutions': {
    gradient: 'from-amber-500 to-orange-600',
    border: 'hover:border-amber-400 group-hover:shadow-amber-500/20',
    text: 'text-amber-400',
    glow: 'bg-amber-500/10',
    tagBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    iconBg: 'bg-amber-500/10 text-amber-400 group-hover:bg-gradient-to-tr group-hover:from-amber-500 group-hover:to-orange-600 group-hover:text-white',
  },
  'digital-marketing': {
    gradient: 'from-rose-500 to-pink-600',
    border: 'hover:border-pink-400 group-hover:shadow-pink-500/20',
    text: 'text-pink-400',
    glow: 'bg-pink-500/10',
    tagBg: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    iconBg: 'bg-pink-500/10 text-pink-400 group-hover:bg-gradient-to-tr group-hover:from-rose-500 group-hover:to-pink-600 group-hover:text-white',
  },
  'ui-ux': {
    gradient: 'from-emerald-500 to-teal-600',
    border: 'hover:border-emerald-400 group-hover:shadow-emerald-500/20',
    text: 'text-emerald-400',
    glow: 'bg-emerald-500/10',
    tagBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    iconBg: 'bg-emerald-500/10 text-emerald-400 group-hover:bg-gradient-to-tr group-hover:from-emerald-500 group-hover:to-teal-600 group-hover:text-white',
  },
  'data-analytics': {
    gradient: 'from-violet-500 to-fuchsia-600',
    border: 'hover:border-violet-400 group-hover:shadow-violet-500/20',
    text: 'text-violet-400',
    glow: 'bg-violet-500/10',
    tagBg: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    iconBg: 'bg-violet-500/10 text-violet-400 group-hover:bg-gradient-to-tr group-hover:from-violet-500 group-hover:to-fuchsia-600 group-hover:text-white',
  },
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  darkMode,
  onOpenQuote,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Map icon names to custom SVG/Lucide components
  const renderIcon = (iconName: string, serviceId: string) => {
    const config = serviceColorConfigs[serviceId] || serviceColorConfigs['web-dev'];

    switch (iconName) {
      case 'Code2':
        return (
          <div className={`relative p-3.5 rounded-2xl ${config.iconBg} transition-all duration-300 shadow-md`}>
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 stroke-current fill-none stroke-[2.5]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="6" width="40" height="26" rx="4" />
              <path d="M16 16l-5 5 5 5" />
              <path d="M32 16l5 5-5 5" />
              <path d="M24 32v8" />
              <path d="M14 40h20" />
            </svg>
          </div>
        );
      case 'Smartphone':
        return (
          <div className={`relative p-3.5 rounded-2xl ${config.iconBg} transition-all duration-300 shadow-md`}>
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 stroke-current fill-none stroke-[2.5]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="12" y="4" width="24" height="40" rx="4" />
              <line x1="20" y1="36" x2="28" y2="36" />
              <line x1="22" y1="10" x2="26" y2="10" />
            </svg>
          </div>
        );
      case 'Cloud':
        return (
          <div className={`relative p-3.5 rounded-2xl ${config.iconBg} transition-all duration-300 shadow-md`}>
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 stroke-current fill-none stroke-[2.5]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M34 32h3a7 7 0 0 0 0-14c-.6 0-1.2.1-1.8.2A10 10 0 0 0 16 16a8 8 0 0 0-5 14h3" />
              <line x1="18" y1="32" x2="18" y2="42" />
              <line x1="24" y1="32" x2="24" y2="42" />
              <line x1="30" y1="32" x2="30" y2="42" />
              <circle cx="18" cy="42" r="2" />
              <circle cx="24" cy="42" r="2" />
              <circle cx="30" cy="42" r="2" />
            </svg>
          </div>
        );
      case 'TrendingUp':
        return (
          <div className={`relative p-3.5 rounded-2xl ${config.iconBg} transition-all duration-300 shadow-md`}>
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 stroke-current fill-none stroke-[2.5]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="6" width="40" height="26" rx="4" />
              <text
                x="14"
                y="24"
                className="font-bold text-[11px] fill-current stroke-none font-sans"
              >
                SEO
              </text>
              <path d="M24 32v8" />
              <path d="M14 40h20" />
            </svg>
          </div>
        );
      case 'PenTool':
        return (
          <div className={`relative p-3.5 rounded-2xl ${config.iconBg} transition-all duration-300 shadow-md`}>
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 stroke-current fill-none stroke-[2.5]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="6" y="28" width="8" height="8" rx="1.5" />
              <rect x="34" y="28" width="8" height="8" rx="1.5" />
              <rect x="20" y="10" width="8" height="8" rx="1.5" />
              <path d="M10 28c0-10 6-14 14-14s14 4 14 14" />
            </svg>
          </div>
        );
      case 'Database':
        return (
          <div className={`relative p-3.5 rounded-2xl ${config.iconBg} transition-all duration-300 shadow-md`}>
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 stroke-current fill-none stroke-[2.5]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <ellipse cx="24" cy="10" rx="16" ry="6" />
              <path d="M8 10v12c0 3.3 7.2 6 16 6s16-2.7 16-6V10" />
              <path d="M8 22v12c0 3.3 7.2 6 16 6s16-2.7 16-6V22" />
            </svg>
          </div>
        );
      default:
        return <Code2 className="w-10 h-10 text-cyan-400" />;
    }
  };

  return (
    <section
      id="services"
      className={`py-24 transition-colors duration-300 relative ${
        darkMode ? 'bg-[#030d22]' : 'bg-slate-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Full-Spectrum Capabilities</span>
            </div>
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                Services
              </span>
            </h2>
          </div>

          <motion.button
            id="see-services-header-btn"
            onClick={() => setSelectedService(SERVICES[0])}
            whileHover={{ scale: 1.04, boxShadow: '0 10px 25px -5px rgba(6, 182, 212, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="self-start sm:self-auto px-7 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all shadow-md shadow-blue-500/25 flex items-center gap-2 cursor-pointer"
          >
            <span>Explore All</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* 6 Multi-Colored Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const config = serviceColorConfigs[service.id] || serviceColorConfigs['web-dev'];

            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedService(service)}
                className={`group p-8 sm:p-9 rounded-3xl transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between border ${
                  darkMode
                    ? `bg-[#081738]/85 border-blue-900/40 ${config.border} shadow-xl shadow-blue-950/40`
                    : `bg-white border-slate-100 ${config.border} shadow-sm hover:shadow-2xl`
                }`}
              >
                {/* Multi-Color Ambient Glow Behind Card */}
                <div
                  className={`absolute top-0 right-0 w-36 h-36 ${config.glow} rounded-full blur-3xl group-hover:scale-150 transition-all duration-500 pointer-events-none`}
                />

                <div>
                  {/* Top Bar with Category Badge & Number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-3 py-1 rounded-lg border text-xs font-bold uppercase tracking-wider ${config.tagBg}`}>
                      {service.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">0{index + 1}</span>
                  </div>

                  {/* Icon Container */}
                  <div className="mb-6 flex items-center justify-center">
                    {renderIcon(service.iconName, service.id)}
                  </div>

                  {/* Service Title */}
                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-tight mb-3 text-center transition-colors ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    } group-hover:${config.text}`}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-sm sm:text-base leading-relaxed text-center ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Bottom Card Action */}
                <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-blue-900/40 flex items-center justify-between">
                  <span className={`text-xs font-bold ${config.text} group-hover:translate-x-1 transition-transform flex items-center gap-1.5`}>
                    Learn Capabilities
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="w-2 h-2 rounded-full bg-slate-600 group-hover:bg-cyan-400 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal with Multi-Color Aesthetics */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.2 }}
              className={`relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 overflow-hidden shadow-2xl border ${
                darkMode
                  ? 'bg-[#08183d] border-blue-800 text-white shadow-blue-950/80'
                  : 'bg-white border-slate-200 text-slate-900 shadow-xl'
              }`}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/40 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-4 mb-4">
                {renderIcon(selectedService.iconName, selectedService.id)}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    {selectedService.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-300 mb-6 leading-relaxed">
                {selectedService.description}
              </p>

              <div className="space-y-4 mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  Key Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-4 rounded-2xl mb-6 ${darkMode ? 'bg-[#040e26] border border-blue-900/60' : 'bg-slate-100'}`}>
                <h5 className="text-xs font-bold uppercase text-slate-400 mb-1">
                  Deliverable Package
                </h5>
                <p className="text-sm text-slate-300 font-medium">
                  {selectedService.deliverables}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const name = selectedService.title;
                    setSelectedService(null);
                    onOpenQuote(name);
                  }}
                  className="px-7 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2 cursor-pointer"
                >
                  <span>Request Quote for this Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

