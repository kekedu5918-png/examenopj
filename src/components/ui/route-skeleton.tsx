/**
 * Squelette de chargement commun des routes publiques (lot design 10/10,
 * 2026-12-28 — audit design C4 : un seul `loading.tsx` dans toute l'app,
 * aucun squelette). La structure de la page est annoncée pendant l'attente
 * au lieu d'une page blanche : repère de rubrique, titre, deux lignes de
 * texte, puis des cartes — dans la DA H (fond cassé, blocs surface-2,
 * aucun fond coloré).
 */
export function RouteSkeleton({ label = 'Chargement de la page…' }: { label?: string }) {
  return (
    <div className='mx-auto w-full max-w-3xl px-4 py-8' role='status' aria-busy='true'>
      <div className='h-3 w-28 animate-pulse rounded bg-ij-surface-2' aria-hidden />
      <div className='mt-3 h-8 w-64 max-w-full animate-pulse rounded-lg bg-ij-surface-2' aria-hidden />
      <div className='mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-ij-surface-2' aria-hidden />
      <div className='mt-2 h-4 w-2/3 max-w-md animate-pulse rounded bg-ij-surface-2' aria-hidden />
      <div className='mt-8 space-y-3'>
        {[0, 1, 2].map((i) => (
          <div key={i} className='h-28 animate-pulse rounded-2xl border border-ij-border bg-ij-surface-2' aria-hidden />
        ))}
      </div>
      <p className='sr-only'>{label}</p>
    </div>
  );
}
