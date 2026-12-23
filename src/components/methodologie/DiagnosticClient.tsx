'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Timer, XCircle } from 'lucide-react';

import { GlassCard } from '@/components/ui/GlassCard';
import {
  DIAGNOSTIC_MINI_ARTICULATION,
  DIAGNOSTIC_MINI_SUJET_E1,
  etapeRecommandee,
  type ProfilDiagnostic,
  recommandationsDiagnostic,
} from '@/features/methodologie/data';
import {
  appendDiagnosticEntry,
  DIAGNOSTIC_HISTORY_STORAGE_KEY,
  diagnosticEvolution,
  type DiagnosticHistoryEntry,
  parseDiagnosticHistoryPayload,
} from '@/features/methodologie/diagnostic-history';
import type { MethodeAnswerFeedback, MethodeQuestionDTO } from '@/features/methodologie/diagnostic-types';
import { parisDayId } from '@/lib/habit';
import { cn } from '@/utils/cn';

type Phase = 'intro' | 'e1' | 'articulation' | 'qcm' | 'resultat';

function useCountdown(active: boolean, dureeMin: number) {
  const [restant, setRestant] = useState(dureeMin * 60);
  useEffect(() => {
    if (!active) return;
    setRestant(dureeMin * 60);
    const t = setInterval(() => setRestant((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(t);
  }, [active, dureeMin]);
  return { restant, expire: restant === 0 };
}

function formatTemps(secondes: number) {
  const m = Math.floor(secondes / 60);
  const s = secondes % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function PartieRedaction({
  titre,
  enonce,
  consigne,
  dureeMin,
  attendus,
  actif,
  onTermine,
}: {
  titre: string;
  enonce: string;
  consigne: string;
  dureeMin: number;
  attendus: readonly string[];
  actif: boolean;
  onTermine: (score: number, dansLesTemps: boolean) => void;
}) {
  const { restant, expire } = useCountdown(actif, dureeMin);
  const [texte, setTexte] = useState('');
  const [revele, setRevele] = useState(false);
  const [coches, setCoches] = useState<Record<number, boolean>>({});
  const dansLesTempsRef = useRef(true);
  useEffect(() => {
    if (expire) dansLesTempsRef.current = false;
  }, [expire]);

  const score = attendus.filter((_, i) => coches[i]).length / attendus.length;

  return (
    <GlassCard className='p-5 md:p-6' padding='p-0'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h2 className='font-display text-xl font-bold text-ij-text'>{titre}</h2>
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-ij-mono text-sm font-bold',
            expire ? 'bg-ij-danger/15 text-ij-danger' : 'bg-ij-accent-soft text-ij-accent',
          )}
          aria-live='polite'
        >
          <Timer className='size-4' aria-hidden /> {formatTemps(restant)}
        </span>
      </div>
      <p className='mt-4 whitespace-pre-line text-sm leading-relaxed text-ij-text'>{enonce}</p>
      <p className='mt-2 text-sm font-medium text-ij-text-muted'>{consigne}</p>
      <label className='mt-4 block text-sm font-semibold text-ij-text' htmlFor={titre}>
        Ta rédaction
      </label>
      <textarea
        id={titre}
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
        disabled={revele}
        rows={10}
        className='mt-2 w-full rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm leading-relaxed text-ij-text focus:border-ij-accent focus:outline-none disabled:opacity-70'
        placeholder='Écris ici, au brouillon comme au propre : le temps tourne.'
      />
      {!revele ? (
        <button
          type='button'
          onClick={() => setRevele(true)}
          className='mt-4 inline-flex min-h-12 items-center rounded-xl bg-ij-accent px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90'
        >
          Terminé — voir les attendus et me noter
        </button>
      ) : (
        <div className='mt-5'>
          <p className='text-sm font-semibold text-ij-text'>
            Auto-notation guidée — coche uniquement ce qui est réellement écrit dans ta copie (aucun point pour « su mais non
            écrit ») :
          </p>
          <ul className='mt-3 space-y-2'>
            {attendus.map((a, i) => (
              <li key={a}>
                <label className='flex cursor-pointer items-start gap-3 rounded-lg bg-ij-surface-2 px-3 py-2 text-sm leading-relaxed text-ij-text'>
                  <input
                    type='checkbox'
                    checked={!!coches[i]}
                    onChange={(e) => setCoches((prev) => ({ ...prev, [i]: e.target.checked }))}
                    className='mt-0.5 size-4 shrink-0 accent-[#1b4d3e]'
                  />
                  <span>{a}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className='mt-3 text-sm text-ij-text-muted'>
            {expire
              ? 'Temps écoulé avant la fin : l’axe « temps » en tiendra compte dans ton profil.'
              : 'Terminé dans le temps imparti.'}
          </p>
          <button
            type='button'
            onClick={() => onTermine(score, dansLesTempsRef.current)}
            className='mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-ij-accent px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90'
          >
            Valider cette partie <ArrowRight className='size-4' aria-hidden />
          </button>
        </div>
      )}
    </GlassCard>
  );
}

function PartieQcm({ onTermine }: { onTermine: (score: number) => void }) {
  const [questions, setQuestions] = useState<MethodeQuestionDTO[] | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<MethodeAnswerFeedback | null>(null);
  const [bonnes, setBonnes] = useState(0);
  const [enCours, setEnCours] = useState(false);

  useEffect(() => {
    let annule = false;
    fetch('/api/methodologie/diagnostic')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('load'))))
      .then((data: { questions: MethodeQuestionDTO[] }) => {
        if (!annule) setQuestions(data.questions);
      })
      .catch(() => {
        if (!annule) setErreur('Le QCM de méthode n’a pas pu être chargé. Vérifie ta connexion puis recharge la page.');
      });
    return () => {
      annule = true;
    };
  }, []);

  const repondre = useCallback(
    async (answerId: string) => {
      if (!questions || feedback || enCours) return;
      setEnCours(true);
      try {
        const r = await fetch('/api/methodologie/diagnostic', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questionId: questions[index].id, answerId }),
        });
        if (!r.ok) throw new Error('grade');
        const fb = (await r.json()) as MethodeAnswerFeedback;
        setFeedback(fb);
        if (fb.isCorrect) setBonnes((b) => b + 1);
      } catch {
        setErreur('La correction n’a pas pu être récupérée. Réessaie.');
      } finally {
        setEnCours(false);
      }
    },
    [questions, feedback, enCours, index],
  );

  if (erreur) {
    return (
      <GlassCard className='p-5' padding='p-0'>
        <p className='text-sm text-ij-danger'>{erreur}</p>
      </GlassCard>
    );
  }
  if (!questions) {
    return (
      <GlassCard className='p-5' padding='p-0'>
        <p className='text-sm text-ij-text-muted'>Chargement du QCM de méthode…</p>
      </GlassCard>
    );
  }

  const question = questions[index];
  const derniere = index === questions.length - 1;

  return (
    <GlassCard className='p-5 md:p-6' padding='p-0'>
      <h2 className='font-display text-xl font-bold text-ij-text'>QCM méthode — les réflexes de la formation</h2>
      <p className='mt-1 text-sm text-ij-text-muted'>
        Question {index + 1} / {questions.length} · Tu as la correction juste après chaque réponse.
      </p>
      <p className='mt-4 font-medium text-ij-text'>{question.text}</p>
      <div className='mt-4 space-y-2'>
        {question.options.map((o) => (
          <button
            key={o.id}
            type='button'
            disabled={!!feedback || enCours}
            onClick={() => repondre(o.id)}
            className={cn(
              'flex min-h-12 w-full items-center rounded-xl border px-4 py-3 text-left text-sm transition-colors',
              feedback && o.id === feedback.correctId
                ? 'border-ij-success/50 bg-ij-accent-soft font-semibold text-ij-text'
                : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50',
              'disabled:cursor-default',
            )}
          >
            {o.text}
          </button>
        ))}
      </div>
      {feedback ? (
        <div className='mt-4 rounded-xl bg-ij-surface-2 px-4 py-3 text-sm leading-relaxed'>
          <p className='flex items-center gap-2 font-semibold text-ij-text'>
            {feedback.isCorrect ? (
              <>
                <CheckCircle2 className='size-4 text-ij-accent' aria-hidden /> Bonne réponse
              </>
            ) : (
              <>
                <XCircle className='size-4 text-ij-danger' aria-hidden /> Pas encore — voici le réflexe attendu
              </>
            )}
          </p>
          <p className='mt-1 text-ij-text-muted'>{feedback.explanation}</p>
          <button
            type='button'
            onClick={() => {
              if (derniere) {
                onTermine(bonnes / questions.length);
              } else {
                setFeedback(null);
                setIndex((i) => i + 1);
              }
            }}
            className='mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
          >
            {derniere ? 'Voir mon profil' : 'Question suivante'} <ArrowRight className='size-4' aria-hidden />
          </button>
        </div>
      ) : null}
    </GlassCard>
  );
}

function BarreProfil({ label, part }: { label: string; part: number }) {
  return (
    <div>
      <div className='flex items-baseline justify-between'>
        <span className='text-sm font-semibold text-ij-text'>{label}</span>
        <span className='font-ij-mono text-sm font-bold text-ij-accent'>{Math.round(part * 100)} %</span>
      </div>
      <div className='mt-1 h-2.5 overflow-hidden rounded-full bg-ij-surface-2' role='progressbar' aria-valuenow={Math.round(part * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className='h-full rounded-full bg-ij-accent' style={{ width: `${Math.round(part * 100)}%` }} />
      </div>
    </div>
  );
}

function HistoriqueDiagnostic({ entries }: { entries: DiagnosticHistoryEntry[] }) {
  if (entries.length === 0) return null;
  const evolution = diagnosticEvolution(entries);
  const formatDelta = (d: number) => `${d > 0 ? '+' : ''}${Math.round(d * 100)} pts`;
  return (
    <GlassCard className='p-5 md:p-6' padding='p-0'>
      <h2 className='font-display text-xl font-bold text-ij-text'>Historique de tes diagnostics — sur cet appareil</h2>
      <p className='mt-1 text-sm text-ij-text-muted'>
        Conservé uniquement dans ce navigateur (aucun envoi au compte) : si tu changes d’appareil ou effaces les données du
        site, cet historique disparaît.
      </p>
      <ul className='mt-4 space-y-2'>
        {[...entries].reverse().map((e) => (
          <li
            key={e.completedAt}
            className='flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-ij-surface-2 px-3 py-2 text-sm text-ij-text'
          >
            <span className='font-semibold'>{e.parisDay}</span>
            <span className='text-ij-text-muted'>
              Connaissances {Math.round(e.profil.connaissances * 100)} % · Méthode {Math.round(e.profil.methode * 100)} % ·
              Temps {Math.round(e.profil.temps * 100)} % · Entrée étape {e.etapeRecommandee}
            </span>
          </li>
        ))}
      </ul>
      {evolution ? (
        <p className='mt-4 rounded-xl bg-ij-accent-soft px-4 py-3 text-sm leading-relaxed text-ij-text'>
          <strong>Évolution entre ton premier et ton dernier diagnostic ({evolution.count} enregistrés) :</strong>{' '}
          connaissances {formatDelta(evolution.delta.connaissances)}, méthode {formatDelta(evolution.delta.methode)}, temps{' '}
          {formatDelta(evolution.delta.temps)}. Cette comparaison repose sur tes auto-notations : elle vaut ce que vaut ton honnêteté quand tu te notes.
        </p>
      ) : (
        <p className='mt-4 text-sm text-ij-text-muted'>
          Refais un diagnostic plus tard pour voir ton évolution : un seul résultat ne fait pas une tendance.
        </p>
      )}
    </GlassCard>
  );
}

export function DiagnosticClient() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [scoreE1, setScoreE1] = useState(0);
  const [scoreArticulation, setScoreArticulation] = useState(0);
  const [finiATemps, setFiniATemps] = useState(true);
  const [scoreQcm, setScoreQcm] = useState(0);
  const [history, setHistory] = useState<DiagnosticHistoryEntry[]>([]);
  const savedRef = useRef(false);

  useEffect(() => {
    setHistory(parseDiagnosticHistoryPayload(localStorage.getItem(DIAGNOSTIC_HISTORY_STORAGE_KEY)).entries);
  }, []);

  const profil: ProfilDiagnostic = {
    connaissances: scoreE1,
    methode: scoreArticulation,
    temps: Math.min(scoreQcm, finiATemps ? 1 : 0.5),
  };
  const recommandation = etapeRecommandee(profil);

  // Persistance locale (sur cet appareil uniquement) du résultat réel,
  // une seule fois par diagnostic terminé.
  useEffect(() => {
    if (phase !== 'resultat' || savedRef.current) return;
    savedRef.current = true;
    const now = new Date();
    const entry: DiagnosticHistoryEntry = {
      completedAt: now.toISOString(),
      parisDay: parisDayId(now),
      profil,
      etapeRecommandee: recommandation.numero,
    };
    setHistory((prev) => {
      const next = appendDiagnosticEntry(prev, entry);
      try {
        localStorage.setItem(DIAGNOSTIC_HISTORY_STORAGE_KEY, JSON.stringify({ v: 1, entries: next }));
      } catch {
        // Stockage indisponible (navigation privée…) : le profil reste affiché, sans historique.
      }
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <div className='space-y-6'>
      {phase === 'intro' ? (
        <GlassCard className='p-5 md:p-6' padding='p-0'>
          <h2 className='font-display text-xl font-bold text-ij-text'>30 minutes pour savoir d’où tu pars</h2>
          <ol className='mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
            <li>
              <strong className='text-ij-text'>Mini-sujet épreuve 1</strong> — un fait à qualifier en PRQC, 15 minutes.
            </li>
            <li>
              <strong className='text-ij-text'>Mini-articulation</strong> — 5 cartouches à rédiger, 15 minutes.
            </li>
            <li>
              <strong className='text-ij-text'>QCM méthode</strong> — 6 questions sur les réflexes (temps, repli, jour J, notation),
              corrigées côté serveur.
            </li>
          </ol>
          <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
            Tu te notes toi-même sur les deux rédactions, à partir des attendus affichés après coup : il n’y a pas de correction automatique de texte libre en accès gratuit. C’est la limite de ce diagnostic — et c’est pour ça que les grilles existent. Prépare papier et minuteur si tu veux te mettre en conditions réelles.
          </p>
          <button
            type='button'
            onClick={() => setPhase('e1')}
            className='mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-ij-accent px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90'
          >
            Lancer le diagnostic <ArrowRight className='size-4' aria-hidden />
          </button>
        </GlassCard>
      ) : null}

      {phase === 'e1' ? (
        <PartieRedaction
          titre={DIAGNOSTIC_MINI_SUJET_E1.titre}
          enonce={DIAGNOSTIC_MINI_SUJET_E1.enonce}
          consigne={DIAGNOSTIC_MINI_SUJET_E1.consigne}
          dureeMin={DIAGNOSTIC_MINI_SUJET_E1.dureeMin}
          attendus={DIAGNOSTIC_MINI_SUJET_E1.attendus}
          actif
          onTermine={(score, dansLesTemps) => {
            setScoreE1(score);
            setFiniATemps((prev) => prev && dansLesTemps);
            setPhase('articulation');
          }}
        />
      ) : null}

      {phase === 'articulation' ? (
        <PartieRedaction
          titre={DIAGNOSTIC_MINI_ARTICULATION.titre}
          enonce={DIAGNOSTIC_MINI_ARTICULATION.enonce}
          consigne={DIAGNOSTIC_MINI_ARTICULATION.consigne}
          dureeMin={DIAGNOSTIC_MINI_ARTICULATION.dureeMin}
          attendus={DIAGNOSTIC_MINI_ARTICULATION.attendus}
          actif
          onTermine={(score, dansLesTemps) => {
            setScoreArticulation(score);
            setFiniATemps((prev) => prev && dansLesTemps);
            setPhase('qcm');
          }}
        />
      ) : null}

      {phase === 'qcm' ? (
        <PartieQcm
          onTermine={(score) => {
            setScoreQcm(score);
            setPhase('resultat');
          }}
        />
      ) : null}

      {phase === 'resultat' ? (
        <GlassCard className='p-5 md:p-6' padding='p-0'>
          <h2 className='font-display text-xl font-bold text-ij-text'>Ton profil d’entrée</h2>
          <div className='mt-5 space-y-4'>
            <BarreProfil label='Connaissances (mini-sujet épreuve 1)' part={profil.connaissances} />
            <BarreProfil label='Méthode (mini-articulation)' part={profil.methode} />
            <BarreProfil label='Réflexes méthode (QCM)' part={scoreQcm} />
            <div>
              <div className='flex items-baseline justify-between'>
                <span className='text-sm font-semibold text-ij-text'>Délais des rédactions</span>
                <span className='font-ij-mono text-sm font-bold text-ij-accent'>{finiATemps ? 'Tenus' : 'Non tenus'}</span>
              </div>
              <p className='mt-1 text-sm text-ij-text-muted'>
                {finiATemps
                  ? 'Les deux rédactions ont été terminées dans le temps imparti.'
                  : 'Au moins une rédaction a dépassé le temps imparti.'}
              </p>
            </div>
          </div>
          <p className='mt-3 text-xs leading-relaxed text-ij-text-muted'>
            QCM et délais sont affichés séparément : le QCM mesure les réflexes de méthode, les délais disent seulement si tu as
            fini à temps. L’axe « Temps » conservé dans l’historique ci-dessous combine les deux (score du QCM, plafonné à 50 % si
            un délai n’a pas été tenu).
          </p>
          <p className='mt-5 rounded-xl bg-ij-accent-soft px-4 py-3 text-sm leading-relaxed text-ij-text'>
            <strong>Étape d’entrée recommandée : {recommandation.numero}.</strong> {recommandation.message}
          </p>
          <div className='mt-5 overflow-x-auto'>
            <table className='w-full border-collapse text-left text-sm'>
              <caption className='pb-2 text-left font-display text-base font-bold text-ij-text'>Quoi faire, axe par axe</caption>
              <thead>
                <tr className='border-b border-ij-border text-ij-text-muted'>
                  <th scope='col' className='py-2 pr-3 font-semibold'>Axe</th>
                  <th scope='col' className='py-2 pr-3 font-semibold'>Score</th>
                  <th scope='col' className='py-2 font-semibold'>Action concrète</th>
                </tr>
              </thead>
              <tbody>
                {recommandationsDiagnostic(profil, { scoreQcm, finiATemps }).map((r) => (
                  <tr key={r.axe} className='border-b border-ij-border/60 align-top'>
                    <th scope='row' className='py-2 pr-3 font-semibold text-ij-text'>{r.axe}</th>
                    <td className='py-2 pr-3 font-ij-mono font-bold text-ij-accent'>{r.score}</td>
                    <td className='py-2 text-ij-text'>
                      {r.action}{' '}
                      <Link href={r.href} className='font-semibold text-ij-accent underline underline-offset-4'>
                        {r.cta}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='mt-5 flex flex-wrap gap-3'>
            <Link
              href='/methodologie/parcours'
              className='inline-flex min-h-12 items-center gap-2 rounded-xl bg-ij-accent px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90'
            >
              Voir le parcours <ArrowRight className='size-4' aria-hidden />
            </Link>
            <Link
              href='/methodologie/erreurs'
              className='inline-flex min-h-12 items-center rounded-xl border border-ij-border bg-ij-surface px-5 py-3 text-sm font-semibold text-ij-text transition-colors hover:border-ij-accent/50'
            >
              Travailler mes familles d’erreurs
            </Link>
          </div>
          <p className='mt-4 text-xs leading-relaxed text-ij-text-muted'>
            Profil indicatif, construit sur tes auto-notations : il vaut ce que vaut ton honnêteté quand tu te notes. Ce résultat est
            conservé sur cet appareil uniquement (historique ci-dessous), rien n’est envoyé à ton compte.
          </p>
        </GlassCard>
      ) : null}

      <HistoriqueDiagnostic entries={history} />
    </div>
  );
}
