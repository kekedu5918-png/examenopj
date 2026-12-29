import { DocumentSheet } from '@/components/enquetes/DocumentSheet';
import { EnqueteRasterPages } from '@/components/enquetes/EnqueteRasterPages';
import type { EnqueteDocRender } from '@/data/enquetes-types';

type Props = {
  render: EnqueteDocRender;
  code: string;
};

export function EnquetePV({ render, code }: Props) {
  const corps = render.corpsPvTexte?.trim();
  const sections = render.sectionsPv?.filter((s) => s.content.trim());
  const showScan = !render.hideFacSimile;

  return (
    <DocumentSheet pdfHref={render.pdfUrl} variant='paper'>
      <div className='font-serif text-ij-text'>
        <p className='mb-4 text-center text-xs text-ij-text-subtle'>
          Procès-verbal — enquête {code}
        </p>
        {sections?.length ? (
          <div className='mb-8 space-y-8 border-b border-ij-text/10 pb-8'>
            {sections.map((section, i) => (
              <section key={i}>
                {section.label ? (
                  <h3 className='mb-3 text-xs font-bold uppercase tracking-[0.08em] text-ij-accent'>
                    {section.label}
                  </h3>
                ) : null}
                <div className='whitespace-pre-wrap text-sm leading-relaxed'>{section.content}</div>
              </section>
            ))}
          </div>
        ) : corps ? (
          <div className='mb-8 whitespace-pre-wrap border-b border-ij-text/10 pb-8 text-sm leading-relaxed'>
            {corps}
          </div>
        ) : null}
        {showScan ? (
          <EnqueteRasterPages urls={render.pageUrls} altPrefix={`PV ${code}`} />
        ) : (
          <p className='text-center text-xs text-ij-text-subtle'>Fac-similé masqué : transcription ci-dessus — PDF téléchargeable.</p>
        )}
      </div>
    </DocumentSheet>
  );
}
