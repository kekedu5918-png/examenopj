'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

/**
 * Scène produit animée de l'accueil (lot « accueil vivant » 2026-12-29,
 * direction A validée par Kevin — audit design & fluidité du même jour).
 *
 * Trois états en boucle qui montrent le produit en train de fonctionner,
 * là où l'ancien premier écran n'avait que du texte :
 * 1. la fiche du Vol et son bloc « À savoir par cœur » — segments réels
 *    du mode Par cœur, calculés côté serveur depuis le catalogue public
 *    (même source que /infractions?vue=mot-pour-mot, aucune recopie) ;
 * 2. la chaîne de qualification en schéma anti-fuite : maillons « Qn » et
 *    leur état, aucun fait du sujet, aucun corrigé ;
 * 3. la mission du jour (aperçu générique Quiz / Cartes / Par cœur, les
 *    trois étapes de la session type) qui se coche en ~1,4 s.
 *
 * Discipline d'animation (règles du projet) : transform/opacity
 * uniquement, aucune librairie, hauteur portée par l'état le plus grand
 * (grille empilée, CLS 0), boucle en pause hors écran
 * (IntersectionObserver), onglet masqué et survol/focus intérieur
 * (les liens de la scène restent atteignables au clavier), état
 * statique propre sous `prefers-reduced-motion` (pas de boucle,
 * mission affichée complète).
 *
 * Lot « accueil excellence » (2026-12-29, audit visuel 6,3/10) : les
 * états courts (chaîne, mission) sont centrés verticalement et enrichis
 * de leur progression réelle (2/4 maillons, étapes de session) — plus
 * de blanc mort sous le contenu ; le trait de liaison de la chaîne
 * n'est vert qu'entre deux maillons résolus (cohérence anti-fuite).
 *
 * Lot « accueil maximum » (2026-12-29, évaluation du lot précédent :
 * 7,1/10) : l'état chaîne montre en plus le maillon en cours et ses
 * quatre temps réels de qualification (matériel, moral, légal, PRQC —
 * l'ordre de la méthode, aucun fait du sujet) pour remplir la carte
 * comme les deux autres états ; le double indicateur d'état (points
 * décoratifs en tête + pastilles-boutons en bas) est réduit aux seules
 * pastilles, fonctionnelles ; les segments par cœur gagnent en
 * lisibilité (corps et chasse) sans changer un mot du mot pour mot ;
 * le bouton « Réviser en Par cœur » prend le même habit que dans la
 * fiche (fond accent doux), pour une promesse tenue à l'identique.
 */

export type HomeSceneVol = {
  /** Titre de la fiche montrée, ex. « Le vol ». */
  title: string;
  /** Article de définition, ex. « art. 311-1 C.P. ». */
  articleLabel: string;
  /** Route de la fiche, ex. « /infractions/le-vol ». */
  ficheHref: string;
  /** Lien direct vers l'auto-test « matériel ou moral ? » de la fiche. */
  autoTestHref: string;
  /** Route du vrai mode Par cœur. */
  parCoeurHref: string;
  /** Segments matériel du mode Par cœur, mot pour mot. */
  materiel: string[];
  /** Segments moral du mode Par cœur, mot pour mot. */
  moral: string[];
};

const SCENE_DURATION_MS = 4600;
const SCENE_LABELS = ['La fiche · Le vol', 'S’entraîner · La chaîne', 'Ta mission du jour'];
const DOT_LABELS = ['État 1 : la fiche', 'État 2 : la chaîne', 'État 3 : la mission du jour'];

const MISSION_ROWS = [
  { titre: 'Quiz', detail: '5 questions corrigées', time: '5 MIN' },
  { titre: 'Cartes', detail: 'revoir quelques définitions', time: '4 MIN' },
  { titre: 'Par cœur', detail: 'une définition à apprendre mot pour mot', time: '3 MIN' },
] as const;

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';
const kickClass = 'text-[11px] font-semibold uppercase tracking-[0.14em] text-ij-accent';

function SegmentLine({ segments }: { segments: string[] }) {
  return (
    // Mot pour mot inchangé ; présentation = celle de la fiche
    // elle-même : un segment par ligne (cycle 2 — l'évaluation du
    // cycle 1 a jugé le paragraphe de capitales jointes par « · »
    // toujours illisible d'un coup d'œil, malgré le corps relevé).
    <ul className='text-[13.5px] leading-[1.45] [word-spacing:0.08em]'>
      {segments.map((segment) => (
        <li key={segment} className='font-bold'>
          {segment}
        </li>
      ))}
    </ul>
  );
}

export function HomeProductScene({
  vol,
  chaineFait = null,
}: {
  vol: HomeSceneVol;
  /** Fait réel du maillon Q3 d'une vraie chaîne (public, sans corrigé) :
   *  la substance de la carte maillon de l'état 2 (cycle 2). */
  chaineFait?: string | null;
}) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [missionStep, setMissionStep] = useState(0);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  // Pause au survol et au focus intérieur : un carrousel qui contient
  // des liens ne doit jamais faire tourner l'état sous le focus
  // (évaluation indépendante du lot : focus perdu à chaque rotation,
  // manquement type WCAG 2.2.2). La boucle reprend dès que
  // l'utilisateur ressort de la scène.
  const [engaged, setEngaged] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setInView(entry.isIntersecting)),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const goTo = useCallback((next: number) => {
    const current = indexRef.current;
    if (next === current) return;
    indexRef.current = next;
    setLeaving(current);
    setIndex(next);
  }, []);

  useEffect(() => {
    if (leaving === null) return;
    const t = window.setTimeout(() => setLeaving(null), 620);
    return () => window.clearTimeout(t);
  }, [leaving]);

  const playing = !reducedMotion && inView && pageVisible && !engaged;
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => goTo((indexRef.current + 1) % 3), SCENE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [playing, cycleKey, goTo]);

  // Mission : les étapes se cochent une à une quand l'état apparaît.
  useEffect(() => {
    if (index !== 2) return;
    if (reducedMotion) {
      setMissionStep(MISSION_ROWS.length);
      return;
    }
    setMissionStep(0);
    const timers = MISSION_ROWS.map((_, i) =>
      window.setTimeout(() => setMissionStep(i + 1), 450 * (i + 1)),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [index, reducedMotion]);

  // Lot « chrome partagé » (2026-12-30) : espacements mobiles de la
  // scène resserrés d'un cran (barre de titre, padding des états,
  // carte de l'état 1) — avec ceux du hero, la carte cookies rendue
  // juste sous le hero remonte de 34 px mesurés et ses boutons
  // deviennent entiers au-dessus de la navigation basse au
  // chargement. Amendement « cran de sécurité » (2026-12-30) :
  // un cran de plus sur la barre de titre et le padding des états
  // pour garder une marge positive en safe-area réelle (~92 px de
  // bande) — voir home-page-client.tsx. À partir de sm, les valeurs
  // d'origine sont inchangées.
  const stateClass = (i: number) =>
    `home-scene-state flex h-full flex-col justify-center p-2 sm:p-5 ${i === index ? 'is-active' : ''} ${i === leaving ? 'is-leaving' : ''}`;
  const missionScale = missionStep === 0 ? 0.05 : 0.38 + (missionStep - 1) * 0.31;

  return (
    <div
      ref={rootRef}
      data-home-scene
      role='region'
      aria-label='Aperçu animé du site'
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setEngaged(false);
        }
      }}
      className='overflow-hidden rounded-2xl border border-ij-border bg-ij-surface shadow-ij-elevated'
    >
      <div className='flex items-center gap-2 border-b border-ij-border py-0.5 pl-4 pr-2 sm:py-1.5'>
        {/* Un seul indicateur d'état, et il est fonctionnel : les
            pastilles-boutons vivent ici, dans la barre de titre. Les
            points décoratifs du haut et la rangée de pastilles du bas
            doublaient l'information (évaluation 2026-12-29, P3) — les
            deux rangées ont fusionné en une seule. */}
        <span className='min-w-0 flex-1 truncate text-[11px] font-semibold uppercase tracking-[0.13em] text-ij-text-muted'>
          {SCENE_LABELS[index]}
        </span>
        <div className='flex shrink-0 gap-1'>
          {DOT_LABELS.map((label, i) => (
            <button
              key={label}
              type='button'
              aria-label={label}
              aria-current={i === index || undefined}
              onClick={() => {
                goTo(i);
                setCycleKey((k) => k + 1);
              }}
              className={`flex min-h-9 min-w-11 items-center justify-center rounded-full px-2 ${focusRing}`}
            >
              <span
                className={`block h-1.5 w-7 rounded-full ${i === index ? 'bg-ij-accent' : 'bg-ij-border-strong'}`}
                aria-hidden
              />
            </button>
          ))}
        </div>
      </div>

      <div className='home-scene-body'>
        {/* ——— État 1 · La fiche et son par cœur ——— */}
        <div className={stateClass(0)} aria-hidden={index !== 0}>
          <p className={kickClass}>La fiche · Infractions</p>
          <h3 className='mt-1 font-ij-serif text-xl font-semibold tracking-tight sm:text-2xl'>
            {vol.title} — {vol.articleLabel}
          </h3>
          <div className='mt-1.5 rounded-xl border-2 border-ij-accent bg-ij-bg/60 p-2.5 sm:mt-2 sm:p-4'>
            <p className='text-[11px] font-semibold uppercase tracking-[0.15em] text-ij-accent'>
              À savoir par cœur
            </p>
            <div className='mt-2 flex gap-2.5'>
              <span className='mt-0.5 h-fit shrink-0 rounded bg-ij-accent px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white'>
                Matériel
              </span>
              <SegmentLine segments={vol.materiel} />
            </div>
            <div className='mt-1 flex gap-2.5 border-t border-dashed border-ij-border pt-2'>
              <span className='mt-0.5 h-fit shrink-0 rounded bg-ij-accent-mid px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white'>
                Moral
              </span>
              <SegmentLine segments={vol.moral} />
            </div>
          </div>
          <div className='mt-1.5 flex gap-1.5 sm:mt-2'>
            <Link
              href={vol.autoTestHref}
              tabIndex={index === 0 ? undefined : -1}
              className={`inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-ij-accent px-2 text-center text-[12.5px] font-semibold leading-tight text-white text-balance motion-safe:transition hover:bg-ij-accent/90 ${focusRing}`}
            >
              Tester : matériel ou moral ?
            </Link>
            <Link
              href={vol.parCoeurHref}
              tabIndex={index === 0 ? undefined : -1}
              className={`inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-ij-accent/40 bg-ij-accent-soft px-2 text-center text-[12.5px] font-bold leading-tight text-ij-accent text-balance motion-safe:transition hover:border-ij-accent/70 ${focusRing}`}
            >
              Réviser en Par cœur
            </Link>
          </div>
        </div>

        {/* ——— État 2 · La chaîne de qualification (schéma anti-fuite) ——— */}
        <div className={stateClass(1)} aria-hidden={index !== 1}>
          <p className={kickClass}>S’entraîner · La chaîne de qualification</p>
          <h3 className='mt-1 font-ij-serif text-xl font-semibold tracking-tight sm:text-2xl'>
            Un sujet, qualifié maillon par maillon
          </h3>
          <div className='mt-3 flex items-start' aria-hidden>
            {[
              { done: true, bubble: 'check', label: 'résolu' },
              { done: true, bubble: 'check', label: 'résolu' },
              { done: false, bubble: 'Q3', label: 'à qualifier' },
              { done: false, bubble: 'Q4', label: 'verrouillé' },
            ].map((node, i, arr) => (
              <div key={node.bubble + node.label} className='contents'>
                <div className='flex-1 text-center'>
                  <div
                    className={`mx-auto flex size-12 items-center justify-center rounded-full border-2 font-ij-serif font-bold ${
                      node.done
                        ? 'border-ij-accent bg-ij-accent text-white'
                        : 'border-ij-border-strong bg-ij-surface text-ij-text-muted'
                    }`}
                  >
                    {node.bubble === 'check' ? (
                      <Check className='size-5' strokeWidth={3} aria-hidden />
                    ) : (
                      node.bubble
                    )}
                  </div>
                  <small
                    className={`mt-1.5 block whitespace-nowrap text-xs leading-snug ${
                      node.done ? 'font-semibold text-ij-text' : 'text-ij-text-muted'
                    }`}
                  >
                    {node.label}
                  </small>
                </div>
                {i < arr.length - 1 ? (
                  <div
                    className={`mt-6 h-0.5 w-5 shrink-0 sm:w-7 ${
                      // Vert seulement entre deux maillons résolus : un
                      // trait vert vers Q3 suggérerait un maillon franchi
                      // qui ne l'est pas (audit visuel 2026-12-29).
                      node.done && arr[i + 1].done ? 'bg-ij-accent' : 'bg-ij-border-strong'
                    }`}
                  />
                ) : null}
              </div>
            ))}
          </div>
          {/* Le maillon en cours, tel que le produit le présente : le
              FAIT réel à qualifier (public — c'est la question, pas la
              réponse), puis ses quatre temps de qualification dans
              l'ordre de la méthode. Aucun corrigé (anti-fuite). Le fait
              donne sa substance à la carte : l'évaluation du cycle 1
              relevait des chips « étiquettes sans contenu ». */}
          <div className='mt-2 rounded-xl border border-ij-border bg-ij-bg/60 p-2'>
            <p className='flex items-baseline justify-between gap-3'>
              <span className='text-[12px] font-bold uppercase tracking-[0.1em] text-ij-text'>
                Maillon Q3 · à qualifier
              </span>
              <span className='text-[11px] font-medium text-ij-text-muted'>4 temps, dans l’ordre</span>
            </p>
            {chaineFait ? (
              <p className='mt-1 font-ij-serif text-[13.5px] font-medium leading-snug text-ij-text'>
                {chaineFait}
              </p>
            ) : null}
            <ol className='mt-2 flex flex-nowrap items-center gap-1' aria-label='Les quatre temps de qualification d’un maillon'>
              {['Matériel', 'Moral', 'Légal', 'PRQC'].map((step, i, arr) => (
                <li key={step} className='contents'>
                  <span className='whitespace-nowrap rounded-full border border-ij-border-strong bg-ij-surface px-2 py-1 text-[11.5px] font-semibold leading-none'>
                    {step}
                  </span>
                  {i < arr.length - 1 ? (
                    <ArrowRight className='size-3 shrink-0 text-ij-text-subtle' aria-hidden />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
          <p className='mt-2 text-[13px] leading-relaxed text-ij-text-muted'>
            Les maillons à venir restent masqués — <strong className='text-ij-text'>aucune réponse ne fuit</strong>,
            le corrigé arrive à la fin.
          </p>
          <div className='mt-1 flex flex-wrap items-center gap-x-5'>
            <Link
              href='/entrainement/chaine'
              tabIndex={index === 1 ? undefined : -1}
              className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}
            >
              Essayer une chaîne
              <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
            </Link>
            <Link
              href='/entrainement/chaine-libre'
              tabIndex={index === 1 ? undefined : -1}
              className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}
            >
              La chaîne libre
              <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
            </Link>
          </div>
        </div>

        {/* ——— État 3 · La mission du jour (aperçu générique) ——— */}
        <div className={stateClass(2)} aria-hidden={index !== 2}>
          <p className={kickClass}>Chaque jour · Ta mission · ≈ 12 min</p>
          <h3 className='mt-1 font-ij-serif text-xl font-semibold tracking-tight sm:text-2xl'>
            Trois étapes, et ta session est faite
          </h3>
          <ol className='mt-2 text-[15px]'>
            {MISSION_ROWS.map((row, i) => {
              const done = missionStep > i;
              return (
                <li
                  key={row.titre}
                  className={`flex items-center gap-3 py-2 ${i > 0 ? 'border-t border-ij-border' : ''}`}
                >
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 motion-safe:transition-colors motion-safe:duration-300 ${
                      done
                        ? 'border-ij-accent bg-ij-accent text-white'
                        : 'border-ij-border-strong text-transparent'
                    }`}
                    aria-hidden
                  >
                    <Check className='size-3.5' strokeWidth={3.5} />
                  </span>
                  <span className='min-w-0 leading-snug'>
                    <span className='font-semibold'>{row.titre}</span>
                    <span className='text-ij-text-muted'> — {row.detail}</span>
                  </span>
                  <span className='ml-auto whitespace-nowrap text-[11px] font-semibold tracking-[0.08em] text-ij-text-subtle'>
                    {row.time}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className='mt-3 h-2 overflow-hidden rounded-full bg-ij-accent-soft' aria-hidden>
            <div
              data-scene-progress
              className='h-full rounded-full bg-ij-accent motion-safe:transition-transform motion-safe:duration-700'
              style={{ transform: `scaleX(${missionScale})`, transformOrigin: 'left' }}
            />
          </div>
          <p className='mt-2 flex items-baseline justify-between gap-3 text-[12px] font-medium text-ij-text-muted'>
            <span>
              {missionStep >= MISSION_ROWS.length ? (
                <strong className='text-ij-accent'>Session terminée</strong>
              ) : (
                <>
                  Progression :{' '}
                  <strong className='text-ij-text'>
                    {missionStep} étape{missionStep > 1 ? 's' : ''} sur 3
                  </strong>
                </>
              )}
            </span>
            <span className='whitespace-nowrap'>≈ 12 min au total</span>
          </p>
          <p className='mt-1 text-[12px] leading-snug text-ij-text-subtle'>
            Ta vraie mission se cale sur tes révisions dues du jour.
          </p>
          <Link
            href='/entrainement'
            tabIndex={index === 2 ? undefined : -1}
            className={`group mt-0.5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ij-accent hover:underline hover:underline-offset-4 ${focusRing}`}
          >
            Découvrir l’entraînement
            <ArrowRight className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
          </Link>
        </div>
      </div>

    </div>
  );
}
