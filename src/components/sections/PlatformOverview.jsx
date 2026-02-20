import React from 'react';
import { motion } from 'framer-motion';

const PlatformOverview = () => {
  return (
    <section className="py-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto mb-12">
          <span className="inline-block py-1 px-4 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-black tracking-widest uppercase mb-4">
            Everything you need
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-brand-text mb-6">
            Your New Review <br /> <span className="text-brand-primary">Management Platform</span>
          </h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative max-w-5xl mx-auto mb-10">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-background">
            <img src="https://cdn.revw.me/d5774814-80c7-4695-b97a-db81928164c0/images/6o8ilyyJO8weWZ1nPK9SGPB4jXGsJh-metaaW1hZ2UtNS5wbmc=-.png" alt="Dashboard" className="w-full h-auto object-cover" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
          <p className="text-lg md:text-xl text-brand-muted font-medium leading-relaxed">
            Displaying and requesting reviews for your business has never been easier. Establish trust and boost sales.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PlatformOverview;