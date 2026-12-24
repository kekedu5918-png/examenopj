import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getChaineCorrige } from '@/data/chaine/chaine-corriges';
import { getChaineSujet } from '@/data/chaine/chaine-sujets';

/**
 * Qualification en chaîne — livraison des corrigés, maillon par maillon.
 *
 * Verrou (même discipline que l'examen blanc et les copies annotées) :
 * les corrigés vivent dans un module `server-only`
 * (`src/data/chaine/chaine-corriges.ts`) qui n'entre dans aucun bundle
 * client ; le sujet public ne contient ni bonne réponse, ni article, ni
 * élément. Cette route ne livre le corrigé que d'UN maillon, et
 * seulement en réponse à la soumission de ce maillon :
 * - direction A : le choix du candidat est requis, la route renvoie le
 *   corrigé du maillon et si le choix était le bon ;
 * - direction B : la production écrite du candidat est requise
 *   (non vide), la route renvoie le corrigé du maillon pour
 *   l'auto-coche — jamais la grille d'un maillon non encore produit,
 *   jamais la chaîne entière d'un coup.
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

const bodySchema = z.object({
  sujetId: z.string().min(1).max(80),
  maillonIndex: z.number().int().min(0).max(10),
  mode: z.enum(['guidee', 'libre']),
  /** Direction A : index de l'option choisie. Direction B : production écrite. */
  choix: z.number().int().min(0).max(10).optional(),
  production: z.string().max(2000).optional(),
});

export async function POST(request: Request) {
  let body: z.infer<typeof bodySchema>;
  try {
    body = bodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400, headers: NO_STORE });
  }

  const sujet = getChaineSujet(body.sujetId);
  const corrigeSujet = getChaineCorrige(body.sujetId);
  if (!sujet || !corrigeSujet || body.maillonIndex >= sujet.maillons.length) {
    return NextResponse.json({ error: 'Maillon introuvable.' }, { status: 404, headers: NO_STORE });
  }

  if (body.mode === 'guidee' && typeof body.choix !== 'number') {
    return NextResponse.json(
      { error: 'Choix requis pour révéler le corrigé.' },
      { status: 400, headers: NO_STORE },
    );
  }
  if (body.mode === 'libre' && !(body.production && body.production.trim().length >= 3)) {
    return NextResponse.json(
      { error: 'Production écrite requise pour révéler le corrigé.' },
      { status: 400, headers: NO_STORE },
    );
  }

  const corrige = corrigeSujet.maillons[body.maillonIndex];
  return NextResponse.json(
    {
      maillonIndex: body.maillonIndex,
      correct: body.mode === 'guidee' ? body.choix === corrige.bonneOption : null,
      corrige,
    },
    { headers: NO_STORE },
  );
}
