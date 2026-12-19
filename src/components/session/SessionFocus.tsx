'use client';
import { useEffect } from 'react';
/** Mode session focalisé : masque header/footer/pastille (CSS global) et remonte en haut. */
export function SessionFocus() {
  useEffect(() => {
    document.body.dataset.sessionFocus = '1';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return () => { delete document.body.dataset.sessionFocus; };
  }, []);
  return null;
}
export function scrollTopInstant() {
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}
