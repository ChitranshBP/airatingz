import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import aiRatingzLogo from '../../assets/features/ai-rating-new-logo-final-removebg-preview.png';

const { FiMenu, FiX, FiArrowRight, FiStar } = FiIcons;

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'How it works', href: '#process' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Enterprise', href: '#enterprise' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* ── Floating Navbar ─────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`w-full max-w-7xl flex items-center justify-between
            px-5 py-2.5 rounded-2xl
            transition-all duration-300 ease-in-out
            ${isScrolled
              ? 'bg-white/92 backdrop-blur-2xl border border-gray-200/70 shadow-[0_8px_40px_rgba(0,0,0,0.10)]'
              : 'bg-white/75 backdrop-blur-xl  border border-gray-200/50 shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
            }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 select-none">
            <img src={aiRatingzLogo} alt="Airatingz" className="h-12 w-auto object-contain" />
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-3.5 py-1.5 text-sm font-semibold text-gray-500
                  hover:text-gray-900 transition-colors duration-200 rounded-lg
                  hover:bg-gray-100/70 group"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="#login"
              className="px-4 py-2 text-sm font-semibold text-gray-500
                hover:text-gray-900 transition-colors duration-200 rounded-lg
                hover:bg-gray-100/70"
            >
              Log in
            </a>

            <motion.a
              href="#signup"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl
                bg-gray-900 text-white text-sm font-semibold
                shadow-md shadow-black/20
                hover:bg-gray-800 transition-colors duration-200"
            >
              Get Started
              <SafeIcon icon={FiArrowRight} className="text-xs" />
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg
              text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <SafeIcon icon={mobileMenuOpen ? FiX : FiMenu} className="text-lg" />
          </button>
        </motion.nav>
      </div>

      {/* ── Mobile Menu Overlay ──────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed top-[72px] left-4 right-4 z-50 rounded-2xl
                bg-white/95 backdrop-blur-2xl border border-gray-200/70
                shadow-[0_16px_48px_rgba(0,0,0,0.12)] overflow-hidden"
            >
              <div className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center px-4 py-3 rounded-xl text-sm font-semibold
                      text-gray-600 hover:text-gray-900 hover:bg-gray-100/80
                      transition-colors duration-150"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="px-4 pb-4 pt-1 border-t border-gray-100 flex flex-col gap-2">
                <a
                  href="#login"
                  className="flex items-center justify-center px-4 py-3 rounded-xl
                    text-sm font-semibold text-gray-600 border border-gray-200
                    hover:bg-gray-50 transition-colors"
                >
                  Log in
                </a>
                <a
                  href="#signup"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl
                    text-sm font-semibold text-white bg-gray-900
                    hover:bg-gray-800 transition-colors"
                >
                  Get Started <SafeIcon icon={FiArrowRight} className="text-xs" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
