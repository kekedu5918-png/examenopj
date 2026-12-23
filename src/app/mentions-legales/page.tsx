import type { Metadata } from 'next';
import Link from 'next/link';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { LegalProse, LegalSection, LegalValue } from '@/components/legal/legal-prose';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { LEGAL_IDENTITY } from '@/constants/legal-identity';
import { APP_NAME } from '@/constants/site';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Mentions légales';
const description = `Éditeur, hébergement, propriété intellectuelle et données personnelles du site ${APP_NAME}, outil de révision pour l'examen OPJ.`;

export const revalidate = 3600;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/mentions-legales' },
  ...openGraphForPage('/mentions-legales', title, description),
};

export default function MentionsLegalesPage() {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.legal} pad='default'>
      <LegalProse title='Mentions légales' className='px-0 py-0'>
        <LegalSection title='Éditeur du site'>
          <p>
            <strong>{APP_NAME}</strong> est un site indépendant d&apos;aide à la préparation de l&apos;examen
            d&apos;officier de police judiciaire, non affilié à l&apos;administration.
          </p>
          <ul className='list-none space-y-1'>
            <li>
              Éditeur : <LegalValue value={LEGAL_IDENTITY.nom} label="nom de l'éditeur" />
            </li>
            <li>
              Forme juridique : <LegalValue value={LEGAL_IDENTITY.formeJuridique} label='forme juridique' />
            </li>
            <li>
              Adresse : <LegalValue value={LEGAL_IDENTITY.adresse} label='adresse complète' />
            </li>
            <li>
              SIREN : <LegalValue value={LEGAL_IDENTITY.siren} label='numéro SIREN' />
            </li>
            <li>
              Immatriculation :{' '}
              <LegalValue value={LEGAL_IDENTITY.immatriculation} label='RCS/RM ou non-immatriculation' />
            </li>
            <li>
              TVA : <LegalValue value={LEGAL_IDENTITY.tva} label='TVA intracommunautaire ou franchise' />
            </li>
            <li>
              Directeur de la publication :{' '}
              <LegalValue value={LEGAL_IDENTITY.directeurPublication} label='nom du directeur de la publication' />
            </li>
            <li>
              Téléphone : <LegalValue value={LEGAL_IDENTITY.telephone} label='téléphone professionnel' />
            </li>
            <li>
              Contact :{' '}
              <Link href='/contact' className='text-ij-accent underline-offset-2 hover:underline'>
                page Contact
              </Link>
            </li>
          </ul>
        </LegalSection>

        <LegalSection title='Hébergement'>
          <p>
            Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723,
            États-Unis —{' '}
            <a
              href='https://vercel.com/legal/privacy-policy'
              className='text-ij-accent underline-offset-2 hover:underline'
              target='_blank'
              rel='noopener noreferrer'
            >
              vercel.com
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection title='Propriété intellectuelle'>
          <p>
            L&apos;ensemble des éléments du site (structure, textes, logos, interfaces, outils) est la propriété de
            l&apos;Éditeur, sauf mention contraire. Les contenus pédagogiques s&apos;appuient sur le programme
            officiel de l&apos;examen ; {APP_NAME} en propose une mise en forme et des outils de révision, sans se
            substituer aux supports institutionnels. Toute reproduction hors usage personnel est interdite sans
            autorisation écrite.
          </p>
        </LegalSection>

        <LegalSection title='Limitation de responsabilité'>
          <p>
            L&apos;Éditeur s&apos;efforce d&apos;assurer l&apos;exactitude des informations et leur mise à jour au
            regard des textes en vigueur, sans garantir leur exhaustivité. Le Service est un outil de révision : il ne
            constitue ni un cours officiel ni une garantie de réussite à l&apos;examen. L&apos;utilisateur reste seul
            responsable de l&apos;usage des contenus dans un cadre professionnel ou d&apos;examen.
          </p>
        </LegalSection>

        <LegalSection title='Données personnelles'>
          <p>
            Les données liées au compte (adresse e-mail, progression), à la facturation (via Stripe, sans conservation
            des coordonnées bancaires complètes) et, avec consentement, à la mesure d&apos;audience sont traitées
            conformément au Règlement (UE) 2016/679 (RGPD), pour la fourniture du Service et son amélioration. Elles ne
            sont ni vendues ni cédées à des fins publicitaires.
          </p>
          <p>
            Vous disposez de droits d&apos;accès, de rectification, d&apos;effacement, de limitation et
            d&apos;opposition, exerçables via la{' '}
            <Link href='/contact' className='text-ij-accent underline-offset-2 hover:underline'>
              page Contact
            </Link>
            . Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr). Les cookies de mesure
            d&apos;audience ne sont déposés qu&apos;après votre consentement, révocable à tout moment.
          </p>
          <p>
            Le détail des traitements (données collectées, finalités, durées de conservation, sous-traitants et
            exercice de vos droits) figure dans la{' '}
            <Link href='/politique-de-confidentialite' className='text-ij-accent underline-offset-2 hover:underline'>
              politique de confidentialité
            </Link>
            .
          </p>
        </LegalSection>

        <p className='text-xs text-ij-text-muted'>Dernière mise à jour : 23 décembre 2026.</p>
      </LegalProse>
    </InteriorPageShell>
  );
}
