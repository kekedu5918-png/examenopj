'use client';

import { type ReactNode,useEffect, useState } from 'react';

import type { CopieCalibration, CopieCompleteE2, CritereGrille } from '@/data/methodo/methodo-types';
import { FAMILLE_LABELS } from '@/data/methodo/methodo-types';

/**
 * Déblocage client du Premium de `/methodologie/copies-annotees`
 * (lot cap-9-2).
 *
 * La page est en ISR : son HTML public contient les sujets, l'aperçu
 * gratuit et les verrous (enfants de ces composants), identiques pour
 * tous. Le contenu Premium est demandé une seule fois à
 * `/api/premium/copies-annotees` (`private, no-store`, accès vérifié
 * côté serveur) ; s'il arrive, il remplace les verrous. En 403 ou en
 * échec réseau, les verrous restent. Les données vivent dans des
 * modules `server-only` : rien n'est importé ici à part les types et
 * les libellés publics des familles d'erreurs.
 *
 * Les rendus ci-dessous reprennent à l'identique la présentation des
 * sections serveur de `MethodoSections.tsx` (mêmes classes, mêmes
 * textes d'interface) pour que le contenu débloqué soit
 * indiscernable de l'ancien rendu serveur.
 */

const SERIF = '[font-family:Georgia,serif]';

type SectionCopieModele = {
  id: string;
  titre: string;
  bareme: string;
  annotation: string;
  paragraphes: string[];
};

type CopiesAnnoteesPayload = {
  copieModeleSuite: SectionCopieModele[];
  copieModeleNotation: CritereGrille[];
  copiesCalibrationE1: CopieCalibration[];
  copiesCalibrationE2: CopieCalibration[];
  copieCompleteE2: CopieCompleteE2;
  etiquetteCopies: string;
};

let payloadPromise: Promise<CopiesAnnoteesPayload | null> | null = null;

function loadPayload(): Promise<CopiesAnnoteesPayload | null> {
  if (!payloadPromise) {
    payloadPromise = fetch('/api/premium/copies-annotees', {
      cache: 'no-store',
      credentials: 'same-origin',
    })
      .then((res) => (res.ok ? (res.json() as Promise<CopiesAnnoteesPayload>) : null))
      .catch(() => null);
  }
  return payloadPromise;
}

function useCopiesPayload(): CopiesAnnoteesPayload | null {
  const [payload, setPayload] = useState<CopiesAnnoteesPayload | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadPayload().then((data) => {
      if (!cancelled && data) setPayload(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return payload;
}

function CopieCard({ copie, etiquette }: { copie: CopieCalibration; etiquette: string }) {
  const niveauLabel = { faible: 'Copie faible', moyenne: 'Copie moyenne', bonne: 'Bonne copie' }[copie.niveau];
  return (
    <article className='rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
      <div className='flex flex-wrap items-baseline justify-between gap-2'>
        <h4 className={`${SERIF} text-lg font-bold text-[#111113]`}>{niveauLabel}</h4>
        <span className='rounded-full bg-[#e8efe9] px-2.5 py-1 text-sm font-bold text-[#1b4d3e]'>
          {String(copie.noteIndicative).replace('.', ',')}/20
        </span>
      </div>
      <p className='mt-1 text-xs italic text-[#5f5f64]'>{etiquette}</p>
      <ul className='mt-3 space-y-1.5'>
        {copie.notation.map((n) => (
          <li key={n.critere} className='text-sm text-[#111113]'>
            <strong>
              {String(n.points).replace('.', ',')} — {n.critere}.
            </strong>{' '}
            <span className='text-[#5f5f64]'>{n.attendu}</span>
          </li>
        ))}
      </ul>
      <div className='mt-3 space-y-3'>
        {copie.annotations.map((a, i) => (
          <blockquote key={i} className='rounded-xl bg-[#f7f7f5] p-3'>
            <p className='text-sm italic leading-relaxed text-[#111113]'>{a.extrait}</p>
            <p className='mt-1.5 text-sm leading-relaxed text-[#111113]'>
              <strong className='text-[#1b4d3e]'>
                {a.type === 'point-fort' ? 'Point fort' : a.type === 'erreur' ? 'Erreur' : 'Méthode'} —{' '}
                {FAMILLE_LABELS[a.famille]} :
              </strong>{' '}
              {a.commentaire}
            </p>
            {a.reformulation ? (
              <p className='mt-1.5 text-sm leading-relaxed text-[#111113]'>
                <strong>Reformulation attendue :</strong> {a.reformulation}
              </p>
            ) : null}
          </blockquote>
        ))}
      </div>
      <p className='mt-3 text-sm leading-relaxed text-[#111113]'>{copie.synthese}</p>
    </article>
  );
}

/** Suite du modèle de copie E1 (sections hors aperçu + notation). */
export function CopieModeleSuiteUnlock({ children }: { children: ReactNode }) {
  const payload = useCopiesPayload();
  if (!payload) return <>{children}</>;
  return (
    <>
      {payload.copieModeleSuite.map((s) => (
        <div key={s.id} className='mt-5'>
          <h4 className={`${SERIF} text-lg font-bold text-[#111113]`}>{s.titre}</h4>
          {s.paragraphes.map((p, i) => (
            <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>
              {p}
            </p>
          ))}
          <p className='mt-2 rounded-xl bg-[#f7f7f5] p-3 text-sm leading-relaxed text-[#111113]'>
            <strong className='text-[#1b4d3e]'>Annotation — {s.bareme} :</strong> {s.annotation}
          </p>
        </div>
      ))}
      <h4 className={`${SERIF} mt-6 text-lg font-bold text-[#111113]`}>
        La copie relue sur le barème de formation (15 / 1 / 2 / 2)
      </h4>
      <ul className='mt-2 space-y-1.5'>
        {payload.copieModeleNotation.map((n) => (
          <li key={n.critere} className='text-sm text-[#111113]'>
            <strong>
              {n.points} pts — {n.critere}.
            </strong>{' '}
            <span className='text-[#5f5f64]'>{n.attendu}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Copies annotées d'un sujet de calibration (E1 ou E2). */
export function CopiesCalibrationUnlock({
  epreuve,
  children,
}: {
  epreuve: 'epreuve-1' | 'epreuve-2';
  children: ReactNode;
}) {
  const payload = useCopiesPayload();
  if (!payload) return <>{children}</>;
  const copies = epreuve === 'epreuve-1' ? payload.copiesCalibrationE1 : payload.copiesCalibrationE2;
  return (
    <div className='mt-3 grid gap-3'>
      {copies.map((c) => (
        <CopieCard key={c.id} copie={c} etiquette={payload.etiquetteCopies} />
      ))}
    </div>
  );
}

/** Copie complète d'épreuve 2 (articulation, PV rédigé, rapport). */
export function CopieCompleteE2Unlock({ children }: { children: ReactNode }) {
  const payload = useCopiesPayload();
  if (!payload) return <>{children}</>;
  const copie = payload.copieCompleteE2;
  return (
    <div className='mt-8'>
      <h3 className={`${SERIF} text-xl font-bold text-[#111113]`}>{copie.titre}</h3>
      <p className='mt-1 text-sm text-[#5f5f64]'>
        Note indicative reconstruite : {String(copie.noteIndicative).replace('.', ',')}/20 — {copie.dureeReelle}.{' '}
        {copie.volume}
      </p>
      <div className='mt-3 rounded-2xl border border-[#e6e6e1] bg-white p-4 sm:p-5'>
        <h4 className={`${SERIF} text-lg font-bold text-[#111113]`}>
          Articulation ({copie.articulation.length} cartouches)
        </h4>
        <ol className='mt-2 space-y-2.5'>
          {copie.articulation.map((c) => (
            <li key={c.numero} className='text-sm leading-relaxed text-[#111113]'>
              <strong>
                PV n°{c.numero} — {c.titre}
              </strong>
              {c.lignes.map((l, i) => (
                <span key={i} className='block pl-3 text-[#5f5f64]'>
                  — {l}
                </span>
              ))}
            </li>
          ))}
        </ol>
        <h4 className={`${SERIF} mt-6 text-lg font-bold text-[#111113]`}>{copie.pvRedige.titre}</h4>
        {copie.pvRedige.paragraphes.map((p, i) => (
          <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>
            {p}
          </p>
        ))}
        <h4 className={`${SERIF} mt-6 text-lg font-bold text-[#111113]`}>{copie.rapport.titre}</h4>
        {copie.rapport.paragraphes.map((p, i) => (
          <p key={i} className='mt-1.5 text-sm leading-relaxed text-[#111113]'>
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
