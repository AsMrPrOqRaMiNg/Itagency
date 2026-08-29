import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Calculator,
  Send,
  Cpu,
  Zap,
  Code2,
  Smartphone,
  Cloud,
  PenTool,
  TrendingUp,
  Database,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuoteModalProps {
  isOpen: boolean;
  darkMode?: boolean;
  onClose: () => void;
  initialService?: string;
  initialPlan?: string;
}

const serviceOptions = [
  {
    id: 'web',
    name: 'Web Development',
    baseCost: 1500,
    icon: Code2,
    color: 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400',
    activeClass: 'bg-cyan-500/20 border-cyan-400 text-cyan-300 ring-2 ring-cyan-400/30',
  },
  {
    id: 'mobile',
    name: 'Mobile App (iOS & Android)',
    baseCost: 2400,
    icon: Smartphone,
    color: 'border-purple-500/50 bg-purple-500/10 text-purple-400',
    activeClass: 'bg-purple-500/20 border-purple-400 text-purple-300 ring-2 ring-purple-400/30',
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps Setup',
    baseCost: 1200,
    icon: Cloud,
    color: 'border-amber-500/50 bg-amber-500/10 text-amber-400',
    activeClass: 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400/30',
  },
  {
    id: 'uiux',
    name: 'UX/UI Design System',
    baseCost: 900,
    icon: PenTool,
    color: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400',
    activeClass: 'bg-emerald-500/20 border-emerald-400 text-emerald-300 ring-2 ring-emerald-400/30',
  },
  {
    id: 'marketing',
    name: 'Digital Marketing & SEO',
    baseCost: 800,
    icon: TrendingUp,
    color: 'border-rose-500/50 bg-rose-500/10 text-rose-400',
    activeClass: 'bg-rose-500/20 border-rose-400 text-rose-300 ring-2 ring-rose-400/30',
  },
  {
    id: 'analytics',
    name: 'Data Analytics & AI',
    baseCost: 1800,
    icon: Database,
    color: 'border-violet-500/50 bg-violet-500/10 text-violet-400',
    activeClass: 'bg-violet-500/20 border-violet-400 text-violet-300 ring-2 ring-violet-400/30',
  },
];

const budgetRanges = [
  { label: '<$2,000 (Startup MVP)', tier: 'MVP', color: 'text-cyan-400' },
  { label: '$2,000 - $5,000 (Growth Phase)', tier: 'Growth', color: 'text-blue-400' },
  { label: '$5,000 - $15,000 (Enterprise Scale)', tier: 'Scale', color: 'text-purple-400' },
  { label: '$15,000+ (Custom Ecosystem)', tier: 'Enterprise', color: 'text-amber-400' },
];

const timelines = ['Within 2-4 Weeks', '1-2 Months', '3+ Months', 'Flexible'];

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  darkMode = true,
  onClose,
  initialService,
  initialPlan,
}) => {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : ['Web Development']
  );
  const [selectedBudget, setSelectedBudget] = useState(budgetRanges[1].label);
  const [selectedTimeline, setSelectedTimeline] = useState(timelines[1]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectBrief, setProjectBrief] = useState(
    initialPlan ? `Interested in ${initialPlan} plan.` : ''
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleService = (name: string) => {
    if (selectedServices.includes(name)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== name));
      }
    } else {
      setSelectedServices([...selectedServices, name]);
    }
  };

  const calculatedEstimate = selectedServices.reduce((acc, currName) => {
    const item = serviceOptions.find((s) => s.name === currName);
    return acc + (item ? item.baseCost : 1000);
  }, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setStep(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 25 }}
        className={`relative w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 border ${
          darkMode
            ? 'bg-[#051336] border-cyan-500/30 text-white shadow-cyan-950/80'
            : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
        }`}
      >
        {/* Top Complex Futuristic Hero Visual Banner */}
        <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-950 flex items-center justify-between p-6 sm:p-8">
          {/* Detailed 3D AI Matrix Background Graphic */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-65 mix-blend-screen transform scale-105"
            style={{
              backgroundImage: `url('/src/assets/images/quote_ai_matrix_1787990170740.jpg')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051336] via-[#051336]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051336] via-transparent to-transparent" />

          {/* Banner Content */}
          <div className="relative z-10 max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
              <span>Smart AI Cost Estimator</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Get Project Quote
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Custom proposal generated with guaranteed delivery milestones & SLA.
            </p>
          </div>

          {/* Holographic Badge in top right */}
          <div className="hidden sm:flex relative z-10 flex-col items-end">
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-right">
              <span className="text-[10px] uppercase font-bold text-cyan-300 block">
                Calculated Range
              </span>
              <span className="text-xl font-mono font-extrabold text-white">
                ${calculatedEstimate.toLocaleString()} - ${(calculatedEstimate * 1.35).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full text-slate-300 hover:text-white bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {!isSubmitted ? (
            <div>
              {/* Stepper Indicator with Multi-Color Line */}
              <div className="flex items-center justify-between gap-3 mb-6">
                {[
                  { stepNum: 1, title: 'Services' },
                  { stepNum: 2, title: 'Scope & Budget' },
                  { stepNum: 3, title: 'Contact' },
                ].map((s) => (
                  <div key={s.stepNum} className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {s.title}
                      </span>
                      <span
                        className={`text-xs font-mono font-bold ${
                          step >= s.stepNum ? 'text-cyan-400' : 'text-slate-500'
                        }`}
                      >
                        0{s.stepNum}
                      </span>
                    </div>
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        step >= s.stepNum
                          ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500'
                          : darkMode
                          ? 'bg-slate-800'
                          : 'bg-slate-200'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-cyan-400" />
                        Select Required Services ({selectedServices.length} selected)
                      </h4>
                      <span className="text-xs text-slate-400">Click multiple to bundle</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {serviceOptions.map((srv) => {
                        const active = selectedServices.includes(srv.name);
                        const Icon = srv.icon;

                        return (
                          <motion.button
                            key={srv.id}
                            type="button"
                            onClick={() => toggleService(srv.name)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between cursor-pointer ${
                              active
                                ? srv.activeClass
                                : darkMode
                                ? 'bg-[#08183d]/70 border-blue-900/40 text-slate-300 hover:border-slate-600'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`p-2 rounded-xl border ${
                                  active
                                    ? 'bg-white text-slate-900'
                                    : 'bg-white/5 border-slate-700/50 text-slate-300'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-sm font-semibold block">{srv.name}</span>
                                <span className="text-[11px] text-slate-400 font-mono">
                                  From ${srv.baseCost.toLocaleString()}
                                </span>
                              </div>
                            </div>
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-colors ${
                                active
                                  ? 'bg-cyan-400 text-slate-950 font-extrabold shadow-md shadow-cyan-400/50'
                                  : 'border border-slate-600 text-transparent'
                              }`}
                            >
                              ✓
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Estimated Live Price Meter with Multi-Color Visual Glow */}
                    <div
                      className={`mt-6 p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        darkMode
                          ? 'bg-[#030e26] border-cyan-500/30 shadow-inner'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="p-3 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-md">
                          <Cpu className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider">
                            Estimated Investment
                          </span>
                          <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 font-mono">
                            ${calculatedEstimate.toLocaleString()} - ${(calculatedEstimate * 1.35).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-xs text-slate-400 space-y-0.5 sm:text-right">
                        <div>✓ Includes System Architecture</div>
                        <div>✓ Full Source Code & 12M SLA</div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <motion.button
                        type="button"
                        onClick={() => setStep(2)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-7 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/25 cursor-pointer"
                      >
                        <span>Continue to Scope</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      Step 2: Project Scope & Budget
                    </h4>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-2">
                        Target Budget Range
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {budgetRanges.map((b) => (
                          <motion.button
                            key={b.label}
                            type="button"
                            onClick={() => setSelectedBudget(b.label)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                              selectedBudget === b.label
                                ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-cyan-400 text-white ring-2 ring-cyan-400/20'
                                : darkMode
                                ? 'bg-[#08183d]/60 border-blue-900/40 text-slate-300 hover:border-slate-600'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400'
                            }`}
                          >
                            <span className="text-xs sm:text-sm font-semibold">{b.label}</span>
                            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white/10 ${b.color}`}>
                              {b.tier}
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-2">
                        Estimated Timeline
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {timelines.map((t) => (
                          <motion.button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTimeline(t)}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-3 rounded-2xl text-center text-xs font-bold border transition-all cursor-pointer ${
                              selectedTimeline === t
                                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 ring-2 ring-cyan-400/20'
                                : darkMode
                                ? 'bg-[#08183d]/60 border-blue-900/40 text-slate-300 hover:border-slate-600'
                                : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            {t}
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white"
                      >
                        Back
                      </button>
                      <motion.button
                        type="button"
                        onClick={() => setStep(3)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-7 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/25 cursor-pointer"
                      >
                        <span>Contact Information</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      Step 3: Contact & Project Specifics
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-slate-300 block mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Alex Morgan"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className={`w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none transition-all ${
                            darkMode
                              ? 'bg-[#08183d] border border-blue-900 text-white focus:border-cyan-400'
                              : 'bg-slate-50 border border-slate-300 text-slate-900 focus:border-blue-500'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="text-xs text-slate-300 block mb-1">Work Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="alex@enterprise.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none transition-all ${
                            darkMode
                              ? 'bg-[#08183d] border border-blue-900 text-white focus:border-cyan-400'
                              : 'bg-slate-50 border border-slate-300 text-slate-900 focus:border-blue-500'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-300 block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none transition-all ${
                          darkMode
                            ? 'bg-[#08183d] border border-blue-900 text-white focus:border-cyan-400'
                            : 'bg-slate-50 border border-slate-300 text-slate-900 focus:border-blue-500'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="text-xs text-slate-300 block mb-1">Project Brief / Key Goals</label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about the project requirements, integrations, or specific goals..."
                        value={projectBrief}
                        onChange={(e) => setProjectBrief(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none resize-none transition-all ${
                          darkMode
                            ? 'bg-[#08183d] border border-blue-900 text-white focus:border-cyan-400'
                            : 'bg-slate-50 border border-slate-300 text-slate-900 focus:border-blue-500'
                        }`}
                      />
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white"
                      >
                        Back
                      </button>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.04, boxShadow: '0 12px 30px -5px rgba(6, 182, 212, 0.5)' }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-xl shadow-cyan-500/30 flex items-center gap-2.5 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Quote Request</span>
                      </motion.button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-500 to-cyan-500 text-white flex items-center justify-center mx-auto mb-5 shadow-xl shadow-emerald-500/30">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-3xl font-extrabold text-white mb-2 font-display">
                Quote Request Received!
              </h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
                Thank you, <strong className="text-white">{fullName || 'there'}</strong>. Our senior solutions architect will review your project requirements and reach out within 2 business hours at <strong className="text-cyan-400">{email}</strong>.
              </p>

              <div
                className={`p-5 rounded-2xl border max-w-md mx-auto mb-8 text-left text-xs space-y-2 ${
                  darkMode
                    ? 'bg-[#040e26] border-cyan-500/30 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex justify-between">
                  <span className="text-slate-400">Selected Services:</span>
                  <span className="font-bold text-cyan-300">{selectedServices.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Timeline:</span>
                  <span className="font-bold">{selectedTimeline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Budget:</span>
                  <span className="font-bold text-emerald-400">{selectedBudget}</span>
                </div>
              </div>

              <button
                onClick={resetForm}
                className="px-8 py-3.5 rounded-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white transition-all shadow-lg shadow-cyan-500/30 cursor-pointer"
              >
                Back to Website
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

