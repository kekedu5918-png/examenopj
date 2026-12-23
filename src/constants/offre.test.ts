import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  OFFRE_ESSAI_JOURS,
  OFFRE_ESSAI_LABEL,
  OFFRE_FAQ_DIFFERENCE,
  OFFRE_GRATUIT_FEATURES,
  OFFRE_PREMIUM_FEATURES,
} from '@/constants/offre';
import { HOME_PAGE_FAQ_ITEMS } from '@/data/home-faq';
import {
  FREEMIUM_FLASHCARDS_PER_DAY,
  FREEMIUM_QUIZ_QUESTIONS_PER_DAY,
} from '@/features/access/get-content-access';
import { TRIAL_DAYS } from '@/features/access/trial-window';

/**
 * Verrouillage de l'offre affichée sur la réalité des gardes d'accès :
 * fondamentaux, infractions et mode Par cœur sont en accès libre
 * (aucune garde sur /fondamentaux ni /infractions) ; Premium vend
 * l'atelier PV, le rapport, les enquêtes, les méthodologies et
 * l'illimité. Si une garde change, ce test doit être relu avec Kevin
 * avant de modifier les textes.
 */
describe('offre affichée = accès réel', () => {
  it('le gratuit annonce fondamentaux, infractions et Par cœur en accès libre', () => {
    const gratuit = OFFRE_GRATUIT_FEATURES.join(' ');
    expect(gratuit).toContain('46 fiches fondamentaux en accès libre');
    expect(gratuit).toContain('168 infractions');
    expect(gratuit).toContain('Par cœur');
  });

  it('le Premium ne vend jamais ce qui est déjà gratuit', () => {
    const premium = OFFRE_PREMIUM_FEATURES.join(' ').toLowerCase();
    expect(premium).not.toContain('par cœur');
    expect(premium).not.toContain('fondamentaux');
    expect(premium).not.toContain('168 infractions');
  });

  it('le Premium vend ce que les gardes verrouillent réellement', () => {
    const premium = OFFRE_PREMIUM_FEATURES.join(' ');
    expect(premium).toContain('rédaction de PV');
    expect(premium).toContain('Rapport de synthèse');
    expect(premium).toContain('enquêtes Premium d’entraînement');
    expect(premium).toContain('illimités');
  });

  it('les quotas annoncés sont ceux du code', () => {
    const gratuit = OFFRE_GRATUIT_FEATURES.join(' ');
    expect(gratuit).toContain(`${FREEMIUM_QUIZ_QUESTIONS_PER_DAY} questions de quiz`);
    expect(gratuit).toContain(`${FREEMIUM_FLASHCARDS_PER_DAY} flashcards`);
  });

  it('l’essai annoncé est celui du code, sans carte bancaire', () => {
    expect(OFFRE_ESSAI_JOURS).toBe(TRIAL_DAYS);
    expect(OFFRE_ESSAI_LABEL).toContain(`${TRIAL_DAYS} jours`);
    expect(OFFRE_ESSAI_LABEL).toContain('sans carte bancaire');
  });

  it('la FAQ dit la même chose que l’accueil (source partagée)', () => {
    const difference = HOME_PAGE_FAQ_ITEMS.find((i) => i.question.includes('gratuit et Premium'));
    expect(difference?.answer).toBe(OFFRE_FAQ_DIFFERENCE);
    expect(OFFRE_FAQ_DIFFERENCE).toContain('En gratuit, tu as déjà');
    expect(OFFRE_FAQ_DIFFERENCE).not.toContain('sous-ensemble');
  });

  it('l’accueil ne consomme plus les cartes d’offres : renvoi discret vers /pricing (chantier 2)', () => {
    // Revue générale 2026-12-23, chantier 2 : les tarifs complets
    // (3 cartes nourries des OFFRE_*_FEATURES) ont quitté l’accueil
    // pour /pricing ; la recherche n’est plus une porte du hero.
    // Les constantes partagées restent verrouillées ci-dessus contre
    // les gardes d’accès réels.
    const home = readFileSync(
      join(process.cwd(), 'src/components/home/home-page-client.tsx'),
      'utf8',
    );
    expect(home).not.toContain('OFFRE_GRATUIT_FEATURES');
    expect(home).not.toContain('OFFRE_PREMIUM_FEATURES');
    expect(home).not.toContain('OFFRE_PASS_FEATURES');
    expect(home).not.toContain("action='/recherche'");
    expect(home).toContain("href='/pricing'");
    expect(home).toContain('Voir les tarifs');
  });
});
