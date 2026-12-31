import Link from 'next/link';

import { FQ_HEX } from '@/lib/frequence';

/**
 * Marque FRÉQUENCE (Lot 1 de la refonte, 2026-12-30 ; recoloration
 * direction B au Lot 3 bis, décision de Kevin du 2026-12-31).
 *
 * Symbole dérivé de `direction-ultime/logos/frequence-symbole.svg` :
 * tuile arrondie N2, bande inclinée −18°, sous-bande et point
 * « en service ». Géométrie strictement inchangée depuis le Lot 1 ;
 * seul le langage couleur change (direction B du chantier logo,
 * `chantier-logo-blason/logos/direction-B-frequence-bbr.svg`) : la
 * bande devient le filet sérigraphie lui-même — gyro → blanc → rouge
 * aux proportions du filet réel (52 % / 82 %) —, la sous-bande et le
 * point passent au rouge système. Le brassard sort entièrement de la
 * marque : il redevient réservé à ses trois emplois Par cœur
 * (`FQ_BRASSARD_USAGES`). Les couleurs viennent de `FQ_HEX`
 * (`src/lib/frequence.ts`), source unique synchronisée avec les
 * tokens `--fq-*`.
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
      <defs>
        {/* Filet sérigraphie de la bande : mêmes arrêts que
            `.fq-serigraphie` (52 % / 82 %), axe le long de la bande
            (espace utilisateur du <g> incliné). Toutes les instances
            de la marque définissent le même dégradé : l'id dupliqué
            est bénin, le premier nœud sert toutes les références. */}
        <linearGradient id='fq-mark-bbr' gradientUnits='userSpaceOnUse' x1='-10' y1='0' x2='130' y2='0'>
          <stop offset='0' stopColor={FQ_HEX.gyro} />
          <stop offset='0.52' stopColor={FQ_HEX.gyro} />
          <stop offset='0.52' stopColor={FQ_HEX.text} />
          <stop offset='0.82' stopColor={FQ_HEX.text} />
          <stop offset='0.82' stopColor={FQ_HEX.rouge} />
          <stop offset='1' stopColor={FQ_HEX.rouge} />
        </linearGradient>
      </defs>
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
      {/* Bande inclinée : le filet sérigraphie gyro → blanc → rouge */}
      <g transform='rotate(-18 60 60)'>
        <rect x='-10' y='46' width='140' height='17' fill='url(#fq-mark-bbr)' />
        <rect x='-10' y='70' width='86' height='6' fill={FQ_HEX.rouge} />
      </g>
      {/* Point « en service » : la session en cours */}
      <circle cx='92' cy='90' r='7' fill={FQ_HEX.rouge} />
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
