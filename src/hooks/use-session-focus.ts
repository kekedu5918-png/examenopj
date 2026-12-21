'use client';

import { useEffect } from 'react';

/**
 * Mode focus (lot design C) : masque le chrome du site (en-tête, pied,
 * bouton flottant) via `body[data-session-focus='1']`, déjà stylé dans
 * globals.css. Restaure l'état précédent à la sortie / au démontage,
 * pour ne jamais laisser l'utilisateur sans navigation.
 */
export function useSessionFocus(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const previous = document.body.dataset.sessionFocus;
    document.body.dataset.sessionFocus = '1';
    return () => {
      if (previous === undefined) {
        delete document.body.dataset.sessionFocus;
      } else {
        document.body.dataset.sessionFocus = previous;
      }
    };
  }, [active]);
}
