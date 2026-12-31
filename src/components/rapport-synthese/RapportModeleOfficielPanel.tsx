/**
 * Panneau-gabarit du rapport de synthèse — composant SERVEUR (aucune
 * interactivité) : il ne doit être rendu que par un composant serveur
 * ayant vérifié le droit Premium (`hasPremiumAccess`), comme le fait
 * `RapportSyntheseModesSection` dans la page atelier. Ne jamais
 * l'importer depuis un composant client : son contenu partirait dans le
 * bundle JS public.
 *
 * Gabarit calé sur la trame de référence A14_04_Rapp_synth_1024
 * (`@/data/rapport-synthese-trame`, 16 points de passage) — la même trame
 * que le support B7_02_RAPP_SYNT_1024 (affaire VERT / VILLA). Les
 * exemplaires remplis sont les rapports des enquêtes Alpha (POTIN /
 * DESVIGNES) et Bravo (VERT / VILLA).
 */
export function RapportModeleOfficielPanel() {
  return (
    <div className='space-y-8 text-sm leading-relaxed text-ij-text'>
      <p className='text-xs text-ij-text-subtle'>
        Lecture seule — annotations pédagogiques. Les formules marquées « obligatoire » doivent être recopiées à
        l’identique le jour J. Gabarit vierge : les passages entre crochets sont à adapter au dossier.
      </p>

      <section className='rounded-xl border border-ij-border bg-ij-surface p-4 font-mono text-[11px] text-ij-text md:p-6 md:text-xs'>
        <p className='mb-4 font-sans text-xs font-bold uppercase tracking-wide text-ij-warning'>
          PAGE 1 — En-tête, titre, bloc rédacteur → destinataire
        </p>
        <pre className='whitespace-pre-wrap break-words'>
          {`REPUBLIQUE FRANCAISE
◆ ◆
MINISTERE DE L'INTERIEUR
◆ ◆
DIPN [département]
◆ ◆
[Service — ex. Division de la Criminalité Territoriale]

RAPPORT DE SYNTHESE

[Ville], le [date]

Le [Grade] de Police [Prénom NOM]
de [service] de [ville]

à

Monsieur le procureur de la République
Près le Tribunal Judiciaire de
[VILLE].

S/couvert de la voie hiérarchique`}
        </pre>
      </section>

      <section className='rounded-xl border border-ij-border bg-ij-surface p-4 font-mono text-[11px] text-ij-text md:p-6 md:text-xs'>
        <p className='mb-4 font-sans text-xs font-bold uppercase tracking-wide text-ij-warning'>
          PAGE 1 — Rubriques d’identification de l’affaire
        </p>
        <pre className='whitespace-pre-wrap break-words'>
          {`OBJET : [QUALIFICATION EN CAPITALES] commis le [date] à [lieu] ([département]) au préjudice de [NOM Prénom de la victime].

AFFAIRE : C/ [NOM Prénom du mis en cause]

REFERENCE : - Initiative du service.
            - [Vos instructions téléphoniques, le cas échéant.]

P. JOINTES : Une procédure n° [XX/XXXX] comprenant [nombre] procès verbaux et leurs annexes, ainsi que sa copie et [nombre] scellé(s) transmis au Greffe.`}
        </pre>
      </section>

      <section>
        <h3 className='font-display text-lg font-bold text-ij-text'>Phrase d’accroche (obligatoire, texte exact)</h3>
        <blockquote className='mt-3 border-l-4 border-ij-accent/60 bg-ij-surface px-4 py-3 text-ij-text'>
          J&apos;ai l&apos;honneur de vous rendre compte des résultats de l&apos;enquête diligentée en [cadre — ex.
          flagrant délit] avec l&apos;assistance des [qualité des agents — ex. gardiens de la paix A et B] du service, et
          pour laquelle vous avez été constamment informé.
        </blockquote>
      </section>

      <section>
        <h3 className='font-display text-lg font-bold text-ij-text'>Section « LES FAITS »</h3>
        <p className='mt-2 text-ij-text-subtle'>
          Saisine, faits, victime, lieu : date et heure, identité et qualité de la victime, acte initial. Narration
          factuelle, sans qualification développée.
        </p>
      </section>

      <section>
        <h3 className='font-display text-lg font-bold text-ij-text'>Section « L’ENQUETE »</h3>
        <p className='mt-2 text-ij-text-subtle'>
          Récit chronologique et synthétique des actes et de leurs résultats, y compris négatifs, au passé, un
          paragraphe par temps fort : plainte, identification, constatations, voisinage et vidéoprotection,
          interpellation et garde à vue, perquisition et scellés, reconnaissance, audition. Toute mesure prise avec
          l’accord du parquet s’introduit par « Suite à votre accord, … ».
        </p>
      </section>

      <section>
        <h3 className='font-display text-lg font-bold text-ij-text'>Section « CONCLUSION » — qualification (obligatoire, texte exact)</h3>
        <blockquote className='mt-3 border-l-4 border-ij-accent/60 bg-ij-surface px-4 py-3 text-ij-text'>
          Des éléments rassemblés au cours de cette enquête, il ressort que le nommé [NOM Prénom] pourrait être
          poursuivi pour [qualification complète], faits prévus par les articles […] du code pénal et réprimés par
          l’article […] du code pénal.
        </blockquote>
      </section>

      <section>
        <h3 className='font-display text-lg font-bold text-ij-text'>Section « CONCLUSION » — suites (obligatoire, texte exact)</h3>
        <blockquote className='mt-3 border-l-4 border-ij-accent/60 bg-ij-surface px-4 py-3 text-ij-text'>
          A l’issue de la garde à vue qui s’est déroulée sans incident, et conformément à vos instructions, [NOM
          Prénom] était remis en liberté et convoqué à l’audience du tribunal correctionnel de [ville] en date du
          [date] à [heure] heures.
        </blockquote>
        <p className='mt-2 text-ij-text-subtle'>Puis la signature : le grade du rédacteur (« Le Brigadier de police »).</p>
      </section>

      <section>
        <h3 className='font-display text-lg font-bold text-ij-text'>ETAT CIVIL DES MIS EN CAUSE — modèle</h3>
        <p className='mt-2 rounded-lg border border-ij-border bg-ij-surface px-3 py-2 font-mono text-[11px] text-ij-text'>
          - [NOM Prénom], né le [date] [âge] à [lieu de naissance] ([département]) de [père] et de [mère],
          [profession], demeurant [adresse complète].
        </p>
      </section>

      <section>
        <h3 className='font-display text-lg font-bold text-ij-text'>VU ET TRANSMIS — DESTINATAIRES</h3>
        <p className='mt-2 font-mono text-[11px] text-ij-text'>
          VU ET TRANSMIS
          <br />
          Le Commandant de Police
          <br />
          [Nom du chef de service]
        </p>
        <ul className='mt-3 list-disc space-y-1 pl-5 text-ij-text-subtle'>
          <li>Deux exemplaires au parquet de [ville]</li>
          <li>Un exemplaire à la direction territoriale de police judiciaire</li>
          <li>Un exemplaire aux archives du service</li>
        </ul>
      </section>

      <p className='text-xs text-ij-text-subtle'>
        Structure calée sur le modèle A14_04_Rapp_synth_1024 — même trame que le support B7_02_RAPP_SYNT_1024
        (affaire VERT / VILLA). Vérifiez les formules exactes sur le support officiel de votre centre de formation.
      </p>
    </div>
  );
}
