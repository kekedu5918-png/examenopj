import Link from 'next/link';

/** Verrou Premium des sections méthodologie (extrait de MethodoSections pour être partagé avec les vues clientes). */
export function VerrouPremium({ children }: { children: string }) {
  return (
    <div className='rounded-2xl border border-ij-accent/30 bg-ij-accent-soft p-4 sm:p-5'>
      <p className='text-sm leading-relaxed text-ij-text'>{children}</p>
      <Link
        href='/pricing'
        className='mt-3 inline-flex min-h-11 items-center rounded-xl bg-ij-accent px-4 py-2.5 text-sm font-bold text-white'
      >
        Voir l’offre Premium
      </Link>
    </div>
  );
}
