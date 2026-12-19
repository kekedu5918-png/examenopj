'use client';

import { useEffect } from 'react';

import { useTheme } from '@/components/providers/ThemeProvider';

const LIGHT = '#F6F7F9';
/** Light-only : même couleur papier quel que soit l'ancien thème stocké. */
const DARK = '#F6F7F9';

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
