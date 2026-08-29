import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { StatsSection } from './components/StatsSection';
import { ProcessSection } from './components/ProcessSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ClientsSection } from './components/ClientsSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { ChatWidget } from './components/ChatWidget';
import { ScrollToTop } from './components/ScrollToTop';
import { AnimatedIntro } from './components/AnimatedIntro';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('itagency_theme');
      if (saved) return saved === 'dark';
      return true; // Default to dark mode matching screenshots
    }
    return true;
  });

  const [activeSection, setActiveSection] = useState('hero');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string | undefined>();
  const [selectedPlanForQuote, setSelectedPlanForQuote] = useState<string | undefined>();

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = [
      'hero',
      'services',
      'about',
      'stats',
      'processes',
      'portfolio',
      'pricing',
      'testimonials',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ensure dark mode class on document html and persist to localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('itagency_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('itagency_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const handleOpenQuote = (serviceName?: string) => {
    setSelectedServiceForQuote(serviceName);
    setSelectedPlanForQuote(undefined);
    setIsQuoteOpen(true);
  };

  const handleSelectPlan = (planName: string, _price: number) => {
    setSelectedPlanForQuote(planName);
    setSelectedServiceForQuote(undefined);
    setIsQuoteOpen(true);
  };

  const handleExploreClick = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen font-sans ${
        darkMode ? 'dark bg-[#020b22] text-slate-100' : 'bg-slate-50 text-slate-900'
      } selection:bg-sky-500 selection:text-white transition-colors duration-300 relative`}
    >
      {/* Top Animated Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 origin-left z-[9999]"
        style={{ scaleX }}
      />

      {/* Opening Intro Animated Sequence */}
      {showIntro && (
        <AnimatedIntro
          onComplete={() => setShowIntro(false)}
          darkMode={darkMode}
        />
      )}

      {/* Top Navigation */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenQuote={() => handleOpenQuote()}
        onReplayIntro={() => setShowIntro(true)}
        activeSection={activeSection}
      />

      {/* Main Page Sections */}
      <main id="main-content" className="relative">
        {/* 1. Hero Section (Cybernetic Hand + Rotating Tech Text) */}
        <HeroSection
          darkMode={darkMode}
          onOpenQuote={() => handleOpenQuote()}
          onExploreClick={handleExploreClick}
        />

        {/* 2. Services Section (6 Cards with Web, Mobile, Cloud, SEO, UX/UI, Data) */}
        <ServicesSection
          darkMode={darkMode}
          onOpenQuote={(srv) => handleOpenQuote(srv)}
        />

        {/* 3. About Section (Company Story, Progress Bars & Visual Screen Tech) */}
        <AboutSection
          darkMode={darkMode}
          onOpenQuote={() => handleOpenQuote()}
        />

        {/* 4. Stats Section (25 Years Experience & 3 Glowing Stat Metrics) */}
        <StatsSection
          darkMode={darkMode}
          onExploreClick={handleExploreClick}
        />

        {/* 5. Process Section (VR Central Hub + 4-Step Methodology) */}
        <ProcessSection darkMode={darkMode} />

        {/* 6. Portfolio Section (Filterable Showcase & Case Study Modals) */}
        <PortfolioSection
          darkMode={darkMode}
          onOpenQuote={(proj) => handleOpenQuote(proj)}
        />

        {/* 7. Clients Section (Brand Partner Grid) */}
        <ClientsSection darkMode={darkMode} />

        {/* 8. Pricing Section (Basic $37, Pro $57, Enterprise $77 Plans) */}
        <PricingSection
          darkMode={darkMode}
        />

        {/* 9. Testimonials Section (3 Client Quote Cards with Carousel) */}
        <TestimonialsSection darkMode={darkMode} />
      </main>

      {/* 10. Footer Section (5-Column Layout & Newsletter) */}
      <Footer
        darkMode={darkMode}
        onOpenQuote={(srv) => handleOpenQuote(srv)}
        onReplayIntro={() => setShowIntro(true)}
      />

      {/* Floating Interactive Features */}
      <QuoteModal
        isOpen={isQuoteOpen}
        darkMode={darkMode}
        onClose={() => setIsQuoteOpen(false)}
        initialService={selectedServiceForQuote}
        initialPlan={selectedPlanForQuote}
      />

      <ChatWidget
        darkMode={darkMode}
        onOpenQuote={(srv) => handleOpenQuote(srv)}
      />
      <ScrollToTop darkMode={darkMode} />
    </div>
  );
}

