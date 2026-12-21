import { CopieAnnoteeExercices } from './CopieAnnoteeExercices';
import { getCopieAnnotee } from './copies-annotees-data';
import type { CopieAnnotee } from './copies-annotees-types';

/**
 * Section « copie annotée + exercices » des méthodologies Premium.
 * Composant serveur : le contenu n'est calculé et transmis au client
 * que dans les layouts rendus après le contrôle `getContentAccess()`.
 */
export function CopiesAnnoteesSection({ epreuve }: { epreuve: CopieAnnotee['epreuve'] }) {
  const copie = getCopieAnnotee(epreuve);
  return (
    <section aria-labelledby={`copie-annotee-${epreuve}`} className='mx-auto w-full max-w-3xl px-4 py-10 md:py-14'>
      <p className='text-xs font-bold uppercase tracking-wide text-[#1b4d3e]'>Copie annotée · Premium</p>
      <h2
        id={`copie-annotee-${epreuve}`}
        className='[font-family:Georgia,serif] mt-2 text-2xl font-bold leading-snug text-[#111113]'
      >
        {copie.titre}
      </h2>
      <div className='mt-6'>
        <CopieAnnoteeExercices copie={copie} />
      </div>
    </section>
  );
}
