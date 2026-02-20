import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import Button from '../ui/Button';

const { FiCheck, FiArrowRight, FiZap } = FiIcons;

const Pricing = () => {
  const plans = [
    { name: "Starter Spark", price: "999", desc: "Perfect for local businesses.", features: ["250 invites", "2 team seats", "Basic analytics"], cta: "Start Free Trial", recommended: false },
    { name: "Growth Gravity", price: "1,999", desc: "Our most popular scaling plan.", features: ["1000 invites", "5 team seats", "Priority support"], cta: "Start Free Trial", recommended: true },
    { name: "Pro Pulse", price: "2,999", desc: "Advanced features for brands.", features: ["2500 invites", "10 team seats", "AI responses"], cta: "Start Free Trial", recommended: false }
  ];

  return (
    <section id="pricing" className="py-12 bg-brand-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-brand-secondary font-black tracking-[0.2em] uppercase text-[10px] mb-3 block">Pricing Plans</span>
          <h2 className="text-3xl md:text-5xl font-black text-brand-text mb-4">Choose your growth speed</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`relative p-6 rounded-xl border flex flex-col h-full bg-white transition-all duration-300 ${plan.recommended ? 'border-brand-primary shadow-premium ring-4 ring-brand-primary/5 z-10' : 'border-brand-border shadow-sm'}`}>
              {plan.recommended && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[9px] font-black tracking-widest px-4 py-1 rounded-full uppercase">Most Popular</div>}
              <div className="mb-6">
                <h3 className="text-lg font-black text-brand-text mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-black text-brand-primary">₹{plan.price}</span>
                  <span className="text-brand-muted font-bold text-xs">/mo</span>
                </div>
                <p className="text-xs text-brand-muted font-bold leading-relaxed">{plan.desc}</p>
              </div>
              <div className="space-y-3 mb-8 flex-grow">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-2 text-xs font-bold text-brand-text">
                    <SafeIcon icon={FiCheck} className="text-brand-primary stroke-[3px]" /> {f}
                  </div>
                ))}
              </div>
              <Button variant={plan.recommended ? 'primary' : 'secondary'} className="w-full py-3 text-sm">
                {plan.cta} <SafeIcon icon={FiArrowRight} />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;