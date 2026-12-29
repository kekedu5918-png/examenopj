import type { Metadata } from 'next';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { Button } from '@/components/ui/button';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';

export const metadata: Metadata = {
  title: 'Design system — tokens',
  robots: { index: false, follow: false },
};

/**
 * Page interne : repères tokens `--ds-*` et états courants (hors prod si besoin : restreindre par env).
 */
export default function DesignSystemPage() {
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.account} pad='default'>
      <h1 className='mb-6 font-sans text-2xl font-bold text-ij-text'>Design system — tokens</h1>
      <p className='mb-8 text-sm text-ij-text-muted'>
        Préférer <code className='rounded bg-ij-surface px-1'>bg-ij-bg</code>,{' '}
        <code className='rounded bg-ij-surface px-1'>text-ij-text</code>,{' '}
        <code className='rounded bg-ij-surface px-1'>border-ij-border</code> plutôt que des couleurs figées (
        <code className='rounded bg-ij-surface px-1'>bg-navy-*</code>, <code className='rounded bg-ij-surface px-1'>bg-ij-surface</code>
        ) hors variante <code className='rounded bg-ij-surface px-1'>dark:</code> documentée.
      </p>
      <div className='grid gap-4 sm:grid-cols-2'>
        <div className='rounded-xl border border-ij-border bg-ij-bg p-4'>
          <p className='text-sm font-medium text-ij-text'>bg-ij-bg</p>
          <p className='mt-1 text-xs text-ij-text-muted'>Fond principal (clair / sombre via thème)</p>
        </div>
        <div className='rounded-xl border border-ij-border bg-ij-surface p-4'>
          <p className='text-sm font-medium text-ij-text'>bg-ij-surface</p>
          <p className='mt-1 text-xs text-ij-text-muted'>Surfaces secondaires</p>
        </div>
        <div className='rounded-xl border border-ij-border bg-ij-surface-2 p-4'>
          <p className='text-sm font-medium text-ij-text'>bg-ij-surface-2</p>
          <p className='mt-1 text-xs text-ij-text-muted'>Cartes / relief</p>
        </div>
        <div className='rounded-xl border border-ij-border p-4'>
          <p className='text-sm font-medium text-ij-text'>Bordure ds-border</p>
          <p className='mt-1 text-xs text-ij-text-muted'>Contour standard</p>
        </div>
      </div>

      <h2 className='mb-4 mt-10 font-sans text-lg font-semibold text-ij-text'>Boutons</h2>
      <div className='flex flex-wrap gap-3'>
        <Button type='button'>Default</Button>
        <Button type='button' variant='secondary'>
          Secondary
        </Button>
        <Button type='button' variant='outline'>
          Outline
        </Button>
        <Button type='button' variant='ghost'>
          Ghost
        </Button>
        <Button type='button' disabled>
          Disabled
        </Button>
      </div>

      <h2 className='mb-4 mt-10 font-sans text-lg font-semibold text-ij-text'>Cartes & focus</h2>
      <div className='grid gap-4 md:grid-cols-2'>
        <button
          type='button'
          className='rounded-xl border border-ij-border bg-ij-surface p-4 text-left text-sm text-ij-text outline-none ring-offset-2 transition hover:bg-ij-surface-2 focus-visible:ring-2 focus-visible:ring-ij-accent'
        >
          Carte interactive — tabulation puis focus visible (anneau cyan).
        </button>
        <div className='rounded-xl border border-ij-border bg-ij-surface p-4 text-sm text-ij-text-muted'>
          Carte statique (information)
        </div>
      </div>

      <h2 className='mb-4 mt-10 font-sans text-lg font-semibold text-ij-text'>Messages</h2>
      <div className='space-y-3'>
        <p role='alert' className='rounded-lg border border-ij-danger/35 bg-ij-danger/10 px-3 py-2 text-sm text-ij-danger '>
          Erreur : champ invalide ou action refusée.
        </p>
        <p className='rounded-lg border border-ij-success/30 bg-ij-success/10 px-3 py-2 text-sm text-ij-success '>
          Succès : enregistrement effectué.
        </p>
      </div>
    </InteriorPageShell>
  );
}
