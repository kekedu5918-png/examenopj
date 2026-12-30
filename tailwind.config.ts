import type { Config } from 'tailwindcss';

/** @type {import('tailwindcss').Config} */
const config: Config = {
  darkMode: 'class',
  // Les fichiers de test sont exclus du scan : leurs littéraux interdits
  // (garde-fou a11y : anciens hex hors charte cités comme motifs à bannir)
  // généraient des classes utilitaires mortes dans le CSS global
  // (lot design « finitions », 2026-12-28).
  content: ['./src/**/*.{ts,tsx}', '!./src/**/*.test.{ts,tsx}'],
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
        /*
         * Lot « design — système complet » (2026-12-28) : les anciennes
         * échelles parallèles codées en dur (navy, gold, examen, orde) et
         * la palette ds.* ont été retirées — zéro classe ne les consommait
         * (navy/gold/examen/orde) ou toutes leurs classes ont été migrées
         * vers les tokens ij (ds.*). Une seule échelle consommable :
         * ij.* ci-dessous, adossée aux variables --ij-* de globals.css.
         */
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
          'surface-3': 'rgb(var(--ij-surface-3) / <alpha-value>)',
          border: 'rgb(var(--ij-border) / <alpha-value>)',
          'border-medium': 'rgb(var(--ij-border-medium) / <alpha-value>)',
          'border-strong': 'rgb(var(--ij-border-strong) / <alpha-value>)',
          text: 'rgb(var(--ij-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--ij-text-muted) / <alpha-value>)',
          'text-subtle': 'rgb(var(--ij-text-subtle) / <alpha-value>)',
          primary: 'rgb(var(--ij-primary) / <alpha-value>)',
          accent: 'rgb(var(--ij-accent) / <alpha-value>)',
          'accent-soft': 'rgb(var(--ij-accent-soft) / <alpha-value>)',
          'accent-mid': 'rgb(var(--ij-accent-mid) / <alpha-value>)',
          success: 'rgb(var(--ij-success) / <alpha-value>)',
          warning: 'rgb(var(--ij-warning) / <alpha-value>)',
          'warning-soft': 'rgb(var(--ij-warning-soft) / <alpha-value>)',
          'warning-deep': 'rgb(var(--ij-warning-deep) / <alpha-value>)',
          danger: 'rgb(var(--ij-danger) / <alpha-value>)',
          'danger-soft': 'rgb(var(--ij-danger-soft) / <alpha-value>)',
          'danger-deep': 'rgb(var(--ij-danger-deep) / <alpha-value>)',
          'disabled-bg': 'rgb(var(--ij-disabled-bg) / <alpha-value>)',
          'disabled-text': 'rgb(var(--ij-disabled-text) / <alpha-value>)',
          'aurora-1': 'rgb(var(--ij-aurora-1) / <alpha-value>)',
          'aurora-2': 'rgb(var(--ij-aurora-2) / <alpha-value>)',
          'glass-bg': 'rgb(var(--ij-glass-bg) / <alpha-value>)',
          'glass-border': 'rgb(var(--ij-glass-border) / <alpha-value>)',
          'glow-accent': 'rgb(var(--ij-glow-accent) / <alpha-value>)',
          'glow-cyan': 'rgb(var(--ij-glow-cyan) / <alpha-value>)',
          info: 'rgb(var(--ij-info) / <alpha-value>)',
          memo: 'rgb(var(--ij-memo) / <alpha-value>)',
        },
        /*
         * Lot 1 refonte FRÉQUENCE (2026-12-30) — tokens du système nuit,
         * adossés aux variables --fq-* de `src/styles/frequence.css`
         * (triplets RGB, opacité Tailwind via rgb(var(...) / <alpha-value>)).
         * Consommés par les primitives FRÉQUENCE (marque, en-tête) et, aux
         * lots surfaces, par les pages basculées. Aucune page publique ne
         * les consomme encore au Lot 1.
         */
        fq: {
          n0: 'rgb(var(--fq-n0) / <alpha-value>)',
          n1: 'rgb(var(--fq-n1) / <alpha-value>)',
          n2: 'rgb(var(--fq-n2) / <alpha-value>)',
          n3: 'rgb(var(--fq-n3) / <alpha-value>)',
          mission: 'rgb(var(--fq-mission) / <alpha-value>)',
          paper: 'rgb(var(--fq-paper) / <alpha-value>)',
          'paper-ink': 'rgb(var(--fq-paper-ink) / <alpha-value>)',
          encre: 'rgb(var(--fq-encre) / <alpha-value>)',
          gyro: 'rgb(var(--fq-gyro) / <alpha-value>)',
          brassard: 'rgb(var(--fq-brassard) / <alpha-value>)',
          'brassard-ink': 'rgb(var(--fq-brassard-ink) / <alpha-value>)',
          rouge: 'rgb(var(--fq-rouge) / <alpha-value>)',
          ink: 'rgb(var(--fq-ink) / <alpha-value>)',
          text: 'rgb(var(--fq-text) / <alpha-value>)',
          'text-2': 'rgb(var(--fq-text-2) / <alpha-value>)',
          'text-3': 'rgb(var(--fq-text-3) / <alpha-value>)',
          line: 'rgb(var(--fq-line) / <alpha-value>)',
        },
      },
      boxShadow: {
        'ex-card': '0 1px 2px rgba(17,17,19,0.04)',
        'ex-card-hover': '0 1px 3px rgba(17,17,19,0.06)',
        'ex-premium-glow': '0 2px 4px rgba(17,17,19,0.06), 0 8px 24px rgba(17,17,19,0.08)',
        'ex-blue-glow': '0 1px 2px rgba(17,17,19,0.05), 0 2px 8px rgba(17,17,19,0.05)',
        'ex-blue-glow-lg': '0 4px 12px rgba(17,17,19,0.08), 0 16px 48px rgba(17,17,19,0.10)',
        'ex-glass': '0 1px 2px rgba(17,17,19,0.05), 0 2px 8px rgba(17,17,19,0.05)',
        'ex-glass-hover': '0 2px 4px rgba(17,17,19,0.06), 0 8px 24px rgba(17,17,19,0.08)',
        'ex-inset-top': 'inset 0 1px 0 rgba(255,255,255,0.6)',
        /** Phase 1 — ombres douces Institut Judiciaire (light + dark friendly). */
        'ij-soft': '0 1px 2px rgba(17, 17, 19, 0.04)',
        'ij-card': '0 1px 3px rgba(17, 17, 19, 0.06)',
        'ij-elevated': '0 4px 16px rgba(17, 17, 19, 0.08)',
        'ij-inset': 'inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        /** FRÉQUENCE — la seule ombre autorisée du système : le document papier. */
        'fq-paper': '0 24px 60px rgba(0, 0, 0, 0.55)',
      },
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Georgia', '"Times New Roman"', 'serif'],
        body: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
        alt: ['var(--font-inter-tight)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        /** Phase 1 — Direction « Institut Judiciaire ». Migration des composants en Phase 1bis. */
        'ij-display': ['Georgia', '"Times New Roman"', 'serif'],
        /** H : serif Georgia titres/questions, sans interface. */
        'ij-serif': ['Georgia', '"Times New Roman"', 'serif'],
        'ij-sans': [
          'var(--font-inter-tight)',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        'ij-mono': ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
        /** FRÉQUENCE — voix « affiche » et voix « radio » (tokens --fq-font-*). */
        'fq-display': ['var(--fq-font-display)', 'system-ui', 'sans-serif'],
        'fq-mono': ['var(--fq-font-mono)', 'ui-monospace', 'monospace'],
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
          '0%': { backgroundColor: 'rgba(27, 77, 62, 0)' },
          '50%': { backgroundColor: 'rgba(27, 77, 62, 0.15)' },
          '100%': { backgroundColor: 'rgba(27, 77, 62, 0.1)' },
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
