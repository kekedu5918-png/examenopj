import { describe, expect, it } from 'vitest';

import type { PublicCourseSummary } from '@/lib/content/courses';

import { matchSections, type SyntheseSummary } from './CoursFichesListClient';

const FICHES: PublicCourseSummary[] = [
  {
    slug: 'information-judiciaire',
    title: 'Information judiciaire',
    tags: [],
    sections: [
      {
        id: 'fiche-section-h2-5-3-6-la-chambre-de-l-instruction-juridiction-du-s',
        // Apostrophe droite, comme dans le markdown réel du corpus —
        // la requête du test ci-dessous utilise l'apostrophe
        // typographique des claviers mobiles.
        title: "3.6 La chambre de l'instruction, juridiction du second degré",
      },
      { id: 'fiche-section-h2-0-intro', title: 'Introduction et repères' },
    ],
  },
  { slug: 'garde-a-vue', title: 'La garde à vue', tags: [] },
];

const SYNTHESES: SyntheseSummary[] = [
  {
    slug: 'police-judiciaire-actes',
    titre: 'Police judiciaire : commission rogatoire, criminalité organisée, décès, entraide',
    description: 'Les quatre cadres à ne pas confondre.',
    sections: [
      { id: 'commission-rogatoire', titre: 'Commission rogatoire (art. 81 et 151 à 154-2 CPP)' },
      { id: 'entraide', titre: 'Entraide judiciaire internationale' },
    ],
  },
];

describe('matchSections — recherche du hub par section', () => {
  it('trouve la section §3.6 par « chambre de l’instruction » et produit l’ancre profonde de l’accordéon', () => {
    const { results, total } = matchSections(
      'chambre de l’instruction',
      FICHES,
      SYNTHESES,
      '/fondamentaux',
    );
    expect(total).toBe(1);
    expect(results[0]?.href).toBe(
      '/fondamentaux/information-judiciaire#fiche-section-h2-5-3-6-la-chambre-de-l-instruction-juridiction-du-s',
    );
    expect(results[0]?.parentTitre).toBe('Information judiciaire');
  });

  it('trouve les sections des synthèses avec leur ancre historique', () => {
    const { results, total } = matchSections('commission rogatoire', FICHES, SYNTHESES, '/fondamentaux');
    expect(total).toBe(1);
    expect(results[0]?.href).toBe('/fondamentaux/police-judiciaire-actes#commission-rogatoire');
  });

  it('requête vide ou sans correspondance : aucun résultat', () => {
    expect(matchSections('', FICHES, SYNTHESES, '/fondamentaux').total).toBe(0);
    expect(matchSections('zoologie', FICHES, SYNTHESES, '/fondamentaux').total).toBe(0);
  });

  it('les fiches sans sections (legacy) sont ignorées sans erreur', () => {
    const { total } = matchSections('garde', FICHES, SYNTHESES, '/fondamentaux');
    expect(total).toBe(0);
  });
});
