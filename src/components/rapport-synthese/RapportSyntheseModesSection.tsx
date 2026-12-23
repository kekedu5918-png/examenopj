import Link from 'next/link';

import { RapportSyntheseModesShell } from '@/components/rapport-synthese/RapportSyntheseModesShell';
import { GlassCard } from '@/components/ui/GlassCard';

/**
 * Modèle rapport de synthèse réservé au Premium — composant serveur :
 * rendu uniquement si la page a vérifié le droit, absent du HTML public
 * et des bundles clients.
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
          Structure conforme au support officiel. PDF :{' '}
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
              (mis en cause), les références et les pièces jointes. La formule d&apos;introduction et la conclusion sont
              imposées — voir PDF et cours garde à vue et audition libre.
            </p>
            <p className='mt-3 text-xs text-ij-warning'>
              Formule d&apos;introduction (à recaler sur le support officiel) : « J&apos;ai l&apos;honneur de vous rendre compte
              des résultats de l&apos;enquête diligentée en [cadre], conformément aux instructions citées en référence,
              assisté des [qualité des agents] du service et pour laquelle vous avez été tenu régulièrement informé. »
            </p>
            <p className='mt-3 text-xs text-ij-warning'>
              Formule de conclusion (schéma) : « Des éléments rassemblés au cours de cette enquête, il ressort que le nommé
              [NOM Prénom] pourrait faire l&apos;objet de poursuites pour [qualifications complètes avec circonstances
              aggravantes], faits prévus par [articles définissant] et réprimés par [articles réprimant] du code pénal. »
            </p>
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
            Contenu corrigé annoté : à intégrer depuis le support officiel — ne pas inventer d&apos;exemple.
          </p>
        </GlassCard>
      )}
    />
  );
}
