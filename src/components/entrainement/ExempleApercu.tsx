import type { FlashcardExemple, QuizExemple } from '@/features/entrainement/exemple';

/**
 * Amorces en lecture seule rendues côté serveur dans le HTML initial des
 * pages quiz et flashcards : une vraie question / une vraie carte, pour
 * montrer l'entraînement avant même que la session soit prête.
 * Aucune réponse n'est affichée : ni bonne réponse du quiz, ni verso de
 * la carte.
 */
export function QuizExempleApercu({ exemple }: { exemple: QuizExemple }) {
  return (
    <section
      aria-label='Exemple de question de quiz'
      className='mt-5 rounded-3xl border border-ij-border bg-ij-surface p-5 shadow-ij-card'
    >
      <p className='text-[11px] font-black uppercase tracking-[0.14em] text-ij-accent'>
        Exemple de question · lecture seule
      </p>
      <p className='mt-2 text-base font-bold leading-snug text-ij-text'>{exemple.question}</p>
      <ul className='mt-3 space-y-2'>
        {exemple.options.map((option) => (
          <li
            key={option}
            className='rounded-xl border border-ij-border bg-ij-bg px-3.5 py-2.5 text-sm text-ij-text'
          >
            {option}
          </li>
        ))}
      </ul>
      <p className='mt-3 text-sm leading-relaxed text-ij-text-subtle'>
        En session, tu choisis une réponse et tu es corrigé tout de suite, avec l’explication et
        l’article. La bonne réponse n’est volontairement pas affichée ici.
      </p>
    </section>
  );
}

export function FlashcardExempleApercu({ exemple }: { exemple: FlashcardExemple }) {
  return (
    <section
      aria-label='Exemple de flashcard'
      className='mt-5 rounded-3xl border border-ij-border bg-ij-surface p-5 shadow-ij-card'
    >
      <p className='text-[11px] font-black uppercase tracking-[0.14em] text-ij-accent'>
        Exemple de carte · recto, lecture seule
      </p>
      <p className='[font-family:Georgia,serif] mt-2 text-lg font-bold leading-snug text-ij-text'>
        {exemple.nom}
      </p>
      <p className='mt-1.5 text-sm leading-relaxed text-ij-text-subtle'>{exemple.legal}</p>
      <p className='mt-3 text-sm leading-relaxed text-ij-text-subtle'>
        En session, tu récites ta réponse de tête, puis tu retournes la carte pour la vérifier :
        le verso n’apparaît qu’à ce moment-là.
      </p>
    </section>
  );
}
