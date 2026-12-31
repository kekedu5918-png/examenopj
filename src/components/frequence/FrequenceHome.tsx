import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { CSSProperties } from 'react';

import { CookieConsentBanner } from '@/components/analytics/CookieConsentBanner';
import type { HomeSceneVol } from '@/components/home/home-product-scene';
import type {
  FrequenceHomeState,
  FrequenceQuestState,
} from '@/lib/frequence-home-state';
import type { MissionQuest } from '@/lib/mission';
import type { RechercheFondamental, RechercheInfraction } from '@/lib/recherche-publique';

import { FrequenceCommandBar } from './FrequenceCommandBar';

/**
 * Accueil FRÉQUENCE (Lot 3 de la refonte, 2026-12-30) — les deux
 * états, dans l'ordre éprouvé par le prototype : héros → commande →
 * parcours (avant la carte fiche) → fiche → relevé → compteurs →
 * portes.
 *
 * - Anonyme (HTML public ISR, identique pour tous) : la mission
 *   STANDARD du jour, composée côté serveur par le vrai
 *   `buildDailyMission` avec des entrées vides — quêtes réelles,
 *   progression 0 assumée, aucun J-x inventé.
 * - Connecté : dès que `/api/home-state` répond, le shell remplace la
 *   mission standard par la mission réelle du compte (progression et
 *   statuts du journal d'activité) et le relevé de semaine par ses
 *   vraies données — ou par l'invitation, tant que le compte n'a
 *   aucune activité (règle du relevé : masqué plutôt que faux).
 *
 * Aucune donnée de démonstration ne subsiste, étiquetée ou non :
 * c'est la fin de l'étiquette « données de démonstration » du
 * prototype, supprimée en supprimant la démo.
 */

export type FrequenceHomeProps = {
  catalogTotal: number;
  fondamentauxTotal: number;
  quizTotal: number;
  flashcardsTotal: number;
  epreuvesTotal: number;
  /** Mission standard anonyme, composée par le serveur. */
  missionQuests: MissionQuest[];
  missionDurationLabel: string | null;
  sceneVol: HomeSceneVol;
  searchInfractions: RechercheInfraction[];
  searchFondamentaux: RechercheFondamental[];
  slugById: Record<string, string>;
  /** État réel du compte connecté, ou `null` (anonyme / pas encore chargé). */
  personal: FrequenceHomeState | null;
};

type QuestView = Pick<
  MissionQuest,
  'id' | 'kind' | 'label' | 'detail' | 'href' | 'target' | 'progress' | 'unit' | 'status'
>;

/** Unités du moteur déjà au pluriel (« questions », « définitions », « cartes »). */
const UNIT_SINGULARS: Record<string, string> = {
  questions: 'question',
  définitions: 'définition',
  cartes: 'carte',
};

function unitLabel(unit: QuestView['unit'], target: number): string {
  if (target > 1) return unit.endsWith('s') ? unit : `${unit}s`;
  return UNIT_SINGULARS[unit] ?? unit;
}

type QuestNodeState = 'done' | 'current' | 'upcoming';

function QuestNodeRow({
  quest,
  index,
  total,
  state,
  showProgress,
}: {
  quest: QuestView;
  index: number;
  total: number;
  state: QuestNodeState;
  showProgress: boolean;
}) {
  const isParCoeur = quest.kind === 'definitions';
  const done = state === 'done';
  const current = state === 'current';
  return (
    <li className='relative flex gap-4 pb-6 last:pb-0'>
      {index < total - 1 ? (
        <span
          aria-hidden
          className={`absolute left-[17px] top-10 h-[calc(100%-2.5rem)] w-px ${
            done ? 'bg-fq-gyro/50' : 'bg-fq-line/10'
          }`}
        />
      ) : null}
      <span
        aria-hidden
        className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-black ${
          isParCoeur
            ? 'bg-fq-brassard text-fq-brassard-ink'
            : done
              ? 'border-2 border-fq-gyro bg-fq-n3 text-fq-gyro'
              : current
                ? 'border-2 border-fq-gyro bg-fq-n3 text-fq-gyro'
                : 'border border-fq-line/15 bg-fq-n2 text-fq-text-3'
        }`}
      >
        {done ? <Check className='size-4' strokeWidth={3.5} /> : index + 1}
      </span>
      <div className='min-w-0 flex-1 pt-1'>
        <p className='flex flex-wrap items-center gap-2'>
          <Link
            href={quest.href}
            className={`text-[15px] font-bold leading-snug hover:underline ${
              done ? 'text-fq-text-2' : 'text-fq-text'
            }`}
          >
            {quest.label}
          </Link>
          {isParCoeur ? (
            <span className='fq-brassard-tag text-[10px]'>Par cœur</span>
          ) : null}
          {/* Sur le panneau mission (#0A1E3C), l'encre tertiaire
              tombe à 4,28:1 — sous le seuil AA mesuré par axe sur le
              rendu réel. L'état « à venir » passe en encre secondaire
              (9,92:1 sur N0, ~8,5:1 sur le panneau) : la distinction
              reste portée par le cercle et la position. */}
          <span className={`fq-mono text-[9px] ${current || done ? 'text-fq-gyro' : 'text-fq-text-2'}`}>
            {done ? 'Fait' : current ? 'En cours' : 'À venir'}
          </span>
        </p>
        <p className='mt-0.5 text-sm leading-snug text-fq-text-2'>
          {quest.detail} ·{' '}
          {showProgress
            ? `${quest.progress}/${quest.target} ${unitLabel(quest.unit, quest.target)}`
            : `${quest.target} ${unitLabel(quest.unit, quest.target)}`}
        </p>
      </div>
    </li>
  );
}

const WEEKDAY = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', timeZone: 'UTC' });
const DAY_LONG = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

function weekdayLabel(parisDay: string): string {
  const label = WEEKDAY.format(new Date(`${parisDay}T12:00:00Z`)).replace('.', '');
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function WeekPanel({ personal }: { personal: FrequenceHomeState }) {
  const week = personal.week;
  const maxActions = Math.max(1, ...week.days.map((d) => d.actions));
  const stats = [
    { v: `${week.streakDays}`, l: 'jours de relève' },
    { v: `${week.activeDays}/7`, l: 'jours actifs' },
    { v: `${week.anchoredPercent} %`, l: `ancrées · ${week.anchoredCount} cartes` },
    { v: `${week.totalActions}`, l: 'actions cette semaine' },
  ];
  return (
    <section className='fq-panel mt-6 p-5' aria-labelledby='fq-semaine-titre' data-fq-week>
      <div className='flex flex-wrap items-baseline justify-between gap-2'>
        <h2 id='fq-semaine-titre' className='fq-mono text-[11px] text-fq-text'>
          Ta semaine
        </h2>
        <span className='fq-mono text-[9px] text-fq-text-3'>7 derniers jours · activité réelle</span>
      </div>
      <ol className='mt-5 flex h-24 items-end gap-2' aria-label='Activité des 7 derniers jours'>
        {week.days.map((d, i) => {
          const date = new Date(`${d.parisDay}T12:00:00Z`);
          return (
            <li
              key={d.parisDay}
              className='flex h-full flex-1 flex-col items-center justify-end gap-2'
              aria-label={`${DAY_LONG.format(date)} : ${d.actions} action${d.actions > 1 ? 's' : ''}`}
            >
              {d.active ? (
                <div
                  aria-hidden
                  className={`fq-week-bar w-full rounded-t-md ${d.isToday ? 'bg-fq-gyro' : 'border border-fq-line/10 bg-fq-n3'}`}
                  style={{ height: `${Math.max(18, Math.round((d.actions / maxActions) * 100))}%`, '--fq-i': i } as CSSProperties}
                />
              ) : (
                <div aria-hidden className='h-1 w-full rounded bg-fq-n3' />
              )}
              <span
                aria-hidden
                className={`fq-mono text-[9px] ${d.isToday ? 'text-fq-gyro' : 'text-fq-text-3'}`}
              >
                {weekdayLabel(d.parisDay)}
              </span>
            </li>
          );
        })}
      </ol>
      <dl className='mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4'>
        {stats.map((s) => (
          <div key={s.l} className='fq-panel-2 px-3 py-2.5 text-center'>
            <dd className='fq-display text-xl text-fq-text'>{s.v}</dd>
            <dt className='fq-mono mt-0.5 text-[9px] text-fq-text-3'>{s.l}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function WeekInvitation({ personal }: { personal: FrequenceHomeState | null }) {
  const state = personal?.week.state ?? 'never';
  const text =
    personal === null
      ? 'Dès ta première session terminée, ton relevé de semaine s’affichera ici : jours de relève, cartes ancrées, activité réelle. Jamais de chiffres d’exemple — seulement les tiens.'
      : state === 'idle'
        ? 'Aucune activité ces 7 derniers jours. Une session relance ta série : ton relevé se recomposera ici, avec tes vraies données.'
        : 'Aucune activité pour le moment. Dès ta première session terminée, ton relevé de semaine s’affichera ici, calculé depuis ton activité réelle.';
  const cta =
    personal !== null
      ? { href: personal.nextAction.href, label: personal.nextAction.ctaLabel }
      : { href: '/entrainement/quiz', label: 'Lancer ma première session' };
  return (
    <section className='fq-panel mt-6 p-5' aria-labelledby='fq-semaine-titre' data-fq-week-empty>
      <h2 id='fq-semaine-titre' className='fq-mono text-[11px] text-fq-text'>
        Ta semaine
      </h2>
      <p className='mt-3 max-w-xl text-[15px] leading-relaxed text-fq-text-2'>{text}</p>
      <Link href={cta.href} className='fq-btn-neutral mt-4 min-h-11 px-4 text-sm'>
        {cta.label}
        {/* Les libellés de mission se terminent déjà par « → » : pas
            de seconde flèche (déduplication de la séquence validée). */}
        {cta.label.endsWith('→') ? null : <ArrowRight className='size-4' aria-hidden />}
      </Link>
    </section>
  );
}

export function FrequenceHome(props: FrequenceHomeProps) {
  const {
    catalogTotal,
    fondamentauxTotal,
    quizTotal,
    flashcardsTotal,
    epreuvesTotal,
    missionQuests,
    missionDurationLabel,
    sceneVol,
    searchInfractions,
    searchFondamentaux,
    slugById,
    personal,
  } = props;

  const quests: QuestView[] = personal ? personal.quests : missionQuests;
  const firstTodoIndex = quests.findIndex((q) => q.status !== 'done');
  const questsDone = personal
    ? personal.questsDone
    : missionQuests.filter((q) => q.status === 'done').length;
  const durationLabel = personal ? personal.missionDurationLabel : missionDurationLabel;
  const firstQuest = quests[firstTodoIndex] ?? null;

  const counters = [
    { value: catalogTotal, label: 'infractions' },
    { value: fondamentauxTotal, label: 'fondamentaux' },
    { value: quizTotal, label: 'questions' },
    { value: flashcardsTotal, label: 'flashcards' },
    { value: epreuvesTotal, label: 'épreuves' },
  ];

  const portes = [
    { href: '/infractions', titre: 'Infractions', detail: `${catalogTotal} fiches, l’essentiel d’abord, le Par cœur en tête.` },
    { href: '/fondamentaux', titre: 'Fondamentaux', detail: `${fondamentauxTotal} fiches de cours, méthodologie comprise.` },
    { href: '/entrainement/quiz', titre: 'Quiz', detail: `${quizTotal} questions corrigées tout de suite, sans punition.` },
    { href: '/entrainement/flashcards', titre: 'Flashcards', detail: `${flashcardsTotal} cartes en révision espacée.` },
    { href: '/entrainement/chaine', titre: 'Chaîne de qualification', detail: 'Relever, qualifier, éléments, PRQC — maillon par maillon.' },
    { href: '/methodologie', titre: 'Méthodologie', detail: 'Les épreuves, leur format et la manière de les traiter.' },
  ];

  return (
    <main id='contenu-principal' data-frequence-surface className='fq-page-enter bg-fq-n0 text-fq-text'>
      <div className='mx-auto w-full max-w-3xl px-4 pb-20 pt-8 sm:px-6'>
        {/* ── Héros ─────────────────────────────────────────── */}
        <section className='fq-rise' style={{ '--fq-i': 0 } as CSSProperties}>
          <p className='fq-mono text-[10px] text-fq-gyro'>
            {personal ? (personal.compassLine ?? 'En service · Canal 01') : 'Canal 01 · Préparation OPJ 2027'}
          </p>
          <h1 className='fq-display mt-3 text-[39px] text-fq-text sm:text-[58px]'>
            {personal ? (
              <>
                La révision{' '}
                <br />
                reprend le service.
              </>
            ) : (
              <>
                La révision{' '}
                <br />
                prend le service.
              </>
            )}
          </h1>
          {personal ? (
            <p className='mt-4 max-w-xl text-base leading-relaxed text-fq-text-2'>
              Bon retour{personal.displayName ? `, ${personal.displayName}` : ''}. Ta mission du
              jour est composée depuis ton activité réelle.
              {personal.weakestTheme ? (
                <>
                  {' '}
                  Point à renforcer :{' '}
                  <Link href={personal.weakestTheme.href} className='font-semibold text-fq-gyro hover:underline'>
                    {personal.weakestTheme.titre}
                  </Link>{' '}
                  — ton record : {Math.round(personal.weakestTheme.bestPercent)} %.
                </>
              ) : null}
            </p>
          ) : (
            <p className='mt-4 max-w-xl text-base leading-relaxed text-fq-text-2'>
              L’essentiel d’abord, le mot pour mot quand il le faut, et une mission du jour qui se
              voit. Pas de pavés : des gestes courts, chaque jour.
            </p>
          )}
        </section>

        {/* ── Consentement cookies : variante FRÉQUENCE, dans le
            flux juste après le héros (la barre du layout se retire
            sur les surfaces FRÉQUENCE — un seul panneau par page). */}
        <div className='fq-rise mt-6' style={{ '--fq-i': 1 } as CSSProperties}>
          <CookieConsentBanner variante='frequence' />
        </div>

        {/* ── Barre de commande (recherche réelle) ──────────── */}
        {/* relative + z-30 : la liste de résultats déborde sur le
            parcours ; elle doit rester au-dessus (interception de
            pointeur mesurée en E2E sans ce niveau). */}
        <section className='fq-rise relative z-30 mt-6' style={{ '--fq-i': 2 } as CSSProperties} aria-label='Recherche'>
          <FrequenceCommandBar
            infractions={searchInfractions}
            fondamentaux={searchFondamentaux}
            slugById={slugById}
          />
        </section>

        {/* ── Parcours du jour (vraies quêtes du moteur de mission) ── */}
        <section
          className='fq-panel-mission fq-rise mt-6 p-5'
          style={{ '--fq-i': 3 } as CSSProperties}
          aria-labelledby='fq-parcours-titre'
          data-fq-parcours
        >
          <div className='flex items-baseline justify-between gap-3'>
            <h2 id='fq-parcours-titre' className='fq-mono text-[11px] text-fq-text'>
              Parcours du jour
            </h2>
            <span className='fq-mono text-[10px] text-fq-text-2'>
              {questsDone}/{quests.length} · {personal ? 'Mission du jour' : 'Mission standard'}
              {durationLabel ? ` · ${durationLabel}` : ''}
            </span>
          </div>
          <ol className='mt-5'>
            {quests.map((quest, i) => (
              <QuestNodeRow
                key={quest.id}
                quest={quest}
                index={i}
                total={quests.length}
                state={quest.status === 'done' ? 'done' : i === firstTodoIndex ? 'current' : 'upcoming'}
                showProgress={personal !== null}
              />
            ))}
          </ol>
          {personal && personal.missionComplete ? (
            <p className='fq-mono mt-2 text-[10px] text-fq-gyro'>Mission du jour terminée</p>
          ) : null}
          {personal ? (
            <Link href={personal.nextAction.href} className='fq-btn-neutral mt-2 w-full'>
              {personal.nextAction.ctaLabel}
              {/* Le libellé de la mission porte déjà sa flèche. */}
            </Link>
          ) : firstQuest ? (
            <Link href={firstQuest.href} className='fq-btn-neutral mt-2 w-full'>
              Continuer la mission <ArrowRight className='size-4' aria-hidden />
            </Link>
          ) : null}
        </section>

        {/* ── Carte fiche : le Vol, segments réels ──────────── */}
        <section className='fq-panel fq-rise mt-6 p-5' style={{ '--fq-i': 4 } as CSSProperties} aria-labelledby='fq-fiche-titre'>
          <div className='flex items-baseline justify-between gap-3'>
            <p className='fq-mono text-[10px] text-fq-text-3'>Fiche · {sceneVol.articleLabel}</p>
            <span className='fq-brassard-tag text-[10px]'>À savoir par cœur</span>
          </div>
          <h2 id='fq-fiche-titre' className='fq-display mt-3 text-3xl text-fq-text'>
            {sceneVol.title}
          </h2>
          {sceneVol.materiel.length > 0 ? (
            <>
              <p className='fq-mono mt-4 text-[9px] text-fq-text-3'>Élément matériel</p>
              <ul className='mt-1.5 space-y-1'>
                {sceneVol.materiel.slice(0, 3).map((segment) => (
                  <li key={segment} className='flex gap-2 text-[15px] font-semibold leading-snug text-fq-text'>
                    <Check className='mt-0.5 size-4 shrink-0 text-fq-gyro' aria-hidden />
                    {segment}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <div className='mt-5 flex flex-wrap gap-2.5'>
            <Link href={sceneVol.ficheHref} className='fq-btn-neutral min-h-11 px-4 text-sm'>
              Ouvrir la fiche <ArrowUpRight className='size-4' aria-hidden />
            </Link>
            <Link
              href={sceneVol.parCoeurHref}
              className='inline-flex min-h-11 items-center px-2 text-sm font-bold text-fq-gyro hover:underline'
            >
              Réviser en Par cœur
            </Link>
          </div>
        </section>

        {/* ── Relevé de semaine : vraies données, ou invitation ── */}
        {personal && personal.week.state === 'active' ? (
          <WeekPanel personal={personal} />
        ) : (
          <WeekInvitation personal={personal} />
        )}

        {/* ── Compteurs réels du site ───────────────────────── */}
        <section className='mt-10' aria-label='Le site en chiffres'>
          <div className='flex flex-wrap gap-x-8 gap-y-4'>
            {counters.map((c) => (
              <p key={c.label}>
                <span className='fq-display text-3xl text-fq-text'>{c.value}</span>{' '}
                <span className='fq-mono text-[10px] text-fq-text-3'>{c.label}</span>
              </p>
            ))}
          </div>
        </section>

        {/* ── Portes ────────────────────────────────────────── */}
        <section className='mt-8 grid gap-3 sm:grid-cols-2' aria-label='Explorer le site'>
          {portes.map((porte) => (
            <Link key={porte.href} href={porte.href} className='fq-panel block p-5'>
              <span className='flex items-center justify-between gap-3'>
                <span className='text-base font-bold text-fq-text'>{porte.titre}</span>
                <ArrowUpRight className='size-4 shrink-0 text-fq-gyro' aria-hidden />
              </span>
              <span className='mt-1 block text-sm leading-snug text-fq-text-2'>{porte.detail}</span>
            </Link>
          ))}
        </section>

        <p className='fq-mono mt-10 text-center text-[9px] text-fq-text-3'>
          ExamenOPJ — préparation indépendante à l’examen OPJ
        </p>
      </div>
    </main>
  );
}
