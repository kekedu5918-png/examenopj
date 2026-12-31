'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import type { ComponentProps, ReactNode } from 'react';

import { MarkdownArticle } from '@/components/content/MarkdownArticle';
import type { FicheClientData } from '@/lib/fondamentaux/fiche-client-data';
import type { SyntheseFiche } from '@/lib/fondamentaux/synthese-noeuds';

import { fadeUpVariants } from './fiche-motion';
import { FicheAccordion, type FicheAccordionItem } from './FicheAccordion';
import { FicheArticlesCles } from './FicheArticlesCles';
import { FicheBlocsSynthese } from './FicheBlocsSynthese';
import { FicheEssentiel } from './FicheEssentiel';
import { FicheFooterCTA } from './FicheFooterCTA';
import { FicheHero } from './FicheHero';
import { FicheSchemaMemo } from './FicheSchemaMemo';
import { FicheSynthese } from './FicheSynthese';
import { FICHE_ONGLETS, type FicheOngletId, FicheTabs, ongletPourAncre } from './FicheTabs';
import { FicheTimeline } from './FicheTimeline';

const FICHE_HERO_TITLE_ID = 'fiche-hero-title';

function subscribePrefersReducedMotion(onStoreChange: () => void) {
  if (typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onStoreChange);
  return () => mq.removeEventListener('change', onStoreChange);
}

function getPrefersReducedMotionClient() {
  if (typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export type FichePremiumProps = {
  /** Projection client : ni mémo, ni stats, ni blocs doublons (voir fiche-client-data). */
  data: FicheClientData;
  slug: string;
  /** Remplace le préfixe `/fondamentaux/<slug>` pour les ancres des onglets (preview DS). */
  tabsBasePath?: string;
  /** Contenu cours (markdown) du panneau Essentiel, sous le plan détaillé. */
  children?: ReactNode;
  /** Panneau Auto-test (questions servies par l'API, réponses hors bundle). */
  autoTest?: ReactNode;
  breadcrumbItems: ComponentProps<typeof FicheHero>['breadcrumbItems'];
  quizHref?: string;
  footerCtas?: ComponentProps<typeof FicheFooterCTA>['ctas'];
  readingProgress?: number;
  heroDureeIndicative?: string;
  /** Sections « plan détaillé » (accordéons) — alimentées par le frontmatter ou le loader MD. */
  accordionItems?: FicheAccordionItem[];
  /** Découpe H2 du cours : chaque section est rendue en markdown dans un accordéon. */
  accordionMarkdownSections?: Array<{ id: string; title: string; bodyMd: string }>;
  /** Comparatif triple des cadres (fiches flagrance/préliminaire/commission rogatoire), dans le panneau Comparer. */
  comparatifCadres?: ReactNode;
  /** Comparatif perquisition horaires/nuit (fiche perquisition), rendu après le schéma mémo. */
  comparatifPerquisition?: ReactNode;
  /**
   * Greffe C (chantier 5) : synthèse en un écran dérivée côté serveur.
   * Quand elle est fournie, elle REMPLACE l'essentiel en tête de fiche
   * (jamais les deux). Absente/null → repli sur l'ancien essentiel.
   */
  synthese?: SyntheseFiche | null;
};

/** Décalage sous l'en-tête sticky + barre de bulles sticky (mobile 61px, desktop 56px). */
function decalageSticky(): number {
  return window.innerWidth >= 1024 ? 56 : 61;
}

type Intention = { type: 'onglet' } | { type: 'ancre'; ancre: string };

/**
 * Fiche fondamentaux — pattern lot B.
 *
 * Trois onglets bulles (Essentiel / Comparer / Auto-test), panneaux à la
 * même place sous la barre sticky. L'essentiel (5 lignes) est le panneau
 * par défaut, visible sans clic dès le HTML serveur. Les trois panneaux
 * sont rendus côté serveur (SEO, ancres réelles) et restent montés :
 * basculer ne perd ni l'état de l'auto-test, ni l'accordéon ouvert, ni
 * la position de défilement de chaque onglet. Sans JavaScript, le
 * <noscript> ci-dessous réaffiche tous les panneaux et les ancres
 * fonctionnent comme de simples liens.
 */
export function FichePremium({
  data,
  slug,
  tabsBasePath,
  children,
  autoTest,
  breadcrumbItems,
  quizHref,
  footerCtas,
  readingProgress,
  heroDureeIndicative,
  accordionItems,
  accordionMarkdownSections,
  comparatifCadres,
  comparatifPerquisition,
  synthese,
}: FichePremiumProps) {
  const mediaReducedMotion = useSyncExternalStore(
    subscribePrefersReducedMotion,
    getPrefersReducedMotionClient,
    () => false
  );

  const [actif, setActif] = useState<FicheOngletId>('essentiel');
  const actifRef = useRef<FicheOngletId>('essentiel');
  const scrollParOnglet = useRef<Partial<Record<FicheOngletId, number>>>({});
  const intentionRef = useRef<Intention | null>(null);
  const zoneRef = useRef<HTMLDivElement>(null);

  const accordionMarkdownItems: FicheAccordionItem[] | undefined = accordionMarkdownSections?.length
    ? accordionMarkdownSections.map((s) => ({
        id: s.id,
        title: s.title,
        content: (
          <MarkdownArticle
            markdown={s.bodyMd}
            className='prose max-w-none text-base leading-[1.75] prose-headings:font-sans prose-p:text-ij-text-muted prose-a:text-ij-accent prose-strong:text-ij-text prose-li:text-ij-text-muted prose-li:marker:text-ij-accent'
          />
        ),
      }))
    : undefined;

  const resolvedAccordion = accordionItems?.length
    ? accordionItems
    : accordionMarkdownItems?.length
    ? accordionMarkdownItems
    : undefined;
  const resolvedAccordionRef = useRef(resolvedAccordion);
  resolvedAccordionRef.current = resolvedAccordion;

  /** Haut de la zone onglets+panneaux, en coordonnées document. */
  const hautZone = useCallback(() => {
    const zone = zoneRef.current;
    if (!zone) return 0;
    return zone.getBoundingClientRect().top + window.scrollY;
  }, []);

  const selectOnglet = useCallback(
    (id: FicheOngletId) => {
      const courant = actifRef.current;
      // Mémoriser où l'on était dans l'onglet quitté : y revenir restaure
      // exactement cette position (aucune perte de défilement).
      scrollParOnglet.current[courant] = window.scrollY;
      const panelId = FICHE_ONGLETS.find((o) => o.id === id)?.panelId;
      if (panelId && window.location.hash !== `#${panelId}`) {
        // Vraie ancre dans l'URL (partageable, bouton retour), sans saut.
        window.history.pushState(null, '', `#${panelId}`);
      }
      if (id === courant) {
        // Re-clic sur l'onglet actif = lien d'ancre : retour en haut du panneau.
        window.scrollTo({ top: Math.max(0, hautZone() - decalageSticky()), behavior: 'instant' as ScrollBehavior });
        return;
      }
      intentionRef.current = { type: 'onglet' };
      actifRef.current = id;
      setActif(id);
    },
    [hautZone]
  );

  // Après bascule de panneau (scroll instantané : le scroll-behavior
  // smooth global ferait dériver la position restaurée) : restaurer le défilement mémorisé de
  // l'onglet, ou aligner le panneau sous les bulles si l'on lisait plus
  // bas (panneau plus court : ne jamais atterrir dans le pied de page).
  // Si l'on est encore au-dessus des bulles (hero visible), on ne touche
  // pas au défilement : le panneau change à la même place.
  useLayoutEffect(() => {
    const intention = intentionRef.current;
    if (!intention) return;
    intentionRef.current = null;
    if (intention.type === 'ancre') {
      document.getElementById(intention.ancre)?.scrollIntoView({ block: 'start' });
      return;
    }
    const cible = Math.max(0, hautZone() - decalageSticky());
    const memorise = scrollParOnglet.current[actif];
    if (memorise !== undefined && memorise >= cible) {
      window.scrollTo({ top: memorise, behavior: 'instant' as ScrollBehavior });
      return;
    }
    // Position mémorisée au-dessus des bulles (visite depuis le hero) et
    // lecture profonde en cours : aligner le panneau, pas le hero.
    if (window.scrollY > cible) {
      window.scrollTo({ top: cible, behavior: 'instant' as ScrollBehavior });
    }
  }, [actif, hautZone]);

  // Ancres entrantes (lien partagé, sommaire desktop, bouton retour) :
  // ouvrir le panneau qui contient la section, puis y défiler.
  useEffect(() => {
    const syncDepuisHash = (initial: boolean) => {
      const ancre = window.location.hash.replace(/^#/, '');
      if (!ancre) {
        if (!initial && actifRef.current !== 'essentiel') {
          intentionRef.current = { type: 'onglet' };
          actifRef.current = 'essentiel';
          setActif('essentiel');
        }
        return;
      }
      const onglet = ongletPourAncre(ancre, resolvedAccordionRef.current);
      if (!onglet) return;
      if (onglet !== actifRef.current) {
        scrollParOnglet.current[actifRef.current] = window.scrollY;
        intentionRef.current = { type: 'ancre', ancre };
        actifRef.current = onglet;
        setActif(onglet);
      } else if (initial) {
        // Arrivée directe sur une ancre du panneau par défaut : le
        // navigateur a pu sauter avant hydratation, on ré-aligne.
        document.getElementById(ancre)?.scrollIntoView({ block: 'start' });
      }
    };
    syncDepuisHash(true);
    const onHash = () => syncDepuisHash(false);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  const panelProps = (id: FicheOngletId) => {
    const onglet = FICHE_ONGLETS.find((o) => o.id === id);
    return {
      role: 'tabpanel' as const,
      id: onglet?.panelId,
      'aria-labelledby': onglet?.tabId,
      tabIndex: 0,
      hidden: actif !== id,
      'data-fiche-panel': id,
      className:
        actif === id
          ? 'fiche-panel-enter scroll-mt-32 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
          : 'scroll-mt-32',
    };
  };

  return (
    <MotionConfig reducedMotion='user'>
      <article
        aria-labelledby={FICHE_HERO_TITLE_ID}
        className='mx-auto max-w-[42rem] px-0 py-0 sm:px-2'
        data-testid='fiche-premium'
        data-reduced-motion={mediaReducedMotion ? 'true' : 'false'}
      >
        {/* Sans JS : tous les panneaux visibles, les bulles redeviennent
            de simples liens d'ancre vers le contenu serveur. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: '<style>[data-fiche-panel][hidden]{display:block !important}</style>',
          }}
        />

        <FicheHero
          title={data.title}
          chapitre={data.chapitre}
          partie={data.partie}
          loi2025={data.loi2025}
          breadcrumbItems={breadcrumbItems}
          dureeIndicative={heroDureeIndicative}
        />

        {/* Onglets hors wrapper motion : un parent transformé empêcherait
            le sticky de voyager sous l'en-tête. */}
        <div ref={zoneRef}>
          <FicheTabs slug={slug} basePath={tabsBasePath} actif={actif} onSelect={selectOnglet} />

          <div {...panelProps('essentiel')}>
            <motion.div variants={fadeUpVariants} initial='hidden' animate='visible'>
              {synthese ? (
                <FicheSynthese synthese={synthese} />
              ) : (
                <FicheEssentiel essentiel={data.essentiel} />
              )}
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              initial='hidden'
              animate='visible'
              id='fiche-articles'
              className='scroll-mt-32'
            >
              <FicheArticlesCles articles={data.articlesCles} />
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              initial='hidden'
              animate='visible'
              id='fiche-synthese'
              className='scroll-mt-32'
            >
              <FicheBlocsSynthese pointCle={data.blocs.pointCle} />
            </motion.div>

            {data.timeline?.length ? (
              <motion.div variants={fadeUpVariants} initial='hidden' animate='visible'>
                <FicheTimeline items={data.timeline} />
              </motion.div>
            ) : null}

            {resolvedAccordion?.length ? (
              <motion.div
                variants={fadeUpVariants}
                initial='hidden'
                animate='visible'
                id='fiche-plan'
                className='scroll-mt-32'
              >
                <div id='fiche-cours' className='scroll-mt-32'>
                  <FicheAccordion items={resolvedAccordion} />
                </div>
              </motion.div>
            ) : null}

            {children ? <div className='mt-10'>{children}</div> : null}
          </div>

          <div {...panelProps('comparer')}>
            {/* Schéma mémo ouvert d'emblée : l'onglet Comparer est déjà
                le geste, pas de second dépliage à demander. */}
            <div id='fiche-schema' className='scroll-mt-32'>
              <FicheSchemaMemo schema={data.schemaMemo} defaultOpen />
            </div>
            {comparatifCadres ? <div>{comparatifCadres}</div> : null}
            {comparatifPerquisition ? <div>{comparatifPerquisition}</div> : null}
          </div>

          <div {...panelProps('auto-test')}>
            {autoTest ?? (
              <section
                aria-labelledby='auto-test-titre'
                className='mt-4 rounded-2xl border border-ij-border bg-ij-surface p-4 sm:p-6'
                data-testid='fiche-autotest-cta'
              >
                <h2 id='auto-test-titre' className='font-ij-serif text-xl font-semibold text-ij-text'>
                  Auto-test — vérifier la fiche
                </h2>
                <p className='mt-1 text-sm text-ij-text-muted'>
                  Quatre questions sur les notions et les pièges de cette fiche.
                </p>
                <Link
                  href={quizHref ?? '/entrainement/quiz'}
                  className='duration-[240ms] mt-4 inline-flex min-h-11 items-center rounded-full bg-ij-accent px-5 text-sm font-semibold text-ij-bg transition-colors hover:bg-ij-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 motion-reduce:transition-none'
                >
                  Lancer l’auto-test
                </Link>
              </section>
            )}
          </div>
        </div>

        {footerCtas?.length ? (
          <motion.div variants={fadeUpVariants} initial='hidden' animate='visible'>
            <FicheFooterCTA progress={readingProgress} ctas={footerCtas} />
          </motion.div>
        ) : null}
      </article>
    </MotionConfig>
  );
}
