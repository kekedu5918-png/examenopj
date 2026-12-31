'use client';

import { useMemo, useState } from 'react';

import type { CritereGrille } from '@/data/methodo/methodo-types';
import type { SujetOral } from '@/data/methodo/oral-entrainement';

const SERIF = '[font-family:Georgia,serif]';

/**
 * Découpe un attendu de préparation en « Critère | Attendu ».
 * Les données (`attendusPreparation`) sont rédigées sous la forme
 * « Critère : attendu » ; on coupe au premier « : » sans réécrire le
 * fond. Sans « : », l'attendu est rendu entier, sous un critère neutre.
 */
export function parseAttenduPreparation(attendu: string, index: number): { critere: string; attendu: string } {
  const sep = attendu.indexOf(':');
  if (sep > 0) {
    const critere = attendu.slice(0, sep).trim();
    const reste = attendu.slice(sep + 1).trim();
    if (critere && reste) return { critere, attendu: reste };
  }
  return { critere: `Point ${index + 1}`, attendu };
}

/**
 * Entraînement oral interactif : les 6 sujets sont tous accessibles
 * (sélecteur ou tirage au hasard) et affichés en entier. Les attendus
 * de préparation du sujet choisi ne se révèlent qu'après la phase de
 * préparation (bouton dédié), en tableau Critère | Attendu. La grille
 * d'écoute devient une auto-notation interactive (total /20 calculé).
 */
export function OralEntrainementClient({
  sujets,
  grille,
  fullAccess = false,
}: {
  sujets: SujetOral[];
  grille: CritereGrille[];
  fullAccess?: boolean;
}) {
  const [sujetId, setSujetId] = useState(sujets[0]?.id ?? '');
  const [attendusReveles, setAttendusReveles] = useState(false);
  const [notes, setNotes] = useState<Record<string, number>>({});
  const [controleCoche, setControleCoche] = useState<Record<string, boolean>>({});

  const sujet = useMemo(() => sujets.find((s) => s.id === sujetId) ?? sujets[0], [sujets, sujetId]);

  const total = useMemo(
    () => grille.reduce((sum, g) => sum + (notes[g.critere] ?? 0), 0),
    [grille, notes],
  );

  if (!sujet) return null;

  const choisir = (id: string) => {
    setSujetId(id);
    setAttendusReveles(false);
    setControleCoche({});
  };

  const tirerAuHasard = () => {
    const autres = sujets.filter((s) => s.id !== sujet.id);
    const pool = autres.length > 0 ? autres : sujets;
    const pick = pool[Math.floor(Math.random() * pool.length)]!;
    choisir(pick.id);
  };

  return (
    <div className='space-y-4'>
      <div className='rounded-2xl border border-ij-border bg-ij-surface p-4 sm:p-5'>
        <div className='flex flex-wrap items-center justify-between gap-2'>
          <h3 className={`${SERIF} text-lg font-bold text-ij-text`}>Choisir ou tirer un sujet</h3>
          <button
            type='button'
            onClick={tirerAuHasard}
            className='min-h-11 rounded-xl bg-ij-accent px-4 py-2 text-sm font-semibold text-ij-bg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Tirer un sujet au hasard
          </button>
        </div>
        <div className='mt-3 flex flex-wrap gap-2' role='group' aria-label='Sujets de l’oral'>
          {sujets.map((s, i) => (
            <button
              key={s.id}
              type='button'
              onClick={() => choisir(s.id)}
              aria-pressed={s.id === sujet.id}
              className={
                s.id === sujet.id
                  ? 'min-h-11 rounded-xl bg-ij-accent px-3 py-2 text-left text-sm font-semibold text-ij-bg'
                  : 'min-h-11 rounded-xl border border-ij-border px-3 py-2 text-left text-sm font-semibold text-ij-text hover:bg-ij-surface-3'
              }
            >
              {i + 1}. {s.titre}
            </button>
          ))}
        </div>

        <h4 className={`${SERIF} mt-5 text-lg font-bold text-ij-text`}>Sujet : {sujet.titre}</h4>
        {sujet.enonce.map((p, i) => (
          <p key={i} className='mt-1.5 text-sm leading-relaxed text-ij-text'>
            {p}
          </p>
        ))}

        <div className='mt-4 border-t border-ij-border pt-4'>
          {!attendusReveles ? (
            <button
              type='button'
              onClick={() => setAttendusReveles(true)}
              className='min-h-11 rounded-xl border border-ij-accent/40 px-4 py-2 text-sm font-semibold text-ij-accent hover:bg-ij-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              Préparation terminée — afficher les attendus de ce sujet
            </button>
          ) : fullAccess ? (
            <>
              <h5 className={`${SERIF} text-base font-bold text-ij-text`}>
                Attendus de préparation — {sujet.titre}
              </h5>
              <div className='mt-2 overflow-x-auto'>
                <table className='w-full border-collapse text-left text-sm'>
                  <thead>
                    <tr>
                      <th scope='col' className='border border-ij-border bg-ij-bg px-3 py-2 font-semibold text-ij-text'>
                        Critère
                      </th>
                      <th scope='col' className='border border-ij-border bg-ij-bg px-3 py-2 font-semibold text-ij-text'>
                        Attendu pour ce sujet
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sujet.attendusPreparation.map((a, i) => {
                      const parsed = parseAttenduPreparation(a, i);
                      return (
                        <tr key={i}>
                          <th scope='row' className='border border-ij-border px-3 py-2 align-top font-semibold text-ij-text'>
                            {parsed.critere}
                          </th>
                          <td className='border border-ij-border px-3 py-2 align-top leading-relaxed text-ij-text'>
                            {parsed.attendu}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className='rounded-xl bg-ij-bg p-3 text-sm text-ij-text-subtle'>
              Les attendus de préparation de chaque sujet sont dans le Premium — l’énoncé complet, lui, reste en
              lecture libre.
            </p>
          )}
        </div>
      </div>

      <div className='rounded-2xl border border-ij-border bg-ij-surface p-4 sm:p-5'>
        <h3 className={`${SERIF} text-lg font-bold text-ij-text`}>Grille de contrôle de la méthode — sujet : {sujet.titre}</h3>
        <p className='mt-1 text-sm text-ij-text-subtle'>
          En plus de la grille d’écoute /20 : coche un par un les 8 points du chapeau introductif et les items critiques
          du canevas, tels qu’ils figurent dans ton exposé — pas tels que tu aurais voulu les dire.
        </p>
        <ul className='mt-3 space-y-2'>
          {sujet.grilleControleMethode.map((item) => (
            <li key={item}>
              <label className='flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-ij-border bg-ij-surface px-3 py-2.5 text-sm text-ij-text'>
                <input
                  type='checkbox'
                  checked={Boolean(controleCoche[item])}
                  onChange={(e) => setControleCoche((prev) => ({ ...prev, [item]: e.target.checked }))}
                  className='mt-0.5 size-5 shrink-0 accent-ij-accent'
                />
                <span className={controleCoche[item] ? 'text-ij-text-subtle line-through' : undefined}>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className='rounded-2xl border border-ij-border bg-ij-surface p-4 sm:p-5'>
        <h3 className={`${SERIF} text-lg font-bold text-ij-text`}>
          Grille d’écoute /20 (grille alignée sur la fiche de formation ; barème chiffré reconstruit)
        </h3>
        <p className='mt-1 text-sm text-ij-text-subtle'>
          Après ta réécoute, note chaque critère dans son barème : le total se calcule tout seul.
        </p>
        <ul className='mt-3 space-y-2'>
          {grille.map((g) => (
            <li key={g.critere} className='flex flex-wrap items-center gap-2 text-sm text-ij-text'>
              <span className='min-w-0 flex-1'>
                <strong>
                  {g.critere} (/{g.points})
                </strong>
                {fullAccess ? <span className='text-ij-text-subtle'> — {g.attendu}</span> : null}
              </span>
              <label className='flex items-center gap-1.5'>
                <span className='sr-only'>Note pour {g.critere}</span>
                <input
                  type='number'
                  min={0}
                  max={g.points}
                  step={0.5}
                  value={notes[g.critere] ?? ''}
                  onChange={(e) => {
                    const raw = e.target.value === '' ? undefined : Number(e.target.value);
                    setNotes((prev) => {
                      const next = { ...prev };
                      if (raw === undefined || Number.isNaN(raw)) delete next[g.critere];
                      else next[g.critere] = Math.min(g.points, Math.max(0, raw));
                      return next;
                    });
                  }}
                  aria-label={`Note pour ${g.critere}`}
                  className='w-20 rounded-lg border border-ij-border px-2 py-1.5 text-sm text-ij-text'
                />
                <span className='text-ij-text-subtle'>/ {g.points}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className='mt-3 text-sm font-semibold text-ij-text' aria-live='polite'>
          Total auto-notation : {String(total).replace('.', ',')} / 20
        </p>
      </div>
    </div>
  );
}
