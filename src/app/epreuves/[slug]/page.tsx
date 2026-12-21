import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ContentPremiumOverlay } from '@/components/access/ContentPremiumOverlay';
import { Epreuve1Layout } from '@/components/epreuves/epreuve-1/epreuve-1-layout';
import { Epreuve2Layout } from '@/components/epreuves/epreuve-2/epreuve-2-layout';
import { Epreuve3Layout } from '@/components/epreuves/epreuve-3/epreuve-3-layout';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getContentAccess } from '@/features/access/get-content-access';
import { readMarkdownFile } from '@/lib/content/markdown';
import { openGraphForPage } from '@/utils/seo-metadata';

const SLUGS = ['epreuve-1', 'epreuve-2', 'epreuve-3'] as const;
type EpreuveSlug = (typeof SLUGS)[number];

function isEpreuveSlug(s: string): s is EpreuveSlug {
  return (SLUGS as readonly string[]).includes(s);
}

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  if (!isEpreuveSlug(params.slug)) return {};
  try {
    const { data } = await readMarkdownFile(`epreuves/${params.slug}.md`);
    const title = typeof data.title === 'string' ? data.title : params.slug;
    const description = typeof data.description === 'string' ? data.description : undefined;
    return {
      title: `${title} | Examen OPJ`,
      description,
      alternates: { canonical: `/epreuves/${params.slug}` },
      ...openGraphForPage(`/epreuves/${params.slug}`, title, description ?? ''),
    };
  } catch {
    return { title: 'Épreuve | Examen OPJ' };
  }
}

export default async function EpreuveDetailPage({ params }: { params: { slug: string } }) {
  if (!isEpreuveSlug(params.slug)) notFound();

  const access = await getContentAccess();

  if (params.slug === 'epreuve-1') {
    if (access.tier === 'freemium') {
      return (
        <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.epreuve1} pad='compact'>
          <ContentPremiumOverlay
            title='Épreuve 1 — la profondeur, en Premium'
            description='La méthode de base DPG/DPS (squelette du devoir, ordre matériel – moral – légal, PRQC, phrases imposées) est gratuite sur la page Méthodologie épreuve 1. Ici, le Premium débloque la profondeur : plans types détaillés, phrases types complètes et exemples annotés.'
          >
            <div className='min-h-[80vh] bg-ds-bg-primary ' />
          </ContentPremiumOverlay>
        </InteriorPageShell>
      );
    }
    return <Epreuve1Layout />;
  }

  if (params.slug === 'epreuve-2') {
    if (access.tier === 'freemium') {
      return (
        <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.epreuve2} pad='compact'>
          <div className='mx-auto max-w-3xl py-2 text-center'>
            <Link
              href='/enquetes'
              className='text-sm font-medium text-ij-accent underline-offset-4 hover:text-ij-accent hover:underline'
            >
              Rubrique Enquêtes — planches Alpha (exemple gratuit) et Bravo
            </Link>
          </div>
          <ContentPremiumOverlay
            title='Épreuve 2 — la profondeur, en Premium'
            description='La méthode de base de l’articulation (définition, forme du tableau, règle des qualifications Q, barème) est gratuite sur la page Méthodologie épreuve 2. Ici, le Premium débloque la profondeur : catalogue complet des cartouches modèles, exemples et corrigés complets, rapport de synthèse détaillé.'
          >
            <div className='min-h-[80vh] bg-ds-bg-primary ' />
          </ContentPremiumOverlay>
        </InteriorPageShell>
      );
    }
    return <Epreuve2Layout />;
  }

  return (
    <InteriorPageShell maxWidth='7xl' glow={SHELL_GLOW.epreuve3} pad='none'>
      <section className='mx-auto max-w-3xl py-10 md:py-14'>
        <h1 className='font-sans text-3xl font-extrabold tracking-tight text-ij-text md:text-4xl'>
          Épreuve 3 — L&apos;oral de mise en situation
        </h1>
        <div className='mt-4 flex flex-wrap gap-4 text-sm text-ij-text-muted'>
          <span>⏱ 40 min de préparation</span>
          <span>👥 Jury : magistrat + commissaire</span>
          <span>📋 Dossier remis le jour J</span>
        </div>
        <h2 className='mt-8 font-sans text-xl font-bold text-ij-text'>Ce que le jury évalue</h2>
        <ul className='mt-3 space-y-2 text-sm text-ij-text'>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-success'>✓</span>
            La qualification juridique exacte des faits du dossier remis
          </li>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-success'>✓</span>
            La maîtrise du cadre d&apos;enquête applicable (flagrance, préliminaire, CR)
          </li>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-success'>✓</span>
            La structuration orale : faits → qualification → actes réalisés → suites
          </li>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-success'>✓</span>
            La capacité à répondre aux questions sur les actes de procédure effectués
          </li>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-success'>✓</span>
            La posture professionnelle face à un magistrat et un commissaire
          </li>
        </ul>
        <h2 className='mt-8 font-sans text-xl font-bold text-ij-text'>Les 3 erreurs les plus fréquentes à l&apos;oral</h2>
        <ul className='mt-3 space-y-3 text-sm text-ij-text'>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-danger'>✗</span>
            <span>
              <strong className='text-ij-text'>Réciter les faits sans qualifier</strong> — le jury attend une analyse
              juridique
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-danger'>✗</span>
            <span>
              <strong className='text-ij-text'>Confondre les cadres d&apos;enquête</strong> — citer un acte impossible dans
              le cadre donné
            </span>
          </li>
          <li className='flex gap-2'>
            <span className='mt-0.5 text-ij-danger'>✗</span>
            <span>
              <strong className='text-ij-text'>Ne pas anticiper les questions du jury</strong> — sur la GAV, la
              perquisition, les droits
            </span>
          </li>
        </ul>
        <div className='mt-6 rounded-xl border border-ij-accent/20 bg-ij-accent-soft px-5 py-4'>
          <p className='text-sm text-ij-text'>
            💡 <strong className='text-ij-text'>À savoir :</strong> L&apos;épreuve 3 valorise exactement ce que les épreuves
            1 et 2 ont construit. Un candidat solide en qualification (E1) et en procédure (E2) est naturellement à
            l&apos;aise face au jury.
          </p>
        </div>
      </section>

      {access.tier === 'freemium' ? (
        <ContentPremiumOverlay
          title='Méthodologie Épreuve 3 — réservée au Premium'
          description='Le détail de la préparation à l’oral (CR Parquet, structure, exemples) est inclus dans l’offre Premium.'
        >
          <div className='min-h-[80vh] bg-ds-bg-primary ' />
        </ContentPremiumOverlay>
      ) : (
        <Epreuve3Layout wrapWithShell={false} />
      )}
    </InteriorPageShell>
  );
}
