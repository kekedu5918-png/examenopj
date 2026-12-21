import { HOME_PAGE_FAQ_ITEMS } from '@/data/home-faq';

/**
 * FAQ accueil repliée (allègement 2026-12-20) : questions et réponses
 * restent rendues côté serveur dans le HTML — le JSON-LD FAQPage reflète
 * ce contenu — mais l'accueil ne déploie plus cinq accordéons ouverts
 * en hauteur. <details> natif, aucun JS requis.
 */
export function HomeFaqSection() {
  return (
    <section id='faq' className='scroll-mt-24 px-4 pb-3 pt-0.5 sm:px-6' aria-labelledby='home-faq-heading'>
      <div className='mx-auto max-w-6xl'>
        <details className='group rounded-xl border border-ij-border bg-ij-surface'>
          <summary className='flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 [&::-webkit-details-marker]:hidden sm:px-5'>
            <span>
              <span id='home-faq-heading' className='block text-base font-bold tracking-normal [word-spacing:0.05em] text-ij-text'>
                Questions fréquentes
              </span>
              <span className='block text-sm text-ij-text-muted'>{HOME_PAGE_FAQ_ITEMS.length} réponses : éligibilité, épreuves, tarifs, essai.</span>
            </span>
            <span aria-hidden className='shrink-0 text-ij-accent transition-transform group-open:rotate-180'>
              ▾
            </span>
          </summary>
          <div className='border-t border-ij-border px-4 sm:px-5'>
            {HOME_PAGE_FAQ_ITEMS.map((item) => (
              <details key={item.question} className='group/item border-b border-ij-border last:border-b-0'>
                <summary className='flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 text-left text-[15px] font-semibold text-ij-text [&::-webkit-details-marker]:hidden'>
                  {item.question}
                  <span aria-hidden className='shrink-0 text-ij-accent transition-transform group-open/item:rotate-180'>
                    ▾
                  </span>
                </summary>
                <p className='pb-4 text-[15px] leading-relaxed text-ij-text-muted'>{item.answer}</p>
              </details>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
