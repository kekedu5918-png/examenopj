import type { Metadata } from 'next';
import Link from 'next/link';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { LegalProse, LegalSection, LegalValue } from '@/components/legal/legal-prose';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { LEGAL_IDENTITY } from '@/constants/legal-identity';
import { APP_NAME } from '@/constants/site';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Politique de confidentialité';
const description = `Données collectées, finalités, sous-traitants, durées de conservation et droits sur le site ${APP_NAME}, outil de révision pour l'examen OPJ.`;

export const revalidate = 3600;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/politique-de-confidentialite' },
  ...openGraphForPage('/politique-de-confidentialite', title, description),
};

export default function PolitiqueDeConfidentialitePage() {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.legal} pad='default'>
      <LegalProse title='Politique de confidentialité' className='px-0 py-0'>
        <p>
          Cette page décrit les données personnelles traitées par {APP_NAME}, service en ligne gratuit d&apos;aide à
          la préparation de l&apos;examen d&apos;officier de police judiciaire (les souscriptions payantes ne sont pas
          encore ouvertes), la manière dont elles sont utilisées et les droits dont vous disposez, conformément au
          Règlement (UE) 2016/679 (RGPD) et à la loi Informatique et Libertés.
        </p>

        <LegalSection title='Responsable du traitement'>
          <p>
            Le responsable du traitement est l&apos;éditeur du site :{' '}
            <LegalValue value={LEGAL_IDENTITY.nom} label="nom de l'éditeur" /> (
            <LegalValue value={LEGAL_IDENTITY.formeJuridique} label='forme juridique' />
            ), <LegalValue value={LEGAL_IDENTITY.adresse} label='adresse complète' />. Son identité complète figure
            dans les{' '}
            <Link href='/mentions-legales' className='text-ij-accent underline-offset-2 hover:underline'>
              mentions légales
            </Link>
            . Pour toute question relative à vos données, vous pouvez passer par la{' '}
            <Link href='/contact' className='text-ij-accent underline-offset-2 hover:underline'>
              page Contact
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection title='Données collectées'>
          <ul className='list-disc space-y-1 pl-5'>
            <li>
              <strong>Données de compte :</strong> adresse e-mail et identifiants de connexion, gérés par notre
              prestataire d&apos;authentification (Supabase).
            </li>
            <li>
              <strong>Données de progression :</strong> résultats des entraînements (quiz, flashcards, exercices),
              parcours de révision et préférences enregistrées dans votre espace, nécessaires pour vous montrer votre
              avancement.
            </li>
            <li>
              <strong>Données d&apos;usage :</strong> événements de navigation et d&apos;utilisation du service,
              collectés par la mesure d&apos;audience uniquement après votre consentement (voir la section Cookies).
            </li>
            <li>
              <strong>Données de facturation :</strong> lorsque les souscriptions seront ouvertes, les paiements
              seront traités par Stripe ; l&apos;Éditeur ne collecte ni ne conserve les coordonnées bancaires
              complètes.
            </li>
            <li>
              <strong>Liste d&apos;attente (waitlist) :</strong> si tu laisses ton adresse e-mail dans un formulaire
              « Me prévenir » (page d&apos;accueil, page des tarifs ou page de l&apos;examen blanc), cette adresse
              est enregistrée dans notre base de données (Supabase) dans le seul but de te prévenir de
              l&apos;ouverture des sessions d&apos;examen blanc et, le cas échéant, de l&apos;ouverture des
              souscriptions. Aucun compte n&apos;est créé et aucune autre donnée n&apos;est collectée par ce
              formulaire.
            </li>
          </ul>
          <p>
            Aucune donnée n&apos;est vendue ni cédée à des fins publicitaires. Le service ne collecte pas de données
            sensibles au sens du RGPD.
          </p>
        </LegalSection>

        <LegalSection title='Finalités et bases légales'>
          <ul className='list-disc space-y-1 pl-5'>
            <li>
              <strong>Fourniture du service</strong> (création et gestion du compte, sauvegarde de la progression) :
              exécution du contrat, c&apos;est-à-dire des conditions d&apos;utilisation acceptées à
              l&apos;inscription.
            </li>
            <li>
              <strong>Sécurité et bon fonctionnement</strong> (prévention des abus, diagnostic technique) : intérêt
              légitime de l&apos;Éditeur.
            </li>
            <li>
              <strong>Amélioration du service et mesure d&apos;audience :</strong> votre consentement, recueilli par
              le panneau cookies et révocable à tout moment.
            </li>
            <li>
              <strong>Facturation</strong> (lorsque les souscriptions seront ouvertes) : exécution du contrat et
              obligations légales comptables et fiscales de l&apos;Éditeur.
            </li>
            <li>
              <strong>Liste d&apos;attente</strong> (être prévenu de l&apos;ouverture des sessions d&apos;examen
              blanc et des souscriptions) : ton consentement, matérialisé par l&apos;envoi du formulaire « Me
              prévenir ». Tu peux le retirer à tout moment via la{' '}
              <Link href='/contact' className='text-ij-accent underline-offset-2 hover:underline'>
                page Contact
              </Link>{' '}
              : ton adresse est alors supprimée de la liste et tu ne recevras pas l&apos;e-mail d&apos;ouverture.
            </li>
          </ul>
        </LegalSection>

        <LegalSection title='Durées de conservation'>
          <p>
            Les données de compte et de progression sont conservées tant que votre compte est actif, afin de vous
            donner accès au service et à votre avancement. À la suppression du compte, elles sont effacées ou
            anonymisées, sauf celles que l&apos;Éditeur doit conserver pour respecter une obligation légale (par
            exemple les pièces de facturation, pendant la durée exigée par les obligations comptables et fiscales
            applicables). Les données de mesure d&apos;audience sont conservées par le prestataire d&apos;analyse
            pour la durée nécessaire à l&apos;établissement de statistiques d&apos;usage, et ne sont collectées
            qu&apos;avec votre consentement.
          </p>
          <p>
            Les adresses e-mail de la liste d&apos;attente sont conservées jusqu&apos;à l&apos;envoi de l&apos;e-mail
            d&apos;ouverture des sessions concernées, ou jusqu&apos;à ta désinscription si elle intervient avant ;
            elles sont ensuite supprimées de la liste. Elles ne sont ni cédées, ni utilisées pour une autre
            finalité.
          </p>
        </LegalSection>

        <LegalSection title='Sous-traitants'>
          <p>
            Le service s&apos;appuie sur les prestataires techniques suivants, qui traitent les données pour le seul
            compte de l&apos;Éditeur :
          </p>
          <ul className='list-disc space-y-1 pl-5'>
            <li>
              <strong>Supabase</strong> — authentification des comptes et hébergement de la base de données
              (progression).
            </li>
            <li>
              <strong>Vercel</strong> — hébergement du site et mesures techniques de performance.
            </li>
            <li>
              <strong>PostHog</strong> — mesure d&apos;audience, uniquement après votre consentement, avec un
              hébergement des données dans l&apos;Union européenne.
            </li>
            <li>
              <strong>Stripe</strong> — traitement des paiements, lorsque les souscriptions seront ouvertes.
            </li>
          </ul>
          <p>
            Certains de ces prestataires sont établis hors de l&apos;Union européenne ; leurs traitements sont alors
            encadrés par les garanties prévues par le RGPD (clauses contractuelles types ou décision
            d&apos;adéquation, selon le prestataire).
          </p>
        </LegalSection>

        <LegalSection title='Vos droits'>
          <p>
            Vous disposez de droits d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition
            et de portabilité sur vos données, ainsi que du droit de retirer à tout moment votre consentement à la
            mesure d&apos;audience et à la liste d&apos;attente (sans effet sur les traitements déjà effectués). Vous pouvez exercer ces droits
            via la{' '}
            <Link href='/contact' className='text-ij-accent underline-offset-2 hover:underline'>
              page Contact
            </Link>
            , en précisant l&apos;adresse e-mail de votre compte. Vous pouvez également introduire une réclamation
            auprès de la CNIL (cnil.fr).
          </p>
        </LegalSection>

        <LegalSection title='Cookies'>
          <p>
            Le site utilise des cookies et traceurs strictement nécessaires à son fonctionnement (dont
            l&apos;enregistrement de votre choix en matière de cookies). Les cookies de mesure d&apos;audience
            (PostHog) ne sont déposés qu&apos;après votre consentement, recueilli par le panneau affiché lors de votre
            première visite. Vous pouvez modifier ou retirer ce consentement à tout moment grâce au lien{' '}
            <strong>« Gérer les cookies »</strong> en pied de page, qui rouvre le panneau de consentement.
          </p>
        </LegalSection>

        <p className='text-xs text-ij-text-muted'>Dernière mise à jour : 23 décembre 2026.</p>
      </LegalProse>
    </InteriorPageShell>
  );
}
