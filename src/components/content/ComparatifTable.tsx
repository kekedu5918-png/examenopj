import { cn } from '@/utils/cn';

export type ComparatifTableProps = {
  titre?: string;
  colonnes: string[];
  lignes: string[][];
  className?: string;
  /** Index (dans `colonnes`) de la colonne à mettre en évidence, ex. le cadre de la fiche courante. */
  highlightColumn?: number;
  /** Libellé accolé à la colonne mise en évidence. Défaut : « cette fiche ». */
  highlightLabel?: string;
};

/**
 * Tableau comparatif — pattern mobile unique :
 * - mobile (< sm) : une carte par ligne, la 1re colonne (critère) en titre,
 *   les autres en paires libellé / valeur, texte toujours repliable ;
 * - sm et + : tableau, colonne critère figée à gauche en cas de défilement.
 * La colonne `highlightColumn` (cadre courant) est teintée et libellée,
 * en cartes mobile comme en tableau.
 */
export function ComparatifTable({
  titre,
  colonnes,
  lignes,
  className,
  highlightColumn,
  highlightLabel = 'cette fiche',
}: ComparatifTableProps) {
  const [critere, ...autres] = colonnes;
  const cell = (value: string | undefined) => (value?.trim() ? value : '—');
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-ij-border/50 bg-ij-surface',
        className,
      )}
    >
      {titre ? (
        <h3 className='border-b border-ij-border/40 px-4 py-3 font-ij-display text-base font-semibold text-ij-text sm:px-5 sm:py-4 sm:text-lg'>
          {titre}
        </h3>
      ) : null}

      {/* Mobile : cartes */}
      <div className='space-y-3 p-3 sm:hidden'>
        {lignes.map((ligne, i) => (
          <article key={i} className='rounded-lg border border-ij-border/40 bg-ij-surface-2/40 p-3'>
            <p className='text-[11px] font-bold uppercase tracking-wide text-ij-text-muted'>
              {critere}
            </p>
            <p className='mt-0.5 break-words text-sm font-semibold leading-snug text-ij-text'>
              {cell(ligne[0])}
            </p>
            <dl className='mt-2.5 space-y-2 border-t border-ij-border/30 pt-2.5'>
              {autres.map((col, j) => {
                const highlighted = highlightColumn === j + 1;
                return (
                  <div
                    key={col}
                    className={cn(
                      highlighted &&
                        '-mx-1.5 rounded-lg bg-ij-accent-soft px-1.5 py-1.5 ring-1 ring-ij-accent/30',
                    )}
                    data-highlighted={highlighted ? 'true' : undefined}
                  >
                    <dt className='text-[11px] font-bold uppercase tracking-wide text-ij-text-muted'>
                      {col}
                      {highlighted ? (
                        <span className='ml-1.5 rounded-full bg-ij-accent px-1.5 py-0.5 text-[10px] font-bold normal-case tracking-normal text-white'>
                          {highlightLabel}
                        </span>
                      ) : null}
                    </dt>
                    <dd className='mt-0.5 break-words text-sm leading-relaxed text-ij-text'>
                      {cell(ligne[j + 1])}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>

      {/* sm+ : tableau, critère figé */}
      <div className='hidden overflow-x-auto sm:block'>
        <table className='w-full min-w-[520px] text-left text-sm'>
          <thead>
            <tr className='border-b border-ij-border/35 bg-ij-surface-2/50'>
              {colonnes.map((col, j) => (
                <th
                  key={col}
                  scope='col'
                  aria-current={highlightColumn === j ? 'true' : undefined}
                  className={cn(
                    'break-words px-4 py-3 font-semibold text-ij-text-muted',
                    j === 0 &&
                      'sticky left-0 z-10 bg-ij-surface shadow-[1px_0_0_rgb(var(--ij-border))]',
                    highlightColumn === j && 'bg-ij-accent-soft text-ij-text',
                  )}
                >
                  {col}
                  {highlightColumn === j ? (
                    <span className='ml-1.5 whitespace-nowrap rounded-full bg-ij-accent px-1.5 py-0.5 text-[10px] font-bold text-white'>
                      {highlightLabel}
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lignes.map((ligne, i) => (
              <tr key={i} className='border-b border-ij-border/25 last:border-0'>
                {colonnes.map((col, j) =>
                  j === 0 ? (
                    <th
                      key={col}
                      scope='row'
                      className='sticky left-0 z-10 break-words bg-ij-surface px-4 py-3 align-top font-semibold text-ij-text shadow-[1px_0_0_rgb(var(--ij-border))]'
                    >
                      {cell(ligne[j])}
                    </th>
                  ) : (
                    <td
                      key={col}
                      className={cn(
                        'break-words px-4 py-3 align-top text-ij-text',
                        highlightColumn === j && 'bg-ij-accent-soft/60 font-medium',
                      )}
                    >
                      {cell(ligne[j])}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Adaptateur lignes-objets (schémas de fiche, synthèses) vers ComparatifTable.
 * Colonnes = union des clés dans l'ordre d'apparition : les schémas dont les
 * lignes n'ont pas toutes les mêmes clés ne perdent plus de cellules.
 */
export function comparatifFromRows(rows: Array<Record<string, string>>): {
  colonnes: string[];
  lignes: string[][];
} {
  const colonnes: string[] = [];
  for (const row of rows) {
    for (const key of Object.keys(row)) {
      if (!colonnes.includes(key)) colonnes.push(key);
    }
  }
  return {
    colonnes,
    lignes: rows.map((row) => colonnes.map((k) => row[k] ?? '—')),
  };
}
