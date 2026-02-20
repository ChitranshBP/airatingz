import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import reviewsDashboard from '../../assets/features/reviews-dashboard.png';
import widgetImage from '../../assets/features/widget-ai-ratingz.png';
import integrationsImage from '../../assets/features/integrations.png';
import negativeFeedbackImage from '../../assets/features/negative-feedback.webp';

const { FiSend, FiCpu, FiLayout, FiShield, FiRefreshCw, FiZap, FiStar } = FiIcons;

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const cardReveal = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

/* ── Shared card base classes ───────────────────────────────── */
const cardBase =
  'relative overflow-hidden rounded-2xl border border-gray-100 bg-white ' +
  'shadow-[0_2px_16px_rgba(0,0,0,0.05)] ' +
  'hover:shadow-[0_12px_48px_rgba(31,94,107,0.10)] hover:-translate-y-0.5 ' +
  'transition-all duration-300 group';

const Features = () => {
  return (
    <section id="features" className="py-16 bg-brand-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ───────────────────────────────────── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-14"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full
              bg-white border border-gray-200/80
              shadow-[0_2px_10px_rgba(31,94,107,0.07)]
              text-sm font-semibold text-gray-600 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
            Powerful Capabilities
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-[3.5rem] font-black
              tracking-[-0.03em] text-gray-900 mb-4 leading-[1.06]"
          >
            Everything you need to<br />
            <span className="text-gradient">dominate your reputation</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-lg text-gray-500 max-w-lg leading-relaxed"
          >
            Enterprise-grade tools to collect reviews, respond instantly,
            and turn social proof into revenue.
          </motion.p>
        </motion.div>

        {/* ── Bento grid ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* ── Card 1 — Automated Review Collection (hero card) ── */}
          <motion.div
            variants={cardReveal(0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${cardBase} lg:col-span-7`}
          >
            {/* Screenshot strip */}
            <div className="relative h-80 overflow-hidden bg-brand-background border-b border-gray-100">
              <img
                src={reviewsDashboard}
                alt="Reviews Dashboard"
                className="w-full h-full object-cover object-top
                  group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 ring-1 ring-blue-200/60
                  flex items-center justify-center shrink-0">
                  <SafeIcon icon={FiSend} className="text-blue-500 text-base" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-base font-bold text-gray-900">
                      Automated Review Collection
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-100
                      text-[10px] font-bold text-blue-600 tracking-wide">
                      3× volume
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Smart triggers send requests when customers are happiest —
                    automatically, at exactly the right moment, across every channel.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Card 2 — AI Response Engine (teal accent card) ─── */}
          <motion.div
            variants={cardReveal(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-5 relative overflow-hidden rounded-2xl
              bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-accent
              border border-brand-primary/20
              shadow-[0_8px_40px_rgba(31,94,107,0.22)]
              hover:shadow-[0_16px_64px_rgba(31,94,107,0.30)] hover:-translate-y-0.5
              transition-all duration-300 group p-6 flex flex-col justify-between"
          >
            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/[0.07] rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 -left-6 w-32 h-32 bg-brand-accent/20 rounded-full blur-2xl pointer-events-none" />

            {/* Icon + text */}
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm ring-1 ring-white/20
                flex items-center justify-center mb-5">
                <SafeIcon icon={FiCpu} className="text-white text-lg" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2.5">
                AI-Powered Response Engine
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Never leave a customer hanging. Our AI drafts professional,
                on-brand replies in seconds — for every single review, on every platform.
              </p>
            </div>

            {/* Stat pills */}
            <div className="relative mt-8 flex flex-wrap gap-2">
              {['⚡ 2.3s avg response', '98% satisfaction', 'All platforms'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-white/12 backdrop-blur-sm
                    border border-white/15 text-[11px] font-semibold text-white/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* ── Card 3 — Trust Widgets ──────────────────────────── */}
          <motion.div
            variants={cardReveal(0.14)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${cardBase} lg:col-span-4`}
          >
            <div className="relative h-64 overflow-hidden bg-brand-background">
              <img
                src={widgetImage}
                alt="Trust Widget"
                className="w-full h-full object-cover object-top
                  group-hover:scale-[1.04] transition-transform duration-700"
              />
            </div>
            <div className="p-5 pt-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 ring-1 ring-emerald-200/60
                  flex items-center justify-center">
                  <SafeIcon icon={FiLayout} className="text-emerald-500 text-sm" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">Trust-Building Widgets</h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Stunning, customizable review widgets that embed anywhere and
                convert visitors into buyers.
              </p>
            </div>
          </motion.div>

          {/* ── Card 4 — Negative Feedback Shield ──────────────── */}
          <motion.div
            variants={cardReveal(0.20)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${cardBase} lg:col-span-4`}
          >
            <div className="relative h-64 overflow-hidden bg-brand-background">
              <img
                src={negativeFeedbackImage}
                alt="Feedback Shield"
                className="w-full h-full object-cover
                  group-hover:scale-[1.04] transition-transform duration-700"
              />
            </div>
            <div className="p-5 pt-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-red-50 ring-1 ring-red-200/60
                  flex items-center justify-center">
                  <SafeIcon icon={FiShield} className="text-red-500 text-sm" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">Negative Feedback Shield</h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Private funnels resolve issues before they become damaging
                public complaints — protecting your reputation 24/7.
              </p>
            </div>
          </motion.div>

          {/* ── Card 5 — Omnichannel ────────────────────────────── */}
          <motion.div
            variants={cardReveal(0.26)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`${cardBase} lg:col-span-4`}
          >
            <div className="relative h-64 overflow-hidden bg-brand-background">
              <img
                src={integrationsImage}
                alt="Omnichannel Monitoring"
                className="w-full h-full object-cover object-center
                  group-hover:scale-[1.04] transition-transform duration-700"
              />
            </div>
            <div className="p-5 pt-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 ring-1 ring-amber-200/60
                  flex items-center justify-center">
                  <SafeIcon icon={FiRefreshCw} className="text-amber-500 text-sm" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">Omnichannel Monitoring</h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Google, Facebook, Yelp, Trustpilot — manage every review
                from one beautiful, unified dashboard.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Features;
