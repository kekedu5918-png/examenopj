import Link from 'next/link';

import { RapportModeleOfficielPanel } from '@/components/rapport-synthese/RapportModeleOfficielPanel';
import { RapportSyntheseModesShell } from '@/components/rapport-synthese/RapportSyntheseModesShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { BRAVO_RAPPORT_SECTIONS } from '@/data/enquetes/bravo-rapport-transcription';
import {
  PHRASE_ACCROCHE_RAPPORT,
  PHRASE_CONCLUSION_QUALIFICATION_RAPPORT,
  TRAME_RAPPORT_REFERENCE,
} from '@/data/rapport-synthese-trame';

/**
 * Modèle rapport de synthèse réservé au Premium — composant serveur :
 * rendu uniquement si la page a vérifié le droit, absent du HTML public
 * et des bundles clients.
 *
 * Le panneau-gabarit (`RapportModeleOfficielPanel`, composant serveur)
 * est rendu ici, dans le slot « Modèle officiel » : la page atelier ne
 * monte cette section qu'après `hasPremiumAccess()` côté serveur.
 */
export function RapportSyntheseModesSection() {
  return (
    <RapportSyntheseModesShell
      header={(
      <div>
        <h2 id='rapport-modes-title' className='[font-family:Georgia,serif] text-xl font-bold text-[#111113] md:text-2xl'>
          Méthode — rapport de synthèse
        </h2>
        <p className='mt-2 text-sm text-[#5f5f64]'>
          Structure conforme à la trame du modèle de formation ({TRAME_RAPPORT_REFERENCE}). PDF :{' '}
          <Link href='/api/premium/docs/docs/rapport-synthese-officiel.pdf' className='text-[#1b4d3e] hover:underline' target='_blank' rel='noopener noreferrer'>
            rapport-synthese-officiel.pdf
          </Link>
          . </p>
      </div>

      )}
      modele={(
        <div className='space-y-4'>
          <div className='aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#e6e6e1] bg-[#111113]/40 md:aspect-[16/10] md:min-h-[480px]'>
            <iframe
              title='Modèle officiel — rapport de synthèse'
              src='/api/premium/docs/docs/rapport-synthese-officiel.pdf'
              className='h-full min-h-[360px] w-full'
            />
          </div>
          <GlassCard padding='p-6' className='text-sm text-[#111113]'>
            <p className='font-semibold text-[#111113]'>Annotations pédagogiques (aperçu)</p>
            <p className='mt-3 leading-relaxed'>
              L&apos;en-tête reprend le cartouche institutionnel, l&apos;objet en qualifications en majuscules, l&apos;affaire
              (mis en cause), les références et les pièces jointes. La formule d&apos;accroche et la conclusion sont
              imposées, mot pour mot.
            </p>
            <p className='mt-3 text-xs text-ij-warning'>
              Formule d&apos;accroche (texte exact) : « {PHRASE_ACCROCHE_RAPPORT} »
            </p>
            <p className='mt-3 text-xs text-ij-warning'>
              Formule de conclusion — qualification (texte exact) : « {PHRASE_CONCLUSION_QUALIFICATION_RAPPORT} »
            </p>
          </GlassCard>
          <GlassCard padding='p-6' className='text-sm text-[#111113]'>
            <p className='mb-4 font-semibold text-[#111113]'>Panneau-gabarit — la trame vierge, point par point</p>
            <RapportModeleOfficielPanel />
          </GlassCard>
        </div>
      )}
      entrainement={(
        <GlassCard padding='p-6' className='text-sm text-[#111113]'>
          <p className='font-semibold text-[#111113]'>Formulaire d&apos;entraînement</p>
          <p className='mt-2 text-[#5f5f64]'>
            Version interactive complète : à brancher sur les champs obligatoires du modèle officiel. En attendant, utilisez
            l&apos;atelier Premium ci-dessous pour la rédaction chronométrée.
          </p>
        </GlassCard>
      )}
      correction={(
        <GlassCard padding='p-6' className='text-sm text-[#111113]'>
          <p className='font-semibold text-[#111113]'>Exemple corrigé — affaire VERT / VILLA</p>
          <p className='mt-2 text-[#5f5f64]'>
            Le rapport de synthèse de l&apos;enquête Bravo (violences aggravées, affaire VERT / VILLA) est l&apos;exemplaire
            rempli de la trame {TRAME_RAPPORT_REFERENCE} : le même document que le PDF du modèle officiel, reproduit
            ci-dessous section par section. Le panneau-gabarit vierge est dans l&apos;onglet « Modèle officiel ».
          </p>
          <div className='mt-4 max-h-[560px] space-y-4 overflow-y-auto pr-1'>
            {BRAVO_RAPPORT_SECTIONS.map((section) => (
              <pre
                key={section.type}
                className='whitespace-pre-wrap break-words rounded-lg border border-[#e6e6e1] bg-[#f7f7f5] px-3 py-2 font-mono text-[11px] leading-relaxed text-[#111113]'
              >
                {section.content}
              </pre>
            ))}
          </div>
        </GlassCard>
      )}
    />
  );
}
