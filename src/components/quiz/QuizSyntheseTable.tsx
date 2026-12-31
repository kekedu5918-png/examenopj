import type { QuizSynthese } from '@/data/types';

/**
 * Tableau de synthèse de cluster, affiché dans le feedback du quiz après
 * réponse. DA H : carte blanche, bordures #e6e6e1, accent vert bouteille
 * (token ij-accent), défilement horizontal sur mobile.
 */
export function QuizSyntheseTable({ synthese }: { synthese: QuizSynthese }) {
  return (
    <figure className='overflow-hidden rounded-lg border border-ij-border bg-ij-surface'>
      <figcaption className='border-b border-ij-border bg-ij-bg px-3 py-2 text-xs font-bold uppercase tracking-wide text-ij-accent'>
        {synthese.titre}
      </figcaption>
      <div className='overflow-x-auto'>
        <table className='w-full border-collapse text-left text-[13px] leading-snug text-ij-text'>
          <thead>
            <tr>
              {synthese.colonnes.map((c) => (
                <th key={c} scope='col' className='border-b border-ij-border px-3 py-2 align-top font-bold text-ij-accent'>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {synthese.lignes.map((ligne) => (
              <tr key={ligne[0]} className='border-b border-ij-border last:border-b-0'>
                {ligne.map((cellule, i) => (
                  <td key={i} className={i === 0 ? 'px-3 py-2 align-top font-semibold' : 'px-3 py-2 align-top'}>
                    {cellule}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
