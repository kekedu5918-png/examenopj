import { GlassCard } from '@/components/ui/GlassCard';

const REGLES = [
  {
    n: '1',
    titre: 'En toutes lettres, dès la saisine',
    texte:
      'Dès qu’elle est établie — au plus tard dans le cartouche de saisine —, la qualification exacte des faits, circonstances aggravantes comprises, s’écrit en toutes lettres et en intégralité. On lui attribue alors un numéro : Qualification 1, Qualification 2…',
  },
  {
    n: '2',
    titre: 'Abrégée ensuite, réutilisée partout',
    texte:
      'La numérotation peut ensuite être abrégée (Q1, Q2…) et elle est réutilisée dans tous les cartouches où la qualification doit apparaître : notification de garde à vue, avis au parquet, auditions, confrontations…',
  },
  {
    n: '3',
    titre: 'La qualification évolue : nouveau numéro',
    texte:
      'Si la qualification évolue au cours de la procédure — découverte d’une nouvelle circonstance aggravante, par exemple —, fais-le apparaître clairement et attribue un nouveau numéro (Q3…), qui sera utilisé pour la suite de la procédure, à commencer par la notification de la nouvelle qualification au mis en cause.',
  },
  {
    n: '4',
    titre: 'Nouvelle infraction : nouveau numéro aussi',
    texte:
      'Même règle si une nouvelle infraction apparaît en cours d’enquête (saisie incidente, découverte en perquisition…) : elle reçoit le numéro suivant (Q4…) et sa propre chaîne de cartouches.',
  },
] as const;

/**
 * Bloc « §4 — La qualification des faits » (méthodologie épreuve 2, gratuit et Premium).
 * Règle de forme issue du document officiel de formation (fidélité méthodologie) ;
 * l’exemple travaillé est rédigé pour un sujet propre au site, différent du document.
 */
export function QualificationFaitsBlock() {
  return (
    <div className='space-y-6'>
      <p className='leading-relaxed text-ij-text'>
        La numérotation des qualifications n’est pas une coquetterie de présentation : c’est un mécanisme de forme,
        noté comme tel. Il se joue en quatre temps.
      </p>

      <div className='grid gap-4 md:grid-cols-2'>
        {REGLES.map((r) => (
          <GlassCard key={r.n} padding='p-5'>
            <p className='mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ij-text'>
              <span className='flex h-6 w-6 items-center justify-center rounded-full bg-ij-accent text-[11px] font-bold text-ij-bg'>
                {r.n}
              </span>
              {r.titre}
            </p>
            <p className='text-sm leading-relaxed text-ij-text-muted'>{r.texte}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard padding='p-6' className='space-y-4'>
        <h3 className='text-sm font-semibold uppercase tracking-wider text-ij-text-muted'>
          Exemple travaillé — une qualification qui évolue
        </h3>
        <p className='text-sm leading-relaxed text-ij-text'>
          Sujet d’exemple (rédigé pour ce site) : dans la nuit, un homme est interpellé en flagrance alors qu’il
          sort d’un pavillon dont la porte a été forcée, un pied-de-biche à la main. La voiture de la victime,
          garée devant le pavillon, a le rétroviseur arraché et la carrosserie rayée.
        </p>
        <ul className='list-disc space-y-3 pl-5 text-sm leading-relaxed text-ij-text'>
          <li>
            <strong className='text-ij-text'>Cartouche de saisine</strong> — les deux qualifications sont écrites
            en toutes lettres : « Qualification 1 : vol commis dans un local d’habitation en pénétrant dans les
            lieux par effraction (art. 311-4 du code pénal) » ; « Qualification 2 : dégradation du bien d’autrui
            (art. 322-1 du code pénal) ».
          </li>
          <li>
            <strong className='text-ij-text'>Notification de placement en garde à vue</strong> — l’abréviation
            suffit désormais : « pour les faits Q1 et Q2, commis ce jour à (lieu) ».
          </li>
          <li>
            <strong className='text-ij-text'>Évolution en cours d’enquête</strong> — l’exploitation de la
            vidéoprotection du voisinage montre un second individu resté au volant d’une voiture, moteur tournant :
            la circonstance de réunion, inconnue à la saisine, est découverte. Nouvelle qualification, nouveau
            numéro : « Q3 : vol commis en réunion dans un local d’habitation en pénétrant dans les lieux par
            effraction », notifiée au mis en cause dès son audition suivante et réutilisée ensuite partout.
          </li>
          <li>
            <strong className='text-ij-text'>Nouvelle infraction</strong> — la perquisition au domicile du mis en
            cause révèle une montre gravée au nom d’un voisin, cambriolé la semaine précédente : « Q4 : recel de
            chose provenant d’un délit (art. 321-1 du code pénal) », avec ses propres cartouches (saisie, scellé,
            audition sur ce point).
          </li>
        </ul>
        <p className='text-sm leading-relaxed text-ij-text-muted'>
          Le réflexe à acquérir : on ne corrige jamais Q1 en silence. Toute évolution reçoit le numéro suivant, et
          c’est ce numéro-là qui court dans la suite de la copie.
        </p>
      </GlassCard>
    </div>
  );
}
