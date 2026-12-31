/**
 * Régénère toutes les icônes servies par le site depuis les sources maîtres
 * de la marque FRÉQUENCE (Lot 1 ; recoloration direction B au Lot 3 bis,
 * décision de Kevin du 2026-12-31) : tuile nuit N2 #101825, bande inclinée
 * −18° au filet sérigraphie (gyro #4D9FFF → blanc #F5F8FC → rouge
 * #E8382A, arrêts 52 % / 82 %), liseré et point « en service » au rouge
 * système — hex repris en littéraux de `src/lib/frequence.ts` (FQ_HEX) :
 *
 *   - scripts/icon-source/favicon.svg       → maître (grands formats)
 *   - scripts/icon-source/favicon-small.svg → variante optique petit format
 *                                             (bandes plus épaisses, point
 *                                             plus gros, utilisée pour
 *                                             16 et 32 px)
 *
 * Sorties (toutes générées, aucune n'est versionnée — voir .gitignore) :
 *   - public/icons/icon-192x192.png      (192, maître)
 *   - public/icons/icon-512x512.png      (512, maître)
 *   - public/icons/icon-512-maskable.png (512, maître réduit à ~80 % centré
 *                                         sur fond nuit N2 #101825 plein)
 *   - public/apple-touch-icon.png        (180, maître)
 *   - public/icons/icon-32.png           (32, variante optique)
 *   - public/icons/icon-16.png           (16, variante optique)
 *   - public/favicon.ico                 (conteneur ICO : rendus PNG
 *                                         16/32 px variante optique +
 *                                         48 px maître, embarqués)
 *
 * Le favicon est servi depuis `public/` (référencé explicitement dans
 * `src/app/layout.tsx`) plutôt que via la convention `src/app/favicon.ico` :
 * un fichier généré pendant le build ne peut pas être ramassé par la
 * convention de fichiers de Next, qui est résolue avant le `prebuild`.
 *
 * Ce script est branché en `prebuild` npm : `npm run build` (local et
 * Vercel) régénère donc systématiquement les icônes avant `next build`,
 * à temps pour le précache du service worker.
 *
 * Usage manuel : npm run pwa:icons
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const masterSvg = path.join(__dirname, 'icon-source', 'favicon.svg');
const smallSvg = path.join(__dirname, 'icon-source', 'favicon-small.svg');

const BG = '#101825';
const bgRgb = { r: 0x10, g: 0x18, b: 0x25, alpha: 1 };

for (const src of [masterSvg, smallSvg]) {
  if (!fs.existsSync(src)) {
    throw new Error(`Source d'icône introuvable : ${src}`);
  }
}

const masterBuf = await fs.promises.readFile(masterSvg);
const smallBuf = await fs.promises.readFile(smallSvg);

await fs.promises.mkdir(path.join(root, 'public', 'icons'), { recursive: true });

async function render(svgBuf, size, outPath) {
  await sharp(svgBuf, { density: 384 }).resize(size, size).png().toFile(outPath);
  console.log(`✓ ${path.relative(root, outPath)} (${size}×${size})`);
}

async function renderIcoBuffer(svgBuf, size) {
  // Entrées ICO aplaties sur le fond nuit N2 (pas de canal alpha,
  // comme le favicon.ico d'origine) : le motif couvre tout le canevas.
  return sharp(svgBuf, { density: 384 })
    .resize(size, size)
    .flatten({ background: BG })
    .png()
    .toBuffer();
}

// Grands formats depuis le maître.
await render(masterBuf, 192, path.join(root, 'public', 'icons', 'icon-192x192.png'));
await render(masterBuf, 512, path.join(root, 'public', 'icons', 'icon-512x512.png'));
await render(masterBuf, 180, path.join(root, 'public', 'apple-touch-icon.png'));

// Petits formats depuis la variante optique.
await render(smallBuf, 32, path.join(root, 'public', 'icons', 'icon-32.png'));
await render(smallBuf, 16, path.join(root, 'public', 'icons', 'icon-16.png'));

// Maskable : le dessin du maître réduit à ~80 % (410/512), centré sur un
// canevas 512 au fond nuit N2 plein, pour rester dans la zone de
// sécurité des masques adaptatifs.
const inner = await sharp(masterBuf, { density: 384 }).resize(410, 410).png().toBuffer();
await sharp({
  create: { width: 512, height: 512, channels: 4, background: bgRgb },
})
  .composite([{ input: inner, left: 51, top: 51 }])
  .png()
  .toFile(path.join(root, 'public', 'icons', 'icon-512-maskable.png'));
console.log(`✓ public/icons/icon-512-maskable.png (512×512, motif à 80 % sur fond ${BG})`);

// favicon.ico : conteneur ICO classique (en-tête ICONDIR + une entrée
// ICONDIRENTRY par taille), chaque entrée embarquant un rendu PNG complet
// (format accepté depuis Windows Vista et par tous les navigateurs).
const icoEntries = [
  { size: 16, png: await renderIcoBuffer(smallBuf, 16) },
  { size: 32, png: await renderIcoBuffer(smallBuf, 32) },
  { size: 48, png: await renderIcoBuffer(masterBuf, 48) },
];
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // réservé
header.writeUInt16LE(1, 2); // type 1 = icône
header.writeUInt16LE(icoEntries.length, 4);
let offset = 6 + icoEntries.length * 16;
const entryHeaders = icoEntries.map(({ size, png }) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // largeur (0 = 256)
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // hauteur
  entry.writeUInt8(0, 2); // pas de palette
  entry.writeUInt8(0, 3); // réservé
  entry.writeUInt16LE(1, 4); // plans de couleur
  entry.writeUInt16LE(32, 6); // bits par pixel
  entry.writeUInt32LE(png.length, 8); // taille des données
  entry.writeUInt32LE(offset, 12); // décalage des données
  offset += png.length;
  return entry;
});
const icoBuf = Buffer.concat([header, ...entryHeaders, ...icoEntries.map((e) => e.png)]);
await fs.promises.writeFile(path.join(root, 'public', 'favicon.ico'), icoBuf);
console.log(`✓ public/favicon.ico (ICO ${icoEntries.map((e) => e.size).join('/')}, ${icoBuf.length} octets)`);

console.log('Icônes FRÉQUENCE régénérées depuis scripts/icon-source/.');
