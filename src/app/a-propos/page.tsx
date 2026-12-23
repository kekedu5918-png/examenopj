import type { Metadata } from 'next';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { LegalProse } from '@/components/legal/legal-prose';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { APP_NAME } from '@/constants/site';
import { openGraphForPage } from '@/utils/seo-metadata';


// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
const title = "À propos d'ExamenOPJ";
const description = `${APP_NAME} — conçu par un gardien de la paix qui a suivi la formation OPJ en présentiel et réussi l'examen en juin 2026.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/a-propos' },
  ...openGraphForPage('/a-propos', title, description),
};

export default function AProposPage() {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.aPropos} pad='default'>
    <LegalProse title={title} className='px-0 py-0'>
      <section className='not-prose space-y-4'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Qui crée ce contenu ?</h2>
        <div className='space-y-4 text-base leading-relaxed text-ij-text'>
          <p>
            {APP_NAME} est conçu et rédigé par un gardien de la paix à Paris, qui a suivi la formation OPJ en
            présentiel et réussi l&apos;examen en juin 2026.
          </p>
          <p>Il reste volontairement anonyme, pour des raisons professionnelles.</p>
          <p>Ce que tu révises ici, c&apos;est ce qui est enseigné en formation : la méthode et les contenus, tels qu&apos;ils y sont présentés.</p>
        </div>
      </section>

      <section className='not-prose mt-12 space-y-4'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Pourquoi ce site existe-t-il ?</h2>
        <div className='space-y-4 text-base leading-relaxed text-ij-text'>
          <p>
            Quand tu prépares l&apos;OPJ, tu trouves surtout des ressources généralistes, loin de ce que l&apos;examen
            te demande vraiment. Il manquait un outil précis, calé sur le programme réel.
          </p>
          <p>
            C&apos;est ce que tu trouves ici : des enquêtes types issues de la formation, des modèles de PV alignés sur
            les supports officiels, la méthode d&apos;articulation et toutes les infractions au programme.
          </p>
        </div>
      </section>

      <section className='not-prose mt-12 space-y-4'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Ce que ce site n&apos;est pas</h2>
        <div className='space-y-4 text-base leading-relaxed text-ij-text'>
          <p>{APP_NAME} est un outil de révision indépendant.</p>
          <p>
            Il ne remplace pas la formation officielle, les supports de cours de ta formation, ni les consignes de
            tes formateurs. Il n&apos;est pas affilié à la Police nationale ni à aucune administration.
          </p>
        </div>
      </section>

      <p className='not-prose mt-12 rounded-xl border border-ij-border bg-ij-surface px-5 py-4 text-center text-xs leading-relaxed text-ij-text-muted'>
        Gardien de la paix · Formation OPJ en présentiel · Examen réussi en juin 2026 · Paris
        <br />
        Site indépendant · Non affilié à l&apos;administration
      </p>
    </LegalProse>
    </InteriorPageShell>
  );
}
