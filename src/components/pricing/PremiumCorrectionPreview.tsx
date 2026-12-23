'use client';

import type { CopieAnnoteeExtrait } from '@/components/epreuves/copies-annotees-types';

/**
 * Aperçu gratuit d'une copie annotée Premium, affiché sur /pricing.
 *
 * Le contenu vient du serveur (`pricing-page-server`) depuis la vraie copie
 * annotée épreuve 1 de `copies-annotees-data.ts` : les deux premiers extraits
 * sont lisibles avec leurs annotations, la suite est masquée (floutée, non
 * sélectionnable) — la promesse Premium se vérifie au lieu de se croire.
 */
export type CorrectionPreviewData = {
  titre: string;
  contexte: string;
  noteIndicative: string;
  /** Extraits affichés en clair, annotations comprises. */
  extraitsVisibles: CopieAnnoteeExtrait[];
  /** Texte de l'extrait suivant, rendu flouté : la suite est dans Premium. */
  suiteMasquee: string;
};

/** Barème de formation de l'épreuve 1 (voir NOTATION_E1_COMMUNE, copies-calibration). */
const BAREME_E1: { label: string; points: string }[] = [
  { label: 'Démonstration', points: '15 pts' },
  { label: 'Introduction', points: '1 pt' },
  { label: 'Présentation', points: '2 pts' },
  { label: 'Conclusion', points: '2 pts' },
];

const TYPE_LABEL: Record<CopieAnnoteeExtrait['annotation']['type'], string> = {
  erreur: 'Erreur relevée',
  'point-fort': 'Point fort',
  methode: 'Point de méthode',
};

export function PremiumCorrectionPreview({ preview }: { preview: CorrectionPreviewData }) {
  return (
    <>
      <h2 className='mt-16 text-center text-2xl font-bold text-ij-text md:text-3xl'>
        Ce que Premium corrige, en vrai
      </h2>
      <p className='mx-auto mt-2 max-w-xl text-center text-sm leading-relaxed text-ij-text-muted'>
        Le début d’une copie annotée du site, annotations visibles, suite masquée : tu vérifies la
        promesse au lieu de la croire.
      </p>

      <section
        className='h-card mx-auto mt-8 max-w-3xl p-6 md:p-8'
        aria-labelledby='correction-preview-title'
      >
        <h3 id='correction-preview-title' className='font-ij-serif text-xl font-bold text-ij-text'>
          {preview.titre} — extrait gratuit
        </h3>
        <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{preview.contexte}</p>
        <p className='mt-1 text-sm font-medium text-ij-text'>{preview.noteIndicative}</p>

        <div className='mt-5 rounded-xl border border-ij-border bg-ij-surface p-5'>
          {preview.extraitsVisibles.map((extrait, idx) => (
            <div key={idx} className={idx > 0 ? 'mt-5' : undefined}>
              <p className='font-ij-serif text-[17px] leading-relaxed text-ij-text'>
                <mark className='rounded bg-ij-accent-soft px-1 text-ij-text'>{extrait.texte}</mark>
              </p>
              <p className='mt-2 border-l-2 border-ij-accent pl-3 text-sm leading-relaxed text-ij-text-muted'>
                <span className='font-bold text-ij-accent'>
                  ↳ {TYPE_LABEL[extrait.annotation.type]} — {extrait.annotation.titre}.{' '}
                </span>
                {extrait.annotation.commentaire}
              </p>
              {extrait.annotation.reformulation ? (
                <p className='mt-2 pl-3 text-sm leading-relaxed text-ij-text'>
                  <span className='font-semibold'>Reformulation attendue : </span>
                  {extrait.annotation.reformulation}
                </p>
              ) : null}
            </div>
          ))}

          <p aria-hidden className='mt-5 select-none leading-relaxed text-transparent blur-[3px]'>
            {preview.suiteMasquee}
          </p>
          <p className='mt-3 text-sm text-ij-text-muted'>
            La suite — annotations complètes, exercices corrigés et points à retravailler — est dans
            Premium.
          </p>
        </div>

        <ul className='mt-5 flex flex-wrap gap-2' aria-label='Barème de formation de l’épreuve 1'>
          {BAREME_E1.map((item) => (
            <li
              key={item.label}
              className='rounded-full bg-ij-accent-soft px-3 py-1 text-[13px] font-bold text-ij-accent'
            >
              {item.label} : {item.points}
            </li>
          ))}
        </ul>
        <p className='mt-3 text-[13px] text-ij-text-muted'>
          Barème de formation de l’épreuve 1, rappelé sur chaque copie annotée.
        </p>
      </section>
    </>
  );
}
