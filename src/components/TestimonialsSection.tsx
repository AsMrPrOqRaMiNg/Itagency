import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialsSectionProps {
  darkMode?: boolean;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  darkMode = true,
}) => {
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const displayedTestimonials = filterRating
    ? TESTIMONIALS.filter((t) => t.rating >= filterRating)
    : TESTIMONIALS;

  return (
    <section
      id="testimonials"
      className={`relative py-24 overflow-hidden transition-colors duration-500 ${
        darkMode ? 'bg-[#020b22] text-white' : 'bg-slate-100/90 text-slate-900'
      }`}
    >
      {/* Background Graphic with Cyber Hand overlay matching Screenshot 9 */}
      {darkMode && (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('/src/assets/images/cyber_hand_hero_1787988525708.jpg')`,
              backgroundPosition: 'center 45%',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020b22] via-[#020b22]/70 to-[#020b22]" />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title matching Screenshot 9 */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-2 block">
            Client Endorsements
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display mb-3 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Testimonials
          </motion.h2>
          <p
            className={`text-base sm:text-lg ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Trusted feedback from companies and partners who believe in our quality.
          </p>
        </div>

        {/* 3 White Testimonial Cards matching Screenshot 9 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayedTestimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{
                y: -8,
                boxShadow: '0 25px 35px -10px rgba(0, 0, 0, 0.25)',
              }}
              className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 relative group cursor-pointer ${
                darkMode
                  ? 'bg-white text-slate-900 shadow-2xl shadow-black/40 hover:ring-2 hover:ring-sky-400'
                  : 'bg-white text-slate-900 shadow-xl shadow-slate-200 border border-slate-200 hover:border-blue-400'
              }`}
            >
              <div>
                {/* Big Blue Outline Double Quote Icon matching Screenshot 9 */}
                <div className="mb-6 flex items-center justify-between">
                  <svg
                    viewBox="0 0 40 32"
                    className="w-10 h-8 stroke-blue-500 fill-none stroke-[2.5] group-hover:scale-110 transition-transform"
                  >
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 8 4 16 12 18M34 2c-5.523 0-10 4.477-10 10 0 8 4 16 12 18" />
                  </svg>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-600">
                    Verified Review
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info Bar matching Screenshot 9 */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-slate-200 shadow-sm group-hover:border-blue-500 transition-colors"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base leading-tight font-display">
                    {t.author}
                  </h4>
                  <p className="text-xs font-semibold text-blue-600 mb-1">
                    {t.role}
                  </p>

                  {/* 5 Golden Rating Stars matching Screenshot 9 */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-3.5 h-3.5 fill-current text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
