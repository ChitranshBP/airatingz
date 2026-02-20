import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import dashboardImage from '../../assets/features/main-dash-ai-ratings.png';

const { FiArrowRight, FiPlay, FiStar, FiTrendingUp } = FiIcons;

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = () => {
  return (
    <section className="relative pt-20 pb-0 lg:pt-28 overflow-hidden bg-brand-background">

      {/* ── Background layers ───────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none -z-10">

        {/* Very subtle noise grain for tactile feel */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '180px 180px',
          }}
        />

        {/* Dot grid — very faint */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(31,94,107,0.6) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Teal radial glow — top center, very soft */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-primary/8 rounded-full blur-[140px]" />

        {/* Left soft accent */}
        <div className="absolute top-[30%] left-[-5%] w-[350px] h-[350px] bg-brand-accent/8 rounded-full blur-[100px]" />

        {/* Right soft accent */}
        <div className="absolute top-[20%] right-[-5%] w-[300px] h-[300px] bg-brand-secondary/6 rounded-full blur-[100px]" />

        {/* Bottom fade to white (SocialProof section) */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-white" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >

          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full
              bg-white border border-gray-200/80
              shadow-[0_2px_12px_rgba(31,94,107,0.08)]
              text-sm font-semibold text-gray-600 mb-8"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-brand-primary/10">
              <SafeIcon icon={FiStar} className="text-brand-primary text-xs" />
            </span>
            <span className="w-px h-4 bg-gray-200" />
            <span>AI-Powered Reputation Management</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-[5.75rem] font-black
              tracking-[-0.03em] text-gray-900 mb-6 leading-[1.04]"
          >
            Turn reviews into
            <br />
            <span className="text-gradient">unfair growth</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-gray-500 mb-10 max-w-[480px] leading-relaxed"
          >
            Automate requests, analyze sentiment instantly, and grow your
            revenue with every 5-star rating.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 mb-10">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2
                px-8 py-3.5 rounded-xl
                bg-brand-primary text-white text-base font-bold
                shadow-[0_4px_20px_rgba(31,94,107,0.30)]
                hover:bg-brand-secondary transition-colors duration-200"
            >
              Start for free
              <SafeIcon icon={FiArrowRight} className="text-sm" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2
                px-8 py-3.5 rounded-xl
                bg-white border border-gray-200 text-gray-700 text-base font-semibold
                shadow-[0_2px_8px_rgba(0,0,0,0.06)]
                hover:border-gray-300 hover:bg-gray-50 transition-colors duration-200"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-primary/10">
                <SafeIcon icon={FiPlay} className="text-brand-primary text-[10px] ml-0.5" />
              </span>
              Watch quick demo
            </motion.button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-3 mb-16"
          >
            <div className="flex -space-x-2.5">
              {[10, 11, 12, 13].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/80?img=${i}`}
                  alt=""
                  className="w-8 h-8 rounded-full border-2 border-brand-background object-cover"
                />
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <SafeIcon key={i} icon={FiStar} className="text-amber-400 text-[11px] fill-current" />
                ))}
              </div>
              <span className="text-gray-300">·</span>
              <span>
                <span className="text-gray-900 font-semibold">500+</span> businesses joined this week
              </span>
            </div>
          </motion.div>

          {/* ── Dashboard preview ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 56 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl mx-auto"
          >
            {/* Soft teal glow behind frame */}
            <div className="absolute -inset-4 bg-brand-primary/10 rounded-3xl blur-2xl -z-10" />

            {/* Browser frame */}
            <div
              className="relative rounded-t-2xl overflow-hidden bg-white
                border border-gray-200/80
                shadow-[0_32px_80px_rgba(31,94,107,0.12),0_8px_24px_rgba(0,0,0,0.06)]
                ring-1 ring-black/[0.04]"
            >
              {/* Browser bar */}
              <div className="h-10 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
                </div>
                <div className="flex-1 max-w-[220px] mx-auto">
                  <div className="h-5 bg-white rounded border border-gray-200 flex items-center justify-center">
                    <span className="text-[10px] text-gray-400 font-medium tracking-wide">
                      app.airatingz.com
                    </span>
                  </div>
                </div>
              </div>

              {/* Screenshot */}
              <div className="relative aspect-[16/9] overflow-hidden bg-brand-background">
                <img
                  src={dashboardImage}
                  alt="Airatingz Dashboard"
                  className="w-full h-full object-cover object-top"
                />
                {/* Bottom fade into next section */}
                <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white to-transparent" />
              </div>
            </div>

            {/* Floating card — Average Rating */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-14 -left-5 lg:-left-12
                bg-white border border-gray-100 rounded-2xl px-4 py-3.5
                shadow-[0_16px_40px_rgba(0,0,0,0.10)]
                hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center ring-1 ring-amber-200/60">
                  <SafeIcon icon={FiStar} className="text-amber-500 text-base" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Avg Rating</p>
                  <p className="text-2xl font-black text-gray-900 leading-none">
                    4.9 <span className="text-amber-400">★</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating card — New Reviews */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-14 -right-5 lg:-right-12
                bg-white border border-gray-100 rounded-2xl px-4 py-3.5
                shadow-[0_16px_40px_rgba(0,0,0,0.10)]
                hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center ring-1 ring-emerald-200/60">
                  <SafeIcon icon={FiTrendingUp} className="text-emerald-500 text-base" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">New Reviews</p>
                  <p className="text-2xl font-black text-gray-900 leading-none">
                    +247 <span className="text-emerald-500 text-xs font-bold">/ week</span>
                  </p>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
