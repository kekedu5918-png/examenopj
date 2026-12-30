import type { Metadata } from 'next';

import { getSiteUrl } from '@/utils/site-url';

/**
 * Image Open Graph unique (1200×630) : la route générée au build
 * `src/app/opengraph-image.tsx`, en DA H (vert bouteille sur blanc
 * cassé). Depuis le lot correctif ancre + icônes (2026-12-30), elle
 * remplace l'ancien PNG statique `public/og-image.png` (fond bleu
 * nuit hors DA) que toutes les pages déclaraient jusqu'ici.
 */
export const OG_IMAGE_PATH = '/opengraph-image';

export function openGraphForPage(
  path: string,
  title: string,
  description: string,
): Pick<Metadata, 'openGraph' | 'twitter'> {
  const site = getSiteUrl();
  const url = `${site}${path.startsWith('/') ? path : `/${path}`}`;
  const images = [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: title }];
  return {
    openGraph: {
      title,
      description,
      url,
      siteName: 'ExamenOPJ',
      locale: 'fr_FR',
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${site}${OG_IMAGE_PATH}`],
    },
  };
}
