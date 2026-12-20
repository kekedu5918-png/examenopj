/**
 * Régénère src/data/infraction-legacy-redirects.ts (ancien slug codé -> slug
 * lisible) depuis le catalogue infractions. À relancer si le catalogue change ;
 * le test src/utils/infraction-slug.test.ts échoue en cas de désynchronisation.
 * Usage : node scripts/generate-infraction-legacy-redirects.mjs
 */
import { writeFileSync } from 'node:fs';
import { createJiti } from 'jiti';

const jiti = createJiti(import.meta.url, {
  alias: { '@': new URL('../src', import.meta.url).pathname },
});
const { getInfractionsCatalog } = await jiti.import('../src/data/recapitulatif-data.ts');
const { buildInfractionSlugMap } = await jiti.import('../src/utils/infraction-slug.ts');

const catalog = getInfractionsCatalog();
const slugMap = buildInfractionSlugMap(catalog);
const entries = catalog.map((item) => `  '${item.id}': '${slugMap.get(item.id)}',`);
// Doublon homicide routier fusionné le 2026-12-20 : l'ancien identifiant de la
// ligne circulation redirige vers la fiche unique, pour ne pas casser les
// anciennes URL indexées/partagées.
entries.push("  'f03-circulation-r4': 'homicide-routier',");

const content = `/**
 * Anciens slugs codés des fiches infractions -> slug public lisible.
 * Fichier généré : ne pas éditer à la main, relancer
 * \`node scripts/generate-infraction-legacy-redirects.mjs\`.
 * Consommé par le middleware pour répondre en 301 sans embarquer tout le
 * catalogue dans le runtime edge.
 */
export const INFRACTION_LEGACY_REDIRECTS: Readonly<Record<string, string>> = {
${entries.join('\n')}
};
`;

writeFileSync(new URL('../src/data/infraction-legacy-redirects.ts', import.meta.url), content);
console.log(`${entries.length} redirections écrites.`);
