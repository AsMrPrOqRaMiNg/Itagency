import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRICING_PLANS } from '../data';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';

interface PricingSectionProps {
  darkMode: boolean;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  darkMode,
}) => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section
      id="pricing"
      className={`py-24 transition-colors duration-300 relative ${
        darkMode ? 'bg-[#030d22]' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header matching Screenshot 8 */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-500">
            Investment Options
          </span>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-1 font-display ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Pricing Plans
          </h2>
          <p
            className={`mt-3 text-base sm:text-lg ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Clear, simple, and flexible plans for your business.
          </p>

          {/* Billing Switch */}
          <div className="mt-6 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-slate-100 dark:bg-[#071942] border border-slate-200 dark:border-blue-900/40">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isAnnual
                  ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid matching Screenshot 8 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const calculatedPrice = isAnnual
              ? Math.round(plan.monthlyPrice * 0.8)
              : plan.monthlyPrice;
            const originalCalculated = isAnnual
              ? Math.round(plan.originalPrice * 0.8)
              : plan.originalPrice;

            return (
              <motion.div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 border ${
                  plan.isPopular
                    ? 'bg-[#05143a] text-white border-blue-500 shadow-2xl shadow-blue-900/40 ring-1 ring-blue-500/50'
                    : darkMode
                    ? 'bg-[#08183d] text-white border-blue-900/40 hover:border-blue-700/60 shadow-lg'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-blue-300 shadow-md hover:shadow-xl'
                }`}
              >
                {/* Most Popular Badge in top right matching Screenshot 8 */}
                {plan.isPopular && (
                  <div className="absolute top-6 right-6">
                    <span className="px-3.5 py-1 rounded-lg text-xs font-bold bg-white text-blue-900 shadow-md">
                      Most Popular
                    </span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <h3 className="text-2xl font-extrabold tracking-tight font-display">
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm mt-1 mb-6 ${
                      plan.isPopular || darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  {/* Pricing Display matching Screenshot 8: $37 $50 */}
                  <div className="flex items-baseline gap-3 mb-8">
                    <span className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display">
                      ${calculatedPrice}
                    </span>
                    <span
                      className={`text-2xl font-medium line-through ${
                        plan.isPopular || darkMode ? 'text-slate-400' : 'text-slate-400'
                      }`}
                    >
                      ${originalCalculated}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      / month
                    </span>
                  </div>

                  {/* Plan Badge Display */}
                  <div
                    id={`plan-tag-${plan.id}`}
                    className="w-full py-3 rounded-xl font-semibold text-center text-slate-300 bg-white/5 border border-white/10 select-none mb-8"
                  >
                    <span>{plan.name} Tier</span>
                  </div>

                  {/* Features List matching Screenshot 8 */}
                  <ul className="space-y-4 pt-2">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm">
                        {feat.included ? (
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              plan.isPopular || darkMode
                                ? 'border border-slate-300 text-white'
                                : 'border border-slate-400 text-slate-800'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-slate-400/50 dark:border-slate-600 text-slate-400 dark:text-slate-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <X className="w-3.5 h-3.5 stroke-[2]" />
                          </div>
                        )}
                        <span
                          className={`${
                            feat.included
                              ? plan.isPopular || darkMode
                                ? 'text-slate-100 font-medium'
                                : 'text-slate-800 font-medium'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
