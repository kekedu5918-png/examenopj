import type { Metadata } from 'next';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  BookOpen,
  ClipboardList,
  FileText,
  Layers2,
  Mic,
  PenLine,
  Route,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { HubGestes } from '@/components/entrainement/hub-gestes';
import { HubToday } from '@/components/entrainement/hub-today';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { CHAINES_SUJETS } from '@/data/chaine/chaine-sujets';
import { EXAM_SHORT_LABEL, type ExamNumber } from '@/data/exam-competency-map';
import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getCourseSummaries } from '@/lib/content/courses';
import { buildInfractionsThemeSections, countEntries } from '@/lib/essentiel-theme';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import { getMotPourMot } from '@/utils/mot-pour-mot';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';
import { openGraphForPage } from '@/utils/seo-metadata';

// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout, et le bloc
// « Aujourd'hui » lit l'état de reprise côté client via
// /api/home-state, comme l'accueil) : ISR 1 h.
export const revalidate = 3600;
type CardExamFocus = ExamNumber | 'transversal';

const entTitle = 'Entraînement — Examen OPJ';
const entDescription =
  'Tous tes outils d’entraînement, classés par épreuve : l’écrit 1 (droit pénal), l’écrit 2 (procédure), l’oral — plus ce qui sert aux trois, comme le parcours et l’examen blanc.';

export const metadata: Metadata = {
  title: entTitle,
  description: entDescription,
  // Atterrissage indexable malgré le layout noindex des outils d'entraînement.
  robots: { index: true, follow: true },
  alternates: { canonical: '/entrainement' },
  ...openGraphForPage('/entrainement', entTitle, entDescription),
};

const stroke = 1.75;

type HubCard = {
  href: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
  badge: string | null;
  exam: CardExamFocus;
  /** Durée indicative d’une session, affichée sur la carte. */
  duration: string;
};

/**
 * Étiquette d'épreuve : un seul style, le vert de la DA. Le rouge et
 * l'orange qui coloraient E1 / E2 faisaient du hub un second système
 * d'accents (audit comparatif 2026-12-29) — le rouge reste réservé à
 * la priorité d'examen, qui vit sur la liste des infractions.
 * L'information est portée par le texte (E1, E2, E3), pas la couleur.
 */
function ExamTag({ n }: { n: CardExamFocus }) {
  const label = n === 'transversal' ? 'E1–E3' : `E${n}`;
  return (
    <span className='rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
      {label}
    </span>
  );
}

const cardsE1: HubCard[] = [
  {
    href: '/entrainement/quiz',
    Icon: Target,
    title: 'Quiz',
    desc: 'QCM par thème : droit pénal, procédure, ou tout mélangé. Corrigés aussitôt.',
    badge: 'Banque de questions',
    exam: 1,
    duration: '≈ 5 min',
  },
  {
    href: '/entrainement/flashcards',
    Icon: Layers2,
    title: 'Flashcards',
    desc: 'Les éléments constitutifs des infractions : tu les récites de mémoire, au lieu de les relire.',
    badge: '168 infractions',
    exam: 1,
    duration: '≈ 5 min',
  },
  {
    href: '/entrainement/recapitulatif',
    Icon: BarChart3,
    title: 'Tableau récapitulatif',
    desc: 'Toutes les infractions côte à côte : légal, matériel, moral — pour comparer deux infractions voisines.',
    badge: null,
    exam: 1,
    duration: '≈ 10 min',
  },
];

const cardsE2: HubCard[] = [
  {
    href: '/entrainement/articulation',
    Icon: ClipboardList,
    title: 'Articulation de procédure',
    desc: 'Tu enchaînes les cartouches d’une enquête, dans l’ordre, sans en oublier une.',
    badge: 'Cartouches',
    exam: 2,
    duration: '≈ 15 min',
  },
  {
    href: '/entrainement/redaction-pv',
    Icon: PenLine,
    title: 'Atelier rédaction PV',
    desc: 'Tu rédiges un PV dans les formes, mentions obligatoires comprises. La correction IA est en Premium.',
    badge: 'IA',
    exam: 2,
    duration: '≈ 20 min',
  },
  {
    href: '/enquetes',
    Icon: FileText,
    title: 'Enquêtes type examen OPJ',
    desc: 'Des dossiers complets : sujet, articulation, PV. C’est le format de l’épreuve 2.',
    badge: null,
    exam: 2,
    duration: '≈ 30 min',
  },
  {
    href: '/entrainement/rapport-synthese',
    Icon: FileText,
    title: 'Rapport de synthèse',
    desc: 'Tu synthétises un dossier pour le parquet — faits, enquête, conclusion — au minuteur.',
    badge: 'IA',
    exam: 2,
    duration: '≈ 25 min',
  },
];

const cardsE3: HubCard[] = [
  {
    href: '/epreuves/epreuve-3',
    Icon: Mic,
    title: 'Méthode Épreuve 3',
    desc: 'La trame du compte rendu en 3 temps, l’aide-mémoire en 5 blocs, les questions qui reviennent.',
    badge: null,
    exam: 3,
    duration: '≈ 10 min',
  },
  {
    href: '/infractions',
    Icon: BookOpen,
    title: 'Référentiel infractions',
    desc: 'La qualification exacte, avec l’article à l’appui : c’est ce que le jury te demandera après ton exposé.',
    badge: null,
    exam: 3,
    duration: '≈ 10 min',
  },
];

const cardsTransversal: HubCard[] = [
  {
    href: '/entrainement/examen-blanc',
    Icon: Timer,
    title: 'Examen blanc chronométré',
    desc: 'Sujets fictifs au minuteur, copie sauvegardée, corrigé après soumission (Premium).',
    badge: 'Premium',
    exam: 'transversal',
    duration: '3 h + 4 h + oral',
  },
  {
    href: '/entrainement/parcours/cadres-enquetes',
    Icon: Route,
    title: 'Parcours cadres d’enquête',
    desc: 'Cadres d’enquête en leçons courtes : flagrance, garde à vue, préliminaire — QCM et synthèse.',
    badge: 'Parcours',
    exam: 'transversal',
    duration: '≈ 10 min par leçon',
  },
  {
    href: '/epreuves',
    Icon: Sparkles,
    title: 'Les 3 épreuves',
    desc: 'Pour chaque épreuve : la durée, le coefficient et ce qui est noté.',
    badge: null,
    exam: 'transversal',
    duration: '≈ 5 min',
  },
  {
    href: '/fondamentaux',
    Icon: BookOpen,
    title: 'Fondamentaux',
    desc: '46 fiches : cadres, garde à vue, perquisitions — l’essentiel en 5 lignes, le détail dessous.',
    badge: null,
    exam: 'transversal',
    duration: '≈ 10 min par fiche',
  },
];

function CardGrid({ items }: { items: HubCard[] }) {
  return (
    <div className='grid gap-2 sm:gap-4 md:grid-cols-2'>
      {items.map((c) => {
        const { Icon } = c;
        return (
          <Link
            key={c.href}
            href={c.href}
            className='group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
          >
            {/* Carte de catalogue compacte (Lot 3) : icône et titre sur
                la même ligne, étiquettes à droite. Le récit (Aujourd'hui,
                les gestes) porte la page ; le catalogue redevient un
                catalogue — dense, scannable, sans hauteur perdue. C'est
                aussi ce qui compense les trois entrées ajoutées :
                la hauteur totale du hub n'augmente pas. */}
            <GlassCard padding='p-3.5' radius='3xl' topGlow className='h-full transition hover:border-ij-accent/25'>
              <div className='flex items-center gap-2.5'>
                <Icon className='size-5 shrink-0 text-ij-accent' strokeWidth={stroke} aria-hidden />
                <h3 className='min-w-0 flex-1 font-sans text-base font-extrabold tracking-tight text-ij-text'>
                  {c.title}
                </h3>
                <ExamTag n={c.exam} />
              </div>
              <p className='mt-1.5 text-[13.5px] leading-snug text-ij-text-subtle'>{c.desc}</p>
              <p className='mt-2 flex items-baseline justify-between gap-3'>
                <span className='text-sm font-semibold text-ij-accent'>Ouvrir →</span>
                <span className='flex items-baseline gap-2'>
                  {c.badge ? (
                    <span className='rounded-full bg-ij-accent-soft px-2.5 py-0.5 text-[10px] font-semibold text-ij-accent'>
                      {c.badge}
                    </span>
                  ) : null}
                  <span className='text-xs font-medium tabular-nums text-ij-text-subtle'>{c.duration}</span>
                </span>
              </p>
            </GlassCard>
          </Link>
        );
      })}
    </div>
  );
}

function SectionBlock({
  examNum,
  title,
  subtitle,
  children,
}: {
  examNum: ExamNumber;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className='scroll-mt-24' aria-labelledby={`ent-${examNum}`}>
      <div className='mb-3 flex flex-wrap items-baseline gap-3'>
        <ExamTag n={examNum} />
        <h2 id={`ent-${examNum}`} className='[font-family:Georgia,serif] text-xl font-extrabold tracking-tight text-ij-text md:text-2xl'>
          {title}
        </h2>
      </div>
      <p className='mb-3 max-w-3xl text-sm text-ij-text-subtle'>{subtitle}</p>
      {children}
    </section>
  );
}

/**
 * Fragments réels des « trois gestes », calculés depuis les mêmes
 * sources que les pages montrées (catalogue public et `getMotPourMot`
 * pour le Par cœur, sujets publics de chaîne pour le fait du maillon,
 * sections de /essentiel pour les thèmes) — aucune recopie, aucun
 * chiffre inventé.
 */
async function buildHubGestesProps() {
  const rawCatalog = getInfractionsCatalog();
  const catalog = toPublicInfractionsCatalog(rawCatalog);

  // Fiche du fragment Par cœur : l'empoisonnement — segments courts et
  // complets (matériel + moral), et une fiche que la scène de l'accueil
  // ne montre pas déjà (elle montre le Vol, sa vignette le Meurtre).
  // Repli : la première fiche du catalogue dont le Par cœur tient en
  // 6 segments courts au plus.
  const candidats = catalog
    .map((item) => ({ item, mpm: getMotPourMot(item) }))
    .filter(
      (c) =>
        c.mpm &&
        c.mpm.materiel.length > 0 &&
        c.mpm.moral.length > 0 &&
        c.mpm.materiel.length + c.mpm.moral.length <= 6 &&
        [...c.mpm.materiel, ...c.mpm.moral].every((s) => s.length <= 60),
    );
  const choisi =
    candidats.find((c) => c.item.id === 'f01-p1-r2') ?? candidats.find((c) => c.item.id !== 'f02-vol-r0') ?? candidats[0];
  const parCoeur = {
    titre: choisi ? choisi.item.infraction.replace(/\*\*/g, '').trim() : '',
    // L'article vient du champ légal de la fiche elle-même
    // (« Art. 221-5 C.P. — définit et réprime… »), jamais d'une copie.
    article: choisi ? (choisi.item.legal.split('—')[0]?.trim() ?? '') : '',
    materiel: choisi?.mpm?.materiel ?? [],
    moral: choisi?.mpm?.moral ?? [],
  };

  // Fait du maillon Q3 : même dérivation que la scène de l'accueil —
  // le fait le plus court parmi les vraies chaînes (la question posée
  // au candidat, publique ; le corrigé ne quitte jamais le serveur).
  const q3Faits = CHAINES_SUJETS.flatMap((s) => s.maillons.filter((m) => m.id === 'q3').map((m) => m.faits));
  const chaineFait = q3Faits.length > 0 ? q3Faits.reduce((a, b) => (a.length <= b.length ? a : b)) : null;

  // Thèmes de /essentiel : les vraies sections infractions et le
  // total réel des cartes (infractions + fondamentaux).
  const slugById = buildInfractionSlugMap(rawCatalog);
  const infractionsSections = buildInfractionsThemeSections(rawCatalog, INFRACTIONS_ESSENTIEL, slugById);
  const fondamentauxTotal = (await getCourseSummaries()).length;
  const essentiel = {
    total: countEntries(infractionsSections) + fondamentauxTotal,
    // Deux thèmes montrés (les plus gros) : le fragment donne la
    // grammaire de la page — thème, compteur — sans l'allonger ;
    // les autres thèmes sont à un tap, sur /essentiel.
    themes: infractionsSections.slice(0, 2).map((s) => ({ titre: s.titre, count: s.entries.length })),
  };

  return { parCoeur, chaineFait, essentiel };
}

export default async function EntrainementHubPage() {
  const gestes = await buildHubGestesProps();

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.entrainement} pad='default'>
      <SectionTitle
        badge='RÉVISION'
        badgeClassName='text-ij-accent'
        title='Entraînement'
        titleAs='h1'
        titleGradient
        size='display'
        subtitle='Aujourd’hui d’abord : ta session en ≈ 12 minutes, puis le catalogue par épreuve.'
        className='mb-5'
      />

      <HubToday />

      <HubGestes parCoeur={gestes.parCoeur} chaineFait={gestes.chaineFait} essentiel={gestes.essentiel} />

      <div className='space-y-6'>
        <p className='max-w-3xl text-[13px] leading-snug text-ij-text-subtle'>
          <strong className='text-ij-text'>Légende :</strong>{' '}
          <strong className='text-ij-text'>E1</strong> = écrit 1 · <strong className='text-ij-text'>E2</strong> = écrit
          2 · <strong className='text-ij-text'>E3</strong> = oral. Jour J : codes seuls autorisés.
        </p>

        <SectionBlock
          examNum={1}
          title={EXAM_SHORT_LABEL[1]}
          subtitle='Un thème, des infractions à démontrer : matériel, moral, légal — les peines se vérifient dans le code.'
        >
          <CardGrid items={cardsE1} />
        </SectionBlock>

        <SectionBlock
          examNum={2}
          title={EXAM_SHORT_LABEL[2]}
          subtitle='Un dossier, des actes à enchaîner : articulation, PV demandés, rapport. Codes ouverts, comme le jour J.'
        >
          <CardGrid items={cardsE2} />
        </SectionBlock>

        <SectionBlock
          examNum={3}
          title={EXAM_SHORT_LABEL[3]}
          subtitle='Rendre compte à un magistrat en 20 minutes, puis répondre à ses questions.'
        >
          <CardGrid items={cardsE3} />
        </SectionBlock>

        <section className='border-t border-ij-border pt-4' aria-labelledby='ent-transversal'>
          <h2 id='ent-transversal' className='[font-family:Georgia,serif] text-xl font-extrabold tracking-tight text-ij-text md:text-2xl'>
            Transversal
          </h2>
          <p className='mt-2 mb-3 max-w-3xl text-sm text-ij-text-subtle'>Ce qui sert aux trois épreuves.</p>
          <CardGrid items={cardsTransversal} />
        </section>
      </div>
    </InteriorPageShell>
  );
}
