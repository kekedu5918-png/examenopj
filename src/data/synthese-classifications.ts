/**
 * Synthèse — Classifications : armes (catégories A à D) et stupéfiants.
 * Sources : supports officiels « Les infractions aux régimes des
 * matériels de guerre, armes et munitions » et « L’usage et le trafic
 * de stupéfiants », versions au 01/12/2025.
 * Résumé par seuils et familles, sans reproduire les énumérations
 * complètes ni les classements par arrêté (voir `limites`).
 */

import type { SyntheseTheme } from './syntheses-types';

export const CLASSIFICATIONS: SyntheseTheme = {
  slug: 'classifications-armes-stupefiants',
  titre: 'Classifications : armes A à D et stupéfiants',
  description:
    'Deux classifications à lire par seuils : les armes se rangent en quatre catégories selon leur régime d’acquisition et de détention, les stupéfiants n’existent juridiquement que s’ils figurent sur les listes réglementaires.',
  source:
    'Supports officiels — Matériels de guerre, armes et munitions ; Usage et trafic de stupéfiants, versions au 01/12/2025',
  stats: [
    { valeur: '4 catégories', label: 'Armes A interdites, B autorisation, C déclaration, D libres (L. 311-2 CSI)' },
    { valeur: '100 ml', label: 'Seuil des aérosols incapacitants ou lacrymogènes : B au-delà, D jusqu’à' },
    { valeur: '20 joules', label: 'Énergie à la bouche : C à partir de, D entre 2 et 20 joules' },
    { valeur: '≈ 300', label: 'Sortes de substances classées stupéfiants, listes évolutives' },
  ],
  sections: [
    {
      id: 'armes-categories',
      titre: 'Armes : les catégories A, B, C, D (R. 311-2 CSI)',
      essentiel:
        'La catégorie se détermine par les caractéristiques techniques de l’arme, de ses éléments et de ses munitions : capacités, calibres, longueurs et énergies font basculer d’une catégorie à l’autre.',
      points: [
        'A, interdites à l’acquisition et à la détention, en deux sous-catégories. A1, armes et éléments interdits : armes à feu camouflées ; arme de poing tirant plus de 21 munitions sans réapprovisionnement ; arme d’épaule semi-automatique à percussion annulaire plus de 31 coups, à percussion centrale plus de 11 coups, alimentée par bande, manuelle plus de 31 coups ; canon rayé de diamètre supérieur ou égal à 20 mm ; canon lisse de calibre supérieur au calibre 8 ; systèmes d’alimentation au-delà de 20 (poing), 30 (épaule annulaire ou manuelle) ou 10 munitions (épaule semi-automatique centrale) ; automatique transformée ; épaule semi-automatique réductible à moins de 60 cm par crosse repliable, télescopique ou démontable sans outils ; certains couteaux, coutelas et machettes à lame fixe ; coups de poing américains postérieurs au 1er janvier 1900.',
        'A2, matériels de guerre : armes à feu automatiques et dispositifs de tir en rafale, munitions perforantes, explosives ou incendiaires, canons, obusiers, mortiers, lance-roquettes et lance-grenades, bombes, torpilles, mines, missiles et grenades, engins nucléaires explosifs, véhicules de combat, aéronefs et navires militaires, matériels militaires de transmission, cryptologie, observation, visée nocturne, navigation et détection, protection contre les agents biologiques, chimiques et radiologiques, armes anti-drones militaires.',
        'B, soumises à autorisation : armes à feu de poing ; armes d’épaule semi-automatiques de capacité supérieure à 3 coups sans excéder 11 coups (percussion centrale) ou 31 coups (annulaire), manuelles de plus de 11 à 31 coups, longueur totale inférieure ou égale à 80 cm ou canon inférieur ou égal à 45 cm, canon lisse répété ou semi-automatique de 80 cm au plus ou canon de 60 cm au plus, apparence d’arme automatique, rechargement à pompe ; calibres 7,62x39, 5,56x45, 5,45x39, 12,7x99 et 14,5x114 quel que soit le type ; impulsion électrique à distance, certains dispositifs de contact classés, aérosols de plus de 100 ml, munitions à percussion centrale pour armes de poing, systèmes d’alimentation de catégorie B.',
        'C, soumises à déclaration : armes d’épaule semi-automatiques à alimentation inamovible de 3 munitions au plus, manuelles de 11 munitions au plus, à un coup par canon, à pompe à canon rayé de calibres listés, capacité inférieure ou égale à 5 coups, longueur totale supérieure à 80 cm, canon supérieur à 60 cm et crosse fixe ; armes et lanceurs non pyrotechniques d’énergie à la bouche supérieure ou égale à 20 joules ; armes des catégories A, B ou C neutralisées ; armes d’alarme et de signalisation ; munitions et éléments correspondants.',
        'D, acquisition et détention libres pour les majeurs : objets susceptibles de constituer une arme dangereuse pour la sécurité publique (armes non à feu camouflées, poignards, couteaux-poignards, matraques, projecteurs hypodermiques et armes listées par arrêté, dont couteaux papillon, couteaux à cran d’arrêt automatiques et étoiles de jet) ; aérosols de 100 ml au plus ; impulsion électrique de contact non classée ailleurs ; armes historiques et de collection de modèle antérieur au 1er janvier 1900 et leurs reproductions sous conditions, ou postérieures listées par arrêté ; armes et lanceurs non pyrotechniques entre 2 et 20 joules ; matériels de guerre neutralisés, de modèle antérieur ou postérieur au 1er janvier 1946 selon les cas.',
        'Ne pas confondre avec l’arme au sens pénal (132-75 CP) : objet conçu pour tuer ou blesser, et cas assimilés (destination, factice, animal). La classification A à D relève du code de la sécurité intérieure et commande le régime administratif et les infractions d’acquisition, détention, port et transport.',
      ],
      tableau: {
        colonnes: ['Catégorie', 'Régime', 'Repères de bascule'],
        lignes: [
          [
            'A1 / A2',
            'Interdite, sauf autorisations limitées',
            '> 21 coups en poing, > 11 coups en épaule semi-automatique centrale, ≥ 20 mm, < 60 cm crosse repliée, automatique, matériels de guerre',
          ],
          [
            'B',
            'Autorisation préfectorale',
            'Arme de poing, épaule > 3 coups, ≤ 80 cm ou canon ≤ 45 cm, calibres militaires listés, aérosol > 100 ml',
          ],
          [
            'C',
            'Déclaration',
            'Épaule ≤ 3 coups semi-automatique ou ≤ 11 coups manuelle, ≥ 20 joules, alarme et signalisation, neutralisées',
          ],
          [
            'D',
            'Libre pour les majeurs',
            'Aérosol ≤ 100 ml, 2 à 20 joules, historique avant 1900, poignards et matraques listés',
          ],
        ],
      },
      pieges: [
        'Libre en catégorie D ne veut pas dire port libre : port et transport sans motif légitime restent interdits pour les catégories C et D.',
        'Un même type d’arme change de catégorie selon sa capacité, sa longueur ou son calibre : toujours vérifier les seuils, pas seulement l’apparence.',
        'Neutralisée ne veut pas dire hors classification : les armes A, B ou C neutralisées relèvent de la catégorie C.',
      ],
    },
    {
      id: 'armes-regimes',
      titre: 'Armes : acquisition, détention, port et transport',
      essentiel:
        'Autorisation de 5 ans en B, déclaration avec titre justificatif en C, liberté encadrée en D, interdiction de principe pour les mineurs : le port et le transport obéissent à une logique distincte, celle du motif légitime.',
      points: [
        'Catégorie A : acquisition et détention interdites, autorisations limitées à certains bénéficiaires (fonctionnaires et agents publics, spectacles, musées et collections, essais industriels, experts judiciaires, tir sportif pour certains paragraphes A1).',
        'Catégorie B : autorisation d’acquisition et de détention accordée par le préfet pour 5 ans renouvelables, notifiée sous 15 jours ; 6 mois pour acquérir, passé ce délai l’autorisation est caduque ; renouvellement demandé 3 mois au plus tard avant l’expiration ; silence de 3 mois vaut rejet. Tir sportif : limite de 15 armes pour les personnes majeures et tireurs sélectionnés de moins de 18 ans en compétitions internationales.',
        'Catégorie C : acquisition subordonnée à déclaration et, pour les majeurs, à la présentation d’un certificat médical de moins d’un mois, d’un permis de chasser validé, d’une licence de tir en cours de validité ou d’une carte de collectionneur. Catégorie D : acquisition et détention libres pour les majeurs.',
        'Interdictions personnelles : comportement incompatible ou dangereux, mesure de protection juridique, soins psychiatriques sans consentement sauf certificat conforme, ordonnance de protection interdisant détention ou port. Retrait possible pour ordre public ou sécurité des personnes ; dessaisissement ou neutralisation sous 3 mois dans les cas prévus.',
        'Mineurs : acquisition et détention interdites en principe, acquisition par le titulaire de l’autorité parentale. Exceptions sous autorisation parentale : plus de 9 ans, catégorie D énergie entre 2 et 20 joules avec licence de tir ; plus de 12 ans, catégorie C avec licence de tir et paintball sur terrain déclaré ; plus de 16 ans, catégorie C avec permis de chasser et armes historiques de catégorie D.',
        'Mise en possession par découverte ou succession : déclaration sans délai via le compte individualisé ; en A ou B, 12 mois pour remplir les conditions d’autorisation ou les quotas, arme déposée chez un professionnel ; en C, certificat médical de moins d’un mois joint.',
        'Port et transport : port = arme sur soi utilisable immédiatement ; transport = arme auprès de soi inutilisable immédiatement. Catégories A et B : port interdit, transport sans motif légitime interdit. Catégories C et D : port et transport sans motif légitime interdits, couteaux compris, légitimité appréciée selon l’activité et les titres.',
        'Titres valant motif légitime : permis de chasser validé pour le port en action de chasse (C et D a) et le transport ; licence de tir en cours de validité pour le transport des armes A, B, C et D du sport pratiqué ; carte de collectionneur pour le transport des armes C liées à l’exposition, la conservation ou l’étude. Fonctionnaires et agents chargés d’une mission de police : port des armes B 1° et D régulièrement détenues dans l’exercice des fonctions.',
      ],
      tableau: {
        colonnes: ['Régime', 'Condition', 'Délais et seuils'],
        lignes: [
          [
            'B, autorisation',
            'Préfet, motifs encadrés (tir sportif, défense, profession…)',
            '5 ans renouvelables, 6 mois pour acquérir, renouvellement 3 mois avant',
          ],
          [
            'C, déclaration',
            'Certificat médical, permis de chasser, licence de tir ou carte de collectionneur',
            'Certificat de moins d’un mois',
          ],
          ['D, libre', 'Majeurs, sauf interdictions personnelles', 'Port et transport : motif légitime exigé'],
          [
            'Mineurs',
            'Interdiction de principe, exceptions encadrées',
            '> 9 ans D énergie, > 12 ans C licence, > 16 ans C permis de chasser',
          ],
          [
            'Dessaisissement',
            'Expiration, retrait, refus de renouvellement…',
            '3 mois pour vendre, détruire ou remettre à l’État',
          ],
        ],
      },
      pieges: [
        'L’autorisation B n’est pas un permis de port : pour les particuliers, pas d’autorisation administrative générale de port ou de transport, hors autorisations ministérielles exceptionnelles.',
        'Le permis de chasser sans validation de l’année en cours vaut titre de transport, mais le port en action de chasse exige la validation.',
      ],
    },
    {
      id: 'stupefiants-classification',
      titre: 'Stupéfiants : définition légale et classification des produits',
      essentiel:
        'Est stupéfiant ce qui est classé comme tel par voie réglementaire, pas ce qui a seulement des effets toxicomanogènes : la classification du produit commande l’infraction.',
      points: [
        'Définition légale (222-41 CP) : substances ou plantes classées comme stupéfiants en application de l’article L. 5132-7 du code de la santé publique, par décision du directeur général de l’Agence nationale de sécurité du médicament et des produits de santé. Liste exhaustive et évolutive en annexes de l’arrêté du 22 février 1990 ; le juge doit désigner la substance avec précision.',
        'Environ 300 sortes de substances classées ; le cours ne liste que les produits les plus consommés en France, rangés en trois familles selon leurs effets sur le système nerveux central.',
        'Stimulants et excitants : cocaïne base, chlorhydrate de cocaïne, crack, amphétamines, méthamphétamine, ecstasy (MDMA et molécules voisines), khat. Repères du cours : poudres et cailloux pour la cocaïne et le crack, comprimés à logos pour l’ecstasy, feuilles fraîches pour le khat ; dépendance et risque de surdosage soulignés.',
        'Perturbateurs ou hallucinogènes : herbe, résine et huile de cannabis (ensemble de la plante classé), LSD, champignons hallucinogènes et psilocybine, GHB, kétamine. Le GHB et la kétamine ont des usages médicaux légaux, notamment en anesthésie.',
        'Calmants et sédatifs : opium, morphine, héroïne, rach ou rachacha. Produits du pavot et dérivés, forte dépendance, tolérance et risque de surdosage selon le cours.',
        'Substances vénéneuses non classées stupéfiants (ex. anabolisants, hormones de croissance) : régime distinct du code de la santé publique (L. 5432-1), pas d’incrimination spécifique de l’usage ; détention, acquisition ou transport illicites peuvent être retenus.',
        'Usage illicite (L. 3421-1 du code de la santé publique) : délit puni d’1 an d’emprisonnement et 3 750 € d’amende, porté à 5 ans et 75 000 € pour certaines fonctions (dépositaire de l’autorité publique, mission de service public, personnel de transport chargé de la sécurité) ; amende forfaitaire délictuelle possible hors cas aggravé, tentative non prévue. Trafic réprimé par le code pénal (222-34 à 222-43-1 CP) et, pour les articles 222-34 à 222-40, intégré à la criminalité organisée.',
      ],
      tableau: {
        colonnes: ['Famille', 'Produits listés par le cours', 'Repère'],
        lignes: [
          [
            'Stimulants et excitants',
            'Cocaïne base, chlorhydrate de cocaïne, crack, amphétamines, méthamphétamine, ecstasy, khat',
            'Stimulation, vigilance, dépendance, surdosage',
          ],
          [
            'Perturbateurs / hallucinogènes',
            'Herbe, résine et huile de cannabis, LSD, champignons et psilocybine, GHB, kétamine',
            'Altération des perceptions, confusion, vigilance baissée',
          ],
          ['Calmants et sédatifs', 'Opium, morphine, héroïne, rachacha', 'Somnolence, forte dépendance et tolérance'],
        ],
      },
      pieges: [
        'Un produit dangereux ou addictif non inscrit sur les listes n’est pas juridiquement un stupéfiant : vérifier le classement, pas l’effet ressenti.',
        'Acquisition, détention ou transport pour usage exclusif personnel peuvent être qualifiés d’usage, selon nature, quantité et degré d’intoxication, appréciés au cas par cas.',
      ],
    },
  ],
  autotest: [
    {
      id: 'cla-01',
      question: 'Quels sont les régimes des quatre catégories d’armes ?',
      reponse:
        'A interdites, B soumises à autorisation, C soumises à déclaration, D acquisition et détention libres (L. 311-2 CSI).',
      source: 'Art. L. 311-2 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-02',
      question: 'Arme de poing tirant 22 munitions sans réapprovisionnement, chargeur inséré : quelle catégorie ?',
      reponse:
        'Catégorie A1 : plus de 21 munitions sans réapprovisionnement avec système d’alimentation de plus de 20 cartouches intégré ou inséré.',
      source: 'Art. R. 311-2 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-03',
      question: 'Chargeur de 15 cartouches inséré dans une épaule semi-automatique à percussion centrale : catégorie ?',
      reponse:
        'Catégorie A1 : plus de 11 coups sans recharger avec chargeur de plus de 10 cartouches intégré ou amovible inséré ; le système d’alimentation de plus de 10 munitions est lui-même en A1.',
      source: 'Art. R. 311-2 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-04',
      question: 'Aérosol lacrymogène de 80 ml, puis de 150 ml : catégories ?',
      reponse:
        '80 ml : catégorie D (100 ml au plus). 150 ml : catégorie B (plus de 100 ml), sauf classement différent par arrêté.',
      source: 'Art. R. 311-2 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-05',
      question: 'Lanceur non pyrotechnique de 15 joules, puis de 25 joules : catégories ?',
      reponse:
        '15 joules : catégorie D (entre 2 et 20 joules). 25 joules : catégorie C (énergie à la bouche supérieure ou égale à 20 joules).',
      source: 'Art. R. 311-2 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-06',
      question: 'Durée de l’autorisation de catégorie B et délai pour acquérir ?',
      reponse:
        '5 ans renouvelables ; acquisition sous 6 mois à compter de la notification, sinon caducité ; renouvellement demandé 3 mois au plus tard avant l’expiration.',
      source: 'Art. R. 312-12 à R. 312-14 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-07',
      question: 'Quelles pièces pour acquérir une arme de catégorie C quand on est majeur ?',
      reponse:
        'Déclaration et présentation d’un certificat médical de moins d’un mois, d’un permis de chasser validé, d’une licence de tir en cours de validité ou d’une carte de collectionneur.',
      source: 'Art. L. 312-4-1 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-08',
      question: 'À quels âges un mineur peut-il détenir une arme, et sous quelles conditions ?',
      reponse:
        'Plus de 9 ans : D énergie avec licence de tir. Plus de 12 ans : C avec licence de tir. Plus de 16 ans : C avec permis de chasser, historique D possible. Autorisation parentale et acquisition par le titulaire de l’autorité parentale.',
      source: 'Art. R. 312-52 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-09',
      question: 'Arme historique de modèle 1895 : catégorie ? Et coup de poing américain de modèle 1910 ?',
      reponse:
        'Historique de modèle antérieur au 1er janvier 1900 : catégorie D, sauf classement en autre catégorie pour dangerosité. Coup de poing américain postérieur au 1er janvier 1900 protégeant quatre doigts : catégorie A1.',
      source: 'Art. R. 311-2 CSI — Support officiel, armes et munitions',
    },
    {
      id: 'cla-10',
      question: 'Qu’est-ce qui fait juridiquement un stupéfiant, et combien de substances sont classées ?',
      reponse:
        'Le classement par voie réglementaire (222-41 CP, L. 5132-7 du code de la santé publique, annexes de l’arrêté du 22 février 1990), pas le seul effet toxicomanogène ; environ 300 sortes de substances.',
      source: 'Art. 222-41 CP — Support officiel, usage et trafic de stupéfiants',
    },
    {
      id: 'cla-11',
      question: 'Dans quelles familles le cours range-t-il la cocaïne, le cannabis et l’héroïne ?',
      reponse:
        'Cocaïne : stimulants et excitants. Cannabis (herbe, résine, huile) : perturbateurs ou hallucinogènes. Héroïne : calmants et sédatifs.',
      source: 'Support officiel — Usage et trafic de stupéfiants, classification des produits',
    },
    {
      id: 'cla-12',
      question: 'Peines de l’usage illicite de stupéfiants, simple et aggravé ?',
      reponse:
        'Simple : 1 an d’emprisonnement et 3 750 € d’amende. Aggravé pour certaines fonctions : 5 ans et 75 000 € (L. 3421-1 du code de la santé publique).',
      source: 'Art. L. 3421-1 du code de la santé publique — Support officiel, stupéfiants',
    },
  ],
  limites: [
    'La classification des armes compte de nombreuses entrées à l’article R. 311-2 CSI (A1, A2, B, C, D) : cette synthèse en donne les seuils et familles, pas l’énumération complète ; les classements et exceptions par arrêté conjoint ne sont pas listés.',
    'Pour les stupéfiants, environ 300 substances sont classées mais le cours ne présente que les produits les plus consommés en France (18 produits nommés) ; aspects et effets y sont résumés, pas reproduits en détail.',
    'Les infractions d’acquisition, détention, port et transport sans autorisation ou sans motif légitime et leurs peines ne sont pas détaillées ici : seule la classification et ses régimes sont traités.',
  ],
};
