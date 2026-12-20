'use client';

import { useEffect } from 'react';

import { LIGHT_MODE_ENABLED, useTheme } from '@/components/providers/ThemeProvider';

/**
 * Synchronise `theme_hint` (API `/api/user-preferences`) avec le thème local.
 *
 * Règle de priorité :
 * - Si `localStorage.theme` est déjà `light` ou `dark`, on ne l’écrase pas (choix explicite sur l’appareil).
 * - Sinon, au premier chargement connecté : appliquer `theme_hint` serveur (`light` / `dark` / `system` / null).
 * - `system` ou absence de ligne : suit `prefers-color-scheme`.
 */
export function ThemeHintSync() {
  const { setTheme } = useTheme();

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        if (localStorage.getItem('theme')) return;
      } catch {
        return;
      }

      // Visiteur non connecté : ne pas appeler l'API (401 en console).
      // Le cookie de session Supabase SSR s'appelle sb-<ref>-auth-token
      // (éventuellement découpé en .0/.1). Sans lui, thème clair par défaut.
      const hasSessionCookie = document.cookie
        .split(';')
        .some((c) => c.trim().includes('-auth-token'));
      if (!hasSessionCookie) {
        setTheme('light');
        return;
      }

      let res: Response;
      try {
        res = await fetch('/api/user-preferences', { credentials: 'include' });
      } catch {
        return; // réseau indisponible : thème local conservé, sans bruit
      }
      if (!res.ok || cancelled) return; // 401 session expirée : silencieux

      const data = (await res.json()) as { themeHint?: string | null };
      const hint = data.themeHint ?? null;

      if (hint === 'light' || hint === 'dark') {
        setTheme(hint);
        return;
      }

      // Light-only : on ignore prefers-color-scheme, rendu papier systématique.
      void LIGHT_MODE_ENABLED;
      setTheme('light');
    })();

    return () => {
      cancelled = true;
    };
  }, [setTheme]);

  return null;
}
