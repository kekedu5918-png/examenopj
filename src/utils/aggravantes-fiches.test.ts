import { describe, expect, it } from 'vitest';

import { AGGRAVANTES_27 } from '@/data/synthese-circonstances-aggravantes';
import { exemplesFichesPourAggravante } from '@/utils/aggravantes-fiches';

describe('aggravantes liées aux fiches', () => {
  it('26 des 27 circonstances ont au moins une fiche exemple avec peine aggravée', () => {
    const liees = AGGRAVANTES_27.filter(
      (a) => exemplesFichesPourAggravante(a.nom).length > 0,
    );
    // Seule la cryptologie n'a pas d'exemple dans les références peines
    // des fiches : aucun exemple inventé pour elle.
    expect(liees).toHaveLength(26);
    expect(exemplesFichesPourAggravante('Utilisation d’un moyen de cryptologie')).toEqual([]);
  });

  it('chaque exemple a un slug public et une peine aggravée non vide, sans code interne', () => {
    for (const aggravante of AGGRAVANTES_27) {
      for (const exemple of exemplesFichesPourAggravante(aggravante.nom)) {
        expect(exemple.slug.length, aggravante.nom).toBeGreaterThan(0);
        expect(exemple.slug).not.toMatch(/^f\d{2}/i);
        expect(exemple.peineAggravee.length, aggravante.nom).toBeGreaterThan(0);
        expect(`${exemple.infraction} ${exemple.peineAggravee}`).not.toMatch(
          /fascicule|\bF\d{2}\b/i,
        );
      }
    }
  });

  it('exemples repères : bande organisée sur le vol, arme sur le vol, conjoint sur le viol', () => {
    const bande = exemplesFichesPourAggravante('Bande organisée');
    expect(bande[0]?.infraction).toBe('Le vol');
    expect(bande[0]?.peineAggravee).toContain('15 ans');
    const arme = exemplesFichesPourAggravante('Port ou usage d’une arme');
    expect(arme[0]?.peineAggravee).toContain('20 ans');
    const conjoint = exemplesFichesPourAggravante(
      'Qualité de conjoint, concubin ou partenaire de PACS de la victime',
    );
    expect(conjoint[0]?.infraction).toBe('Le viol');
    expect(conjoint[0]?.peineAggravee).toContain('20 ans');
  });
});
