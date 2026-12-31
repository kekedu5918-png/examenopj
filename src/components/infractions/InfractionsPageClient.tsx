'use client';

import {
  type RefObject,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';

import { ContentReviewStrip } from '@/components/content/ContentReviewStrip';
import {
  deriveFicheProgression,
  type FicheProgressionState,
  shouldShowProgression,
  summarizeProgression,
} from '@/components/infractions/fiche-progression';
import { InfractionCard } from '@/components/infractions/InfractionCard';
import { InfractionsControlBar } from '@/components/infractions/InfractionsControlBar';
import { InfractionsMotPourMot } from '@/components/infractions/InfractionsMotPourMot';
import { InfractionsProgressionSummary } from '@/components/infractions/InfractionsProgressionSummary';
import { InfractionsTable } from '@/components/infractions/InfractionsTable';
import { useInfractionMaitrise } from '@/components/infractions/use-infraction-maitrise';
import { useParCoeurProgression } from '@/components/infractions/use-par-coeur-progression';
import { type InfractionsViewMode, parseInfractionsVue, ViewToggle } from '@/components/infractions/ViewToggle';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import {
  INFRACTION_FAMILY_OPTIONS,
  type InfractionFamily,
  matchesInfractionFamily,
} from '@/data/infractions-family-filter';
import {
  PRIORITE_ORDER,
  type PublicInfractionSummaryItem,
  type RecapPriorite,
} from '@/data/infractions-public';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import {
  readSessionVisibleCount,
  writeSessionVisibleCount,
} from '@/lib/session-pagination';
import {
  countByNature,
  countByPriorite,
  getInfractionNature,
  type InfractionNature,
} from '@/utils/infractions-table';
import { normalizeForSearch } from '@/utils/search-normalize';

function stripForSearch(s: string): string {
  return normalizeForSearch(s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1'));
}

export const INFRACTIONS_PAGE_SIZE = 30;

/**
 * Effet de layout côté client, effet simple côté serveur : permet
 * d'appliquer l'état initial (paramètres d'URL, fenêtre de pagination)
 * AVANT le premier paint, sans jamais diverger du HTML servi pendant
 * le rendu serveur.
 */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** Écrit un paramètre d'URL sans navigation (même mécanisme que les filtres). */
function replaceUrlParam(key: string, value: string | null) {
  if (typeof window === 'undefined') return;
  const next = new URL(window.location.href);
  if (value === null) next.searchParams.delete(key);
  else next.searchParams.set(key, value);
  const path = `${next.pathname}${next.search}${next.hash}`;
  if (path !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
    window.history.replaceState(null, '', path);
  }
}

type InfractionsPageClientProps = {
  initialQuery?: string;
  /** Catalogue enrichi (SSR) pour HTML initial indexable et éviter divergence client/serveur. */
  catalog: PublicInfractionSummaryItem[];
};

/**
 * Page liste /infractions (revue générale, chantier 1 — R1/R3) :
 * une seule zone de contrôles épinglée (recherche, familles, l'unique
 * système de priorité, nature, vues Cartes/Tableau/Par cœur, compteur
 * unique), puis des cartes sommaires de 2 lignes qui sont des liens
 * vers les fiches. Aucun contenu d'apprentissage sans clic.
 */
export function InfractionsPageClient({ initialQuery = '', catalog }: InfractionsPageClientProps) {
  // Lot cap-9 SEO/SSR (A-S1) : AUCUN `useSearchParams` dans ce composant.
  // Ce hook suspendait le rendu serveur de toute la page (bailout CSR) :
  // le HTML servi ne contenait que « Chargement… », 0 fiche, 0 lien, 0 Hn.
  // L'état initial est donc celui de la vue par défaut — exactement ce que
  // le serveur rend (première fenêtre de 30 fiches prioritaires) — puis les
  // paramètres d'URL (?q=, ?famille=, ?priorite=, ?nature=, ?vue=,
  // ?focus=/?inf=) sont lus depuis `window.location` dans un effet de
  // layout, avant le premier paint. La page reste statique/ISR : le
  // serveur ne lit pas searchParams (ce qui la rendrait dynamique).
  const [query, setQuery] = useState(() => initialQuery);
  const [familyFilter, setFamilyFilter] = useState<InfractionFamily>('all');
  const [prioriteTier, setPrioriteTier] = useState<RecapPriorite | 'all'>('all');
  const [natureFilter, setNatureFilter] = useState<InfractionNature | 'all'>('all');
  const [vue, setVue] = useState<InfractionsViewMode>('liste');
  const [focusSlug, setFocusSlug] = useState<string | null>(null);
  /**
   * Rendu initial (serveur ET première hydratation, à l'identique) :
   * exactement la première fenêtre de la direction A renforcée. Les
   * fiches sont triées par priorité d'examen puis par ordre catalogue :
   * les incontournables ouvrent donc la liste, suivis des « forte
   * chance », puis des fiches de secours. Le serveur rend directement
   * ces 30 cartes — aucun catalogue complet à contracter à l'hydratation,
   * donc aucun reflux 168 → 30.
   */
  const [visibleCount, setVisibleCount] = useState(INFRACTIONS_PAGE_SIZE);

  const debouncedQuery = useDebouncedValue(query, 150);
  const shouldReduceMotion = usePrefersReducedMotion();
  const maitrise = useInfractionMaitrise();
  // Progression Par cœur (preuves différées SM-2) : le planning n'est
  // exposé que pour un compte connecté confirmé ; sinon aucun état.
  const parCoeurProgression = useParCoeurProgression();
  const progressionSummary = useMemo(
    () =>
      parCoeurProgression.accountSchedule
        ? summarizeProgression(
            catalog.map((i) => i.id),
            parCoeurProgression.accountSchedule,
          )
        : null,
    [catalog, parCoeurProgression.accountSchedule],
  );
  const showProgression = shouldShowProgression(parCoeurProgression.status, progressionSummary);
  const getProgression = useMemo(() => {
    if (!showProgression || !parCoeurProgression.accountSchedule) {
      return (_id: string): FicheProgressionState | null => null;
    }
    const schedule = parCoeurProgression.accountSchedule;
    return (id: string): FicheProgressionState | null => deriveFicheProgression(schedule[id]);
  }, [showProgression, parCoeurProgression.accountSchedule]);

  const slugMap = useMemo(() => new Map(catalog.map((i) => [i.id, i.slug])), [catalog]);
  // Liens profonds : ?focus=<slug> (vue Tableau, recherche) et l'ancien
  // ?inf=<slug> (fiche, recherche globale) ciblent la carte sommaire,
  // surlignée et défilée dans la liste — plus de panneau de détail.
  const focusId = useMemo(
    () =>
      focusSlug
        ? (catalog.find((i) => i.slug === focusSlug || i.id === focusSlug)?.id ?? null)
        : null,
    [catalog, focusSlug],
  );

  // Initialisation depuis l'URL, une seule fois, avant le premier paint.
  useIsomorphicLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) setQuery(q);
    const f = params.get('famille');
    if (f && INFRACTION_FAMILY_OPTIONS.some((o) => o.id === f)) {
      setFamilyFilter(f as InfractionFamily);
    }
    const pr = params.get('priorite');
    if (pr === 'core' || pr === 'freq' || pr === 'secours') setPrioriteTier(pr);
    const nat = params.get('nature');
    if (nat === 'crime' || nat === 'delit' || nat === 'contravention' || nat === 'a-verifier') {
      setNatureFilter(nat);
    }
    const rawVue = params.get('vue');
    const parsedVue = parseInfractionsVue(rawVue);
    if (parsedVue) setVue(parsedVue);
    // Ancienne URL ?vue=flashcard : normaliser vers liste (paramètre retiré).
    if (rawVue === 'flashcard') replaceUrlParam('vue', null);
    const focus = params.get('focus') ?? params.get('inf');
    if (focus) {
      setFocusSlug(focus);
      const idx = catalog.findIndex((i) => i.slug === focus || i.id === focus);
      // Fenêtre initiale : 30 par défaut, élargie d'emblée si la fiche
      // ciblée est plus loin dans le catalogue (l'effet focus ci-dessous
      // ré-élargit après filtrage si besoin).
      setVisibleCount(
        idx >= INFRACTIONS_PAGE_SIZE
          ? Math.ceil((idx + 1) / INFRACTIONS_PAGE_SIZE) * INFRACTIONS_PAGE_SIZE
          : INFRACTIONS_PAGE_SIZE,
      );
    } else {
      // Retour arrière depuis une fiche (finitions design) : la fenêtre
      // élargie avant le départ est restaurée depuis la session, pour
      // que la restauration de scroll du navigateur retombe sur la
      // carte quittée. À défaut, première fenêtre.
      setVisibleCount(
        readSessionVisibleCount('infractions', INFRACTIONS_PAGE_SIZE, catalog.length) ??
          INFRACTIONS_PAGE_SIZE,
      );
    }
    // Une seule fois au montage : le catalogue est stable (prop serveur).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVueChange = (next: InfractionsViewMode) => {
    setVue(next);
    setVisibleCount(INFRACTIONS_PAGE_SIZE);
    replaceUrlParam('vue', next === 'liste' ? null : next);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(INFRACTIONS_PAGE_SIZE);
  };

  const handlePrioriteChange = (tier: RecapPriorite | 'all') => {
    setPrioriteTier(tier);
    setVisibleCount(INFRACTIONS_PAGE_SIZE);
  };

  const handleNatureChange = (nature: InfractionNature | 'all') => {
    setNatureFilter(nature);
    setVisibleCount(INFRACTIONS_PAGE_SIZE);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const trimmed = debouncedQuery.trim();
    const next = new URL(window.location.href);
    if (trimmed) next.searchParams.set('q', trimmed);
    else next.searchParams.delete('q');
    const path = `${next.pathname}${next.search}`;
    if (path !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', path);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const next = new URL(window.location.href);
    const setOrDelete = (key: string, value: string) => {
      if (value === 'all') next.searchParams.delete(key);
      else next.searchParams.set(key, value);
    };
    setOrDelete('famille', familyFilter);
    setOrDelete('priorite', prioriteTier);
    setOrDelete('nature', natureFilter);
    const path = `${next.pathname}${next.search}${next.hash}`;
    if (path !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, '', path);
    }
  }, [familyFilter, natureFilter, prioriteTier]);

  const catalogIndex = useMemo(() => {
    const m = new Map<string, number>();
    catalog.forEach((item, i) => m.set(item.id, i));
    return m;
  }, [catalog]);

  const filtered = useMemo(() => {
    const q = stripForSearch(debouncedQuery.trim());
    const list = catalog.filter((item) => {
      if (!matchesInfractionFamily(item, familyFilter)) return false;
      if (prioriteTier !== 'all' && (item.priorite ?? 'secours') !== prioriteTier) return false;
      if (natureFilter !== 'all' && getInfractionNature(item) !== natureFilter) return false;
      if (!q) return true;
      // Recherche sur les champs de la carte sommaire : nom, article,
      // classification, segments « mot pour mot », repère examen et peine
      // simple. Le texte de détail complet n'est pas embarqué dans cette
      // page (il est sur la fiche).
      const hay = `${stripForSearch(item.infraction)} ${stripForSearch(item.legal)} ${stripForSearch(item.groupTitle)} ${stripForSearch(item.motPourMot.materiel.join(' '))} ${stripForSearch(item.motPourMot.moral.join(' '))} ${stripForSearch(item.noteExamen ?? '')} ${stripForSearch(item.peineSimple ?? '')} ${stripForSearch(item.materielExtrait ?? '')} ${stripForSearch(item.moralExtrait ?? '')}`;
      return hay.includes(q);
    });
    const byCatalogOrder = (a: PublicInfractionSummaryItem, b: PublicInfractionSummaryItem) =>
      (catalogIndex.get(a.id) ?? 0) - (catalogIndex.get(b.id) ?? 0);
    // Direction A renforcée : les fiches prioritaires restent en tête
    // dans la vue complète comme dans chaque résultat filtré. À priorité
    // égale, l'ordre du catalogue (ordre du programme) fait foi.
    return list.sort((a, b) => {
      const pa = PRIORITE_ORDER[(a.priorite ?? 'secours') as RecapPriorite];
      const pb = PRIORITE_ORDER[(b.priorite ?? 'secours') as RecapPriorite];
      if (pa !== pb) return pa - pb;
      return byCatalogOrder(a, b);
    });
  }, [catalog, catalogIndex, debouncedQuery, familyFilter, natureFilter, prioriteTier]);

  // La fenêtre repart à 30 sur chaque changement de filtre ou de vue,
  // posé dans les handlers ci-dessous (pas dans un effet : un effet se
  // rejouerait après l'initialisation URL/session et écraserait la
  // fenêtre restaurée au retour arrière).
  useEffect(() => {
    writeSessionVisibleCount('infractions', visibleCount);
  }, [visibleCount]);

  // Deep-link ?focus= / ?inf= : élargir la fenêtre bornée jusqu'à la fiche ciblée.
  useEffect(() => {
    if (!focusId) return;
    const idx = filtered.findIndex((i) => i.id === focusId);
    if (idx >= 0) {
      setVisibleCount((c) =>
        idx < c ? c : Math.ceil((idx + 1) / INFRACTIONS_PAGE_SIZE) * INFRACTIONS_PAGE_SIZE,
      );
    }
  }, [focusId, filtered]);

  const visibleFiltered = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );
  const remainingCount = filtered.length - visibleFiltered.length;

  const familyCounts = useMemo(() => {
    const counts = new Map<InfractionFamily, number>();
    for (const opt of INFRACTION_FAMILY_OPTIONS) {
      counts.set(opt.id, opt.id === 'all' ? catalog.length : catalog.filter((i) => matchesInfractionFamily(i, opt.id)).length);
    }
    return counts;
  }, [catalog]);
  const prioriteCounts = useMemo(() => countByPriorite(catalog), [catalog]);
  const natureCounts = useMemo(() => countByNature(catalog), [catalog]);
  const masteredCount = useMemo(
    () => (maitrise.ready ? catalog.filter((i) => maitrise.has(i.id)).length : 0),
    [catalog, maitrise],
  );
  const masteredPct = catalog.length ? Math.round((masteredCount / catalog.length) * 100) : 0;
  const hasActiveFilters = Boolean(query.trim()) || familyFilter !== 'all' || prioriteTier !== 'all' || natureFilter !== 'all';
  const resetFilters = () => {
    setQuery('');
    setFamilyFilter('all');
    setPrioriteTier('all');
    setNatureFilter('all');
    setVisibleCount(INFRACTIONS_PAGE_SIZE);
  };

  const handleSelectFamily = (family: InfractionFamily) => {
    setFamilyFilter((current) => (family === 'all' || current === family ? 'all' : family));
    setVisibleCount(INFRACTIONS_PAGE_SIZE);
  };

  const openInListe = (id: string) => {
    const slug = slugMap.get(id) ?? id;
    setVue('liste');
    setFocusSlug(slug);
    replaceUrlParam('vue', null);
    replaceUrlParam('focus', slug);
  };

  const listRef = useRef<HTMLDivElement>(null);

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.infractions} pad='tight'>
      <div className='mb-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 sm:mb-3'>
        <div className='min-w-0'>
          <p className='text-xs font-bold uppercase tracking-[0.14em] text-ij-accent'>Référentiel</p>
          <h1 className='font-ij-serif text-3xl font-bold leading-tight tracking-tight text-ij-accent sm:text-4xl'>
            Infractions
          </h1>
          <p className='mt-0.5 hidden max-w-2xl text-sm leading-snug text-ij-text-subtle sm:block'>
            Cherche sans taper les accents, repère les incontournables, ouvre la fiche qu’il te faut.
          </p>
        </div>
        {/* Progression personnelle seulement si elle existe : un visiteur
            qui n’a encore rien travaillé ne voit aucun compteur ici — le
            seul compteur de la page est celui de la zone de contrôles.
            Lot « progression visible » (2026-12-30) : le compteur Par
            cœur (preuves différées SM-2) s'affiche dès qu'un compte
            connecté a travaillé au moins une fiche ; le visiteur
            anonyme reçoit à la place l'invitation à se connecter. */}
        {showProgression || masteredCount > 0 || parCoeurProgression.status === 'visitor' ? (
          <div
            className={
              // Avec le compteur d'ensemble, la zone passe en pleine
              // largeur sous le titre sur mobile (évaluation du lot,
              // D2 : à côté du titre, le libellé était coupé et le bloc
              // flottait au-dessus) ; dès `sm`, elle retrouve la colonne
              // latérale historique, comme la barre « Maîtrisées » seule.
              showProgression
                ? 'flex min-w-[11rem] flex-1 basis-full flex-col gap-2 sm:basis-auto sm:max-w-xs'
                : 'flex min-w-[11rem] flex-1 flex-col gap-2 sm:max-w-xs'
            }
          >
            {showProgression && progressionSummary ? (
              <InfractionsProgressionSummary summary={progressionSummary} />
            ) : null}
            {parCoeurProgression.status === 'visitor' ? (
              <p className='text-xs leading-snug text-ij-text-subtle'>
                <Link
                  href='/connexion'
                  className='font-semibold text-ij-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                >
                  Connecte-toi
                </Link>{' '}
                pour suivre ta progression fiche par fiche.
              </p>
            ) : null}
            {masteredCount > 0 ? (
              <div className='flex items-center gap-2' aria-label='Maîtrise'>
                <span className='shrink-0 text-sm font-bold text-ij-text'>Maîtrisées</span>
                <div className='h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-ij-surface-3' role='progressbar' aria-valuenow={masteredPct} aria-valuemin={0} aria-valuemax={100} aria-label='Infractions maîtrisées'>
                  <div className='h-full w-full origin-left rounded-full bg-ij-success transition-transform duration-500 motion-reduce:transition-none' style={{ transform: `scaleX(${masteredPct / 100})` }} />
                </div>
                <span className='shrink-0 text-sm font-black tabular-nums text-ij-text'>
                  {masteredCount}<span className='text-ij-text-subtle'>/{catalog.length}</span> · {masteredPct}%
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {maitrise.syncError ? (
        <p role='status' className='mb-2 text-xs font-semibold text-ij-danger'>
          Impossible de synchroniser ton compte : ta progression reste enregistrée sur cet appareil.
        </p>
      ) : null}

      <div id='infractions-resultats' className='scroll-mt-[140px]' />
      <InfractionsControlBar
        query={query}
        onQueryChange={handleQueryChange}
        familyFilter={familyFilter}
        onSelectFamily={handleSelectFamily}
        familyCounts={familyCounts}
        total={catalog.length}
        prioriteTier={prioriteTier}
        onPrioriteChange={handlePrioriteChange}
        prioriteCounts={prioriteCounts}
        natureFilter={natureFilter}
        onNatureChange={handleNatureChange}
        natureCounts={natureCounts}
        viewToggle={<ViewToggle mode={vue} onChange={handleVueChange} />}
        visibleCount={visibleFiltered.length}
        filteredCount={filtered.length}
        hasActiveFilters={hasActiveFilters}
        onReset={resetFilters}
      />

      <InfractionsViewBody
        vue={vue}
        filtered={visibleFiltered}
        catalog={catalog}
        focusId={focusId}
        listRef={listRef}
        openInListe={openInListe}
        slugMap={slugMap}
        shouldReduceMotion={shouldReduceMotion}
        maitriseReady={maitrise.ready}
        hasMaitrise={maitrise.has}
        toggleMaitrise={maitrise.toggle}
        getProgression={getProgression}
      />

      <ContentReviewStrip className='mt-6 hidden md:block' />

      {remainingCount > 0 ? (
        <div className='mt-4 flex flex-wrap items-center justify-center gap-2'>
          <button
            type='button'
            onClick={() => setVisibleCount((c) => c + INFRACTIONS_PAGE_SIZE)}
            className='inline-flex min-h-11 items-center rounded-full bg-ij-accent px-5 py-2.5 text-sm font-bold text-ij-bg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Afficher plus ({Math.min(INFRACTIONS_PAGE_SIZE, remainingCount)} suivantes · {remainingCount} restantes)
          </button>
          <button
            type='button'
            onClick={() => setVisibleCount(filtered.length)}
            className='inline-flex min-h-11 items-center rounded-full border border-ij-border bg-ij-surface px-5 py-2.5 text-sm font-semibold text-ij-text-subtle transition hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Tout afficher ({filtered.length})
          </button>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className='rounded-3xl border border-dashed border-ij-border bg-ij-surface px-6 py-14 text-center'>
          <p className='text-lg font-bold text-ij-text'>Rien ne correspond à ces filtres</p>
          <p className='mx-auto mt-2 max-w-md text-sm leading-relaxed text-ij-text-subtle'>Essaie un autre mot, un numéro d’article, ou réinitialise les filtres pour revoir les {catalog.length} infractions.</p>
          <button type='button' onClick={resetFilters} className='mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ij-accent px-5 py-2.5 text-sm font-bold text-ij-bg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'>
            <RotateCcw className='h-4 w-4' aria-hidden /> Tout réafficher
          </button>
        </div>
      ) : null}
    </InteriorPageShell>
  );
}

function InfractionsListView({
  filtered,
  focusId,
  listRef,
  slugMap,
  shouldReduceMotion,
  hasMaitrise,
  getProgression,
}: {
  filtered: PublicInfractionSummaryItem[];
  focusId: string | null;
  listRef: RefObject<HTMLDivElement>;
  slugMap: Map<string, string>;
  shouldReduceMotion: boolean;
  hasMaitrise: (id: string) => boolean;
  getProgression: (id: string) => FicheProgressionState | null;
}) {
  useEffect(() => {
    if (!focusId) return;
    const id = `infraction-row-${focusId}`;
    const scroll = () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ block: 'center', behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    scroll();
    const t = window.setTimeout(scroll, 220);
    return () => clearTimeout(t);
  }, [focusId, filtered, shouldReduceMotion]);

  const rmAttr = shouldReduceMotion ? 'true' : 'false';

  return (
    <div
      ref={listRef}
      data-testid='infractions-grid'
      data-reduced-motion={rmAttr}
      className='grid gap-2 sm:grid-cols-2 sm:gap-2.5 xl:grid-cols-3'
    >
      {filtered.map((item) => (
        <InfractionCard
          key={item.id}
          item={item}
          ficheHref={`/infractions/${encodeURIComponent(slugMap.get(item.id) ?? item.id)}`}
          focused={focusId === item.id}
          reducedMotion={shouldReduceMotion}
          mastered={hasMaitrise(item.id)}
          progression={getProgression(item.id)}
        />
      ))}
    </div>
  );
}

function InfractionsViewBody({
  vue,
  filtered,
  catalog,
  focusId,
  listRef,
  openInListe,
  slugMap,
  shouldReduceMotion,
  maitriseReady,
  hasMaitrise,
  toggleMaitrise,
  getProgression,
}: {
  vue: InfractionsViewMode;
  filtered: PublicInfractionSummaryItem[];
  catalog: PublicInfractionSummaryItem[];
  focusId: string | null;
  listRef: RefObject<HTMLDivElement>;
  openInListe: (id: string) => void;
  slugMap: Map<string, string>;
  shouldReduceMotion: boolean;
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
  getProgression: (id: string) => FicheProgressionState | null;
}) {
  return (
    <>
      {vue === 'tableau' ? <InfractionsTable rows={filtered} onOpenInListe={openInListe} maitriseReady={maitriseReady} hasMaitrise={hasMaitrise} toggleMaitrise={toggleMaitrise} /> : null}

      {vue === 'mot-pour-mot' ? (
        <InfractionsMotPourMot rows={filtered} coverageRows={catalog} maitriseReady={maitriseReady} hasMaitrise={hasMaitrise} toggleMaitrise={toggleMaitrise} focusId={focusId} />
      ) : null}

      {vue === 'liste' ? (
        <InfractionsListView
          filtered={filtered}
          focusId={focusId}
          listRef={listRef}
          slugMap={slugMap}
          shouldReduceMotion={shouldReduceMotion}
          hasMaitrise={hasMaitrise}
          getProgression={getProgression}
        />
      ) : null}
    </>
  );
}
