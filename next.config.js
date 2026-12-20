const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
  // Documents Premium : jamais précachés, servis uniquement via /api/premium/docs.
  // logo.png (7,4 Mo, inutilisé dans l'UI) : jamais précaché.
  publicExcludes: ['!enquetes/bravo-*.pdf', '!enquetes/raster/bravo-*.png', '!docs/rapport-synthese-officiel.pdf', '!logo.png'],
  runtimeCaching: [
    {
      urlPattern:
        /^https?:\/\/[^/]+\/(fondamentaux|infractions)\/.+/,
      handler: 'CacheFirst',
      options: {
        cacheName: 'content-html-cache',
        expiration: { maxEntries: 220, maxAgeSeconds: 7 * 24 * 60 * 60 },
      },
    },
    {
      urlPattern: /^https?:\/\/[^/]+\/api\/(?!correction-pv|correction-rapport|premium).*$/,
      handler: 'NetworkFirst',
      options: {
        cacheName: 'api-cache',
        networkTimeoutSeconds: 5,
        expiration: { maxEntries: 64, maxAgeSeconds: 24 * 60 * 60 },
      },
    },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  experimental: {
    esmExternals: 'loose',
    // Documents Premium servis par /api/premium/docs après vérification du droit :
    // les embarquer dans la fonction, jamais dans public/.
    outputFileTracingIncludes: {
      '/api/premium/docs/[...path]': ['./public/enquetes/bravo-*.pdf', './public/enquetes/raster/bravo-*.png', './public/docs/rapport-synthese-officiel.pdf'],
    },
  },
  async headers() {
    const cspReportOnly = [
      "default-src 'self' blob:",
      "base-uri 'self'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://vercel.live https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://vitals.vercel-insights.com https://*.i.posthog.com https://eu.posthog.com https://us.posthog.com https://api.stripe.com",
      "frame-src https://js.stripe.com https://hooks.stripe.com",
    ].join('; ');

    const security = [
      { key: 'X-DNS-Prefetch-Control', value: 'on' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
      },
      // Phase 1 : report-only par défaut. Activer l’enforcement avec CSP_ENFORCE=1 après validation en prod.
      { key: 'Content-Security-Policy-Report-Only', value: cspReportOnly },
      ...(process.env.CSP_ENFORCE === '1' ? [{ key: 'Content-Security-Policy', value: cspReportOnly }] : []),
    ];
    if (process.env.NODE_ENV === 'production') {
      security.splice(1, 0, {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      });
    }
    return [
      { source: '/:path*', headers: security },
      {
        source: '/cours-texte/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      // Ne pas indexer les déploiements *.vercel.app et autres hôtes non canoniques
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?!(www\\.)?examenopj\\.fr$).*' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/cours-texte/:path*',
          destination: '/404',
        },
      ],
    };
  },
  async redirects() {
    return [
      // Ancienne racine applicative /app → espace connecté actuel.
      { source: '/app', destination: '/dashboard', permanent: true },
      { source: '/app/:path*', destination: '/dashboard', permanent: true },
      { source: '/signup', destination: '/inscription', permanent: true },
      { source: '/tarifs', destination: '/pricing', permanent: true },
      // FAQ réelle : section « Questions fréquentes » de l'accueil (id='faq').
      { source: '/faq', destination: '/#faq', permanent: true },
      { source: '/accueil', destination: '/account', permanent: true },
      { source: '/bienvenue', destination: '/account', permanent: true },
      { source: '/guide-revision-opj', destination: '/entrainement', permanent: true },
      { source: '/parcours-opj', destination: '/entrainement', permanent: true },
      { source: '/parcours-candidat', destination: '/entrainement', permanent: true },
      { source: '/sujets-blancs', destination: '/epreuves', permanent: true },
      { source: '/sujets-blancs/:id', destination: '/epreuves', permanent: true },
      { source: '/entrainement/enquetes', destination: '/enquetes', permanent: true },
      { source: '/entrainement/enquetes/:slug', destination: '/enquetes/:slug', permanent: true },
      { source: '/cours/enquetes', destination: '/enquetes', permanent: true },
      { source: '/cours/enquetes/:slug', destination: '/enquetes/:slug', permanent: true },
      { source: '/programme', destination: '/fondamentaux', permanent: true },
      { source: '/cours', destination: '/fondamentaux', permanent: true },
      // Avant `/cours/:slug` — anciennes URL fascicules F01/F02 (orphelines) → hub
      {
        source: '/cours/f01-crimes-personnes',
        destination: '/fondamentaux',
        permanent: true,
      },
      {
        source: '/cours/f02-crimes-biens',
        destination: '/fondamentaux',
        permanent: true,
      },
      { source: '/cours/:slug', destination: '/fondamentaux/:slug', permanent: true },
      { source: '/cours/modules/:path*', destination: '/fondamentaux', permanent: true },
      { source: '/cours/pv/:path*', destination: '/entrainement/redaction-pv', permanent: true },
      { source: '/cours/pv', destination: '/entrainement/redaction-pv', permanent: true },
      {
        source: '/cours/modeles-pv/:slug',
        destination: '/entrainement/redaction-pv?modele=:slug',
        permanent: true,
      },
      { source: '/cours/modeles-pv', destination: '/entrainement/redaction-pv', permanent: true },
      { source: '/cours/infractions', destination: '/infractions', permanent: true },
      { source: '/fascicules', destination: '/fondamentaux', permanent: true },
      { source: '/fascicules/:id', destination: '/fondamentaux', permanent: true },
      // Phase 2F.2 — slugs orphelins (anciennes fiches sans chapitre 46) → hub ou fiche cible
      { source: '/fondamentaux/cadres-enquete', destination: '/fondamentaux', permanent: true },
      { source: '/fondamentaux/crimes-biens', destination: '/fondamentaux', permanent: true },
      { source: '/fondamentaux/crimes-personnes', destination: '/fondamentaux', permanent: true },
      { source: '/fondamentaux/fouille-vehicule', destination: '/fondamentaux', permanent: true },
      { source: '/fondamentaux/instruction-mandats', destination: '/fondamentaux', permanent: true },
      { source: '/fondamentaux/saisies-scelles', destination: '/fondamentaux', permanent: true },
      {
        source: '/fondamentaux/loi-penale-responsabilite',
        destination: '/fondamentaux/classification-tripartite-application-loi',
        permanent: true,
      },
      { source: '/recapitulatif', destination: '/entrainement/recapitulatif', permanent: true },
      // Doublon homicide routier fusionné : ancien slug -> fiche unique.
      { source: '/infractions/homicide-routier-art-221-18', destination: '/infractions/homicide-routier', permanent: true },
      { source: '/about', destination: '/a-propos', permanent: true },
      { source: '/about-us', destination: '/a-propos', permanent: true },
      { source: '/guide', destination: '/entrainement', permanent: true },
      { source: '/methode', destination: '/entrainement', permanent: true },
      // Domaine canonique : www.examenopj.fr (ne pas rediriger www vers
      // l'apex ici, cela cree une boucle de redirection).
      // `permanent: true` = 308. Si Vercel intercepte l'apex au niveau
      // domaine avant Next, c'est le reglage Domains de Vercel qui fixe le
      // code renvoye : a verifier la-bas si l'apex ne renvoie pas 308.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'examenopj.fr' }],
        destination: 'https://www.examenopj.fr/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'examenopj.vercel.app' }],
        destination: 'https://www.examenopj.fr/:path*',
        permanent: true,
      },
    ];
  },
};

module.exports = withPWA(withBundleAnalyzer(nextConfig));
