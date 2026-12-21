import { NextResponse } from 'next/server';

import { SUJETS_RAPPORT_SYNTHESE } from '@/data/sujets-rapport-synthese';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { pieceJointeToModelePV } from '@/lib/piece-jointe-to-modele';

/**
 * Données de l'atelier rapport de synthèse (sujets + pièces du dossier).
 * Contenu Premium : servi uniquement après vérification serveur
 * (abonnement, Pass annuel ou essai d'inscription via `hasPremiumAccess`),
 * jamais embarqué dans le bundle client public ni dans le HTML/RSC.
 *
 * Les pièces sont converties en `ModelePV` côté serveur : le client n'a
 * ainsi pas à importer `pieceJointeToModelePV`, qui tire les en-têtes
 * SDCP de `@/data/modeles-pv/plainte-sdcp-shared` dans le bundle public.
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

  const sujets = SUJETS_RAPPORT_SYNTHESE.map((sujet) => ({
    ...sujet,
    piecesModeles: sujet.pieces.map((piece, index) => {
      const { fascicule: _fascicule, ...modele } = pieceJointeToModelePV(piece, index);
      return modele;
    }),
  }));

  return NextResponse.json({ sujets }, { headers: NO_STORE });
}
