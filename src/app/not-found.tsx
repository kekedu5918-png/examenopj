import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * 404 personnalisée (DA H). Un seul title : le template du layout racine
 * ajoute le suffixe « | ExamenOPJ — Préparation OPJ 2027 », on ne redéclare
 * ni openGraph ni twitter ici pour ne pas dupliquer les méta du layout.
 * Le marqueur data-page-not-found permet à FloatingQuickFlashcards de se
 * masquer (le pathname d'une URL inconnue ne peut pas être listé).
 */
export const metadata: Metadata = {
  title: 'Page introuvable',
  description:
    "Cette page n'existe pas ou a été déplacée. Revenez à l'accueil, aux fondamentaux ou au référentiel des infractions pour continuer votre préparation OPJ.",
  robots: { index: false, follow: true },
};

const links = [
  { href: '/', label: "Retour à l'accueil", primary: true },
  { href: '/fondamentaux', label: 'Fondamentaux', primary: false },
  { href: '/infractions', label: 'Infractions', primary: false },
] as const;

export default function NotFound() {
  return (
    <section
      data-page-not-found
      aria-labelledby='not-found-title'
      className='mx-auto flex w-full max-w-3xl flex-col items-start px-4 py-14 sm:px-6 md:py-20'
    >
      <p className='h-eyebrow'>Erreur 404</p>
      <h1 id='not-found-title' className='mt-3 text-4xl leading-[1.08] tracking-tight sm:text-5xl'>
        Cette page est introuvable.
      </h1>
      <p className='mt-4 max-w-xl leading-relaxed text-ij-text-muted sm:text-lg'>
        L&apos;adresse demandée n&apos;existe pas ou la fiche a été déplacée. Rien n&apos;est perdu :
        reprenez votre préparation depuis l&apos;accueil, les fondamentaux ou le référentiel des
        infractions.
      </p>
      <div className='mt-7 flex flex-col gap-2.5 self-stretch sm:flex-row sm:flex-wrap sm:self-auto'>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={
              link.primary
                ? 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ij-accent px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg'
                : 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ij-border bg-ij-surface px-6 py-3 font-semibold text-ij-text transition-colors hover:border-ij-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg'
            }
          >
            {link.label}
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        ))}
      </div>
    </section>
  );
}
