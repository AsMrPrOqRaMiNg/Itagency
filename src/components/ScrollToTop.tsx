import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';

interface ScrollToTopProps {
  darkMode?: boolean;
}

export const ScrollToTop: React.FC<ScrollToTopProps> = ({ darkMode = true }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="scroll-to-top-btn"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, backgroundColor: '#2563eb' }}
          whileTap={{ scale: 0.95 }}
          className={`fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full text-white shadow-xl flex items-center justify-center cursor-pointer backdrop-blur-sm transition-all ${
            darkMode
              ? 'bg-blue-600/90 shadow-blue-900/50 border border-blue-400/40'
              : 'bg-blue-600 text-white shadow-blue-300 border border-blue-300'
          }`}
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5 stroke-[2.5]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
