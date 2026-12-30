import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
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
 * Lot « accueil excellence » (2026-12-29, audit visuel 6,3/10) :
 * hero compacté (la scène démarre ~290 px au lieu de 342) et, à partir
 * de 1024 px, en deux colonnes (promesse à gauche, scène à droite) —
 * le mobile garde l'empilement. Bas de page dégraissé (chapitres
 * resserrés, textes comprimés sans perte d'information, bande finale
 * et waitlist rapprochées) : hauteur totale ramenée au niveau d'avant
 * la scène. Le compteur fondamentaux n'est plus figé : il vient de
 * `fondamentauxTotal`, lu côté serveur depuis les cours du hub.
 *
 * Lot « accueil maximum » (2026-12-29, évaluation du lot précédent :
 * 7,1/10) : le bas de page devient un récit — compteurs remontés après
 * les portes, quatre chapitres « une idée + le produit en
 * démonstration » (vignettes réelles, voir ChapterVignette), portes
 * desktop en trois colonnes pleine largeur, et la bande finale
 * d'inscription absorbée par le chapitre progression (CTA primaire +
 * vignette tableau de bord) : la waitlist ferme la page.
 *
 * Direction H : blanc cassé, cartes blanches, serif éditoriale, vert
 * bouteille en accent unique. Aucun chiffre personnel inventé.
 *
 * Lot « exceptionnel » (2026-12-30, passe d'excellence visuelle) :
 * polish mesurable sans refonte — échelle unique des titres H2
 * mobiles (1,35 rem, chapitres 03/04 alignés), rythme vertical mobile
 * des chapitres harmonisé à pt-4 (chapitre 01 +4 px, chapitre 02
 * −4 px, hauteur totale inchangée), ombre douce ij-soft sur portes et
 * vignettes (même profondeur que la scène), états hover sur les CTA
 * primaires et les pieds de vignettes, liens d'essai soulignés au
 * survol. Aucun espacement du premier écran touché : la marge des
 * boutons cookies au-dessus de la navigation basse (lot chrome
 * partagé, e2e/chrome-partage.spec.ts) est préservée.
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
  /**
   * Boussole du jour J (Lot 1) : ligne phase / J-x ou repère de
   * planification, dérivée côté serveur par la même fonction partagée
   * que le dashboard (`buildExamCompass`). Optionnelle pour tolérer
   * une réponse d'API antérieure au lot : absente = pas de ligne.
   */
  compassLine?: string | null;
  /** Durée indicative de la mission complète (mission standard de 3 quêtes uniquement). */
  missionDurationLabel?: string | null;
  nextAction: { label: string; detail: string; href: string; ctaLabel: string };
  questsDone: number;
  questsTotal: number;
  dueToday: number;
  weakestTheme: { titre: string; bestPercent: number; href: string } | null;
};

/** Vraie question de quiz pour la vignette du chapitre entraînement —
 * énoncé et réponses seulement, jamais la bonne réponse (voir page.tsx). */
export type HomeSceneQuiz = {
  question: string;
  options: string[];
  domaine: string;
};

/** Auto-test d'une fiche AUTRE que le Vol, pour la vignette du chapitre 01
 *  (cycle 2 : la démonstration ne rejoue plus la fiche de la scène). */
export type HomeSceneAutoTest = {
  /** Intitulé propre de l'infraction (ex. « Le meurtre »). */
  title: string;
  ficheHref: string;
  autoTestHref: string;
  /** Plus long segment matériel, mot pour mot. */
  segment: string;
};

export type HomePageClientProps = {
  catalogTotal: number;
  /** Nombre réel de fiches fondamentaux (cours du hub), lu côté serveur. */
  fondamentauxTotal?: number;
  quizTotal: number;
  flashcardsTotal: number;
  infractionPreview: InfractionPreviewItem[];
  /** Données réelles de la scène produit (fiche du Vol, segments Par cœur). */
  sceneVol: HomeSceneVol;
  /** Vraie question de quiz pour la vignette du chapitre 03 (ou null). */
  sceneQuiz?: HomeSceneQuiz | null;
  /** Auto-test d'une autre fiche pour la vignette du chapitre 01 (ou null :
   *  repli sur l'auto-test du Vol). */
  sceneAutoTest?: HomeSceneAutoTest | null;
  /** Fait réel d'un maillon Q3 de chaîne, pour la carte maillon de
   *  l'état 2 de la scène (ou null). */
  sceneChaineFait?: string | null;
  resume?: HomeResume | null;
  /** Cookie de session `opj-hero-played` présent : le hero est rendu statique. */
  heroIntroPlayed?: boolean;
};

// Panneau cookies de l'accueil (variante « hero »), chargé en
// différé : il ne s'affiche qu'après hydratation (lecture du choix
// mémorisé), et l'import dynamique le garde hors du First Load JS de
// la page — l'import statique ajoutait +8 Ko mesurés (cycle 2), alors
// que le même module est déjà dans le JS partagé du layout.
const CookieConsentBanner = dynamic(
  () => import('@/components/analytics/CookieConsentBanner').then((m) => m.CookieConsentBanner),
  { ssr: false },
);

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
      className={`group block rounded-2xl bg-ij-surface shadow-ij-soft motion-safe:transition motion-safe:hover:-translate-y-0.5 hover:shadow-ij-elevated ${
        compact ? 'px-4 py-2 sm:p-5' : 'p-4 sm:p-5'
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
      className={`group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}
    >
      {children}
      <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
    </Link>
  );
}

/**
 * Vignette produit d'un chapitre du récit (lot « accueil maximum »
 * 2026-12-29) : le produit lui-même en démonstration — un fragment réel
 * de la fiche, de la chaîne ou du quiz — jamais une illustration
 * décorative. Le pied de carte porte le lien d'essai du chapitre : la
 * démonstration EST l'entrée, comme sur une page produit Apple.
 */
function ChapterVignette({
  label,
  href,
  cta,
  children,
}: {
  label: string;
  href: string;
  cta: string;
  children: ReactNode;
}) {
  return (
    <div className='overflow-hidden rounded-2xl border border-ij-border bg-ij-surface shadow-ij-soft'>
      <div className='p-3 sm:p-4'>
        <p className={`${monoLabel} text-ij-accent`}>{label}</p>
        {children}
      </div>
      <Link
        href={href}
        className={`group flex min-h-11 items-center gap-1.5 border-t border-ij-border bg-ij-bg/50 px-3.5 py-2 text-sm font-semibold text-ij-accent motion-safe:transition-colors hover:bg-ij-accent-soft/60 sm:px-4 ${focusRing}`}
      >
        {cta}
        <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
      </Link>
    </div>
  );
}

export function HomePageClient({
  catalogTotal,
  fondamentauxTotal = 46,
  quizTotal,
  flashcardsTotal,
  infractionPreview,
  sceneVol,
  sceneQuiz = null,
  sceneAutoTest = null,
  sceneChaineFait = null,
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
          meta: `Mission du jour : ${resume.questsDone}/${resume.questsTotal} quête${resume.questsTotal > 1 ? 's' : ''} terminée${resume.questsDone > 1 ? 's' : ''}${resume.missionDurationLabel ? ` · ${resume.missionDurationLabel}` : ''}${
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
          detail: 'Fiches et infractions, courtes et directes.',
          href: '/infractions',
          primary: true,
          compact: true,
        },
        {
          title: 'M’entraîner',
          detail: 'Quiz et cas pratiques corrigés.',
          href: '/entrainement',
          compact: true,
        },
        {
          // Cycle 2 : pour un NOUVEAU visiteur, « reprendre » ne veut
          // rien dire — la porte nomme l'action réelle (ouvrir le
          // compte), la reprise devient le bénéfice. « Ouvrir » plutôt
          // que « Créer » : le CTA du chapitre 04 porte déjà « Créer
          // mon compte gratuit », les deux entrées restent distinctes.
          title: 'Ouvrir mon compte gratuit',
          detail: 'Tu reprends où tu t’étais arrêté, à chaque visite.',
          href: '/inscription',
          compact: true,
        },
      ];

  // Portes : cartes empilées sur mobile ; sur desktop, la section
  // anonyme les étale en trois colonnes pleine largeur (le tiers droit
  // du premier écran ne reste plus vide à côté d'elles — évaluation du
  // lot « excellence »). Le visiteur connecté garde ses cartes dans le
  // hero, inchangées.
  const renderDoorsNav = (wide: boolean) => (
    <nav
      aria-label='Que veux-tu faire maintenant ?'
      data-home-doors
      className={wide ? 'max-w-2xl lg:max-w-none' : 'max-w-2xl'}
    >
      <ul className={`flex flex-col gap-1.5 sm:gap-3 ${wide ? 'lg:grid lg:grid-cols-3' : ''}`}>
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
        className='flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-ij-border py-1 sm:gap-x-6 sm:py-2'
        aria-label='Le programme en chiffres'
      >
        {[
          { value: catalogTotal as number | null, label: 'infractions' },
          { value: fondamentauxTotal as number | null, label: 'fiches fondamentaux' },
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
  // Cycle 2 : le bloc porte l’étiquette « 05 » — le récit numéroté va
  // jusqu’au bout de la page au lieu de s’arrêter au chapitre 04.
  const tarifsEtConfiance = (
    <section aria-label='Tarifs et confiance' className='mx-auto max-w-6xl px-4 py-1 sm:px-6 md:py-4'>
      <p className={`${monoLabel} text-ij-accent`}>05 · Tarifs et confiance</p>
      <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>
        Gratuit pour commencer, Premium 4,99 €/mois ou Pass annuel 30 € si tu veux toute la profondeur.{' '}
        <Link href='/pricing' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
          Voir les tarifs
        </Link>
      </p>
      <p className='mt-1.5 max-w-2xl text-sm leading-relaxed text-ij-text-muted'>
        <strong className='text-ij-text'>Plateforme indépendante</strong>, conçue par un gardien de la paix
        qui a suivi la formation OPJ en présentiel et réussi l’examen. Non affiliée à une
        administration ; elle ne remplace ni ta formation ni Légifrance. Paiement via Stripe.
      </p>
    </section>
  );

  // ——— Récit fonctionnalités (anonyme) ———
  // Lot « accueil maximum » (2026-12-29) : les anciens chapitres
  // texte seul deviennent un récit — une idée par chapitre, et le
  // produit en démonstration dans une vignette réelle (l'auto-test de
  // la fiche du Vol, une vraie question du quiz, le tableau de bord).
  // Le pied de chaque vignette porte le lien d'essai : la
  // démonstration est l'entrée. La chaîne fait exception : elle est
  // déjà démontrée par l'état 2 de la scène du hero — son chapitre
  // reste texte et liens, sans dupliquer la démonstration. Sur
  // desktop, texte et vignette alternent (gauche/droite) ; sur
  // mobile, le texte précède toujours la vignette. Aucun chiffre
  // inventé : compteurs des catalogues, question réelle sans sa
  // bonne réponse, structure réelle des chaînes (6 micro-sujets,
  // 3 à 4 maillons — voir src/data/chaine) et de la mission
  // (≈ 12 min, comme la scène).
  // Vignette du chapitre 01 : l'auto-test d'une fiche AUTRE que le Vol
  // (cycle 2 — l'évaluation du cycle 1 relevait la redondance avec
  // l'état 1 de la scène, qui démontre déjà la fiche du Vol). Repli sur
  // l'auto-test du Vol si le serveur n'a rien fourni.
  const autoTestSegment = sceneAutoTest
    ? sceneAutoTest.segment
    : sceneVol.materiel.length > 0
      ? sceneVol.materiel.reduce((a, b) => (a.length >= b.length ? a : b))
      : null;
  const autoTestLabel = sceneAutoTest ? `L’auto-test · ${sceneAutoTest.title}` : 'L’auto-test · La fiche du vol';
  const autoTestFicheHref = sceneAutoTest ? sceneAutoTest.ficheHref : sceneVol.ficheHref;
  const autoTestHref = sceneAutoTest ? sceneAutoTest.autoTestHref : sceneVol.autoTestHref;
  const autoTestCta = sceneAutoTest ? 'Voir cette fiche' : 'Voir la fiche du vol';

  const chapitres = !resume ? (
    <div id='decouvrir' className='mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6'>
      <section aria-labelledby='home-chap-fiches-title' data-home-reveal className='pt-4 sm:pt-9 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-12'>
        <div>
          <p className={`${monoLabel} text-ij-accent`}>01 · Les fiches</p>
          <h2 id='home-chap-fiches-title' className='mt-1.5 text-balance font-ij-serif text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-4xl'>
            L’essentiel d’abord, le par cœur en tête
          </h2>
          <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
            L’essentiel en 5 lignes, les éléments constitutifs fidèles à la formation, le par
            cœur mot pour mot — aussi regroupé dans{' '}
            <Link href='/essentiel' className={`font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}>
              l’essentiel par thème
            </Link>
            .
          </p>
        </div>
        <div className='mt-3 lg:mt-0'>
          <ChapterVignette label={autoTestLabel} href={autoTestFicheHref} cta={autoTestCta}>
            {autoTestSegment ? (
              <>
                <p className='mt-2.5 font-ij-serif text-[17px] font-semibold leading-snug tracking-tight'>
                  « {autoTestSegment} »
                </p>
                <div className='mt-2.5 flex gap-1.5'>
                  <Link
                    href={autoTestHref}
                    className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-ij-border-strong bg-ij-surface px-2 text-sm font-semibold text-ij-text ${focusRing}`}
                  >
                    Matériel
                  </Link>
                  <Link
                    href={autoTestHref}
                    className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-ij-border-strong bg-ij-surface px-2 text-sm font-semibold text-ij-text ${focusRing}`}
                  >
                    Moral
                  </Link>
                </div>
                <p className='mt-2.5 text-[12px] leading-snug text-ij-text-subtle'>
                  Peines et circonstances aggravantes : en référence repliée sur la fiche — à
                  consulter, pas à apprendre par cœur.
                </p>
              </>
            ) : null}
          </ChapterVignette>
        </div>
      </section>

      <section aria-labelledby='home-chap-chaine-title' data-home-reveal className='pt-4 sm:pt-10'>
        <p className={`${monoLabel} text-ij-accent`}>02 · La chaîne de qualification</p>
        <h2 id='home-chap-chaine-title' className='mt-1.5 text-balance font-ij-serif text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-4xl'>
          Qualifier un sujet, comme à l’épreuve 1
        </h2>
        <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
          6 micro-sujets manuscrits découpés en maillons : tu qualifies chaque fait dans l’ordre —
          matériel, moral, légal, PRQC (Prévu – Réprimé – Qualification – Classification) —
          corrigé à la fin seulement.
        </p>
        <div className='mt-1 flex flex-wrap gap-x-6'>
          <ChapterTryLink href='/entrainement/chaine'>Essayer une chaîne</ChapterTryLink>
        </div>
      </section>

      <section aria-labelledby='home-chap-quiz-title' data-home-reveal className='pt-4 sm:pt-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-12'>
        <div>
          <p className={`${monoLabel} text-ij-accent`}>03 · Quiz, cartes, examen blanc</p>
          <h2 id='home-chap-quiz-title' className='mt-1.5 text-balance font-ij-serif text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-4xl'>
            Te tester sans deviner
          </h2>
          <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
            Réponses plausibles, jamais devinables, corrigé détaillé après ta réponse — plus deux
            jeux d’examen blanc.
          </p>
        </div>
        <div className='mt-3 lg:mt-0'>
          {sceneQuiz ? (
            <ChapterVignette label={`Quiz · ${sceneQuiz.domaine}`} href='/entrainement/quiz' cta='Lancer un quiz'>
              <p className='mt-2 font-ij-serif text-[15px] font-semibold leading-snug tracking-tight'>
                {sceneQuiz.question}
              </p>
              {/* Les réponses sont un extrait, pas un leurre : toute la
                  zone répond au tap et ouvre le quiz (cycle 2). Lien
                  redondant avec le pied de la vignette : sorti du
                  parcours clavier et des lecteurs d'écran, qui
                  utilisent le pied étiqueté « Lancer un quiz ». */}
              <Link href='/entrainement/quiz' aria-hidden tabIndex={-1} className='mt-2 block rounded-lg'>
                <ol className='grid grid-cols-2 gap-1.5'>
                  {sceneQuiz.options.map((option, i) => (
                    <li
                      key={option}
                      className='flex items-start gap-1.5 rounded-lg border border-ij-border bg-ij-bg/50 px-2 py-1 text-[12px] leading-snug text-ij-text'
                    >
                      <span className='font-bold text-ij-accent'>{['A', 'B', 'C', 'D'][i]}</span>
                      <span>{option}</span>
                    </li>
                  ))}
                </ol>
              </Link>
            </ChapterVignette>
          ) : (
            <ChapterVignette label='L’entraînement' href='/entrainement' cta='Voir l’entraînement'>
              <ul className='mt-2 text-sm leading-relaxed'>
                <li className='flex items-baseline justify-between gap-4 py-1'>
                  <strong className='font-semibold'>Quiz</strong>
                  <span className='text-ij-text-muted'>{formatCount(quizTotal)} questions corrigées</span>
                </li>
                <li className='flex items-baseline justify-between gap-4 border-t border-dashed border-ij-border py-1'>
                  <strong className='font-semibold'>Flashcards</strong>
                  <span className='text-ij-text-muted'>{formatCount(flashcardsTotal)} cartes</span>
                </li>
                <li className='flex items-baseline justify-between gap-4 border-t border-dashed border-ij-border py-1'>
                  <strong className='font-semibold'>Examen blanc</strong>
                  <span className='text-ij-text-muted'>deux jeux corrigés</span>
                </li>
              </ul>
            </ChapterVignette>
          )}
        </div>
      </section>

      <section aria-labelledby='home-chap-progression-title' data-home-reveal className='pt-4 sm:pt-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-12'>
        <div className='lg:order-2'>
          <p className={`${monoLabel} text-ij-accent`}>04 · Ta progression</p>
          <h2 id='home-chap-progression-title' className='mt-1.5 text-balance font-ij-serif text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-4xl'>
            Savoir où tu en es, sans y penser
          </h2>
          <p className='mt-2 max-w-2xl text-[15px] leading-relaxed text-ij-text-muted'>
            Compte gratuit : mission calée sur tes révisions dues, points faibles visibles.
          </p>
          <Link
            href='/inscription'
            className={`mt-3 inline-flex min-h-12 items-center gap-2 rounded-xl bg-ij-accent px-5 font-semibold text-white motion-safe:transition hover:bg-ij-accent/90 hover:shadow-ij-elevated ${focusRing}`}
          >
            Créer mon compte gratuit
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </div>
        <div className='mt-3 lg:order-1 lg:mt-0'>
          <ChapterVignette label='Ton tableau de bord' href='/inscription' cta='Commencer gratuitement'>
            <ul className='mt-1.5 text-sm leading-snug'>
              <li className='flex items-baseline justify-between gap-4 py-1'>
                <strong className='font-semibold'>Mission du jour</strong>
                <span className='text-right text-ij-text-muted'>3 quêtes · ≈ 12 min</span>
              </li>
              <li className='flex items-baseline justify-between gap-4 border-t border-dashed border-ij-border py-1'>
                <strong className='font-semibold'>Révisions dues</strong>
                <span className='text-right text-ij-text-muted'>selon ton Par cœur</span>
              </li>
              <li className='flex items-baseline justify-between gap-4 border-t border-dashed border-ij-border py-1'>
                <strong className='font-semibold'>Prochaine session</strong>
                <span className='text-right text-ij-text-muted'>8 janvier 2027</span>
              </li>
            </ul>
          </ChapterVignette>
        </div>
      </section>

      <p className='pt-3 text-sm leading-relaxed text-ij-text-muted'>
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

  // ——— Intro du hero (badges, titre, promesse) ———
  // Partagée par les deux dispositions : empilée pour le visiteur
  // connecté, en colonne gauche de la grille desktop pour l'anonyme
  // (lot « accueil excellence » 2026-12-29 : héros deux colonnes à
  // partir de 1024 px, promesse à gauche, scène à droite ; le mobile
  // garde l'empilement promesse → scène → CTA, inchangé).
  const heroIntro = (
    <>
      <p className='home-hero-fade flex flex-wrap items-center gap-2'>
        <span className='stat-badge bg-ij-accent-soft text-ij-accent'>Session 2027</span>
        <span className='stat-badge border border-ij-border bg-ij-surface text-ij-text-muted'>
          Examens 8 janvier et juin 2027
        </span>
      </p>

      <h1
        id='home-hero-title'
        aria-label={resume ? 'Content de te revoir.' : 'L’examen OPJ, révisé dans l’ordre.'}
        className='mt-1.5 max-w-[18ch] font-ij-serif text-[clamp(2.3rem,7.2vw,4rem)] font-semibold leading-[1.08] tracking-[-0.012em] sm:mt-5'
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
                {/* Italique sur toute la deuxième ligne, comme la
                    maquette validée (audit visuel 2026-12-29, P3) :
                    seul « dans l’ordre. » garde l’accent vert. */}
                <span className='italic'>
                  révisé <span className='text-ij-accent'>dans l’ordre.</span>
                </span>
              </span>
            </span>
          </>
        )}
      </h1>

      <p className='home-hero-fade mt-1.5 max-w-xl text-[15px] leading-relaxed text-ij-text-muted sm:mt-2 sm:text-lg'>
        {resume ? (
          <>
            {resume.displayName ? `Bon retour, ${resume.displayName}. ` : ''}On reprend là où tu
            t’étais arrêté — ou choisis autre chose, c’est toi qui décides.
          </>
        ) : (

          <>
            La <strong className='text-ij-text'>méthode de la formation</strong>, des fiches à
            apprendre <strong className='text-ij-text'>par cœur</strong>, des entraînements corrigés.
          </>
        )}
      </p>

      {/* Boussole du jour J (Lot 1) : pour le visiteur connecté, la
          même ligne phase / J-x — ou repère de planification — que le
          badge de la carte mission au dashboard (dérivation serveur
          partagée, aucun écart possible). Rien pour l'anonyme. */}
      {resume?.compassLine ? (
        <p className='home-hero-fade mt-4'>
          <span className='inline-block rounded-full bg-ij-accent-soft px-3 py-1 text-sm font-semibold text-ij-accent'>
            {resume.compassLine}
          </span>
        </p>
      ) : null}
    </>
  );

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
        className={`mx-auto max-w-6xl px-4 pt-0 sm:px-6 sm:pt-6 ${heroIntroPlayed ? 'home-hero-static' : ''}`}
      >
        {resume ? (
          <>
            {heroIntro}
            <div className='home-hero-fade home-hero-fade--late mt-5 sm:mt-7'>{renderDoorsNav(false)}</div>
          </>
        ) : (
          <div className='lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-12'>
            <div className='lg:col-start-1 lg:row-start-1'>{heroIntro}</div>
            <div className='home-hero-fade home-hero-fade--late mt-1 max-w-2xl sm:mt-3 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-0 lg:max-w-none'>
              <HomeProductScene vol={sceneVol} chaineFait={sceneChaineFait} />
            </div>
            <div className='home-hero-fade home-hero-fade--late mt-0.5 flex flex-nowrap gap-2.5 sm:mt-1 lg:col-start-1 lg:row-start-2'>
              <Link
                href={sceneVol.ficheHref}
                className={`inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-xl bg-ij-accent px-4 font-semibold text-white motion-safe:transition hover:bg-ij-accent/90 hover:shadow-ij-elevated sm:px-5 ${focusRing}`}
              >
                Voir une fiche
                <ArrowRight className='size-4' aria-hidden />
              </Link>
              <Link
                href='#decouvrir'
                className={`inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-xl border border-ij-border-strong bg-ij-surface px-4 font-semibold text-ij-text motion-safe:transition hover:shadow-ij-soft sm:px-5 ${focusRing}`}
              >
                Découvrir
                <ArrowRight className='size-4' aria-hidden />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* ——— Consentement (anonyme et connecté) : la variante « hero »
          du panneau cookies, dans le flux juste après le hero —
          rencontrée dès le premier écran, sans rien recouvrir
          (cycle 2). Lot « chrome partagé » (2026-12-30) : les
          espacements mobiles du hero et de la scène sont resserrés
          pour que les boutons de cette carte soient ENTIERS
          au-dessus de la navigation basse flottante dès le
          chargement — mesurés masqués de 25 px sur 44 avant le lot
          (audit général du 2026-12-30), dégagement de 9 px après.
          Amendement « cran de sécurité » (2026-12-30, validé par
          Kevin) : compaction mobile supplémentaire du premier écran
          (titre, promesse, scène, rangée CTA, carte cookies) pour que
          la marge tienne aussi sur iPhone réel, où la safe-area porte
          la bande de la navigation à ~92 px — dégagement mesuré après
          amendement : ~31 px en 390×844 émulé (safe-area 0), soit
          ~+9 px de marge en conditions réelles simulées. ——— */}
      <CookieConsentBanner variante='hero' />

      {/* ——— Portes (anonyme) : juste sous la scène, accès direct
          conservé pour les habitués ——— */}
      {!resume ? (
        <section aria-labelledby='home-doors-title' className='mx-auto max-w-6xl px-4 pt-2 sm:px-6 sm:pt-8'>
          {/* Titre visible et compact (cycle 2 : l'évaluation du
              cycle 1 a relevé un H2 à 1 px, invisible — la section
              démarrait sans intitulé). */}
          <h2 id='home-doors-title' className='font-ij-serif text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-4xl'>
            Tu sais déjà où tu vas ?
          </h2>
          {renderDoorsNav(true)}
        </section>
      ) : null}

      {/* ——— Le programme en chiffres (anonyme) : la preuve monte
          juste après les portes, avant le récit ——— */}
      {!resume ? <div className='pt-2 sm:pt-6'>{countersBand}</div> : null}

      {chapitres}

      {resume ? <div className='pt-2 sm:pt-5'>{countersBand}</div> : null}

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
      <section aria-label='Être prévenu des sessions d’examen blanc' className='mx-auto max-w-6xl px-4 pb-1 sm:px-6'>
        <div className='max-w-2xl'>
          <ExamenBlancWaitlistCard source='accueil' variant='compact' />
        </div>
      </section>

    </div>
  );
}
