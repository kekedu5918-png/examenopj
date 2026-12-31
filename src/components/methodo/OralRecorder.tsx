'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Primitive interactive sans aucun contenu pédagogique : minuteur de
 * préparation (40 min par défaut) et enregistrement audio de soi via
 * MediaRecorder. L'enregistrement reste dans le navigateur (URL objet
 * locale), rien n'est envoyé au serveur. Repli : si MediaRecorder est
 * indisponible, le composant affiche la consigne téléphone — le texte
 * de cette consigne vient des props (serveur), pas d'ici.
 */
export function OralRecorder({
  preparationMinutes = 40,
  fallbackText,
}: {
  preparationMinutes?: number;
  fallbackText: string;
}) {
  const [restant, setRestant] = useState(preparationMinutes * 60);
  const [enCours, setEnCours] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [supported, setSupported] = useState(true);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices);
  }, []);

  useEffect(() => {
    if (!enCours) return;
    const t = setInterval(() => setRestant((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(t);
  }, [enCours]);

  const mm = String(Math.floor(restant / 60)).padStart(2, '0');
  const ss = String(restant % 60).padStart(2, '0');

  async function toggleRecording() {
    if (recording) {
      recorderRef.current?.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => chunksRef.current.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        setAudioUrl(URL.createObjectURL(new Blob(chunksRef.current, { type: 'audio/webm' })));
      };
      recorderRef.current = rec;
      rec.start();
      setRecording(true);
    } catch {
      setSupported(false);
    }
  }

  return (
    <div className='rounded-2xl border border-ij-border bg-ij-surface p-4 sm:p-5'>
      <div className='flex flex-wrap items-center gap-3'>
        <p className='text-sm font-semibold text-ij-text'>Minuteur de préparation</p>
        <p className='font-mono text-2xl tabular-nums text-ij-accent' aria-live='off'>
          {mm}:{ss}
        </p>
        <button
          type='button'
          onClick={() => setEnCours((v) => !v)}
          className='min-h-11 rounded-xl bg-ij-accent px-4 py-2 text-sm font-semibold text-ij-bg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          {enCours ? 'Pause' : 'Lancer'}
        </button>
        <button
          type='button'
          onClick={() => {
            setEnCours(false);
            setRestant(preparationMinutes * 60);
          }}
          className='min-h-11 rounded-xl border border-ij-border px-4 py-2 text-sm font-semibold text-ij-text hover:bg-ij-surface-3'
        >
          Réinitialiser
        </button>
      </div>
      <div className='mt-4 border-t border-ij-border pt-4'>
        <p className='text-sm font-semibold text-ij-text'>Enregistre ton exposé</p>
        {supported ? (
          <div className='mt-2 flex flex-wrap items-center gap-3'>
            <button
              type='button'
              onClick={toggleRecording}
              className='min-h-11 rounded-xl bg-ij-text px-4 py-2 text-sm font-semibold text-ij-bg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              {recording ? 'Arrêter l’enregistrement' : 'Commencer l’enregistrement'}
            </button>
            {recording ? <span className='text-sm text-ij-danger'>Enregistrement en cours…</span> : null}
            {audioUrl ? (
              // eslint-disable-next-line jsx-a11y/media-has-caption
              <audio controls src={audioUrl} className='w-full max-w-md' />
            ) : null}
          </div>
        ) : (
          <p className='mt-2 text-sm leading-relaxed text-ij-text-subtle'>{fallbackText}</p>
        )}
        <p className='mt-2 text-xs text-ij-text-subtle'>
          L’enregistrement reste sur ton appareil : rien n’est envoyé ni conservé par le site.
        </p>
      </div>
    </div>
  );
}
