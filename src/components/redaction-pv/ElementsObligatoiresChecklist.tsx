'use client';

import { useEffect, useState } from 'react';

export type StatutElementCorrection = 'present' | 'absent' | 'incomplet';

export type ElementCorrectionPourChecklist = {
  intitule: string;
  statut: StatutElementCorrection;
};

function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Apparie un élément obligatoire au statut renvoyé par la correction IA.
 * Le prompt de correction PV est construit à partir des
 * `elementsObligatoires` du sujet, donc l'IA renvoie en principe les
 * mêmes intitulés : appariement exact après normalisation, ou inclusion
 * dans un sens ou dans l'autre. Aucun appariement fiable → `null`
 * (la checklist reste alors manuelle, sans pré-remplissage inventé).
 */
export function statutPourElement(
  element: string,
  elementsCorrection: ElementCorrectionPourChecklist[],
): StatutElementCorrection | null {
  const cible = normaliser(element);
  if (!cible) return null;
  for (const el of elementsCorrection) {
    const candidat = normaliser(el.intitule);
    if (!candidat) continue;
    if (candidat === cible || candidat.includes(cible) || cible.includes(candidat)) {
      return el.statut;
    }
  }
  return null;
}

/**
 * Checklist « Élément | Présent dans ma copie », affichée après
 * soumission de la copie. Pré-remplie depuis les statuts de la
 * correction IA quand l'appariement est fiable (`present` → coché ;
 * `incomplet`/`absent` → décoché), et toujours modifiable à la main.
 */
export function ElementsObligatoiresChecklist({
  elementsObligatoires,
  elementsCorrection,
}: {
  elementsObligatoires: string[];
  elementsCorrection?: ElementCorrectionPourChecklist[] | null;
}) {
  const [coche, setCoche] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const initial: Record<string, boolean> = {};
    for (const element of elementsObligatoires) {
      const statut = elementsCorrection ? statutPourElement(element, elementsCorrection) : null;
      initial[element] = statut === 'present';
    }
    setCoche(initial);
  }, [elementsObligatoires, elementsCorrection]);

  if (elementsObligatoires.length === 0) return null;

  return (
    <div>
      <p className='text-xs font-bold uppercase tracking-widest text-[#5f5f64]'>
        Checklist des éléments obligatoires
      </p>
      <div className='mt-3 overflow-x-auto'>
        <table className='w-full border-collapse text-left text-sm'>
          <thead>
            <tr>
              <th scope='col' className='border border-[#e6e6e1] bg-[#f7f7f5] px-3 py-2 font-semibold text-[#111113]'>
                Élément
              </th>
              <th scope='col' className='border border-[#e6e6e1] bg-[#f7f7f5] px-3 py-2 font-semibold text-[#111113]'>
                Présent dans ma copie
              </th>
            </tr>
          </thead>
          <tbody>
            {elementsObligatoires.map((element) => (
              <tr key={element}>
                <th scope='row' className='border border-[#e6e6e1] px-3 py-2 align-top font-normal text-[#111113]'>
                  {element}
                </th>
                <td className='border border-[#e6e6e1] px-3 py-2 align-top'>
                  <input
                    type='checkbox'
                    aria-label={`Présent dans ma copie : ${element}`}
                    checked={coche[element] ?? false}
                    onChange={(e) =>
                      setCoche((prev) => ({ ...prev, [element]: e.target.checked }))
                    }
                    className='h-4 w-4 accent-[#1b4d3e]'
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
