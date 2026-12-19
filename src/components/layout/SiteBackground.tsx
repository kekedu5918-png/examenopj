/**
 * Fond plein écran — papier chaud uni (`--ij-bg`), sans halo ni dégradé.
 * DA « Papier & encre » : la structure vient des filets fins, pas du fond.
 */
export function SiteBackground() {
  return <div className='pointer-events-none fixed inset-0 -z-10 bg-ij-bg' aria-hidden />;
}
