import React, { useState } from 'react';
import { Check, X, Shield, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import CheckoutModal from './CheckoutModal';

const plans = [
  {
    name: 'Basic Plan',
    price: { monthly: 0, yearly: 0 },
    description: 'Perfect for students exploring options.',
    features: [
      { name: 'Basic AI Career Test', included: true },
      { name: 'Top 5 Course Recommendations', included: true },
      { name: 'Chatbot Access (Limited)', included: true },
      { name: 'Full Skill Assessment', included: false },
      { name: '1-on-1 Human Expert Call', included: false },
    ],
    highlight: false,
    cta: 'Start for Free'
  },
  {
    name: 'Pro Plan',
    price: { monthly: 29, yearly: 290 },
    description: 'Detailed analysis for serious career planners.',
    features: [
      { name: 'Advanced AI Career Test', included: true },
      { name: 'Unlimited Course Recommendations', included: true },
      { name: 'Priority Chatbot Access', included: true },
      { name: 'Full Skill Assessment', included: true },
      { name: '1-on-1 Human Expert Call', included: false },
    ],
    highlight: true,
    cta: 'Subscribe Pro'
  },
  {
    name: 'Premium Plan',
    price: { monthly: 99, yearly: 990 },
    description: 'Full ecosystem access with mentor support.',
    features: [
      { name: 'Advanced AI Career Test', included: true },
      { name: 'Unlimited Course Recommendations', included: true },
      { name: 'Priority Chatbot Access', included: true },
      { name: 'Full Skill Assessment', included: true },
      { name: '1-on-1 Human Expert Call (Monthly)', included: true },
    ],
    highlight: false,
    cta: 'Subscribe Premium'
  }
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState(null);

  const handleSubscribe = (plan) => {
    if (plan.price.monthly === 0) {
      alert("Basic Plan Selected! Account created.");
      return;
    }
    setCheckoutPlan({
      name: plan.name,
      price: isYearly ? plan.price.yearly : plan.price.monthly,
      period: isYearly ? 'year' : 'month'
    });
  };

  return (
    <section id="pricing" className="relative section-padding py-24">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-brand-500/10 rounded-[100%] blur-[120px] pointer-events-none" />
      
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h2 className="subhead">Simple Pricing</h2>
        <h3 className="text-3xl md:text-5xl font-bold">Invest in Your <span className="text-gradient">Future</span></h3>
        <p className="text-gray-400 text-lg">
          Choose the plan that best fits your career stage. Upgrade, downgrade, or cancel anytime.
        </p>
        
        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mt-8 pt-4">
          <span className={`text-sm font-medium ${!isYearly ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-7 rounded-full bg-dark-border border border-gray-600 relative overflow-hidden transition-colors"
          >
            <span 
              className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-brand-500 transition-all duration-300 shadow-[0_0_10px_rgba(20,184,166,0.6)] ${
                isYearly ? 'left-8' : 'left-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium flex items-center gap-1.5 ${isYearly ? 'text-white' : 'text-gray-400'}`}>
            Yearly
            <span className="px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-400 text-[10px] font-bold uppercase tracking-wider">Save 20%</span>
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
        {plans.map((plan, idx) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className={`glass-card p-8 flex flex-col relative transition-transform duration-300 hover:-translate-y-2 ${
              plan.highlight 
                ? 'border-brand-500 shadow-[0_0_40px_rgba(20,184,166,0.15)] md:-translate-y-4 md:hover:-translate-y-6 z-10 bg-dark-card/90' 
                : 'border-dark-border/50'
            }`}
          >
            {plan.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-brand-500/30">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </span>
              </div>
            )}
            
            <div className="mb-6">
              <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
              <p className="text-gray-400 text-sm h-10">{plan.description}</p>
            </div>
            
            <div className="mb-8 flex items-end gap-1">
              <span className="text-4xl font-bold text-white">
                ${isYearly ? plan.price.yearly : plan.price.monthly}
              </span>
              <span className="text-gray-400 text-sm mb-1">/{isYearly ? 'yr' : 'mo'}</span>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-start gap-3">
                  {feature.included ? (
                    <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                  ) : (
                    <X className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                  )}
                  <span className={`text-sm ${feature.included ? 'text-gray-300' : 'text-gray-500'}`}>
                    {feature.name}
                  </span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(plan)}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                plan.highlight 
                  ? 'bg-brand-600 text-white hover:bg-brand-500 shadow-lg shadow-brand-500/25' 
                  : 'bg-dark border border-dark-border text-white hover:border-brand-500 hover:text-brand-400'
              }`}
            >
              {plan.cta}
            </button>
            
            {plan.highlight && (
              <p className="text-center mt-3 text-xs text-gray-500 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" /> 7-Day Money Back Guarantee
              </p>
            )}
          </motion.div>
        ))}
      </div>

      <CheckoutModal 
        isOpen={!!checkoutPlan} 
        onClose={() => setCheckoutPlan(null)} 
        plan={checkoutPlan} 
      />
    </section>
  );
}
