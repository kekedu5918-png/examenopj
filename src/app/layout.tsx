import { PropsWithChildren } from 'react';
import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter_Tight, JetBrains_Mono } from 'next/font/google';

import { AnalyticsProviders } from '@/components/analytics/AnalyticsProviders';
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

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600'],
});

/**
 * Direction artistique « Papier & encre » : Fraunces (display éditorial) +
 * Inter Tight (UI/body) + JetBrains Mono (articles de loi, chiffres).
 * Self-host via next/font (pas de FOUT, pas de requête runtime Google Fonts).
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  weight: ['400', '500', '600', '700'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter-tight',
  weight: ['400', '500', '600', '700'],
});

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
    'msapplication-TileColor': '#FAF8F3',
  },
};

export const viewport: Viewport = {
  /** Site light-only : papier chaud, aligné sur --ij-bg. */
  themeColor: '#FAF8F3',
  colorScheme: 'light',
};

export default async function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang='fr'
      className={cn(
        'bg-ij-bg',
        jetbrainsMono.variable,
        fraunces.variable,
        interTight.variable,
      )}
      suppressHydrationWarning
    >
      <body
        className={cn('relative min-h-screen bg-ij-bg font-ij-sans text-ij-text antialiased')}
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
              <Header />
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
