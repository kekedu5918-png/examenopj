type Aggravante = { circonstance: string; peine: string };

/**
 * Liste circonstance / peine — mobile d'abord : la peine passe sous la
 * circonstance et se replie (jamais de `shrink-0` qui tronquerait une peine
 * longue au bord de la carte, P0 ré-audit 2026-12-20). À partir de sm, la
 * peine reste à droite, alignée, mais peut toujours se replier.
 */
export function PeinesAggravantesList({ aggravantes }: { aggravantes: Aggravante[] }) {
  return (
    <ul className='mt-2 space-y-2 sm:space-y-1.5'>
      {aggravantes.map((a, i) => (
        <li
          key={i}
          className='flex min-w-0 flex-col gap-y-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-3'
        >
          <span className='min-w-0 break-words'>{a.circonstance}</span>
          <span className='min-w-0 break-words font-ij-mono text-xs font-semibold text-[#111113] sm:max-w-[55%] sm:text-right'>
            {a.peine}
          </span>
        </li>
      ))}
    </ul>
  );
}
