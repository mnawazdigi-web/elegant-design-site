// tailwind.config.ts
// Elegant Design & Construction — Design Token System
// Philosophy: Every token is a business decision. Warm Gallery White = trust + warmth.

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── BRAND PALETTE ──────────────────────────────────────────────────
      colors: {
        gallery: {
          white: '#FAF8F4',    // Primary bg — warmer than pure white
          stone: '#E8E4DC',    // Borders, dividers, subtle surfaces
          cream: '#F0EDE6',    // Card backgrounds
        },
        navy: {
          DEFAULT: '#1B2A4A',  // Primary brand — authority & trust
          light: '#243660',    // Hover states
          dark: '#111D33',     // Footer, deep sections
        },
        charcoal: {
          DEFAULT: '#2D2D2D',  // Body text — softer than black
          light: '#4A4A4A',    // Secondary text
          muted: '#7A7A7A',    // Captions, labels
        },
        gold: {
          DEFAULT: '#C5A55A',  // Premium accent — USE SPARINGLY
          light: '#D4BA7E',    // Hover on gold elements
          pale: '#EDE0C4',     // Gold tints for backgrounds
        },
      },

      // ── TYPOGRAPHY ─────────────────────────────────────────────────────
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Jost', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        // Display scale — for hero headlines
        'display-2xl': ['clamp(3.5rem, 7vw, 6rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'display-xl':  ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg':  ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        // Body scale
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body-md': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        // Labels
        'label':  ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.14em' }],
      },

      // ── SPACING ────────────────────────────────────────────────────────
      spacing: {
        'section': '6rem',      // Standard section padding
        'section-sm': '4rem',   // Tight section padding
        'section-lg': '9rem',   // Hero-level padding
      },

      // ── ANIMATION ──────────────────────────────────────────────────────
      keyframes: {
        // Ken Burns — used on hero image
        kenBurns: {
          '0%':   { transform: 'scale(1.0) translate(0%, 0%)' },
          '50%':  { transform: 'scale(1.08) translate(-1%, -0.5%)' },
          '100%': { transform: 'scale(1.12) translate(1%, 1%)' },
        },
        // Subtle fade-up for section elements
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Line reveal — for the gold divider lines
        lineReveal: {
          '0%':   { width: '0%' },
          '100%': { width: '100%' },
        },
        // Ticker scroll — for trust bar stats
        ticker: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'ken-burns': 'kenBurns 20s ease-in-out infinite alternate',
        'fade-up':   'fadeUp 0.7s ease-out forwards',
        'fade-up-delay-1': 'fadeUp 0.7s 0.15s ease-out forwards',
        'fade-up-delay-2': 'fadeUp 0.7s 0.30s ease-out forwards',
        'fade-up-delay-3': 'fadeUp 0.7s 0.45s ease-out forwards',
        'line-reveal': 'lineReveal 1s 0.5s ease-out forwards',
        'ticker': 'ticker 30s linear infinite',
      },

      // ── GRID ───────────────────────────────────────────────────────────
      gridTemplateColumns: {
        'masonry': 'repeat(auto-fill, minmax(340px, 1fr))',
      },

      // ── BOX SHADOW ─────────────────────────────────────────────────────
      boxShadow: {
        'luxury':  '0 4px 40px -8px rgba(27, 42, 74, 0.12)',
        'luxury-hover': '0 12px 60px -12px rgba(27, 42, 74, 0.2)',
        'card':    '0 2px 20px rgba(0,0,0,0.06)',
        'navbar':  '0 1px 0 rgba(0,0,0,0.08)',
      },

      // ── BORDERS ────────────────────────────────────────────────────────
      borderRadius: {
        'luxury': '2px',   // Sharp corners for premium feel
      },
    },
  },
  plugins: [],
}

export default config
