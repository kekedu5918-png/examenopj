'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, Eye, EyeOff, HelpCircle, ListOrdered, Maximize2, Minimize2, PanelRightClose, PanelRightOpen } from 'lucide-react';

import { CorrigeAnnotePanel } from '@/components/atelier/CorrigeAnnotePanel';
import { ModelePVOfficielLayout } from '@/components/modeles-pv/ModelePVOfficielLayout';
import { ElementsObligatoiresChecklist } from '@/components/redaction-pv/ElementsObligatoiresChecklist';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useToast } from '@/components/ui/use-toast';
import type { SujetRedactionPV, SujetRedactionPVServi } from '@/data/sujets-redaction-pv';
import { useSessionFocus } from '@/hooks/use-session-focus';
import { SEMANTIC_COLORS } from '@/lib/design-tokens';
import { PV_CATEGORIE_META, PV_CATEGORIES_ORDER } from '@/lib/pv-categories';
import type { ModelePVServi, PVCategorie } from '@/types/pv';
import { cn } from '@/utils/cn';

type CorrectionPVResult = {
  note: number;
  elements: { intitule: string; statut: 'present' | 'absent' | 'incomplet'; commentaire: string }[];
  pointsForts: string[];
  pointsAmeliorer: string[];
  commentaireGeneral: string;
};

type CorrectionPVHistoryEntry = {
  sujetId: string;
  date: string;
  note: number;
  redaction: string;
  resultat: CorrectionPVResult;
};

const LS_CORRECTIONS = 'corrections-pv';

const DIFF_LABEL: Record<SujetRedactionPV['difficulte'], string> = {
  debutant: 'Débutant',
  intermediaire: 'Intermédiaire',
  avance: 'Avancé',
};

const DIFF_BADGE: Record<SujetRedactionPV['difficulte'], string> = {
  debutant: 'border-ij-accent/40 bg-ij-surface text-ij-accent',
  intermediaire: 'border-ij-warning/40 bg-ij-surface text-ij-warning',
  avance: 'border-ij-danger/40 bg-ij-surface text-ij-danger',
};

function formatElapsed(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

function loadHistory(): CorrectionPVHistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LS_CORRECTIONS);
    if (!raw) return [];
    const arr = JSON.parse(raw) as CorrectionPVHistoryEntry[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveHistory(entries: CorrectionPVHistoryEntry[]) {
  try {
    localStorage.setItem(LS_CORRECTIONS, JSON.stringify(entries));
  } catch {
    /* ignore */
  }
}

function pushHistory(entry: CorrectionPVHistoryEntry) {
  const next = [...loadHistory(), entry];
  while (next.length > 20) next.shift();
  saveHistory(next);
}

function draftKey(sujetId: string) {
  return `examenopj:redaction-pv:draft:${sujetId}`;
}

function NoteCircle({ note }: { note: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = Math.min(20, Math.max(0, note)) / 20;
  const dash = c * pct;
  const color = note >= 15 ? SEMANTIC_COLORS.success : note >= 10 ? SEMANTIC_COLORS.warning : SEMANTIC_COLORS.danger;
  return (
    <div className='relative mx-auto h-36 w-36'>
      <svg className='-rotate-90 transform' viewBox='0 0 120 120' aria-hidden>
        <circle cx='60' cy='60' r={r} fill='none' stroke='rgba(255,255,255,0.08)' strokeWidth='10' />
        <circle
          cx='60'
          cy='60'
          r={r}
          fill='none'
          stroke={color}
          strokeWidth='10'
          strokeLinecap='round'
          strokeDasharray={`${dash} ${c}`}
          className='transition-[stroke-dasharray] duration-1000 ease-out'
        />
      </svg>
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <span className='font-display text-4xl font-bold tabular-nums text-ij-text'>{note}</span>
        <span className='text-xs text-ij-text-subtle'>/ 20</span>
      </div>
    </div>
  );
}

function StatutIcon({ statut }: { statut: CorrectionPVResult['elements'][0]['statut'] }) {
  if (statut === 'present') return <span aria-hidden>✅</span>;
  if (statut === 'absent') return <span aria-hidden>❌</span>;
  return <span aria-hidden>⚠️</span>;
}

type Props = { initialSujetId?: string; initialModeleSlug?: string };

type AtelierPVData = { sujets: SujetRedactionPVServi[]; modeles: ModelePVServi[] };

/**
 * Sujets et modèles sont Premium : ils ne sont plus importés dans le bundle
 * client, mais récupérés après vérification serveur
 * (`GET /api/premium/atelier-pv`, 403 sans droit).
 */
export function RedactionPVAtelierClient({ initialSujetId, initialModeleSlug }: Props) {
  const [data, setData] = useState<AtelierPVData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const r = await fetch('/api/premium/atelier-pv', { cache: 'no-store' });
        if (!r.ok) {
          if (!cancelled) {
            setLoadError(
              r.status === 403
                ? 'Cet atelier est réservé aux abonnés Premium.'
                : 'Chargement de l’atelier impossible. Réessayez.',
            );
          }
          return;
        }
        const j = (await r.json()) as AtelierPVData;
        if (!cancelled) setData(j);
      } catch {
        if (!cancelled) setLoadError('Chargement de l’atelier impossible. Réessayez.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loadError) {
    return (
      <div className='rounded-2xl border border-ij-border bg-ij-surface p-8 text-center'>
        <p className='text-sm font-medium text-ij-text'>{loadError}</p>
        <Link
          href='/pricing'
          className='mt-6 inline-flex rounded-lg bg-ij-accent px-5 py-2.5 text-sm font-semibold text-ij-bg hover:brightness-110'
        >
          Passer Premium
        </Link>
      </div>
    );
  }

  if (!data || data.sujets.length === 0) {
    return (
      <div
        className='min-h-[60vh] animate-pulse rounded-2xl border border-ij-border bg-ij-surface-3'
        aria-label='Chargement de l’atelier rédaction PV'
      />
    );
  }

  return (
    <RedactionPVAtelierInner
      sujets={data.sujets}
      modeles={data.modeles}
      initialSujetId={initialSujetId}
      initialModeleSlug={initialModeleSlug}
    />
  );
}

const MSG_CORRECTION_INDISPONIBLE = 'La correction est temporairement indisponible. Réessayez.';

function RedactionPVAtelierInner({
  sujets,
  modeles,
  initialSujetId,
  initialModeleSlug,
}: Props & AtelierPVData) {
  const { toast } = useToast();
  const categories = useMemo(() => {
    const set = new Set(sujets.map((s) => s.categorie));
    return PV_CATEGORIES_ORDER.filter((c) => set.has(c));
  }, [sujets]);

  // Résolution ?sujet= / ?modele= après chargement (anciennement côté page,
  // qui importait les sujets Premium dans le rendu serveur).
  const validInitial =
    initialSujetId && sujets.some((s) => s.id === initialSujetId)
      ? initialSujetId
      : (initialModeleSlug
          ? sujets.find((s) => s.modeleReference === initialModeleSlug)?.id
          : undefined) ?? sujets[0]!.id;

  const [sidebarTab, setSidebarTab] = useState<'sujets' | 'historique'>('sujets');
  const [filterDiff, setFilterDiff] = useState<'all' | SujetRedactionPV['difficulte']>('all');
  const [filterCat, setFilterCat] = useState<PVCategorie | 'all'>('all');
  const [sujetId, setSujetId] = useState(validInitial);

  const sujet = useMemo(
    () => sujets.find((s) => s.id === sujetId) ?? sujets[0]!,
    [sujetId, sujets],
  );

  const filteredSujets = useMemo(() => {
    return sujets.filter((s) => {
      if (filterDiff !== 'all' && s.difficulte !== filterDiff) return false;
      if (filterCat !== 'all' && s.categorie !== filterCat) return false;
      return true;
    });
  }, [filterDiff, filterCat, sujets]);

  const [texte, setTexte] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [chronoOn, setChronoOn] = useState(false);
  const [chronoSec, setChronoSec] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CorrectionPVResult | null>(null);
  const [viewMode, setViewMode] = useState<'edit' | 'result'>('edit');
  const [history, setHistory] = useState<CorrectionPVHistoryEntry[]>([]);
  /** Modèle masqué à côté de la rédaction : le candidat démasque seulement si besoin. */
  const [modeleDemasque, setModeleDemasque] = useState(false);
  /** Aide-mémoire repliée par défaut (lot B) : l'éditeur occupe toute la largeur. */
  const [aideMemoireOpen, setAideMemoireOpen] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const espaceEtendu = searchParams.get('espace') === '1';
  // Focus rédaction : chrome du site (nav, cookies, pastille) masqué.
  useSessionFocus(espaceEtendu);
  const [sujetsSheetOpen, setSujetsSheetOpen] = useState(false);
  const [aidePvOpen, setAidePvOpen] = useState(false);
  const [aidePvSlug, setAidePvSlug] = useState<string | null>(null);

  const setEspaceEtendu = useCallback(
    (v: boolean) => {
      const p = new URLSearchParams(searchParams.toString());
      if (v) p.set('espace', '1');
      else p.delete('espace');
      const q = p.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    if (!espaceEtendu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [espaceEtendu]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  useEffect(() => {
    if (!chronoOn) return;
    const t = window.setInterval(() => setChronoSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [chronoOn]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(draftKey(sujet.id));
      setTexte(raw ?? '');
    } catch {
      setTexte('');
    }
    setChronoOn(false);
    setChronoSec(0);
    setResult(null);
    setViewMode('edit');
    setModeleDemasque(false);
    setAideMemoireOpen(false);
    setHydrated(true);
  }, [sujet.id]);

  useEffect(() => {
    if (!hydrated) return;
    const id = window.setTimeout(() => {
      try {
        localStorage.setItem(draftKey(sujet.id), texte);
      } catch {
        /* ignore */
      }
    }, 300);
    return () => window.clearTimeout(id);
  }, [hydrated, sujet.id, texte]);

  const mots = countWords(texte);
  const modeleRef = sujet.modeleReference
    ? modeles.find((m) => m.id === sujet.modeleReference)
    : undefined;

  const saveDraftNow = useCallback(() => {
    try {
      localStorage.setItem(draftKey(sujet.id), texte);
      toast({ title: 'Brouillon enregistré', description: 'Sauvegarde locale (navigateur).' });
    } catch {
      toast({ title: 'Sauvegarde impossible', variant: 'destructive' });
    }
  }, [sujet.id, texte, toast]);

  const submitCorrection = useCallback(async () => {
    if (mots < 50) return;
    setLoading(true);
    setResult(null);
    setViewMode('result');
    try {
      const r = await fetch('/api/correction-pv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sujetId: sujet.id, redaction: texte }),
      });
      const j = (await r.json()) as { result?: CorrectionPVResult; error?: string };
      if (!r.ok) {
        toast({ title: 'Correction', description: j.error ?? MSG_CORRECTION_INDISPONIBLE, variant: 'destructive' });
        setViewMode('edit');
        return;
      }
      if (!j.result) {
        toast({ title: 'Correction', description: MSG_CORRECTION_INDISPONIBLE, variant: 'destructive' });
        setViewMode('edit');
        return;
      }
      setResult(j.result);
      const entry: CorrectionPVHistoryEntry = {
        sujetId: sujet.id,
        date: new Date().toISOString(),
        note: j.result.note,
        redaction: texte,
        resultat: j.result,
      };
      pushHistory(entry);
      setHistory(loadHistory());
    } catch {
      toast({ title: 'Réseau', description: MSG_CORRECTION_INDISPONIBLE, variant: 'destructive' });
      setViewMode('edit');
    } finally {
      setLoading(false);
    }
  }, [mots, sujet.id, texte, toast]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 's') {
        e.preventDefault();
        saveDraftNow();
      }
      if (e.key === 'Enter' && mots >= 50 && !loading) {
        e.preventDefault();
        void submitCorrection();
      }
    }
  };

  const restoreFromHistory = (h: CorrectionPVHistoryEntry) => {
    setSujetId(h.sujetId);
    setTexte(h.redaction);
    setResult(h.resultat);
    setViewMode('result');
    setSidebarTab('sujets');
    toast({ title: 'Correction chargée', description: 'Reprise depuis l’historique.' });
  };

  const downloadCorrection = () => {
    if (!result) return;
    const lines = [
      `Note : ${result.note} / 20`,
      '',
      'Éléments vérifiés :',
      ...result.elements.map((el) => `- [${el.statut}] ${el.intitule} — ${el.commentaire}`),
      '',
      'Points forts :',
      ...result.pointsForts.map((p) => `- ${p}`),
      '',
      'Points à améliorer :',
      ...result.pointsAmeliorer.map((p) => `- ${p}`),
      '',
      'Commentaire général :',
      result.commentaireGeneral,
      '',
      '--- Copie du candidat ---',
      texte,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `correction-pv-${sujet.id}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderSidebarBody = () => (
    <>
      <div className='flex gap-1 rounded-lg bg-ij-surface p-1'>
          <button
            type='button'
            onClick={() => setSidebarTab('sujets')}
            className={cn(
              'flex-1 rounded-md px-2 py-1.5 text-xs font-semibold',
              sidebarTab === 'sujets' ? 'bg-ij-accent-soft text-ij-text' : 'text-ij-text-subtle hover:text-ij-text',
            )}
          >
            Sujets
          </button>
          <button
            type='button'
            onClick={() => setSidebarTab('historique')}
            className={cn(
              'flex-1 rounded-md px-2 py-1.5 text-xs font-semibold',
              sidebarTab === 'historique'
                ? 'bg-ij-accent-soft text-ij-text'
                : 'text-ij-text-subtle hover:text-ij-text',
            )}
          >
            Mes corrections
          </button>
        </div>

        {sidebarTab === 'sujets' ? (
          <>
            <div className='grid gap-2'>
              <label className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>
                Difficulté
              </label>
              <select
                value={filterDiff}
                onChange={(e) => setFilterDiff(e.target.value as typeof filterDiff)}
                className='rounded-lg border border-ij-border bg-ij-surface px-2 py-1.5 text-xs text-ij-text'
              >
                <option value='all'>Toutes</option>
                <option value='debutant'>{DIFF_LABEL.debutant}</option>
                <option value='intermediaire'>{DIFF_LABEL.intermediaire}</option>
                <option value='avance'>{DIFF_LABEL.avance}</option>
              </select>
            </div>
            <div className='grid gap-2'>
              <label className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>
                Type de PV
              </label>
              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value as PVCategorie | 'all')}
                className='rounded-lg border border-ij-border bg-ij-surface px-2 py-1.5 text-xs text-ij-text'
              >
                <option value='all'>Tous</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {PV_CATEGORIE_META[c].label}
                  </option>
                ))}
              </select>
            </div>
            <div className='max-h-[min(52vh,520px)] space-y-2 overflow-y-auto pr-1'>
              {filteredSujets.map((s) => (
                <button
                  key={s.id}
                  type='button'
                  onClick={() => {
                    setSujetId(s.id);
                    setSujetsSheetOpen(false);
                  }}
                  className={cn(
                    'w-full rounded-xl border p-3 text-left transition-colors',
                    s.id === sujet.id
                      ? 'border-ij-accent bg-ij-accent-soft ring-1 ring-ij-accent/25'
                      : 'border-ij-border bg-ij-surface hover:border-ij-border-medium',
                  )}
                >
                  <p className='text-[11px] font-semibold leading-snug text-ij-text'>{s.titre}</p>
                  <p className='mt-1 text-[10px] text-ij-text-subtle'>
                    {PV_CATEGORIE_META[s.categorie].shortLabel} · {DIFF_LABEL[s.difficulte]} · {s.dureeConseillee}{' '}
                    min
                  </p>
                </button>
              ))}
              {filteredSujets.length === 0 ? (
                <p className='text-xs text-ij-text-subtle'>Aucun sujet pour ces filtres.</p>
              ) : null}
            </div>
          </>
        ) : (
          <div className='max-h-[min(60vh,600px)] space-y-2 overflow-y-auto pr-1'>
            {history.length === 0 ? (
              <p className='text-xs text-ij-text-subtle'>Aucune correction enregistrée pour l’instant.</p>
            ) : (
              [...history].reverse().map((h, i) => {
                const titre = sujets.find((s) => s.id === h.sujetId)?.titre ?? h.sujetId;
                const d = new Date(h.date);
                return (
                  <button
                    key={`${h.date}-${i}`}
                    type='button'
                    onClick={() => restoreFromHistory(h)}
                    className='w-full rounded-xl border border-ij-border bg-ij-surface p-3 text-left hover:border-ij-border-medium'
                  >
                    <p className='text-xs font-medium text-ij-text'>{titre}</p>
                    <p className='mt-1 text-[10px] text-ij-text-subtle'>
                      {d.toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} — {h.note}/20
                    </p>
                  </button>
                );
              })
            )}
          </div>
        )}
    </>
  );

  return (
    <>
      <div
        className={cn(
          'grid gap-6',
          espaceEtendu
            ? 'fixed inset-0 z-[220] grid max-h-[100dvh] grid-rows-[auto_minmax(0,1fr)] bg-ij-surface'
            : 'lg:grid-cols-[minmax(0,280px)_1fr] xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)]',
        )}
      >
        {espaceEtendu ? (
          <div className='flex h-12 shrink-0 items-center gap-2 border-b border-ij-border bg-ij-surface px-3 md:h-14 md:px-4'>
            <Button
              type='button'
              variant='outline'
              size='sm'
              className='shrink-0 gap-1.5 border-ij-border'
              onClick={() => setEspaceEtendu(false)}
            >
              <Minimize2 className='h-3.5 w-3.5' aria-hidden />
              <span className='hidden sm:inline'>Quitter l’espace</span>
            </Button>
            <Button
              type='button'
              variant='secondary'
              size='sm'
              className='shrink-0 gap-1.5'
              onClick={() => setSujetsSheetOpen(true)}
            >
              <ListOrdered className='h-3.5 w-3.5' aria-hidden />
              Sujets
            </Button>
            <Button
              type='button'
              variant='secondary'
              size='sm'
              className='shrink-0 gap-1.5'
              onClick={() => {
                setAidePvSlug(null);
                setAidePvOpen(true);
              }}
            >
              <HelpCircle className='h-3.5 w-3.5' aria-hidden />
              Aide
            </Button>
            <span
              className='min-w-0 flex-1 truncate font-display text-xs font-semibold text-ij-text sm:text-sm'
              title={sujet.titre}
            >
              {sujet.titre}
            </span>
            {chronoOn ? (
              <span className='shrink-0 font-mono-label text-xs tabular-nums text-ij-accent'>
                {formatElapsed(chronoSec)}
              </span>
            ) : null}
          </div>
        ) : null}
        <aside
          className={cn(
            'hidden space-y-4 rounded-2xl border border-ij-border bg-ij-surface p-4 lg:sticky lg:top-24 lg:block lg:self-start',
            espaceEtendu && 'lg:hidden',
          )}
        >
          {renderSidebarBody()}
        </aside>

        <div
          className={cn(
            'min-w-0 space-y-6',
            espaceEtendu && 'min-h-0 overflow-y-auto px-3 py-4 md:px-5',
          )}
        >
        <header className='flex flex-col gap-3 border-b border-ij-border pb-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h2 className='[font-family:Georgia,serif] text-lg font-bold text-ij-text md:text-xl'>{sujet.titre}</h2>
            <div className='mt-2 flex flex-wrap items-center gap-2'>
              <span
                className={cn(
                  'rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                  DIFF_BADGE[sujet.difficulte],
                )}
              >
                {DIFF_LABEL[sujet.difficulte]}
              </span>
              <span className='text-xs text-ij-text-subtle'>
                {PV_CATEGORIE_META[sujet.categorie].label} · {sujet.dureeConseillee} min conseillées
              </span>
            </div>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            {!chronoOn ? (
              <Button type='button' size='sm' onClick={() => setChronoOn(true)} className='font-semibold'>
                Commencer
              </Button>
            ) : (
              <div className='rounded-lg border border-ij-border bg-ij-surface px-3 py-1.5 font-mono-label text-sm tabular-nums text-ij-accent'>
                {formatElapsed(chronoSec)}
              </div>
            )}
            {!espaceEtendu ? (
              <>
                <Button
                  type='button'
                  variant='outline'
                  size='sm'
                  className='gap-1.5 border-ij-border lg:hidden'
                  onClick={() => setSujetsSheetOpen(true)}
                >
                  <ListOrdered className='h-3.5 w-3.5' aria-hidden />
                  Sujets
                </Button>
                <Button
                  type='button'
                  variant='outline'
                  size='sm'
                  className='gap-1.5 border-ij-border'
                  onClick={() => setEspaceEtendu(true)}
                >
                  <Maximize2 className='h-3.5 w-3.5' aria-hidden />
                  <span className='hidden sm:inline'>Espace rédaction</span>
                </Button>
                <Button
                  type='button'
                  variant='secondary'
                  size='sm'
                  className='gap-1.5'
                  onClick={() => {
                    setAidePvSlug(null);
                    setAidePvOpen(true);
                  }}
                >
                  <HelpCircle className='h-3.5 w-3.5' aria-hidden />
                  Aide
                </Button>
              </>
            ) : null}
            {result ? (
              <div className='flex rounded-lg border border-ij-border p-0.5'>
                <button
                  type='button'
                  onClick={() => setViewMode('edit')}
                  className={cn(
                    'rounded-md px-3 py-1 text-xs font-semibold',
                    viewMode === 'edit' ? 'bg-ij-accent-soft text-ij-text' : 'text-ij-text-subtle',
                  )}
                >
                  Ma rédaction
                </button>
                <button
                  type='button'
                  onClick={() => setViewMode('result')}
                  className={cn(
                    'rounded-md px-3 py-1 text-xs font-semibold',
                    viewMode === 'result' ? 'bg-ij-accent-soft text-ij-text' : 'text-ij-text-subtle',
                  )}
                >
                  Correction
                </button>
              </div>
            ) : null}
          </div>
        </header>

        <details
          open
          className={cn(
            'group rounded-xl border border-ij-border bg-ij-surface p-4',
            viewMode === 'result' && result && !loading ? 'hidden' : '',
          )}
        >
          <summary className='flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-ij-text [&::-webkit-details-marker]:hidden'>
            Mise en situation
            <ChevronDown className='ml-auto h-4 w-4 text-ij-text-subtle transition-transform group-open:rotate-180' aria-hidden />
          </summary>
          <p className='mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ij-text'>{sujet.miseEnSituation}</p>
          {modeleRef ? (
            <Button type='button' variant='outline' size='sm' className='mt-4' onClick={() => setSheetOpen(true)}>
              Voir le modèle de référence
            </Button>
          ) : null}
        </details>
        {sujet.corrigeAnnote ? <CorrigeAnnotePanel corrige={sujet.corrigeAnnote} /> : null}

        {!loading && (viewMode === 'edit' || !result) ? (
          <div
            className={cn(
              'grid gap-4 lg:gap-6',
              modeleRef && aideMemoireOpen
                ? 'lg:grid-cols-[minmax(0,1fr)_minmax(260px,380px)]'
                : '',
            )}
          >
            <div className='relative min-w-0'>
              <textarea
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                onKeyDown={onKeyDown}
                disabled={loading}
                placeholder={
                  'Rédigez votre procès-verbal ici...\nCommencez par la formule d\'ouverture officielle.'
                }
                className='box-border min-h-[52dvh] w-full resize-y rounded-xl border border-ij-border bg-ij-surface p-4 pb-10 text-base leading-relaxed sm:text-sm lg:min-h-[600px] text-ij-text placeholder:text-ij-text-muted focus:border-ij-accent/50 focus:outline-none focus:ring-1 focus:ring-ij-accent/30'
                style={{
                  fontFamily: 'var(--font-jetbrains-mono), ui-monospace, monospace',
                }}
              />
              <span className='pointer-events-none absolute bottom-3 right-4 text-[11px] text-ij-text-subtle'>
                {mots} {mots <= 1 ? 'mot' : 'mots'}
              </span>
            </div>

            {modeleRef && !aideMemoireOpen ? (
              <button
                type='button'
                onClick={() => setAideMemoireOpen(true)}
                aria-expanded={false}
                className='flex min-h-11 w-full items-center gap-2 rounded-xl border border-dashed border-ij-border-medium bg-ij-surface px-4 py-2.5 text-left text-sm font-semibold text-ij-text transition hover:border-ij-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
              >
                <PanelRightOpen className='h-4 w-4 shrink-0 text-ij-accent' aria-hidden />
                Aide-mémoire
                <span className='font-normal text-ij-text-subtle'>modèle masqué, à ouvrir seulement si besoin</span>
              </button>
            ) : null}
            {modeleRef && aideMemoireOpen ? (
              <aside className='flex min-w-0 flex-col gap-3 lg:sticky lg:top-24 lg:self-start'>
                <div className='flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ij-border bg-ij-surface/80 px-3 py-2'>
                  <div>
                    <p className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>
                      Aide-mémoire (masquée)
                    </p>
                    <p className='text-xs text-ij-text-subtle'>
                      Démasquez seulement si besoin, puis masquez pour reprendre la rédaction.
                    </p>
                  </div>
                  <Button
                    type='button'
                    variant='secondary'
                    size='sm'
                    className='shrink-0 gap-1.5 border-ij-border'
                    onClick={() => setModeleDemasque((v) => !v)}
                  >
                    {modeleDemasque ? (
                      <>
                        <EyeOff className='h-3.5 w-3.5' aria-hidden />
                        Masquer
                      </>
                    ) : (
                      <>
                        <Eye className='h-3.5 w-3.5' aria-hidden />
                        Démasquer
                      </>
                    )}
                  </Button>
                  <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    className='shrink-0 gap-1.5 border-ij-border'
                    aria-expanded={true}
                    onClick={() => setAideMemoireOpen(false)}
                  >
                    <PanelRightClose className='h-3.5 w-3.5' aria-hidden />
                    Replier
                  </Button>
                </div>

                <div className='relative overflow-hidden rounded-xl border border-ij-border bg-ij-surface shadow-lg'>
                  <div
                    className={cn(
                      'max-h-[min(70vh,640px)] overflow-y-auto overscroll-contain px-2 py-3 sm:px-3',
                      !modeleDemasque && 'pointer-events-none select-none',
                    )}
                  >
                    <div
                      className={cn(
                        'origin-top transition-[filter,opacity,transform] duration-300',
                        !modeleDemasque && 'scale-[0.98] blur-md opacity-40',
                      )}
                    >
                      <ModelePVOfficielLayout modele={modeleRef} />
                    </div>
                  </div>

                  {!modeleDemasque ? (
                    <div
                      className='absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ij-bg/80 px-4 backdrop-blur-[6px]'
                      aria-hidden={false}
                    >
                      <p className='max-w-[240px] text-center text-xs leading-relaxed text-ij-text'>
                        Modèle masqué — en cas de trou de mémoire, appuyez sur{' '}
                        <span className='font-semibold text-ij-accent'>Démasquer</span>.
                      </p>
                      <Button type='button' size='sm' onClick={() => setModeleDemasque(true)} className='gap-1.5'>
                        <Eye className='h-3.5 w-3.5' aria-hidden />
                        Afficher le modèle
                      </Button>
                    </div>
                  ) : null}
                </div>

                <div className='flex flex-wrap gap-2'>
                  <Button type='button' variant='outline' size='sm' onClick={() => setSheetOpen(true)}>
                    Plein écran
                  </Button>
                  <Link
                    href={`/entrainement/redaction-pv?modele=${encodeURIComponent(modeleRef.id)}`}
                    className='inline-flex items-center rounded-md border border-ij-border px-3 py-1.5 text-xs font-medium text-ij-accent hover:bg-ij-surface-3'
                  >
                    Fiche modèle →
                  </Link>
                </div>
              </aside>
            ) : null}
          </div>
        ) : null}

        {loading ? (
          <div className='space-y-4 rounded-xl border border-ij-border bg-ij-surface p-8'>
            <div className='flex flex-col items-center gap-4'>
              <div className='h-24 w-full max-w-md animate-pulse rounded-lg bg-ij-surface-3' />
              <div className='h-4 w-48 animate-pulse rounded bg-ij-surface-3' />
              <p className='text-sm text-ij-text-subtle'>
                Analyse en cours par l’IA
                <span className='inline-flex gap-0.5'>
                  <span className='animate-pulse'>.</span>
                  <span className='animate-pulse [animation-delay:150ms]'>.</span>
                  <span className='animate-pulse [animation-delay:300ms]'>.</span>
                </span>
              </p>
            </div>
          </div>
        ) : null}

        {viewMode === 'result' && result && !loading ? (
          <div className='space-y-6 rounded-xl border border-ij-border bg-ij-surface p-6'>
            <div className='text-center'>
              <p className='text-xs font-bold uppercase tracking-widest text-ij-text-subtle'>Note globale</p>
              <div className='mt-4'>
                <NoteCircle note={result.note} />
              </div>
            </div>

            <div>
              <p className='text-xs font-bold uppercase tracking-widest text-ij-text-subtle'>Éléments vérifiés</p>
              <ul className='mt-3 space-y-3'>
                {result.elements.map((el, i) => (
                  <li
                    key={`${el.intitule}-${i}`}
                    className='flex gap-2 rounded-lg border border-ij-border bg-ij-surface p-3 text-sm'
                  >
                    <span className='shrink-0 pt-0.5'>
                      <StatutIcon statut={el.statut} />
                    </span>
                    <div>
                      <p className='font-medium text-ij-text'>{el.intitule}</p>
                      <p className='mt-1 text-xs text-ij-text-subtle'>{el.commentaire}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <ElementsObligatoiresChecklist
              key={`${sujet.id}-${result.elements.length}`}
              elementsObligatoires={sujet.elementsObligatoires}
              elementsCorrection={result.elements}
            />

            <div className='grid gap-4 md:grid-cols-2'>
              <div className='rounded-lg bg-ij-surface p-4'>
                <p className='text-xs font-bold uppercase tracking-wide text-ij-accent'>Points forts</p>
                <ul className='mt-2 list-inside list-disc space-y-1 text-sm text-ij-text'>
                  {result.pointsForts.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className='rounded-lg bg-ij-surface p-4'>
                <p className='text-xs font-bold uppercase tracking-wide text-ij-warning'>Points à améliorer</p>
                <ul className='mt-2 list-inside list-disc space-y-1 text-sm text-ij-text'>
                  {result.pointsAmeliorer.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='rounded-lg border border-ij-border bg-ij-surface p-4'>
              <p className='text-xs font-bold uppercase tracking-wide text-ij-text-subtle'>Commentaire général</p>
              <p className='mt-2 text-sm leading-relaxed text-ij-text'>{result.commentaireGeneral}</p>
            </div>

            <div className='flex flex-wrap gap-2'>
              <Button
                type='button'
                variant='secondary'
                onClick={() => {
                  setViewMode('edit');
                  setResult(null);
                }}
              >
                📝 Corriger ma copie
              </Button>
              <Button
                type='button'
                variant='outline'
                onClick={() => {
                  const others = sujets.filter((s) => s.id !== sujet.id);
                  const pick = others[Math.floor(Math.random() * others.length)] ?? sujets[0]!;
                  setSujetId(pick.id);
                }}
              >
                🔄 Nouveau sujet
              </Button>
              <Button type='button' onClick={downloadCorrection}>
                📥 Télécharger la correction
              </Button>
            </div>
          </div>
        ) : null}

        {!loading && (viewMode === 'edit' || !result) ? (
          <div className='flex flex-wrap items-center gap-3'>
            <Button type='button' disabled={mots < 50 || loading} onClick={() => void submitCorrection()}>
              Soumettre pour correction
            </Button>
            <p className='text-xs text-ij-text-subtle'>
              Raccourcis : Ctrl+S enregistre le brouillon · Ctrl+Entrée envoie (≥ 50 mots)
            </p>
          </div>
        ) : null}
        </div>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side='right' className='w-full overflow-y-auto border-ij-border bg-ij-surface sm:max-w-xl md:max-w-2xl'>
          <SheetHeader>
            <SheetTitle className='text-ij-text'>{modeleRef?.titre ?? 'Modèle de référence'}</SheetTitle>
          </SheetHeader>
          {modeleRef ? (
            <div className='mt-6 pb-8'>
              <ModelePVOfficielLayout modele={modeleRef} />
              <Link
                href={`/entrainement/redaction-pv?modele=${encodeURIComponent(modeleRef.id)}`}
                className='mt-6 inline-flex text-sm font-semibold text-ij-accent hover:underline'
              >
                Fiche modèle complète →
              </Link>
            </div>
          ) : null}
        </SheetContent>
      </Sheet>

      <Sheet open={sujetsSheetOpen} onOpenChange={setSujetsSheetOpen}>
        <SheetContent
          side='left'
          className='w-full overflow-y-auto border-ij-border bg-ij-surface sm:max-w-md'
        >
          <SheetHeader>
            <SheetTitle className='text-ij-text'>Sujets et corrections</SheetTitle>
          </SheetHeader>
          <div className='mt-6 space-y-4'>{renderSidebarBody()}</div>
        </SheetContent>
      </Sheet>

      <Sheet
        open={aidePvOpen}
        onOpenChange={(open) => {
          setAidePvOpen(open);
          if (!open) setAidePvSlug(null);
        }}
      >
        <SheetContent
          side='right'
          className='w-full overflow-y-auto border-ij-border bg-ij-surface sm:max-w-xl md:max-w-2xl'
        >
          <SheetHeader>
            <SheetTitle className='text-ij-text'>Exemples de PV</SheetTitle>
          </SheetHeader>
          {!aidePvSlug ? (
            <ul className='mt-6 space-y-2 pb-6'>
              {modeles.map((m) => (
                <li key={m.id}>
                  <button
                    type='button'
                    onClick={() => setAidePvSlug(m.id)}
                    className='w-full rounded-xl border border-ij-border bg-ij-surface p-3 text-left transition-colors hover:border-ij-border-medium'
                  >
                    <p className='text-sm font-semibold text-ij-text'>{m.titre}</p>
                    <p className='mt-1 text-[11px] text-ij-text-subtle'>
                      {PV_CATEGORIE_META[m.categorie].shortLabel}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className='mt-6 pb-8'>
                <Button type='button' variant='outline' size='sm' onClick={() => setAidePvSlug(null)}>
                  ← Liste des modèles
                </Button>
                {(() => {
                  const m = modeles.find((modele) => modele.id === aidePvSlug);
                  return m ? (
                    <div className='mt-6'>
                      <ModelePVOfficielLayout modele={m} />
                      <Link
                        href={`/entrainement/redaction-pv?modele=${encodeURIComponent(m.id)}`}
                        className='mt-6 inline-flex text-sm font-semibold text-ij-accent hover:underline'
                      >
                        Fiche modèle complète →
                      </Link>
                    </div>
                  ) : (
                    <p className='mt-4 text-sm text-ij-text-subtle'>Modèle introuvable.</p>
                  );
                })()}
              </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
