import type { QuizSynthese } from '@/data/types';

/**
 * Tableau de synthèse de cluster, affiché dans le feedback du quiz après
 * réponse. DA H : carte blanche, bordures #e6e6e1, accent vert bouteille
 * (token ij-accent), défilement horizontal sur mobile.
 */
export function QuizSyntheseTable({ synthese }: { synthese: QuizSynthese }) {
  return (
    <figure className='overflow-hidden rounded-lg border border-[#e6e6e1] bg-white'>
      <figcaption className='border-b border-[#e6e6e1] bg-[#f7f7f5] px-3 py-2 text-xs font-bold uppercase tracking-wide text-ij-accent'>
        {synthese.titre}
      </figcaption>
      <div className='overflow-x-auto'>
        <table className='w-full border-collapse text-left text-[13px] leading-snug text-[#111113]'>
          <thead>
            <tr>
              {synthese.colonnes.map((c) => (
                <th key={c} scope='col' className='border-b border-[#e6e6e1] px-3 py-2 align-top font-bold text-ij-accent'>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {synthese.lignes.map((ligne) => (
              <tr key={ligne[0]} className='border-b border-[#e6e6e1] last:border-b-0'>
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
