import Link from 'next/link';

import { FQ_HEX } from '@/lib/frequence';

/**
 * Marque FRÉQUENCE (Lot 1 de la refonte, 2026-12-30).
 *
 * Symbole dérivé de `direction-ultime/logos/frequence-symbole.svg` :
 * tuile arrondie N2, bande gyro inclinée −18° (le gyrophare), liseré
 * brassard sous la bande, point « en service » brassard en bas à
 * droite. Les couleurs viennent de `FQ_HEX` (`src/lib/frequence.ts`),
 * source unique synchronisée avec les tokens `--fq-*`.
 *
 * Décoratif par défaut (`aria-hidden`) : le nom de la marque est porté
 * par le texte voisin (lockup) ou par le `title` fourni.
 */
export function FrequenceMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 120 120'
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable='false'
      className='shrink-0'
    >
      {title ? <title>{title}</title> : null}
      <rect
        x='2'
        y='2'
        width='116'
        height='116'
        rx='26'
        fill={FQ_HEX.n2}
        stroke={FQ_HEX.text}
        strokeOpacity='0.16'
        strokeWidth='2'
      />
      {/* Bande de sérigraphie inclinée : le gyrophare */}
      <g transform='rotate(-18 60 60)'>
        <rect x='-10' y='46' width='140' height='17' fill={FQ_HEX.gyro} />
        <rect x='-10' y='70' width='86' height='6' fill={FQ_HEX.brassard} />
      </g>
      {/* Point « en service » : la session en cours */}
      <circle cx='92' cy='90' r='7' fill={FQ_HEX.brassard} />
    </svg>
  );
}

/** Filet sérigraphie 5 px, en tête d'écran : gyro → blanc → rouge. */
export function FrequenceSerigraphie() {
  return <div className='fq-serigraphie' aria-hidden />;
}

/**
 * Lockup de marque : symbole + « EXAMEN » (texte) « OPJ » (gyro) +
 * mention mono « Fréquence » (text-3). Aucune couleur en style inline :
 * seules les classes Tailwind `fq-*` portent les tokens.
 */
export function FrequenceBrandLockup({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex min-h-11 items-center gap-2.5 ${className ?? ''}`}
      aria-label='ExamenOPJ — accueil'
    >
      <FrequenceMark size={32} />
      <span className='fq-display text-lg text-fq-text'>
        EXAMEN<span className='text-fq-gyro'>OPJ</span>
      </span>
      <span className='fq-mono hidden text-[10px] text-fq-text-3 sm:inline'>Fréquence</span>
    </Link>
  );
}
