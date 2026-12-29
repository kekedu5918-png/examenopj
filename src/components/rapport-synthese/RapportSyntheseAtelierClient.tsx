'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

import { CorrigeAnnotePanel } from '@/components/atelier/CorrigeAnnotePanel';
import { ModelePVOfficielLayout } from '@/components/modeles-pv/ModelePVOfficielLayout';
import { PVMe1DocumentShell } from '@/components/pv/pv-me1-document-shell';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import type { SujetRapportSynthese } from '@/data/sujets-rapport-synthese';
import type { ModelePVServi } from '@/types/pv';

/** Sujet servi par l'API Premium, pièces déjà converties en modèles côté serveur. */
type SujetRapportAvecPieces = SujetRapportSynthese & { piecesModeles: ModelePVServi[] };

/** Même contrat structuré que la correction de l'atelier PV. */
type CorrectionRapportResult = {
  note: number;
  elements: { intitule: string; statut: 'present' | 'absent' | 'incomplet'; commentaire: string }[];
  pointsForts: string[];
  pointsAmeliorer: string[];
  commentaireGeneral: string;
};

const STATUT_LABEL: Record<CorrectionRapportResult['elements'][number]['statut'], string> = {
  present: 'Présent',
  absent: 'Absent',
  incomplet: 'Incomplet',
};

const colClass =
  'min-h-[260px] w-full resize-y bg-transparent font-mono text-[11px] leading-relaxed text-ij-text placeholder:text-ij-text-muted focus:border-0 focus:outline-none focus:ring-0 md:min-h-[480px]';

function formatElapsed(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

/**
 * Sujets et pièces sont Premium : ils ne sont plus importés dans le bundle
 * client, mais récupérés après vérification serveur
 * (`GET /api/premium/rapport-synthese`, 403 sans droit).
 */
export function RapportSyntheseAtelierClient() {
  const [sujets, setSujets] = useState<SujetRapportAvecPieces[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const r = await fetch('/api/premium/rapport-synthese', { cache: 'no-store' });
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
        const j = (await r.json()) as { sujets: SujetRapportAvecPieces[] };
        if (!cancelled) setSujets(j.sujets);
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

  if (!sujets || sujets.length === 0) {
    return (
      <div
        className='min-h-[60vh] animate-pulse rounded-2xl border border-ij-border bg-ij-surface-3'
        aria-label='Chargement de l’atelier rapport de synthèse'
      />
    );
  }

  return <RapportSyntheseAtelierInner sujets={sujets} />;
}

function RapportSyntheseAtelierInner({ sujets }: { sujets: SujetRapportAvecPieces[] }) {
  const { toast } = useToast();
  const [sujetId, setSujetId] = useState(sujets[0]!.id);
  const sujet = useMemo(
    () => sujets.find((s) => s.id === sujetId) ?? sujets[0]!,
    [sujetId, sujets],
  );

  const [chrono, setChrono] = useState(0);
  const [leftDoc, setLeftDoc] = useState('');
  const [rightDoc, setRightDoc] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState('dossier');
  const [correction, setCorrection] = useState<string | null>(null);
  const [correctionResult, setCorrectionResult] = useState<CorrectionRapportResult | null>(null);
  const [corrLoading, setCorrLoading] = useState(false);

  const storageKey = `examenopj:rapport-synthese:v1:${sujet.id}`;

  useEffect(() => {
    const t = window.setInterval(() => setChrono((c) => c + 1), 1000);
    return () => window.clearInterval(t);
  }, []);

  // Chrono réinitialisé à chaque changement de sujet.
  useEffect(() => {
    setChrono(0);
  }, [sujetId]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const j = JSON.parse(raw) as { left?: string; right?: string };
        if (typeof j.left === 'string') setLeftDoc(j.left);
        if (typeof j.right === 'string') setRightDoc(j.right);
      } else {
        setLeftDoc(
          `RAPPORT DE SYNTHÈSE\n` +
            `Service …\n` +
            `N° de dossier …\n` +
            `À l’attention de M. le Procureur de la République de …\n`,
        );
        setRightDoc(
          `OBJET : …\n\nAFFAIRE : C/ …\n\nREFERENCE : …\n\nP. JOINTES : …\n\n` +
            `J'ai l'honneur de vous rendre compte des résultats de l'enquête diligentée en …, et pour laquelle vous avez été constamment informé.\n\n` +
            `LES FAITS\n\n(chronologie factuelle à partir des pièces)\n\n` +
            `L'ENQUETE\n\n(actes accomplis et résultats, y compris négatifs ; « Suite à votre accord, … » pour les mesures prises avec l'accord du parquet)\n\n` +
            `CONCLUSION\n\nDes éléments rassemblés au cours de cette enquête, il ressort que le nommé … pourrait être poursuivi pour …, faits prévus par les articles … et réprimés par l'article … du code pénal.\n\n` +
            `…, et conformément à vos instructions, …\n\n` +
            `ETAT CIVIL DES MIS EN CAUSE\n\n…\n\nVU ET TRANSMIS\n\nDESTINATAIRES\n`,
        );
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    const id = window.setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ left: leftDoc, right: rightDoc }));
      } catch {
        /* ignore */
      }
    }, 400);
    return () => window.clearTimeout(id);
  }, [hydrated, leftDoc, rightDoc, storageKey]);

  const fullRapport = useMemo(() => `${leftDoc}\n\n----------\n\n${rightDoc}`, [leftDoc, rightDoc]);

  const runCorrection = useCallback(async () => {
    setCorrLoading(true);
    setCorrection(null);
    setCorrectionResult(null);
    try {
      const r = await fetch('/api/correction-rapport', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'rapport-synthese',
          texte: fullRapport,
          // Le serveur résout le sujet : pièces du dossier et corrigé
          // annoté sont injectés dans le prompt côté serveur.
          sujetId: sujet.id,
          contexte: `${sujet.titre}\n\n${sujet.contexte}\n\nStructure attendue :\n${sujet.structureAttendue.join('\n')}`,
        }),
      });
      const j = (await r.json()) as {
        correction?: string;
        result?: CorrectionRapportResult;
        error?: string;
        usage?: { today: number; limit: number; remaining: number };
      };
      if (!r.ok) {
        toast({ title: 'Correction impossible', description: j.error ?? 'Erreur serveur', variant: 'destructive' });
        return;
      }
      setCorrection(j.correction ?? '');
      setCorrectionResult(j.result ?? null);
      setTab('correction');
      if (j.usage) {
        toast({
          title: 'Correction générée',
          description: `${j.usage.today}/${j.usage.limit} corrections aujourd'hui.`,
        });
      }
    } catch {
      toast({ title: 'Réseau', description: 'Réessayez plus tard.', variant: 'destructive' });
    } finally {
      setCorrLoading(false);
    }
  }, [fullRapport, sujet.contexte, sujet.id, sujet.structureAttendue, sujet.titre, toast]);

  return (
    <div className='grid gap-6 xl:grid-cols-[280px_1fr]'>
      <aside className='space-y-4 rounded-2xl border border-ij-border bg-ij-surface p-4 xl:sticky xl:top-24 xl:self-start'>
        <div>
          <p className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>Chrono continu</p>
          <p className='mt-1 font-mono-label text-2xl font-bold tabular-nums text-ij-accent'>{formatElapsed(chrono)}</p>
        </div>
        <div>
          <label htmlFor='rs-sujet' className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>
            Sujet
          </label>
          <select
            id='rs-sujet'
            value={sujetId}
            onChange={(e) => {
              setSujetId(e.target.value);
              setCorrection(null);
              setCorrectionResult(null);
            }}
            className='mt-2 w-full rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-sm text-ij-text'
          >
            {sujets.map((s) => (
              <option key={s.id} value={s.id}>
                {s.titre}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>Durée conseillée</p>
          <p className='mt-1 text-sm text-ij-text'>{sujet.dureeConseillee} min — {sujet.difficulte}</p>
        </div>
        <div>
          <p className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>Contexte</p>
          <p className='mt-2 max-h-48 overflow-y-auto text-xs leading-relaxed text-ij-text-subtle'>{sujet.contexte}</p>
        </div>
        <div>
          <p className='text-[10px] font-bold uppercase tracking-wider text-ij-text-subtle'>Structure attendue</p>
          <ol className='mt-2 list-decimal space-y-1 pl-4 text-[11px] text-ij-text-subtle'>
            {sujet.structureAttendue.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
        {sujet.corrigeAnnote ? <CorrigeAnnotePanel corrige={sujet.corrigeAnnote} /> : null}
        {sujet.corrigeRedige ? (
          <details className='rounded-xl border border-ij-border bg-ij-bg p-3'>
            <summary className='cursor-pointer text-[11px] font-bold uppercase tracking-wider text-ij-accent'>
              Corrigé rédigé — trame A14_04
            </summary>
            <p className='mt-2 text-[11px] leading-relaxed text-ij-text-subtle'>
              Un rapport complet rédigé dans la trame (16 points, phrases types), en complément du corrigé annoté
              ci-dessus. À lire après ta propre rédaction.
            </p>
            <pre className='mt-3 max-h-[520px] overflow-y-auto whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-ij-text'>
              {sujet.corrigeRedige}
            </pre>
          </details>
        ) : null}
      </aside>

      <div className='min-w-0'>
        <Tabs value={tab} onValueChange={setTab} className='w-full'>
          <TabsList className='mb-4 grid h-auto w-full grid-cols-3 gap-1 bg-ij-surface p-1'>
            <TabsTrigger value='dossier'>Dossier</TabsTrigger>
            <TabsTrigger value='rediger'>Rédiger</TabsTrigger>
            <TabsTrigger value='correction'>Correction</TabsTrigger>
          </TabsList>
          <TabsContent value='dossier' className='mt-0'>
            <Accordion type='multiple' className='w-full space-y-2'>
              {sujet.pieces.map((piece, i) => {
                const modele = sujet.piecesModeles[i];
                if (!modele) return null;
                return (
                  <AccordionItem
                    key={`${piece.numero}-${i}`}
                    value={`piece-${i}`}
                    className='rounded-xl border border-ij-border bg-ij-surface px-3'
                  >
                    <AccordionTrigger className='py-3 text-left text-sm font-semibold text-ij-text hover:no-underline'>
                      <span>
                        {piece.numero} —{' '}
                        <span className='font-normal text-ij-text-subtle'>{piece.type}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className='border-t border-ij-border pb-4 pt-4'>
                      <ModelePVOfficielLayout modele={modele} />
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </TabsContent>
          <TabsContent value='rediger' className='mt-0'>
            <div className='mb-3 flex flex-wrap gap-2 print:hidden'>
              <Button
                type='button'
                variant='outline'
                size='sm'
                className='border-ij-border'
                onClick={() =>
                  void navigator.clipboard.writeText(fullRapport).then(
                    () => toast({ title: 'Rapport copié' }),
                    () => toast({ title: 'Copie échouée', variant: 'destructive' }),
                  )
                }
              >
                Copier le rapport
              </Button>
              <Button
                type='button'
                size='sm'
                className='bg-ij-accent text-ij-bg hover:bg-ij-accent'
                disabled={corrLoading || fullRapport.length < 40}
                onClick={() => void runCorrection()}
              >
                {corrLoading ? 'Correction…' : 'Lancer la correction IA'}
              </Button>
            </div>
            <div className='max-h-[min(78vh,920px)] overflow-auto print:max-h-none'>
              <PVMe1DocumentShell
                plain
                left={
                  <textarea
                    value={leftDoc}
                    onChange={(e) => setLeftDoc(e.target.value)}
                    className={colClass}
                    spellCheck={false}
                    aria-label='En-tête rapport — colonne marge'
                  />
                }
                right={
                  <textarea
                    value={rightDoc}
                    onChange={(e) => setRightDoc(e.target.value)}
                    className={colClass}
                    spellCheck={false}
                    aria-label='Corps du rapport — colonne principale'
                  />
                }
              />
            </div>
            {!hydrated ? <p className='mt-2 text-xs text-ij-text-subtle'>Chargement du brouillon…</p> : null}
          </TabsContent>
          <TabsContent value='correction' className='mt-0'>
            <div className='rounded-xl border border-ij-border bg-ij-surface p-4'>
              {!correction && !correctionResult ? (
                <p className='text-sm text-ij-text-subtle'>
                  Lancez une correction depuis l’onglet « Rédiger » ou recliquez ci-dessous.
                </p>
              ) : correctionResult ? (
                <div className='space-y-4'>
                  <p className='text-sm text-ij-text'>
                    <strong>Note indicative : {String(correctionResult.note).replace('.', ',')} / 20</strong>
                  </p>
                  <div className='overflow-x-auto'>
                    <table className='w-full border-collapse text-left text-sm'>
                      <thead>
                        <tr>
                          <th scope='col' className='border border-ij-border bg-ij-bg px-3 py-2 font-semibold text-ij-text'>Rubrique</th>
                          <th scope='col' className='border border-ij-border bg-ij-bg px-3 py-2 font-semibold text-ij-text'>Statut</th>
                          <th scope='col' className='border border-ij-border bg-ij-bg px-3 py-2 font-semibold text-ij-text'>Pièce citée / ce qui manque</th>
                        </tr>
                      </thead>
                      <tbody>
                        {correctionResult.elements.map((el, i) => (
                          <tr key={`${el.intitule}-${i}`}>
                            <th scope='row' className='border border-ij-border px-3 py-2 align-top font-semibold text-ij-text'>{el.intitule}</th>
                            <td className='border border-ij-border px-3 py-2 align-top text-ij-text'>{STATUT_LABEL[el.statut]}</td>
                            <td className='border border-ij-border px-3 py-2 align-top leading-relaxed text-ij-text'>{el.commentaire}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {correctionResult.pointsForts.length > 0 ? (
                    <div>
                      <p className='text-xs font-bold uppercase tracking-wide text-ij-accent'>Points forts</p>
                      <ul className='mt-1 list-disc space-y-1 pl-5 text-sm text-ij-text'>
                        {correctionResult.pointsForts.map((p, i) => (<li key={i}>{p}</li>))}
                      </ul>
                    </div>
                  ) : null}
                  {correctionResult.pointsAmeliorer.length > 0 ? (
                    <div>
                      <p className='text-xs font-bold uppercase tracking-wide text-ij-text'>Points à améliorer</p>
                      <ul className='mt-1 list-disc space-y-1 pl-5 text-sm text-ij-text'>
                        {correctionResult.pointsAmeliorer.map((p, i) => (<li key={i}>{p}</li>))}
                      </ul>
                    </div>
                  ) : null}
                  <p className='whitespace-pre-wrap text-sm leading-relaxed text-ij-text'>{correctionResult.commentaireGeneral}</p>
                </div>
              ) : (
                <div className='whitespace-pre-wrap text-sm leading-relaxed text-ij-text'>{correction}</div>
              )}
              <Button
                type='button'
                className='mt-4 bg-ij-accent text-ij-bg hover:bg-ij-accent'
                disabled={corrLoading || fullRapport.length < 40}
                onClick={() => void runCorrection()}
              >
                {corrLoading ? 'Analyse en cours…' : 'Relancer la correction IA'}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
