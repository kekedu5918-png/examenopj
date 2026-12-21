type Segment = { t: string; b?: boolean; i?: boolean };

type CartoucheExemple = {
  cote: string;
  date: string;
  qualite: string;
  titre: Segment[];
  lignes: Segment[][];
};

/**
 * Exemple d’articulation enrichi : trois cartouches COMPLETS (côte, date/heure,
 * qualité à gauche ; objet, identité, lieu et mentions de légalité à droite),
 * rédigés pour un sujet d’exemple propre au site.
 * Convention du document officiel de formation : mentions fixes en gras,
 * éléments liés au thème en italique.
 */
const cartouches: CartoucheExemple[] = [
  {
    cote: '01',
    date: '12/03/26 à 03 h 10',
    qualite: 'OPJ',
    titre: [{ t: 'Saisine / Plainte de ' }, { t: 'M. Karim B.', i: true }, { t: ', contre X' }],
    lignes: [
      [{ t: 'Identité de la victime : ' }, { t: 'M. Karim B., gérant de la supérette « Le Panier d’Or », 14 rue des Lilas à Lyon', i: true }],
      [
        { t: 'Bref exposé des faits : ' },
        { t: 'à 02 h 55, déclenchement de l’alarme ; vitrine fracturée ; un individu interpellé à proximité immédiate en possession de cartouches de cigarettes provenant du magasin', i: true },
      ],
      [
        { t: 'Qualification des faits : ' },
        { t: 'Q1 — vol commis en pénétrant dans les lieux par effraction (art. 311-4 du code pénal) ; Q2 — dégradation du bien d’autrui (art. 322-1 du code pénal), commis le ', i: true },
        { t: '12/03/2026', i: true },
        { t: ' à ', i: true },
        { t: 'Lyon', i: true },
      ],
      [{ t: 'Cadre juridique : ' }, { t: 'enquête de flagrance', i: true }],
      [{ t: 'Information des droits à victime et mise en œuvre', b: true }],
      [{ t: 'Documents remis : ' }, { t: 'récépissé de déclarations', b: true }, { t: ' ; ', i: false }, { t: 'copie du procès-verbal', i: true }],
      [{ t: 'Avis parquet', b: true }, { t: ' — ' }, { t: 'Avis hiérarchie', b: true }],
      [{ t: 'Annexes : ' }, { t: 'devis de réparation de la vitrine, inventaire des marchandises dérobées', i: true }],
    ],
  },
  {
    cote: '02',
    date: '12/03/26 à 03 h 40',
    qualite: 'OPJ',
    titre: [{ t: 'Notification de placement en GAV de ' }, { t: 'M. Sofiane R.', i: true }, { t: ' (Majeur)' }],
    lignes: [
      [
        { t: 'À compter du ' },
        { t: '12/03/2026 à 03 h 25', i: true },
        { t: ' (moment de son interpellation sur la voie publique, devant le magasin)' },
      ],
      [{ t: 'Infraction : ' }, { t: 'pour les faits Q1 et Q2', i: true }],
      [{ t: 'Date et lieu présumés de l’infraction : ' }, { t: 'le 12/03/2026 à Lyon', i: true }],
      [
        { t: 'Motif(s) : art. 62-2 du C.P.P. ' },
        { t: '(objectifs retenus : garantir la présentation de la personne devant le procureur de la République ; empêcher la concertation avec le coauteur recherché)', i: true },
      ],
      [{ t: 'Durée maximale détaillée de la GAV : ' }, { t: '24 h + 24 h selon le thème', i: true }],
      [
        { t: 'Notification des droits : ', b: true },
        { t: 'silence, interprète, avis à personne de son choix / employeur / autorités consulaires, avocat, médecin, communiquer avec un tiers, consulter certaines pièces de procédure, présenter des observations au magistrat', i: true },
      ],
      [{ t: 'Recueil des demandes : ' }, { t: 'assistance d’un avocat demandée', i: true }],
    ],
  },
  {
    cote: '03',
    date: '12/03/26 à 06 h 15',
    qualite: 'OPJ',
    titre: [{ t: 'Perquisition au domicile de ' }, { t: 'M. Sofiane R.', i: true }, { t: ', ' }, { t: '8 rue des Forges à Lyon', i: true }],
    lignes: [
      [{ t: 'En la présence constante et effective de ' }, { t: 'M. Sofiane R.', i: true }],
      [
        { t: 'Éléments d’enquête : ' },
        { t: 'découverte, dans un sac de sport, de cartouches de cigarettes identiques à celles dérobées dans la supérette', i: true },
      ],
      [{ t: 'Saisie — scellé n°1', b: true }, { t: ' : ' }, { t: 'le sac et son contenu', i: true }],
      [{ t: 'Annexes : ' }, { t: 'photographies des lieux et des objets saisis', i: true }],
    ],
  },
];

function renderSegments(segments: Segment[]) {
  return segments.map((s, idx) =>
    s.b ? (
      <strong key={idx} className='font-bold text-ij-text'>
        {s.t}
      </strong>
    ) : s.i ? (
      <em key={idx} className='italic text-ij-accent'>
        {s.t}
      </em>
    ) : (
      <span key={idx}>{s.t}</span>
    ),
  );
}

export function ArticulationTableExample() {
  return (
    <div className='overflow-hidden rounded-xl border border-ij-border bg-ij-surface'>
      <div className='border-b border-ij-border bg-ij-surface px-3 py-2 text-center text-xs font-bold uppercase tracking-wider text-ij-text md:px-4 md:text-sm'>
        Procédure N°20**/***
      </div>
      <div className='divide-y-2 divide-ij-border'>
        {cartouches.map((c) => (
          <div key={c.cote} className='grid grid-cols-1 gap-0 md:grid-cols-[minmax(0,180px)_1fr]'>
            <div className='space-y-1.5 border-ij-border bg-ij-surface p-3 text-[11px] leading-snug text-ij-text md:border-r md:text-xs'>
              <div>
                <span className='font-semibold uppercase tracking-wide text-ij-text-muted'>P.V. N°</span>{' '}
                <span translate='no'>{c.cote}</span>
              </div>
              <div>
                <span className='font-semibold uppercase tracking-wide text-ij-text-muted'>JJ/MM/AA à **h**</span>{' '}
                {c.date}
              </div>
              <div>
                <span className='font-semibold uppercase tracking-wide text-ij-text-muted'>Qualité</span> {c.qualite}
              </div>
            </div>
            <div className='border-t border-ij-border p-3 text-sm text-ij-text md:border-t-0 md:p-4'>
              <p className='font-bold leading-snug'>{renderSegments(c.titre)}</p>
              <ul className='mt-2 space-y-1.5'>
                {c.lignes.map((ligne, i) => (
                  <li key={i} className='leading-relaxed'>
                    <span className='text-ij-text-muted'>— </span>
                    {renderSegments(ligne)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <p className='border-t border-ij-border bg-ij-surface px-3 py-2 text-[10px] text-ij-text-muted md:text-xs'>
        Exemple rédigé pour ce sujet — chaque bloc = un PV, séparé du suivant par un trait horizontal. Mentions
        fixes en <strong className='text-ij-text'>gras</strong> (elles figurent en l’état dans les cartouches),
        éléments propres au thème en <em className='italic text-ij-accent'>italique</em>.
      </p>
    </div>
  );
}
