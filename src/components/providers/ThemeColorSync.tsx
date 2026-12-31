'use client';

import { useEffect } from 'react';

import { useTheme } from '@/components/providers/ThemeProvider';

const LIGHT = '#05080E';
/** Thème unique FRÉQUENCE (Lot 3 bis) : N0, quel que soit l'ancien thème stocké. */
const DARK = '#05080E';

/**
 * Aligne la balise meta theme-color avec le thème choisi (localStorage),
 * car `viewport.themeColor` statique suit seulement prefers-color-scheme.
 */
export function ThemeColorSync() {
  const { theme } = useTheme();

  useEffect(() => {
    const content = theme === 'dark' ? DARK : LIGHT;
    document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
      el.setAttribute('content', content);
    });
  }, [theme]);

  return null;
}
