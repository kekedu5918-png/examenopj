import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { type OfferId, OFFERS, resumeCheckoutPath } from '@/features/pricing/offers';

/** Affiché quand l’utilisateur est déjà connecté : les liens depuis /pricing ne doivent pas reboucler sur /inscription → /pricing. */
export function AlreadySignedInPanel({ offer = null }: { offer?: OfferId | null }) {
  return (
    <div className='space-y-4'>
      <div className='rounded-md border border-ij-warning/30 bg-ij-warning/10 px-3 py-2 text-sm text-ij-warning'>
        <p className='font-medium'>Vous êtes déjà connecté.</p>
        <p className='mt-1 text-ij-warning/90'>
          L&apos;essai de 7 jours concerne la création d&apos;un nouveau compte. En freemium, vous avez accès aux fiches de cours,
          au récapitulatif et à des quotas quotidiens quiz / flashcards. Pour tout débloquer, souscrivez au Premium
          (paiement sécurisé).
        </p>
      </div>
      <div className='flex flex-col gap-3'>
        {offer ? (
          <Button
            asChild
            className='w-full bg-ij-accent font-semibold text-ij-bg hover:bg-ij-accent-soft hover:text-ij-text'
          >
            <Link href={resumeCheckoutPath(offer)}>
              Continuer — {OFFERS[offer].name} {OFFERS[offer].priceLabel}
            </Link>
          </Button>
        ) : null}
        <Button
          asChild
          className='w-full bg-ij-accent font-semibold text-ij-bg hover:bg-ij-accent-soft hover:text-ij-text'
        >
          <Link href='/entrainement'>Accéder à l&apos;entraînement</Link>
        </Button>
        <Button asChild variant='outline' className='w-full border-ij-border text-ij-text hover:bg-ij-surface-2'>
          <Link href='/pricing'>Choisir une offre Premium</Link>
        </Button>
        <Button asChild variant='ghost' className='w-full text-ij-text-muted hover:text-ij-text'>
          <Link href='/'>Retour à l&apos;accueil</Link>
        </Button>
      </div>
    </div>
  );
}
