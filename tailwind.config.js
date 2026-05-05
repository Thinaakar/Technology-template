/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neutral-dark': '#0A0A0F',
        'neutral-mid': '#12121A',
        'neutral-light': '#181824',
        'accent': '#0EA5E9',
        'accent-dark': '#0284C7',
        'accent-light': '#38BDF8',
        'text-primary': '#F1F5F9',
        'text-secondary': '#94A3B8',
        'text-muted': '#64748B',
        'status-amber': '#F59E0B',
        'status-green': '#10B981',
        'status-red': '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans JP', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)',
        'neutral-gradient': 'linear-gradient(180deg, #0A0A0F 0%, #0F172A 100%)',
      },
      animation: {
        'accent-pulse': 'accent-pulse 3s ease-in-out infinite',
        'float': 'float-card 6s ease-in-out infinite',
        'thermometer': 'thermometer-fill 2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-up': 'slide-up-sticky 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'blink': 'blink-cursor 1.2s step-end infinite',
      },
      keyframes: {
        'accent-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(14, 165, 233, 0.25), 0 0 40px rgba(14, 165, 233, 0.1)' },
          '50%': { boxShadow: '0 0 30px rgba(14, 165, 233, 0.4), 0 0 60px rgba(14, 165, 233, 0.15)' },
        },
        'float-card': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'thermometer-fill': {
          from: { width: '0%' },
          to: { width: '73%' },
        },
        'slide-up-sticky': {
          from: { transform: 'translateY(100%)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'blink-cursor': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};