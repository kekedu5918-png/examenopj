'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HOME_PAGE_FAQ_ITEMS } from '@/data/home-faq';

export function HomeFaqSection() {
  return (
    <section
      id='faq'
      className='scroll-mt-24 border-t border-ij-border bg-ij-bg px-4 py-14 md:py-20'
      aria-labelledby='home-faq-heading'
    >
      <div className='mx-auto max-w-3xl'>
        <h2 id='home-faq-heading' className='font-ij-display text-[2rem] font-medium leading-[1.08] tracking-tight text-ij-text md:text-[2.75rem]'>
          Questions fréquentes
        </h2>
        <p className='mt-2 text-sm text-ij-text-muted'>
          Réponses générales sur l&apos;examen et la plateforme — pour le détail tarifaire, voir la page Tarifs.
        </p>
        <Accordion type='single' collapsible className='mt-8 w-full'>
          {HOME_PAGE_FAQ_ITEMS.map((item, i) => (
            <AccordionItem
              key={item.question}
              value={`faq-${i}`}
              className='border-b border-ij-border px-1 first:border-t'
            >
              <AccordionTrigger className='py-4 text-left font-ij-sans text-base font-semibold text-ij-text hover:no-underline'>
                {item.question}
              </AccordionTrigger>
              <AccordionContent className='pb-4 text-sm leading-relaxed text-ij-text-muted'>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
