import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiArrowRight, FiCheck } = FiIcons;

const FinalCTA = () => {
  return (
    <section className="py-16 relative overflow-hidden bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-white/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-accent/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight"
        >
          Ready to <span className="text-white drop-shadow-md">dominate</span> <br className="hidden md:block" />
          your local market?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium leading-relaxed"
        >
          Join the 500+ businesses using Airatingz to turn reviews into revenue.
          Start your 14-day free trial today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group relative px-8 py-4 bg-white text-brand-primary font-bold text-lg rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1">
            <span className="flex items-center gap-2">
              Start Free Trial
              <SafeIcon icon={FiArrowRight} className="transition-transform group-hover:translate-x-1" />
            </span>
          </button>
          <button className="px-8 py-4 bg-transparent border border-white/30 text-white font-bold text-lg rounded-xl hover:bg-white/10 hover:border-white/50 transition-all duration-300">
            Book a Demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm font-medium text-white/60"
        >
          <span className="flex items-center gap-2"><SafeIcon icon={FiCheck} className="text-brand-accent" /> No credit card required</span>
          <span className="flex items-center gap-2"><SafeIcon icon={FiCheck} className="text-brand-accent" /> 14-day free trial</span>
          <span className="flex items-center gap-2"><SafeIcon icon={FiCheck} className="text-brand-accent" /> Cancel anytime</span>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;