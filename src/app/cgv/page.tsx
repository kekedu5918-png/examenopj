import type { Metadata } from 'next';
import Link from 'next/link';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { LegalProse, LegalSection, LegalValue } from '@/components/legal/legal-prose';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { LEGAL_IDENTITY } from '@/constants/legal-identity';
import { openGraphForPage } from '@/utils/seo-metadata';

const cgvTitle = 'Conditions générales de vente';
const cgvDescription =
  'Offres ExamenOPJ : abonnement mensuel 4,99 € sans engagement ou Pass annuel 30 € pour 12 mois, garantie satisfait ou remboursé 14 jours. Souscription en ligne bientôt ouverte.';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: cgvTitle,
  description: cgvDescription,
  alternates: { canonical: '/cgv' },
  ...openGraphForPage('/cgv', cgvTitle, cgvDescription),
};

export default function CgvPage() {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.legal} pad='default'>
      <LegalProse title='Conditions générales de vente (CGV)' className='px-0 py-0'>
        <p className='rounded-xl border border-ij-border bg-ij-surface px-5 py-4 text-sm leading-relaxed'>
          <strong>Souscription en ligne bientôt ouverte.</strong> À ce jour, aucun paiement ne peut être effectué
          sur le site et aucun abonnement ne peut être souscrit. Les présentes conditions décrivent les offres,
          les prix et les règles (renouvellement, résiliation, garantie satisfait ou remboursé de 14 jours) qui
          s&apos;appliqueront dès l&apos;ouverture des souscriptions. L&apos;identité complète de l&apos;Éditeur
          et le médiateur de la consommation seront renseignés avant cette ouverture.
        </p>

        <LegalSection title='1. Objet et éditeur'>
          <p>
            Les présentes conditions régissent la vente des offres payantes du service <strong>ExamenOPJ</strong>{' '}
            (ci-après le « Service »), outil de révision en ligne pour l&apos;examen d&apos;officier de police
            judiciaire. Le Service est édité par{' '}
            <LegalValue value={LEGAL_IDENTITY.nom} label="nom de l'éditeur" /> (
            <LegalValue value={LEGAL_IDENTITY.formeJuridique} label='forme juridique' />
            ), dont l&apos;adresse est <LegalValue value={LEGAL_IDENTITY.adresse} label='adresse' />, SIREN{' '}
            <LegalValue value={LEGAL_IDENTITY.siren} label='SIREN' /> (ci-après « l&apos;Éditeur »). L&apos;identité
            complète de l&apos;Éditeur figure dans les{' '}
            <Link href='/mentions-legales' className='text-ij-accent underline-offset-2 hover:underline'>
              mentions légales
            </Link>
            . Le Service est un site indépendant, non affilié à l&apos;administration.
          </p>
        </LegalSection>

        <LegalSection title='2. Offres et prix'>
          <p>Deux offres Premium donnent accès à l&apos;ensemble du contenu payant du Service :</p>
          <ul className='list-disc space-y-1 pl-5'>
            <li>
              <strong>Abonnement mensuel : 4,99 € TTC par mois</strong>, sans engagement. Il se renouvelle
              automatiquement chaque mois jusqu&apos;à résiliation par l&apos;utilisateur.
            </li>
            <li>
              <strong>Pass annuel : 30 € TTC en paiement unique</strong>, pour <strong>12 mois d&apos;accès</strong>{' '}
              à compter de la date d&apos;achat. Le Pass ne se renouvelle pas automatiquement ; à son expiration,
              l&apos;accès Premium prend fin sauf nouvel achat.
            </li>
          </ul>
          <p>
            Les prix sont indiqués en euros, toutes taxes comprises. Le prix applicable est celui affiché sur la page{' '}
            <Link href='/pricing' className='text-ij-accent underline-offset-2 hover:underline'>
              Tarifs
            </Link>{' '}
            au moment de la commande. Toute évolution du prix de l&apos;abonnement mensuel sera annoncée avant son
            application au renouvellement suivant ; le prix d&apos;un Pass déjà acheté ne change jamais.
          </p>
        </LegalSection>

        <LegalSection title='3. Commande et compte'>
          <p>
            La commande suppose la création d&apos;un compte avec une adresse e-mail valide et l&apos;acceptation des
            présentes CGV. L&apos;accès Premium est activé immédiatement après confirmation du paiement.
            L&apos;utilisateur est responsable de la confidentialité de ses identifiants ; le compte est personnel et
            ne peut pas être partagé.
          </p>
        </LegalSection>

        <LegalSection title='4. Paiement'>
          <p>
            Le paiement est réalisé par carte bancaire via le prestataire <strong>Stripe</strong>, qui héberge la page
            de paiement. L&apos;Éditeur ne collecte ni ne conserve les coordonnées bancaires complètes.
          </p>
        </LegalSection>

        <LegalSection title='5. Durée et résiliation'>
          <p>
            L&apos;abonnement mensuel peut être résilié à tout moment depuis l&apos;espace personnel, sans frais ni
            justification. La résiliation prend effet à l&apos;échéance de la période mensuelle en cours : l&apos;accès
            Premium reste ouvert jusqu&apos;à cette date, et aucun nouveau prélèvement n&apos;intervient ensuite. Le
            Pass annuel prend fin automatiquement au terme de ses 12 mois, sans démarche de l&apos;utilisateur.
          </p>
        </LegalSection>

        <LegalSection title='6. Rétractation et remboursement'>
          <p>
            Deux mécanismes distincts, qui s&apos;appliqueront dès l&apos;ouverture des souscriptions, permettent
            d&apos;obtenir un remboursement pendant les 14 premiers jours : la garantie commerciale de
            l&apos;Éditeur (a) et le droit de rétractation légal (b).
          </p>
          <p>
            <strong>(a) Garantie commerciale « satisfait ou remboursé » :</strong> pendant{' '}
            <strong>14 jours après l&apos;achat</strong>, l&apos;utilisateur peut demander le remboursement intégral
            de son abonnement mensuel ou de son Pass annuel, sans justification, par simple e-mail via la page{' '}
            <Link href='/contact' className='text-ij-accent underline-offset-2 hover:underline'>
              Contact
            </Link>{' '}
            en indiquant l&apos;adresse e-mail du compte et la date d&apos;achat. Cette garantie est un engagement
            volontaire de l&apos;Éditeur ; elle s&apos;applique indépendamment du droit de rétractation ci-dessous,
            y compris si celui-ci a été perdu dans les conditions du (b).
          </p>
          <p>
            <strong>(b) Droit de rétractation légal :</strong> conformément aux articles L. 221-18 et suivants du
            Code de la consommation, le consommateur dispose d&apos;un délai de 14 jours à compter de la conclusion
            du contrat pour exercer son droit de rétractation, sans avoir à motiver sa décision. Il peut l&apos;exercer
            via la page Contact ou au moyen du formulaire type reproduit en annexe des présentes conditions.
          </p>
          <p>
            <strong>Exception propre au contenu numérique :</strong> le Service est un contenu numérique fourni sur
            un support immatériel, auquel l&apos;accès est activé immédiatement après le paiement. Conformément à
            l&apos;article L. 221-28, 13° du Code de la consommation, si l&apos;utilisateur demande expressément
            l&apos;accès immédiat au Service avant la fin du délai de rétractation et reconnaît qu&apos;il perd
            alors son droit de rétractation, ce droit ne peut plus être exercé une fois l&apos;accès fourni avec cet
            accord exprès. Cette renonciation ne fait pas obstacle à la garantie commerciale « satisfait ou
            remboursé » du (a), qui continue de s&apos;appliquer pendant les 14 jours suivant l&apos;achat.
          </p>
          <p>
            Le remboursement est effectué sur le moyen de paiement utilisé lors de l&apos;achat, dans un délai maximum
            de 14 jours suivant la demande. L&apos;accès Premium est retiré à la suite du remboursement intégral.
            Passé le délai de 14 jours, les sommes versées ne sont pas remboursées, sans préjudice des droits légaux
            de l&apos;utilisateur en cas de service non conforme.
          </p>
        </LegalSection>

        <LegalSection title='7. Contenu et responsabilité'>
          <p>
            Le Service est un outil pédagogique d&apos;aide à la préparation de l&apos;examen OPJ : fiches, quiz,
            flashcards, enquêtes types et outils de rédaction. Il ne constitue ni un cours officiel ni une garantie de
            réussite à l&apos;examen. L&apos;Éditeur s&apos;efforce de maintenir les contenus à jour du programme et
            des textes en vigueur, sans pouvoir garantir l&apos;absence d&apos;erreur ; en cas d&apos;écart, les
            textes officiels et le support de formation font foi. L&apos;Éditeur ne saurait être tenu responsable des
            dommages indirects résultant de l&apos;usage du Service.
          </p>
        </LegalSection>

        <LegalSection title='8. Propriété intellectuelle'>
          <p>
            Les contenus du Service (textes, mise en page, outils, marques) sont protégés. Toute reproduction,
            diffusion ou revente hors usage personnel et privé est interdite sans autorisation écrite de
            l&apos;Éditeur.
          </p>
        </LegalSection>

        <LegalSection title='9. Données personnelles'>
          <p>
            Le traitement des données personnelles est décrit dans la{' '}
            <Link href='/politique-de-confidentialite' className='text-ij-accent underline-offset-2 hover:underline'>
              politique de confidentialité
            </Link>
            . Conformément au RGPD, l&apos;utilisateur dispose de droits d&apos;accès, de rectification,
            d&apos;effacement et d&apos;opposition, exerçables via la page Contact.
          </p>
        </LegalSection>

        <LegalSection title='10. Réclamations, médiation et droit applicable'>
          <p>
            Toute réclamation peut d&apos;abord être adressée à l&apos;Éditeur via la page Contact, en vue d&apos;une
            résolution amiable. À défaut, le consommateur peut recourir gratuitement au médiateur de la consommation
            suivant : <LegalValue value={LEGAL_IDENTITY.mediateur} label='médiateur de la consommation' />.
          </p>
          <p>
            Les présentes CGV sont soumises au droit français. À défaut de résolution amiable, le litige relève des
            tribunaux compétents selon les règles de droit commun ; le consommateur peut notamment saisir le tribunal
            de son lieu de domicile. La version des CGV applicable à une commande est celle en ligne au jour de
            celle-ci.
          </p>
        </LegalSection>

        <LegalSection title='Annexe — Formulaire type de rétractation'>
          <p>
            Modèle prévu par l&apos;annexe à l&apos;article R. 221-1 du Code de la consommation. À compléter et à
            adresser à l&apos;Éditeur (via la page Contact) uniquement si vous souhaitez vous rétracter du contrat,
            dans le délai et les conditions du §6 (b) :
          </p>
          <div className='space-y-2 rounded-xl border border-ij-border bg-ij-surface px-5 py-4'>
            <p>À l&apos;attention de l&apos;Éditeur du service ExamenOPJ (identité et adresse : voir les mentions légales) :</p>
            <p>
              Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien / la fourniture
              du service ci-dessous :
            </p>
            <p>Commandé le / reçu le : …</p>
            <p>Nom du consommateur : …</p>
            <p>Adresse du consommateur : …</p>
            <p>Signature du consommateur (uniquement en cas de notification sur papier) : …</p>
            <p>Date : …</p>
          </div>
        </LegalSection>

        <p className='text-xs text-ij-text-muted'>Dernière mise à jour : 23 décembre 2026.</p>
      </LegalProse>
    </InteriorPageShell>
  );
}
