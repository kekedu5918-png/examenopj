import type { Metadata } from 'next';

import { BaremeVisuel, DecoupageTemps, FriseMethode, MethodoPage, Triptyque } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { DECOUPAGE_E1, GRILLES } from '@/features/methodologie/data';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Méthode épreuve 1 OPJ — ouverture, PRQC, découpage des 3 h | ExamenOPJ';
const description =
  'Épreuve 1 OPJ (droit pénal, 3 h, coefficient 2) : l’ouverture type, un développement par infraction (matériel, moral, légal), le découpage des 3 heures, un exemple annoté, un exercice.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/epreuve-1' },
  ...openGraphForPage('/methodologie/epreuve-1', title, description),
};

const GRILLE_E1 = GRILLES.find((g) => g.id === 'e1') ?? GRILLES[0];

export default function MethodoEpreuve1Page() {
  return (
    <MethodoPage
      current='/methodologie/epreuve-1'
      badge='Épreuve 1'
      title='Épreuve 1 : qualifier, dans l’ordre, en 3 heures'
      subtitle='Droit pénal général et spécial — 3 h, coefficient 2 (officiel). Un développement par infraction : matériel, moral, légal — la phrase légale se contrôle par PRQC.'
    >
      <FriseMethode
        titre='La copie, en un coup d’œil : ouverture, un développement par infraction, conclusion'
        etapes={[
          {
            titre: 'Ouverture',
            detail: '« Dans le thème proposé, il est possible de relever les faits suivants : » puis la liste numérotée des infractions simples et contextualisées.',
          },
          {
            titre: 'Élément matériel',
            detail: 'Contextualisé : les éléments du thème sont les éléments constitutifs ; la tentative s’y démontre (commencement d’exécution et absence de désistement volontaire).',
          },
          { titre: 'Élément moral', detail: 'Contextualisé : conscience et volonté.' },
          {
            titre: 'Élément légal — PRQC',
            detail: '« Ces faits prévus par l’article — et réprimés par l’article —, constituent [qualification] qui est un(e) [classification] » : Prévu – Réprimé – Qualification – Classification.',
          },
          {
            titre: 'Aggravantes, participation, irresponsabilité',
            detail: 'Par infraction, après le développement : circonstances aggravantes, degré de participation, causes d’irresponsabilité ou d’atténuation.',
          },
          {
            titre: 'Conclusion par personne',
            detail: '« X pourrait être poursuivi comme : … », avec le concours d’infractions s’il y a lieu.',
          },
        ]}
      />

      <Triptyque
        regle={
          <>
            <p>
              <strong className='text-ij-text'>L’ouverture :</strong> la copie commence par « Dans le thème proposé, il est possible
              de relever les faits suivants : » puis la liste numérotée des infractions <strong className='text-ij-text'>simples</strong>{' '}
              et contextualisées — sans aggravation dans l’introduction ; la tentative se mentionne dès le titre si elle s’applique.
            </p>
            <p>
              <strong className='text-ij-text'>Un développement par infraction</strong>, dans l’ordre :{' '}
              <strong className='text-ij-text'>élément matériel</strong> contextualisé (les éléments du thème sont les éléments
              constitutifs ; la tentative s’y démontre : commencement d’exécution et absence de désistement volontaire),{' '}
              <strong className='text-ij-text'>élément moral</strong> contextualisé (conscience et volonté), puis{' '}
              <strong className='text-ij-text'>élément légal</strong> : « Ces faits prévus par l’article — et réprimés par l’article
              —, constituent [qualification] qui est un(e) [classification] ». C’est là, et seulement là, que joue{' '}
              <strong className='text-ij-text'>PRQC : Prévu – Réprimé – Qualification – Classification</strong>, le contrôle interne
              de cette phrase — pas un plan de copie.
            </p>
            <p>
              Puis, par infraction : circonstances aggravantes (transition « Toutefois, ce(tte)… a été commis(e) dans des
              circonstances particulières » ; la CA générale de discrimination, art. 132-76/132-77, se démontre en dernière
              — convention de la formation, aucun texte ne l’impose), degré
              de participation (auteur et coauteur, art. 121-4 ; complicité, art. 121-7 et 121-6), causes d’irresponsabilité ou
              d’atténuation. Conclusion <strong className='text-ij-text'>par personne</strong> (« X pourrait être poursuivi comme :
              … »), avec le concours d’infractions (art. 132-2, 132-3 et 132-4) s’il y a lieu.
            </p>
            <p>
              Un seul registre : le droit substantif. La procédure n’a rien à faire dans cette copie.
            </p>
          </>
        }
        exempleFautif='« L’auteur a volé la marchandise en trompant la caissière grâce à l’étiquette échangée, ce qui est très grave. »'
        annotation='Trois fautes en une phrase : aucun article, une qualification racontée au lieu d’être démontrée, et l’infraction voisine (l’escroquerie : une remise volontaire, mais trompée) même pas discutée. Rien de tout ça ne te rapporte de point.'
        exercice='Prends le mini-sujet du diagnostic : un fait, 15 minutes, une dizaine de lignes démontrées dans l’ordre (matériel, moral, phrase PRQC). Puis note-toi avec la grille épreuve 1, au barème de formation — à froid, le lendemain.'
        exerciceHref='/methodologie/diagnostic'
        exerciceCta='Faire le mini-sujet du diagnostic'
      />

      <DecoupageTemps segments={DECOUPAGE_E1} titre='Découpage des 3 heures, minute par minute' />

      <BaremeVisuel grille={GRILLE_E1} titre='Le barème de formation, en un coup d’œil' />

      <GlassCard className='mt-10 p-5 md:p-6' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Les erreurs qui reviennent, épreuve 1</h2>
        <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
          <li>Qualifier en racontant : faits récités sans démonstration ordonnée (matériel, moral, phrase PRQC).</li>
          <li>Confondre les infractions voisines (vol / escroquerie / abus de confiance ; violence / menace ; recel / complicité).</li>
          <li>Élément moral récité sans être appliqué aux faits.</li>
          <li>Aggravante affirmée sans démonstration : l’âge de la victime ne vaut pas vulnérabilité établie.</li>
          <li>Quantum de peine récité de mémoire au lieu d’être vérifié dans le code vierge.</li>
          <li>Dernier développement sacrifié faute de budget de temps — la famille « temps » du catalogue.</li>
        </ul>
        <p className='mt-4 text-sm text-ij-text-muted'>
          Le détail, famille par famille :{' '}
          <a href='/methodologie/erreurs' className='font-semibold text-ij-accent underline underline-offset-4'>
            catalogue d’erreurs
          </a>
          . La présentation de l’épreuve :{' '}
          <a href='/epreuves/epreuve-1' className='font-semibold text-ij-accent underline underline-offset-4'>
            page Épreuve 1
          </a>
          .
        </p>
      </GlassCard>
    </MethodoPage>
  );
}
