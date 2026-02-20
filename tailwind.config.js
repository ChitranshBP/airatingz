/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#2E5BFF', // Blue
          secondary: '#FF7A18', // Orange
          accent: '#6A5ACD', // Purple/Slate Blue
          text: '#334155', // Slate 700
          heading: '#0F172A', // Slate 900
          background: '#F8FAFC', // Slate 50
          surface: '#FFFFFF',
          border: '#E2E8F0', // Slate 200
          muted: '#64748B', // Slate 500
        },
      },
      fontFamily: {
        sans: ['Raleway', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-mesh': 'radial-gradient(at 0% 0%, rgba(46,91,255,0.08) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(106,90,205,0.05) 0px, transparent 50%)',
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(46,91,255,0.12), 0 4px 6px -2px rgba(46,91,255,0.04)',
        'glow': '0 0 20px rgba(46,91,255,0.2)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateY(0%)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateY(-50%)' },
          '100%': { transform: 'translateY(0%)' },
        },
      },
      animation: {
        'marquee-slow': 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
      },
    },
  },
  plugins: [],
}