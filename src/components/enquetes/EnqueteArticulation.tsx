import { ArticulationTableau, CartouchePV } from '@/components/cartouches/CartouchePV';
import { DocumentSheet } from '@/components/enquetes/DocumentSheet';
import { EnqueteRasterPages } from '@/components/enquetes/EnqueteRasterPages';
import type { CartouchePV as CartouchePVData, EnqueteDocRender } from '@/data/enquetes-types';

function CartoucheTable({ cartouches }: { cartouches: CartouchePVData[] }) {
  return (
    <ArticulationTableau>
      {cartouches.map((c, idx) => (
        <CartouchePV
          key={`${c.cote}-${idx}`}
          cote={String(c.cote).padStart(2, '0')}
          date={c.date}
          heure={c.heure}
          qualite={c.qualite}
        >
          {c.titre && c.titre !== '—' ? (
            <h3 className='mb-2 font-ij-serif text-[15px] font-bold uppercase leading-snug underline decoration-2 underline-offset-2 sm:text-base'>
              {c.titre}
            </h3>
          ) : null}
          <ul className='space-y-1.5 text-sm leading-relaxed'>
            {c.contenu.map((line, i) => (
              <li key={i}>
                <span className='text-ij-text-muted'>— </span>
                {line}
              </li>
            ))}
          </ul>
          {c.annotations?.length ? (
            <div className='mt-3 rounded-md border border-ij-accent/30 bg-ij-accent-soft px-2.5 py-2'>
              <p className='text-[10px] font-semibold uppercase tracking-wide text-ij-accent'>
                Note du correcteur (manuscrit)
              </p>
              {c.annotations.map((a, i) => (
                <p key={i} className='mt-1 text-sm italic text-ij-accent'>
                  {a}
                </p>
              ))}
            </div>
          ) : null}
        </CartouchePV>
      ))}
    </ArticulationTableau>
  );
}

type Props = {
  render: EnqueteDocRender;
  code: string;
};

export function EnqueteArticulation({ render, code }: Props) {
  const cartouches = render.cartouches ?? [];
  const useTable = cartouches.length > 0;
  const showScan = !render.hideFacSimile;

  return (
    <DocumentSheet pdfHref={render.pdfUrl} variant='dark'>
      <div className='font-ij-serif text-sm'>
        <p className='mb-4 text-center text-xs text-ij-text-muted'>
          Articulation de procédure — enquête {code}
          {!useTable ? ' (reproduction fidèle du tableau du document source)' : null}
        </p>
        {useTable ? (
          <CartoucheTable cartouches={cartouches} />
        ) : (
          <EnqueteRasterPages urls={render.pageUrls} altPrefix={`Articulation ${code}`} />
        )}
        {useTable && showScan ? (
          <div className='mt-10 border-t border-ij-border pt-6'>
            <p className='mb-3 text-center text-xs text-ij-text-muted'>Fac-similé du document source</p>
            <EnqueteRasterPages urls={render.pageUrls} altPrefix={`Articulation scan ${code}`} />
          </div>
        ) : null}
        {useTable && !showScan ? (
          <p className='mt-6 text-center text-xs text-ij-text-muted'>
            Retranscription structurée — voir le PDF officiel pour le fac-similé.
          </p>
        ) : null}
      </div>
    </DocumentSheet>
  );
}
