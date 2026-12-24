'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { ExamSessionPicker, useExamSession } from '@/components/account/ExamSessionPicker';
import { getSignedDaysUntilExamForParisDay } from '@/lib/exam-phase';
import {
  examSessionDisplayLabel,
  formatParisDayLong,
} from '@/lib/exam-session';
import { addDaysToDayId, parisDayId } from '@/lib/habit';

/**
 * Partie personnalisée de l'écran de sortie (pièce 2) : session visée,
 * J-x du jour et état de fenêtre, calculés côté client avec les mêmes
 * fonctions pures que le serveur (exam-session / exam-phase, jours
 * Europe/Paris). Aucun blocage : la page reste consultable par tous,
 * connectés ou non, dedans comme dehors de la fenêtre.
 */

type SortieDay = { offset: number; title: string; detail: string };

const SORTIE_DAYS: readonly SortieDay[] = [
  {
    offset: 7,
    title: 'Dernier sujet complet',
    detail:
      'Un sujet complet en conditions réelles — papier, code vierge, minuteur visible. C’est le dernier : ensuite, on allège.',
  },
  {
    offset: 6,
    title: 'Correction à froid',
    detail:
      'Corrige le sujet de la veille à froid, avec la grille. Note les deux ou trois points qui reviennent, rien de plus.',
  },
  {
    offset: 5,
    title: 'Session ciblée',
    detail:
      'Une session courte sur le point le plus faible repéré à la correction. Pas de nouveau sujet complet.',
  },
  {
    offset: 4,
    title: 'Allègement',
    detail:
      'Demi-session ciblée, repérage dans le code vierge (sommaire, index), définitions Par cœur en entretien.',
  },
  {
    offset: 3,
    title: 'Révisions légères',
    detail: 'Relis tes synthèses et tes erreurs corrigées. La charge baisse : c’est voulu, pas un retard.',
  },
  {
    offset: 2,
    title: 'Presque rien',
    detail: 'Un passage léger sur les définitions, puis on arrête tôt. Le repos fait partie de la préparation.',
  },
  {
    offset: 1,
    title: 'Veille — préparation matérielle',
    detail:
      'Prépare le matériel (voir « Conseils de préparation » ci-dessous), vérifie la convocation et le trajet, couche-toi à heure normale.',
  },
] as const;

export function DerniersJoursClient() {
  const { resolved, loaded } = useExamSession();
  const today = new Date();
  const parisDay = parisDayId(today);
  const effectiveDay = resolved.session.effectiveParisDay;
  const signed = getSignedDaysUntilExamForParisDay(parisDay, resolved.effectiveDate);
  const inWindow = signed !== null && signed >= 0 && signed <= 7;
  const windowStartDay = addDaysToDayId(effectiveDay, -7);
  const anchorNote = resolved.isPlanningAnchor
    ? ' Dates calculées sur le repère de planification du 1er juin : le jour officiel de la session de juin 2027 n’est pas communiqué.'
    : '';

  return (
    <div className='space-y-6'>
      <section className='h-card p-4 sm:p-6' aria-labelledby='derniers-jours-session-title'>
        <p className='h-eyebrow'>Ta session</p>
        <h2
          id='derniers-jours-session-title'
          className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'
        >
          Session visée : {loaded ? examSessionDisplayLabel(resolved) : '…'}
        </h2>
        <p className='mt-2 text-[15px] leading-relaxed text-ij-text-muted' role='status'>
          {signed === null
            ? 'J-x indisponible pour cette session.'
            : signed > 0
              ? `Aujourd’hui : J-${signed} avant ${resolved.isPlanningAnchor ? 'le repère de planification' : 'l’épreuve'} (${formatParisDayLong(effectiveDay)}).`
              : signed === 0
                ? resolved.isPlanningAnchor
                  ? 'Aujourd’hui : jour du repère de planification (1er juin 2027) — le jour officiel de la session de juin n’est pas communiqué.'
                  : 'Aujourd’hui : jour J. C’est le jour de l’épreuve.'
                : 'Cette échéance est passée.'}
          {anchorNote}
        </p>
        <div className='mt-4'>
          <ExamSessionPicker variant='card' />
        </div>
      </section>

      {inWindow ? (
        <section
          className='rounded-xl border border-ij-accent/40 bg-ij-accent-soft p-4 sm:p-6'
          aria-labelledby='derniers-jours-fenetre-title'
        >
          <p className='h-eyebrow'>Mode sortie — tu es dans la dernière semaine</p>
          <h2
            id='derniers-jours-fenetre-title'
            className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'
          >
            Le déroulé jour par jour, J-7 → J-1
          </h2>
          <p className='mt-2 text-[15px] leading-relaxed text-ij-text-muted'>
            Allègement progressif : le dernier sujet complet se fait à J-7, puis la charge baisse
            chaque jour. Dans cette phase, ta mission du jour propose déjà des sessions ciblées
            avant le sujet complet — suis-la, elle est composée pour cette fenêtre.
            {anchorNote}
          </p>
          <ol className='mt-4 space-y-3'>
            {SORTIE_DAYS.map((day) => {
              const date = addDaysToDayId(effectiveDay, -day.offset);
              const isToday = signed === day.offset;
              return (
                <li
                  key={day.offset}
                  className={
                    isToday
                      ? 'rounded-lg border border-ij-accent bg-ij-surface p-3.5'
                      : 'rounded-lg border border-ij-border bg-ij-surface/70 p-3.5'
                  }
                >
                  <p className='font-semibold text-ij-text'>
                    J-{day.offset} — {formatParisDayLong(date)} · {day.title}
                    {isToday ? (
                      <span className='ml-2 rounded-full bg-ij-accent px-2 py-0.5 align-middle text-xs font-semibold text-ij-bg'>
                        Aujourd’hui
                      </span>
                    ) : null}
                  </p>
                  <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>{day.detail}</p>
                </li>
              );
            })}
            <li
              className={
                signed === 0
                  ? 'rounded-lg border border-ij-accent bg-ij-surface p-3.5'
                  : 'rounded-lg border border-ij-border bg-ij-surface/70 p-3.5'
              }
            >
              <p className='font-semibold text-ij-text'>
                J-0 — {formatParisDayLong(effectiveDay)} · Jour J
                {signed === 0 ? (
                  <span className='ml-2 rounded-full bg-ij-accent px-2 py-0.5 align-middle text-xs font-semibold text-ij-bg'>
                    Aujourd’hui
                  </span>
                ) : null}
              </p>
              <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>
                Les épreuves, dans les conditions officielles rappelées ci-dessous. Le détail
                pratique est sur la page Jour J.
              </p>
            </li>
          </ol>
        </section>
      ) : (
        <section className='h-card p-4 sm:p-6' aria-labelledby='derniers-jours-apercu-title'>
          <p className='h-eyebrow'>Aperçu</p>
          <h2
            id='derniers-jours-apercu-title'
            className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'
          >
            Ce qui t’attend dans la dernière semaine
          </h2>
          <p className='mt-2 text-[15px] leading-relaxed text-ij-text-muted'>
            À partir de J-7, cet écran passe en mode sortie : un déroulé jour par jour, du dernier
            sujet complet à J-7 jusqu’à la veille matérielle à J-1, avec un allègement progressif.
            Dans cette fenêtre, ta mission du jour propose déjà des sessions ciblées avant le sujet
            complet.
          </p>
          {signed !== null && signed > 7 ? (
            <p className='mt-3 text-[15px] leading-relaxed text-ij-text'>
              Cet écran devient ton écran de sortie à partir du {formatParisDayLong(windowStartDay)}
              {resolved.isPlanningAnchor
                ? ' (date du repère de planification — le jour officiel de la session de juin 2027 n’est pas communiqué)'
                : ''}
              . D’ici là, rien ne change : continue ta phase en cours.
            </p>
          ) : null}
          {signed !== null && signed < 0 ? (
            <p className='mt-3 text-[15px] leading-relaxed text-ij-text'>
              La fenêtre de sortie de cette échéance est terminée. Tu peux changer de session
              visée ci-dessus si tu prépares la suivante.
            </p>
          ) : null}
          <p className='mt-3'>
            <Link
              href='/methodologie/jour-j'
              className='inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 py-2 text-sm font-semibold text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              Voir la page Jour J
              <ArrowRight className='size-4' aria-hidden />
            </Link>
          </p>
        </section>
      )}
    </div>
  );
}
