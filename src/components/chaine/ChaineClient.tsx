'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';

import type {
  ChaineCorrigeMaillon,
  ChaineSujetPublic,
  ChaineSujetPublicLibre,
} from '@/data/chaine/chaine-types';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import {
  apercuSuivantLabel,
  boutonReveler,
  boutonSuivant,
  etatMaillon,
  productionLabel,
  questionLabel,
  titreMaillonEnCours,
} from '@/lib/chaine/labels';
import { SEMANTIC_COLORS } from '@/lib/design-tokens';
import { parisDayId } from '@/lib/habit';
import {
  applySessionOutcomes,
  readRetestLedger,
  type RetestOutcome,
  writeRetestLedger,
} from '@/lib/retest';
import { slugifyInfractionName } from '@/utils/infraction-slug';

import { chaineRiseClassName, chaineRiseStyle, chaineScreenClassName } from './chaine-motion';

type Mode = 'guidee' | 'libre';
type Phase = 'question' | 'feedback';

type CorrigeResponse = { correct: boolean | null; corrige: ChaineCorrigeMaillon };

const GREEN = SEMANTIC_COLORS.accent;

function Fil({ total, current, resolvedCount, reduced }: { total: number; current: number; resolvedCount: number; reduced: boolean }) {
  return (
    <div className='mt-4 flex items-start' aria-label='Fil de la chaîne' data-testid='chaine-fil' data-reduced-motion={reduced ? 'true' : 'false'}>
      {Array.from({ length: total }, (_, i) => {
        const etat = etatMaillon(i, current, resolvedCount);
        return (
          <div key={i} className='contents'>
            <div className='w-16 shrink-0 text-center'>
              <div
                data-testid='chaine-node'
                data-etat={etat}
                className='chaine-node-dot mx-auto flex h-[26px] w-[26px] items-center justify-center rounded-full text-[10.5px] font-extrabold'
                style={
                  etat === 'en-cours'
                    ? { background: GREEN, border: `1.5px solid ${GREEN}`, color: '#fff', boxShadow: '0 0 0 4px rgba(27,77,62,.14)' }
                    : etat === 'resolu'
                      ? { background: '#fff', border: `1.5px solid ${GREEN}`, color: GREEN }
                      : { background: '#fff', border: '1.5px solid #d5d5cc', color: '#5f5f64' }
                }
              >
                {etat === 'resolu' ? (
                  <svg viewBox='0 0 24 24' width='13' height='13' aria-hidden='true' focusable='false'>
                    <path
                      className={reduced ? undefined : 'chaine-check-path'}
                      d='M4 12.5 L9.5 18 L20 6.5'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='3'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                ) : (
                  `Q${i + 1}`
                )}
              </div>
              <div
                className='mt-[5px] text-[9.5px] leading-[1.3]'
                style={{
                  color: etat === 'a-venir' ? '#5f5f64' : etat === 'resolu' ? GREEN : '#1a1a1a',
                  fontWeight: etat === 'a-venir' ? 400 : 700,
                }}
              >
                {`Q${i + 1}`}
                <br />
                <span className='text-[8.5px] font-normal'>
                  {etat === 'resolu' ? 'Résolu' : etat === 'en-cours' ? 'En cours' : 'À venir'}
                </span>
              </div>
            </div>
            {i < total - 1 && (
              <div className='mt-[13px] h-[2px] flex-1 overflow-hidden rounded' style={{ background: '#e0e0d8' }}>
                <span
                  data-testid='chaine-segment'
                  data-filled={i < resolvedCount ? 'true' : 'false'}
                  className='chaine-segment-fill h-full'
                  style={{ background: GREEN }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function CheckRow({ children, dim }: { children: React.ReactNode; dim?: boolean }) {
  return (
    <div className='flex gap-[9px] border-b border-ij-border py-[7px] text-[13px] last:border-0'>
      <div
        className='flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[13px] text-white'
        style={{ background: dim ? '#fff' : GREEN, border: dim ? '1.5px solid #ccc' : undefined, color: dim ? 'transparent' : '#fff' }}
      >
        ✓
      </div>
      <div>{children}</div>
    </div>
  );
}

export function ChaineClient({
  sujet,
  mode,
}: {
  sujet: ChaineSujetPublic | ChaineSujetPublicLibre;
  mode: Mode;
}) {
  const total = sujet.maillons.length;
  const [current, setCurrent] = useState(0);
  const [phase, setPhase] = useState<Phase>('question');
  const [choix, setChoix] = useState<number | null>(null);
  const [production, setProduction] = useState('');
  const [corrige, setCorrige] = useState<ChaineCorrigeMaillon | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [autoCoche, setAutoCoche] = useState({ materiel: false, moral: false, legal: false });
  const [erreur, setErreur] = useState<string | null>(null);
  const [termine, setTermine] = useState(false);
  const outcomesRef = useRef<RetestOutcome[]>([]);
  const refaitsRef = useRef<Set<number>>(new Set());
  const sessionRef = useRef(`chaine-${sujet.id}-${Date.now()}`);
  const ledgerDoneRef = useRef(false);
  const reduced = usePrefersReducedMotion();
  const [recaps, setRecaps] = useState<{ qualification: string; article: string }[]>([]);
  const lastRecap = recaps[recaps.length - 1];

  const maillon = sujet.maillons[current];
  const options = 'options' in maillon ? maillon.options : undefined;
  const resolvedCount = termine ? total : current;

  const bilan = useMemo(
    () => outcomesRef.current.map((o) => ({ label: o.label, ok: o.ok, reference: o.reference })),
    [termine], // eslint-disable-line react-hooks/exhaustive-deps
  );

  async function reveler() {
    setErreur(null);
    try {
      const res = await fetch('/api/chaine/corrige', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sujetId: sujet.id,
          maillonIndex: current,
          mode,
          ...(mode === 'guidee' ? { choix } : { production }),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setErreur(data?.error ?? 'Le corrigé est indisponible pour le moment.');
        return;
      }
      const data = (await res.json()) as CorrigeResponse;
      setCorrige(data.corrige);
      setCorrect(data.correct);
      setAutoCoche({ materiel: false, moral: false, legal: false });
      setPhase('feedback');
    } catch {
      setErreur('Le corrigé est indisponible pour le moment.');
    }
  }

  function enregistrer(ok: boolean) {
    if (!corrige) return;
    outcomesRef.current.push({
      itemKey: `chaine:${sujet.id}:${maillon.id}`,
      source: 'chaine',
      pointKey: corrige.pointKey,
      pointLabel: corrige.pointLabel,
      label: corrige.qualification,
      themeLabel: sujet.theme,
      reference: corrige.article,
      ok,
      aided: refaitsRef.current.has(current),
    });
  }

  function terminerChaine() {
    if (!ledgerDoneRef.current) {
      ledgerDoneRef.current = true;
      try {
        const result = applySessionOutcomes(readRetestLedger(), {
          sessionId: sessionRef.current,
          day: parisDayId(),
          outcomes: outcomesRef.current,
        });
        writeRetestLedger(result.ledger);
      } catch {
        /* registre indisponible : la chaîne reste jouable */
      }
    }
    setTermine(true);
  }

  function suivant(ok: boolean) {
    enregistrer(ok);
    if (corrige) {
      setRecaps((prev) => [...prev, { qualification: corrige.qualification, article: corrige.article }]);
    }
    if (current + 1 >= total) {
      terminerChaine();
      return;
    }
    setCurrent(current + 1);
    setPhase('question');
    setChoix(null);
    setProduction('');
    setCorrige(null);
    setCorrect(null);
  }

  function refaire() {
    refaitsRef.current.add(current);
    setPhase('question');
    setProduction('');
    setCorrige(null);
    setCorrect(null);
  }

  if (termine) {
    const reussis = bilan.filter((b) => b.ok).length;
    return (
      <div data-testid='chaine-client' data-reduced-motion={reduced ? 'true' : 'false'} className={chaineScreenClassName(reduced)}>
        <h1 className='font-serif text-[26px] font-semibold leading-[1.05]'>Chaîne terminée.</h1>
        <p className='mt-[6px] text-[13px] leading-[1.45] text-ij-text-muted'>
          {reussis} / {total} maillons réussis sans aide au premier passage. Les maillons ratés sont
          marqués « à re-tester » dans ton registre d’erreurs : ils ne passeront « corrigés » qu’à un
          re-test un autre jour.
        </p>
        <div
          className={`mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px] ${chaineRiseClassName(reduced)}`}
          style={chaineRiseStyle(0, reduced)}
        >
          <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
            Bilan de la chaîne
          </div>
          {bilan.map((b, i) => (
            <div key={i} className='border-b border-ij-border py-2 text-[13px] last:border-0'>
              <b>
                Q{i + 1} — {b.label}
              </b>{' '}
              <span className='text-ij-text-subtle'>
                · {b.reference} · {b.ok ? 'réussi' : 'à re-tester'}
              </span>
            </div>
          ))}
        </div>
        <Link
          href={mode === 'guidee' ? '/entrainement/chaine' : '/entrainement/chaine-libre'}
          className='mt-3 block rounded-xl p-[13px] text-center text-[14px] font-bold text-white'
          style={{ background: GREEN }}
        >
          Choisir un autre sujet
        </Link>
      </div>
    );
  }

  const autoTotal = [autoCoche.materiel, autoCoche.moral, autoCoche.legal].filter(Boolean).length;

  return (
    <div data-testid='chaine-client' data-reduced-motion={reduced ? 'true' : 'false'}>
      <div className='flex items-center justify-between'>
        <div className='text-[11px] font-extrabold tracking-[0.08em]' style={{ color: GREEN }}>
          EXAMENOPJ.FR
        </div>
        <div className='rounded-full border border-ij-border bg-ij-surface px-2 py-[5px] text-[11px]'>
          {mode === 'guidee' ? 'Direction A · Guidée' : 'Direction B · Production libre'}
        </div>
      </div>
      <h1 className='mt-[14px] font-serif text-[26px] font-semibold leading-[1.05]'>
        {phase === 'feedback' && mode === 'libre'
          ? `Corrigé de Q${current + 1}. Auto-coche.`
          : phase === 'feedback'
            ? `Q${current + 1} : ${correct ? 'juste.' : 'pas tout à fait.'}`
            : titreMaillonEnCours(current, total)}
      </h1>
      {phase === 'question' && (
        <p className='mt-[6px] text-[13px] leading-[1.45] text-ij-text-muted'>
          {mode === 'guidee'
            ? 'Un fait après l’autre. Tu qualifies, tu avances.'
            : 'Pas de QCM. Tu produis, puis tu te corriges jalon par jalon.'}
        </p>
      )}
      <Fil total={total} current={phase === 'feedback' ? current + 1 : current} resolvedCount={phase === 'feedback' ? current + 1 : current} reduced={reduced} />

      {phase === 'question' && (
        <div key={`q-${current}`} data-testid='chaine-screen' data-phase='question' className={chaineScreenClassName(reduced)}>
          {lastRecap && (
            <div
              data-testid='chaine-recap'
              className={`mt-3 flex items-center gap-[9px] rounded-xl border border-ij-border bg-ij-bg p-[10px_12px] text-[12.5px] ${chaineRiseClassName(reduced)}`}
              style={chaineRiseStyle(0, reduced)}
            >
              <span
                className='flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[13px] text-white'
                style={{ background: GREEN }}
                aria-hidden='true'
              >
                ✓
              </span>
              <span>
                <b>{`Q${recaps.length} — ${lastRecap.qualification}`}</b>
                <span className='text-ij-text-subtle'> · {lastRecap.article}</span>
              </span>
            </div>
          )}
          <div
            className={`mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px] ${chaineRiseClassName(reduced)}`}
            style={chaineRiseStyle(lastRecap ? 1 : 0, reduced)}
          >
            <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
              {`Fait ${current + 1}`}
            </div>
            <p className='text-[13.5px] leading-[1.55]'>{maillon.faits}</p>
          </div>

          {mode === 'guidee' && current === 0 && maillon.exemple && (
            <div className='mt-3 rounded-2xl border border-ij-border bg-ij-bg p-[14px]'>
              <div className='mb-1 flex items-center justify-between'>
                <div className='text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
                  Exemple travaillé · Q1
                </div>
                <div
                  className='rounded-full px-[9px] py-[3px] text-[10px] font-extrabold'
                  style={{ border: `1.5px solid ${GREEN}`, color: GREEN }}
                >
                  Résolu ✓
                </div>
              </div>
              {maillon.exemple.materiel && (
                <CheckRow>
                  <b>Matériel</b> — {maillon.exemple.materiel}
                </CheckRow>
              )}
              {maillon.exemple.moral && (
                <CheckRow>
                  <b>Moral</b> — {maillon.exemple.moral}
                </CheckRow>
              )}
              <p className='mt-[6px] text-left text-[13.5px] leading-[1.5] text-ij-text-subtle'>
                Éléments donnés, avec leur justification. Reste le légal : la qualification.
              </p>
            </div>
          )}

          {mode === 'guidee' ? (
            <div className='mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px]'>
              <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
                {questionLabel(current)}
              </div>
              {(options ?? []).map((opt, i) => (
                <button
                  key={i}
                  type='button'
                  onClick={() => setChoix(i)}
                  className='chaine-opt mt-2 flex w-full items-center gap-[9px] rounded-xl border bg-ij-surface p-[11px_12px] text-left text-[13.5px]'
                  style={
                    choix === i
                      ? { border: `2px solid ${GREEN}`, fontWeight: 700 }
                      : { border: '1px solid #e2e2dc' }
                  }
                >
                  <span
                    className='chaine-radio h-[18px] w-[18px] shrink-0 rounded-full'
                    style={{
                      border: `2px solid ${choix === i ? GREEN : '#ccc'}`,
                      background: choix === i ? GREEN : '#fff',
                      boxShadow: choix === i ? 'inset 0 0 0 3px #fff' : undefined,
                    }}
                  />
                  {opt}
                </button>
              ))}
              <p className='mt-2 text-center text-[13.5px] leading-[1.5] text-ij-text-subtle'>
                Des voisines plausibles — un seul fait, une seule qualification ici.
              </p>
            </div>
          ) : (
            <>
              <div className='mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px]'>
                <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
                  {productionLabel(current)}
                </div>
                <input
                  value={production}
                  onChange={(e) => setProduction(e.target.value)}
                  placeholder='Ta qualification, en toutes lettres'
                  className='mt-2 w-full rounded-[10px] border-[1.5px] border-ij-border-medium bg-ij-surface p-3 text-[14px]'
                />
                <p className='mt-2 text-left text-[13.5px] leading-[1.5] text-ij-text-subtle'>
                  Un champ court par fait. Pas de pavé : qualification + article, de tête.
                </p>
              </div>
              <div className='mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px]'>
                <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
                  Avant de révéler
                </div>
                <CheckRow dim>J’ai l’élément <b>matériel</b> en tête</CheckRow>
                <CheckRow dim>J’ai l’élément <b>moral</b></CheckRow>
                <CheckRow dim>Je sais faire ma phrase <b>PRQC</b></CheckRow>
              </div>
            </>
          )}

          {erreur && <p className='mt-2 text-[12.5px] text-ij-danger'>{erreur}</p>}
          <button
            type='button'
            disabled={mode === 'guidee' ? choix === null : production.trim().length < 3}
            onClick={reveler}
            className='chaine-btn mt-3 w-full rounded-xl p-[13px] text-[14px] font-bold text-white disabled:opacity-40'
            style={{ background: GREEN }}
          >
            {mode === 'guidee' ? 'Valider ce maillon →' : boutonReveler(current)}
          </button>
        </div>
      )}

      {phase === 'feedback' && corrige && (
        <div key={`f-${current}`} data-testid='chaine-screen' data-phase='feedback' className={chaineScreenClassName(reduced)}>
          <div
            data-testid='chaine-feedback'
            className={`mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px] ${chaineRiseClassName(reduced)}`}
            style={{ borderLeft: `4px solid ${GREEN}`, ...chaineRiseStyle(0, reduced) }}
          >
            <div className='text-[14px] font-extrabold' style={{ color: GREEN }}>
              {mode === 'guidee' ? `${correct ? '✓' : '✗'} ${corrige.qualification}` : corrige.qualification}
            </div>
            <p className='mt-[6px] text-[13px] leading-[1.55]'>
              <b>{corrige.article}</b> — {corrige.materiel}
            </p>
            <div
              data-testid='chaine-piege'
              className={`mt-2 rounded-[10px] bg-ij-bg p-[10px] text-[12.5px] leading-[1.55] ${chaineRiseClassName(reduced)}`}
              style={chaineRiseStyle(1, reduced)}
            >
              <span className='mb-[3px] block text-[10px] font-extrabold uppercase tracking-[0.1em]' style={{ color: GREEN }}>
                Piège écarté — {corrige.distracteurPrincipal}
              </span>
              {corrige.refutation}
            </div>
            <div
              data-testid='chaine-prqc'
              className={`mt-2 rounded-[10px] bg-ij-bg p-[10px] text-[12.5px] leading-[1.6] ${chaineRiseClassName(reduced)}`}
              style={chaineRiseStyle(2, reduced)}
            >
              <b style={{ color: GREEN }}>PRQC —</b> {corrige.prqc}
            </div>
            {corrige.fiche && (
              <div className='mt-2 flex items-center justify-between border-t border-ij-border pt-2 text-[12.5px]'>
                <span className='text-ij-text-subtle'>La peine ? Dans la fiche :</span>
                <Link
                  href={`/infractions/${slugifyInfractionName(corrige.fiche)}`}
                  className='font-extrabold'
                  style={{ color: GREEN }}
                >
                  Voir la fiche →
                </Link>
              </div>
            )}
          </div>

          {mode === 'guidee' ? (
            <div
              data-testid='chaine-elements'
              className={`mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px] ${chaineRiseClassName(reduced)}`}
              style={chaineRiseStyle(3, reduced)}
            >
              <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
                Éléments à retenir
              </div>
              <CheckRow><b>Matériel</b>&nbsp;— {corrige.materiel}</CheckRow>
              <CheckRow><b>Moral</b>&nbsp;— {corrige.moral}</CheckRow>
              <CheckRow><b>Légal</b>&nbsp;— phrase PRQC complète</CheckRow>
            </div>
          ) : (
            <div
              data-testid='chaine-elements'
              className={`mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px] ${chaineRiseClassName(reduced)}`}
              style={chaineRiseStyle(3, reduced)}
            >
              <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
                Ton auto-contrôle
              </div>
              {(
                [
                  ['materiel', 'Matériel', corrige.materiel],
                  ['moral', 'Moral', corrige.moral],
                  ['legal', 'Légal / PRQC', corrige.prqc],
                ] as const
              ).map(([key, label, texte]) => (
                <button
                  key={key}
                  type='button'
                  onClick={() => setAutoCoche((s) => ({ ...s, [key]: !s[key] }))}
                  className='flex w-full gap-[9px] border-b border-ij-border py-[7px] text-left text-[13px] last:border-0'
                >
                  <span
                    className='flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[13px]'
                    style={
                      autoCoche[key]
                        ? { background: GREEN, color: '#fff' }
                        : { background: '#fff', border: '1.5px solid #ccc', color: 'transparent' }
                    }
                  >
                    ✓
                  </span>
                  <span>
                    <b>{label}</b> — {texte}
                  </span>
                </button>
              ))}
              <p className='mt-2 border-t border-ij-border pt-[10px] text-[13.5px]'>
                <b>
                  {autoTotal} / 3 éléments acquis.
                </b>{' '}
                Coche seulement ce que tu avais vraiment.
              </p>
            </div>
          )}

          {current + 1 < total && (
            <div
              className={`mt-3 rounded-2xl border border-ij-border bg-ij-surface p-[14px] ${chaineRiseClassName(reduced)}`}
              style={chaineRiseStyle(4, reduced)}
            >
              <div className='mb-[7px] text-[10px] font-extrabold uppercase tracking-[0.12em]' style={{ color: GREEN }}>
                {apercuSuivantLabel(current + 1)}
              </div>
              <p className='text-[13.5px] leading-[1.55]'>{sujet.maillons[current + 1].faits}</p>
            </div>
          )}

          {mode === 'guidee' ? (
            <button
              type='button'
              onClick={() => suivant(correct === true)}
              className='chaine-btn mt-3 w-full rounded-xl p-[13px] text-[14px] font-bold text-white'
              style={{ background: GREEN }}
            >
              {current + 1 < total ? boutonSuivant(current + 1) : 'Voir le bilan →'}
            </button>
          ) : (
            <>
              <button
                type='button'
                onClick={() => suivant(autoTotal === 3)}
                className='mt-3 w-full rounded-xl p-[13px] text-[14px] font-bold text-white'
                style={{ background: GREEN }}
              >
                {current + 1 < total ? `Continuer vers Q${current + 2} →` : 'Voir le bilan →'}
              </button>
              <button
                type='button'
                onClick={refaire}
                className='mt-2 w-full rounded-xl border bg-ij-surface p-[13px] text-[14px] font-bold'
                style={{ borderColor: GREEN, color: GREEN }}
              >
                Refaire ce jalon
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
