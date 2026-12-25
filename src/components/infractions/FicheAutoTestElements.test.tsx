/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PAR_COEUR_STORAGE_KEY } from '@/components/infractions/par-coeur-queue';
import type { RestitutionElementItem } from '@/components/infractions/restitution-types';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { FicheAutoTestElements } from './FicheAutoTestElements';

const recordParCoeur = vi.fn(async (_id: string, _grade: string) => ({ mode: 'visitor', ok: true }));
vi.mock('@/features/infractions/actions/par-coeur-schedule-actions', () => ({
  recordParCoeurReviewAction: (id: string, grade: string) => recordParCoeur(id, grade),
}));

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

const ITEMS: RestitutionElementItem[] = [
  { kind: 'element', element: 'LA SOUSTRACTION', categorie: 'materiel' },
  { kind: 'element', element: 'INTENTION FRAUDULEUSE', categorie: 'moral' },
];

describe('FicheAutoTestElements — auto-test précoce des éléments', () => {
  beforeEach(() => {
    localStorage.clear();
    recordParCoeur.mockClear();
  });
  afterEach(() => cleanup());

  it('aucun élément : rien n’est rendu', () => {
    const { container } = render(<FicheAutoTestElements infractionId='f02-vol-r0' items={[]} />);
    expect(container.innerHTML).toBe('');
  });

  it('bonne discrimination : feedback sourcé, aucune notation Par cœur', () => {
    render(<FicheAutoTestElements infractionId='f02-vol-r0' items={ITEMS} />);
    const li = screen.getByText('LA SOUSTRACTION').closest('li')!;
    fireEvent.click(li.querySelectorAll('button')[0]!); // Élément matériel
    expect(li.textContent).toContain('Exact. C’est un élément matériel de la fiche');
    expect(recordParCoeur).not.toHaveBeenCalled();
    expect(localStorage.getItem(PAR_COEUR_STORAGE_KEY)).toBeNull();
  });

  it('erreur : feedback nomme la catégorie réelle et l’élément, fiche notée dontKnow au SM-2 (local + action), une seule fois', () => {
    render(<FicheAutoTestElements infractionId='f02-vol-r0' items={ITEMS} />);
    const li1 = screen.getByText('LA SOUSTRACTION').closest('li')!;
    fireEvent.click(li1.querySelectorAll('button')[1]!); // Élément moral (faux)
    expect(li1.textContent).toContain('Non. C’est un élément matériel de la fiche : « LA SOUSTRACTION »');
    expect(recordParCoeur).toHaveBeenCalledWith('f02-vol-r0', 'dontKnow');
    const mirror = JSON.parse(localStorage.getItem(PAR_COEUR_STORAGE_KEY) ?? '{}') as {
      schedule: Record<string, { bucket?: string }>;
    };
    expect(mirror.schedule['f02-vol-r0']?.bucket).toBe('dontKnow');
    expect(screen.getByText(/rejoint tes révisions Par cœur/)).toBeTruthy();
    // Deuxième erreur : pas de double notation de la fiche.
    const li2 = screen.getByText('INTENTION FRAUDULEUSE').closest('li')!;
    fireEvent.click(li2.querySelectorAll('button')[0]!); // Élément matériel (faux)
    expect(recordParCoeur).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/2 \/ 2 éléments vérifiés/)).toBeTruthy();
  });

  it('le feedback renvoie à la section de la fiche où l’élément est affiché', () => {
    render(<FicheAutoTestElements infractionId='f02-vol-r0' items={ITEMS} />);
    const li = screen.getByText('INTENTION FRAUDULEUSE').closest('li')!;
    fireEvent.click(li.querySelectorAll('button')[1]!); // Élément moral (juste)
    const lien = screen.getByRole('link', { name: /revoir dans la section élément moral/ });
    expect(lien.getAttribute('href')).toBe('#element-moral');
  });
});
