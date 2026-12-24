import Link from 'next/link';
import { ArrowRight, ListOrdered } from 'lucide-react';

import { GlassCard } from '@/components/ui/GlassCard';
import { ENQUETES } from '@/data/enquetes-data';
import {
  PHRASE_ACCROCHE_RAPPORT,
  PHRASE_CONCLUSION_QUALIFICATION_RAPPORT,
  PHRASE_CONCLUSION_SUITES_RAPPORT,
} from '@/data/rapport-synthese-trame';

const STEPS = [
  { n: 1, t: 'FAITS', d: 'Que s’est-il passé ?' },
  { n: 2, t: 'QUALIFICATION', d: 'Quelle(s) infraction(s) ?' },
  { n: 3, t: 'ARTICLES', d: 'Quels textes ?' },
  { n: 4, t: 'CADRE', d: 'Quelle procédure applicable ?' },
  { n: 5, t: 'ACTES', d: 'Quels actes de police judiciaire ?' },
] as const;

/** // TODO: enrichir exemples annotés et listes exhaustives cartouches (support ME1). */
export function Epreuve2Methodology() {
  return (
    <div className='mx-auto max-w-5xl space-y-16 px-6 pb-16'>
      <p className='text-center text-lg text-ij-text'>
        Trois exercices en 4 heures. Chacun obéit à une logique précise. Cette page te donne la méthode exacte pour
        chacun.
      </p>

      <nav
        aria-label='Sommaire Épreuve 2'
        className='flex flex-wrap justify-center gap-3 border-b border-ij-border pb-8 text-sm'
      >
        <a href='#e2-pv' className='rounded-full border border-ij-border bg-ij-surface px-4 py-2 text-ij-text hover:border-ij-accent/40'>
          1. Rédaction de PV
        </a>
        <a href='#e2-art' className='rounded-full border border-ij-border bg-ij-surface px-4 py-2 text-ij-text hover:border-ij-accent/40'>
          2. Articulation
        </a>
        <a href='#e2-rapport' className='rounded-full border border-ij-border bg-ij-surface px-4 py-2 text-ij-text hover:border-ij-accent/40'>
          3. Rapport de synthèse
        </a>
      </nav>

      <section id='e2-pv' className='scroll-mt-28'>
        <h2 className='font-display text-2xl font-bold text-ij-text md:text-3xl'>1. La rédaction de PV</h2>
        <p className='mt-3 text-ij-text-muted'>
          Le thème est tiré au sort le jour J. Le modèle de PV doit être su par cœur. Les cartouches sont obligatoires et
          immuables.
        </p>

        <div className='mt-8 space-y-6'>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold uppercase tracking-wide text-ij-text-muted'>Les cartouches obligatoires</h3>
            <p className='mt-2 text-sm leading-relaxed text-ij-text'>
              {/* TODO: liste exhaustive alignée support officiel de procédure pénale policière — saisines, GAV, interpellations, auditions, etc. */}
              Liste complète à recaler sur votre support « procès-verbaux » : une cartouche par type d’acte, mentions
              d’identité OPJ/APJ, références d’articles, chronologie et renvois aux pièces jointes.
            </p>
          </GlassCard>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold uppercase tracking-wide text-ij-text-muted'>Structure imposée</h3>
            <p className='text-sm text-ij-text'>Début (identification, cadre) → corps (faits télégraphiques) → clôture (mentions légales, signatures).</p>
          </GlassCard>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold uppercase tracking-wide text-ij-text-muted'>Formules exactes</h3>
            <p className='text-sm text-ij-text'>Les formulations officielles du programme doivent être récitées mot à mot où l’examen l’exige.</p>
          </GlassCard>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold uppercase tracking-wide text-ij-text-muted'>Erreurs qui coûtent des points</h3>
            <ul className='mt-2 list-inside list-disc space-y-1 text-sm text-ij-text'>
              <li>Cartouche incomplète ou titre erroné</li>
              <li>Confusion de cadre (flagrance / préliminaire)</li>
              <li>Faits narratifs au lieu d’actes datés et qualifiés</li>
            </ul>
          </GlassCard>
        </div>

        <div className='mt-8 overflow-x-auto rounded-xl border border-ij-border'>
          <table className='w-full min-w-[520px] text-left text-sm'>
            <thead>
              <tr className='border-b border-ij-border bg-ij-surface'>
                <th className='px-4 py-3 text-ij-text-muted'>Thème (exemple)</th>
                <th className='px-4 py-3 text-ij-text-muted'>Enquête associée</th>
                <th className='px-4 py-3 text-ij-text-muted'>Modèle</th>
              </tr>
            </thead>
            <tbody>
              {ENQUETES.filter((e) => ['alpha', 'bravo', 'delta', 'echo'].includes(e.id)).map((e) => (
                <tr key={e.id} className='border-b border-ij-border'>
                  <td className='px-4 py-3 text-ij-text'>{e.themeCourt ?? e.titre}</td>
                  <td className='px-4 py-3 font-mono text-ij-accent'>{e.code}</td>
                  <td className='px-4 py-3'>
                    <Link href='/entrainement/redaction-pv' className='text-ij-accent hover:underline'>
                      Voir →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className='mt-6 rounded-xl border border-ij-warning/35 bg-ij-warning/10 px-4 py-3 text-sm text-ij-warning'>
          Les modèles sont conformes aux supports officiels. Ils doivent être sus par cœur. Le thème est tiré au sort
          le jour J.
        </p>
      </section>

      <section id='e2-art' className='scroll-mt-28'>
        <h2 className='font-display text-2xl font-bold text-ij-text md:text-3xl'>2. L’articulation de procédure</h2>
        <p className='mt-3 text-ij-text-muted'>
          L’exercice phare de l’épreuve 2. Il teste ta capacité à raisonner comme un OPJ : des faits vers les actes de
          procédure.
        </p>

        <ol className='relative mt-10 space-y-6 border-l border-ij-accent/30 pl-8'>
          {STEPS.map((s) => (
            <li key={s.n} className='relative'>
              <span className='absolute -left-[39px] flex h-8 w-8 items-center justify-center rounded-full bg-ij-accent text-sm font-bold text-ij-bg'>
                {s.n}
              </span>
              <h3 className='font-semibold text-ij-text'>{s.t}</h3>
              <p className='text-sm text-ij-text-muted'>{s.d}</p>
            </li>
          ))}
        </ol>

        <GlassCard padding='p-6' className='mt-10'>
          <h3 className='flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-ij-text-muted'>
            <ListOrdered className='h-4 w-4' aria-hidden />
            Exemple type (situation d&apos;étude)
          </h3>
          <p className='mt-3 text-sm leading-relaxed text-ij-text'>
            {/* TODO: exemple complet annoté étape par étape. */}
            À traiter sur une planche d’enquête (Alpha, Bravo…) : partir des faits du sujet, poser les qualifications,
            citer les articles, verrouiller le cadre puis enchaîner les PV nécessaires sans rupture de logique.
          </p>
          <Link href='/entrainement/articulation' className='mt-4 inline-flex text-sm font-semibold text-ij-accent hover:underline'>
            Exercices d’articulation →
          </Link>
        </GlassCard>

        <ul className='mt-6 list-inside list-disc space-y-2 text-sm text-ij-text-muted'>
          <li>Erreur fréquente : confondre qualification et mesure de sûreté</li>
          <li>Erreur fréquente : oublier la saisine ou l’avis dans le bon ordre</li>
        </ul>
      </section>

      <section id='e2-rapport' className='scroll-mt-28'>
        <h2 className='font-display text-2xl font-bold text-ij-text md:text-3xl'>3. Le rapport de synthèse</h2>
        <p className='mt-3 text-ij-text-muted'>
          Le rapport de synthèse obéit à la trame du modèle de formation (A14_04_Rapp_synth_1024) : 16 points de
          passage, dans l’ordre, et des formules imposées à recopier à l’identique.
        </p>
        <div className='mt-8 space-y-4'>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold text-ij-text-muted'>Structure conforme — la trame en 16 points</h3>
            <p className='mt-2 text-sm leading-relaxed text-ij-text'>
              En-tête institutionnel, titre et lieu/date, bloc rédacteur → procureur, « S/couvert de la voie
              hiérarchique », OBJET, AFFAIRE, REFERENCE, P. JOINTES, accroche, LES FAITS, L’ENQUETE, CONCLUSION
              (qualification puis suites), signature, ETAT CIVIL DES MIS EN CAUSE, VU ET TRANSMIS et DESTINATAIRES.
              Le schéma complet, point par point, est détaillé dans la section « Le rapport de synthèse — Structure
              complète » ci-dessous.
            </p>
          </GlassCard>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold text-ij-text-muted'>Accroche — formule imposée</h3>
            <p className='mt-2 text-sm leading-relaxed text-ij-text'>« {PHRASE_ACCROCHE_RAPPORT} »</p>
          </GlassCard>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold text-ij-text-muted'>Conclusion — qualification, formule imposée</h3>
            <p className='mt-2 text-sm leading-relaxed text-ij-text'>« {PHRASE_CONCLUSION_QUALIFICATION_RAPPORT} »</p>
          </GlassCard>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold text-ij-text-muted'>Conclusion — suites, formule imposée</h3>
            <p className='mt-2 text-sm leading-relaxed text-ij-text'>« {PHRASE_CONCLUSION_SUITES_RAPPORT} »</p>
            <p className='mt-2 text-sm leading-relaxed text-ij-text'>
              Dans L’ENQUETE, une mesure prise avec l’accord du parquet s’introduit par « Suite à votre accord, … ».
            </p>
          </GlassCard>
          <GlassCard padding='p-6'>
            <h3 className='text-sm font-bold text-ij-text-muted'>Ce qu’on évalue</h3>
            <p className='mt-2 text-sm text-ij-text'>
              La conformité à la trame (aucun des 16 points ne doit manquer), les formules imposées recopiées à
              l’identique, l’exhaustivité des faits et des actes, et un état civil complet pour chaque mis en cause.
            </p>
          </GlassCard>
        </div>
      </section>

      <div className='flex justify-center pt-4'>
        <Link
          href='/enquetes'
          className='inline-flex items-center gap-2 rounded-xl bg-ij-accent px-6 py-3 text-sm font-semibold text-ij-bg shadow-lg shadow-ij-accent/20 hover:bg-ij-accent'
        >
          S’entraîner avec les enquêtes
          <ArrowRight className='h-4 w-4' aria-hidden />
        </Link>
      </div>
    </div>
  );
}
