import { GlassCard } from '@/components/ui/GlassCard';

/**
 * Modèles d'articulation réservés au Premium — composant serveur :
 * le contenu n'est rendu que si la page a vérifié le droit Premium,
 * il ne figure donc ni dans le HTML public ni dans les bundles clients.
 */
export function ArticulationModeleBravo() {
  return (

        <GlassCard padding='p-6' className='space-y-5 text-sm text-ij-text'>
          <div>
            <p className='font-sans text-lg font-bold text-ij-text'>Modèle officiel — enquête BRAVO (36 actes)</p>
            <p className='mt-1 text-xs text-ij-text-subtle'>Structure type d&apos;articulation en flagrance — formation OPJ</p>
          </div>
          <div className='rounded-lg border border-ij-border bg-ij-surface p-4 font-mono text-[11px] text-ij-text'>
            <p className='mb-3 font-sans text-[10px] font-bold uppercase tracking-wide text-ij-warning'>Règles de forme</p>
            <ul className='space-y-1.5 text-ij-text-subtle'>
              <li>• Numérotation continue : <strong className='text-ij-text'>01, 02, 03…</strong> (jamais de saut)</li>
              <li>• Dates en format <strong className='text-ij-text'>JJ/MM/AA</strong> — heures en <strong className='text-ij-text'>HHhMM</strong></li>
              <li>• Intitulés en <strong className='text-ij-text'>MAJUSCULES</strong> (ex. PROCÈS-VERBAL DE FLAGRANCE)</li>
              <li>• Avis parquet obligatoire après chaque prolongation de GAV</li>
              <li>• CR téléphonique : à positionner <em>avant</em> l&apos;acte qui suit l&apos;information du parquet</li>
            </ul>
          </div>
          <div>
            <p className='mb-2 font-sans text-xs font-bold uppercase tracking-wide text-ij-text-subtle'>Structure type (36 actes)</p>
            <ol className='space-y-1 text-ij-text-subtle'>
              {[
                '01 — PV de flagrance (ouverture de procédure)',
                '02 — CR téléphonique parquet (saisine)',
                '03 — PV de transport sur les lieux',
                '04 — PV de constatations',
                '05 — PV d\'audition victime',
                '06 — PV de placement en GAV (MEC)',
                '07 — Notification des droits GAV',
                '08 — Avis famille / consulat',
                '09 — CR téléphonique parquet (GAV)',
                '10 — PV d\'audition MEC (1ère)',
                '… — (actes de perquisition, saisies, confrontations…)',
                'N-2 — PV de fin de GAV / déferrement ou remise en liberté',
                'N-1 — CR téléphonique parquet (fin de GAV)',
                'N — PV de clôture de procédure',
              ].map((item) => (
                <li key={item} className='font-mono text-[11px]'>{item}</li>
              ))}
            </ol>
          </div>
          <p className='text-xs text-ij-text-subtle'>
            Vérifie les intitulés exacts sur le support officiel de ton centre de formation.
          </p>
        </GlassCard>
  );
}

export function ArticulationModeleIncidente() {
  return (

        <GlassCard padding='p-6' className='space-y-5 text-sm text-ij-text'>
          <div>
            <p className='font-sans text-lg font-bold text-ij-text'>Enquête incidente</p>
            <p className='mt-1 text-xs text-ij-text-subtle'>Changement de cadre en cours d&apos;enquête</p>
          </div>
          <div className='rounded-lg border border-ij-accent/20 bg-ij-accent-soft p-4 text-sm text-ij-text'>
            <p className='font-semibold text-ij-text'>Principe</p>
            <p className='mt-2'>
              Une enquête incidente survient lorsqu&apos;au cours d&apos;une enquête principale (ex. flagrance),
              les policiers découvrent une <strong className='text-ij-text'>infraction distincte</strong> qui nécessite
              un cadre d&apos;enquête différent ou une nouvelle procédure.
            </p>
          </div>
          <div>
            <p className='mb-2 font-sans text-xs font-bold uppercase tracking-wide text-ij-text-subtle'>Règles de numérotation</p>
            <ul className='space-y-2 text-ij-text-subtle'>
              <li className='flex gap-2'><span className='text-ij-accent'>→</span>La numérotation repart de <strong className='text-ij-text'>01</strong> dans la nouvelle procédure incidente</li>
              <li className='flex gap-2'><span className='text-ij-accent'>→</span>Chaque procédure dispose de son propre <strong className='text-ij-text'>numéro de procédure</strong></li>
              <li className='flex gap-2'><span className='text-ij-accent'>→</span>Un <strong className='text-ij-text'>CR téléphonique parquet</strong> est obligatoire pour informer de l&apos;ouverture de la procédure incidente</li>
              <li className='flex gap-2'><span className='text-ij-accent'>→</span>Les deux procédures sont ensuite <strong className='text-ij-text'>jointes</strong> dans le même bordereau de transmission</li>
            </ul>
          </div>
          <div className='rounded-lg border border-ij-border bg-ij-surface p-4'>
            <p className='mb-2 font-sans text-xs font-bold uppercase tracking-wide text-ij-text-subtle'>Cas fréquents à l&apos;examen</p>
            <ul className='space-y-1.5 text-ij-text-subtle'>
              <li>• Découverte de stupéfiants lors d&apos;une perquisition vol</li>
              <li>• Violence sur fonctionnaire lors d&apos;une interpellation</li>
              <li>• Infraction routière révélée lors d&apos;un contrôle d&apos;identité</li>
              <li>• Port d&apos;arme découvert lors d&apos;une fouille de sécurité</li>
            </ul>
          </div>
          <p className='text-xs text-ij-text-subtle'>
            Vérifie la structure exacte sur le support de ton centre de formation.
          </p>
        </GlassCard>
  );
}
