import type { Config } from 'tailwindcss';

/** @type {import('tailwindcss').Config} */
const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        /** Échelle encre (anciennement navy) — texte et aplats sombres ponctuels. */
        navy: {
          50: '#eef1f6',
          100: '#dde3ec',
          200: '#c4cede',
          300: '#8a99b0',
          400: '#5b6b82',
          500: '#475569',
          600: '#2a3852',
          700: '#1e2a42',
          800: '#131c2e',
          900: '#0b1220',
          950: '#070d18',
        },
        /** Ancienne échelle gold → échelle accent bleu (compat des classes existantes). */
        gold: {
          300: '#93b4f5',
          400: '#2563eb',
          500: '#1d4ed8',
          600: '#1e40af',
        },
        /** Design system ExamenOPJ — v2 produit de données (light-only) + compat historique */
        examen: {
          canvas: '#F6F7F9',
          raised: '#FFFFFF',
          card: '#FFFFFF',
          accent: '#1D4ED8',
          accentHover: '#1E40AF',
          premium: '#0B1220',
          ink: '#0B1220',
          inkMuted: '#475569',
          success: '#15803D',
          warning: '#B45309',
          danger: '#991B1B',
        },
        orde: {
          navy900: '#0B1220',
          navy800: '#131C2E',
          navy700: '#1E2A42',
          blue500: '#1D4ED8',
          blue400: '#2563EB',
          blue600: '#1E40AF',
          gold500: '#1D4ED8',
          gold400: '#2563EB',
          slate50: '#F6F7F9',
          slate900: '#0B1220',
        },
        ds: {
          'bg-primary': 'var(--ds-bg-primary)',
          'bg-secondary': 'var(--ds-bg-secondary)',
          'bg-elevated': 'var(--ds-bg-elevated)',
          border: 'var(--ds-border)',
          'text-primary': 'var(--ds-text-primary)',
          'text-muted': 'var(--ds-text-muted)',
          accent: 'var(--ds-accent)',
          success: 'var(--ds-success)',
          warning: 'var(--ds-warning)',
        },
        /**
         * Phase 1 — Design system « Institut Judiciaire ».
         * Tokens consommables via `bg-ij-bg`, `text-ij-text-muted`,
         * `border-ij-border`, etc. Cohabitation avec `ds.*` (legacy) pendant
         * la migration Phase 1bis. Voir `docs/DESIGN_SYSTEM.md`.
         */
        ij: {
          /** Triplets dans globals.css — opacité Tailwind v3 via rgb(var(...) / <alpha-value>) */
          bg: 'rgb(var(--ij-bg) / <alpha-value>)',
          surface: 'rgb(var(--ij-surface) / <alpha-value>)',
          'surface-2': 'rgb(var(--ij-surface-2) / <alpha-value>)',
          border: 'rgb(var(--ij-border) / <alpha-value>)',
          'border-strong': 'rgb(var(--ij-border-strong) / <alpha-value>)',
          text: 'rgb(var(--ij-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--ij-text-muted) / <alpha-value>)',
          'text-subtle': 'rgb(var(--ij-text-subtle) / <alpha-value>)',
          primary: 'rgb(var(--ij-primary) / <alpha-value>)',
          accent: 'rgb(var(--ij-accent) / <alpha-value>)',
          'accent-soft': 'rgb(var(--ij-accent-soft) / <alpha-value>)',
          success: 'rgb(var(--ij-success) / <alpha-value>)',
          warning: 'rgb(var(--ij-warning) / <alpha-value>)',
          danger: 'rgb(var(--ij-danger) / <alpha-value>)',
          'aurora-1': 'rgb(var(--ij-aurora-1) / <alpha-value>)',
          'aurora-2': 'rgb(var(--ij-aurora-2) / <alpha-value>)',
          'glass-bg': 'rgb(var(--ij-glass-bg) / <alpha-value>)',
          'glass-border': 'rgb(var(--ij-glass-border) / <alpha-value>)',
          'glow-accent': 'rgb(var(--ij-glow-accent) / <alpha-value>)',
          'glow-cyan': 'rgb(var(--ij-glow-cyan) / <alpha-value>)',
          info: 'rgb(var(--ij-info) / <alpha-value>)',
          memo: 'rgb(var(--ij-memo) / <alpha-value>)',
        },
      },
      boxShadow: {
        'ex-card': '0 1px 2px rgba(11,18,32,0.04)',
        'ex-card-hover': '0 1px 3px rgba(11,18,32,0.06)',
        'ex-premium-glow': '0 2px 4px rgba(11,18,32,0.06), 0 8px 24px rgba(11,18,32,0.08)',
        'ex-blue-glow': '0 1px 2px rgba(11,18,32,0.05), 0 2px 8px rgba(11,18,32,0.05)',
        'ex-blue-glow-lg': '0 4px 12px rgba(11,18,32,0.08), 0 16px 48px rgba(11,18,32,0.10)',
        'ex-glass': '0 1px 2px rgba(11,18,32,0.05), 0 2px 8px rgba(11,18,32,0.05)',
        'ex-glass-hover': '0 2px 4px rgba(11,18,32,0.06), 0 8px 24px rgba(11,18,32,0.08)',
        'ex-inset-top': 'inset 0 1px 0 rgba(255,255,255,0.6)',
        /** Phase 1 — ombres douces Institut Judiciaire (light + dark friendly). */
        'ij-soft': '0 1px 2px rgba(11, 18, 32, 0.04)',
        'ij-card': '0 1px 3px rgba(11, 18, 32, 0.06)',
        'ij-elevated': '0 4px 16px rgba(11, 18, 32, 0.08)',
        'ij-inset': 'inset 0 1px 0 rgba(255, 255, 255, 0.6)',
      },
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
        alt: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        /** Phase 1 — Direction « Institut Judiciaire ». Migration des composants en Phase 1bis. */
        'ij-display': ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'ij-sans': [
          'var(--font-inter-tight)',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        'ij-mono': ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'none',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'spin-slow': {
          '0%': { rotate: '0deg' },
          '100%': { rotate: '360deg' },
        },
        'countdown-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        'ex-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        /** Utilisée via `animate-[shimmer_…]` arbitraire dans le hero (translation horizontale). */
        shimmer: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(200%)' },
        },
        'ex-pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.65', transform: 'scale(1.15)' },
        },
        /** Feedback quiz — inchangé visuellement vs Framer (réduit : désactivé via classe) */
        'hero-quiz-shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '15%': { transform: 'translateX(-8px)' },
          '30%': { transform: 'translateX(8px)' },
          '45%': { transform: 'translateX(-5px)' },
          '60%': { transform: 'translateX(5px)' },
        },
        'hero-quiz-correct': {
          '0%': { backgroundColor: 'rgba(34, 197, 94, 0)' },
          '50%': { backgroundColor: 'rgba(34, 197, 94, 0.15)' },
          '100%': { backgroundColor: 'rgba(34, 197, 94, 0.1)' },
        },
        /** Phase 2H.1 — fond hero V3 (stops --ij-aurora-1 / --ij-aurora-2 en layer séparé 2H.3) */
        'aurora-shift': {
          '0%, 100%': {
            transform: 'translate(0%, 0%) scale(1)',
            opacity: '0.6',
          },
          '50%': {
            transform: 'translate(5%, -3%) scale(1.05)',
            opacity: '0.8',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'spin-slow': 'spin 10s linear infinite',
        'countdown-pulse': 'countdown-pulse 3s ease-in-out infinite',
        'ex-float': 'ex-float 3s ease-in-out infinite',
        'ex-pulse-dot': 'ex-pulse-dot 2s ease-in-out infinite',
        'hero-quiz-shake': 'hero-quiz-shake 0.35s ease-out 1',
        'hero-quiz-correct': 'hero-quiz-correct 0.4s ease-out 1',
        'aurora-shift': 'aurora-shift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
};

export default config;
