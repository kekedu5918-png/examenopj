import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Verrouillage des corrections factuelles procédure (fascicules officiels
 * F09/F11/F12/F14/F15, ME1, ME2, version 01/12/2025).
 * Chaque assertion correspond à une erreur corrigée : si une ancienne
 * valeur réapparaît (régénération, copier-coller), le test échoue.
 */
const root = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(root, rel), 'utf8');
const cours = (slug: string) => read(`content/cours/${slug}.md`);
const body = (slug: string) => cours(slug).split('---\n').slice(2).join('---\n');

describe('Corrections factuelles procédure — valeurs verrouillées', () => {
  it('GAV (ME2) : avis avocat sans délai, attente 2 h, pas « informé sous 3 heures »', () => {
    const gav = cours('garde-a-vue');
    expect(gav).not.toContain('informé sous 3 heures');
    expect(gav).toContain('sans délai');
    expect(gav).toMatch(/attente de 2 ?h|délai d’attente de 2 heures|2 heures/);
    expect(cours('entrainement-session-2026')).not.toContain('Avis avocat sous 3h');
    expect(cours('outils-oral-entrainement')).not.toContain('3h avis avocat');
  });

  it('GAV mineurs 13-16 (ME2) : prolongation possible si peine ≥ 5 ans', () => {
    const gav = cours('garde-a-vue');
    expect(gav).not.toContain('Pas de prolongation possible');
    expect(gav).toMatch(/13-16[\s\S]{0,400}≥ ?5 ans/);
    expect(cours('mineurs-cjpm')).not.toContain('représentant légal OBLIGATOIRE');
  });

  it('Nullités (F15) : la nullité textuelle exige un grief (art. 802)', () => {
    for (const slug of [
      'perquisition',
      'auditions',
      'controle-identite',
      'requisition-commission-rogatoire',
      'nullites-procedure',
      'outils-oral-entrainement',
    ]) {
      const txt = cours(slug);
      expect(txt, slug).not.toMatch(/nullité textuelle automatique/i);
      expect(txt, slug).not.toMatch(/Textuelle = automatique/);
      expect(txt, slug).not.toMatch(/pas besoin de démontrer un grief/i);
    }
    expect(cours('nullites-procedure')).toContain('802');
  });

  it('Mandats (F12) : définitions à l’art. 122 al. 2/4/5/6/8, dépôt du JLD', () => {
    const jld = cours('jld-mandats');
    expect(jld).not.toContain('122-1 CPP — Mandat d’amener');
    expect(jld).not.toContain('137 CPP = mandat de dépôt');
    for (const al of ['al. 2', 'al. 4', 'al. 5', 'al. 6', 'al. 8']) {
      expect(jld, al).toContain(`122 ${al}`);
    }
    expect(read('src/data/quiz-questions-fascicules-theorie.ts')).not.toContain('122-4 C.P.P.');
  });

  it('Contrôle d’identité (F11) : 78-2 al. 2 à 6, al. 7, al. 8, al. 9 à 17', () => {
    const ci = cours('controle-identite');
    expect(ci).toContain('78-2 al. 2 à 6');
    expect(ci).toContain('78-2 al. 7');
    expect(ci).toContain('78-2 al. 8');
    expect(ci).toContain('78-2 al. 9 à 17');
    expect(ci).not.toContain('Contrôle réquisitionné (art. 78-2 al. 2)');
    expect(cours('enquete-flagrance')).not.toContain('78-2 al. 1 C.P.P.');
  });

  it('Préliminaire (F11) : durée art. 75-3, plafond 5 ans, CO/PNAT 3 + 2', () => {
    const ep = cours('enquete-preliminaire');
    expect(ep).toContain('75-3');
    expect(ep).toContain('5 ans max');
    expect(ep).not.toMatch(/PRÉLIMINAIRE: 2 ans \+ 1 an\n/);
    expect(read('src/data/lecons-chapters.ts')).not.toContain('75-1 : durée max');
  });

  it('Stupéfiants : seul le trafic relève de la CO (706-73 3°), pas l’usage', () => {
    for (const slug of ['stupefiants-usage', 'stupefiants-trafic']) {
      const txt = cours(slug);
      expect(txt, slug).not.toContain('Stup = CO');
      expect(txt, slug).toContain('706-73 3°');
      expect(txt, slug).toMatch(/usage[\s\S]{0,160}n['’]en relève pas/i);
      expect(txt, slug).not.toContain('sans avocat possible jusqu’à 72 h');
    }
  });

  it('CRPC (F14) : forme de poursuite, pas alternative, pas de plafond 5 ans général', () => {
    const lecons = read('src/data/lecons-chapters.ts');
    expect(lecons).not.toContain('composition pénale, CRPC (art. 41-1');
    expect(lecons).toContain('CRPC = forme de poursuite');
    expect(read('src/data/fondamentaux-fiches-part2.ts')).not.toContain(
      'Ne vaut que pour les délits punis de ≤ 5 ans',
    );
  });

  it('Rapport de synthèse (ME1) : p. 259 et s., pas p. 67', () => {
    const modele = read('src/data/modeles-pv/rapport-synthese.ts');
    expect(modele).toContain('p. 259');
    expect(modele).not.toContain('p. 67');
    expect(modele).toContain("fascicule: 'ME1'");
  });

  it('Usage des armes (F09) : ordre 3.2.1 → 3.2.5, périple = 5e situation', () => {
    const armes = cours('usage-armes-forces-ordre');
    const schema = armes.slice(armes.indexOf('rows:'), armes.indexOf('blocs:'));
    const order = ['3.2.1)', '3.2.2', '3.2.3', '3.2.4', '3.2.5'].map((s) => schema.indexOf(s));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(armes).not.toContain('périple** à part');
    expect(body('usage-armes-forces-ordre')).toContain('Fuite de personnes (3.2.3)');
  });

  it('Réalignement : le corps de chaque fiche correspond à son titre', () => {
    const firstH2 = (slug: string) => body(slug).match(/^## .*$/m)?.[0] ?? '';
    expect(firstH2('armes-materiel-guerre')).toMatch(/armes/i);
    expect(firstH2('perquisition')).toMatch(/perquisitions/i);
    expect(firstH2('auditions')).toMatch(/audition/i);
    expect(firstH2('complicite-concours')).toMatch(/coaction|complicité/i);
    expect(firstH2('personne-morale-mineurs')).toMatch(/personnes morales/i);
    expect(body('sanction-penale')).toMatch(/bulletins/i);
    expect(body('sanction-penale')).toMatch(/peines criminelles/i);
    expect(firstH2('mineurs-cjpm')).not.toMatch(/harcèlement/i);
    expect(body('traites-dignite-personne')).toMatch(/harcèlement|traite/i);
    expect(firstH2('controle-identite')).toMatch(/contrôles d['’]identité/i);
    expect(body('stupefiants-usage')).toMatch(/trafic de stupéfiants/i);
    expect(body('stupefiants-usage')).not.toMatch(/EXTORSION 312-1/);
    expect(body('vols-escroquerie-extorsion')).toMatch(/EXTORSION 312-1/);
  });
});
