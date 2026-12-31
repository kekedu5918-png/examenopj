'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, Maximize2, Minimize2, Pause, Play, RotateCcw, Send, Timer } from 'lucide-react';

import { SessionReturnPanel } from '@/components/session/SessionReturnPanel';
import { GlassCard } from '@/components/ui/GlassCard';
import type { ExamenBlancCorrection, ExamenBlancSujetPublic } from '@/data/examen-blanc-types';
import { useSessionFocus } from '@/hooks/use-session-focus';
import { buildExamenBlancReturn } from '@/lib/session-return';
import { cn } from '@/utils/cn';

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function SujetTimer({ dureeMinutes }: { dureeMinutes: number }) {
  const total = dureeMinutes * 60;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const [focus, setFocus] = useState(false);
  useSessionFocus(focus);
  const endRef = useRef<number | null>(null);

  useEffect(() => {
    setRemaining(total);
    setRunning(false);
    endRef.current = null;
  }, [total]);

  useEffect(() => {
    if (!running) return;
    endRef.current = Date.now() + remaining * 1000;
    const id = window.setInterval(() => {
      if (endRef.current == null) return;
      const left = Math.round((endRef.current - Date.now()) / 1000);
      setRemaining(Math.max(0, left));
      if (left <= 0) setRunning(false);
    }, 500);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const done = remaining === 0;

  return (
    <div
      data-testid='examen-blanc-timer'
      className='sticky top-2 z-30 flex flex-wrap items-center gap-3 rounded-xl border border-ij-border bg-ij-surface/95 px-4 py-3 shadow-ij-card backdrop-blur'
    >
      <span className='inline-flex items-center gap-2 text-sm font-bold text-ij-text'>
        <Timer className='size-5 text-ij-accent' aria-hidden />
        <span className='tabular-nums' aria-live='polite'>
          {formatClock(remaining)}
        </span>
      </span>
      <span className='text-[13px] text-ij-text-subtle'>
        {done ? 'Temps écoulé, pose ton stylo et soumets ta copie.' : `Durée d’épreuve : ${formatClock(total)}`}
      </span>
      <span className='ml-auto flex gap-2'>
        <button
          type='button'
          onClick={() => setRunning((r) => !r)}
          disabled={done}
          className='inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-ij-accent px-3 py-2 text-sm font-semibold text-ij-bg disabled:cursor-not-allowed disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'
        >
          {running ? <Pause className='size-4' aria-hidden /> : <Play className='size-4' aria-hidden />}
          {running ? 'Pause' : remaining === total ? 'Démarrer' : 'Reprendre'}
        </button>
        <button
          type='button'
          onClick={() => {
            setRunning(false);
            setRemaining(total);
          }}
          className='inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-ij-border px-3 py-2 text-sm font-semibold text-ij-text'
        >
          <RotateCcw className='size-4' aria-hidden />
          Réinitialiser
        </button>
        <button
          type='button'
          aria-pressed={focus}
          onClick={() => setFocus((v) => !v)}
          className='inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-ij-border px-3 py-2 text-sm font-semibold text-ij-text'
        >
          {focus ? <Minimize2 className='size-4' aria-hidden /> : <Maximize2 className='size-4' aria-hidden />}
          {focus ? 'Quitter le focus' : 'Mode focus'}
        </button>
      </span>
    </div>
  );
}

type CopieLocale = {
  redaction: string;
  reponsesJury: Record<string, string>;
  relancesRevelees: Record<string, number>;
  submittedAt: string | null;
  updatedAt: string;
};

const EMPTY_COPIE: CopieLocale = {
  redaction: '',
  reponsesJury: {},
  relancesRevelees: {},
  submittedAt: null,
  updatedAt: '',
};

function storageKey(sujetId: string): string {
  return `examenopj:examen-blanc:${sujetId}`;
}

function parseCopie(raw: string | null): CopieLocale | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<CopieLocale>;
    return {
      redaction: typeof data.redaction === 'string' ? data.redaction : '',
      reponsesJury: data.reponsesJury && typeof data.reponsesJury === 'object' ? data.reponsesJury : {},
      relancesRevelees:
        data.relancesRevelees && typeof data.relancesRevelees === 'object' ? data.relancesRevelees : {},
      submittedAt: typeof data.submittedAt === 'string' ? data.submittedAt : null,
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : '',
    };
  } catch {
    return null;
  }
}

type SaveStatus = 'chargement' | 'compte' | 'local' | 'local-seul';

function SujetPanel({ sujet }: { sujet: ExamenBlancSujetPublic }) {
  const [copie, setCopie] = useState<CopieLocale>(EMPTY_COPIE);
  const [loaded, setLoaded] = useState(false);
  const [correction, setCorrection] = useState<ExamenBlancCorrection | null>(null);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [controleChecked, setControleChecked] = useState<Record<string, boolean>>({});
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('chargement');
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const copieRef = useRef(copie);
  copieRef.current = copie;
  const dirtyRef = useRef(false);

  const submitted = Boolean(copie.submittedAt && correction);
  const wordCount = useMemo(
    () => (copie.redaction.trim() ? copie.redaction.trim().split(/\s+/).length : 0),
    [copie.redaction],
  );
  const totalPoints = useMemo(
    () => correction?.grille.reduce((sum, g) => sum + g.points, 0) ?? 20,
    [correction],
  );

  const fetchCorrection = useCallback(
    async (current: CopieLocale): Promise<boolean> => {
      try {
        const res = await fetch('/api/premium/examen-blanc', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'submit',
            sujetId: sujet.id,
            redaction: current.redaction,
            reponsesJury: current.reponsesJury,
          }),
        });
        const data = (await res.json().catch(() => null)) as {
          correction?: ExamenBlancCorrection;
          savedAccount?: boolean;
          submittedAt?: string;
          error?: string;
        } | null;
        if (!res.ok || !data?.correction) {
          setError(data?.error ?? 'Soumission impossible pour le moment, réessaie dans un instant.');
          return false;
        }
        setCorrection(data.correction);
        setSaveStatus(data.savedAccount ? 'compte' : 'local-seul');
        setCopie((prev) => ({ ...prev, submittedAt: data.submittedAt ?? prev.submittedAt }));
        return true;
      } catch {
        setError('Soumission impossible pour le moment, réessaie dans un instant.');
        return false;
      }
    },
    [sujet.id],
  );

  // Chargement : copie locale d'abord, puis copie du compte si plus récente.
  useEffect(() => {
    let cancelled = false;
    const local = parseCopie(window.localStorage.getItem(storageKey(sujet.id)));
    if (local) setCopie(local);
    (async () => {
      try {
        const res = await fetch(`/api/premium/examen-blanc?sujetId=${encodeURIComponent(sujet.id)}`);
        const data = (await res.json().catch(() => null)) as {
          account?: boolean;
          accountUnavailable?: boolean;
          copy?: {
            redaction: string;
            reponsesJury: Record<string, string>;
            submittedAt: string | null;
            updatedAt: string;
          } | null;
        } | null;
        if (cancelled) return;
        let effective = local ?? EMPTY_COPIE;
        if (data?.copy && data.copy.updatedAt > (local?.updatedAt ?? '')) {
          effective = {
            redaction: data.copy.redaction,
            reponsesJury: data.copy.reponsesJury ?? {},
            relancesRevelees: local?.relancesRevelees ?? {},
            submittedAt: data.copy.submittedAt,
            updatedAt: data.copy.updatedAt,
          };
          setCopie(effective);
        }
        setSaveStatus(data?.account && !data.accountUnavailable ? 'compte' : 'local-seul');
        setLoaded(true);
        // Copie déjà soumise (cet appareil ou le compte) : recharger le corrigé.
        if (effective.submittedAt) {
          await fetchCorrection(effective);
        }
      } catch {
        if (!cancelled) {
          setSaveStatus('local-seul');
          setLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sujet.id, fetchCorrection]);

  // Sauvegarde locale immédiate, sauvegarde compte différée.
  useEffect(() => {
    if (!loaded || !dirtyRef.current) return;
    const snapshot = { ...copie, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(storageKey(sujet.id), JSON.stringify(snapshot));
    const id = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/premium/examen-blanc', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'save',
            sujetId: sujet.id,
            redaction: snapshot.redaction,
            reponsesJury: snapshot.reponsesJury,
            submitted: Boolean(snapshot.submittedAt),
          }),
        });
        const data = (await res.json().catch(() => null)) as { savedAccount?: boolean } | null;
        setSaveStatus(res.ok && data?.savedAccount ? 'compte' : 'local-seul');
      } catch {
        setSaveStatus('local-seul');
      }
    }, 2500);
    return () => window.clearTimeout(id);
  }, [copie, loaded, sujet.id]);

  function updateCopie(patch: Partial<CopieLocale>) {
    dirtyRef.current = true;
    setCopie((prev) => ({ ...prev, ...patch }));
  }

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    const ok = await fetchCorrection(copieRef.current);
    setSubmitting(false);
    setConfirmSubmit(false);
    if (ok) {
      dirtyRef.current = true;
      setCopie((prev) => ({ ...prev, updatedAt: new Date().toISOString() }));
    }
  }

  function handleNewAttempt() {
    setCorrection(null);
    setChecked({});
    setError(null);
    updateCopie({ submittedAt: null });
  }

  const saveLabel =
    saveStatus === 'chargement'
      ? 'Chargement de ta copie…'
      : saveStatus === 'compte'
        ? 'Copie sauvegardée sur ton compte et sur cet appareil.'
        : 'Copie sauvegardée sur cet appareil uniquement pour le moment.';

  return (
    <div className='space-y-8'>
      <GlassCard padding='p-6' className='border-ij-border bg-ij-surface'>
        <p className='text-xs font-bold uppercase tracking-wide text-ij-accent'>
          {sujet.epreuve} · coefficient {sujet.coefficient} · sujet fictif d’entraînement
        </p>
        <h2 className='[font-family:Georgia,serif] mt-2 text-2xl font-bold text-ij-text'>{sujet.titre}</h2>
        <ul className='mt-4 space-y-1.5 text-[15px] leading-relaxed text-ij-text'>
          {sujet.consignes.map((c) => (
            <li key={c.slice(0, 48)} className='flex gap-2'>
              <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      <SujetTimer dureeMinutes={sujet.dureeMinutes} />

      <section aria-labelledby={`sujet-${sujet.id}`}>
        <h3 id={`sujet-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>
          Sujet
        </h3>
        <div className='mt-4 space-y-6'>
          {sujet.sujet.map((bloc) => (
            <div key={bloc.titre}>
              <h4 className='text-sm font-bold uppercase tracking-wide text-ij-accent'>{bloc.titre}</h4>
              <div className='[font-family:Georgia,serif] mt-2 space-y-3 text-[15.5px] leading-[1.75] text-ij-text'>
                {bloc.paragraphes.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby={`redaction-${sujet.id}`}>
        <h3 id={`redaction-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>
          {sujet.juryQuestions ? 'Ta trame d’exposé' : 'Ta copie'}
        </h3>
        <p className='mt-1 text-sm text-ij-text-subtle'>
          {sujet.juryQuestions
            ? 'Prépare ton exposé en trois temps : chapeau, déroulé circonstancié, suites. Puis réponds aux questions du jury ci-dessous.'
            : 'Rédige ta copie ici, au minuteur. La grille et le corrigé type ne sont révélés qu’après soumission.'}
        </p>
        <label className='sr-only' htmlFor={`redaction-input-${sujet.id}`}>
          Rédaction
        </label>
        <textarea
          id={`redaction-input-${sujet.id}`}
          value={copie.redaction}
          onChange={(e) => updateCopie({ redaction: e.target.value })}
          readOnly={submitted}
          rows={16}
          placeholder={
            sujet.juryQuestions
              ? 'Chapeau : identité, qualification, cadre, saisine…\n\nDéroulé : …\n\nSuites : …'
              : 'Introduction…\n\nI. …\n\nII. …\n\nConclusion…'
          }
          className='mt-3 w-full rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-[15.5px] leading-relaxed text-ij-text placeholder:text-ij-text-subtle focus:border-ij-accent focus:outline-none read-only:bg-ij-bg'
        />
        <p className='mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ij-text-subtle' aria-live='polite'>
          <span>
            {wordCount} mot{wordCount > 1 ? 's' : ''}
          </span>
          <span>{saveLabel}</span>
          {submitted ? <span>Copie soumise : corrigé débloqué ci-dessous.</span> : null}
        </p>
      </section>

      {sujet.juryQuestions ? (
        <section aria-labelledby={`jury-${sujet.id}`}>
          <h3 id={`jury-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>
            Simulation jury — questions et relances
          </h3>
          <p className='mt-1 text-sm text-ij-text-subtle'>
            Réponds à chaque question à voix haute ou par écrit, puis révèle la relance suivante. Les attendus du
            jury sont révélés après soumission de ta copie.
          </p>
          <ol className='mt-4 space-y-4'>
            {sujet.juryQuestions.map((q, index) => {
              const revealed = copie.relancesRevelees[q.id] ?? 0;
              const attendu = correction?.juryAttendus.find((a) => a.id === q.id)?.attendu;
              return (
                <li key={q.id}>
                  <GlassCard padding='p-4' className='border-ij-border bg-ij-surface'>
                    <p className='text-xs font-bold uppercase tracking-wide text-ij-accent'>
                      Question {index + 1} · {q.membre}
                    </p>
                    <p className='[font-family:Georgia,serif] mt-1 text-[15.5px] font-bold leading-relaxed text-ij-text'>
                      {q.question}
                    </p>
                    <label className='sr-only' htmlFor={`jury-reponse-${q.id}`}>
                      Ta réponse à la question {index + 1}
                    </label>
                    <textarea
                      id={`jury-reponse-${q.id}`}
                      value={copie.reponsesJury[q.id] ?? ''}
                      onChange={(e) =>
                        updateCopie({ reponsesJury: { ...copie.reponsesJury, [q.id]: e.target.value } })
                      }
                      readOnly={submitted}
                      rows={3}
                      placeholder='Ta réponse, en quelques phrases précises…'
                      className='mt-3 w-full rounded-lg border border-ij-border bg-ij-surface px-3 py-2 text-[15px] leading-relaxed text-ij-text placeholder:text-ij-text-subtle focus:border-ij-accent focus:outline-none read-only:bg-ij-bg'
                    />
                    {q.relances.slice(0, revealed).map((relance) => (
                      <p
                        key={relance.slice(0, 48)}
                        className='mt-3 border-l-2 border-ij-accent pl-3 text-sm leading-relaxed text-ij-text'
                      >
                        <span className='font-bold text-ij-accent'>Relance du {q.membre.toLowerCase()} :</span>{' '}
                        {relance}
                      </p>
                    ))}
                    {revealed < q.relances.length && !submitted ? (
                      <button
                        type='button'
                        onClick={() =>
                          updateCopie({
                            relancesRevelees: { ...copie.relancesRevelees, [q.id]: revealed + 1 },
                          })
                        }
                        className='mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-ij-border px-3 py-2 text-sm font-semibold text-ij-text'
                      >
                        <Eye className='size-4' aria-hidden />
                        Révéler la relance {revealed + 1}
                      </button>
                    ) : null}
                    {attendu ? (
                      <p className='mt-3 rounded-lg bg-ij-accent-soft px-3 py-2 text-sm leading-relaxed text-ij-text'>
                        <span className='font-bold text-ij-accent'>Attendu du jury :</span> {attendu}
                      </p>
                    ) : null}
                  </GlassCard>
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}

      <section aria-labelledby={`soumission-${sujet.id}`}>
        <h3 id={`soumission-${sujet.id}`} className='sr-only'>
          Soumission de la copie
        </h3>
        {error ? (
          <p role='alert' className='mb-3 rounded-lg border border-ij-border bg-ij-surface px-4 py-3 text-sm text-ij-text'>
            {error}
          </p>
        ) : null}
        {submitted ? (
          <button
            type='button'
            onClick={handleNewAttempt}
            className='inline-flex min-h-11 items-center gap-2 rounded-lg border border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-text'
          >
            <RotateCcw className='size-4' aria-hidden />
            Reprendre une nouvelle tentative
          </button>
        ) : confirmSubmit ? (
          <div
      data-testid='examen-blanc-timer'
      className='sticky top-2 z-30 flex flex-wrap items-center gap-3 rounded-xl border border-ij-border bg-ij-surface/95 px-4 py-3 shadow-ij-card backdrop-blur'
    >
            <p className='text-sm text-ij-text'>
              Soumettre définitivement cette copie et révéler la grille et le corrigé type ?
            </p>
            <span className='ml-auto flex gap-2'>
              <button
                type='button'
                onClick={() => setConfirmSubmit(false)}
                className='inline-flex min-h-11 items-center rounded-lg border border-ij-border px-4 py-2.5 text-sm font-semibold text-ij-text'
              >
                Continuer à rédiger
              </button>
              <button
                type='button'
                onClick={handleSubmit}
                disabled={submitting}
                className='inline-flex min-h-11 items-center gap-2 rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-ij-bg disabled:cursor-not-allowed disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'
              >
                <Send className='size-4' aria-hidden />
                {submitting ? 'Soumission…' : 'Oui, soumettre'}
              </button>
            </span>
          </div>
        ) : (
          <button
            type='button'
            onClick={() => setConfirmSubmit(true)}
            className='inline-flex min-h-11 items-center gap-2 rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-ij-bg hover:opacity-90'
          >
            <Send className='size-4' aria-hidden />
            Soumettre ma copie et révéler le corrigé
          </button>
        )}
      </section>

      {correction ? (
        <>
          <SessionReturnPanel
            summary={buildExamenBlancReturn({
              wordCount,
              totalPoints,
              autoEvalChecked: correction.autoEvaluation.filter((_, i) => checked[i]).length,
              autoEvalTotal: correction.autoEvaluation.length,
              firstUncheckedAutoEval:
                correction.autoEvaluation.find((_, i) => !checked[i]) ?? null,
            })}
            nextAction={
              correction.autoEvaluation.some((_, i) => !checked[i])
                ? {
                    label: 'Faire l’auto-évaluation guidée',
                    detail: 'Coche uniquement ce que ta copie contient vraiment.',
                    href: `#autoeval-${sujet.id}`,
                  }
                : {
                    label: 'Reprendre une nouvelle tentative',
                    detail: 'À froid, au minuteur, sans relire le corrigé avant.',
                    onClick: handleNewAttempt,
                  }
            }
          />
          <section aria-labelledby={`grille-${sujet.id}`}>
            <h3 id={`grille-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>
              Grille de correction, {totalPoints} points
            </h3>
            {correction.grilleTitre ? (
              <p className='mt-2 rounded-lg border border-ij-border bg-ij-bg px-3 py-2 text-sm font-semibold text-ij-accent'>
                {correction.grilleTitre}
              </p>
            ) : null}
            <ul className='mt-4 space-y-2'>
              {correction.grille.map((g) => (
                <li key={g.critere}>
                  <GlassCard padding='p-4'>
                    <p className='flex items-baseline justify-between gap-3 text-sm font-bold text-ij-text'>
                      <span>{g.critere}</span>
                      <span className='shrink-0 rounded-full bg-ij-accent-soft px-2.5 py-0.5 text-xs font-bold text-ij-accent'>
                        {g.points} pt{g.points > 1 ? 's' : ''}
                      </span>
                    </p>
                    <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>{g.attendu}</p>
                  </GlassCard>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby={`corrige-${sujet.id}`}>
            <h3 id={`corrige-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>
              Corrigé type
            </h3>
            <div className='mt-4 space-y-6'>
              {correction.corrige.map((bloc) => (
                <div key={bloc.titre}>
                  <h4 className='text-sm font-bold uppercase tracking-wide text-ij-accent'>{bloc.titre}</h4>
                  <div className='[font-family:Georgia,serif] mt-2 space-y-3 text-[15.5px] leading-[1.75] text-ij-text'>
                    {bloc.paragraphes.map((p) => (
                      <p key={p.slice(0, 48)}>{p}</p>
                    ))}
                  </div>
                  {bloc.tableau ? (
                    <div className='mt-3 overflow-x-auto rounded-lg border border-ij-border bg-ij-surface'>
                      <table className='w-full border-collapse text-left text-[13px] leading-snug text-ij-text'>
                        <thead>
                          <tr>
                            {bloc.tableau.colonnes.map((c) => (
                              <th
                                key={c}
                                scope='col'
                                className='border-b border-ij-border bg-ij-bg px-3 py-2 align-top font-bold text-ij-accent'
                              >
                                {c}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {bloc.tableau.lignes.map((ligne) => (
                            <tr key={ligne[0]} className='border-b border-ij-border last:border-b-0'>
                              {ligne.map((cellule, i) => (
                                <td key={i} className={i === 0 ? 'px-3 py-2 align-top font-semibold' : 'px-3 py-2 align-top'}>
                                  {cellule}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <section id={`autoeval-${sujet.id}`} aria-labelledby={`autoeval-title-${sujet.id}`} className='scroll-mt-24'>
            <h3 id={`autoeval-title-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>
              Auto-évaluation guidée
            </h3>
            <ul className='mt-3 space-y-2'>
              {correction.autoEvaluation.map((q, i) => (
                <li key={q.slice(0, 48)}>
                  <label className='flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-ij-border bg-ij-surface px-3 py-2.5 text-sm text-ij-text'>
                    <input
                      type='checkbox'
                      checked={Boolean(checked[i])}
                      onChange={(e) => setChecked((prev) => ({ ...prev, [i]: e.target.checked }))}
                      className='mt-0.5 size-5 shrink-0 accent-ij-accent'
                    />
                    <span className={cn(checked[i] && 'text-ij-text-subtle line-through')}>{q}</span>
                  </label>
                </li>
              ))}
            </ul>
            {correction.grilleControleMethode && correction.grilleControleMethode.length > 0 ? (
              <div className='mt-6'>
                <h4 className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>
                  Grille de contrôle de la méthode orale
                </h4>
                <p className='mt-1 text-sm text-ij-text-subtle'>
                  En plus de la grille /20 ci-dessus : coche un par un les 8 points du chapeau introductif et les items
                  critiques du canevas de la fiche de formation.
                </p>
                <ul className='mt-3 space-y-2'>
                  {correction.grilleControleMethode.map((item) => (
                    <li key={item}>
                      <label className='flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-ij-border bg-ij-surface px-3 py-2.5 text-sm text-ij-text'>
                        <input
                          type='checkbox'
                          checked={Boolean(controleChecked[item])}
                          onChange={(e) => setControleChecked((prev) => ({ ...prev, [item]: e.target.checked }))}
                          className='mt-0.5 size-5 shrink-0 accent-ij-accent'
                        />
                        <span className={cn(controleChecked[item] && 'text-ij-text-subtle line-through')}>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {sujet.id.endsWith('ecrit-1') ? (
              <div className='mt-4 rounded-xl border border-ij-border bg-ij-surface px-4 py-3'>
                <p className='text-sm font-bold text-ij-text'>Caler ton niveau sur des copies annotées</p>
                <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>
                  Le même sujet d’épreuve 1 rédigé à trois niveaux (copie faible, copie moyenne, bonne copie), avec
                  annotations : compare ta copie ligne à ligne avant de retenter un sujet.
                </p>
                <a
                  href='/methodologie/copies-annotees'
                  className='mt-2 inline-flex min-h-11 items-center rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-ij-bg'
                >
                  Voir les copies de calibration annotées
                </a>
              </div>
            ) : null}
          </section>
        </>
      ) : null}
    </div>
  );
}

type Props = {
  /** Jeux et sujets transmis par le serveur uniquement si l’accès Premium est autorisé, sans corrigé. */
  jeux: { id: 'jeu-1' | 'jeu-2'; label: string; description: string }[];
  sujets: ExamenBlancSujetPublic[];
};

export function ExamenBlancClient({ jeux, sujets }: Props) {
  const [activeJeu, setActiveJeu] = useState(jeux[0]?.id ?? 'jeu-1');
  const sujetsDuJeu = sujets.filter((s) => s.jeu === activeJeu);
  const [activeId, setActiveId] = useState(sujets[0]?.id ?? '');
  const active = sujetsDuJeu.find((s) => s.id === activeId) ?? sujetsDuJeu[0];

  return (
    <div className='space-y-6'>
      <div className='grid gap-2 sm:grid-cols-2' role='tablist' aria-label='Choisir un jeu de sujets'>
        {jeux.map((jeu) => (
          <button
            key={jeu.id}
            type='button'
            role='tab'
            aria-selected={jeu.id === activeJeu}
            onClick={() => setActiveJeu(jeu.id)}
            className={cn(
              'min-h-11 rounded-xl border px-4 py-3 text-left text-sm font-semibold',
              jeu.id === activeJeu
                ? 'border-ij-accent/50 bg-ij-accent-soft text-ij-text'
                : 'border-ij-border bg-ij-surface text-ij-text-subtle',
            )}
          >
            {jeu.label} — trois épreuves
            <span className='mt-0.5 block text-xs font-normal text-ij-text-subtle'>{jeu.description}</span>
          </button>
        ))}
      </div>
      <div className='grid gap-2 sm:grid-cols-3' role='tablist' aria-label='Choisir une épreuve'>
        {sujetsDuJeu.map((s) => (
          <button
            key={s.id}
            type='button'
            role='tab'
            aria-selected={s.id === active?.id}
            onClick={() => setActiveId(s.id)}
            className={cn(
              'min-h-11 rounded-xl border px-4 py-3 text-left text-sm font-semibold',
              s.id === active?.id
                ? 'border-ij-accent/50 bg-ij-accent-soft text-ij-text'
                : 'border-ij-border bg-ij-surface text-ij-text-subtle',
            )}
          >
            {s.epreuve}
            <span className='mt-0.5 block text-xs font-normal text-ij-text-subtle'>
              {s.juryQuestions ? 'Préparation 40 min · entretien 20 min' : `${s.dureeMinutes / 60} h`} ·
              coefficient {s.coefficient}
            </span>
          </button>
        ))}
      </div>
      {active ? <SujetPanel key={active.id} sujet={active} /> : null}
    </div>
  );
}
