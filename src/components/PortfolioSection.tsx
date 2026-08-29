import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_PROJECTS } from '../data';
import { PortfolioItem } from '../types';
import { ExternalLink, X, ArrowUpRight, CheckCircle2, Eye } from 'lucide-react';

interface PortfolioSectionProps {
  darkMode: boolean;
  onOpenQuote: (projectName?: string) => void;
}

const categories = [
  'All Projects',
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Branding',
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  darkMode,
  onOpenQuote,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className={`py-24 transition-colors duration-300 relative ${
        darkMode ? 'bg-[#020b22]' : 'bg-slate-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title matching Screenshot 6 */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-500">
            Selected Works
          </span>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-1 font-display ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Our Portfolio
          </h2>
        </div>

        {/* Filter Pills matching Screenshot 6 */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-14">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`portfolio-filter-${cat.toLowerCase().replace(/[\s/]+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'text-white bg-blue-600 shadow-md shadow-blue-500/25'
                    : darkMode
                    ? 'text-slate-300 bg-[#08183d] hover:bg-blue-900/40 border border-blue-900/40'
                    : 'text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 shadow-xs'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Projects Grid matching Screenshot 6 */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                id={`portfolio-card-${project.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -8 }}
                onClick={() => setActiveProject(project)}
                className={`group rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 flex flex-col ${
                  darkMode
                    ? 'bg-[#061536] border-blue-900/40 hover:border-blue-500/50 shadow-lg shadow-blue-950/40'
                    : 'bg-white border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/10'
                }`}
              >
                {/* Project Image Container */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Gradient & Hover Action Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <span className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-3.5 h-3.5" />
                      View Case Study
                    </span>
                  </div>
                </div>

                {/* Card Body matching Screenshot 6 */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-xl font-bold tracking-tight mb-1.5 group-hover:text-blue-500 transition-colors ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-500 font-mono">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <p
                    className={`text-xs sm:text-sm mt-3 line-clamp-2 ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-slate-200/50 dark:border-blue-900/40">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                          darkMode
                            ? 'bg-blue-950/80 text-sky-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl border ${
                darkMode
                  ? 'bg-[#08183d] border-blue-800 text-white'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/40 transition-colors z-10"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="rounded-2xl overflow-hidden h-64 sm:h-80 mb-6 bg-slate-950">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                  {activeProject.categoryLabel}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Client: {activeProject.client} ({activeProject.year})
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
                {activeProject.title}
              </h3>

              <p className="text-slate-300 text-base leading-relaxed mb-6">
                {activeProject.description}
              </p>

              {/* Key Impact Metric Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900/40 to-sky-900/30 border border-blue-700/40 mb-6 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Business Outcome & Performance Impact
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {activeProject.metrics}
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <div className="text-xs font-bold uppercase text-slate-400 mb-2">
                  Technologies Utilized
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-500/10 text-sky-300 border border-blue-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-700/40">
                <button
                  onClick={() => setActiveProject(null)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = activeProject.title;
                    setActiveProject(null);
                    onOpenQuote(title);
                  }}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/30 flex items-center gap-2"
                >
                  Build a Similar App
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
