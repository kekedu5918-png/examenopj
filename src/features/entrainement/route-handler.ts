import { NextResponse } from 'next/server';

import {
  type Actor,
  defaultDeps,
  type EntrainementDeps,
  EntrainementError,
  resolveActor,
  VISITOR_COOKIE_NAME,
  VISITOR_COOKIE_OPTIONS,
  visitorCookieValue,
} from './server';

import 'server-only';

/**
 * Enveloppe commune des routes d'entraînement : résolution d'acteur,
 * réponses `no-store` (contenu distribué par quota, jamais mis en cache
 * partagé), réémission du cookie visiteur signé et erreurs structurées
 * (quota épuisé = 429 avec l'état du quota pour l'UI).
 */

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function handleEntrainement<T>(
  run: (actor: Actor, deps: EntrainementDeps) => Promise<T> | T,
): Promise<NextResponse> {
  const deps = defaultDeps();
  let actor: Actor | null = null;
  try {
    actor = await resolveActor(deps);
    const body = await run(actor, deps);
    const response = NextResponse.json(body, { headers: NO_STORE });
    response.cookies.set(VISITOR_COOKIE_NAME, visitorCookieValue(actor, deps), {
      ...VISITOR_COOKIE_OPTIONS,
    });
    return response;
  } catch (error) {
    if (error instanceof EntrainementError) {
      const response = NextResponse.json(
        {
          error: error.message,
          code: error.code,
          ...(error.quota ? { quota: error.quota } : {}),
          ...(error.parisDay ? { parisDay: error.parisDay } : {}),
        },
        { status: error.status, headers: NO_STORE },
      );
      if (actor) {
        response.cookies.set(VISITOR_COOKIE_NAME, visitorCookieValue(actor, deps), {
          ...VISITOR_COOKIE_OPTIONS,
        });
      }
      return response;
    }
    console.error('[entrainement]', error);
    return NextResponse.json(
      { error: 'Erreur serveur, réessayez dans un instant.', code: 'server_error' },
      { status: 500, headers: NO_STORE },
    );
  }
}

export async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = (await request.json()) as unknown;
    if (body && typeof body === 'object' && !Array.isArray(body)) {
      return body as Record<string, unknown>;
    }
  } catch {
    /* corps absent ou invalide : traité comme vide, la validation tranche */
  }
  return {};
}
