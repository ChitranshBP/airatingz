import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiLink2, FiZap, FiTrendingUp, FiGrid } = FiIcons;

const steps = [
  {
    icon: FiLink2,
    title: 'Connect your platforms',
    description: 'Link your Google Business, Yelp, and other review platforms in under 60 seconds. Zero friction, no technical setup required.',
  },
  {
    icon: FiZap,
    title: 'Automate review requests',
    description: 'Our AI detects the perfect moment to ask customers for feedback and sends personalized, timely review requests automatically.',
  },
  {
    icon: FiTrendingUp,
    title: 'Monitor & grow revenue',
    description: 'Track sentiment in real time, resolve issues privately, and convert your social proof into higher visibility and sales.',
  },
];

const ProcessSteps = () => {
  return (
    <section className="py-16 bg-brand-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-sm font-semibold text-gray-600 mb-6"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-brand-primary/10">
              <SafeIcon icon={FiGrid} className="text-brand-primary text-xs" />
            </span>
            <span className="w-px h-4 bg-gray-200" />
            <span>Process</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight"
          >
            How it works
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500"
          >
            From setup to growth in three simple steps
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              {/* Icon Box */}
              <div className="w-16 h-16 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-center mb-5">
                <SafeIcon icon={step.icon} className="text-gray-800 text-2xl" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessSteps;
