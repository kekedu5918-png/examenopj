'use client';

import { useEffect, useState } from 'react';

import {
  FrequenceHome,
  type FrequenceHomeProps,
} from '@/components/frequence/FrequenceHome';
import {
  type FrequenceHomeState,
  parseFrequenceHomeState,
} from '@/lib/frequence-home-state';

type StaticHomeProps = Omit<FrequenceHomeProps, 'personal'>;

/**
 * Accueil FRÉQUENCE public (ISR) + personnalisation cliente (Lot 3
 * de la refonte, même patron que l'ancien accueil et que l'en-tête).
 *
 * Le HTML servi est la vitrine anonyme — mission standard du jour,
 * progression 0 — identique pour tous, donc cacheable. Après
 * montage, l'état réel du visiteur connecté arrive par
 * `/api/home-state` (`private, no-store`) : mission du jour avec sa
 * progression, prochaine action et relevé de semaine remplacent la
 * vitrine. Aucune donnée de session dans le HTML public ; tout échec
 * de lecture laisse la vitrine anonyme en place.
 */
export function FrequenceHomeShell(props: StaticHomeProps) {
  const [personal, setPersonal] = useState<FrequenceHomeState | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/home-state', { cache: 'no-store', credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const parsed = parseFrequenceHomeState(data);
        if (parsed) setPersonal(parsed);
      })
      .catch(() => {
        /* état personnalisé indisponible : la vitrine anonyme reste */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <FrequenceHome {...props} personal={personal} />;
}
