/** @vitest-environment jsdom */

/**
 * Axe 2 légal (2026-12-23) — page dédiée /politique-de-confidentialite :
 * elle rend un contenu réel et complet, et l'identité juridique reste
 * entièrement `null` dans LEGAL_IDENTITY (aucun champ rempli par ce lot :
 * ni nom, ni adresse, ni SIREN, ni médiateur inventés).
 */
import { afterEach, describe, expect, it } from 'vitest';

import { LEGAL_IDENTITY } from '@/constants/legal-identity';
import { cleanup, render, screen } from '@testing-library/react';

import PolitiqueDeConfidentialitePage from './page';

afterEach(() => {
  cleanup();
});

describe('/politique-de-confidentialite', () => {
  it('rend un contenu réel : responsable, données, droits, cookies', () => {
    render(<PolitiqueDeConfidentialitePage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Politique de confidentialité' })).toBeTruthy();
    for (const section of [
      'Responsable du traitement',
      'Données collectées',
      'Finalités et bases légales',
      'Durées de conservation',
      'Sous-traitants',
      'Vos droits',
      'Cookies',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: section })).toBeTruthy();
    }
    // Sous-traitants réels du site.
    for (const provider of ['Supabase', 'Vercel', 'PostHog', 'Stripe']) {
      expect(screen.getAllByText(new RegExp(provider)).length).toBeGreaterThan(0);
    }
    // Waitlist déclarée (cap-9 A-L1) : finalité, base (consentement), durée sans chiffre inventé.
    expect(screen.getAllByText(/Liste d.attente/).length).toBeGreaterThan(0);
    expect(screen.getByText(/être prévenu de l.ouverture des sessions d.examen blanc/)).toBeTruthy();
    expect(screen.getByText(/jusqu.à l.envoi de l.e-mail d.ouverture des sessions concernées/)).toBeTruthy();
    // Droits RGPD et voie d'exercice.
    expect(screen.getByText(/portabilité/)).toBeTruthy();
    expect(screen.getAllByRole('link', { name: 'page Contact' }).length).toBeGreaterThan(0);
    // Le responsable passe par les repères « à compléter », rien d'inventé.
    expect(screen.getAllByText(/à compléter/).length).toBeGreaterThan(0);
  });

  it('LEGAL_IDENTITY reste entièrement null (garde-fou du lot)', () => {
    for (const [field, value] of Object.entries(LEGAL_IDENTITY)) {
      expect(value, `LEGAL_IDENTITY.${field} doit rester null tant que Kevin n'a pas fourni la valeur`).toBeNull();
    }
  });
});
