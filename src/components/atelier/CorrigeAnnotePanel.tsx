import type { CorrigeAnnote } from '@/types/pv';

const SECTIONS: { key: keyof CorrigeAnnote; label: string; ordered?: boolean }[] = [
  { key: 'plan', label: 'Plan de rédaction', ordered: true },
  { key: 'mentionsCles', label: 'Mentions qui font les points' },
  { key: 'pieges', label: 'Pièges fréquents' },
  { key: 'articulation', label: 'Articulation de la procédure', ordered: true },
];

/**
 * Corrigé annoté d'un sujet d'atelier, replié par défaut : le candidat
 * rédige d'abord, puis compare son plan, ses mentions et son articulation.
 */
export function CorrigeAnnotePanel({ corrige }: { corrige: CorrigeAnnote }) {
  return (
    <details className='group rounded-xl border border-ij-border bg-ij-surface p-4'>
      <summary className='cursor-pointer list-none text-sm font-semibold text-ij-text marker:hidden [&::-webkit-details-marker]:hidden'>
        Corrigé annoté
        <span className='ml-2 text-xs font-normal text-ij-text-subtle'>à ouvrir après votre rédaction</span>
        <span aria-hidden className='float-right text-ij-accent transition-transform group-open:rotate-180'>
          ▾
        </span>
      </summary>
      <div className='mt-4 space-y-4'>
        {SECTIONS.map(({ key, label, ordered }) => {
          const items = corrige[key];
          if (!items.length) return null;
          const List = ordered ? 'ol' : 'ul';
          return (
            <section key={key}>
              <h3 className='text-xs font-bold uppercase tracking-wide text-ij-accent'>{label}</h3>
              <List
                className={`mt-2 space-y-1 pl-5 text-sm leading-relaxed text-ij-text ${
                  ordered ? 'list-decimal' : 'list-disc'
                }`}
              >
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </List>
            </section>
          );
        })}
      </div>
    </details>
  );
}
