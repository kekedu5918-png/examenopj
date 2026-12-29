'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { FileText, Lightbulb } from 'lucide-react';

import type { CartoucheData } from '@/components/entrainement/articulation-types';
import { ArticulationRecap } from '@/components/entrainement/ArticulationRecap';
import { CartoucheEditable } from '@/components/entrainement/CartoucheEditable';
import { CartoucheValidee } from '@/components/entrainement/CartoucheValidee';
import type { ArticulationReferenceModel } from '@/data/articulation-reference-models';

const STORAGE_KEY = 'examenopj:articulation-brouillon';

type StoredV1 = {
  version: 1;
  cartouches: CartoucheData[];
  titreArticulation: string;
  termine: boolean;
};

type Stored = {
  version: 2;
  numeroProcedure: string;
  cartouches: CartoucheData[];
  titreArticulation: string;
  termine: boolean;
};

function isStoredV1(value: unknown): value is StoredV1 {
  return (
    !!value &&
    typeof value === 'object' &&
    (value as { version?: unknown }).version === 1 &&
    Array.isArray((value as { cartouches?: unknown }).cartouches)
  );
}

function isStoredV2(value: unknown): value is Stored {
  return (
    !!value &&
    typeof value === 'object' &&
    (value as { version?: unknown }).version === 2 &&
    Array.isArray((value as { cartouches?: unknown }).cartouches)
  );
}

function makeEmpty(id: number): CartoucheData {
  return { id, date: '', heure: '', qualite: '', titre: '', contenu: '', valide: false };
}

const initialCartouches: CartoucheData[] = [makeEmpty(1)];

export type ArticulationExerciceProps = {
  /** alpha / bravo : affiche le corrigé-type titre par titre après « Terminer ». */
  referenceEnqueteId?: string;
  /** Prérempli quand on arrive depuis une fiche enquête (?ref=). */
  suggestedTitre?: string;
  referenceModel?: ArticulationReferenceModel | null;
};

export function ArticulationExercice({ referenceEnqueteId, suggestedTitre, referenceModel }: ArticulationExerciceProps) {
  const [cartouches, setCartouches] = useState<CartoucheData[]>(initialCartouches);
  const [numeroProcedure, setNumeroProcedure] = useState('');
  const [titreArticulation, setTitreArticulation] = useState('');
  const [termine, setTermine] = useState(false);
  const [flashingId, setFlashingId] = useState<number | null>(null);
  const [draftPrompt, setDraftPrompt] = useState<Stored | null>(null);
  const [allowPersist, setAllowPersist] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isStoredV2(parsed) && parsed.cartouches.length) {
          setDraftPrompt(parsed);
          return;
        }
        if (isStoredV1(parsed) && parsed.cartouches.length) {
          const migrated: Stored = {
            version: 2,
            numeroProcedure: '',
            cartouches: parsed.cartouches,
            titreArticulation: parsed.titreArticulation ?? '',
            termine: parsed.termine ?? false,
          };
          setDraftPrompt(migrated);
          return;
        }
      }
    } catch {
      /* ignore */
    }
    setAllowPersist(true);
  }, []);

  useEffect(() => {
    if (!allowPersist || draftPrompt) return;
    if (!suggestedTitre?.trim()) return;
    setTitreArticulation((t) => (t.trim() === '' ? suggestedTitre : t));
  }, [allowPersist, draftPrompt, suggestedTitre]);

  useEffect(() => {
    if (!allowPersist) return;
    const payload: Stored = {
      version: 2,
      numeroProcedure,
      cartouches,
      titreArticulation,
      termine,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore quota */
    }
  }, [allowPersist, numeroProcedure, cartouches, titreArticulation, termine]);

  const handleValidate = useCallback((data: CartoucheData) => {
    setCartouches((prev) => {
      const idx = prev.findIndex((c) => c.id === data.id);
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = data;
      const wasLast = idx === next.length - 1;
      if (wasLast) {
        const nextId = Math.max(...next.map((c) => c.id), 0) + 1;
        next.push(makeEmpty(nextId));
      }
      return next;
    });
    setFlashingId(data.id);
    window.setTimeout(() => setFlashingId(null), 450);
    requestAnimationFrame(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleEdit = useCallback((id: number) => {
    setCartouches((prev) => {
      const idx = prev.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      return prev.slice(0, idx + 1).map((c) => (c.id === id ? { ...c, valide: false } : c));
    });
    requestAnimationFrame(() => {
      document.getElementById(`art-scroll-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }, []);

  const handleTerminer = useCallback(() => {
    setCartouches((prev) => {
      const last = prev[prev.length - 1];
      if (!last) return prev;
      if (last.valide) return prev;
      const full = Boolean(
        last.date?.trim() &&
          last.heure?.trim() &&
          last.qualite?.trim() &&
          last.titre?.trim() &&
          last.contenu?.trim(),
      );
      if (full) {
        return [...prev.slice(0, -1), { ...last, valide: true }];
      }
      if (prev.length > 1) {
        return prev.slice(0, -1);
      }
      return prev;
    });
    setTermine(true);
  }, []);

  const handleRecommencer = useCallback(() => {
    setCartouches(initialCartouches);
    setNumeroProcedure('');
    setTitreArticulation(suggestedTitre?.trim() ? suggestedTitre : '');
    setTermine(false);
    setFlashingId(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, [suggestedTitre]);

  const reprendreBrouillon = useCallback(() => {
    if (!draftPrompt) return;
    setCartouches(draftPrompt.cartouches);
    setNumeroProcedure(draftPrompt.numeroProcedure ?? '');
    setTitreArticulation(draftPrompt.titreArticulation ?? '');
    setTermine(draftPrompt.termine ?? false);
    setDraftPrompt(null);
    setAllowPersist(true);
  }, [draftPrompt]);

  const ignorerBrouillon = useCallback(() => {
    setDraftPrompt(null);
    setAllowPersist(true);
    setCartouches(initialCartouches);
    setNumeroProcedure('');
    setTermine(false);
    setTitreArticulation(suggestedTitre?.trim() ? suggestedTitre : '');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, [suggestedTitre]);

  const validesCount = cartouches.filter((c) => c.valide).length;
  const showTerminer = cartouches.length >= 2 || validesCount >= 1;
  const lastCartouche = cartouches[cartouches.length - 1];

  if (termine) {
    return (
      <div className='mx-auto max-w-4xl px-4 py-8'>
        <ArticulationRecap
          numeroProcedure={numeroProcedure}
          titreArticulation={titreArticulation}
          cartouches={cartouches}
          onRecommencer={handleRecommencer}
          referenceEnqueteId={referenceEnqueteId}
          referenceModel={referenceModel}
        />
      </div>
    );
  }

  return (
    <div className='mx-auto max-w-4xl px-4 py-8'>
      {draftPrompt ? (
        <div
          role='dialog'
          aria-modal
          aria-labelledby='draft-title'
          className='fixed inset-0 z-50 flex items-center justify-center bg-ij-text/70 p-4'
        >
          <div className='max-w-md rounded-2xl border border-ij-border bg-ij-surface p-6 shadow-ij-card'>
            <h2 id='draft-title' className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>
              Reprendre ton brouillon ?
            </h2>
            <p className='mt-2 text-sm text-ij-text-subtle'>
              Une articulation en cours a été enregistrée dans ce navigateur.
            </p>
            <div className='mt-6 flex flex-wrap gap-3'>
              <button
                type='button'
                onClick={reprendreBrouillon}
                className='rounded-lg bg-ij-accent px-4 py-2 text-sm font-semibold text-ij-bg hover:bg-ij-accent'
              >
                Oui, reprendre
              </button>
              <button
                type='button'
                onClick={ignorerBrouillon}
                className='rounded-lg border border-ij-border px-4 py-2 text-sm font-medium text-ij-text hover:bg-ij-surface-3'
              >
                Non, tout effacer
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <header className='mb-8 rounded-xl border border-ij-border bg-ij-surface p-6 text-ij-text'>
        <span className='inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ij-accent/25 bg-ij-accent-soft text-ij-accent'>
          <FileText className='size-5' aria-hidden />
        </span>
        <h1 className='[font-family:Georgia,serif] mt-2 text-2xl font-bold text-ij-text'>Exercice : Articulation de procédure</h1>
        <p className='mt-3 text-sm leading-relaxed text-ij-text-subtle'>
          Construis ton articulation cartouche par cartouche, comme le jour de l&apos;épreuve : pour chaque
          procès-verbal, donne le titre, le contenu, la date, l&apos;heure et la qualité du rédacteur. La côte se
          numérote toute seule.
          {referenceEnqueteId ? (
            <>
              {' '}
              <span className='text-ij-accent/90'>
                À la fin, tu pourras comparer tes titres à ceux du modèle attendu pour repérer tes oublis.
              </span>
            </>
          ) : null}
        </p>
        <div className='mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]'>
          <div>
            <label htmlFor='numero-procedure' className='text-xs font-semibold uppercase tracking-wide text-ij-warning'>
              Numéro de procédure
            </label>
            <input
              id='numero-procedure'
              value={numeroProcedure}
              onChange={(e) => setNumeroProcedure(e.target.value)}
              placeholder='Ex. : n° 2026/123'
              className='mt-1 w-full rounded-lg border border-ij-warning/30 bg-ij-surface px-3 py-2 text-sm text-ij-text outline-none placeholder:text-ij-text-muted focus:border-ij-warning/70'
            />
          </div>
          <div>
            <label htmlFor='titre-art' className='text-xs font-semibold uppercase tracking-wide text-ij-text-subtle'>
              Titre de ton articulation (optionnel)
            </label>
            <input
              id='titre-art'
              value={titreArticulation}
              onChange={(e) => setTitreArticulation(e.target.value)}
              placeholder='ARTICULATION DE PROCÉDURE — ENQUÊTE « … » n° …'
              className='mt-1 w-full rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text outline-none placeholder:text-ij-text-muted focus:border-ij-accent/50'
            />
          </div>
        </div>
        <p className='mt-4 flex items-start gap-2 text-sm text-ij-warning'>
          <Lightbulb className='mt-0.5 size-4 shrink-0 text-ij-warning' aria-hidden />
          <span>
            Conseil : commence par la saisine (plainte ou constatations), puis enchaîne tes actes dans l&apos;ordre
            chronologique, exactement comme ils se sont déroulés.
          </span>
        </p>
      </header>

      <div className='space-y-4'>
        {cartouches.map((c) => {
          if (c.valide) {
            return (
              <div key={c.id}>
                <CartoucheValidee data={c} onEdit={() => handleEdit(c.id)} flash={flashingId === c.id} />
              </div>
            );
          }
          const isLastEditable = c.id === lastCartouche?.id;
          return (
            <div
              key={c.id}
              id={`art-scroll-${c.id}`}
              ref={isLastEditable ? bottomRef : undefined}
              className='motion-safe:animate-[articFade_0.35s_ease-out]'
            >
              <CartoucheEditable
                numero={c.id}
                initialData={c}
                onValidate={handleValidate}
                onTerminer={handleTerminer}
                showTerminer={showTerminer}
              />
            </div>
          );
        })}
      </div>
      <style jsx global>{`
        @keyframes articFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
