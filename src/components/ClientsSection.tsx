import React from 'react';
import { motion } from 'motion/react';

const clientLogos = [
  {
    name: 'LOREM IPSUM',
    type: 'circle-cut',
  },
  {
    name: 'LOREM IPSUM',
    type: 'cube-3d',
  },
  {
    name: 'LOREM IPSUM',
    type: 'hexagon',
  },
  {
    name: 'LOREM IPSUM',
    type: 'pinwheel',
  },
  {
    name: 'LOREM IPSUM',
    type: 'abstract-box',
  },
];

interface ClientsSectionProps {
  darkMode?: boolean;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({ darkMode = true }) => {
  return (
    <section
      className={`relative py-20 overflow-hidden transition-colors duration-500 ${
        darkMode ? 'bg-[#020b22] text-white' : 'bg-slate-100/80 text-slate-900'
      }`}
    >
      {/* Background Cyber Hand Layer matching Screenshot 7 */}
      {darkMode && (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-45 mix-blend-screen">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('/src/assets/images/cyber_hand_hero_1787988525708.jpg')`,
              backgroundPosition: 'center 60%',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020b22] via-[#020b22]/75 to-[#020b22]" />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title matching Screenshot 7 */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-3xl sm:text-4xl md:text-[38px] font-extrabold tracking-tight font-display ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Building Success With Great Companies
          </motion.h2>
        </div>

        {/* White Rounded Brand Logo Cards matching Screenshot 7 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {clientLogos.map((client, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.04, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)' }}
              className={`rounded-2xl p-6 sm:p-7 flex items-center justify-center gap-3 shadow-lg group cursor-pointer transition-all duration-300 min-h-[110px] ${
                darkMode
                  ? 'bg-white text-slate-900 shadow-black/20 hover:ring-2 hover:ring-cyan-400'
                  : 'bg-white text-slate-900 shadow-slate-200/80 border border-slate-200 hover:border-blue-400'
              }`}
            >
              {/* Distinct Geometric Logo Graphics matching Screenshot 7 */}
              {idx === 0 && (
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-extrabold text-xs group-hover:rotate-12 transition-transform">
                  <div className="w-4 h-4 rounded-full bg-white clip-path-half" />
                </div>
              )}

              {idx === 1 && (
                <div className="relative w-9 h-9 group-hover:rotate-45 transition-transform duration-300">
                  <div className="absolute inset-0 border-4 border-slate-900 rounded-lg rotate-45" />
                  <div className="absolute inset-2 bg-slate-900 rounded-sm rotate-45" />
                </div>
              )}

              {idx === 2 && (
                <div className="w-9 h-9 border-4 border-slate-900 rounded-md flex items-center justify-center group-hover:scale-110 transition-transform">
                  <div className="w-4 h-4 bg-slate-800" />
                </div>
              )}

              {idx === 3 && (
                <div className="w-9 h-9 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <div className="w-8 h-8 rounded-full border-4 border-slate-900 flex items-center justify-center">
                    <div className="w-3 h-3 bg-slate-900 rounded-full" />
                  </div>
                </div>
              )}

              {idx === 4 && (
                <div className="w-9 h-9 relative flex items-center justify-center group-hover:rotate-90 transition-transform duration-300">
                  <div className="w-4 h-4 bg-slate-900 absolute top-0 left-0 rounded-xs" />
                  <div className="w-4 h-4 bg-slate-400 absolute bottom-0 right-0 rounded-xs" />
                </div>
              )}

              <div className="flex flex-col select-none">
                <span className="font-extrabold text-slate-900 tracking-wider text-sm sm:text-base font-display">
                  LOREM
                </span>
                <span className="font-extrabold text-slate-900 tracking-wider text-sm sm:text-base font-display -mt-1">
                  IPSUM
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
