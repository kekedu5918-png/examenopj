'use client';

import Link from 'next/link';

type ContentPremiumOverlayProps = {
  title: string;
  description: string;
  /** Contenu masqué derrière l’overlay (accès restreint). */
  children: React.ReactNode;
};

/** Overlay plein écran pour contenu réservé au Premium (fondamentaux, méthodologie). */
export function ContentPremiumOverlay({ title, description, children }: ContentPremiumOverlayProps) {
  return (
    <div className='relative min-h-[50vh] overflow-hidden'>
      <div aria-hidden className='pointer-events-none max-h-[70vh] select-none overflow-hidden blur-[2px] opacity-[0.22]'>
        {children}
      </div>
      <div className='absolute inset-0 flex items-center justify-center bg-[#f7f7f5]/85 px-4 py-16'>
        <div className='max-w-md rounded-2xl border border-[#e6e6e1] bg-[#ffffff] p-8 text-center shadow-ij-card'>
          <p className='text-xs font-semibold uppercase tracking-widest text-[#1b4d3e]'>Premium</p>
          <h2 className='[font-family:Georgia,serif] mt-2 text-xl font-bold text-[#111113]'>{title}</h2>
          <p className='mt-3 text-sm leading-relaxed text-[#5f5f64]'>{description}</p>
          <Link
            href='/pricing'
            className='mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#111113] px-5 py-3 text-sm font-semibold text-[#f7f7f5] transition hover:opacity-95'
          >
            Voir les offres et l&apos;essai gratuit
          </Link>
        </div>
      </div>
    </div>
  );
}
