import Link from 'next/link';

import { EnqueteCompletePanel } from '@/components/enquetes/EnqueteCompletePanel';
import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { GlassCard } from '@/components/ui/GlassCard';
import type { EnqueteComplete } from '@/data/enquetes-premium-a';
import type { EnqueteMeta } from '@/data/enquetes-types';

type Props = {
  enquete: EnqueteMeta;
  /** Enquête complète, calculée côté serveur et transmise si accès autorisé. */
  complete?: EnqueteComplete | null;
};

export function EnquetePedagoPanel({ enquete, complete = null }: Props) {
  const refQ = encodeURIComponent(enquete.id);

  if (complete) {
    return <EnqueteCompletePanel enquete={enquete} complete={complete} />;
  }

  return (
    <div className='space-y-8'>
      <GlassCard padding='p-6' className='border-[#1b4d3e]/20 bg-[#e8efe9]'>
        <p className='text-xs font-bold uppercase tracking-wide text-[#1b4d3e]'>Fiche pédagogique</p>
        <h2 className='[font-family:Georgia,serif] mt-2 text-xl font-bold text-[#111113]'>Scénario — planches complètes en préparation</h2>
        <p className='mt-3 text-sm leading-relaxed text-[#111113]'>{enquete.resume}</p>
        <p className='mt-4 text-sm text-[#5f5f64]'>
          <span className='font-semibold text-[#111113]'>Qualification type : </span>
          {enquete.qualification}
        </p>
        <p className='mt-1 text-sm text-[#5f5f64]'>
          <span className='font-semibold text-[#111113]'>Renvois : </span>
          {enquete.articles}
        </p>
      </GlassCard>

      {enquete.objectifsEpreuve2?.length ? (
        <section aria-labelledby='obj-ep2'>
          <h2 id='obj-ep2' className='[font-family:Georgia,serif] text-lg font-bold text-[#111113]'>
            Ce que l’épreuve 2 teste sur ce thème
          </h2>
          <ul className='mt-3 list-inside list-disc space-y-2 text-sm text-[#111113]'>
            {enquete.objectifsEpreuve2.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {enquete.liensModules?.length ? (
        <section aria-labelledby='modules'>
          <h2 id='modules' className='[font-family:Georgia,serif] text-lg font-bold text-[#111113]'>
            Modules reliés
          </h2>
          <ul className='mt-3 flex flex-wrap gap-2'>
            {enquete.liensModules.map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  className='inline-flex rounded-lg border border-[#1b4d3e]/35 bg-[#e8efe9] px-3 py-2 text-sm font-medium text-[#1b4d3e] hover:bg-[#e8efe9]'
                >
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <MethodoRappel title='Préparer l’épreuve 2 ici' variant='accent' id='methodo-ep2'>
        <p>
          Lisez la page <Link href='/epreuves/epreuve-2' className='font-semibold text-[#177245] underline'>méthode épreuve 2</Link> avant de
          refaire une articulation sur papier ou au{' '}
          <Link href={`/entrainement/articulation?ref=${refQ}`} className='font-semibold text-[#177245] underline'>
            module interactif (modèle attendu si disponible)
          </Link>
          .
        </p>
      </MethodoRappel>

      <div className='flex flex-wrap gap-3'>
        <Link
          href='/epreuves/epreuve-2'
          className='rounded-lg bg-[#1b4d3e] px-4 py-2.5 text-sm font-semibold text-[#f7f7f5] hover:bg-[#1b4d3e]'
        >
          Épreuve 2 — attendus & cartouches
        </Link>
        <Link
          href={`/entrainement/articulation?ref=${refQ}`}
          className='rounded-lg border border-[#e6e6e1] px-4 py-2.5 text-sm font-semibold text-[#111113] hover:bg-[#f1f1ee]'
        >
          Articulation sur ce thème
        </Link>
        <Link
          href='/entrainement/recapitulatif'
          className='rounded-lg border border-[#e6e6e1] px-4 py-2.5 text-sm font-semibold text-[#111113] hover:bg-[#f1f1ee]'
        >
          Récap qualification (épr. 1)
        </Link>
      </div>
    </div>
  );
}
