/**
 * Découpe un champ récap (matériel / moral) pour l’onglet Récapitulatif :
 * chaque segment séparé par un saut de ligne ou par « / » devient une puce à part.
 * (Les données source utilisent souvent « élément1 / élément2 » sur une seule ligne.)
 *
 * Le « / » NE coupe PAS à l’intérieur d’un segment en gras `**…**` :
 * les formulations mot pour mot contiennent des « ET/OU » (« **CONSCIENCE
 * DE COMMETTRE UN ACTE QUI VA AFFECTER L'INTÉGRITÉ PHYSIQUE ET/OU
 * PSYCHIQUE D'AUTRUI** »). L’ancien découpage aveugle scindait le gras en
 * deux moitiés orphelines, et le rendu affichait les marqueurs `**` bruts
 * au candidat (fiche Violences, diagnostic du 2026-12-29 — 22 segments
 * touchés sur 10 fiches). Le balayage est verrouillé par
 * `recap-bullets.test.ts` et le garde catalogue
 * `infractions-segments-garde.test.ts`.
 */
function stripLeadingBullet(s: string): string {
  return s.replace(/^\s*[-–•·.]+\s*/, '').trim();
}

function splitLineBySlash(line: string): string[] {
  const parts: string[] = [];
  let current = '';
  let inBold = false;
  for (let i = 0; i < line.length; i += 1) {
    if (line.startsWith('**', i)) {
      if (!inBold && !line.includes('**', i + 2)) {
        // Parité en fin de ligne : un `**` ouvrant sans fermant plus
        // loin sur la ligne est un marqueur ORPHELIN. L'ancien code le
        // basculait quand même : `inBold` restait vrai jusqu'au bout,
        // les « / » suivants ne coupaient plus (segments fusionnés)
        // et le marqueur restait affiché brut. Ici on le neutralise :
        // il est retiré du texte et ne protège aucun « / ».
        i += 1;
        continue;
      }
      inBold = !inBold;
      current += '**';
      i += 1;
      continue;
    }
    if (line[i] === '/' && !inBold) {
      parts.push(current);
      current = '';
      continue;
    }
    current += line[i];
  }
  parts.push(current);
  // La neutralisation d'un `**` orphelin peut laisser un double espace
  // (« B ** C » → « B  C ») : les segments affichés sont normalisés.
  return parts
    .map((s) => stripLeadingBullet(s.trim().replace(/\s{2,}/g, ' ')))
    .filter(Boolean);
}

export function splitRecapElements(text: string): string[] {
  const t = text.trim();
  if (!t || t === '—') return [];

  const lines = t
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const out: string[] = [];
  for (const line of lines) {
    out.push(...splitLineBySlash(line));
  }
  return out;
}
