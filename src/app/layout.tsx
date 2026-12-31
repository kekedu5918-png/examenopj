import { PropsWithChildren } from 'react';
import type { Metadata, Viewport } from 'next';

import { AnalyticsProviders } from '@/components/analytics/AnalyticsProviders';
import { CookieConsentBarreHaut } from '@/components/analytics/CookieConsentBanner';
import { FloatingQuickFlashcards } from '@/components/layout/FloatingQuickFlashcards';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { SiteBackground } from '@/components/layout/SiteBackground';
import { ThemeColorSync } from '@/components/providers/ThemeColorSync';
import { ThemeHintSync } from '@/components/providers/ThemeHintSync';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SiteJsonLd } from '@/components/seo/site-json-ld';
import { Toaster } from '@/components/ui/toaster';
import { APP_NAME, SEO_KEYWORDS } from '@/constants/site';
import { cn } from '@/utils/cn';
import { OG_IMAGE_PATH } from '@/utils/seo-metadata';
import { getSiteUrl } from '@/utils/site-url';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import '@/styles/globals.css';
import '@/styles/frequence.css';

/**
 * Fontes auto-hébergées via Fontsource (paquets npm, fichiers woff2 servis
 * par le site). Ne pas revenir à next/font/google : son loader télécharge
 * les fontes Google Fonts au build, et un échec réseau sur Vercel casse
 * `next build` (TypeError dans le loader, preview en ERROR le 2026-12-19).
 * Les variables --font-inter-tight / --font-jetbrains-mono sont définies
 * dans globals.css ; la serif éditoriale H reste Georgia (système).
 */
import '@fontsource-variable/inter-tight';
import '@fontsource-variable/jetbrains-mono';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ExamenOPJ — Préparation OPJ 2027',
    template: '%s | ExamenOPJ — Préparation OPJ 2027',
  },
  description:
    "Préparez l'examen OPJ 2027 : fondamentaux, infractions, 200+ questions de quiz, flashcards et procédure pénale.",
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: APP_NAME,
    url: siteUrl,
    title: 'ExamenOPJ — Préparation OPJ 2027',
    description:
      "Préparez l'examen OPJ 2027 : fondamentaux, infractions, 200+ questions de quiz, flashcards et procédure pénale.",
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: 'ExamenOPJ — Préparation OPJ 2027' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ExamenOPJ — Préparation OPJ 2027',
    description:
      "Préparez l'examen OPJ 2027 : quiz, flashcards, fondamentaux et procédure pénale.",
    images: [`${siteUrl}${OG_IMAGE_PATH}`],
  },
  robots: { index: true, follow: true },
  keywords: [...SEO_KEYWORDS],
  authors: [{ name: APP_NAME, url: siteUrl }],
  category: 'education',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: APP_NAME,
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'msapplication-TileColor': '#05080E',
  },
};

export const viewport: Viewport = {
  /** Thème unique FRÉQUENCE (Lot 3 bis) : chrome nuit N0 partout. */
  themeColor: '#05080E',
  colorScheme: 'dark',
};

export default async function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang='fr'
      className='fq-night bg-ij-bg'
      suppressHydrationWarning
    >
      <body
        className={cn('fq-night relative min-h-screen bg-ij-bg font-ij-sans text-ij-text antialiased')}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <ThemeHintSync />
          <ThemeColorSync />
          <AnalyticsProviders>
            <SiteBackground />
            <SiteJsonLd />
            <a
              href='#contenu-principal'
              className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ij-accent focus:px-4 focus:py-2 focus:text-ij-bg focus:outline-none'
            >
              Aller au contenu principal
            </a>
            <div className='flex min-h-screen flex-col'>
              {/* Chrome global : le shell (logo, navigation, J- examen)
                  est statique et identique pour tous — il fait partie du
                  HTML public cacheable des pages. La personnalisation
                  (session, Premium, série, XP) est chargée côté client
                  par Header depuis /api/header-state (no-store), après le
                  premier rendu, sans décalage de mise en page (chrome en
                  position fixe / sticky, espace déjà réservé). */}
              <Header />
              {/* Consentement cookies en tête de page, dans le flux
                  (lot « accueil maximum », cycle 2, 2026-12-29) :
                  rencontré dès le premier écran sans jamais rien
                  recouvrir. Sur l'accueil, le composant se retire —
                  la page y rend sa propre variante juste après le
                  hero. */}
              <CookieConsentBarreHaut />
              <PageTransition>{children}</PageTransition>
              <FloatingQuickFlashcards />
              <Footer />
            </div>
            <Toaster />
            <Analytics />
            <SpeedInsights />
          </AnalyticsProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
