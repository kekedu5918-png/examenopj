import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  AlertTriangle,
  BarChart3,
  CheckCircle,
  MessageCircle,
  Phone,
  Shield,
  Target,
  Timer,
  Zap,
} from 'lucide-react';

import { MotionSection } from '@/components/epreuves/epreuve-interactive';
import { LANDING_EASE } from '@/components/home/motion';
import { CopyBox } from '@/components/ui/CopyBox';
import { GlassCard } from '@/components/ui/GlassCard';
import type { SectionAccordionItem } from '@/components/ui/section-accordion';
import { SectionAccordion } from '@/components/ui/section-accordion';

const ease = [...LANDING_EASE] as [number, number, number, number];

function Phase1Card({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className='border-l-4 border-ij-success pl-5'>
      <div className='flex gap-4'>
        <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ij-success text-sm font-bold text-ij-bg shadow-lg'>
          {n}
        </div>
        <div className='min-w-0 flex-1 space-y-4'>
          <h3 className='text-lg font-bold uppercase tracking-wide text-ij-text'>{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
}

const misEnCauseItems = [
  'Statut : libre / garde à vue',
  'Identité complète (vérifiée)',
  'Date et lieu de naissance',
  'Profession',
  'Domicile',
  'Droits du gardé à vue',
  'Heures (début / prolongation / reprise / temps restant)',
  'Examen médical ou psychiatrique',
] as const;

const victimesItems = [
  'Identité complète vérifiée',
  'Date et lieu de naissance',
  'Domicile',
  'Dépôt de plainte',
  'ITT (certificat médical)',
  'Préjudice',
  'Constitution de partie civile',
  'N° de sécurité sociale',
] as const;

const generalElements = [
  'Nature des faits / localisation / date',
  'Retentissement public / médiatique éventuel',
  'Cadre juridique',
  'Nombre de personnes (impliquées auteurs / victimes) interpellées',
  "Conditions de l'interpellation",
] as const;

const chapeauPoints = [
  "Se présenter et s'assurer de son interlocuteur",
  'Le but de cet appel',
  'Qualifications exactes des faits, date et lieu → donner précision importante (arme, ITT...)',
  "Cadre juridique (flagrant délit, préliminaire...)",
  'Auteurs des faits (GAV, identités, spécificités : mineur, connu, ivresse...)',
  'Victimes (identités, spécificités, préjudice matériel/physique/moral)',
  'Retentissement médiatique ou difficultés rencontrées',
  'Rappel des faits motivant la saisine',
] as const;

const timelineSteps = ['Saisine', 'Actes effectués', '…', "Heure de l'avis", 'Actes à venir'] as const;

const suiteCanevasItems = [
  'Version de chacune des parties (mis en cause, victime, témoins...)',
  "Les actes d'enquête effectués : auditions, confrontations, constatations, perquisitions, saisies, réquisitions",
  "Les actes d'enquête restant à effectuer",
  "Les éléments vérifiés au cours de l'enquête",
  "Les éléments restant à vérifier → modalités, changement éventuel de cadre d'enquête / transport hors ressort",
  'Scellés',
] as const;

const suitesJudiciaires = [
  {
    titre: 'Alternatives aux poursuites',
    detail:
      'À évoquer avant les poursuites : les mesures alternatives que le parquet peut retenir au lieu d’une saisine de la juridiction.',
  },
  {
    titre: 'Poursuites et modes de saisine',
    detail:
      'Comparution immédiate, COPJ (convocation par officier de police judiciaire), CPV (convocation par procès-verbal), CRPC (comparution sur reconnaissance préalable de culpabilité) ; réquisitoire introductif si crime (ouverture d’une information judiciaire).',
  },
  {
    titre: 'Mesures envisageables',
    detail: 'Contrôle judiciaire, ARSE (assignation à résidence avec surveillance électronique), détention provisoire.',
  },
  {
    titre: 'Suites civiles et administratives',
    detail:
      'Suites civiles (partie civile, indemnisation) et suites administratives (par exemple suspension du permis de conduire, arme...).',
  },
] as const;

const versionMisEnCause = [
  "Les actes d'enquête effectués : constatations, perquisitions, saisies, réquisitions",
  "Les actes d'enquête effectués sans l'assistance d'un avocat",
  'Auditions et confrontations (avec ou sans avocat)',
  "Les éléments vérifiés au cours de l'enquête",
  "Les éléments restant à vérifier → modalités, changement éventuel de cadre d'enquête / transport hors ressort",
  'Scellés',
] as const;

const FORMULE_PRESENTATION_OPJ = `« Bonjour, Gardien de la paix XXXX, officier de police judiciaire à la sûreté départementale de Lyon,
suis-je bien en relation avec la permanence du parquet de Lyon ? »`;

export function Epreuve3Sections() {
  const formatContent = (
    <div>
      <GlassCard className='mb-8' padding='p-6'>
        <p className='text-ij-text'>
          Le candidat dispose de <strong className='text-ij-text'>quarante minutes</strong> pour préparer un sujet{' '}
          <strong className='text-ij-text'>aléatoire</strong> : mise en situation façon enquête (esprit des dossiers{' '}
          <strong className='text-ij-text'>Alpha / Bravo</strong> du site). À l’issue du temps, passage devant{' '}
          <strong className='text-ij-text'>un magistrat et un commissaire</strong> : présentation du déroulé de l’enquête
          puis questions.
        </p>
        <p className='mt-3 text-sm text-ij-text-muted'>
          Le jour J, tu rends compte de manière structurée devant un jury composé d’un magistrat et d’un commissaire :
          cette trame — chapeau introductif, déroulé circonstancié (flèche temporelle), suites judiciaires envisageables —
          est la méthodologie de l’épreuve orale, pas un outil parmi d’autres.
        </p>
        <p className='mt-3 text-sm text-ij-text-muted'>
          Sources de la méthode présentée sur cette page : fiche méthodologique « Le compte rendu téléphonique au
          parquet » (réf. 01_FICHE_METHODO_CR_Pqt_FIOPJ_M2_0122) et « Synthèse de la méthodologie de l’épreuve oral » —
          documents de formation OPJ.
        </p>
      </GlassCard>

      <div className='mb-8 grid gap-4 md:grid-cols-3'>
        {[
          { icon: Timer, title: 'Préparation (40 min)', desc: 'Analyser le sujet, cadre procédural et canevas d’exposé' },
          { icon: Phone, title: 'Oral devant le jury', desc: 'Déroulé de l’enquête : faits, actes, personnes, suites' },
          { icon: MessageCircle, title: 'Questions', desc: 'Magistrat et commissaire : précisions et contrôle technique' },
        ].map(({ icon: Icon, title, desc }) => (
          <GlassCard key={title} hover padding='p-5' className='text-center'>
            <Icon className='mx-auto mb-3 h-8 w-8 text-ij-success' strokeWidth={1.5} />
            <p className='font-semibold text-ij-text'>{title}</p>
            <p className='mt-2 text-sm text-ij-text-muted'>{desc}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard className='border-ij-warning/20 bg-ij-warning/5' padding='p-6'>
        <p className='text-sm leading-relaxed text-ij-text'>
          <span className='font-semibold text-ij-warning'>N.B. :</span> Il s&apos;agit toujours de trouver
          l&apos;équilibre entre l&apos;autonomie attendue d&apos;un OPJ, son sens de l&apos;initiative et la nécessité
          de communiquer avec les autorités et les partenaires.
        </p>
      </GlassCard>
    </div>
  );

  const preparationContent = (
    <div className='space-y-12'>
      <Phase1Card n={1} title='IDENTIFIER LE MOMENT OPPORTUN'>
        <p className='text-sm text-ij-text-muted'>Déterminer le but du compte rendu à effectuer :</p>
        <div className='grid gap-2 sm:grid-cols-2'>
          {[
            "Est-ce que c'est un avis obligatoire ?",
            "Est-ce que c'est un appel pour solliciter une autorisation ?",
            "Est-ce que c'est un appel pour une information ?",
            "Est-ce qu'on va solliciter quelque chose ?",
          ].map((q) => (
            <div key={q} className='rounded-lg border border-ij-success/15 bg-ij-success/5 p-3 text-sm text-ij-text'>
              • {q}
            </div>
          ))}
        </div>
      </Phase1Card>

      <Phase1Card n={2} title="CONNAÎTRE L'ORGANISATION DU PARQUET">
        <p className='text-sm leading-relaxed text-ij-text-muted'>
          Connaître les règles de fonctionnement du parquet (différents services, horaires, coordonnées) pour identifier
          l&apos;interlocuteur compétent et la manière d&apos;opérer, surtout lorsque l&apos;on est nouvel arrivant.
        </p>
      </Phase1Card>

      <Phase1Card n={3} title='RELIRE LA PROCÉDURE'>
        <p className='text-sm leading-relaxed text-ij-text-muted'>
          Relire minutieusement la procédure pour s&apos;assurer de la connaissance parfaite de l&apos;ensemble. Il peut
          être utile de prendre des notes et de placer des marque-pages ou post-it lorsque la procédure est volumineuse ou
          complexe.
        </p>
      </Phase1Card>

      <Phase1Card n={4} title='EXTRAIRE LES ÉLÉMENTS UTILES SELON LE CANEVAS'>
        <p className='text-sm text-ij-text-muted'>Préparer les informations selon le canevas suivant :</p>
        <GlassCard className='bg-ij-surface' padding='p-5'>
          <p className='mb-4 text-sm font-semibold text-ij-text'>Éléments généraux</p>
          <ul className='mb-6 space-y-1 text-sm text-ij-text-muted'>
            {generalElements.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
          <div className='grid gap-6 md:grid-cols-2'>
            <div>
              <p className='mb-3 font-bold text-ij-danger'>MIS EN CAUSE</p>
              <ul className='space-y-1.5 text-sm text-ij-text-muted'>
                {misEnCauseItems.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className='mb-3 font-bold text-ij-accent'>VICTIMES</p>
              <ul className='space-y-1.5 text-sm text-ij-text-muted'>
                {victimesItems.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>
        <div className='space-y-4'>
          <p className='text-sm font-semibold text-ij-text'>Suite du canevas</p>
          <ul className='space-y-1 text-sm text-ij-text-muted'>
            {suiteCanevasItems.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
          <p className='text-sm leading-relaxed text-ij-text-muted'>
            C’est, entre autre, l’occasion d’exposer sa ou ses stratégies pour la suite de l’enquête.
          </p>
          <GlassCard className='border-ij-warning/20 bg-ij-warning/5' padding='p-5'>
            <p className='text-sm font-semibold text-ij-text'>Discernement : l’ordre du canevas peut être revu</p>
            <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
              En fonction du dossier dont l’OPJ a la charge et en fonction de la sensibilité connue du magistrat sur tel
              ou tel point, l’ordre de ce canevas peut être revu : par exemple, il est parfois judicieux de commencer
              tout de suite par le retentissement médiatique, ou encore par l’identité de la victime. De même s’il n’y a
              pas de retentissement médiatique, est-ce utile de l’aborder ? Nous sommes ici encore clairement dans le
              discernement...
            </p>
          </GlassCard>
        </div>
      </Phase1Card>

      <Phase1Card n={5} title="SOLLICITER SON INTERLOCUTEUR">
        <p className='text-sm leading-relaxed text-ij-text-muted'>
          Sur sollicitation de ton interlocuteur, effectuer des propositions de nouveaux actes d&apos;investigation, de
          mesures à prendre ou exprimer un point de vue.
        </p>
        <p className='text-sm text-ij-warning'>
          Ni en service, ni à l&apos;examen oral, tes interlocuteurs ne se contenteront d&apos;un argument tel que «
          j&apos;appelle le parquet » ou « je vous appelle ». Ce sont des obligations incontournables.
        </p>
      </Phase1Card>
    </div>
  );

  const appelContent = (
    <div className='space-y-10'>
      <h3 className='text-lg font-bold text-ij-success'>A — Déroulement de l&apos;appel</h3>

      <div className='space-y-4'>
        <div className='flex gap-3'>
          <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ij-success text-sm font-bold text-ij-bg'>
            1
          </span>
          <div>
            <h4 className='font-bold text-ij-text'>PRÉSENTATION DE L&apos;OPJ</h4>
            <p className='mt-1 text-sm text-ij-text-muted'>
              Prénom, nom, grade, qualification judiciaire, service d&apos;affectation
            </p>
          </div>
        </div>
        <CopyBox tag='FORMULE' label='Présentation OPJ (exemple)' text={FORMULE_PRESENTATION_OPJ} />
        <p className='flex items-start gap-2 text-sm text-ij-warning'>
          <AlertTriangle className='mt-0.5 size-4 shrink-0 text-ij-warning' aria-hidden />
          <span>Préciser la section : majeur / mineur / criminelle</span>
        </p>
      </div>

      <div className='flex gap-3'>
        <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ij-success text-sm font-bold text-ij-bg'>
          2
        </span>
        <div>
          <h4 className='font-bold text-ij-text'>S&apos;ASSURER D&apos;ÊTRE EN RELATION AVEC L&apos;INTERLOCUTEUR DÉSIRÉ</h4>
        </div>
      </div>

      <div className='space-y-4'>
        <div className='flex gap-3'>
          <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ij-success text-sm font-bold text-ij-bg'>
            3
          </span>
          <div>
            <h4 className='font-bold text-ij-text'>PRÉCISER LE MOTIF DE L&apos;APPEL</h4>
            <p className='mt-1 text-sm text-ij-text-muted'>→ Le but du compte rendu</p>
          </div>
        </div>
        <div className='flex flex-wrap gap-2'>
          {['Prolongation GAV', 'Avis de placement', 'Autorisation perquisition', 'Compte rendu final'].map((b) => (
            <span
              key={b}
              className='rounded-lg border border-ij-border bg-ij-surface px-3 py-1 text-xs font-medium text-ij-text'
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className='space-y-4'>
        <div className='flex gap-3'>
          <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ij-success text-sm font-bold text-ij-bg'>
            4
          </span>
          <div>
            <h4 className='font-bold text-ij-text'>RELATER LES FAITS ET LE DÉROULEMENT DE L&apos;ENQUÊTE</h4>
            <p className='mt-1 text-sm text-ij-text-muted'>Suivre le canevas préparé lors de la phase I</p>
          </div>
        </div>
        <p className='text-sm text-ij-text-muted'>
          Enchaîner ensuite avec les huit points du chapeau introductif, la flèche temporelle et les suites judiciaires
          (sections dédiées ci-dessous).
        </p>
      </div>
    </div>
  );

  const chapeauContent = (
    <div className='space-y-4'>
      <p className='text-sm text-ij-text-muted'>
        Chaque point structure l&apos;information transmise au magistrat ; les formules peuvent être adaptées aux faits.
      </p>
      {chapeauPoints.map((text, i) => (
        <CopyBox key={i} tag='CHAPEAU' label={`Point ${i + 1}`} text={text} />
      ))}
      <GlassCard padding='p-5'>
        <p className='text-sm font-semibold text-ij-text'>Exemple du point 3 — qualifications exactes, date et lieu</p>
        <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
          « vol en réunion dans un local d’habitation commis le 01/01/2018 au 25 rue de la Paix à Bordeaux » : la
          qualification est exacte et complète, avec la date et le lieu des faits — comme l’exemple du point 1, à Lyon,
          pour la présentation.
        </p>
      </GlassCard>
    </div>
  );

  const flecheContent = (
    <div className='space-y-8'>
      <p className='text-sm text-ij-text-muted'>
        Tous les actes en partant de ta saisine jusqu&apos;à la date et l&apos;heure de ton avis. Il faut également
        anticiper sur la suite des investigations.
      </p>
      <div>
        <p className='mb-2 font-semibold text-ij-text'>DÉROULÉ CIRCONSTANCIÉ — Flèche temporelle</p>
        <div className='flex flex-wrap items-center justify-center gap-2 py-4'>
          {timelineSteps.map((step, i) => (
            <Fragment key={step}>
              {i > 0 ? (
                <span className='text-ij-success' aria-hidden>
                  →
                </span>
              ) : null}
              <span className='rounded-full border border-ij-success/30 bg-ij-success/10 px-3 py-1.5 text-xs font-medium text-ij-text md:text-sm'>
                {step}
              </span>
            </Fragment>
          ))}
        </div>
      </div>
      <div className='grid gap-4 md:grid-cols-1'>
        <GlassCard padding='p-5'>
          <p className='mb-3 font-bold text-ij-text'>VERSION DES MIS EN CAUSE</p>
          <ul className='space-y-2 text-sm text-ij-text-muted'>
            {versionMisEnCause.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard padding='p-5'>
          <p className='mb-3 font-bold text-ij-text'>VERSION DES VICTIMES</p>
          <ul className='space-y-2 text-sm text-ij-text-muted'>
            {victimesItems.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );

  const suitesContent = (
    <div className='space-y-4'>
      <p className='text-sm text-ij-text-muted'>
        Alternatives aux poursuites, poursuites et conditions de mise en œuvre — à évoquer de manière précise et alignée
        sur le cadre procédural et les instructions possibles du parquet. Détail repris de la fiche fondamentaux
        chapitre 45 (orientations du parquet) :
      </p>
      {suitesJudiciaires.map((s) => (
        <GlassCard key={s.titre} padding='p-5'>
          <p className='font-bold text-ij-text'>{s.titre}</p>
          <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{s.detail}</p>
        </GlassCard>
      ))}
      <p className='text-sm text-ij-text-muted'>
        Si poursuites : choisir le mode de saisine approprié au dossier et le proposer — le candidat propose, le
        magistrat décide.
      </p>
    </div>
  );

  const caracteristiquesContent = (
    <div className='grid gap-4 md:grid-cols-3'>
      <GlassCard className='h-full border-ij-success/25' padding='p-5'>
        <Zap className='mb-3 h-8 w-8 text-ij-success' />
        <p className='font-bold text-ij-text'>SYNTHÉTIQUE</p>
        <p className='mt-2 text-sm text-ij-text-muted'>
          Contexte de la permanence — nombre important d&apos;appels reçus
        </p>
      </GlassCard>
      <GlassCard className='h-full border-ij-accent/25' padding='p-5'>
        <Target className='mb-3 h-8 w-8 text-ij-accent' />
        <p className='font-bold text-ij-text'>PRÉCIS ET COMPLET</p>
        <p className='mt-2 text-sm text-ij-text-muted'>
          Tous les éléments qui doivent permettre au magistrat de prendre une décision adaptée
        </p>
      </GlassCard>
      <GlassCard className='h-full border-ij-accent/25' padding='p-5'>
        <Shield className='mb-3 h-8 w-8 text-ij-accent' />
        <p className='font-bold text-ij-text'>FIABLE</p>
        <p className='mt-2 text-sm text-ij-text-muted'>
          Influe sur la relation de confiance entre magistrats et enquêteurs. La décision repose souvent sur les CR oraux
          et il convient que lorsque la procédure écrite arrive, elle corresponde à ce qui a été précédemment relaté.
        </p>
      </GlassCard>
    </div>
  );

  const suiviContent = (
    <div className='space-y-4'>
      <p className='text-sm leading-relaxed text-ij-text-muted'>
        À tout instant de l&apos;appel, veiller à l&apos;efficacité de sa communication (qualité de l&apos;expression
        verbale, vérification de la bonne compréhension des informations transmises et des instructions reçues).
      </p>
      <GlassCard className='flex gap-4' padding='p-5'>
        <CheckCircle className='h-8 w-8 shrink-0 text-ij-success' />
        <p className='font-medium text-ij-text'>Exécuter les instructions reçues</p>
      </GlassCard>
      <GlassCard className='flex gap-4' padding='p-5'>
        <AlertCircle className='h-8 w-8 shrink-0 text-ij-warning' />
        <p className='font-medium text-ij-text'>
          Ne pas remettre en cause la décision exprimée en reprenant le parquet pour en solliciter une nouvelle
        </p>
      </GlassCard>
      <GlassCard className='flex gap-4' padding='p-5'>
        <BarChart3 className='h-8 w-8 shrink-0 text-ij-accent' />
        <p className='font-medium text-ij-text'>Auto-évaluer la qualité et l&apos;efficacité de son compte-rendu</p>
      </GlassCard>
    </div>
  );

  const recapContent = (
    <div className='rounded-3xl border border-ij-border bg-ij-surface/50 p-8 shadow-[0_24px_80px_-24px_rgba(18,26,43,0.10)]'>
      <div className='mb-6 rounded-lg border-l-4 border-ij-warning bg-ij-warning/5 p-6'>
        <h3 className='font-bold text-ij-warning'>BLOC I — PRÉPARATION</h3>
        <ul className='mt-3 space-y-1 text-sm text-ij-text-muted'>
          <li>→ Moment opportun</li>
          <li>→ Organisation du parquet</li>
          <li>→ Relecture de la procédure</li>
          <li>→ Extraction du canevas (mis en cause + victimes)</li>
          <li>→ Propositions d&apos;actes</li>
        </ul>
      </div>
      <div className='mb-6 rounded-lg border-l-4 border-ij-success bg-ij-success/5 p-6'>
        <h3 className='font-bold text-ij-success'>BLOC II — APPEL</h3>
        <p className='mt-2 text-sm font-semibold text-ij-text'>A) Déroulement :</p>
        <ol className='mt-2 list-decimal space-y-1 pl-5 text-sm text-ij-text-muted'>
          <li>Présentation</li>
          <li>Interlocuteur</li>
          <li>Motif</li>
          <li>Faits + enquête (8 points du chapeau + flèche temporelle + suites)</li>
        </ol>
        <p className='mt-4 text-sm text-ij-text-muted'>
          B) Caractéristiques : <span className='text-ij-text'>Synthétique • Précis • Fiable</span>
        </p>
      </div>
      <div className='rounded-lg border-l-4 border-ij-accent bg-ij-accent-soft p-6'>
        <h3 className='font-bold text-ij-accent'>BLOC III — SUIVI</h3>
        <ul className='mt-3 space-y-1 text-sm text-ij-text-muted'>
          <li>→ Exécuter les instructions</li>
          <li>→ Ne pas contester</li>
          <li>→ Auto-évaluer</li>
        </ul>
      </div>
    </div>
  );

  const visionIaContent = (
    <div className='space-y-4 text-sm text-ij-text-muted'>
      <p>
        Cahier des charges produit pour une <strong className='text-ij-text'>mise en situation orale d’entraînement</strong> (hors épreuve
        réelle), à valider avant tout développement — phase ultérieure.
      </p>
      <ul className='list-disc space-y-2 pl-5'>
        <li>
          <strong className='text-ij-text'>RGPD / vie privée</strong> : finalité limitée à la préparation personnelle, durée de conservation
          courte ou suppression immédiate après analyse, information transparente, exercice des droits (accès, effacement), DPA fournisseur si
          traitement externalisé.
        </li>
        <li>
          <strong className='text-ij-text'>Audio et vidéo</strong> : consentement libre et explicite avant enregistrement, option audio seul,
          pas de relecture « cachée » par défaut ; chiffrement au repos et contrôle d’accès.
        </li>
        <li>
          <strong className='text-ij-text'>Modèle de feedback</strong> : critères alignés sur l’épreuve 3 (structure du CR parquet, hiérarchie
          faits / actes / personnes / suites, ton professionnel) ; mention obligatoire que l’IA peut se tromper ; pas de score présenté comme
          verdict du jury.
        </li>
        <li>
          <strong className='text-ij-text'>Exploitabilité</strong> : plafonds de coût API, garde-fous de fiabilité, mode dégradé sans cloud si
          indisponibilité.
        </li>
      </ul>
    </div>
  );

  const items: SectionAccordionItem[] = [
    {
      id: 'format',
      trigger: "Format et déroulement de l'épreuve",
      badge: 'Oral',
      badgeColor: 'blue',
      defaultOpen: true,
      content: formatContent,
    },
    {
      id: 'preparation',
      trigger: "Phase I — Préparer l'appel (avant de décrocher)",
      badge: '5 étapes',
      badgeColor: 'green',
      defaultOpen: true,
      content: preparationContent,
    },
    {
      id: 'appel-deroulement',
      trigger: "Phase II — Déroulement de l'appel",
      badge: '4 étapes',
      badgeColor: 'green',
      content: appelContent,
    },
    {
      id: 'chapeau',
      trigger: 'Les 8 points du chapeau introductif',
      badge: '8 points',
      badgeColor: 'amber',
      content: chapeauContent,
    },
    {
      id: 'fleche-temporelle',
      trigger: 'La flèche temporelle — Déroulé circonstancié',
      badge: 'Chronologie',
      badgeColor: 'gray',
      content: flecheContent,
    },
    {
      id: 'suites-judiciaires',
      trigger: 'Les suites judiciaires envisageables',
      badge: 'Décision',
      badgeColor: 'amber',
      content: suitesContent,
    },
    {
      id: 'caracteristiques',
      trigger: 'Les 3 caractéristiques du bon compte rendu',
      badge: 'Évaluation',
      badgeColor: 'blue',
      content: caracteristiquesContent,
    },
    {
      id: 'suivi',
      trigger: 'Phase III — Suivi du compte rendu',
      badge: '3 règles',
      badgeColor: 'gray',
      content: suiviContent,
    },
    {
      id: 'recap-structure',
      trigger: 'Récapitulatif — Structure complète du CR Parquet',
      badge: 'Synthèse',
      badgeColor: 'blue',
      content: recapContent,
    },
    {
      id: 'vision-oral-ia',
      trigger: 'Vision produit — Oral d’entraînement assisté (phase ultérieure)',
      badge: 'Spec',
      badgeColor: 'gray',
      content: visionIaContent,
    },
  ];

  return (
    <div className='mx-auto max-w-4xl space-y-12 px-6 pb-24'>
      <SectionAccordion allowMultiple items={items} />

      <MotionSection
        id='navigation'
        className='scroll-mt-28 pb-8'
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, ease }}
      >
        <h2 className='text-xl font-bold text-ij-text'>Les autres épreuves</h2>
        <div className='mt-6 grid gap-4 md:grid-cols-2'>
          <Link
            href='/epreuves/epreuve-1'
            className='group rounded-2xl border border-ij-danger/25 bg-ij-surface p-6 transition-all hover:border-ij-danger/40 hover:bg-ij-surface-2'
          >
            <p className='font-sans text-lg font-semibold text-ij-danger'>Épreuve 1 — DPG/DPS</p>
            <p className='mt-2 text-sm text-ij-text-muted'>Méthodologie droit pénal</p>
          </Link>
          <Link
            href='/epreuves/epreuve-2'
            className='group rounded-2xl border border-ij-accent/25 bg-ij-surface p-6 transition-all hover:border-ij-accent/40 hover:bg-ij-surface-2'
          >
            <p className='font-sans text-lg font-semibold text-ij-accent'>Épreuve 2 — Procédure pénale</p>
            <p className='mt-2 text-sm text-ij-text-muted'>PV, articulation, synthèse</p>
          </Link>
        </div>
      </MotionSection>
    </div>
  );
}
