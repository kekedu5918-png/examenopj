import { describe, expect, it } from 'vitest';

import { readMarkdownFile } from '@/lib/content/markdown';
import { splitMarkdownByH2, stripLeadingH1 } from '@/lib/fondamentaux/split-markdown-h2';

/**
 * Lot « Synthèses fondamentaux au gabarit chapitres » (2026-12-30) —
 * les paragraphes aplatis des §3.5 et §3.6 de la fiche
 * information-judiciaire ont été re-contenancés en tableaux markdown
 * (rendus en cartes empilées sur mobile par MarkdownArticle, comme les
 * 5 fiches qui ont déjà des tableaux). Preuve d'identité : le flux de
 * mots des cellules du tableau, lu dans l'ordre, est exactement celui
 * du paragraphe d'origine (fixtures ci-dessous, extraites du fichier
 * avant conversion) — aucun mot ajouté, retiré ou déplacé.
 */
const PARAGRAPHE_3_5 = "Décision Effet Ordonnance de renvoi Si charges suffisantes en matière délictuelle. Saisit le tribunal correctionnel Ordonnance de mise en accusation Art. 181 CPP — Matière criminelle. Saisit la cour d'assises ou la CCD. Couvre les vices de procédure (sauf cas limités) Ordonnance de non-lieu Art. 177 CPP — Absence de charges suffisantes ou causes d'irresponsabilité pénale Délais 1 mois si MCI détenu, 3 mois sinon pour soulever nullités post-175 CPP";
const PARAGRAPHE_3_6 = "Aspect Règle Composition Au moins une chambre par cour d'appel : un président et deux conseillers ; les fonctions du ministère public sont assurées par le procureur général (art. 191 CPP) Recours contre ses arrêts Pourvoi en cassation seulement Appels des ordonnances Elle connaît, par voie de requête directe ou d'appel, des ordonnances du juge d'instruction et du juge des libertés et de la détention ; elle peut confirmer, infirmer ou annuler l'acte litigieux (art. 185-186 CPP) Nullités Saisie par requête au cours de l'instruction, elle examine la régularité de la procédure soumise : elle annule les actes entachés et, s'il y échet, tout ou partie de la procédure ultérieure (art. 170, 173 et 206 CPP) Détention provisoire En cas de détention provisoire datant de 3 mois, une audience publique de contrôle de l'ensemble de la procédure peut intervenir : mise en liberté, nullité d'actes, évocation, co-saisine possibles (art. 221-3 CPP) Révision et évocation La révision s'exerce lorsque le juge d'instruction n'est plus en charge de l'affaire, essentiellement par un supplément d'information ; l'évocation, pendant que l'information est encore en cours, dessaisit le juge en totalité ou partiellement. Si elle n'évoque pas, elle peut laisser le juge initial poursuivre ou confier l'affaire à un autre juge d'instruction — sans pouvoir lui donner de directives (art. 205 et 207 CPP)";

function fluxMots(texte: string): string[] {
  return texte.replace(/\|/g, ' ').split(/\s+/).filter(Boolean);
}

/** Concatène en-têtes puis cellules d'un tableau markdown, ligne par ligne. */
function texteTableau(bodyMd: string): string {
  const lignes = bodyMd
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|') && !/^\|[\s|:-]+\|$/.test(l));
  return lignes
    .map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()).join(' '))
    .join(' ');
}

async function section(titre: string): Promise<string> {
  const { content } = await readMarkdownFile('cours/information-judiciaire.md');
  const sections = splitMarkdownByH2(stripLeadingH1(content));
  const found = sections.find((s) => s.title.startsWith(titre));
  if (!found) throw new Error(`section absente : ${titre}`);
  return found.bodyMd;
}

describe('information-judiciaire — tableaux §3.5 et §3.6 re-contenancés', () => {
  it('§3.6 : un vrai tableau markdown, flux de mots identique au paragraphe d’origine', async () => {
    const body = await section('3.6');
    expect(body).toContain('| Aspect | Règle |');
    expect(fluxMots(texteTableau(body))).toEqual(fluxMots(PARAGRAPHE_3_6));
  });

  it('§3.5 : un vrai tableau markdown, flux de mots identique au paragraphe d’origine', async () => {
    const body = await section('3.5');
    expect(body).toContain('| Décision | Effet |');
    expect(fluxMots(texteTableau(body))).toEqual(fluxMots(PARAGRAPHE_3_5));
  });
});
