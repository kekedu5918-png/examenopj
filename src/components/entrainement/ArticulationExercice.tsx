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
          className='fixed inset-0 z-50 flex items-center justify-center bg-[#111113]/70 p-4'
        >
          <div className='max-w-md rounded-2xl border border-[#e6e6e1] bg-[#ffffff] p-6 shadow-ij-card'>
            <h2 id='draft-title' className='[font-family:Georgia,serif] text-lg font-bold text-[#111113]'>
              Reprendre votre brouillon ?
            </h2>
            <p className='mt-2 text-sm text-[#5f5f64]'>
              Une articulation en cours a été enregistrée dans ce navigateur.
            </p>
            <div className='mt-6 flex flex-wrap gap-3'>
              <button
                type='button'
                onClick={reprendreBrouillon}
                className='rounded-lg bg-[#1a7f4b] px-4 py-2 text-sm font-semibold text-[#f7f7f5] hover:bg-[#1a7f4b]'
              >
                Oui, reprendre
              </button>
              <button
                type='button'
                onClick={ignorerBrouillon}
                className='rounded-lg border border-[#e6e6e1] px-4 py-2 text-sm font-medium text-[#111113] hover:bg-[#f1f1ee]'
              >
                Non, tout effacer
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <header className='mb-8 rounded-xl border border-[#e6e6e1] bg-[#ffffff] p-6 text-[#111113]'>
        <span className='inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1b4d3e]/25 bg-[#e8efe9] text-[#1b4d3e]'>
          <FileText className='size-5' aria-hidden />
        </span>
        <h1 className='[font-family:Georgia,serif] mt-2 text-2xl font-bold text-[#111113]'>Exercice : Articulation de procédure</h1>
        <p className='mt-3 text-sm leading-relaxed text-[#5f5f64]'>
          Construisez votre articulation cartouche par cartouche. Remplissez le titre, le contenu, la date, l&apos;heure
          et la qualité de chaque côte PV. Le numéro s&apos;incrémente automatiquement.
          {referenceEnqueteId ? (
            <>
              {' '}
              <span className='text-[#1b4d3e]/90'>
                Modèle attendu des titres (Alpha / Bravo) après « Terminer » si <code className='rounded bg-[#ffffff] px-1'>?ref=</code>{' '}
                correspond.
              </span>
            </>
          ) : null}
        </p>
        <div className='mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]'>
          <div>
            <label htmlFor='numero-procedure' className='text-xs font-semibold uppercase tracking-wide text-[#9a6b12]'>
              Numéro de procédure
            </label>
            <input
              id='numero-procedure'
              value={numeroProcedure}
              onChange={(e) => setNumeroProcedure(e.target.value)}
              placeholder='n°(à compléter par le candidat)'
              className='mt-1 w-full rounded-lg border border-[#9a6b12]/30 bg-[#ffffff] px-3 py-2 text-sm text-[#111113] outline-none placeholder:text-[#6b6b70] focus:border-[#9a6b12]/70'
            />
          </div>
          <div>
            <label htmlFor='titre-art' className='text-xs font-semibold uppercase tracking-wide text-[#5f5f64]'>
              Titre de votre articulation (optionnel)
            </label>
            <input
              id='titre-art'
              value={titreArticulation}
              onChange={(e) => setTitreArticulation(e.target.value)}
              placeholder='ARTICULATION DE PROCÉDURE — ENQUÊTE « … » n° …'
              className='mt-1 w-full rounded-lg border border-[#e6e6e1] bg-[#ffffff] px-3 py-2 text-sm text-[#111113] outline-none placeholder:text-[#6b6b70] focus:border-[#1b4d3e]/50'
            />
          </div>
        </div>
        <p className='mt-4 flex items-start gap-2 text-sm text-[#9a6b12]'>
          <Lightbulb className='mt-0.5 size-4 shrink-0 text-[#9a6b12]' aria-hidden />
          <span>
            Conseil : commencez par la saisine (plainte ou constatation), puis suivez l&apos;ordre chronologique de vos
            actes d&apos;enquête.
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
