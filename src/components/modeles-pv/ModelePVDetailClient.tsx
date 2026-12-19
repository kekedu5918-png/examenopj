'use client';

import Link from 'next/link';
import { Lock } from 'lucide-react';

import { PVRenderer } from '@/components/pv/PVRenderer';
import type { ModelePV } from '@/types/pv';
import { cn } from '@/utils/cn';

/**
 * ATTENTION Premium : le flou visuel ne protège rien si le parent passe le
 * modèle complet en prop à un non-premium (contenu présent dans le RSC /
 * bundle). Composant actuellement importé nulle part ; avant tout usage,
 * ne passer `modele` qu'après vérification `hasPremiumAccess` côté serveur,
 * ou servir le modèle via une route API protégée.
 */
type Props = {
  modele: ModelePV;
  userHasPremium: boolean;
};

export function ModelePVDetailClient({ modele, userHasPremium }: Props) {
  const unlocked = !modele.isPremium || userHasPremium;

  return (
    <>
      <div className='relative pb-4'>
        <div
          className={cn(
            'rounded-2xl border border-ij-border bg-ij-surface p-4 md:p-6',
            !unlocked && 'relative overflow-hidden',
          )}
        >
          <div
            className={cn(
              'transition-[filter,opacity]',
              !unlocked && 'pointer-events-none max-h-[min(70vh,520px)] overflow-hidden blur-[6px] opacity-60',
            )}
          >
            <PVRenderer modele={modele} variant='page' canCopyFull={unlocked} />
          </div>

          {!unlocked ? (
            <div className='absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ij-bg/75 px-6 text-center backdrop-blur-sm'>
              <span className='flex h-14 w-14 items-center justify-center rounded-full border border-ij-primary/40 bg-ij-primary/15'>
                <Lock className='h-7 w-7 text-ij-primary' aria-hidden />
              </span>
              <p className='max-w-md text-sm font-medium text-ij-text'>
                Ce modèle complet est réservé aux abonnés Premium. Passez Premium pour copier, imprimer et utiliser la
                version intégrale.
              </p>
              <Link
                href='/pricing'
                className='rounded-lg bg-gradient-to-r from-ij-accent to-ij-primary px-5 py-2.5 text-sm font-semibold text-ij-bg hover:brightness-110'
              >
                Découvrir Premium
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
