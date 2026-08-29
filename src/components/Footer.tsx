import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
  Send,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FooterProps {
  darkMode?: boolean;
  onOpenQuote: (service?: string) => void;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode = true, onOpenQuote, onReplayIntro }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !agreed) return;

    setIsSubscribed(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.9 },
    });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className={`relative pt-20 pb-12 overflow-hidden transition-colors duration-500 ${
        darkMode
          ? 'bg-[#020b22] text-white border-t border-blue-900/40'
          : 'bg-slate-900 text-white border-t border-slate-800'
      }`}
    >
      {/* Background Cybernetic Hand Layer matching Screenshot 10 */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-screen">
        <div
          className="absolute inset-0 bg-cover bg-left md:bg-center"
          style={{
            backgroundImage: `url('/src/assets/images/cyber_hand_hero_1787988525708.jpg')`,
            backgroundPosition: 'left 20%',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020b22] via-[#020b22]/85 to-[#020b22]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 5-Column Grid matching Screenshot 10 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          {/* Column 1: Brand & Bio (Col span 3) */}
          <div className="lg:col-span-3">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <circle cx="6" cy="6" r="2" />
                  <circle cx="18" cy="18" r="2" />
                  <circle cx="6" cy="18" r="2" />
                  <circle cx="18" cy="6" r="2" />
                  <path d="M8 6h8M6 8v8M18 8v8M8 18h8" />
                </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight font-display text-white">
                IT<span className="text-blue-500">Agency</span>
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Empowering businesses with smart, innovative tech solutions. We craft high-impact web development, mobile apps, and digital services that fuel your growth and success.
            </p>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                Follow Us
              </div>
              <div className="flex items-center gap-2.5">
                {/* X */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X Twitter"
                  className="w-9 h-9 rounded-xl bg-[#091f4d] border border-blue-700/40 hover:border-sky-400 hover:bg-blue-600/40 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-xl bg-[#091f4d] border border-blue-700/40 hover:border-sky-400 hover:bg-blue-600/40 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-xl bg-[#091f4d] border border-blue-700/40 hover:border-sky-400 hover:bg-blue-600/40 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-xl bg-[#091f4d] border border-blue-700/40 hover:border-sky-400 hover:bg-blue-600/40 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation (Col span 2) matching Screenshot 10 */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-bold text-white mb-5 font-display">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {onReplayIntro && (
                <li>
                  <button
                    onClick={onReplayIntro}
                    className="hover:text-cyan-300 transition-colors text-cyan-400 font-semibold flex items-center gap-1.5"
                  >
                    <span>⚡ Replay Opening Intro</span>
                  </button>
                </li>
              )}
              <li>
                <button onClick={() => scrollTo('hero')} className="hover:text-sky-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('about')} className="hover:text-sky-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-sky-400 transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('portfolio')} className="hover:text-sky-400 transition-colors">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('stats')} className="hover:text-sky-400 transition-colors">
                  Team
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('pricing')} className="hover:text-sky-400 transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('portfolio')} className="hover:text-sky-400 transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('ITAgency Privacy Policy: Your data is strictly encrypted and protected.'); }} className="hover:text-sky-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); alert('ITAgency Terms: Standard enterprise software license agreements.'); }} className="hover:text-sky-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services (Col span 2) matching Screenshot 10 */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-bold text-white mb-5 font-display">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button onClick={() => onOpenQuote('Web Development')} className="hover:text-sky-400 transition-colors text-left">
                  Web Development
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuote('Mobile App Development')} className="hover:text-sky-400 transition-colors text-left">
                  Mobile App Development
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuote('Cloud Solutions')} className="hover:text-sky-400 transition-colors text-left">
                  Cloud Solutions
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuote('Digital Marketing')} className="hover:text-sky-400 transition-colors text-left">
                  Digital Marketing
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuote('UX/UI Design')} className="hover:text-sky-400 transition-colors text-left">
                  UI/UX Design
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuote('Data Analytics')} className="hover:text-sky-400 transition-colors text-left">
                  Data Analytics
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuote('Cybersecurity')} className="hover:text-sky-400 transition-colors text-left">
                  Cybersecurity
                </button>
              </li>
              <li>
                <button onClick={() => onOpenQuote('IT Consulting')} className="hover:text-sky-400 transition-colors text-left">
                  IT Consulting
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info (Col span 2) matching Screenshot 10 */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-bold text-white mb-5 font-display">
              Contact Info
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">ADDRESS</span>
                  <span>789 Innovation Avenue, Future Town, FT 67890</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">PHONE</span>
                  <a href="tel:+18009876543" className="hover:text-white transition-colors">
                    +1 (800) 987-6543
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">EMAIL</span>
                  <a href="mailto:hello@itagency.com" className="hover:text-white transition-colors">
                    hello@itagency.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <Clock className="w-4 h-4 text-sky-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">BUSINESS HOURS</span>
                  <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter (Col span 3) matching Screenshot 10 */}
          <div className="lg:col-span-3">
            <h4 className="text-base font-bold text-white mb-5 font-display">
              Newsletter
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              Subscribe to our newsletter for the latest tech insights and updates.
            </p>

            {isSubscribed ? (
              <div className="p-4 rounded-xl bg-blue-900/40 border border-blue-500/40 text-sky-300 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <span>Thank you! You have been subscribed successfully.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative flex items-center">
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full pl-4 pr-12 py-3 rounded-xl bg-[#091b42] border border-blue-800/60 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-sky-400"
                  />
                  <button
                    id="newsletter-submit-btn"
                    type="submit"
                    className="absolute right-1.5 p-2 rounded-lg bg-blue-500 hover:bg-sky-400 text-white transition-colors cursor-pointer shadow-md"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="rounded border-blue-700 bg-blue-950 text-blue-500 focus:ring-0 w-3.5 h-3.5"
                  />
                  <span className="text-xs text-slate-400">
                    I agree to the <span className="text-sky-400 underline">Privacy Policy</span>
                  </span>
                </label>
              </form>
            )}

            <div className="mt-8 text-xs text-slate-400">
              ITAgency © 2025. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
