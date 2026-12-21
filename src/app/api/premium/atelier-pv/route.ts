import { NextResponse } from 'next/server';

import { MODELES_PV } from '@/data/modeles-pv';
import { SUJETS_REDACTION_PV } from '@/data/sujets-redaction-pv';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';

/**
 * Données de l'atelier rédaction PV (sujets + modèles de référence).
 * Contenu Premium : servi uniquement après vérification serveur
 * (abonnement, Pass annuel ou essai d'inscription via `hasPremiumAccess`),
 * jamais embarqué dans le bundle client public ni dans le HTML/RSC.
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function GET() {
  if (!(await hasPremiumAccess())) {
    return NextResponse.json(
      { error: 'Abonnement Premium requis.' },
      { status: 403, headers: NO_STORE },
    );
  }

  // Le repère interne de classement des sujets et modèles ne part pas
  // dans le payload : seul le contenu pédagogique est servi.
  const sujets = SUJETS_REDACTION_PV.map(({ fascicule: _fascicule, ...sujet }) => sujet);
  const modeles = MODELES_PV.map(({ fascicule: _fascicule, ...modele }) => modele);

  return NextResponse.json({ sujets, modeles }, { headers: NO_STORE });
}
