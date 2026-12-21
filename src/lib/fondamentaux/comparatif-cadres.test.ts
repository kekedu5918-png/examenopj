import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  COMPARATIF_CADRES,
  COMPARATIF_CADRES_SLUGS,
  comparatifCadresHighlightColumn,
  isComparatifCadresSlug,
} from './comparatif-cadres';

const INTERDIT = /fascicule|\bF\d{2}\b|\bME[12]\b|TODO/i;

describe('Comparatif triple des cadres — donnée unique', () => {
  it('vise exactement les trois fiches cadres, qui existent', () => {
    expect([...COMPARATIF_CADRES_SLUGS]).toEqual([
      'enquete-flagrance',
      'enquete-preliminaire',
      'requisition-commission-rogatoire',
    ]);
    for (const slug of COMPARATIF_CADRES_SLUGS) {
      expect(fs.existsSync(path.join(process.cwd(), 'content/cours', `${slug}.md`))).toBe(true);
      expect(isComparatifCadresSlug(slug)).toBe(true);
    }
    expect(isComparatifCadresSlug('perquisition')).toBe(false);
  });

  it('chaque critère est renseigné pour les trois cadres, sans code interne', () => {
    expect(COMPARATIF_CADRES.length).toBeGreaterThanOrEqual(8);
    const criteres = new Set<string>();
    for (const row of COMPARATIF_CADRES) {
      expect(criteres.has(row.critere)).toBe(false);
      criteres.add(row.critere);
      for (const cell of [row.flagrance, row.preliminaire, row.commissionRogatoire]) {
        expect(cell.length).toBeGreaterThan(10);
        expect(cell).not.toMatch(INTERDIT);
      }
    }
    expect(criteres.has('Durée')).toBe(true);
    expect(criteres.has('Perquisition')).toBe(true);
    expect(criteres.has('Horaires et perquisition de nuit')).toBe(true);
  });

  it('nuit différenciée par cadre, sourcée cours des cadres (59, 59-1, 706-89/90/91)', () => {
    const nuit = COMPARATIF_CADRES.find((r) => r.critere.startsWith('Horaires'));
    expect(nuit).toBeTruthy();
    for (const cell of [nuit!.flagrance, nuit!.preliminaire, nuit!.commissionRogatoire]) {
      expect(cell).toContain('6 h et 21 h');
      expect(cell).toContain('art. 59');
      expect(cell).toContain("réclamation faite de l'intérieur");
    }
    expect(nuit!.flagrance).toContain('59-1');
    expect(nuit!.flagrance).toContain('706-89');
    expect(nuit!.preliminaire).toContain('706-90');
    expect(nuit!.preliminaire).toContain("hors locaux d'habitation seulement");
    expect(nuit!.preliminaire).not.toContain('59-1');
    expect(nuit!.commissionRogatoire).toContain('706-91');
    expect(nuit!.commissionRogatoire).toContain('en urgence');
    // Les trois cellules ne sont plus identiques.
    expect(new Set([nuit!.flagrance, nuit!.preliminaire, nuit!.commissionRogatoire]).size).toBe(3);
  });

  it('durée préliminaire précise (75-3) et aucun terme archaïque', () => {
    const duree = COMPARATIF_CADRES.find((r) => r.critere === 'Durée');
    expect(duree!.preliminaire).toContain("premier acte d'audition libre, de garde à vue ou de perquisition");
    expect(duree!.preliminaire).toContain('plafond 5 ans');
    expect(duree!.preliminaire).toContain('3 ans + 2 ans');
    const tout = COMPARATIF_CADRES.flatMap((r) => [r.flagrance, r.preliminaire, r.commissionRogatoire]).join(' ');
    expect(tout).not.toMatch(/inculp/i);
    expect(tout).toContain("pas d'interrogatoire ni de confrontation du mis en examen");
  });

  it('cadre courant : colonne mise en évidence selon la fiche', () => {
    expect(comparatifCadresHighlightColumn('enquete-flagrance')).toBe(1);
    expect(comparatifCadresHighlightColumn('enquete-preliminaire')).toBe(2);
    expect(comparatifCadresHighlightColumn('requisition-commission-rogatoire')).toBe(3);
    expect(comparatifCadresHighlightColumn('perquisition')).toBeUndefined();
  });

  it('trouvable : ancre, onglet, sommaire, rendu tôt et liens vers les autres fiches', () => {
    const page = fs.readFileSync(path.join(process.cwd(), 'src/app/fondamentaux/[slug]/page.tsx'), 'utf8');
    expect(page).toContain('isComparatifCadresSlug(slug)');
    expect(page).toContain('<FicheComparatifCadres slug={slug} />');
    expect(page).toContain("{ id: 'comparatif-cadres', label: 'Comparer les trois cadres' }");
    const composant = fs.readFileSync(
      path.join(process.cwd(), 'src/components/fondamentaux/fiche/FicheComparatifCadres.tsx'),
      'utf8'
    );
    expect(composant).toContain('COMPARATIF_CADRES');
    expect(composant).toContain("id='comparatif-cadres'");
    expect(composant).toContain('highlightColumn');
    expect(composant).toContain('/fondamentaux/${c.slug}#comparatif-cadres');
    const premium = fs.readFileSync(
      path.join(process.cwd(), 'src/components/fondamentaux/fiche/FichePremium.tsx'),
      'utf8'
    );
    // Rendu dans le panneau Comparer, juste après le schéma mémo.
    expect(premium.indexOf("panelProps('comparer')")).toBeLessThan(premium.indexOf('{comparatifCadres}'));
    expect(premium.indexOf('{comparatifCadres}')).toBeLessThan(premium.indexOf("panelProps('auto-test')"));
    const tabs = fs.readFileSync(path.join(process.cwd(), 'src/components/fondamentaux/fiche/FicheTabs.tsx'), 'utf8');
    // Trois bulles maximum : l'onglet Comparer ouvre schéma + comparatif.
    expect(tabs).toContain("label: 'Comparer'");
    expect(tabs).toContain("'comparatif-cadres'");
  });
});
