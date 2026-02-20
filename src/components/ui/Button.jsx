import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "relative px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group border";
  
  const variants = {
    primary: "bg-brand-primary border-brand-primary text-white shadow-md hover:bg-brand-secondary hover:border-brand-secondary",
    secondary: "bg-white border-brand-border text-brand-primary hover:bg-brand-background hover:border-brand-accent shadow-sm",
    accent: "bg-brand-accent/10 border-brand-accent/30 text-brand-primary hover:bg-brand-accent/20",
    ghost: "border-transparent text-brand-muted hover:text-brand-primary hover:bg-white/50"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};

export default Button;