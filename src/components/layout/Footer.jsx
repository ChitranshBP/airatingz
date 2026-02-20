import React from 'react';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import aiRatingzLogo from '../../assets/features/ai-rating-new-logo-final-removebg-preview.png';

const { FiStar, FiTwitter, FiLinkedin, FiInstagram, FiFacebook, FiArrowRight, FiGithub } = FiIcons;

const Footer = () => {
  return (
    <footer className="bg-[#04090B] border-t border-white/[0.08] relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[400px] bg-brand-primary/[0.03] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-secondary/[0.02] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-8 relative z-10">

        {/* Top Section: CTA + Newsletter */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 border-b border-white/[0.06] pb-16 mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              Ready to transform your reputation?
            </h2>
            <p className="text-lg text-white/50 font-medium">
              Join 500+ businesses growing with Airatingz today.
            </p>
          </div>
          <div className="w-full max-w-md">
            <form className="relative group">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-primary/50 focus:bg-white/[0.05] transition-all duration-300"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-brand-primary hover:bg-brand-secondary text-white px-5 rounded-lg font-bold text-sm transition-all shadow-lg shadow-brand-primary/20 flex items-center gap-2 group-hover:pr-6"
              >
                Start
                <SafeIcon icon={FiArrowRight} className="text-xs transition-transform group-hover:translate-x-1" />
              </button>
            </form>
            <p className="text-xs text-white/30 mt-3 pl-1">
              Start your 14-day free trial. No credit card required.
            </p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 lg:gap-12 mb-20">

          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 pr-8">
            <div className="flex items-center gap-3 mb-6">
              <img src={aiRatingzLogo} alt="Airatingz" className="h-20 w-auto object-contain" />
            </div>
            <p className="text-white/50 mb-8 max-w-sm leading-relaxed text-sm">
              The enterprise-grade reputation management platform designed for modern growth teams. Automate, analyze, and dominate.
            </p>
            <div className="flex gap-3">
              {[FiTwitter, FiLinkedin, FiGithub, FiInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200">
                  <SafeIcon icon={Icon} className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <h4 className="font-bold text-white mb-6 tracking-wide">Product</h4>
            <ul className="space-y-3.5 text-sm text-white/50">
              {['Features', 'Integrations', 'Enterprise', 'Pricing', 'Changelog'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-brand-primary transition-colors flex items-center gap-2 group">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <h4 className="font-bold text-white mb-6 tracking-wide">Company</h4>
            <ul className="space-y-3.5 text-sm text-white/50">
              {['About Us', 'Careers', 'Blog', 'Contact', 'Partners'].map((item) => (
                <li key={item}><a href="#" className="hover:text-brand-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <h4 className="font-bold text-white mb-6 tracking-wide">Resources</h4>
            <ul className="space-y-3.5 text-sm text-white/50">
              {['Documentation', 'API Reference', 'Community', 'Help Center', 'Status'].map((item) => (
                <li key={item}><a href="#" className="hover:text-brand-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <h4 className="font-bold text-white mb-6 tracking-wide">Legal</h4>
            <ul className="space-y-3.5 text-sm text-white/50">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'].map((item) => (
                <li key={item}><a href="#" className="hover:text-brand-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-semibold text-white/30">
            © {new Date().getFullYear()} Airatingz Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                All Systems Operational
              </span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;