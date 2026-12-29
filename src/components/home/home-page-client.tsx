import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

import { ExamenBlancWaitlistCard } from '@/components/entrainement/ExamenBlancWaitlistCard';
import { HomeCounter } from '@/components/home/home-counter';
import { HomeHeroSessionMark } from '@/components/home/home-hero-session';
import { HomeProductScene, type HomeSceneVol } from '@/components/home/home-product-scene';
import { HomeScrollReveal } from '@/components/home/home-scroll-reveal';

/**
 * Accueil « vivant » (lot 2026-12-29, direction A validée par Kevin —
 * audit design & fluidité du même jour, verdict ≈ 4,5/10 pour un
 * nouveau : le produit n'apparaissait jamais au premier écran).
 *
 * Visiteur anonyme : le premier écran porte la promesse (« L'examen
 * OPJ, révisé dans l'ordre. ») puis une **scène produit animée** qui
 * montre le site en train de fonctionner (fiche et son par cœur, chaîne
 * anti-fuite, mission qui se coche — voir HomeProductScene). Les trois
 * portes suivent juste dessous (« Tu sais déjà où tu vas ? »), puis les
 * **chapitres fonctionnalités** (#decouvrir) qui remplacent les quatre
 * triades redondantes d'avant (portes, « Par où commencer », session
 * type, méthode en 3 gestes) : même contenu, une seule fois, avec la
 * démonstration plutôt que la description. Compteurs (dont les 425
 * flashcards, remontées de ~2,5 écrans), renvoi tarifs d'une ligne,
 * waitlist et bande finale d'inscription ferment la page.
 *
 * Visiteur connecté : inchangé — « Content de te revoir. », porte
 * « Reprendre » en premier alimentée par l'état réel (voir HomeResume),
 * programme replié dans un <details>. Sa session réelle prime sur la
 * vitrine.
 *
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
  flashcardsTotal: number;
  infractionPreview: InfractionPreviewItem[];
  /** Données réelles de la scène produit (fiche du Vol, segments Par cœur). */
  sceneVol: HomeSceneVol;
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
  /** Lignes compactes façon prévisualisation (portes anonymes sous la scène). */
  compact?: boolean;
};

function DoorCard({ door }: { door: HomeDoor }) {
  const compact = door.compact === true;
  return (
    <Link
      href={door.href}
      data-home-door
      className={`group block rounded-2xl bg-ij-surface motion-safe:transition motion-safe:hover:-translate-y-0.5 hover:shadow-ij-elevated ${
        compact ? 'px-4 py-3 sm:p-5' : 'p-4 sm:p-5'
      } ${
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
          <span
            className={`block font-ij-serif font-semibold leading-snug tracking-tight ${
              compact ? 'text-lg sm:text-2xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {door.title}
          </span>
          <span
            className={`mt-1 block text-ij-text-muted ${
              compact ? 'text-[13px] leading-snug' : 'text-sm leading-relaxed'
            }`}
          >
            {door.detail}
          </span>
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

function ChapterTryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ij-accent ${focusRing}`}
    >
      {children}
      <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
    </Link>
  );
}

export function HomePageClient({
  catalogTotal,
  quizTotal,
  flashcardsTotal,
  infractionPreview,
  sceneVol,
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

  // ——— Les trois portes ———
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
          compact: true,
        },
        {
          title: 'M’entraîner',
          detail: 'Quiz et cas pratiques corrigés. C’est là que tu vois si tu sais vraiment.',
          href: '/entrainement',
          compact: true,
        },
        {
          title: 'Reprendre où j’en étais',
          detail: 'Crée ton compte gratuit : le site retient ta place et tes révisions dues.',
          href: '/inscription',
          compact: true,
        },
      ];

  const doorsNav = (
    <nav aria-label='Que veux-tu faire maintenant ?' data-home-doors className='max-w-2xl'>
      <ul className='flex flex-col gap-2.5 sm:gap-3'>
        {doors.map((door) => (
          <li key={door.title}>
            <DoorCard door={door} />
          </li>
        ))}
      </ul>
    </nav>
  );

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
          { value: flashcardsTotal as number | null, label: 'flashcards' },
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
{/* ——— Preuve de ce qu’on révise (visiteur connecté, bloc replié) ——— */}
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

  // ——— Chapitres fonctionnalités (anonyme) ———
  // Ils remplacent « Par où commencer », la session type et la méthode
  // en 3 gestes : chaque fonctionnalité est montrée ou décrite une
  // seule fois, avec un lien d’essai réel — dont la chaîne et
  // /essentiel, absents de l’accueil avant ce lot (audit du 2026-12-29).
  const chapitres = !resume ? (
    <div id='decouvrir' className='mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6'>
      <section aria-labelledby='home-chap-fiches-title' data-home-reveal className='pt-6 sm:pt-8'>
        <p className={`${monoLabel} text-ij-accent`}>01 · Les fiches</p>
        <h2 id='home-chap-fiches-title' className='mt-1.5 font-ij-serif text-2xl font-semibold tracking-tight sm:text-4xl'>
          L’essentiel d’abord, le par cœur en tête
        </h2>
        <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
          {formatCount(catalogTotal)} fiches infractions et 46 fiches fondamentaux. Chaque fiche
          commence par l’essentiel en 5 lignes, puis le bloc « À savoir par cœur » : les éléments
          matériel et moral, mot pour mot, tels qu’ils tombent le jour J.
        </p>
        <div className='mt-3 max-w-2xl rounded-2xl border border-ij-border bg-ij-surface p-3.5 sm:p-5'>
          {[
            { label: 'Essentiel en 5 lignes', value: 'Quoi · Quand · Pouvoirs · Délai · Piège' },
            { label: 'Éléments constitutifs', value: 'matériel et moral, fidèles à la formation' },
            { label: 'Auto-test intégré', value: '« matériel ou moral ? » sur chaque fiche' },
          ].map((row, i) => (
            <div
              key={row.label}
              className={`flex items-baseline justify-between gap-4 py-1.5 text-sm ${i > 0 ? 'border-t border-dashed border-ij-border' : ''}`}
            >
              <strong className='font-semibold'>{row.label}</strong>
              <span className='text-right text-ij-text-muted'>{row.value}</span>
            </div>
          ))}
          <p className='mt-2 rounded-lg border border-dashed border-ij-border-strong px-3 py-2 text-[13px] leading-relaxed text-ij-text-subtle'>
            Peines et circonstances aggravantes : en référence repliée, à consulter — pas à apprendre par cœur.
          </p>
        </div>
        <div className='mt-2 flex flex-wrap gap-x-6'>
          <ChapterTryLink href={sceneVol.ficheHref}>Voir la fiche du vol</ChapterTryLink>
          <ChapterTryLink href='/essentiel'>L’essentiel par thème</ChapterTryLink>
        </div>
      </section>

      <section aria-labelledby='home-chap-chaine-title' data-home-reveal className='pt-6 sm:pt-8'>
        <p className={`${monoLabel} text-ij-accent`}>02 · La chaîne de qualification</p>
        <h2 id='home-chap-chaine-title' className='mt-1.5 font-ij-serif text-2xl font-semibold tracking-tight sm:text-4xl'>
          Qualifier un sujet, comme à l’épreuve 1
        </h2>
        <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
          Un mini-sujet de faits, découpé en maillons. Tu qualifies chaque fait dans l’ordre —
          matériel, moral, légal, PRQC — et le corrigé ne se dévoile qu’à la fin. C’est le geste
          central de l’examen, entraîné pour de vrai.
        </p>
        <div className='mt-2'>
          <ChapterTryLink href='/entrainement/chaine'>Essayer une chaîne</ChapterTryLink>
        </div>
      </section>

      <section aria-labelledby='home-chap-quiz-title' data-home-reveal className='pt-6 sm:pt-8'>
        <p className={`${monoLabel} text-ij-accent`}>03 · Quiz, cartes, examen blanc</p>
        <h2 id='home-chap-quiz-title' className='mt-1.5 font-ij-serif text-2xl font-semibold tracking-tight sm:text-4xl'>
          Te tester sans deviner
        </h2>
        <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
          {formatCount(quizTotal)} questions corrigées et {formatCount(flashcardsTotal)} flashcards.
          Les mauvaises réponses sont plausibles — jamais devinables. Si tu te trompes, la fiche
          liée te dit exactement où. Et deux jeux d’examen blanc, en conditions réelles, corrigés
          après soumission.
        </p>
        <div className='mt-2'>
          <ChapterTryLink href='/entrainement/quiz'>Lancer un quiz</ChapterTryLink>
        </div>
      </section>

      <section aria-labelledby='home-chap-progression-title' data-home-reveal className='pt-6 sm:pt-8'>
        <p className={`${monoLabel} text-ij-accent`}>04 · Ta progression</p>
        <h2 id='home-chap-progression-title' className='mt-1.5 font-ij-serif text-2xl font-semibold tracking-tight sm:text-4xl'>
          Savoir où tu en es, sans y penser
        </h2>
        <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
          Avec un compte gratuit : ta mission du jour se cale sur tes révisions dues (rappels
          espacés), ton tableau de bord montre tes points faibles, et la session choisie —
          8 janvier ou juin 2027 — règle le rythme. Douze minutes par jour suffisent à avancer.
        </p>
        <div className='mt-2'>
          <ChapterTryLink href='/inscription'>Créer mon compte gratuit</ChapterTryLink>
        </div>
      </section>

      <p className='pt-5 text-sm leading-relaxed text-ij-text-muted'>
        <Link href='/methodologie' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
          Voir la méthodologie
        </Link>
        {' · '}
        <Link href='/a-propos' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
          Qui crée ce contenu ?
        </Link>
      </p>
    </div>
  ) : null;

  const bandeFinale = !resume ? (
    <section aria-labelledby='home-final-title' className='mx-auto max-w-6xl px-4 pb-8 sm:px-6'>
      <div data-home-reveal className='rounded-2xl bg-ij-accent px-5 py-5 text-white sm:p-8'>
        <h2 id='home-final-title' className='font-ij-serif text-2xl font-semibold tracking-tight sm:text-3xl'>
          Ta prochaine vacation finit quand ?
        </h2>
        <p className='mt-2 max-w-2xl leading-relaxed text-white/85'>
          Crée ton compte gratuit, choisis ta session — 8 janvier ou juin 2027 — et fais ta
          première mission de 12 minutes aujourd’hui.
        </p>
        <Link
          href='/inscription'
          className='mt-4 inline-flex min-h-12 items-center rounded-xl bg-white px-5 font-semibold text-ij-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ij-accent'
        >
          Commencer gratuitement
        </Link>
      </div>
    </section>
  ) : null;

  return (
    <div data-home-light className='bg-ij-bg font-ij-sans text-ij-text'>
      <HomeHeroSessionMark />
      <HomeScrollReveal />

      {/* ——— Écran 1 ———
          Anonyme : la promesse, la scène produit animée, les CTA.
          Connecté : « Content de te revoir. » et les portes, dont
          « Reprendre » alimentée par l’état réel.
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
          aria-label={resume ? 'Content de te revoir.' : 'L’examen OPJ, révisé dans l’ordre.'}
          className='mt-5 max-w-[18ch] font-ij-serif text-[clamp(2.3rem,7.2vw,4rem)] font-semibold leading-[1.08] tracking-[-0.012em] sm:mt-6'
        >
          {resume ? (
            <span className='home-hero-line' aria-hidden='true'>
              <span>Content de te revoir.</span>
            </span>
          ) : (
            <>
              <span className='home-hero-line' aria-hidden='true'>
                <span>L’examen OPJ,</span>
              </span>
              <span className='home-hero-line home-hero-line--2' aria-hidden='true'>
                <span>
                  révisé <span className='italic text-ij-accent'>dans l’ordre.</span>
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
              La <strong className='text-ij-text'>méthode enseignée en formation</strong>, des
              fiches courtes dont tu apprends les éléments{' '}
              <strong className='text-ij-text'>par cœur</strong>, et des entraînements corrigés —
              en sessions de 12 minutes entre deux vacations. Regarde comment ça marche, en vrai :
            </>
          )}
        </p>

        {!resume ? (
          <div className='home-hero-fade home-hero-fade--late mt-4 max-w-2xl sm:mt-6'>
            <HomeProductScene vol={sceneVol} />
            <div className='mt-3 flex flex-wrap gap-2.5'>
              <Link
                href={sceneVol.ficheHref}
                className={`inline-flex min-h-12 items-center gap-2 rounded-xl bg-ij-accent px-5 font-semibold text-white ${focusRing}`}
              >
                Commencer par une fiche
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              <Link
                href='#decouvrir'
                className={`inline-flex min-h-12 items-center rounded-xl border border-ij-border-strong bg-ij-surface px-5 font-semibold text-ij-text ${focusRing}`}
              >
                Voir les fonctionnalités
              </Link>
            </div>
          </div>
        ) : (
          <div className='home-hero-fade home-hero-fade--late mt-5 sm:mt-7'>{doorsNav}</div>
        )}
      </section>

      {/* ——— Portes (anonyme) : juste sous la scène, accès direct
          conservé pour les habitués ——— */}
      {!resume ? (
        <section aria-labelledby='home-doors-title' className='mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-9'>
          <h2 id='home-doors-title' className='font-ij-serif text-2xl font-semibold tracking-tight sm:text-4xl'>
            Tu sais déjà où tu vas ?
          </h2>
          <div className='mt-3'>{doorsNav}</div>
        </section>
      ) : null}

      {chapitres}

      <div className='pt-5 sm:pt-6'>{countersBand}</div>

      {resume ? (
        <details className='group mx-auto max-w-6xl px-4 sm:px-6'>
          <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 py-2 text-sm font-semibold text-ij-accent [&::-webkit-details-marker]:hidden'>
            <span className='group-open:hidden'>Découvrir le programme</span>
            <span className='hidden group-open:inline'>Replier le programme</span>
            <span aria-hidden className='transition-transform group-open:rotate-180'>▾</span>
          </summary>
          {preuveSection}
        </details>
      ) : null}

      {tarifsEtConfiance}

      {/* ——— Capture e-mail (cap-9 A-C1/1.3) : promesse janvier + juin
          2027, source « accueil ». ——— */}
      <section aria-label='Être prévenu des sessions d’examen blanc' className='mx-auto max-w-6xl px-4 pb-6 sm:px-6'>
        <div className='max-w-2xl'>
          <ExamenBlancWaitlistCard source='accueil' variant='compact' />
        </div>
      </section>

      {bandeFinale}
    </div>
  );
}
