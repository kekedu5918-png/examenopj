#!/usr/bin/env node
/**
 * Contrôle du précache du service worker (après `npm run build`).
 *
 * Lit le manifeste précaché dans public/sw.js, additionne la taille réelle
 * des fichiers (public/ + .next/ pour /_next/*) et échoue si :
 * - le total dépasse le plafond (défaut 6 Mio, shell applicatif seul) ;
 * - une URL interdite est précachée (documents Premium, enquête Alpha,
 *   images de fiches, logo/og, anciennes images inutilisées).
 *
 * Usage : node scripts/check-precache.mjs [--max-mib=6]
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const swPath = join(root, 'public', 'sw.js');
if (!existsSync(swPath)) {
  console.error('public/sw.js introuvable : lancer `npm run build` d’abord.');
  process.exit(2);
}

const maxArg = process.argv.find((a) => a.startsWith('--max-mib='));
const maxMib = maxArg ? Number(maxArg.split('=')[1]) : 6;

const sw = readFileSync(swPath, 'utf8');
const urls = [...sw.matchAll(/\{url:"([^"]+)",revision:"[^"]*"\}/g)].map((m) => m[1]);
if (urls.length === 0) {
  console.error('Aucune entrée de précache trouvée dans public/sw.js.');
  process.exit(2);
}

const FORBIDDEN = [
  /\/enquetes\/(alpha|bravo)-/,
  /\/enquetes\/raster\//,
  /\/docs\/rapport-synthese-officiel\.pdf$/,
  /\/fondamentaux\/[^/]+\.(jpg|png)$/,
  /^\/(logo|og-[^/]+|example\d+|section-bg|hero-shape)\.png$/,
];

function fileSize(url) {
  const path = decodeURIComponent(url.replace(/^\//, ''));
  const candidates = path.startsWith('_next/')
    ? [join(root, '.next', path.slice('_next/'.length))]
    : [join(root, 'public', path)];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return statSync(candidate).size;
  }
  return null;
}

let total = 0;
const missing = [];
const forbidden = [];
const rows = [];
for (const url of urls) {
  if (FORBIDDEN.some((re) => re.test(url))) forbidden.push(url);
  const size = fileSize(url);
  if (size === null) missing.push(url);
  else {
    total += size;
    rows.push([size, url]);
  }
}

const mib = (bytes) => `${(bytes / 1048576).toFixed(2)} Mio`;
console.log(`Précache : ${urls.length} entrées, ${mib(total)} (plafond ${maxMib} Mio)`);
for (const [size, url] of rows.sort((a, b) => b[0] - a[0]).slice(0, 8)) {
  console.log(`  ${mib(size).padStart(9)}  ${url}`);
}
if (missing.length > 0) {
  console.error(`Fichiers introuvables pour ${missing.length} entrées : ${missing.slice(0, 5).join(', ')}`);
}
if (forbidden.length > 0) {
  console.error(`URLs interdites précachées : ${forbidden.join(', ')}`);
}
if (total > maxMib * 1048576) {
  console.error(`Précache trop lourd : ${mib(total)} > ${maxMib} Mio.`);
}
if (missing.length > 0 || forbidden.length > 0 || total > maxMib * 1048576) {
  process.exit(1);
}
console.log('Précache conforme.');
