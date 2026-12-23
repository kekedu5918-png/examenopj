import { NextResponse } from 'next/server';

import { COPIE_MODELE_E1 } from '@/data/methodo/copie-modele-e1';
import {
  COPIE_COMPLETE_E2,
  COPIES_CALIBRATION_E1,
  COPIES_CALIBRATION_E2,
  ETIQUETTE_COPIES,
} from '@/data/methodo/copies-calibration';
import { getContentAccess } from '@/features/access/get-content-access';

/**
 * Contenu Premium de `/methodologie/copies-annotees` (suite du modèle
 * de copie E1 + notation, copies de calibration annotées, copie
 * complète E2), servi uniquement après vérification serveur de
 * l'accès (`getContentAccess`, tier `full`).
 *
 * Depuis le lot cap-9-2, la page est en ISR : son HTML public contient
 * les sujets et l'aperçu gratuit, plus les verrous Premium. Le contenu
 * débloqué transite par cette route `private, no-store` et est rendu
 * côté client par `CopiesAnnoteesUnlock` — les modules de données
 * restent `server-only`, rien n'entre dans un bundle client (même
 * discipline que `/api/premium/atelier-pv`).
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function GET() {
  const access = await getContentAccess();
  if (access.tier !== 'full') {
    return NextResponse.json({ error: 'Abonnement Premium requis.' }, { status: 403, headers: NO_STORE });
  }

  return NextResponse.json(
    {
      copieModeleSuite: COPIE_MODELE_E1.sections.filter((s) => !s.apercuGratuit),
      copieModeleNotation: COPIE_MODELE_E1.notation,
      copiesCalibrationE1: COPIES_CALIBRATION_E1,
      copiesCalibrationE2: COPIES_CALIBRATION_E2,
      copieCompleteE2: COPIE_COMPLETE_E2,
      etiquetteCopies: ETIQUETTE_COPIES,
    },
    { headers: NO_STORE },
  );
}
