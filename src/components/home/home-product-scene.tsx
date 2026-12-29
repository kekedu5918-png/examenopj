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
const SCENE_LABELS = ['La fiche · Le vol', 'S’entraîner · La chaîne', 'Chaque jour · Ta mission'];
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
    <p className='text-[12.5px] leading-snug'>
      {segments.map((segment, i) => (
        <span key={segment}>
          <strong className='font-bold'>{segment}</strong>
          {i < segments.length - 1 ? ' · ' : ''}
        </span>
      ))}
    </p>
  );
}

export function HomeProductScene({ vol }: { vol: HomeSceneVol }) {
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

  const stateClass = (i: number) =>
    `home-scene-state p-4 sm:p-5 ${i === index ? 'is-active' : ''} ${i === leaving ? 'is-leaving' : ''}`;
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
      <div className='flex items-center gap-2 border-b border-ij-border px-4 py-2.5' aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`size-2.5 rounded-full ${i === index ? 'bg-ij-accent' : 'bg-ij-border-strong'}`}
          />
        ))}
        <span className='ml-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-ij-text-muted'>
          {SCENE_LABELS[index]}
        </span>
      </div>

      <div className='home-scene-body'>
        {/* ——— État 1 · La fiche et son par cœur ——— */}
        <div className={stateClass(0)} aria-hidden={index !== 0}>
          <p className={kickClass}>La fiche · Infractions</p>
          <h3 className='mt-1 font-ij-serif text-xl font-semibold tracking-tight sm:text-2xl'>
            {vol.title} — {vol.articleLabel}
          </h3>
          <div className='mt-2.5 rounded-xl border-2 border-ij-accent bg-ij-bg/60 p-3 sm:p-4'>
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
          <div className='mt-2.5 flex gap-1.5'>
            <Link
              href={vol.autoTestHref}
              tabIndex={index === 0 ? undefined : -1}
              className={`inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-ij-accent px-2 text-center text-[12.5px] font-semibold leading-tight text-white ${focusRing}`}
            >
              Tester : matériel ou moral ?
            </Link>
            <Link
              href={vol.parCoeurHref}
              tabIndex={index === 0 ? undefined : -1}
              className={`inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-ij-accent px-2 text-center text-[12.5px] font-semibold leading-tight text-ij-accent ${focusRing}`}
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
              { done: true, bubble: 'check', label: 'Q1 · résolu' },
              { done: true, bubble: 'check', label: 'Q2 · résolu' },
              { done: false, bubble: 'Q3', label: 'à toi de qualifier' },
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
                    className={`mt-1.5 block text-xs leading-snug ${
                      node.done ? 'font-semibold text-ij-text' : 'text-ij-text-muted'
                    }`}
                  >
                    {node.label}
                  </small>
                </div>
                {i < arr.length - 1 ? (
                  <div
                    className={`mt-6 h-0.5 w-5 shrink-0 sm:w-7 ${node.done ? 'bg-ij-accent' : 'bg-ij-border-strong'}`}
                  />
                ) : null}
              </div>
            ))}
          </div>
          <p className='mt-3 text-[13px] leading-relaxed text-ij-text-muted'>
            Les maillons à venir restent masqués — <strong className='text-ij-text'>aucune réponse ne fuit</strong>.
            Le corrigé complet arrive quand la chaîne est terminée.
          </p>
          <Link
            href='/entrainement/chaine'
            tabIndex={index === 1 ? undefined : -1}
            className={`mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ij-accent ${focusRing}`}
          >
            Essayer une chaîne
            <ArrowRight className='size-4' aria-hidden />
          </Link>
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
        </div>
      </div>

      <div className='flex justify-center gap-2 pb-3.5 pt-1'>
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
            className={`h-5 min-w-11 rounded-full px-2 ${focusRing}`}
          >
            <span
              className={`mx-auto block h-1.5 w-7 rounded-full ${i === index ? 'bg-ij-accent' : 'bg-ij-border-strong'}`}
              aria-hidden
            />
          </button>
        ))}
      </div>
    </div>
  );
}
