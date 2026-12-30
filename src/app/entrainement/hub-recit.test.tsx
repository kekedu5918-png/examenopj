/** @vitest-environment jsdom */

/**
 * Garde-fous du hub /entrainement en récit d'usage (Lot 3 du plan
 * « mécaniques Duolingo, forme Apple », 2026-12-29 ; audit comparatif
 * du même jour : hub 5,5/10, le plus en retard du site).
 *
 * Verrouille, sur le HTML rendu :
 * - le premier bloc est « Aujourd'hui », une session de ≈ 12 minutes —
 *   l'ancienne session « Commence ici » d'une vingtaine de minutes
 *   (5 + 10 + 5) contredisait la promesse du produit ;
 * - les trois gestes sont des entrées directes (chaîne, /essentiel,
 *   Par cœur) et sont montrés par des fragments réels (segments mot
 *   pour mot d'une vraie fiche, fait réel d'un maillon de chaîne,
 *   vrais thèmes de /essentiel et leur total) ;
 * - aucun accent rouge ou orange sur le hub : la DA ne connaît qu'un
 *   accent, le vert ; le rouge reste à la priorité d'examen (liste des
 *   infractions, hors de cette page) ;
 * - aucune destination du catalogue n'est dupliquée (le bloc de liens
 *   transversaux qui répétait /fondamentaux et /epreuves a disparu).
 */

import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import EntrainementHubPage from './page';

async function renderHub(): Promise<string> {
  const tree = await EntrainementHubPage();
  // renderToString échappe les apostrophes (&#x27;) et React sépare
  // les fragments de texte dynamiques par des commentaires : on
  // rétablit le texte tel que le candidat le lit.
  return renderToString(tree).replaceAll('&#x27;', '’').replaceAll('<!-- -->', '');
}

describe('/entrainement — récit d’usage (Lot 3)', () => {
  it('« Aujourd’hui » annonce ≈ 12 minutes, jamais une vingtaine', async () => {
    const html = await renderHub();
    expect(html).toContain('Aujourd’hui');
    expect(html).toContain('≈ 12 minutes');
    expect(html).not.toContain('vingtaine');
    expect(html).not.toContain('Commence ici');
  });

  it('les trois gestes sont des entrées directes depuis le hub', async () => {
    const html = await renderHub();
    expect(html).toContain('href="/entrainement/chaine"');
    expect(html).toContain('href="/essentiel"');
    expect(html).toContain('href="/infractions?vue=mot-pour-mot"');
  });

  it('les fragments sont le produit réel, pas une maquette', async () => {
    const html = await renderHub();
    // Par cœur : la fiche du fragment et ses segments mot pour mot.
    expect(html).toContain('L’empoisonnement');
    expect(html).toContain('UN ACTE D’EMPLOI OU D’ADMINISTRATION');
    expect(html).toContain('CONNAISSANCE DE LA NATURE MORTELLE DE LA SUBSTANCE EMPLOYÉE');
    expect(html).toContain('À savoir par cœur');
    // Chaîne : le fait réel du maillon Q3 (la question, jamais le corrigé).
    expect(html).toContain('Pendant la dispute, il saisit le téléphone de Léa D. et le brise en le jetant au sol.');
    expect(html).toContain('Maillon Q3 · à qualifier');
    // Essentiel : un vrai thème, son compteur, et le total réel des cartes.
    expect(html).toContain('Les crimes et délits contre les personnes');
    expect(html).toContain('69 fiches');
    expect(html).toContain('214 cartes');
  });

  it('aucun accent rouge ou orange sur le hub (DA : vert unique)', async () => {
    const html = await renderHub();
    expect(html).not.toContain('ij-danger');
    expect(html).not.toContain('ij-warning');
  });

  it('aucune destination du catalogue n’est dupliquée', async () => {
    const html = await renderHub();
    const count = (href: string) => html.split(`href="${href}"`).length - 1;
    expect(count('/fondamentaux')).toBe(1);
    expect(count('/epreuves')).toBe(1);
    expect(count('/infractions')).toBe(1);
  });

  it('le catalogue par épreuve est toujours là, après les gestes', async () => {
    const html = await renderHub();
    for (const titre of ['Quiz', 'Flashcards', 'Articulation de procédure', 'Examen blanc chronométré']) {
      expect(html).toContain(titre);
    }
    // Ordre du récit : Aujourd'hui, puis les gestes, puis le catalogue.
    expect(html.indexOf('hub-aujourdhui')).toBeLessThan(html.indexOf('hub-gestes'));
    expect(html.indexOf('hub-gestes')).toBeLessThan(html.indexOf('ent-1'));
  });
});
