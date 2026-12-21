import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { type OfferId, OFFERS, resumeCheckoutPath } from '@/features/pricing/offers';

/** Affiché quand l’utilisateur est déjà connecté : les liens depuis /pricing ne doivent pas reboucler sur /inscription → /pricing. */
export function AlreadySignedInPanel({ offer = null }: { offer?: OfferId | null }) {
  return (
    <div className='space-y-4'>
      <div className='rounded-md border border-[#9a6b12]/30 bg-white px-3 py-2 text-sm text-[#9a6b12]'>
        <p className='font-medium'>Vous êtes déjà connecté.</p>
        <p className='mt-1 text-[#9a6b12]'>
          L&apos;essai de 7 jours concerne la création d&apos;un nouveau compte. En accès gratuit, vous avez accès aux fiches de cours,
          au récapitulatif et à des quotas quotidiens quiz / flashcards. Pour tout débloquer, souscrivez au Premium
          (paiement sécurisé).
        </p>
      </div>
      <div className='flex flex-col gap-3'>
        {offer ? (
          <Button
            asChild
            className='w-full bg-[#1b4d3e] font-semibold text-[#f7f7f5] hover:bg-[#e8efe9] hover:text-[#111113]'
          >
            <Link href={resumeCheckoutPath(offer)}>
              Continuer — {OFFERS[offer].name} {OFFERS[offer].priceLabel}
            </Link>
          </Button>
        ) : null}
        <Button
          asChild
          className='w-full bg-[#1b4d3e] font-semibold text-[#f7f7f5] hover:bg-[#e8efe9] hover:text-[#111113]'
        >
          <Link href='/entrainement'>Accéder à l&apos;entraînement</Link>
        </Button>
        <Button asChild variant='outline' className='w-full border-[#e6e6e1] text-[#111113] hover:bg-[#f1f1ee]'>
          <Link href='/pricing'>Choisir une offre Premium</Link>
        </Button>
        <Button asChild variant='ghost' className='w-full text-[#5f5f64] hover:text-[#111113]'>
          <Link href='/'>Retour à l&apos;accueil</Link>
        </Button>
      </div>
    </div>
  );
}
