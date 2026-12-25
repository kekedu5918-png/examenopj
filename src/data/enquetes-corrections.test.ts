import { describe, expect, it } from 'vitest';

import { ALPHA_ARTICULATION_CARTOUCHES } from '@/data/enquetes/alpha-articulation-transcription';
import { ALPHA_PV_CORPS, ALPHA_PV_SECTIONS } from '@/data/enquetes/alpha-pv-transcription';
import { ALPHA_RAPPORT_SECTIONS } from '@/data/enquetes/alpha-rapport-transcription';
import { BRAVO_ARTICULATION_CARTOUCHES } from '@/data/enquetes/bravo-articulation-transcription';
import { BRAVO_RAPPORT_SECTIONS } from '@/data/enquetes/bravo-rapport-transcription';
import { ENQUETES } from '@/data/enquetes-data';

describe('enquêtes — corrections du lot 2026-12-23', () => {
  it('PV Alpha : les sections redonnent le corps verbatim, mot pour mot', () => {
    expect(ALPHA_PV_SECTIONS.map((s) => s.content).join('\n\n')).toBe(ALPHA_PV_CORPS);
    expect(ALPHA_PV_SECTIONS.map((s) => s.type)).toEqual([
      'header',
      'body',
      'question-reponse',
      'annexe',
      'mention',
      'avis',
    ]);
    for (const section of ALPHA_PV_SECTIONS) {
      expect(section.label?.length).toBeGreaterThan(0);
      expect(section.content.length).toBeGreaterThan(0);
    }
  });

  it('Bravo : métadonnée alignée sur le scénario pédagogique bravo.md (ITT 12 jours → 222-12)', () => {
    // Chantier 1A (2026-12-24) : la métadonnée d'enquetes-data décrit le
    // scénario de content/enquetes/bravo.md (ITT de 12 jours, deux
    // circonstances), pas le rapport modèle de Kevin (ITT 4 jours → 222-13,
    // support distinct dans enquetes-alpha-bravo.ts, inchangé).
    // L'ancien test confondait les deux supports et verrouillait l'erreur
    // documentée par l'audit VOLET1-FIDELITE.md (B-É2).
    const bravo = ENQUETES.find((e) => e.id === 'bravo')!;
    expect(bravo.articles).toContain('222-12');
    expect(bravo.articles).not.toContain('222-13');
  });

  it('Bravo : le cartouche du changement de cadre explique pourquoi (53) et la conséquence (76)', () => {
    const cartouche = BRAVO_ARTICULATION_CARTOUCHES.find((c) => c.cote === 12)!;
    const texte = cartouche.contenu.join('\n');
    expect(texte).toContain('art. 53 CPP');
    expect(texte).toContain('art. 76 CPP');
    expect(texte).toContain('assentiment');
    expect(texte).toContain('cote 22');
  });

  it('Bravo : les faits Garcia sont datés du 11/12 dans le rapport, comme partout ailleurs', () => {
    const enquete = BRAVO_RAPPORT_SECTIONS.find((s) => s.type === 'enquete')!;
    expect(enquete.content).toContain('GARCIA relatait que le 11 décembre');
    expect(enquete.content).not.toContain('GARCIA relatait que le 12 décembre');
  });

  it('rapports : le nombre de PV annoncés égale le nombre de cartouches de l’articulation', () => {
    // Alpha fait exception, et c'est tracé : le modèle photographié par Kevin
    // (A14_04_Rapp_synth_1024, affaire POTIN / DESVIGNES) annonce « 22 procès
    // verbaux » aux P. JOINTES, alors que l'articulation compte 23 cartouches
    // (cotes 1 à 23, récolement compris). Le recollage du 2026-12-23 a rétabli
    // le chiffre du modèle (22) dans le rapport ; l'écart avec l'articulation
    // reste à arbitrer sur les pièces sources, pas en réécrivant le rapport.
    const alphaObjet = ALPHA_RAPPORT_SECTIONS.find((s) => s.type === 'objet')!;
    expect(alphaObjet.content).toContain('comprenant 22 procès verbaux');
    expect(ALPHA_ARTICULATION_CARTOUCHES).toHaveLength(23);
    const bravoObjet = BRAVO_RAPPORT_SECTIONS.find((s) => s.type === 'objet')!;
    expect(bravoObjet.content).toContain(
      `comprenant ${BRAVO_ARTICULATION_CARTOUCHES.length} procès verbaux`,
    );
  });
});
