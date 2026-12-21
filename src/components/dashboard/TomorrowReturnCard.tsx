import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { TomorrowDue, WeakestTheme } from '@/lib/daily-habit';

/**
 * Rendez-vous de demain et point faible réel.
 *
 * « Demain » ne montre que des échéances SM-2 déjà planifiées (flashcards
 * et Par cœur séparés) ; ce qui est déjà dû est compté à part. Le rappel
 * de retour vit ici, dans la page : aucune notification n'est envoyée.
 * Le point faible vient des quiz réellement tentés, avec le nombre de
 * sessions derrière le record ; sans historique, rien n'est inventé.
 */

function dueLine(count: number, alreadyDue: number, unit: string): string {
  if (count === 0 && alreadyDue === 0) return `Aucune ${unit} à échéance demain`;
  const parts: string[] = [];
  if (count > 0) {
    parts.push(`${count} ${unit}${count > 1 ? 's' : ''} due${count > 1 ? 's' : ''} demain`);
  }
  if (alreadyDue > 0) {
    parts.push(
      `${alreadyDue} déjà due${alreadyDue > 1 ? 's' : ''} aujourd’hui ou avant, toujours là demain`,
    );
  }
  return parts.join(' · ');
}

export function TomorrowReturnCard({
  tomorrow,
  weakestTheme,
}: {
  tomorrow: TomorrowDue;
  weakestTheme: WeakestTheme | null;
}) {
  const tomorrowTotal = tomorrow.flashcardsDueTomorrow + tomorrow.parCoeurDueTomorrow;
  const alreadyTotal = tomorrow.flashcardsAlreadyDue + tomorrow.parCoeurAlreadyDue;

  return (
    <div className='grid items-start gap-4 lg:grid-cols-2'>
      <section
        id='dashboard-demain'
        className='h-card scroll-mt-24 p-4 sm:p-6'
        aria-labelledby='dashboard-demain-title'
      >
        <p className='h-eyebrow'>Demain</p>
        <h2
          id='dashboard-demain-title'
          className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'
        >
          {tomorrowTotal > 0
            ? `${tomorrowTotal} révision${tomorrowTotal > 1 ? 's' : ''} vous attend${tomorrowTotal > 1 ? 'ent' : ''} demain`
            : alreadyTotal > 0
              ? 'Rien de nouveau demain, vos révisions dues vous attendent'
              : 'Aucune échéance demain'}
        </h2>

        <ul className='mt-4 divide-y divide-ij-border'>
          <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
            <span className='font-semibold text-ij-text'>Flashcards</span>
            <span className='text-[15px] tabular-nums text-ij-text-muted'>
              {dueLine(tomorrow.flashcardsDueTomorrow, tomorrow.flashcardsAlreadyDue, 'carte')}
            </span>
          </li>
          <li className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3'>
            <span className='font-semibold text-ij-text'>Par cœur</span>
            <span className='text-[15px] tabular-nums text-ij-text-muted'>
              {dueLine(tomorrow.parCoeurDueTomorrow, tomorrow.parCoeurAlreadyDue, 'définition')}
            </span>
          </li>
        </ul>

        <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
          Revenez demain : votre mission se recomposera depuis ces échéances et vos résultats du
          jour. Un jour de repos ne casse pas votre série. Aucune notification ne vous sera
          envoyée — ce repère vous attendra ici.
        </p>
      </section>

      <section className='h-card p-4 sm:p-6' aria-labelledby='dashboard-point-faible-title'>
        <p className='h-eyebrow'>Point faible</p>
        {weakestTheme ? (
          <>
            <h2
              id='dashboard-point-faible-title'
              className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'
            >
              {weakestTheme.titre}
            </h2>
            <p className='mt-2 text-[15px] leading-relaxed text-ij-text-muted'>
              {weakestTheme.bestPercent < 80
                ? `Votre record sur ce thème est de ${Math.round(weakestTheme.bestPercent)} %, le plus bas parmi les thèmes tentés`
                : `C’est le plus bas de vos records par thème, à ${Math.round(weakestTheme.bestPercent)} %`}
              {` (${weakestTheme.attempts} session${weakestTheme.attempts > 1 ? 's' : ''} de quiz sur ce thème).`}
              {weakestTheme.attempts === 1
                ? ' Une seule session : à confirmer avant d’en faire une priorité durable.'
                : ''}
            </p>
            <Link
              href={weakestTheme.href}
              className='mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 py-2 text-sm font-semibold text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              Quiz ciblé sur ce thème
              <ArrowRight className='size-4' aria-hidden />
            </Link>
          </>
        ) : (
          <>
            <h2
              id='dashboard-point-faible-title'
              className='mt-1.5 font-ij-serif text-lg font-bold tracking-tight text-ij-text'
            >
              Pas encore de thème mesuré
            </h2>
            <p className='mt-2 text-[15px] leading-relaxed text-ij-text-muted'>
              Aucun quiz par thème enregistré pour le moment : votre point faible apparaîtra ici
              dès vos premiers résultats, sans estimation.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
