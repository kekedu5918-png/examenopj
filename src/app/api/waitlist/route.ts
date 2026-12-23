import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getSupabaseAdminClient } from '@/libs/supabase/supabase-admin';

/**
 * Waitlist (cap-9, A-L1/A-C1/A-L2) :
 * - POST seul : le GET public qui exposait le compteur d'inscrits sans
 *   authentification est supprimé, et les réponses POST ne renvoient
 *   plus aucun compteur. Le composant n'en a pas besoin : il affiche
 *   seulement le message de confirmation.
 * - `source` identifie le placement (examen blanc, accueil, tarifs) ;
 *   valeur inconnue ou absente = 'examen-blanc' (placement historique).
 * - Messages au tutoiement, comme tout le site (A-C5).
 */
const SOURCES = ['examen-blanc', 'accueil', 'pricing'] as const;

const BODY = z.object({
  email: z.string().email(),
  source: z.enum(SOURCES).optional(),
});

const GENERIC_ERROR = 'Une erreur est survenue. Réessaie plus tard.';

function jsonGenericError(status: number) {
  return NextResponse.json({ error: GENERIC_ERROR }, { status });
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: 'Corps invalide' }, { status: 400 });
  }

  const parsed = BODY.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Email invalide' }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase().trim();
  const source = parsed.data.source ?? 'examen-blanc';

  try {
    const sb = getSupabaseAdminClient();

    const { error: insertError } = await sb.from('waitlist').insert({
      email,
      source,
    });

    if (insertError?.code === '23505') {
      return NextResponse.json({
        ok: true,
        message: 'Tu es déjà inscrit : tu seras prévenu à l’ouverture.',
      });
    }

    if (insertError) return jsonGenericError(500);

    return NextResponse.json({ ok: true });
  } catch {
    return jsonGenericError(500);
  }
}
