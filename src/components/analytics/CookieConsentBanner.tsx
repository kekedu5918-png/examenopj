'use client';

import { useEffect, useRef, useState } from 'react';

import { ANALYTICS_CONSENT_KEY, OPEN_COOKIE_CONSENT_EVENT } from '@/lib/analytics/consent';
import { cn } from '@/utils/cn';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-surface';

type Variante = 'barre' | 'hero' | 'frequence';

/**
 * Consentement cookies — bandeau compact **dans le flux**, rencontré
 * dès le premier écran (lot « accueil maximum », cycle 2, 2026-12-29).
 *
 * Historique du défaut, en trois temps : (1) la mini-barre flottante
 * recouvrait la scène de l'accueil et le bouton « Tester » des fiches ;
 * (2) différée à la première interaction, elle recouvrait le contenu
 * dès le premier scroll ; (3) intégrée au flux en fin de page, elle ne
 * recouvrait plus rien mais n'était rencontrée qu'après ~3,5 écrans de
 * scroll — un choix invisible n'est pas un choix (évaluation
 * indépendante du cycle 1 : 7,8/10, défaut N1). Ici, le panneau reste
 * dans le flux — il pousse le contenu au lieu de le couvrir, dans tous
 * les états — mais il est placé **au début du parcours** : juste après
 * le hero sur l'accueil (variante « hero », rendue par la page
 * d'accueil elle-même), en tête de page partout ailleurs (variante
 * « barre », rendue par le layout via CookieConsentBarreHaut, qui se
 * retire de l'accueil pour ne pas doubler la variante hero).
 *
 * Conformité : la mesure d'audience ne démarre qu'après consentement
 * (contrôle dans posthog-init.ts) — aucun cookie n'est déposé avant le
 * choix. Refuser est aussi simple qu'Accepter : deux boutons de même
 * taille, le refus en premier. Le choix reste modifiable à tout moment
 * via « Gérer les cookies » au pied de page : la réouverture fait
 * défiler la page jusqu'au panneau et y place le focus clavier.
 */
export function CookieConsentBanner({ variante = 'barre' }: { variante?: Variante }) {
  const [visible, setVisible] = useState(false);
  const [reopenTick, setReopenTick] = useState(0);
  const bandRef = useRef<HTMLElement>(null);
  const refuseRef = useRef<HTMLButtonElement>(null);

  // Première visite (aucun choix mémorisé) : le panneau fait partie de
  // la page dès le chargement, à sa place dans le flux.
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(ANALYTICS_CONSENT_KEY);
    } catch {
      stored = null;
    }
    if (stored === null) setVisible(true);
  }, []);

  // Réouverture à la demande (lien « Gérer les cookies » du pied de
  // page) : même panneau, même stockage — le nouveau choix écrase
  // l'ancien via choose(), et PostHog ne se chargera aux visites
  // suivantes que si le choix vaut « granted » (posthog-init.ts).
  useEffect(() => {
    const open = () => {
      setVisible(true);
      setReopenTick((t) => t + 1);
    };
    window.addEventListener(OPEN_COOKIE_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_COOKIE_CONSENT_EVENT, open);
  }, []);

  // Sans défilement guidé, le clic sur « Gérer les cookies » (en pied
  // de page) semblerait sans effet : on amène le visiteur au panneau
  // et on place le focus sur le premier choix.
  useEffect(() => {
    if (!visible || reopenTick === 0) return;
    const band = bandRef.current;
    if (band && typeof band.scrollIntoView === 'function') {
      band.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    refuseRef.current?.focus({ preventScroll: true });
  }, [visible, reopenTick]);

  if (!visible) return null;

  const choose = (value: 'granted' | 'denied') => {
    try {
      localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    } catch {
      // Stockage indisponible : on masque quand même le panneau pour la session.
    }
    setVisible(false);
    window.dispatchEvent(new Event('examenopj:analytics-consent'));
  };

  const contenu = (
    <>
      <p className='min-w-0 flex-1 text-[13px] leading-snug text-ij-text'>
        Cookies d’audience : seulement avec ton accord.{' '}
        <a
          href='/mentions-legales'
          className={cn('whitespace-nowrap font-semibold text-ij-accent underline', focusRing)}
        >
          En savoir plus
        </a>
      </p>
      <div className='flex shrink-0 gap-1.5'>
        <button
          ref={refuseRef}
          type='button'
          className={cn(
            'min-h-11 rounded-full border border-ij-border bg-ij-surface-2 px-4 py-2 text-sm font-semibold text-ij-text hover:bg-ij-border/40',
            focusRing,
          )}
          onClick={() => choose('denied')}
        >
          Refuser
        </button>
        <button
          type='button'
          className={cn(
            'min-h-11 rounded-full bg-ij-accent px-4 py-2 text-sm font-semibold text-ij-bg hover:opacity-95',
            focusRing,
          )}
          onClick={() => choose('granted')}
        >
          Accepter
        </button>
      </div>
    </>
  );

  if (variante === 'frequence') {
    // Surfaces FRÉQUENCE (accueil et hub depuis le Lot 3 de la
    // refonte) : même panneau, même choix, mêmes effets — habillage
    // nuit du système, dans le flux juste après le héros. La barre du
    // layout se retire sur ces surfaces (marque `data-frequence-surface`,
    // règle dans globals.css) : un seul panneau visible par page.
    return (
      <section
        ref={bandRef}
        role='dialog'
        data-cookie-banner
        aria-label='Cookies et mesure d’audience'
        className='fq-panel-2 flex flex-wrap items-center gap-3 px-4 py-2.5'
      >
        <p className='min-w-0 flex-1 text-[13px] leading-snug text-fq-text'>
          Cookies d’audience : seulement avec ton accord.{' '}
          <a
            href='/mentions-legales'
            className='whitespace-nowrap font-semibold text-fq-gyro underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fq-gyro/60'
          >
            En savoir plus
          </a>
        </p>
        <div className='flex shrink-0 gap-1.5'>
          <button
            ref={refuseRef}
            type='button'
            className='min-h-11 rounded-full border border-fq-line/20 bg-fq-n3 px-4 py-2 text-sm font-semibold text-fq-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fq-gyro/60'
            onClick={() => choose('denied')}
          >
            Refuser
          </button>
          <button
            type='button'
            className='min-h-11 rounded-full border border-fq-gyro px-4 py-2 text-sm font-semibold text-fq-gyro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fq-gyro/60'
            onClick={() => choose('granted')}
          >
            Accepter
          </button>
        </div>
      </section>
    );
  }

  if (variante === 'hero') {
    // Accueil : carte dans le flux, juste après le hero — rencontrée
    // dès le premier écran, elle ne couvre ni la scène (au-dessus) ni
    // les portes (poussées dessous).
    return (
      <div className='mx-auto max-w-6xl px-4 pt-1 sm:px-6 sm:pt-3'>
        <section
          ref={bandRef}
          role='dialog'
          data-cookie-banner
          aria-label='Cookies et mesure d’audience'
          className='flex items-center gap-3 rounded-2xl border border-ij-border bg-ij-surface px-3.5 py-1.5'
        >
          {contenu}
        </section>
      </div>
    );
  }

  // Partout ailleurs : bande en tête de page, dans le flux, sous
  // l'en-tête — rencontrée immédiatement, sans rien recouvrir.
  return (
    <section
      ref={bandRef}
      role='dialog'
      data-cookie-banner
      aria-label='Cookies et mesure d’audience'
      className='border-b border-ij-border bg-ij-surface'
    >
      <div className='mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6'>{contenu}</div>
    </section>
  );
}

/**
 * Montage layout de la variante « barre » : partout sauf sur
 * l'accueil, où la page rend sa propre variante « hero » (un seul
 * panneau VISIBLE par page, toujours). Le retrait sur l'accueil est
 * fait en CSS (globals.css : `body:has([data-home-light])`) plutôt
 * qu'en lisant la route côté client : importer la navigation dans ce
 * module alourdissait le JS partagé de toutes les pages (+8 Ko
 * mesurés sur le First Load de l'accueil), et la règle suit la
 * navigation cliente toute seule — la marque de l'accueil disparaît
 * du DOM dès qu'on le quitte, la barre réapparaît.
 */
export function CookieConsentBarreHaut() {
  return (
    <div data-cookie-barre-slot>
      <CookieConsentBanner variante='barre' />
    </div>
  );
}
