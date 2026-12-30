'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Maximize2, Minimize2 } from 'lucide-react';

import { useSessionFocus } from '@/hooks/use-session-focus';
import { resolveFicheSectionId } from '@/lib/fiche-section-anchor';
import { cn } from '@/utils/cn';

/**
 * Pattern fiche (lot B) : trois onglets bulles maximum — Essentiel,
 * Comparer, Auto-test. Ce sont de vrais liens d'ancre (href serveur,
 * partageables, ouvrables dans un nouvel onglet) enrichis en onglets
 * ARIA : le clic bascule le panneau à la même place, sans rechargement
 * ni perte de défilement (géré par FichePremium).
 */

export type FicheOngletId = 'essentiel' | 'comparer' | 'auto-test';

export const FICHE_ONGLETS: ReadonlyArray<{
  id: FicheOngletId;
  label: string;
  tabId: string;
  panelId: string;
}> = [
  { id: 'essentiel', label: 'Essentiel', tabId: 'fiche-onglet-essentiel', panelId: 'fiche-essentiel' },
  { id: 'comparer', label: 'Comparer', tabId: 'fiche-onglet-comparer', panelId: 'fiche-comparer' },
  { id: 'auto-test', label: 'Auto-test', tabId: 'fiche-onglet-auto-test', panelId: 'auto-test' },
];

/**
 * Ancre (avec ou sans « # ») → onglet qui contient la section visée.
 * Les anciennes ancres (schéma, pièges, cours, comparatif des cadres,
 * sections du plan) restent valables : elles ouvrent le bon panneau.
 * Quand les sections de la fiche sont fournies, le slug canonique
 * d'une section (format `ficheSection` de la banque quiz, lien
 * « Revoir la fiche ») ouvre aussi le panneau Essentiel qui la porte.
 */
export function ongletPourAncre(
  ancre: string,
  sections?: ReadonlyArray<{ id: string; title: string }>,
): FicheOngletId | null {
  const id = ancre.replace(/^#/, '');
  if (!id) return null;
  if (sections?.length && resolveFicheSectionId(id, sections)) return 'essentiel';
  if (id === 'auto-test') return 'auto-test';
  if (id === 'fiche-comparer' || id === 'fiche-schema' || id === 'comparatif-cadres' || id === 'comparatif-perquisition') {
    return 'comparer';
  }
  if (
    id === 'fiche-essentiel' ||
    id === 'fiche-pieges' ||
    id === 'fiche-articles' ||
    id === 'fiche-synthese' ||
    id === 'fiche-plan' ||
    id === 'fiche-cours' ||
    id.startsWith('fiche-section-')
  ) {
    return 'essentiel';
  }
  return null;
}

export type FicheTabsProps = {
  slug: string;
  /** Base des ancres (ex. `/design-system/fiche-v3` pour la preview DS). Défaut : `/fondamentaux/<slug>`. */
  basePath?: string;
  actif: FicheOngletId;
  onSelect: (id: FicheOngletId) => void;
};

export function FicheTabs({ slug, basePath, actif, onSelect }: FicheTabsProps) {
  const base = basePath ?? `/fondamentaux/${slug}`;
  /** Focus lecture : chrome du site masqué, onglets conservés pour naviguer. */
  const [readingFocus, setReadingFocus] = useState(false);
  useSessionFocus(readingFocus);
  const tabRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const activer = (index: number) => {
    const onglet = FICHE_ONGLETS[index];
    if (!onglet) return;
    onSelect(onglet.id);
    // Le focus suit l'onglet activé au clavier (retour de focus explicite :
    // la bascule de panneau ne le déplace jamais dans le contenu).
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const dernier = FICHE_ONGLETS.length - 1;
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        activer(index === dernier ? 0 : index + 1);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        activer(index === 0 ? dernier : index - 1);
        break;
      case 'Home':
        e.preventDefault();
        activer(0);
        break;
      case 'End':
        e.preventDefault();
        activer(dernier);
        break;
      case ' ':
        // Lien + rôle tab : Espace active l'onglet au lieu de défiler.
        e.preventDefault();
        activer(index);
        break;
      default:
        break;
    }
  };

  return (
    <div
      className={cn(
        // Sous l'en-tête mobile sticky (61px) / la barre d'état desktop (56px) :
        // les bulles restent visibles pendant la lecture, jamais recouvertes.
        'sticky z-30 mt-4 bg-ij-bg/95 py-2 backdrop-blur',
        readingFocus ? 'top-0' : 'top-[61px] lg:top-14'
      )}
      data-testid='fiche-tabs'
    >
      <div className='flex items-center gap-2'>
        <div
          role='tablist'
          aria-label='Sections de la fiche'
          className='flex min-w-0 flex-1 items-center gap-1 rounded-full border border-ij-border bg-ij-surface p-1 shadow-sm'
        >
          {FICHE_ONGLETS.map((onglet, index) => {
            const selected = actif === onglet.id;
            return (
              <Link
                key={onglet.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={onglet.tabId}
                href={`${base}#${onglet.panelId}`}
                role='tab'
                aria-selected={selected}
                aria-expanded={selected}
                aria-controls={onglet.panelId}
                tabIndex={selected ? 0 : -1}
                onClick={(e) => {
                  // Cmd/Ctrl/Shift-clic et clic milieu : vrai lien, nouvel onglet.
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onSelect(onglet.id);
                }}
                onKeyDown={(e) => onKeyDown(e, index)}
                className={cn(
                  'flex min-h-11 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold',
                  'duration-[240ms] transition-colors motion-reduce:transition-none',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-surface',
                  selected
                    ? 'bg-ij-accent text-white shadow-sm'
                    : 'text-ij-text-muted hover:bg-ij-accent-soft hover:text-ij-text'
                )}
              >
                {onglet.label}
              </Link>
            );
          })}
        </div>
        <button
          type='button'
          aria-pressed={readingFocus}
          aria-label={readingFocus ? 'Quitter le focus lecture' : 'Focus lecture : masquer la navigation du site'}
          title={readingFocus ? 'Quitter le focus lecture' : 'Focus lecture'}
          onClick={() => setReadingFocus((v) => !v)}
          className='duration-[240ms] flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-ij-border bg-ij-surface text-ij-text-muted transition-colors hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 motion-reduce:transition-none'
        >
          {readingFocus ? <Minimize2 className='size-4' aria-hidden /> : <Maximize2 className='size-4' aria-hidden />}
        </button>
      </div>
    </div>
  );
}
