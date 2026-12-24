import {
  PHRASE_ACCROCHE_RAPPORT,
  PHRASE_CONCLUSION_QUALIFICATION_RAPPORT,
  PHRASE_CONCLUSION_SUITES_RAPPORT,
  TRAME_RAPPORT_POINTS,
  TRAME_RAPPORT_REFERENCE,
} from '@/data/rapport-synthese-trame';

/**
 * Schéma du rapport de synthèse : la trame complète du support
 * A14_04_Rapp_synth_1024 (16 points de passage), source unique partagée
 * avec l'atelier Premium, les sujets d'entraînement et la correction IA
 * (`@/data/rapport-synthese-trame`). Les rapports des enquêtes Alpha et
 * Bravo sont les exemplaires remplis de cette même trame.
 */
export function RapportSyntheseSchema() {
  return (
    <div className='rounded-2xl border border-ij-border bg-ij-surface/40 p-4 md:p-6'>
      <p className='mb-6 text-sm leading-relaxed text-ij-text-muted'>
        Le rapport suit la trame du modèle de formation ({TRAME_RAPPORT_REFERENCE}) : 16 points de passage, dans cet
        ordre, avec des phrases types imposées. C&apos;est cette structure — et elle seule — qui est attendue le jour J.
      </p>

      <ol className='space-y-3'>
        {TRAME_RAPPORT_POINTS.map((point) => (
          <li
            key={point.numero}
            className='rounded-r-xl border border-ij-border border-l-4 border-l-ij-accent bg-ij-surface p-4 pl-5'
          >
            <h3 className='font-display text-base font-bold text-ij-text'>
              {point.numero}. {point.titre}
            </h3>
            <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>{point.detail}</p>
          </li>
        ))}
      </ol>

      <div className='mt-6 space-y-4'>
        <h3 className='font-display text-lg font-bold text-ij-text'>Les phrases types, mot pour mot</h3>
        <blockquote className='rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm leading-relaxed text-ij-text'>
          <span className='mb-1 block text-xs font-bold uppercase tracking-wide text-ij-text-muted'>
            Accroche (point 9)
          </span>
          {PHRASE_ACCROCHE_RAPPORT}
        </blockquote>
        <blockquote className='rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm leading-relaxed text-ij-text'>
          <span className='mb-1 block text-xs font-bold uppercase tracking-wide text-ij-text-muted'>
            Conclusion — qualification (point 12)
          </span>
          {PHRASE_CONCLUSION_QUALIFICATION_RAPPORT}
        </blockquote>
        <blockquote className='rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm leading-relaxed text-ij-text'>
          <span className='mb-1 block text-xs font-bold uppercase tracking-wide text-ij-text-muted'>
            Conclusion — suites (point 13)
          </span>
          {PHRASE_CONCLUSION_SUITES_RAPPORT}
        </blockquote>
        <p className='text-sm leading-relaxed text-ij-text-muted'>
          Et dans L&apos;ENQUETE, toute mesure prise avec l&apos;accord du parquet s&apos;introduit par « Suite à votre
          accord, … ».
        </p>
      </div>
    </div>
  );
}
