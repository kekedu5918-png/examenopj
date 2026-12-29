/**
 * ARCHIVÉ — jeu de fiches fondamentaux NON AFFICHÉ.
 *
 * Le jeu `FICHES` agrégé ici n'est consommé par aucune route, aucun
 * composant, aucune route API ni aucun test de couverture du site
 * (vérifié le 2026-12-28 — voir le contrôle d'affichage des fondamentaux).
 * Le contenu réellement lu par les candidats vit dans `content/cours/*.md`
 * et dans les synthèses `src/data/synthese-*.ts`.
 *
 * Ne pas corriger ces fichiers comme un contenu visible : ils sont
 * conservés comme référence historique, y compris les corrections
 * sourcées du 2026-12-28 (chambre de l'instruction, JAP, 7 synthèses).
 * Toute correction de fond doit être portée dans les surfaces visibles.
 */
import { FONDAMENTAUX_PART1 } from './fondamentaux-fiches-part1';
import { FONDAMENTAUX_PART2 } from './fondamentaux-fiches-part2';
import { FONDAMENTAUX_PART3 } from './fondamentaux-fiches-part3';
import { FONDAMENTAUX_PART4 } from './fondamentaux-fiches-part4';
import { FONDAMENTAUX_FROM_CHAPTERS } from './fondamentaux-from-chapters';
import type { Fiche } from './fondamentaux-types';

export const FICHES: Fiche[] = [
  ...FONDAMENTAUX_PART1,
  ...FONDAMENTAUX_PART2,
  ...FONDAMENTAUX_PART3,
  ...FONDAMENTAUX_PART4,
  ...FONDAMENTAUX_FROM_CHAPTERS,
];
