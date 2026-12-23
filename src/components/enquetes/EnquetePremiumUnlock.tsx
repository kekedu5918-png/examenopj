'use client';

import { type ReactNode,useEffect, useState } from 'react';

import { EnqueteDetailClient } from '@/components/enquetes/EnqueteDetailClient';
import type { EnqueteComplete } from '@/data/enquetes-premium-a';
import type { EnqueteDocRender, EnqueteMeta } from '@/data/enquetes-types';

type UnlockedData = {
  docRenders: Record<string, EnqueteDocRender | null>;
  complete: EnqueteComplete | null;
};

/**
 * Déblocage client d'une enquête Premium (lot cap-9-2).
 *
 * La page `/enquetes/[slug]` est en ISR : pour une enquête Premium,
 * son HTML public est le teaser (enfant de ce composant), identique
 * pour tous. Après montage, le contenu complet est demandé à
 * `/api/premium/enquetes/[slug]` (`private, no-store`, accès vérifié
 * côté serveur) ; s'il arrive, il remplace le teaser par le rendu
 * complet `EnqueteDetailClient`. En 403 ou en échec réseau, le teaser
 * reste — aucun contenu Premium n'est présent dans le HTML public.
 */
export function EnquetePremiumUnlock({ enquete, children }: { enquete: EnqueteMeta; children: ReactNode }) {
  const [data, setData] = useState<UnlockedData | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/premium/enquetes/${encodeURIComponent(enquete.id)}`, {
      cache: 'no-store',
      credentials: 'same-origin',
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled || !json) return;
        const payload = json as Partial<UnlockedData>;
        if (typeof payload.docRenders !== 'object' || payload.docRenders === null) return;
        setData({ docRenders: payload.docRenders, complete: payload.complete ?? null });
      })
      .catch(() => {
        /* accès refusé ou réseau : le teaser public reste affiché */
      });
    return () => {
      cancelled = true;
    };
  }, [enquete.id]);

  if (!data) return <>{children}</>;

  return <EnqueteDetailClient enquete={enquete} docRenders={data.docRenders} complete={data.complete} />;
}
