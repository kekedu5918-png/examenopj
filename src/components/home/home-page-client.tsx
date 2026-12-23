import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { ExamenBlancWaitlistCard } from '@/components/entrainement/ExamenBlancWaitlistCard';
import { HomeCounter } from '@/components/home/home-counter';
import { HomeHeroSessionMark } from '@/components/home/home-hero-session';
import { HomeScrollReveal } from '@/components/home/home-scroll-reveal';

/**
 * Accueil « une question, trois portes » (revue générale 2026-12-23,
 * chantier 2 — diagnostic clarté §1, règles R2/R7/R8).
 *
 * Le premier écran répond à une seule question : « Tu fais quoi, là,
 * maintenant ? » — trois portes maximum, un seul CTA primaire visuel :
 * 1. « Réviser un thème » · 2. « M'entraîner » · 3. « Reprendre ».
 * Connecté : « Reprendre » passe en premier, alimentée par l'état réel
 * lu côté serveur (mission du jour, révisions dues, point faible — voir
 * HomeResume, construit dans src/app/page.tsx depuis getDailyHabit).
 * Sans état de reprise, repli propre sur les deux autres portes et la
 * porte « compte gratuit » (parcours nouveau).
 * Anonyme : parcours « Par où commencer » en 3 étapes juste sous les
 * portes, puis session type, compteurs, méthode en 3 gestes et preuve —
 * sections courtes, en dessous du premier écran.
 *
 * Les tarifs complets (3 cartes) et la FAQ longue ont quitté l'accueil :
 * ils vivent sur /pricing et dans les données FAQ ; il ne reste ici
 * qu'un renvoi discret d'une ligne vers les tarifs. La recherche n'est
 * plus une porte du hero (elle vit dans la navigation et /recherche).
 * Direction H : blanc cassé, cartes blanches, serif éditoriale, vert
 * bouteille en accent unique. Aucun chiffre personnel inventé.
 */

export type InfractionPreviewItem = {
  id: string;
  infraction: string;
  familleLabel: string;
};

/**
 * État « reprendre » d’un visiteur connecté, lu côté serveur (session
 * Supabase + mission/indice réels via getDailyHabit). Aucun chiffre
 * inventé : uniquement la mission du jour, les dues réelles et le point
 * faible issu des quiz réellement tentés.
 */
export type HomeResume = {
  displayName: string | null;
  nextAction: { label: string; detail: string; href: string; ctaLabel: string };
  questsDone: number;
  questsTotal: number;
  dueToday: number;
  weakestTheme: { titre: string; bestPercent: number; href: string } | null;
};

export type HomePageClientProps = {
  catalogTotal: number;
  quizTotal: number;
  infractionPreview: InfractionPreviewItem[];
  resume?: HomeResume | null;
  /** Cookie de session `opj-hero-played` présent : le hero est rendu statique. */
  heroIntroPlayed?: boolean;
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';
const monoLabel = 'text-xs font-semibold uppercase tracking-[0.08em]';

function formatCount(value: number): string {
  return value.toLocaleString('fr-FR');
}

function cleanInfractionLabel(label: string): string {
  return label.replace(/\*\*/g, '').trim();
}

type HomeDoor = {
  title: string;
  detail: string;
  href: string;
  badge?: string;
  meta?: string;
  ctaLabel?: string;
  primary?: boolean;
};

function DoorCard({ door }: { door: HomeDoor }) {
  return (
    <Link
      href={door.href}
      data-home-door
      className={`group block rounded-2xl bg-ij-surface p-4 motion-safe:transition motion-safe:hover:-translate-y-0.5 hover:shadow-ij-elevated sm:p-5 ${
        door.primary
          ? 'border-2 border-ij-accent'
          : 'border border-ij-border hover:border-ij-border-strong'
      } ${focusRing}`}
    >
      <span className='flex items-start justify-between gap-3'>
        <span className='min-w-0'>
          {door.badge ? (
            <span className='stat-badge mb-2 bg-ij-accent text-white'>{door.badge}</span>
          ) : null}
          <span className='block font-ij-serif text-xl font-semibold leading-snug tracking-tight sm:text-2xl'>
            {door.title}
          </span>
          <span className='mt-1 block text-sm leading-relaxed text-ij-text-muted'>{door.detail}</span>
          {door.meta ? (
            <span className='mt-2 block text-sm leading-relaxed text-ij-text-muted'>{door.meta}</span>
          ) : null}
          {door.ctaLabel ? (
            <span className='mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-ij-accent'>
              {door.ctaLabel}
              <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
            </span>
          ) : null}
        </span>
        <ArrowRight
          className='mt-1.5 size-5 shrink-0 text-ij-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5'
          aria-hidden
        />
      </span>
    </Link>
  );
}

export function HomePageClient({
  catalogTotal,
  quizTotal,
  infractionPreview,
  resume = null,
  heroIntroPlayed = false,
}: HomePageClientProps) {
  const proofs = [
    {
      eyebrow: 'Essentiel en 5 lignes',
      title: '5 lignes avant le détail',
      detail: 'Quoi · Quand · Pouvoirs · Délai · Piège, en tête de chaque fiche.',
      href: '/fondamentaux/perquisition',
      cta: 'Voir une fiche',
    },
    {
      eyebrow: 'Comparatifs directs',
      title: 'Cadres juridiques côte à côte',
      detail: 'Flagrance / préliminaire / commission rogatoire, garde à vue / audition libre.',
      href: '/fondamentaux/enquete-flagrance#comparatif-cadres',
      cta: 'Comparer les cadres',
    },
    {
      eyebrow: 'Entraînement quotidien',
      title: '12 minutes par jour',
      detail: `${formatCount(quizTotal)} questions corrigées, cartes de révision, Par cœur mot pour mot.`,
      href: '/entrainement',
      cta: 'Voir l’entraînement',
    },
  ];

  // ——— Les trois portes du premier écran ———
  // Connecté : « Reprendre » en premier, alimentée par l’état réel
  // (prochaine action de la mission du jour). Sans état de reprise :
  // les deux portes de contenu + la porte compte gratuit du parcours
  // nouveau. Jamais plus de trois, un seul primaire visuel.
  const doors: HomeDoor[] = resume
    ? [
        {
          badge: 'Reprendre',
          title: resume.nextAction.label,
          detail: resume.nextAction.detail,
          meta: `Mission du jour : ${resume.questsDone}/${resume.questsTotal} quête${resume.questsTotal > 1 ? 's' : ''} terminée${resume.questsDone > 1 ? 's' : ''}${
            resume.dueToday > 0
              ? ` · ${resume.dueToday} révision${resume.dueToday > 1 ? 's' : ''} due${resume.dueToday > 1 ? 's' : ''} aujourd’hui`
              : ' · aucune révision due aujourd’hui'
          }${
            resume.weakestTheme
              ? ` · point faible : ${resume.weakestTheme.titre} (${resume.weakestTheme.bestPercent} %)`
              : ''
          }`,
          href: resume.nextAction.href,
          ctaLabel: resume.nextAction.ctaLabel,
          primary: true,
        },
        {
          title: 'Réviser un thème',
          detail: 'Fiches et infractions, courtes et directes. Tu cherches, tu lis, tu retiens.',
          href: '/infractions',
        },
        {
          title: 'M’entraîner',
          detail: 'Quiz et cas pratiques corrigés. C’est là que tu vois si tu sais vraiment.',
          href: '/entrainement',
        },
      ]
    : [
        {
          title: 'Réviser un thème',
          detail: 'Fiches et infractions, courtes et directes. Tu cherches, tu lis, tu retiens.',
          href: '/infractions',
          primary: true,
        },
        {
          title: 'M’entraîner',
          detail: 'Quiz et cas pratiques corrigés. C’est là que tu vois si tu sais vraiment.',
          href: '/entrainement',
        },
        {
          title: 'Reprendre où j’en étais',
          detail: 'Crée ton compte gratuit : le site retient ta place et tes révisions dues.',
          href: '/inscription',
        },
      ];

  const countersBand = (
    <div className='mx-auto max-w-6xl px-4 sm:px-6'>
      <dl
        className='flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-ij-border py-2 sm:gap-x-6 sm:py-3'
        aria-label='Le programme en chiffres'
      >
        {[
          { value: catalogTotal as number | null, label: 'infractions' },
          { value: 46 as number | null, label: 'fiches fondamentaux' },
          { value: quizTotal as number | null, label: 'questions' },
          { value: null, label: 'épreuves' },
        ].map((counter) => (
          <div key={counter.label} className='flex items-baseline gap-1.5'>
            <dd className='font-ij-serif text-xl font-bold tabular-nums tracking-tight sm:text-2xl'>
              {counter.value !== null ? <HomeCounter value={counter.value} /> : '3'}
            </dd>
            <dt className='text-[13px] leading-snug text-ij-text-muted'>{counter.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );

  const preuveSection = (
    <>
{/* ——— Preuve de ce qu’on révise ——— */}
      <section aria-labelledby='home-preuve-title' className='mx-auto max-w-6xl px-4 py-1.5 sm:px-6 md:py-6'>
        <p className={`${monoLabel} text-ij-accent`}>Ce que tu révises</p>
        <h2 id='home-preuve-title' className='mt-1 font-ij-serif text-[1.65rem] font-semibold tracking-tight sm:mt-1.5 sm:text-4xl'>
          L’essentiel d’abord, le détail ensuite
        </h2>
        <ul className='mt-3 grid gap-2 sm:mt-4 sm:gap-3 md:grid-cols-3'>
          {proofs.map((proof) => (
            <li key={proof.title} data-home-reveal>
              <Link
                href={proof.href}
                className={`group flex h-full min-h-11 items-start gap-3 rounded-xl border border-ij-border bg-ij-surface p-3 motion-safe:transition motion-safe:hover:-translate-y-0.5 hover:border-ij-border-strong hover:shadow-ij-elevated sm:p-5 ${focusRing}`}
              >
                <span className='min-w-0 flex-1'>
                  <span className={`${monoLabel} block text-ij-accent`}>{proof.eyebrow}</span>
                  <span className='mt-1 block text-[15px] font-bold leading-snug tracking-normal [word-spacing:0.05em] sm:text-base'>{proof.title}</span>
                  <span className='mt-1 block text-sm leading-relaxed text-ij-text-muted'>{proof.detail}</span>
                  <span className='mt-1.5 hidden items-center gap-1.5 text-sm font-semibold text-ij-accent md:inline-flex'>
                    {proof.cta}
                    <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
                  </span>
                </span>
                <ArrowRight className='mt-1 size-4 shrink-0 text-ij-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 md:hidden' aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        {infractionPreview.length > 0 ? (
          <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
            Au référentiel, par exemple :{' '}
            {infractionPreview.filter((item) => cleanInfractionLabel(item.infraction).length <= 28).slice(0, 2).map((item, index) => (
              <span key={item.id}>
                {index > 0 ? ' · ' : ''}
                <Link href='/infractions' className={`font-medium text-ij-text underline decoration-ij-border underline-offset-4 hover:decoration-ij-accent ${focusRing}`}>
                  {cleanInfractionLabel(item.infraction)}
                </Link>
              </span>
            ))}
            {' '}— élément légal, élément matériel, élément moral, et les pièges à éviter.
          </p>
        ) : null}
      </section>

          </>
  );

  // ——— Tarifs : un renvoi discret d’une ligne, pas de cartes ———
  // Les offres complètes vivent sur /pricing. Confiance en deux phrases,
  // sans bouton : le seul CTA primaire de la page est la première porte.
  const tarifsEtConfiance = (
    <section aria-label='Tarifs et confiance' className='mx-auto max-w-6xl px-4 py-1.5 sm:px-6 md:py-5'>
      <p className='text-sm leading-relaxed text-ij-text-muted'>
        Gratuit pour commencer, Premium 4,99 €/mois ou Pass annuel 30 € si tu veux toute la profondeur.{' '}
        <Link href='/pricing' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
          Voir les tarifs
        </Link>
      </p>
      <p className='mt-2 max-w-2xl text-sm leading-relaxed text-ij-text-muted'>
        <strong className='text-ij-text'>Plateforme indépendante</strong>, conçue par un gardien de la paix
        qui a suivi la formation OPJ en présentiel et réussi l’examen. Elle n’est affiliée à aucune administration et ne remplace ni ta formation ni
        Légifrance. Paiement par carte via Stripe.
      </p>
    </section>
  );

  return (
    <div data-home-light className='bg-ij-bg font-ij-sans text-ij-text'>
      <HomeHeroSessionMark />
      <HomeScrollReveal />

      {/* ——— Écran 1 · Une question, trois portes ———
          La révélation ligne par ligne du titre ne joue qu’une fois par
          session (classe home-hero-static si cookie présent). */}
      <section
        aria-labelledby='home-hero-title'
        className={`mx-auto max-w-6xl px-4 pt-3 sm:px-6 sm:pt-6 ${heroIntroPlayed ? 'home-hero-static' : ''}`}
      >
        <p className='home-hero-fade flex flex-wrap items-center gap-2'>
          <span className='stat-badge bg-ij-accent-soft text-ij-accent'>Session 2027</span>
          <span className='stat-badge border border-ij-border bg-ij-surface text-ij-text-muted'>
            Examens 8 janvier et juin 2027
          </span>
        </p>

        <h1
          id='home-hero-title'
          aria-label={resume ? 'Content de te revoir.' : 'Tu fais quoi, là, maintenant ?'}
          className='mt-5 max-w-[18ch] font-ij-serif text-[clamp(2.3rem,7.2vw,4rem)] font-semibold leading-[1.08] tracking-[-0.012em] sm:mt-6'
        >
          {resume ? (
            <span className='home-hero-line' aria-hidden='true'>
              <span>Content de te revoir.</span>
            </span>
          ) : (
            <>
              <span className='home-hero-line' aria-hidden='true'>
                <span>Tu fais quoi,</span>
              </span>
              <span className='home-hero-line home-hero-line--2' aria-hidden='true'>
                <span>
                  là, <span className='italic text-ij-accent'>maintenant ?</span>
                </span>
              </span>
            </>
          )}
        </h1>

        <p className='home-hero-fade mt-3 max-w-xl text-[15px] leading-relaxed text-ij-text-muted sm:text-lg'>
          {resume ? (
            <>
              {resume.displayName ? `Bon retour, ${resume.displayName}. ` : ''}On reprend là où tu
              t’étais arrêté — ou choisis autre chose, c’est toi qui décides.
            </>
          ) : (
            <>
              L’examen OPJ, révisé dans l’ordre : <strong className='text-ij-text'>la méthode enseignée en
              formation</strong>, des fiches courtes et des entraînements, en sessions de 12 minutes
              entre deux vacations. Trois portes, choisis-en une.
            </>
          )}
        </p>

        <nav aria-label='Que veux-tu faire maintenant ?' data-home-doors className='home-hero-fade home-hero-fade--late mt-5 max-w-2xl sm:mt-7'>
          <ul className='flex flex-col gap-2.5 sm:gap-3'>
            {doors.map((door) => (
              <li key={door.title}>
                <DoorCard door={door} />
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* ——— Nouveau · Par où commencer, en 3 étapes courtes ——— */}
      {!resume ? (
        <section aria-labelledby='home-commencer-title' className='mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-8'>
          <h2 id='home-commencer-title' className='font-ij-serif text-[1.65rem] font-semibold tracking-tight sm:text-4xl'>
            Par où commencer
          </h2>
          <ol className='mt-3 max-w-2xl sm:mt-4'>
            {[
              {
                titre: 'Lis la méthode, une fois',
                detail: 'Articulation, qualification, procédure : 20 minutes qui changent toutes tes copies.',
                href: '/methodologie',
              },
              {
                titre: 'Apprends les fiches qui tombent souvent',
                detail: 'Vol, violences, escroquerie, stupéfiants : commence par là, pas par la première page.',
                href: '/infractions',
              },
              {
                titre: 'Teste-toi tout de suite',
                detail: 'Un quiz après chaque thème. Si tu te trompes, la fiche te dit exactement où.',
                href: '/entrainement/quiz',
              },
            ].map((step, i) => (
              <li key={step.titre}>
                <Link href={step.href} className={`group flex min-h-11 items-start gap-3 rounded-lg py-2 ${focusRing}`}>
                  <span
                    className='flex size-7 shrink-0 items-center justify-center rounded-full border border-ij-border font-ij-serif text-sm font-bold text-ij-accent'
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <span className='min-w-0 leading-snug'>
                    <span className='block font-semibold'>{step.titre}</span>
                    <span className='mt-0.5 block text-sm leading-relaxed text-ij-text-muted'>{step.detail}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {/* ——— Anonyme · Aperçu d’une session type ———
          Présentée comme un aperçu, aucun état personnel affiché (pas de
          cartes « dues » ni de progression pour quelqu’un sans compte).
          Masquée pour un visiteur connecté : sa porte « Reprendre »
          ci-dessus porte déjà sa session réelle. */}
      {!resume ? (
        <div className='mx-auto max-w-6xl px-4 pb-1.5 pt-3 sm:px-6 sm:pt-5 md:pb-6'>
          <section data-home-reveal className='h-card p-3.5 sm:p-5' aria-labelledby='home-mission-title'>
            <p className='h-eyebrow'>Aperçu · Voici une session type · environ 12 min</p>
            <h2 id='home-mission-title' className='mt-1 text-lg font-bold tracking-tight sm:mt-1.5 sm:text-xl'>
              Trois étapes, et ta session est faite
            </h2>
            <ol className='mt-2 divide-y divide-ij-border'>
              {[
                { titre: 'Quiz', detail: '5 questions corrigées', href: '/entrainement/quiz' },
                { titre: 'Cartes', detail: 'revoir quelques définitions', href: '/entrainement/flashcards' },
                { titre: 'Par cœur', detail: 'une définition à apprendre mot pour mot', href: '/infractions' },
              ].map((item, i) => (
                <li key={item.titre}>
                  <Link href={item.href} className={`group flex min-h-11 items-center gap-3 rounded-lg py-1 ${focusRing}`}>
                    <span
                      className='flex size-7 shrink-0 items-center justify-center rounded-full border border-ij-border font-ij-serif text-sm font-bold text-ij-accent'
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <span className='min-w-0 flex-1 leading-snug'>
                      <span className='font-semibold'>{item.titre}</span>
                      <span className='text-ij-text-muted'> — {item.detail}</span>
                    </span>
                    <ArrowRight
                      className='size-4 shrink-0 text-ij-text-subtle motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5'
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ol>
            <p className='mt-2 text-[13px] leading-relaxed text-ij-text-muted'>
              Tu peux l’essayer sans compte. Avec un compte, ça devient ta mission du jour, calée sur ce que tu dois revoir.
            </p>
          </section>
        </div>
      ) : null}

      {countersBand}

      {/* ——— Nouveau · La méthode en 3 gestes numérotés ——— */}
      {!resume ? (
        <section aria-labelledby='home-methode-title' className='mx-auto max-w-6xl px-4 py-1.5 sm:px-6 md:py-5'>
          <p className={`${monoLabel} text-ij-accent`}>Pour qui · la méthode</p>
          <h2 id='home-methode-title' className='mt-1 font-ij-serif text-[1.65rem] font-semibold tracking-tight sm:mt-1.5 sm:text-4xl'>
            La méthode de la formation, où que tu la suives
          </h2>
          <p className='mt-1.5 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
            Que tu prépares l’OPJ en présentiel, en distanciel ou tout seul, tu avances avec trois gestes, dans l’ordre :
          </p>
          <ol className='mt-3 border-t border-ij-border sm:mt-5'>
            {[
              { titre: 'Comprendre', detail: 'Tu commences par l’essentiel en 5 lignes, en haut de chaque fiche.' },
              { titre: 'Retenir', detail: 'Tu apprends par cœur, avec des rappels espacés.' },
              { titre: 'Rendre', detail: 'Tu t’entraînes à rédiger, avec des corrections.' },
            ].map((geste, i) => (
              <li
                key={geste.titre}
                data-home-reveal
                className='grid grid-cols-[3.25rem_1fr] items-baseline gap-x-3 border-b border-ij-border px-1.5 py-4 motion-safe:transition-colors hover:bg-ij-surface/60 sm:grid-cols-[6.875rem_1fr_1.2fr] sm:gap-x-7 sm:px-2.5 sm:py-7'
              >
                <span aria-hidden='true' className='font-ij-serif text-2xl font-semibold leading-none text-ij-accent sm:text-[1.9rem]'>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className='font-ij-serif text-xl font-semibold leading-tight sm:text-[1.7rem]'>{geste.titre}</span>
                <span className='col-start-2 mt-1 text-[15px] leading-relaxed text-ij-text-muted sm:col-start-auto sm:mt-0 sm:text-base'>
                  <strong className='font-semibold text-ij-text'>{geste.detail}</strong>
                </span>
              </li>
            ))}
          </ol>
          <p className='mt-1.5 text-sm leading-relaxed text-ij-text-muted'>
            <Link href='/methodologie' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
              Voir la méthodologie
            </Link>
            {' · '}
            <Link href='/a-propos' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
              Qui crée ce contenu ?
            </Link>
          </p>
        </section>
      ) : null}

      {resume ? (
        <details className='group mx-auto max-w-6xl px-4 sm:px-6'>
          <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 py-2 text-sm font-semibold text-ij-accent [&::-webkit-details-marker]:hidden'>
            <span className='group-open:hidden'>Découvrir le programme</span>
            <span className='hidden group-open:inline'>Replier le programme</span>
            <span aria-hidden className='transition-transform group-open:rotate-180'>▾</span>
          </summary>
          {preuveSection}
        </details>
      ) : (
        preuveSection
      )}

      {tarifsEtConfiance}

      {/* ——— Capture e-mail (cap-9 A-C1/1.3) : SOUS le premier écran, les
          trois portes restent intactes. Variante compacte de la waitlist,
          promesse janvier + juin 2027, source « accueil ». ——— */}
      <section aria-label='Être prévenu des sessions d’examen blanc' className='mx-auto max-w-6xl px-4 pb-6 sm:px-6'>
        <div className='max-w-2xl'>
          <ExamenBlancWaitlistCard source='accueil' variant='compact' />
        </div>
      </section>
    </div>
  );
}
