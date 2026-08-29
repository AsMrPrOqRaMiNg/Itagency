import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  Sun,
  Moon,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Zap,
  Globe,
  Layers,
} from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode?: () => void;
  setDarkMode?: (val: boolean) => void;
  onOpenQuote: () => void;
  onReplayIntro?: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  toggleDarkMode,
  setDarkMode,
  onOpenQuote,
  onReplayIntro,
  activeSection = 'hero',
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleToggleTheme = () => {
    if (toggleDarkMode) {
      toggleDarkMode();
    } else if (setDarkMode) {
      setDarkMode(!darkMode);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    {
      name: 'Home',
      hasDropdown: true,
      id: 'hero',
      dropdownItems: [
        { label: 'Technology Agency', sub: 'Main flagship showcase', id: 'hero' },
        { label: 'Cloud & AI Innovation', sub: 'Modern next-gen solutions', id: 'services' },
        { label: 'Digital Transformation', sub: 'Full lifecycle delivery', id: 'processes' },
      ],
    },
    { name: 'About Us', hasDropdown: false, id: 'about' },
    { name: 'Services', hasDropdown: false, id: 'services' },
    { name: 'Portfolio', hasDropdown: false, id: 'portfolio' },
    {
      name: 'Blog',
      hasDropdown: true,
      id: 'blog',
      dropdownItems: [
        { label: 'Tech Insights 2025', sub: 'Trends in Cloud & Web3', id: 'portfolio' },
        { label: 'Mobile Architecture', sub: 'Native vs Cross-Platform', id: 'services' },
        { label: 'UX Design Systems', sub: 'High conversion patterns', id: 'about' },
      ],
    },
    {
      name: 'Pages',
      hasDropdown: true,
      id: 'pages',
      dropdownItems: [
        { label: 'Our 4-Step Process', sub: 'How we build solutions', id: 'processes' },
        { label: 'Pricing Plans', sub: 'Flexible investment tiers', id: 'pricing' },
        { label: 'Client Testimonials', sub: 'Verified reviews & feedback', id: 'testimonials' },
        { label: 'Company Stats', sub: '25+ Years Experience', id: 'stats' },
      ],
    },
    { name: 'Contact Us', hasDropdown: false, id: 'contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-[#030d22]/90 backdrop-blur-md border-b border-blue-900/40 shadow-xl shadow-blue-950/20 py-3.5'
            : 'bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-md py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 via-sky-500 to-cyan-400 p-[2px] shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#05112e] rounded-full flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-sky-400 group-hover:rotate-12 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="6" cy="6" r="2.5" />
                <circle cx="18" cy="18" r="2.5" />
                <circle cx="6" cy="18" r="2.5" />
                <circle cx="18" cy="6" r="2.5" />
                <path d="M8.5 6h7M6 8.5v7M18 8.5v7M8.5 18h7M8.5 8.5l7 7" />
              </svg>
            </div>
            {/* Glowing active pulse */}
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping opacity-75" />
          </div>
          <span
            className={`text-2xl font-bold tracking-tight font-display ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            IT<span className="text-blue-500">Agency</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.name)}
                onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
              >
                <button
                  id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1 cursor-pointer ${
                    isActive
                      ? 'text-blue-500 font-semibold'
                      : darkMode
                      ? 'text-slate-200 hover:text-white hover:bg-blue-900/30'
                      : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/80'
                  }`}
                >
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openDropdown === item.name ? 'rotate-180 text-blue-400' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Dropdown Menu */}
                {item.hasDropdown && (
                  <AnimatePresence>
                    {openDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.18 }}
                        className={`absolute top-full left-0 mt-1.5 w-64 rounded-xl p-2 shadow-2xl z-50 border backdrop-blur-xl ${
                          darkMode
                            ? 'bg-[#081738]/95 border-blue-800/50 shadow-blue-950/60'
                            : 'bg-white/95 border-slate-200 shadow-slate-300/50'
                        }`}
                      >
                        {item.dropdownItems?.map((dropItem) => (
                          <button
                            key={dropItem.label}
                            onClick={() => scrollToSection(dropItem.id)}
                            className={`w-full text-left p-2.5 rounded-lg transition-colors cursor-pointer flex flex-col ${
                              darkMode
                                ? 'hover:bg-blue-600/20 text-slate-200'
                                : 'hover:bg-blue-50 text-slate-800'
                            }`}
                          >
                            <span className="text-sm font-semibold flex items-center justify-between">
                              {dropItem.label}
                              <ArrowRight className="w-3 h-3 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </span>
                            <span className="text-xs text-slate-400 mt-0.5">
                              {dropItem.sub}
                            </span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3">
          {/* Replay Intro Animation Button */}
          {onReplayIntro && (
            <button
              id="replay-intro-btn"
              onClick={onReplayIntro}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
                darkMode
                  ? 'bg-blue-950/60 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-cyan-50 hover:text-cyan-600'
              }`}
              title="Replay Opening Intro Animation"
              aria-label="Replay intro animation"
            >
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
              <span className="hidden xl:inline text-[11px] uppercase tracking-wider font-mono">Intro</span>
            </button>
          )}

          {/* Get Quotes Button */}
          <motion.button
            id="navbar-get-quotes-btn"
            onClick={onOpenQuote}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 shadow-lg shadow-blue-500/25 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>Get Quotes</span>
            <Sparkles className="w-4 h-4 text-sky-200 animate-pulse" />
          </motion.button>

          {/* Dark / Light Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={handleToggleTheme}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              darkMode
                ? 'bg-blue-950/60 border-blue-800/60 text-amber-400 hover:bg-blue-900/80 shadow-md shadow-blue-900/30'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
            }`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg lg:hidden transition-colors ${
              darkMode ? 'text-slate-200 hover:bg-blue-900/40' : 'text-slate-800 hover:bg-slate-100'
            }`}
            aria-label="Open mobile navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`lg:hidden border-b overflow-hidden px-4 py-6 ${
              darkMode
                ? 'bg-[#05112e]/98 border-blue-900/60 text-white'
                : 'bg-white/98 border-slate-200 text-slate-800 shadow-xl'
            }`}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    darkMode
                      ? 'hover:bg-blue-900/40 text-slate-100'
                      : 'hover:bg-blue-50 text-slate-800'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-700/30 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full py-3 rounded-xl text-center font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/30"
                >
                  Get Quotes Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
