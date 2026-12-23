import Link from 'next/link';
import type { ReactNode } from 'react';

import {
  CopieCompleteE2Unlock,
  CopieModeleSuiteUnlock,
  CopiesCalibrationUnlock,
} from '@/components/methodo/CopiesAnnoteesUnlock';
import { OralEntrainementClient } from '@/components/methodo/OralEntrainementClient';
import { OralRecorder } from '@/components/methodo/OralRecorder';
import { COPIE_MODELE_E1, ETIQUETTE_COPIE_MODELE_E1 } from '@/data/methodo/copie-modele-e1';
import { COPIE_COMPLETE_E2, COPIES_CALIBRATION_E1, COPIES_CALIBRATION_E2, ETIQUETTE_COPIES, SUJET_CALIBRATION_E1, SUJET_CALIBRATION_E2 } from '@/data/methodo/copies-calibration';
import { TOUS_MICRO } from '@/data/methodo/exercices-micro';
import { EXERCICES_PARTIELS } from '@/data/methodo/exercices-partiels';
import { type CopieCalibration, type ExerciceGradue,FAMILLE_LABELS } from '@/data/methodo/methodo-types';
import { BANQUE_QUESTIONS, GRILLE_ORAL, PROTOCOLE_ENREGISTREMENT, SCRIPT_BINOME, SUJETS_ORAL } from '@/data/methodo/oral-entrainement';
import { CYCLES, ECHEANCES_PLAN, genererSemaine,PHASES } from '@/data/methodo/plan-vacations';
import type { PlanJournalier } from '@/features/methodologie/plan-journalier';

/**
 * Composants serveur du lot Méthodologie 3+4+5.
 *
 * Point de branchement pour l'intégrateur de la rubrique /methodologie :
 * chaque section ci-dessous est autonome et reçoit ses données de
 * modules `server-only`. Le rendu des corrigés, copies et attendus ne
 * doit être monté que derrière la garde d'accès existante
 * (`getContentAccess`, tier 'full' = Premium/essai) ; les consignes
 * seules peuvent être montrées en accès libre (option A). Voir la page
 * de démonstration locale `src/app/methodo-345-apercu/page.tsx`.
 */

const SERIF = '[font-family:Georgia,serif]';

export function VerrouPremium({ children }: { children: string }) {
  return (
    <div className='rounded-2xl border border-[#1b4d3e]/30 bg-[#e8efe9] p-4 sm:p-5'>
      <p className='text-sm leading-relaxed text-[#111113]'>{children}</p>
      <Link
        href='/pricing'
        className='mt-3 inline-flex min-h-11 items-center rounded-xl bg-[#1b4d3e] px-4 py-2.5 text-sm font-bold text-white'
      >
        Voir l’offre Premium
      </Link>
    </div>
  );
}

function Familles({ exercice }: { exercice: ExerciceGradue }) {
  return (
    <p className='text-xs text-[#5f5f64]'>
      {exercice.familles.map((f) => FAMILLE_LABELS[f]).join(' · ')} — {exercice.origine}
    </p>
  );
}

export function ExerciceCard({ exercice, fullAccess = false }: { exercice: ExerciceGradue; fullAccess?: boolean }) {
  return (
    <article className='rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
      <div className='flex flex-wrap items-baseline justify-between gap-2'>
        <h3 className={`${SERIF} text-lg font-bold leading-snug text-[#111113]`}>{exercice.titre}</h3>
        <span className='rounded-full bg-[#e8efe9] px-2.5 py-1 text-xs font-semibold text-[#1b4d3e]'>
          {exercice.dureeMinutes} min
        </span>
      </div>
      <p className='mt-2 text-sm leading-relaxed text-[#111113]'>{exercice.consigne}</p>
      <p className='mt-2 text-sm leading-relaxed text-[#5f5f64]'>
        <strong className='text-[#111113]'>Production attendue :</strong> {exercice.productionAttendue}
      </p>
      {fullAccess ? (
      <details className='mt-3 rounded-xl bg-[#f7f7f5] p-3'>
        <summary className='cursor-pointer text-sm font-semibold text-[#1b4d3e]'>
          Corrigé et grille d’auto-notation (Premium)
        </summary>
        <div className='mt-2 space-y-2'>
          {exercice.corrige.map((p, i) => (
            <p key={i} className='text-sm leading-relaxed text-[#111113]'>{p}</p>
          ))}
          <ul className='mt-2 space-y-1.5'>
            {exercice.grille.map((g) => (
              <li key={g.critere} className='text-sm text-[#111113]'>
                <strong>{g.points}/20 — {g.critere}.</strong>{' '}
                <span className='text-[#5f5f64]'>{g.attendu}</span>
              </li>
            ))}
          </ul>
        </div>
      </details>
      ) : (
        <p className='mt-3 rounded-xl bg-[#f7f7f5] p-3 text-sm text-[#5f5f64]'>
          Le corrigé et la grille d’auto-notation sont dans le Premium — la consigne, elle, reste en lecture libre.
        </p>
      )}
      <div className='mt-3'>
        <Familles exercice={exercice} />
      </div>
    </article>
  );
}

export function ExercicesGraduesSection({ fullAccess = false }: { fullAccess?: boolean }) {
  return (
    <section aria-label='Exercices de production gradués'>
      <h2 className={`${SERIF} text-2xl font-bold text-[#111113]`}>Exercices gradués</h2>
      <p className='mt-1 text-sm text-[#5f5f64]'>
        {TOUS_MICRO.length} micro-exercices (5 à 15 min, à faire un jour de vacation) et {EXERCICES_PARTIELS.length}{' '}
        exercices partiels (30 à 60 min, pour ton premier jour de repos). La consigne se lit gratuitement ; le corrigé et la grille sont en Premium.
      </p>
      <h3 className={`${SERIF} mt-6 text-xl font-bold text-[#111113]`}>Micro-exercices</h3>
      <div className='mt-3 grid gap-3'>
        {TOUS_MICRO.map((e) => (
          <ExerciceCard key={e.id} exercice={e} fullAccess={fullAccess} />
        ))}
      </div>
      <h3 className={`${SERIF} mt-8 text-xl font-bold text-[#111113]`}>Exercices partiels</h3>
      <div className='mt-3 grid gap-3'>
        {EXERCICES_PARTIELS.map((e) => (
          <ExerciceCard key={e.id} exercice={e} fullAccess={fullAccess} />
        ))}
      </div>
    </section>
  );
}

function CopieCard({ copie }: { copie: CopieCalibration }) {
  const niveauLabel = { faible: 'Copie faible', moyenne: 'Copie moyenne', bonne: 'Bonne copie' }[copie.niveau];
  return (
    <article className='rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
      <div className='flex flex-wrap items-baseline justify-between gap-2'>
        <h4 className={`${SERIF} text-lg font-bold text-[#111113]`}>{niveauLabel}</h4>
        <span className='rounded-full bg-[#e8efe9] px-2.5 py-1 text-sm font-bold text-[#1b4d3e]'>
          {String(copie.noteIndicative).replace('.', ',')}/20
        </span>
      </div>
      <p className='mt-1 text-xs italic text-[#5f5f64]'>{ETIQUETTE_COPIES}</p>
      <ul className='mt-3 space-y-1.5'>
        {copie.notation.map((n) => (
          <li key={n.critere} className='text-sm text-[#111113]'>
            <strong>{String(n.points).replace('.', ',')} — {n.critere}.</strong>{' '}
            <span className='text-[#5f5f64]'>{n.attendu}</span>
          </li>
        ))}
      </ul>
      <div className='mt-3 space-y-3'>
        {copie.annotations.map((a, i) => (
          <blockquote key={i} className='rounded-xl bg-[#f7f7f5] p-3'>
            <p className='text-sm italic leading-relaxed text-[#111113]'>{a.extrait}</p>
            <p className='mt-1.5 text-sm leading-relaxed text-[#111113]'>
              <strong className='text-[#1b4d3e]'>
                {a.type === 'point-fort' ? 'Point fort' : a.type === 'erreur' ? 'Erreur' : 'Méthode'} —{' '}
                {FAMILLE_LABELS[a.famille]} :
              </strong>{' '}
              {a.commentaire}
            </p>
            {a.reformulation ? (
              <p className='mt-1.5 text-sm leading-relaxed text-[#111113]'>
                <strong>Reformulation attendue :</strong> {a.reformulation}
              </p>
            ) : null}
          </blockquote>
        ))}
      </div>
      <p className='mt-3 text-sm leading-relaxed text-[#111113]'>{copie.synthese}</p>
    </article>
  );
}

export function CopiesCalibrationSection({
  fullAccess = false,
  clientUnlock = false,
}: {
  fullAccess?: boolean;
  /**
   * Page en ISR (lot cap-9-2) : le rendu serveur reste verrouillé et
   * les visiteurs autorisés débloquent côté client via
   * `/api/premium/copies-annotees` (voir `CopiesAnnoteesUnlock`).
   */
  clientUnlock?: boolean;
}) {
  return (
    <section aria-label='Copies de calibration'>
      <h2 className={`${SERIF} text-2xl font-bold text-[#111113]`}>Copies de calibration : le même sujet, trois niveaux</h2>
      <p className='mt-1 text-sm italic text-[#5f5f64]'>{ETIQUETTE_COPIES}</p>
      {[
        { sujet: SUJET_CALIBRATION_E1, copies: COPIES_CALIBRATION_E1, label: 'Épreuve 1 — droit pénal (3 h, coefficient 2)' },
        { sujet: SUJET_CALIBRATION_E2, copies: COPIES_CALIBRATION_E2, label: 'Épreuve 2 — procédure pénale (4 h, coefficient 3)' },
      ].map(({ sujet, copies, label }) => (
        <div key={sujet.id} className='mt-6'>
          <h3 className={`${SERIF} text-xl font-bold text-[#111113]`}>{label} : {sujet.titre}</h3>
          <div className='mt-2 rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
            {sujet.enonce.map((p, i) => (
              <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113] first:mt-0'>{p}</p>
            ))}
            <ul className='mt-2 list-disc pl-5 text-sm text-[#5f5f64]'>
              {sujet.consignes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          {fullAccess ? (
          <div className='mt-3 grid gap-3'>
            {copies.map((c) => (
              <CopieCard key={c.id} copie={c} />
            ))}
          </div>
          ) : clientUnlock ? (
            <CopiesCalibrationUnlock epreuve={sujet.epreuve}>
              <div className='mt-3'>
                <VerrouPremium>
                  Les trois copies annotées de ce sujet (faible, moyenne, bonne, avec notes indicatives et
                  reformulations attendues) sont incluses dans le Premium. Le sujet et ses consignes restent en
                  lecture libre.
                </VerrouPremium>
              </div>
            </CopiesCalibrationUnlock>
          ) : (
            <div className='mt-3'>
              <VerrouPremium>
                Les trois copies annotées de ce sujet (faible, moyenne, bonne, avec notes indicatives et
                reformulations attendues) sont incluses dans le Premium. Le sujet et ses consignes restent en
                lecture libre.
              </VerrouPremium>
            </div>
          )}
        </div>
      ))}
{fullAccess ? (
      <div className='mt-8'>
        <h3 className={`${SERIF} text-xl font-bold text-[#111113]`}>{COPIE_COMPLETE_E2.titre}</h3>
        <p className='mt-1 text-sm text-[#5f5f64]'>
          Note indicative reconstruite : {String(COPIE_COMPLETE_E2.noteIndicative).replace('.', ',')}/20 —{' '}
          {COPIE_COMPLETE_E2.dureeReelle}. {COPIE_COMPLETE_E2.volume}
        </p>
        <div className='mt-3 rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
          <h4 className={`${SERIF} text-lg font-bold text-[#111113]`}>Articulation ({COPIE_COMPLETE_E2.articulation.length} cartouches)</h4>
          <ol className='mt-2 space-y-2.5'>
            {COPIE_COMPLETE_E2.articulation.map((c) => (
              <li key={c.numero} className='text-sm leading-relaxed text-[#111113]'>
                <strong>PV n°{c.numero} — {c.titre}</strong>
                {c.lignes.map((l, i) => (
                  <span key={i} className='block pl-3 text-[#5f5f64]'>— {l}</span>
                ))}
              </li>
            ))}
          </ol>
          <h4 className={`${SERIF} mt-6 text-lg font-bold text-[#111113]`}>{COPIE_COMPLETE_E2.pvRedige.titre}</h4>
          {COPIE_COMPLETE_E2.pvRedige.paragraphes.map((p, i) => (
            <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>{p}</p>
          ))}
          <h4 className={`${SERIF} mt-6 text-lg font-bold text-[#111113]`}>{COPIE_COMPLETE_E2.rapport.titre}</h4>
          {COPIE_COMPLETE_E2.rapport.paragraphes.map((p, i) => (
            <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>{p}</p>
          ))}
        </div>
      </div>
      ) : clientUnlock ? (
        <CopieCompleteE2Unlock>
          <div className='mt-8'>
            <VerrouPremium>
              La copie complète d’épreuve 2 (articulation, PV rédigé et rapport) est incluse dans le Premium.
            </VerrouPremium>
          </div>
        </CopieCompleteE2Unlock>
      ) : (
        <div className='mt-8'>
          <VerrouPremium>
            La copie complète d’épreuve 2 (articulation, PV rédigé et rapport) est incluse dans le Premium.
          </VerrouPremium>
        </div>
      )}
    </section>
  );
}

export function CopieModeleE1Section({
  fullAccess = false,
  clientUnlock = false,
}: {
  fullAccess?: boolean;
  /** Page en ISR : déblocage client via `/api/premium/copies-annotees`. */
  clientUnlock?: boolean;
}) {
  const apercu = COPIE_MODELE_E1.sections.filter((s) => s.apercuGratuit);
  const suite = COPIE_MODELE_E1.sections.filter((s) => !s.apercuGratuit);
  const renderSection = (s: (typeof COPIE_MODELE_E1.sections)[number]) => (
    <div key={s.id} className='mt-5'>
      <h4 className={`${SERIF} text-lg font-bold text-[#111113]`}>{s.titre}</h4>
      {s.paragraphes.map((p, i) => (
        <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>{p}</p>
      ))}
      <p className='mt-2 rounded-xl bg-[#f7f7f5] p-3 text-sm leading-relaxed text-[#111113]'>
        <strong className='text-[#1b4d3e]'>Annotation — {s.bareme} :</strong> {s.annotation}
      </p>
    </div>
  );
  return (
    <section aria-label='Modèle de copie épreuve 1 complet' className='mb-12'>
      <h2 className={`${SERIF} text-2xl font-bold text-[#111113]`}>Modèle de copie épreuve 1 complet, annoté sur le barème</h2>
      <p className='mt-1 text-sm italic text-[#5f5f64]'>{ETIQUETTE_COPIE_MODELE_E1}</p>
      <p className='mt-2 text-sm text-[#5f5f64]'>
        Une copie entière, du premier mot à la conclusion : ouverture imposée, démonstration infraction par infraction
        (matériel → moral → légal, phrase PRQC), conclusion par personne puis concours. L’ouverture et la première
        démonstration se lisent gratuitement ; la suite est en Premium.
      </p>
      <div className='mt-4 rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
        <h3 className={`${SERIF} text-xl font-bold text-[#111113]`}>{COPIE_MODELE_E1.sujetTitre}</h3>
        {COPIE_MODELE_E1.sujet.map((p, i) => (
          <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>{p}</p>
        ))}
        <h3 className={`${SERIF} mt-6 text-xl font-bold text-[#111113]`}>La copie</h3>
        <p className='mt-2 text-sm font-semibold leading-relaxed text-[#111113]'>{COPIE_MODELE_E1.ouverture}</p>
        <ul className='mt-1.5 space-y-1'>
          {COPIE_MODELE_E1.introductionListe.map((l) => (
            <li key={l} className='text-sm leading-relaxed text-[#111113]'>{l}</li>
          ))}
        </ul>
        <p className='mt-2 rounded-xl bg-[#f7f7f5] p-3 text-sm leading-relaxed text-[#111113]'>
          <strong className='text-[#1b4d3e]'>Annotation — Introduction (1 pt) et présentation (2 pts) :</strong> la phrase
          d’ouverture est reproduite exactement, la liste est numérotée et contextualisée, et chaque développement
          reprend cet ordre — c’est ce qui rend la copie lisible et notée comme « terminée ».
        </p>
        {apercu.map(renderSection)}
        {fullAccess ? (
          <>
            {suite.map(renderSection)}
            <h4 className={`${SERIF} mt-6 text-lg font-bold text-[#111113]`}>La copie relue sur le barème de formation (15 / 1 / 2 / 2)</h4>
            <ul className='mt-2 space-y-1.5'>
              {COPIE_MODELE_E1.notation.map((n) => (
                <li key={n.critere} className='text-sm text-[#111113]'>
                  <strong>{n.points} pts — {n.critere}.</strong>{' '}
                  <span className='text-[#5f5f64]'>{n.attendu}</span>
                </li>
              ))}
            </ul>
          </>
        ) : clientUnlock ? (
          <CopieModeleSuiteUnlock>
            <div className='mt-5'>
              <VerrouPremium>
                La suite de la copie — abus de confiance, rôle de Yassine (faux, complicité, recel), tentative
                d’escroquerie, conclusion par personne et concours d’infractions, avec les annotations sur le barème —
                est incluse dans le Premium. L’ouverture et la première démonstration restent en lecture libre.
              </VerrouPremium>
            </div>
          </CopieModeleSuiteUnlock>
        ) : (
          <div className='mt-5'>
            <VerrouPremium>
              La suite de la copie — abus de confiance, rôle de Yassine (faux, complicité, recel), tentative
              d’escroquerie, conclusion par personne et concours d’infractions, avec les annotations sur le barème —
              est incluse dans le Premium. L’ouverture et la première démonstration restent en lecture libre.
            </VerrouPremium>
          </div>
        )}
      </div>
    </section>
  );
}

export function PlanVacationsSection({ fullAccess = false }: { fullAccess?: boolean }) {
  return (
    <section aria-label='Plan hebdomadaire selon les vacations'>
      <h2 className={`${SERIF} text-2xl font-bold text-[#111113]`}>Plan hebdomadaire : tes vacations d’abord</h2>
      <p className='mt-1 text-sm text-[#5f5f64]'>
        Le planning suit tes vacations, pas l’inverse. Pour chaque cycle et chaque phase, la charge hebdomadaire est plafonnée — et le plafond est affiché.
      </p>
      <div className='mt-3 grid gap-3 sm:grid-cols-2'>
        {ECHEANCES_PLAN.map((e) => (
          <div key={e.id} className='rounded-2xl border border-[#e6e6e1] bg-white p-4'>
            <p className={`${SERIF} text-base font-bold text-[#111113]`}>{e.label}</p>
            <p className='mt-1 text-sm leading-relaxed text-[#5f5f64]'>{e.detail}</p>
          </div>
        ))}
      </div>
{fullAccess ? (
      <>
      {PHASES.map((phase) => (
        <div key={phase.id} className='mt-6'>
          <h3 className={`${SERIF} text-xl font-bold text-[#111113]`}>{phase.label}</h3>
          <p className='mt-1 text-sm text-[#5f5f64]'>{phase.regle}</p>
          <div className='mt-3 grid gap-3 lg:grid-cols-3'>
            {CYCLES.map((cycle) => {
              const semaine = genererSemaine(cycle.id, phase.id);
              return (
                <div key={cycle.id} className='rounded-2xl border border-[#e6e6e1] bg-white p-4'>
                  <p className={`${SERIF} text-base font-bold text-[#111113]`}>{cycle.label}</p>
                  <p className='mt-1 text-xs font-semibold uppercase tracking-wide text-[#1b4d3e]'>
                    Charge : {semaine.chargeTotaleMinutes} min / plafond {semaine.plafondMinutes} min
                  </p>
                  <ul className='mt-2 space-y-1.5'>
                    {semaine.sessions.map((s, i) => (
                      <li key={i} className='text-sm leading-relaxed text-[#111113]'>
                        <strong>{s.jour} — {s.dureeMinutes > 0 ? `${s.dureeMinutes} min` : 'repos'} :</strong>{' '}
                        <span className='text-[#5f5f64]'>{s.activite}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <ul className='mt-6 list-disc space-y-1 pl-5 text-sm text-[#111113]'>
        {genererSemaine('jour-repos', 'proche').regles.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      </>
      ) : (
        <div className='mt-6'>
          <VerrouPremium>
            Le plan détaillé semaine par semaine (sessions par jour de vacation, durées et charge plafonnée,
            pour chaque cycle et chaque phase d’échéance) est inclus dans le Premium. Les échéances et le
            principe — tes vacations d’abord — restent en lecture libre.
          </VerrouPremium>
        </div>
      )}
    </section>
  );
}

export function PlanJournalierSection({
  fullAccess = false,
  plan,
  cycleLabel,
}: {
  fullAccess?: boolean;
  plan: PlanJournalier;
  cycleLabel: string;
}) {
  return (
    <section aria-label='Plan personnalisé jour par jour' className='mt-10'>
      <h2 className={`${SERIF} text-2xl font-bold text-[#111113]`}>Ton plan jour par jour — {cycleLabel}</h2>
      <p className='mt-1 text-sm text-[#5f5f64]'>
        Voici tes 14 prochains jours, jour par jour, à partir de la semaine type ci-dessus : un micro-exercice les jours de vacation, un partiel à ton premier repos, un sujet entier au grand repos quand la phase le prévoit, et du repos protégé. Charge
        plafonnée à {plan.plafondMinutes} min par semaine calendaire
        {plan.semaines.map((s) => ` · semaine du ${s.semaineDebut} : ${s.totalMinutes}/${s.plafondMinutes} min`).join('')}.
      </p>
      {fullAccess ? (
        <ol className='mt-4 grid gap-3'>
          {plan.jours.map((j) => (
            <li key={j.date} className='rounded-2xl border border-[#e6e6e1] bg-white p-4'>
              <div className='flex flex-wrap items-baseline justify-between gap-2'>
                <p className={`${SERIF} text-base font-bold capitalize text-[#111113]`}>{j.label}</p>
                <span className='rounded-full bg-[#e8efe9] px-2.5 py-1 text-xs font-semibold text-[#1b4d3e]'>
                  {j.dureeMinutes > 0 ? `${j.dureeMinutes} min` : 'repos protégé'}
                  {j.plafonnee ? ' · plafonné' : ''}
                </span>
              </div>
              <p className='mt-1 text-sm leading-relaxed text-[#5f5f64]'>{j.activite}</p>
            </li>
          ))}
        </ol>
      ) : (
        <div className='mt-4'>
          <VerrouPremium>
            Le plan jour par jour daté (tes 14 prochains jours, construits à partir de tes vacations, avec une charge plafonnée par semaine) est inclus dans le Premium. La semaine type et le principe — tes vacations d’abord — restent en lecture libre.
          </VerrouPremium>
        </div>
      )}
    </section>
  );
}

export function OralSection({ fullAccess = false }: { fullAccess?: boolean }): ReactNode {
  return (
    <section aria-label='Entraînement oral'>
      <h2 className={`${SERIF} text-2xl font-bold text-[#111113]`}>Oral : s’entraîner seul, comme en salle</h2>
      <p className='mt-1 text-sm text-[#5f5f64]'>
        Tu tires un sujet parmi {SUJETS_ORAL.length}, tu prépares en 40 minutes au minuteur, tu t’enregistres, puis tu te notes avec la grille d’écoute sur 20. En plus : une banque de {BANQUE_QUESTIONS.length} questions types, classées par famille.
      </p>
      <div className='mt-4'>
        <OralRecorder preparationMinutes={40} fallbackText={PROTOCOLE_ENREGISTREMENT[1]} />
      </div>
      <div className='mt-4'>
        <OralEntrainementClient sujets={SUJETS_ORAL} grille={GRILLE_ORAL} fullAccess={fullAccess} />
      </div>
      <div className='mt-4 grid gap-3 lg:grid-cols-2'>
        <div className='rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
          <h3 className={`${SERIF} text-lg font-bold text-[#111113]`}>S’enregistrer</h3>
          {PROTOCOLE_ENREGISTREMENT.map((p, i) => (
            <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>{p}</p>
          ))}
        </div>
        <div className='rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
          <h3 className={`${SERIF} text-lg font-bold text-[#111113]`}>{SCRIPT_BINOME.titre}</h3>
          <ol className='mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[#111113]'>
            {SCRIPT_BINOME.etapes.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ol>
        </div>
      </div>
      <div className='mt-4 rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
        <h3 className={`${SERIF} text-lg font-bold text-[#111113]`}>Banque de questions types, par famille</h3>
        <div className='mt-2 grid gap-2'>
          {BANQUE_QUESTIONS.map((q) => (
            <details key={q.id} className='rounded-xl bg-[#f7f7f5] p-3'>
              <summary className='cursor-pointer text-sm font-semibold text-[#111113]'>
                {FAMILLE_LABELS[q.famille]} — {q.question}
              </summary>
              {fullAccess ? (
              <p className='mt-1.5 text-sm leading-relaxed text-[#5f5f64]'>
                <strong className='text-[#1b4d3e]'>Bonne réponse :</strong> {q.attendu}
              </p>
              ) : (
                <p className='mt-1.5 text-sm text-[#5f5f64]'>Réponse attendue incluse dans le Premium.</p>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
