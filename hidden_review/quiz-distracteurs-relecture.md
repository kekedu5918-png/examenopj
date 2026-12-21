# Relecture pédagogique des distracteurs du quiz — lot P1 accueil hybride

> Document interne de relecture (branche `accueil-hybride-p1-2026-12-20`). Il ne désigne ni ne reproduit aucune bonne réponse : pour chaque question, seuls l'énoncé, le ou les distracteurs empruntés problématiques et le remplacement proposé sont cités. Aucun fichier de code ou de données n'a été modifié.

## Méthode

1. **Périmètre.** La banque distribuée a été reconstruite en répliquant le filtre de `src/data/quiz-exclude-cadre-legal.ts` sur l'ensemble des fichiers `quiz-questions*.ts` : **253 questions** retrouvées, ce qui valide l'extraction (338 questions parsées au total dans les fichiers sources, 85 exclues de la distribution par le filtre « cadre légal »).
2. **Isolation des emprunts.** Différence option par option entre le parent du commit `ad3154b` et l'état actuel, à identifiant constant : **185 questions distribuées retouchées**, soit **370 distracteurs remplacés** (2 par question). Chaque distracteur nouveau a été vérifié comme emprunt : son texte figure déjà comme option/définition d'une autre question du même thème dans la banque d'origine — conformément à la description du commit (« définitions d'autres notions du même thème déjà présentes dans la banque »). Les 68 autres questions distribuées n'ont pas été retouchées par le rééquilibrage ; leurs distracteurs d'origine sont hors du périmètre de cette relecture.
3. **Lecture humaine.** Les 185 questions retouchées ont été relues une à une (énoncé, distracteurs empruntés, distracteurs d'origine restants, explication). Critères :
   - **Clairement hors-sujet** : le distracteur emprunté répond à une autre question (acteur, moment, motif, forme ou objet différents de ceux que l'énoncé demande — par ex. une réponse en « Parce que… » à une question en « Qui… ? », une durée à une question de définition) ou porte sur une notion sans rapport direct avec l'énoncé. Il peut être éliminé sans connaître le sujet : il ne teste rien.
   - **Limite** : notion voisine directe du même champ que l'énoncé, mais forme ou angle qui ne répond qu'imparfaitement à l'énoncé ; la discrimination reste possible pour un candidat qui connaît le thème.
   - **Acceptable** : définition d'une notion voisine présentée sous une forme compatible avec l'énoncé, fonctionnant comme un leurre plausible (discrimination classique entre notions sœurs, par ex. vol / escroquerie / abus de confiance).
   - La classification d'une question est celle de son distracteur emprunté le plus problématique.
4. **Remplacements.** Pour chaque question « clairement hors-sujet », un distracteur de remplacement est proposé pour le distracteur emprunté le plus hors-sujet (le second emprunt, lorsqu'il est également hors-sujet, est signalé par la même entrée et devra recevoir le même traitement). Chaque remplacement est **faux**, **plausible**, **du même champ sémantique que l'énoncé**, construit à partir du contenu du cours présent dans le dépôt (critère exact rappelé dans l'explication de la question, définitions voisines du même thème dans le même fichier source, et le cas échéant distracteur d'origine pré-rééquilibrage reformulé et allongé). Sa longueur a été contrôlée par script : **100 % des remplacements sont à ±30 % de la longueur de la réponse attendue** (ratio indiqué pour chacun). Ni l'énoncé ni la bonne réponse ne sont jamais modifiés.

## Compteurs

| Indicateur | Nombre |
|---|---|
| Questions distribuées (périmètre) | 253 |
| Questions retouchées par `ad3154b` dans la distribution | 185 |
| Distracteurs empruntés relus | 370 |
| Questions **clairement hors-sujet** | **161** |
| Questions limite | 18 |
| Questions acceptables | 6 |
| Remplacements proposés prêts à appliquer | **161** |

Constat principal : l'emprunt mécanique a surtout été appliqué à des énoncés qui ne sont pas des demandes de définition (« Qui… ? », « Pourquoi… ? », « Quand… ? », questions en oui/non, mises en situation). Dans ces cas, le texte emprunté — vrai pour sa question d'origine — ne peut matériellement pas répondre à l'énoncé et s'élimine à la seule lecture de sa forme. Les cas acceptables se concentrent là où l'énoncé demande un élément constitutif ou une définition et où l'emprunt est la définition d'une infraction sœur (thèmes des biens, atteintes sexuelles, probité).

## 1. Clairement hors-sujet — remplacements proposés

### f01p1-02 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : Quel élément moral distingue le meurtre de l'homicide involontaire ?
- Distracteur emprunté problématique : « Oui (violences physiques ou psychiques) »
- Distracteur emprunté problématique : « Une infraction autonome, distincte de l’enregistrement »
- **Remplacement proposé** (pour le premier distracteur cité) : « La gravité des blessures infligées à la victime »
- Longueur du remplacement : 47 caractères, soit 1.27 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-05 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : L'homicide involontaire (221-6) suppose :
- Distracteur emprunté problématique : « Une contravention de 5ᵉ classe (R.625-1) ou un délit (222-13 avec CA) »
- Distracteur emprunté problématique : « La nature de la substance (nuisible vs de nature à entraîner la mort) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Un simple accident mortel, même sans aucune faute de l'auteur des faits »
- Longueur du remplacement : 71 caractères, soit 1.00 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-08 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : Sans circonstances aggravantes, violences avec ITT ≤ 8 jours ou sans ITT peuvent constituer :
- Distracteur emprunté problématique : « La nature de la substance (nuisible vs de nature à entraîner la mort) »
- Distracteur emprunté problématique : « Une faute + mort + causalité certaine, sans intention de donner la mort »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une contravention de 4ᵉ classe dans tous les cas, même en présence d'une arme »
- Longueur du remplacement : 77 caractères, soit 1.12 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-11 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : L'exhibition sexuelle (222-32) exige notamment :
- Distracteur emprunté problématique : « Des propos ou comportements à connotation sexuelle répétés, ou une pression grave »
- Distracteur emprunté problématique : « Une abstention alors qu’il y avait possibilité d’agir sans risque disproportionné »
- **Remplacement proposé** (pour le premier distracteur cité) : « Un contact physique ou une pénétration sexuelle imposée à la victime »
- Longueur du remplacement : 68 caractères, soit 0.79 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-16 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : L'administration de substances nuisibles (222-15) se distingue de l'empoisonnement par :
- Distracteur emprunté problématique : « Une contravention de 5ᵉ classe (R.625-1) ou un délit (222-13 avec CA) »
- Distracteur emprunté problématique : « Une faute + mort + causalité certaine, sans intention de donner la mort »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le lieu de commission : domicile pour l'une, voie publique pour l'autre »
- Longueur du remplacement : 71 caractères, soit 1.03 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-19 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : L'ITT pénale diffère de l'ITT civile notamment car elle mesure :
- Distracteur emprunté problématique : « Même si les violences ne sont pas ensuite commises (infraction d'obstacle) »
- Distracteur emprunté problématique : « Une faute + mort + causalité certaine, sans intention de donner la mort »
- **Remplacement proposé** (pour le premier distracteur cité) : « La durée d'hospitalisation de la victime, mesurée en jours pleins »
- Longueur du remplacement : 65 caractères, soit 0.87 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-20 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : Le harcèlement sexuel (222-33) peut résulter notamment de :
- Distracteur emprunté problématique : « Une abstention alors qu’il y avait possibilité d’agir sans risque disproportionné »
- Distracteur emprunté problématique : « L'exposition de parties sexuelles imposée à la vue d'autrui, lieu accessible au public »
- **Remplacement proposé** (pour le premier distracteur cité) : « Un coup porté à la victime ou une violence physique exercée sur elle »
- Longueur du remplacement : 68 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-26 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : L'embuscade (222-15-1) est constituée :
- Distracteur emprunté problématique : « La gêne notable dans les actes de la vie courante, appréciée par un médecin »
- Distracteur emprunté problématique : « Une faute + mort + causalité certaine, sans intention de donner la mort »
- **Remplacement proposé** (pour le premier distracteur cité) : « Uniquement si les violences projetées sont effectivement commises ensuite »
- Longueur du remplacement : 73 caractères, soit 0.99 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-34 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : La diffusion des images de violences (222-33-3 al. 2) est :
- Distracteur emprunté problématique : « Des délits (articulation selon nature et circonstances) »
- Distracteur emprunté problématique : « La qualification du meurtre aggravé par la préméditation »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une simple contravention, sans emprisonnement encouru »
- Longueur du remplacement : 53 caractères, soit 0.98 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f01p1-35 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : Sans atteinte physique, le délit de violences peut exister par acte impressionnant vivement la victime (choc émotif) :
- Distracteur emprunté problématique : « L'intention homicide (animus necandi) »
- Distracteur emprunté problématique : « Une infraction autonome, distincte de l’enregistrement »
- **Remplacement proposé** (pour le premier distracteur cité) : « Non, jamais sans atteinte physique prouvée »
- Longueur du remplacement : 42 caractères, soit 1.08 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f01-p1.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f03-q02 (thème 3, DPS) — `src/data/quiz-questions-f03.ts`
- Énoncé : L'état d'ivresse manifeste se distingue de la CEA notamment par :
- Distracteur emprunté problématique : « L. 317-2 / I, L. 317-3 / I, L. 317-4 / I et L. 317-4-1 / I C.R. »
- Distracteur emprunté problématique : « L’exposition d’autrui à un risque de mort ou de blessures, avec une peine aggravée »
- **Remplacement proposé** (pour le premier distracteur cité) : « La nécessité d'un taux d'alcoolémie au moins égal au seuil délictuel »
- Longueur du remplacement : 68 caractères, soit 1.00 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f03.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f04-q07 (thème 4, DPS) — `src/data/quiz-questions-f04.ts`
- Énoncé : L'outrage suppose notamment que les propos ou écrits soient :
- Distracteur emprunté problématique : « La personne est l’ascendant, le descendant, le frère, la sœur ou le conjoint de l’auteur, ou tenue au secret professionnel »
- Distracteur emprunté problématique : « La sollicitation ou l’agrément d’offres, promesses, dons ou avantages pour accomplir ou s’abstenir d’accomplir un acte de sa fonction »
- **Remplacement proposé** (pour le premier distracteur cité) : « Adressés à un tiers absent des lieux »
- Longueur du remplacement : 36 caractères, soit 1.09 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f04.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f05-q10 (thème 5, DPS) — `src/data/quiz-questions-f05.ts`
- Énoncé : La tentative est-elle, en principe, punissable pour 222-37 al.1 C.P. ?
- Distracteur emprunté problématique : « Code de la santé publique »
- Distracteur emprunté problématique : « 706-73 CPP (criminalité organisée) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Non, aucun texte ne le prévoit ici »
- Longueur du remplacement : 34 caractères, soit 1.17 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f05.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f07-q09 (thème 7, DPS) — `src/data/quiz-questions-f07.ts`
- Énoncé : Un détenteur régulier d’arme B transporte son arme dans sa voiture sans motif légitime :
- Distracteur emprunté problématique : « Port (arme utilisable) et transport (déplacée, inutilisable immédiatement) »
- Distracteur emprunté problématique : « Matériels de guerre et armes interdites à l’acquisition ou la détention »
- **Remplacement proposé** (pour le premier distracteur cité) : « Aucune infraction : la détention régulière couvre aussi le transport »
- Longueur du remplacement : 68 caractères, soit 0.85 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f07.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f07-q13 (thème 7, DPS) — `src/data/quiz-questions-f07.ts`
- Énoncé : Circonstance aggravée du transport d’armes par plusieurs personnes (222-54) :
- Distracteur emprunté problématique : « L.315-1 et L.315-2 C.S.I. »
- Distracteur emprunté problématique : « Certains lieux assimilés (prolongement du domicile clos) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Relevée par l'article 450-1 C. pén. »
- Longueur du remplacement : 35 caractères, soit 1.13 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f07.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f07-q14 (thème 7, DPS) — `src/data/quiz-questions-f07.ts`
- Énoncé : L.317-9 C.S.I. peut intervenir comme :
- Distracteur emprunté problématique : « Certains lieux assimilés (prolongement du domicile clos) »
- Distracteur emprunté problématique : « Le code pénal, avec des peines d’emprisonnement de plusieurs années »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une simple définition des catégories d'armes classées »
- Longueur du remplacement : 53 caractères, soit 1.10 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f07.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f07-q15 (thème 7, DPS) — `src/data/quiz-questions-f07.ts`
- Énoncé : La catégorie A regroupe notamment :
- Distracteur emprunté problématique : « Port (arme utilisable) et transport (déplacée, inutilisable immédiatement) »
- Distracteur emprunté problématique : « Le code pénal, avec des peines d’emprisonnement de plusieurs années »
- **Remplacement proposé** (pour le premier distracteur cité) : « Les armes soumises à simple déclaration auprès de la préfecture »
- Longueur du remplacement : 63 caractères, soit 0.89 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f07.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f07-q16 (thème 7, DPS) — `src/data/quiz-questions-f07.ts`
- Énoncé : Pour 222-54, la notion de « domicile » peut inclure selon la jurisprudence :
- Distracteur emprunté problématique : « Circonstance aggravée du transport (cat. C ou D) »
- Distracteur emprunté problématique : « Le code pénal, avec des peines d’emprisonnement de plusieurs années »
- **Remplacement proposé** (pour le premier distracteur cité) : « Tout lieu où l'arme est entreposée, y compris un véhicule ouvert »
- Longueur du remplacement : 64 caractères, soit 1.14 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-f07.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-001 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Face à une ingérence de l’autorité publique dans une liberté fondamentale, quel test le juge européen retient-il en substance pour valider la mesure ?
- Distracteur emprunté problématique : « De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel) »
- Distracteur emprunté problématique : « Que l’ingérence soit adaptée au but poursuivi et n’aille pas au-delà du nécessaire »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle doit être décidée par l'autorité administrative seule, sans contrôle du juge »
- Longueur du remplacement : 81 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-002 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le principe « nul ne peut être soumis qu’à la peine prévue… avant la commission de l’infraction » relève surtout de quel ensemble de garanties ?
- Distracteur emprunté problématique : « Elle doit être prévue par la loi, poursuivre un but légitime et être nécessaire et proportionnée »
- Distracteur emprunté problématique : « Que l’ingérence soit adaptée au but poursuivi et n’aille pas au-delà du nécessaire »
- **Remplacement proposé** (pour le premier distracteur cité) : « Des seules règles du code de la route applicables aux contraventions de police »
- Longueur du remplacement : 78 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-003 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : À quoi sert principalement la Question prioritaire de constitutionnalité (Q.P.C.) dans la pratique du droit répressif ?
- Distracteur emprunté problématique : « Parce que la responsabilité de l’État du fait du service de la justice peut être engagée, en principe pour faute lourde, et sans faute pour une détention provisoire injustifiée »
- Distracteur emprunté problématique : « Visiter, souvent de façon inopinée, les lieux de privation de liberté et rendre compte des conditions de détention (protection contre les traitements inhumains ou dégradants) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Saisir directement le Conseil constitutionnel pour faire annuler une loi déjà promulguée, sans passer par le juge du fond ni par une juridiction suprême »
- Longueur du remplacement : 152 caractères, soit 0.82 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-004 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Lorsqu’un justiciable invoque l’article 5 § 1 de la CEDH (droit à la liberté et à la sûreté), quel garde-fou structure le contrôle de la privation de liberté en France ?
- Distracteur emprunté problématique : « Parce qu’il faut concilier libertés, ordre public et proportionnalité des mesures de dispersion ou d’interdiction »
- Distracteur emprunté problématique : « Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées »
- **Remplacement proposé** (pour le premier distracteur cité) : « La possibilité pour l'administration de prolonger seule la mesure sans aucun juge »
- Longueur du remplacement : 81 caractères, soit 0.76 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-005 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En quoi le contrôle d’identité diffère-t-il fondamentalement d’une vérification d’identité au sens des articles 78-2 et 78-3 C.P.P. ?
- Distracteur emprunté problématique : « Lorsqu’il existe des raisons plausibles de soupçonner que la personne a commis ou tenté une infraction, ou peut fournir des renseignements utiles »
- Distracteur emprunté problématique : « Protège notamment le droit à la vie, à la liberté et à la sécurité, le respect de la vie privée et familiale ; les juridictions françaises en tiennent compte »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le contrôle peut déboucher sur une rétention de vingt-quatre heures, la vérification restant une simple demande sans rétention possible »
- Longueur du remplacement : 135 caractères, soit 0.95 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-006 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Quel est le rôle institutionnel majeur du Contrôleur général des lieux de privation de liberté (C.G.L.P.L.) évoqué dans l’esprit des supports officiels sur les libertés ?
- Distracteur emprunté problématique : « Parce que la responsabilité de l’État du fait du service de la justice peut être engagée, en principe pour faute lourde, et sans faute pour une détention provisoire injustifiée »
- Distracteur emprunté problématique : « Faire contrôler une disposition légale déjà en vigueur : le juge du fond transmet la question à la Cour de cassation ou au Conseil d’État, qui peut la renvoyer au Conseil constitutionnel »
- **Remplacement proposé** (pour le premier distracteur cité) : « Diriger les enquêtes de police judiciaire et contrôler directement les gardes à vue en lieu et place du procureur de la République et du juge »
- Longueur du remplacement : 141 caractères, soit 0.81 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-007 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi le principe de laïcité et la liberté de manifester sont-ils souvent croisés dans une copie sur les libertés publiques ?
- Distracteur emprunté problématique : « Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées »
- Distracteur emprunté problématique : « Le contrôle judiciaire par une autorité judiciaire, notamment le JLD pour les mesures privatives de liberté »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce que la loi de 1905 interdit par principe toute manifestation sur la voie publique »
- Longueur du remplacement : 87 caractères, soit 0.77 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-008 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que garantit essentiellement l’article 8 CEDH dans les dossiers où l’OPJ met en œuvre des techniques d’écoute ou de géolocalisation ?
- Distracteur emprunté problématique : « Parce qu’il faut concilier libertés, ordre public et proportionnalité des mesures de dispersion ou d’interdiction »
- Distracteur emprunté problématique : « Le contrôle judiciaire par une autorité judiciaire, notamment le JLD pour les mesures privatives de liberté »
- **Remplacement proposé** (pour le premier distracteur cité) : « Que les écoutes et la géolocalisation échappent à tout cadre légal dès lors qu'elles sont utiles à l'enquête »
- Longueur du remplacement : 108 caractères, soit 0.95 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-010 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Un candidat distingue crime, délit et contravention : quelle conséquence procédurale majeure découle de cette tripartition du point de vue de la juridiction de jugement ?
- Distracteur emprunté problématique : « La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public) »
- Distracteur emprunté problématique : « La tentative de crime est toujours punissable (même peine que l’infraction consommée, sous réserve de dispositions spéciales) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Toutes les infractions, quelle que soit leur gravité, relèvent du seul tribunal correctionnel statuant à juge unique »
- Longueur du remplacement : 116 caractères, soit 0.89 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-011 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Comment le Code pénal sanctionne-t-il en principe la tentative d’un crime, sans circonstances particulières le modifiant ?
- Distracteur emprunté problématique : « La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public) »
- Distracteur emprunté problématique : « En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle n'est jamais punissable : seul l'acte consommé peut donner lieu à une condamnation pénale »
- Longueur du remplacement : 94 caractères, soit 0.75 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-012 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pour un délit, dans quelle hypothèse la tentative devient-elle en principe punissable ?
- Distracteur emprunté problématique : « Une tentative punissable si les autres conditions sont réunies »
- Distracteur emprunté problématique : « Un acte matériel unique réalisant plusieurs infractions »
- **Remplacement proposé** (pour le premier distracteur cité) : « Dans tous les délits, systématiquement, sans condition de texte particulier »
- Longueur du remplacement : 75 caractères, soit 1.17 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-013 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Deux personnes se concertent : l’une commet le vol, l’autre garde le véhicule moteur sans entrer dans l’appartement. Comment qualifier le rôle du conducteur en droit pénal général ?
- Distracteur emprunté problématique : « Oui, selon les conditions de l’article 121-2 C.P., cumul possible avec la sanction de la personne physique »
- Distracteur emprunté problématique : « L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas »
- **Remplacement proposé** (pour le premier distracteur cité) : « Il est auteur principal, car il participe matériellement à l'exécution du vol »
- Longueur du remplacement : 77 caractères, soit 0.78 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-014 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Quelle affirmation reflète le mieux la *lex mitius* en droit pénal français ?
- Distracteur emprunté problématique : « La tentative de crime est toujours punissable (même peine que l’infraction consommée, sous réserve de dispositions spéciales) »
- Distracteur emprunté problématique : « En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police »
- **Remplacement proposé** (pour le premier distracteur cité) : « Seule la loi nouvelle plus sévère peut s'appliquer aux faits commis avant son entrée en vigueur »
- Longueur du remplacement : 95 caractères, soit 0.75 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-015 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Une personne morale peut-elle encourir une sanction pénale autonome pour des faits commis pour son compte par un dirigeant ?
- Distracteur emprunté problématique : « L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas »
- Distracteur emprunté problématique : « Il peut être complice par aide ou assistance si les conditions de l’article 121-7 C.P. sont réunies »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, mais uniquement si le dirigeant a été définitivement condamné au préalable »
- Longueur du remplacement : 79 caractères, soit 0.75 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-016 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En cas de trouble psychique ayant aboli le discernement au moment des faits, quelle logique retient classiquement le code pénal ?
- Distracteur emprunté problématique : « Non, la circulaire n’a pas valeur normative pénale ; l’incrimination vient de la loi (ou texte assimilé habilité) »
- Distracteur emprunté problématique : « Un début d’exécution de l’infraction lorsque la loi la sanctionne (exceptions pour infractions purement formelles) »
- **Remplacement proposé** (pour le premier distracteur cité) : « La peine est automatiquement doublée en raison du danger que présente l'auteur »
- Longueur du remplacement : 78 caractères, soit 0.70 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-017 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi distingue-t-on concours réel et concours idéal dans une copie sur la sanction ?
- Distracteur emprunté problématique : « En principe, crimes → cour d’assises (ou C.C.D. selon le cas), délits → tribunal correctionnel, contraventions → tribunal de police »
- Distracteur emprunté problématique : « La loi nouvelle la plus favorable au prévenu peut s’appliquer immédiatement aux faits antérieurs (sous réserves d’ordre public) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce que le concours idéal suppose plusieurs faits distincts, quand le concours réel ne vise qu'un seul et même fait matériel »
- Longueur du remplacement : 126 caractères, soit 0.88 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-q-020 (thème 10, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Avant de parler de « récidive légale », quel élément temporel et juridique impose-t-on en général par rapport à une condamnation antérieure ?
- Distracteur emprunté problématique : « Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité »
- Distracteur emprunté problématique : « Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une plainte de la victime ou un procès-verbal antérieur, même sans condamnation définitive déjà prononcée »
- Longueur du remplacement : 105 caractères, soit 0.86 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-q-021 (thème 10, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le juge estime qu’un même geste matériel réalise plusieurs incriminations : quelle technique utilise-t-il le plus souvent pour fixer la peine ?
- Distracteur emprunté problématique : « Adapter la peine à l’auteur et aux circonstances des faits dans les limites légales (art. 132-24 C. pén.) »
- Distracteur emprunté problématique : « Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité »
- **Remplacement proposé** (pour le premier distracteur cité) : « Il additionne l'ensemble des peines encourues pour chaque qualification, sans plafond ni maximum légal »
- Longueur du remplacement : 102 caractères, soit 0.94 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-q-022 (thème 10, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En quoi la « réitération » diffère-t-elle typiquement de la « récidive légale » au tableau de la personnalisation de la peine ?
- Distracteur emprunté problématique : « Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes) »
- Distracteur emprunté problématique : « Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé) »
- **Remplacement proposé** (pour le premier distracteur cité) : « La réitération suppose une première infraction non encore jugée, quand la récidive exige deux condamnations définitives »
- Longueur du remplacement : 119 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-q-023 (thème 10, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que vise principalement une peine complémentaire telle qu’une interdiction d’exercer une activité professionnelle ?
- Distracteur emprunté problématique : « Il applique la peine la plus forte sauf textes spéciaux de cumul (art. 132-3 et s. C.P.) »
- Distracteur emprunté problématique : « Adapter la peine à l’auteur et aux circonstances des faits dans les limites légales (art. 132-24 C. pén.) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Remplacer la peine principale chaque fois que le juge l'estime plus adaptée au profil »
- Longueur du remplacement : 85 caractères, soit 0.93 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-030 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Un OPJ veut contrôler un piéton uniquairement parce qu’il est « visiblement étranger » sans autre motif : que risque juridiquement cette pratique au vu de la jurisprudence et des supports officiels ?
- Distracteur emprunté problématique : « Doit décliner son identité et dire la vérité, sans avocat systématique ; ses droits diffèrent de ceux du gardé à vue »
- Distracteur emprunté problématique : « Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle est licite dès lors qu'elle intervient dans une zone frontalière ou de contrôle renforcé »
- Longueur du remplacement : 93 caractères, soit 0.79 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-031 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En enquête préliminaire au domicile, l’occupant refuse l’accès aux forces de l’ordre : en l’absence de consentement exprès, qui peut en principe autoriser une perquisition chez lui ?
- Distracteur emprunté problématique : « Être écrite, motivée et circonscrite aux nécessités de l’enquête, avec mention de l’autorité de saisine »
- Distracteur emprunté problématique : « Assurer que la personne comprend la nature de la mesure et les droits applicables (loyauté et lisibilité) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le procureur de la République seul, par simple autorisation verbale donnée à l'OPJ »
- Longueur du remplacement : 82 caractères, soit 0.80 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-032 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi l’OPJ doit-il distinguer soigneusement le cadre de la garde à vue de celui de l’enquête de flagrance ?
- Distracteur emprunté problématique : « Il s’agit d’un crime, d’un délit puni d’au moins 3 ans d’emprisonnement ou de la recherche de biens passibles de confiscation (art. 131-21 C. pén.), sous décision écrite et motivée (art. 76 al. 4 C.P.P.) »
- Distracteur emprunté problématique : « Uniquement si l’infraction est un crime ou un délit puni d’au moins 5 ans d’emprisonnement et si les investigations ne peuvent être différées »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce que la garde à vue et la flagrance obéissent à des durées différentes : la première est un cadre d'enquête de huit jours, la seconde une privation de liberté de vingt-quatre heures »
- Longueur du remplacement : 186 caractères, soit 1.08 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-033 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Lors d’une perquisition au cabinet d’un avocat, quel formalisme majeur le support officiel et le C.P.P. rappellent-ils systématiquement ?
- Distracteur emprunté problématique : « Oui, notamment en cas de crime (périmètre à vérifier au texte applicable au moment des faits) »
- Distracteur emprunté problématique : « Lorsque l’acte dépasse ses pouvoirs propres et que le texte exige l’accord préalable du parquet »
- **Remplacement proposé** (pour le premier distracteur cité) : « Aucune protection particulière : le cabinet d'avocat est traité comme tout autre local professionnel »
- Longueur du remplacement : 100 caractères, soit 1.08 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-034 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Une personne est entendue en audition libre : quel droit matériel la distingue d’un gardé à vue dans la rédaction du procès-verbal ?
- Distracteur emprunté problématique : « Vers l’enquête préliminaire ou une autre forme prévue par le dossier et le parquet »
- Distracteur emprunté problématique : « Respecter la spécialité de la mesure et documenter le lien avec les faits visés »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle est tenue de rester dans les locaux jusqu'à la fin de toutes les vérifications utiles »
- Longueur du remplacement : 90 caractères, soit 1.11 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-036 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pendant l’exécution d’un acte sur le fondement d’une commission rogatoire, que doit exhiber l’OPJ selon les exigences réitérées dans les supports officiels ?
- Distracteur emprunté problématique : « À l’heure d’appréhension ou d’immobilisation de la personne »
- Distracteur emprunté problématique : « De la placer en garde à vue dès qu’elle est trouvée (art. 122 al. 2 C.P.P.) »
- **Remplacement proposé** (pour le premier distracteur cité) : « La seule carte professionnelle de l'officier, sans autre pièce à présenter »
- Longueur du remplacement : 74 caractères, soit 1.19 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-037 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En flagrance, une perquisition au domicile d’un tiers peut-elle intervenir la nuit ?
- Distracteur emprunté problématique : « Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.) »
- Distracteur emprunté problématique : « Lorsque l’acte dépasse ses pouvoirs propres et que le texte exige l’accord préalable du parquet »
- **Remplacement proposé** (pour le premier distracteur cité) : « Non, jamais : les perquisitions de nuit sont interdites même en flagrance de crime »
- Longueur du remplacement : 82 caractères, soit 0.88 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-038 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Dans quel cadre l’officier de police judiciaire doit-il en principe solliciter une autorisation écrite du procureur avant certaines réquisitions en préliminaire ?
- Distracteur emprunté problématique : « Faciliter l’enquête (auditions, confrontations, etc.) dans le respect des droits de la personne »
- Distracteur emprunté problématique : « Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Jamais : l'OPJ dispose de pouvoirs propres illimités en enquête préliminaire »
- Longueur du remplacement : 76 caractères, soit 0.80 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-039 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Un mineur de quinze ans est entendu sur des faits graves : quel impératif traverse généralement les auditions et GAV mineurs dans les supports officiels procédure ?
- Distracteur emprunté problématique : « Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.) »
- Distracteur emprunté problématique : « Oui, notamment en cas de crime (périmètre à vérifier au texte applicable au moment des faits) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Informer uniquement le mineur, sans aviser ses représentants légaux ni prévoir d'avocat »
- Longueur du remplacement : 87 caractères, soit 0.96 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-040 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que doit contenir un procès-verbal d’audition pour conserver une forte valeur probante devant le juge ?
- Distracteur emprunté problématique : « Parce que le cadre juridique, les autorités compétentes et les garanties diffèrent selon l’infraction invoquée »
- Distracteur emprunté problématique : « Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal »
- **Remplacement proposé** (pour le premier distracteur cité) : « La seule signature de l'OPJ, sans mention des droits ni des déclarations recueillies »
- Longueur du remplacement : 84 caractères, soit 0.77 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-053 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le contrôle judiciaire peut-il imposer à une personne physique toute obligation imaginable que le juge estimerait utile ?
- Distracteur emprunté problématique : « Le représentant légal et, selon les cas, l’autorité judiciaire ou administrative compétente »
- Distracteur emprunté problématique : « La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, sans limite : le juge peut créer toute obligation qu'il estime utile »
- Longueur du remplacement : 73 caractères, soit 0.81 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-054 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : L’assignation à résidence avec surveillance électronique (A.R.S.E.) peut-elle être ordonnée pour n’importe quel délit mineur sans condition de peine encourue ?
- Distracteur emprunté problématique : « L’avis de fin d’information ouvre un délai pour les soulever devant la chambre de l’instruction ; passé ce délai, elles sont purgées »
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, systématiquement, pour tout délit puni d'emprisonnement, sans condition de peine encourue particulière »
- Longueur du remplacement : 107 caractères, soit 0.81 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-055 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Qui statue en principe sur une demande de placement en détention provisoire à l’issue d’une mise en examen ?
- Distracteur emprunté problématique : « Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente »
- Distracteur emprunté problématique : « De mettre face à face des personnes dont les dépositions doivent être comparées »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le procureur de la République, sur simple réquisitoire écrit »
- Longueur du remplacement : 60 caractères, soit 0.76 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-056 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : La détention provisoire est-elle possible pour tout simple délit de signalisation routière ?
- Distracteur emprunté problématique : « L’avis de fin d’information ouvre un délai pour les soulever devant la chambre de l’instruction ; passé ce délai, elles sont purgées »
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, pour tout délit, dès lors que le procureur l'estime utile aux besoins de l'enquête en cours et le demande »
- Longueur du remplacement : 110 caractères, soit 0.79 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-057 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que se passe-t-il pour les nullités à l’approche de la clôture de l’information ?
- Distracteur emprunté problématique : « Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen) »
- Distracteur emprunté problématique : « Non, elle suppose notamment un crime ou un délit puni d’au moins trois ans d’emprisonnement et l’une des finalités légales (art. 144 C.P.P.) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elles doivent être transmises au tribunal administratif, seul compétent pour statuer sur les nullités de l'information »
- Longueur du remplacement : 118 caractères, soit 0.89 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-058 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le juge d’instruction a-t-il le pouvoir de placer lui-même et seul un mis en examen en détention provisoire sans intervention du JLD ?
- Distracteur emprunté problématique : « Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente »
- Distracteur emprunté problématique : « De mettre face à face des personnes dont les dépositions doivent être comparées »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, dans tous les dossiers, dès lors que les charges lui paraissent suffisantes »
- Longueur du remplacement : 80 caractères, soit 0.98 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-059 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Après une enquête de police, à qui le ministère public adresse-t-il son réquisitoire pour ouvrir une information ?
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, en exécution de l’ordonnance de placement en détention provisoire (art. 145) »
- Distracteur emprunté problématique : « Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Au procureur général, qui ouvre lui-même l'information et désigne le magistrat instructeur chargé du dossier »
- Longueur du remplacement : 108 caractères, soit 0.95 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-q-070 (thème 13, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi dit-on que le pourvoi en cassation n’est pas un « troisième examen du fond » des faits ?
- Distracteur emprunté problématique : « Oui, en principe la cour d’assises est compétente pour les crimes devant un jury (sauf dévolution légale) »
- Distracteur emprunté problématique : « Rendre compte clairement au parquet / au magistrat instructeur avec les éléments factuels décisifs »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce qu'il permet un troisième examen complet des faits par des juges du fond »
- Longueur du remplacement : 78 caractères, soit 0.72 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-q-072 (thème 13, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : À quel magistrat ou juridiction associe-t-on en principe l’exécution des peines privatives de liberté après jugement définitif ?
- Distracteur emprunté problématique : « De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés »
- Distracteur emprunté problématique : « L’appel dans le délai légal à compter du prononcé (sauf cas spéciaux) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le procureur général près la Cour de cassation, en dernier ressort »
- Longueur du remplacement : 66 caractères, soit 0.88 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-q-073 (thème 13, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Les crimes relèvent-ils en principe de la cour d’assises pour leur jugement au fond (hors cas spéciaux type C.C.D.) ?
- Distracteur emprunté problématique : « Parce qu’il contrôle la légalité, pas l’appréciation souveraine des juges du fond sur la conviction des faits »
- Distracteur emprunté problématique : « Rendre compte clairement au parquet / au magistrat instructeur avec les éléments factuels décisifs »
- **Remplacement proposé** (pour le premier distracteur cité) : « Non, le tribunal correctionnel juge tous les crimes depuis la réforme de la procédure »
- Longueur du remplacement : 85 caractères, soit 0.81 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-q-074 (thème 13, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que signifie qu’une décision pénale « a passé en force de chose jugée » pour l’action publique sur les mêmes faits ?
- Distracteur emprunté problématique : « Parce qu’elle permet, dans un cadre légal restreint, une sanction sans audience contradictoire préalable dans les hypothèses prévues »
- Distracteur emprunté problématique : « Certaines mesures d’enquête ou de coopération dans les limites prévues par le code (à ne pas confondre avec l’instruction préparatoire) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Que le ministère public peut toujours rouvrir les poursuites pour les mêmes faits, sans aucune limite de délai »
- Longueur du remplacement : 110 caractères, soit 0.87 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-080 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Un riverain découvre un cambriolage et souhaite obtenir réparation de son préjudice devant le tribunal répressif : quel couple d’actions doit-il distinguer dans sa stratégie ?
- Distracteur emprunté problématique : « La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice »
- Distracteur emprunté problématique : « Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction »
- **Remplacement proposé** (pour le premier distracteur cité) : « L'action publique seulement : la réparation du préjudice relève d'une médiation obligatoire »
- Longueur du remplacement : 91 caractères, soit 0.88 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-081 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Qui dispose en principe du pouvoir d’apprécier l’opportunité des poursuites au stade de l’enquête et de la poursuite ?
- Distracteur emprunté problématique : « L’action publique et peut renoncer à l’action publique dans les cas prévus par la loi »
- Distracteur emprunté problématique : « Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre »
- **Remplacement proposé** (pour le premier distracteur cité) : « La victime, qui décide seule des poursuites à engager contre l'auteur »
- Longueur du remplacement : 69 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-083 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Quelle autorité « surveille » l’activité des officiers de police judiciaire au sens large du contrôle prévu par le code et les supports officiels ?
- Distracteur emprunté problématique : « Devient partie au pénal et peut demander réparation du préjudice devant la juridiction répressive »
- Distracteur emprunté problématique : « Non, ces voies sont régies par des articles précis du C.P.P. (alternatives aux poursuites) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le maire de la commune où l'officier exerce habituellement ses fonctions »
- Longueur du remplacement : 72 caractères, soit 0.75 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-084 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi l’officier de police judiciaire doit-il justifier d’une habilitation pour accomplir certains actes coercitifs ?
- Distracteur emprunté problématique : « Dès la mise en mouvement ou le refus de poursuite : le ministère public orchestre l’action publique au nom de la société »
- Distracteur emprunté problématique : « De mise en mouvement / poursuite : informer et contraindre la personne à se présenter devant la juridiction compétente »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce que l'habilitation remplace le Code de procédure pénale pour tous les actes accomplis par l'officier »
- Longueur du remplacement : 106 caractères, soit 0.76 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-085 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Une victime veut participer au procès pénal pour obtenir des dommages-intérêts : quel mécanisme retient-on au support officiel sur l’action civile ?
- Distracteur emprunté problématique : « Constater les infractions, rassembler les preuves, rechercher les auteurs »
- Distracteur emprunté problématique : « Au ministère public, sous le contrôle du juge pour certains cas spécifiques »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une simple déclaration sur l'honneur adressée au maire de son domicile »
- Longueur du remplacement : 70 caractères, soit 1.00 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-086 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le parquet peut-il proposer une médiation pénale ou une composition pénale sans que le texte encadre la procédure ?
- Distracteur emprunté problématique : « Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements »
- Distracteur emprunté problématique : « Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, dès lors que le parquet et l'auteur des faits sont d'accord entre eux »
- Longueur du remplacement : 74 caractères, soit 0.82 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-087 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Lorsqu’un agent de police judiciaire constate une infraction et transmet au parquet, à quel moment la notion d’« action publique » devient-elle centrale dans la copie ?
- Distracteur emprunté problématique : « Devant la juridiction répressive saisie, avec le ministère public ou devant le juge civil si fixation des indemnités »
- Distracteur emprunté problématique : « Faits → qualification(s) → cadre procédural → actes réalisés ou à réaliser → suites judiciaires pertinentes »
- **Remplacement proposé** (pour le premier distracteur cité) : « Seulement au stade du jugement, une fois la culpabilité définitivement établie par la juridiction saisie »
- Longueur du remplacement : 104 caractères, soit 0.87 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-090 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Selon la logique des libertés publiques, pourquoi les maires disposent-ils encore de pouvoirs de police mais ne « jugent » pas les crimes ?
- Distracteur emprunté problématique : « Consacrent des principes (légalité, proportionnalité des peines, garanties fondamentales) invoqués devant les juridictions »
- Distracteur emprunté problématique : « Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce que le maire exerce une police judiciaire de jugement qui le dispense de saisir les juridictions répressives »
- Longueur du remplacement : 114 caractères, soit 0.91 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-092 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Peut-on cumuler pour une même personne physique une condamnation de la personne morale et une condamnation personnelle pour les mêmes faits ?
- Distracteur emprunté problématique : « L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas »
- Distracteur emprunté problématique : « Non, la circulaire n’a pas valeur normative pénale ; l’incrimination vient de la loi (ou texte assimilé habilité) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Non, la condamnation de la personne morale absorbe toujours celle de la personne physique »
- Longueur du remplacement : 89 caractères, soit 0.86 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-q-094 (thème 10, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que risque un candidat qui confond « circonstances atténuantes » et « cause d’irresponsabilité » dans une copie sur la sanction ?
- Distracteur emprunté problématique : « Une condamnation définitive antérieure respectant le délai légal entre les deux infractions, selon les cas (crime / délit) »
- Distracteur emprunté problématique : « Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines »
- **Remplacement proposé** (pour le premier distracteur cité) : « Aucun risque réel : les deux notions produisent exactement les mêmes effets sur la peine prononcée »
- Longueur du remplacement : 98 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-095 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Dans l’esprit du cours cadres et actes de police judiciaire, après expiration du délai maximal de l’enquête de flagrance sans poursuites adaptées, vers quel régime bascule-t-on en principe ?
- Distracteur emprunté problématique : « Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté »
- Distracteur emprunté problématique : « Respecter la spécialité de la mesure et documenter le lien avec les faits visés »
- **Remplacement proposé** (pour le premier distracteur cité) : « Vers l'extinction automatique de l'action publique et le classement du dossier »
- Longueur du remplacement : 78 caractères, soit 0.95 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-096 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi le support officiel insiste-t-il sur la distinction entre contrôle de régularité du séjour et contrôle judiciaire d’identité ?
- Distracteur emprunté problématique : « Les mentions légales des droits notifiés, l’identité des personnes et le compte rendu fidèle des déclarations »
- Distracteur emprunté problématique : « Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce que les deux contrôles relèvent du même article du C.P.P. et produisent des effets strictement identiques »
- Longueur du remplacement : 111 caractères, soit 1.01 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-097 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En matière de saisie pénale au cours d’une perquisition, quel principe doit guider l’OPJ pour éviter les nullités pour « pêche au large » ?
- Distracteur emprunté problématique : « Dès le début de la mesure, de façon compréhensible, avant toute audition utile »
- Distracteur emprunté problématique : « Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté »
- **Remplacement proposé** (pour le premier distracteur cité) : « Élargir la saisie à tous les biens du mis en cause pour faire pression sur lui »
- Longueur du remplacement : 78 caractères, soit 0.99 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-099 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le mandat d’arrêt vise surtout quelle situation au regard du support officiel sur les mandats ?
- Distracteur emprunté problématique : « L’assentiment de la personne ou une autorisation judiciaire selon les cas »
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, saisi sur réquisitions ou observations »
- **Remplacement proposé** (pour le premier distracteur cité) : « Les simples témoins dont la comparution est jugée utile à l'enquête »
- Longueur du remplacement : 67 caractères, soit 0.89 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-100 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Une fois la personne trouvée sur le fondement d’un mandat de recherche délivré par le procureur, que prescrit en substance le C.P.P. pour la suite immédiate ?
- Distracteur emprunté problématique : « Des perquisitions ou mesures coercitives lorsque la loi exige un contrôle judiciaire préalable »
- Distracteur emprunté problématique : « Prendre connaissance des moyens et pièces essentielles selon les garanties du procès équitable »
- **Remplacement proposé** (pour le premier distracteur cité) : « La libérer immédiatement, après simple vérification de son identité »
- Longueur du remplacement : 67 caractères, soit 0.72 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-q-101 (thème 13, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi l’ordonnance pénale est-elle évoquée dans les supports officiels sur les juridictions comme une voie spécifique ?
- Distracteur emprunté problématique : « Certaines mesures d’enquête ou de coopération dans les limites prévues par le code (à ne pas confondre avec l’instruction préparatoire) »
- Distracteur emprunté problématique : « Que l’autorité de la chose jugée au pénal fait obstacle à une nouvelle poursuite pour les mêmes faits et la même qualification »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce qu'elle permet de juger les crimes les plus graves sans audience ni débat contradictoire préalable »
- Longueur du remplacement : 104 caractères, soit 0.79 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-q-102 (thème 13, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que peut demander une juridiction de jugement si elle estime utile de prolonger une mesure d’instruction pendant qu’elle statue au fond ?
- Distracteur emprunté problématique : « Parce qu’elle permet, dans un cadre légal restreint, une sanction sans audience contradictoire préalable dans les hypothèses prévues »
- Distracteur emprunté problématique : « Que l’autorité de la chose jugée au pénal fait obstacle à une nouvelle poursuite pour les mêmes faits et la même qualification »
- **Remplacement proposé** (pour le premier distracteur cité) : « L'annulation systématique des procès-verbaux d'enquête et la reprise complète de l'instruction préparatoire »
- Longueur du remplacement : 107 caractères, soit 0.79 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-103 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En cas de plainte avec constitution de partie civile, quel effet majeur sur l’action publique retient-on d’après le cours action publique et action civile ?
- Distracteur emprunté problématique : « Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements »
- Distracteur emprunté problématique : « Le ministère public (procureur de la République et hiérarchie) dans le cadre légal »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle interdit au parquet de poursuivre l'enquête sur les faits dénoncés »
- Longueur du remplacement : 71 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-104 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Un OPJ constate une infraction et rédige un procès-verbal transmis au procureur : à qui incombe-t-il en principe d’engager ou de classer les poursuites ?
- Distracteur emprunté problématique : « Constater les infractions, rassembler les preuves, rechercher les auteurs »
- Distracteur emprunté problématique : « Non, leur catalogue d’actes est limité par la loi (art. 21 C.P.P. et doctrine) »
- **Remplacement proposé** (pour le premier distracteur cité) : « À l'officier de police judiciaire qui a constaté l'infraction initiale »
- Longueur du remplacement : 70 caractères, soit 0.93 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-106 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : L’article 3 de la CEDH prohibe la torture : peut-on l’écarter au motif d’une situation de crise ?
- Distracteur emprunté problématique : « Que l’ingérence soit adaptée au but poursuivi et n’aille pas au-delà du nécessaire »
- Distracteur emprunté problématique : « De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, si la crise est déclarée par le préfet du département »
- Longueur du remplacement : 58 caractères, soit 0.91 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-q-107 (thème 9, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Comment qualifieriez-vous le commencement d’exécution d’un crime interrompu par des circonstances extérieures indépendantes de la volonté de l’auteur ?
- Distracteur emprunté problématique : « Uniquement si le texte incriminant la tentative l’exprès prévoit »
- Distracteur emprunté problématique : « Un acte matériel unique réalisant plusieurs infractions »
- **Remplacement proposé** (pour le premier distracteur cité) : « Un simple acte préparatoire, jamais punissable en matière criminelle »
- Longueur du remplacement : 68 caractères, soit 1.10 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-q-108 (thème 10, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : En matière de concours réel de plusieurs infractions, que fait le juge lorsque les peines privatives de liberté sont de même nature ?
- Distracteur emprunté problématique : « Prévenir un risque de réitération ou protéger une victime ou la société, après condamnation »
- Distracteur emprunté problématique : « Adapter la peine à l’auteur et aux circonstances des faits dans les limites légales (art. 132-24 C. pén.) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Il additionne toujours les peines, sans plafond ni maximum légal à respecter »
- Longueur du remplacement : 76 caractères, soit 0.86 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-109 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le cours instruction préparatoire et mandats rappelle que le JLD intervient aussi pendant l’enquête : pour autoriser quoi, entre autres, sur demande motivée ?
- Distracteur emprunté problématique : « Prendre connaissance des moyens et pièces essentielles selon les garanties du procès équitable »
- Distracteur emprunté problématique : « La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure »
- **Remplacement proposé** (pour le premier distracteur cité) : « Les seules amendes administratives prononcées par les autorités préfectorales »
- Longueur du remplacement : 77 caractères, soit 0.82 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-110 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que doit faire un OPJ qui constate une infraction et est tenu par la loi de la signaler au parquet sans délai (logique de l’art. 40 C.P.P.) ?
- Distracteur emprunté problématique : « La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice »
- Distracteur emprunté problématique : « Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction »
- **Remplacement proposé** (pour le premier distracteur cité) : « Classer lui-même l'affaire, sans transmission ni avis au procureur de la République »
- Longueur du remplacement : 83 caractères, soit 0.78 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-113 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : À partir de quel moment compte-t-on en général les vingt-quatre premières heures de garde à vue pour un majeur ?
- Distracteur emprunté problématique : « L’original de la commission rogatoire lors des actes concernés »
- Distracteur emprunté problématique : « De la placer en garde à vue dès qu’elle est trouvée (art. 122 al. 2 C.P.P.) »
- **Remplacement proposé** (pour le premier distracteur cité) : « À l'arrivée de la personne dans les locaux du service de police »
- Longueur du remplacement : 63 caractères, soit 1.07 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-114 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Le mandat de comparution vise à obtenir quoi de la personne concernée ?
- Distracteur emprunté problématique : « L’assentiment de la personne ou une autorisation judiciaire selon les cas »
- Distracteur emprunté problématique : « Les personnes en fuite ou résidant à l’étranger dans les hypothèses légales »
- **Remplacement proposé** (pour le premier distracteur cité) : « Sa comparution contrainte par la force dès le premier jour fixé »
- Longueur du remplacement : 63 caractères, soit 0.89 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-q-115 (thème 13, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Qui exerce en principe le ministère public devant le tribunal correctionnel ?
- Distracteur emprunté problématique : « Par défaut (prononcé en l’absence du condamné), dans le délai légal »
- Distracteur emprunté problématique : « L’appel dans le délai légal à compter du prononcé (sauf cas spéciaux) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le juge d'instruction chargé du dossier d'information »
- Longueur du remplacement : 53 caractères, soit 1.13 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-q-116 (thème 8, DPS) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Pourquoi l’État peut-il être condamné civilement après une arrestation ou une garde à vue irrégulière ?
- Distracteur emprunté problématique : « Visiter, souvent de façon inopinée, les lieux de privation de liberté et rendre compte des conditions de détention (protection contre les traitements inhumains ou dégradants) »
- Distracteur emprunté problématique : « Faire contrôler une disposition légale déjà en vigueur : le juge du fond transmet la question à la Cour de cassation ou au Conseil d’État, qui peut la renvoyer au Conseil constitutionnel »
- **Remplacement proposé** (pour le premier distracteur cité) : « Parce que toute arrestation irrégulière engage automatiquement la responsabilité personnelle du magistrat qui l'a ordonnée, sans condition de faute »
- Longueur du remplacement : 147 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-q-118 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Les agents de police judiciaire adjoints peuvent-ils accomplir tous les actes d’un officier de police judiciaire ?
- Distracteur emprunté problématique : « Au ministère public, sous le contrôle du juge pour certains cas spécifiques »
- Distracteur emprunté problématique : « Le ministère public (procureur de la République et hiérarchie) dans le cadre légal »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, sans aucune différence avec les pouvoirs d'un officier de police judiciaire »
- Longueur du remplacement : 80 caractères, soit 1.03 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-q-119 (thème 11, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Dans le thème des réquisitions bancaires simplifié pour l’oral, qui est titulaire du pouvoir de réquisition en flagrance selon le tableau général du support officiel ?
- Distracteur emprunté problématique : « Uniquement si l’infraction est un crime ou un délit puni d’au moins 5 ans d’emprisonnement et si les investigations ne peuvent être différées »
- Distracteur emprunté problématique : « Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le juge d'instruction, qui doit autoriser préalablement toute réquisition bancaire, même en flagrance »
- Longueur du remplacement : 101 caractères, soit 0.74 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-q-120 (thème 12, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Qui clôt juridiquement l’information après instruction si le juge estime la mise en cause suffisamment établie pour renvoyer ?
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, saisi sur réquisitions ou observations »
- Distracteur emprunté problématique : « De mettre face à face des personnes dont les dépositions doivent être comparées »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le procureur de la République, par réquisitoire définitif de renvoi »
- Longueur du remplacement : 67 caractères, soit 0.85 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-fascicules-theorie.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-010 (thème 1, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Les violences volontaires ayant entraîné une incapacité totale de travail (ITT) supérieure à huit jours relèvent typiquement :
- Distracteur emprunté problématique : « La qualification du meurtre aggravé par la préméditation »
- Distracteur emprunté problématique : « Une infraction autonome, distincte de l’enregistrement »
- **Remplacement proposé** (pour le premier distracteur cité) : « Des contraventions, quel que soit le nombre de jours d'ITT constatés »
- Longueur du remplacement : 68 caractères, soit 1.24 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-011 (thème 1, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : La non-assistance à personne en péril (art. 223-6 al. 2 C.P.) suppose notamment :
- Distracteur emprunté problématique : « Des propos ou comportements à connotation sexuelle répétés, ou une pression grave »
- Distracteur emprunté problématique : « L'exposition de parties sexuelles imposée à la vue d'autrui, lieu accessible au public »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une relation contractuelle préalable entre l'auteur et la victime en péril »
- Longueur du remplacement : 74 caractères, soit 0.91 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-012 (thème 6, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : L’outrage à personne dépositaire de l’autorité publique (schéma type) vise :
- Distracteur emprunté problématique : « Présumé non capable de discernement : aucune peine ne peut être prononcée contre lui »
- Distracteur emprunté problématique : « Une résistance par violence à une personne agissant pour l’exécution des lois »
- **Remplacement proposé** (pour le premier distracteur cité) : « Uniquement les magistrats de l'ordre judiciaire en exercice »
- Longueur du remplacement : 59 caractères, soit 0.73 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-013 (thème 6, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : La rébellion se caractérise par :
- Distracteur emprunté problématique : « Des propos ou écrits non publics portant atteinte à la dignité liée à la fonction »
- Distracteur emprunté problématique : « Présumé non capable de discernement : aucune peine ne peut être prononcée contre lui »
- **Remplacement proposé** (pour le premier distracteur cité) : « Un simple refus d'obtempérer, sans violence ni voie de fait »
- Longueur du remplacement : 59 caractères, soit 0.77 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-014 (thème 5, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : L’usage illicite de stupéfiants est prévu au :
- Distracteur emprunté problématique : « Un crime (222-34 C.P.) »
- Distracteur emprunté problématique : « Oui, textes spéciaux (222-40) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le code du travail »
- Longueur du remplacement : 18 caractères, soit 0.72 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-016 (thème 3, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le délit de fuite après accident peut tenir à :
- Distracteur emprunté problématique : « Par le code de la route, dès que l’usage est établi par les analyses, et plus lourdement si elle se cumule avec l’alcool »
- Distracteur emprunté problématique : « Être proportionnée au danger, documentée et conforme aux règles d’emploi — le PV doit exposer le déroulé »
- **Remplacement proposé** (pour le premier distracteur cité) : « Uniquement les accidents mortels ou corporels graves, jamais les simples dégâts matériels constatés »
- Longueur du remplacement : 99 caractères, soit 0.81 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-018 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Une perquisition en enquête préliminaire sur personne non mise en examen requiert généralement :
- Distracteur emprunté problématique : « Les personnes en fuite ou résidant à l’étranger dans les hypothèses légales »
- Distracteur emprunté problématique : « Sa comparution volontaire à une date fixée devant le juge d’instruction »
- **Remplacement proposé** (pour le premier distracteur cité) : « L'accord du maire de la commune où la perquisition doit avoir lieu »
- Longueur du remplacement : 66 caractères, soit 0.90 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-019 (thème 9, DPG) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Les nullités d’intérêt privé en instruction doivent souvent être soulevées :
- Distracteur emprunté problématique : « Une riposte nécessaire, simultanée ou immédiate, proportionnée à l’agression »
- Distracteur emprunté problématique : « La compétence d’enquête et de jugement, les délais et les modes d’instruction »
- **Remplacement proposé** (pour le premier distracteur cité) : « Jamais : les nullités ne peuvent être soulevées qu'après le jugement définitif »
- Longueur du remplacement : 78 caractères, soit 1.03 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-022 (thème 9, DPG) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le concours idéal d’infractions (schéma classique) correspond à :
- Distracteur emprunté problématique : « Une tentative punissable si les autres conditions sont réunies »
- Distracteur emprunté problématique : « Uniquement si le texte incriminant la tentative l’exprès prévoit »
- **Remplacement proposé** (pour le premier distracteur cité) : « Plusieurs faits distincts commis successivement par le même auteur »
- Longueur du remplacement : 66 caractères, soit 1.20 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-023 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : En procédure pénale, l’action publique vise principalement :
- Distracteur emprunté problématique : « La personne ne comprend pas suffisamment la langue utilisée »
- Distracteur emprunté problématique : « 12 heures renouvelable une fois (24h max) »
- **Remplacement proposé** (pour le premier distracteur cité) : « L'indemnisation de la victime par l'auteur des faits poursuivis »
- Longueur du remplacement : 63 caractères, soit 1.26 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-024 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : L’OPJ peut (cadre général) placer en garde à vue :
- Distracteur emprunté problématique : « Sa comparution volontaire à une date fixée devant le juge d’instruction »
- Distracteur emprunté problématique : « La personne ne comprend pas suffisamment la langue utilisée »
- **Remplacement proposé** (pour le premier distracteur cité) : « Tout justiciable, même sans raison plausible de soupçonner une infraction »
- Longueur du remplacement : 73 caractères, soit 1.12 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-025 (thème 6, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le faux et l’usage de faux (schéma) suppose :
- Distracteur emprunté problématique : « Présumé non capable de discernement : aucune peine ne peut être prononcée contre lui »
- Distracteur emprunté problématique : « Des propos ou écrits non publics portant atteinte à la dignité liée à la fonction »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une simple erreur matérielle commise de bonne foi dans un document »
- Longueur du remplacement : 66 caractères, soit 0.76 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-027 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le mandat de dépôt (art. 122 al. 8 C.P.P.) est décerné par :
- Distracteur emprunté problématique : « Au juge d’instruction, par réquisitoire introductif ; c’est lui qui décide ensuite d’une éventuelle mise en examen »
- Distracteur emprunté problématique : « Non, elle suppose notamment une infraction punie d’au moins deux ans d’emprisonnement (cadre légal à vérifier au moment de l’examen) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Par le procureur de la République, dès la découverte de la personne recherchée en fuite »
- Longueur du remplacement : 87 caractères, soit 0.74 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-028 (thème 9, DPG) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : La légitime défense (schéma) suppose notamment :
- Distracteur emprunté problématique : « Dans le délai fixé par le code (forclusion possible pour certaines nullités) »
- Distracteur emprunté problématique : « La compétence d’enquête et de jugement, les délais et les modes d’instruction »
- **Remplacement proposé** (pour le premier distracteur cité) : « L'absence de tout moyen de fuite offert à la personne agressée »
- Longueur du remplacement : 62 caractères, soit 0.82 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-029 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Une mesure de soins sans consentement du mineur en danger engage souvent :
- Distracteur emprunté problématique : « Non, la liste des obligations est limitative aux textes (art. 138 C.P.P. et prolongements) »
- Distracteur emprunté problématique : « La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le mineur seul, dès lors qu'il a atteint l'âge de seize ans révolus »
- Longueur du remplacement : 67 caractères, soit 0.74 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-030 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le recours à un interprète en audition doit être mentionné au procès-verbal lorsque :
- Distracteur emprunté problématique : « Lorsque les conditions légales sont réunies et qu’il est habilité »
- Distracteur emprunté problématique : « La répression de l’infraction au nom de la société »
- **Remplacement proposé** (pour le premier distracteur cité) : « Uniquement lorsque l'audition se déroule devant la cour d'assises »
- Longueur du remplacement : 65 caractères, soit 1.10 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-032 (thème 6, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Une contrainte à des éléments de preuve par menaces ou violences sur une partie peut constituer :
- Distracteur emprunté problématique : « Obligatoire : la peine maximale encourue est réduite de moitié »
- Distracteur emprunté problématique : « Une résistance par violence à une personne agissant pour l’exécution des lois »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une simple erreur de procédure sans conséquence sur les débats »
- Longueur du remplacement : 62 caractères, soit 0.98 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-033 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le principe du contradictoire en matière pénale impose que les parties puissent :
- Distracteur emprunté problématique : « Des perquisitions ou mesures coercitives lorsque la loi exige un contrôle judiciaire préalable »
- Distracteur emprunté problématique : « La placer en garde à vue, le procureur de la République étant avisé dès le début de la mesure »
- **Remplacement proposé** (pour le premier distracteur cité) : « Délibérer avec le juge et renoncer par avance à l'assistance d'un avocat »
- Longueur du remplacement : 72 caractères, soit 0.77 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### opj-s-035 (thème 12, Procédure pénale) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : La confrontation (principe) permet :
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, saisi sur réquisitions ou observations »
- Distracteur emprunté problématique : « Le juge d’instruction par ordonnance de renvoi devant la juridiction compétente »
- **Remplacement proposé** (pour le premier distracteur cité) : « Remplacer systématiquement l'expertise médicale ordonnée par le magistrat »
- Longueur du remplacement : 73 caractères, soit 0.92 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-opj-supplement.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-nullites-01 (thème 15, Procédure pénale) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Une nullité « textuelle » est une nullité…
- Distracteur emprunté problématique : « Les atteintes aux droits de la défense ou aux principes fondamentaux du procès »
- Distracteur emprunté problématique : « Un mois si la personne mise en examen est détenue, trois mois dans les autres cas »
- **Remplacement proposé** (pour le premier distracteur cité) : « Toujours relevée d'office, même sans grief pour la partie concernée »
- Longueur du remplacement : 67 caractères, soit 0.88 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-nullites-02 (thème 15, Procédure pénale) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Une nullité d’ordre public se distingue d’une nullité d’ordre privé en ce qu’elle…
- Distracteur emprunté problématique : « Retirées du dossier et classées au greffe de la cour d’appel »
- Distracteur emprunté problématique : « Prévue expressément par la loi, qui prescrit la formalité à peine de nullité »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle est purgée dès la première audience de jugement au fond »
- Longueur du remplacement : 60 caractères, soit 1.09 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-nullites-03 (thème 15, Procédure pénale) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Lorsqu’un acte est annulé, les pièces annulées sont…
- Distracteur emprunté problématique : « Peut être relevée d’office, sans démonstration de grief »
- Distracteur emprunté problématique : « Prévue expressément par la loi, qui prescrit la formalité à peine de nullité »
- **Remplacement proposé** (pour le premier distracteur cité) : « Détruites immédiatement par le greffe dès la décision d'annulation »
- Longueur du remplacement : 66 caractères, soit 1.10 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-nullites-05 (thème 15, Procédure pénale) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Depuis le 30 septembre 2025, le dernier mémoire déposé devant la chambre de l’instruction doit…
- Distracteur emprunté problématique : « Un mois si la personne mise en examen est détenue, trois mois dans les autres cas »
- Distracteur emprunté problématique : « Les atteintes aux droits de la défense ou aux principes fondamentaux du procès »
- **Remplacement proposé** (pour le premier distracteur cité) : « Être déposé uniquement par le ministère public avant l'audience »
- Longueur du remplacement : 63 caractères, soit 0.70 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-nullites-06 (thème 15, Procédure pénale) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Après l’avis de fin d’information, le délai pour soulever les nullités est de…
- Distracteur emprunté problématique : « Les atteintes aux droits de la défense ou aux principes fondamentaux du procès »
- Distracteur emprunté problématique : « Prévue expressément par la loi, qui prescrit la formalité à peine de nullité »
- **Remplacement proposé** (pour le premier distracteur cité) : « Huit jours dans tous les cas, que la personne soit détenue ou libre »
- Longueur du remplacement : 67 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-nation-03 (thème 4, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : La non-dénonciation de crime n’est pas punissable lorsque…
- Distracteur emprunté problématique : « La sollicitation ou l’agrément d’offres, promesses, dons ou avantages pour accomplir ou s’abstenir d’accomplir un acte de sa fonction »
- Distracteur emprunté problématique : « Percevoir une somme indue au titre d’impôt ou taxe, ou accorder illégalement une exonération ou franchise de droits, contributions, impôts ou taxes publics »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le crime a été commis à l'étranger par un étranger, même si ses effets peuvent encore être prévenus en France »
- Longueur du remplacement : 109 caractères, soit 0.89 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-nation-04 (thème 4, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : L’outrage à personne dépositaire de l’autorité publique se distingue de la rébellion en ce que…
- Distracteur emprunté problématique : « Percevoir une somme indue au titre d’impôt ou taxe, ou accorder illégalement une exonération ou franchise de droits, contributions, impôts ou taxes publics »
- Distracteur emprunté problématique : « Procurer ou tenter de procurer à autrui un avantage injustifié dans l’attribution d’un marché public, en méconnaissant les règles garantissant la liberté d’accès et l’égalité des candidats »
- **Remplacement proposé** (pour le premier distracteur cité) : « L'outrage exige des propos rendus publics par voie de presse, quand la rébellion se commet par des paroles non publiques adressées à l'agent »
- Longueur du remplacement : 140 caractères, soit 0.82 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-circulation-01 (thème 3, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Le refus d’obtempérer « dangereux » se distingue du refus simple notamment par…
- Distracteur emprunté problématique : « Un taux d’alcoolémie dans le sang ≥ 0,80 g/L (repère classique du code de la route) »
- Distracteur emprunté problématique : « L’appréciation par signes extérieurs, sans seuil chiffré obligatoire »
- **Remplacement proposé** (pour le premier distracteur cité) : « L'absence de permis de conduire valable au moment du contrôle routier »
- Longueur du remplacement : 69 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-circulation-02 (thème 3, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : La conduite après usage de stupéfiants est sanctionnée…
- Distracteur emprunté problématique : « Tout accident lorsque le conducteur refuse de s’immobiliser en faisant preuve d’intention d’échapper à ses responsabilités »
- Distracteur emprunté problématique : « Être proportionnée au danger, documentée et conforme aux règles d’emploi — le PV doit exposer le déroulé »
- **Remplacement proposé** (pour le premier distracteur cité) : « Par une simple contravention, uniquement en cas d'accident corporel causé aux autres usagers de la route »
- Longueur du remplacement : 104 caractères, soit 0.87 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-stupefiants-02 (thème 5, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : L’usage illicite de stupéfiants est prévu par…
- Distracteur emprunté problématique : « Les petites cessions pour conso personnelle du destinataire »
- Distracteur emprunté problématique : « L’import, l’export, le transport, la production, etc., de substances classées »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le code de la route, au même titre que la conduite alcoolique »
- Longueur du remplacement : 61 caractères, soit 0.92 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-mineurs-01 (thème 6, DPG) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Pour un mineur de 13 à 16 ans, l’atténuation de peine est…
- Distracteur emprunté problématique : « Une infraction d’atteinte à la liberté des débats selon les cas »
- Distracteur emprunté problématique : « Une résistance par violence à une personne agissant pour l’exécution des lois »
- **Remplacement proposé** (pour le premier distracteur cité) : « Facultative, et ne peut être écartée que sur motivation spéciale du juge »
- Longueur du remplacement : 72 caractères, soit 1.16 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### renfort-mineurs-02 (thème 6, DPG) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Un mineur de moins de 13 ans est…
- Distracteur emprunté problématique : « Des propos ou écrits non publics portant atteinte à la dignité liée à la fonction »
- Distracteur emprunté problématique : « Altérer frauduleusement la vérité dans un écrit ou support et éventuellement l’utiliser »
- **Remplacement proposé** (pour le premier distracteur cité) : « Présumé capable de discernement et jugé comme un majeur pour les crimes »
- Longueur du remplacement : 71 caractères, soit 0.85 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions-renfort.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f09-01 (thème 9, DPG) — `src/data/quiz-questions.ts`
- Énoncé : La classification tripartite des infractions comprend :
- Distracteur emprunté problématique : « L’article 121-7 du Code pénal »
- Distracteur emprunté problématique : « Article 122-5 du Code pénal »
- **Remplacement proposé** (pour le premier distracteur cité) : « Crimes, délits et fautes disciplinaires »
- Longueur du remplacement : 39 caractères, soit 1.30 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f12-05 (thème 12, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Les 3 caractères de l'instruction préparatoire sont :
- Distracteur emprunté problématique : « Le procureur de la République seul »
- Distracteur emprunté problématique : « Juge des libertés et de la détention »
- **Remplacement proposé** (pour le premier distracteur cité) : « Écrit, public, contradictoire »
- Longueur du remplacement : 29 caractères, soit 0.88 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-01 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La CRPC signifie :
- Distracteur emprunté problématique : « La constitution de partie civile dans les formes prévues par le C.P.P. »
- Distracteur emprunté problématique : « Constater les infractions, rassembler les preuves, rechercher les auteurs »
- **Remplacement proposé** (pour le premier distracteur cité) : « Commission de recours pénal et civil pour les condamnés »
- Longueur du remplacement : 55 caractères, soit 1.00 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-02 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Le principe de l'opportunité des poursuites appartient à :
- Distracteur emprunté problématique : « Comparution sur reconnaissance préalable de culpabilité »
- Distracteur emprunté problématique : « La constitution de partie civile dans les formes prévues par le C.P.P. »
- **Remplacement proposé** (pour le premier distracteur cité) : « Au préfet du département »
- Longueur du remplacement : 24 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f14-03 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La mission de la police judiciaire est de :
- Distracteur emprunté problématique : « Au ministère public, sous le contrôle du juge pour certains cas spécifiques »
- Distracteur emprunté problématique : « La constitution de partie civile dans les formes prévues par le C.P.P. »
- **Remplacement proposé** (pour le premier distracteur cité) : « Juger les infractions et prononcer les peines à la place du tribunal »
- Longueur du remplacement : 68 caractères, soit 0.93 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f11-01 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : En enquête de flagrance, une prolongation de huit jours supplémentaires (après les huit premiers jours sans discontinuité) est possible lorsque :
- Distracteur emprunté problématique : « L’OPJ, par réquisition de l’article 60-1 C.P.P. adressée notamment aux établissements bancaires, sans autorisation préalable du procureur »
- Distracteur emprunté problématique : « Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis »
- **Remplacement proposé** (pour le premier distracteur cité) : « Pour tout délit puni d'emprisonnement, dès lors que le procureur de la République l'autorise par écrit »
- Longueur du remplacement : 102 caractères, soit 0.72 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-03 (thème 13, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La cour criminelle départementale (CCD) juge notamment certains crimes punis :
- Distracteur emprunté problématique : « Le juge de l’application des peines (J.A.P.) et les services pénitentiaires »
- Distracteur emprunté problématique : « L’appel dans le délai légal à compter du prononcé (sauf cas spéciaux) »
- **Remplacement proposé** (pour le premier distracteur cité) : « De contraventions de 5ᵉ classe uniquement, jugées sans magistrat professionnel »
- Longueur du remplacement : 78 caractères, soit 1.00 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-05 (thème 13, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Le pourvoi en cassation en matière répressive contrôle :
- Distracteur emprunté problématique : « De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés »
- Distracteur emprunté problématique : « Rendre compte clairement au parquet / au magistrat instructeur avec les éléments factuels décisifs »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le fond des faits, comme un second procès complet devant la Cour »
- Longueur du remplacement : 64 caractères, soit 0.73 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f13-06 (thème 13, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : L'opposition s'adresse en principe à un jugement :
- Distracteur emprunté problématique : « Le juge de l’application des peines (J.A.P.) et les services pénitentiaires »
- Distracteur emprunté problématique : « De 15 à 20 ans d’emprisonnement, par cinq magistrats professionnels sans jurés »
- **Remplacement proposé** (pour le premier distracteur cité) : « À un jugement contradictoire, même rendu en présence du condamné »
- Longueur du remplacement : 64 caractères, soit 0.96 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f02-05 (thème 2, DPS) — `src/data/quiz-questions.ts`
- Énoncé : Le vol peut notamment être aggravé lorsque :
- Distracteur emprunté problématique : « La conscience de l’origine criminelle du bien (crime ou délit) et un comportement de recel (détention, transport…) »
- Distracteur emprunté problématique : « Une manoeuvre frauduleuse ou une tromperie ayant amené autrui à une remise ou à un acte portant préjudice »
- **Remplacement proposé** (pour le premier distracteur cité) : « Le préjudice subi par la victime est faible et le gain retiré par l'auteur des faits minime »
- Longueur du remplacement : 91 caractères, soit 0.81 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-01 (thème 8, DPS) — `src/data/quiz-questions.ts`
- Énoncé : La Convention européenne des droits de l’homme (CEDH) :
- Distracteur emprunté problématique : « Lorsqu’il existe des raisons plausibles de soupçonner que la personne a commis ou tenté une infraction, ou peut fournir des renseignements utiles »
- Distracteur emprunté problématique : « Le contrôle d’identité ne suppose pas la rétention de la personne ; la vérification peut conduire à une rétention encadrée (quatre heures max) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle ne s'applique qu'aux relations contractuelles de droit privé et reste étrangère à la matière répressive et aux mesures de police »
- Longueur du remplacement : 133 caractères, soit 0.85 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f08-03 (thème 8, DPS) — `src/data/quiz-questions.ts`
- Énoncé : Le contrôle d’identité à l’initiative des policiers (art. 78-2 al. 2 à 6 C.P.P.) peut notamment intervenir :
- Distracteur emprunté problématique : « Le contrôle d’identité ne suppose pas la rétention de la personne ; la vérification peut conduire à une rétention encadrée (quatre heures max) »
- Distracteur emprunté problématique : « Protège notamment le droit à la vie, à la liberté et à la sécurité, le respect de la vie privée et familiale ; les juridictions françaises en tiennent compte »
- **Remplacement proposé** (pour le premier distracteur cité) : « À tout moment et sans motif, dès lors que le policier agit dans une zone de sécurité prioritaire délimitée par le préfet »
- Longueur du remplacement : 120 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-06 (thème 10, DPG) — `src/data/quiz-questions.ts`
- Énoncé : La récidive légale (au sens du code pénal) :
- Distracteur emprunté problématique : « Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité »
- Distracteur emprunté problématique : « Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Ne suppose jamais de condamnation antérieure : la seule répétition des faits suffit à la caractériser »
- Longueur du remplacement : 101 caractères, soit 0.78 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-07 (thème 10, DPG) — `src/data/quiz-questions.ts`
- Énoncé : Une peine complémentaire peut notamment consister à :
- Distracteur emprunté problématique : « Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé) »
- Distracteur emprunté problématique : « Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Se substituer dans tous les cas à la peine principale, qui ne peut alors plus être prononcée par la juridiction de jugement »
- Longueur du remplacement : 123 caractères, soit 0.73 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-08 (thème 10, DPG) — `src/data/quiz-questions.ts`
- Énoncé : Dans un concours idéal d’infractions, une même action :
- Distracteur emprunté problématique : « Une mesure visant la dangerosité ou la réinsertion sans être une peine au sens strict (ex. suivi socio-judiciaire, rétention de sûreté selon textes) »
- Distracteur emprunté problématique : « Interdiction d’exercer une activité professionnelle ou sociale, fermeture d’établissement, confiscation, obligation d’accomplir un stage… selon les cas prévus par la loi »
- **Remplacement proposé** (pour le premier distracteur cité) : « Donne toujours lieu à autant de peines distinctes que de qualifications retenues, cumulables sans limite légale »
- Longueur du remplacement : 111 caractères, soit 0.71 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### f10-09 (thème 10, DPG) — `src/data/quiz-questions.ts`
- Énoncé : La personnalisation de la peine permet au juge notamment de :
- Distracteur emprunté problématique : « Absorption au profit de l’infraction la plus sévère (concours idéal), sous contrôle de la légalité des peines »
- Distracteur emprunté problématique : « Une confusion méthodologique lourde : l’une atténue la peine si elle est retenue, l’autre peut exclure l’imputabilité »
- **Remplacement proposé** (pour le premier distracteur cité) : « Dépasser les maximums légaux lorsque la personnalité de l'auteur le justifie pleinement »
- Longueur du remplacement : 87 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-01 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : L’officier de police judiciaire peut-il, en toute hypothèse, procéder seul à tous les actes de son ressort ?
- Distracteur emprunté problématique : « Reconstituer les faits constatés, les personnes, les lieux, les heures et les suites données, de manière fidèle et vérifiable »
- Distracteur emprunté problématique : « Un cadrage précis (périmètre, moyens, traçabilité) et une exploitation compatible avec les droits et la finalité de l’enquête »
- **Remplacement proposé** (pour le premier distracteur cité) : « Oui, sans limite : son habilitation couvre tous les actes, même sans formalité particulière »
- Longueur du remplacement : 91 caractères, soit 0.73 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-02 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La garde à vue vise principalement à :
- Distracteur emprunté problématique : « Lorsque l’acte dépasse ses pouvoirs propres et que le texte exige l’accord préalable du parquet »
- Distracteur emprunté problématique : « Présence du bâtonnier ou de son délégué et respect du secret professionnel (art. 56-1 C.P.P.) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Sanctionner la personne soupçonnée et lui faire exécuter par avance une partie de sa peine »
- Longueur du remplacement : 90 caractères, soit 0.95 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-03 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Une perquisition au domicile hors consentement nécessite en principe :
- Distracteur emprunté problématique : « Traçabilité et loyauté des opérations, avec respect du cadre procédural et des droits »
- Distracteur emprunté problématique : « Respecter les règles spécifiques du CJPM (représentants légaux, avocat, magistrat, durées…) »
- **Remplacement proposé** (pour le premier distracteur cité) : « La seule présence de deux témoins majeurs choisis par les enquêteurs »
- Longueur du remplacement : 68 caractères, soit 0.78 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-04 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : L’action civile peut être exercée :
- Distracteur emprunté problématique : « De mise en mouvement / poursuite : informer et contraindre la personne à se présenter devant la juridiction compétente »
- Distracteur emprunté problématique : « Dès la mise en mouvement ou le refus de poursuite : le ministère public orchestre l’action publique au nom de la société »
- **Remplacement proposé** (pour le premier distracteur cité) : « Uniquement après une condamnation définitive, devant le tribunal administratif du lieu des faits »
- Longueur du remplacement : 96 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-05 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Le parquet exerce :
- Distracteur emprunté problématique : « Le ministère public (procureur de la République et hiérarchie) dans le cadre légal »
- Distracteur emprunté problématique : « Reposer sur les faits constatés et laisser place à la saisine du parquet pour affinements »
- **Remplacement proposé** (pour le premier distracteur cité) : « Un pouvoir de jugement dans tous les dossiers transmis par les services »
- Longueur du remplacement : 71 caractères, soit 0.84 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-06 (thème 9, DPG) — `src/data/quiz-questions.ts`
- Énoncé : Un élément constitutif « matériel » correspond à :
- Distracteur emprunté problématique : « Les actes d’incitation à commettre une infraction (selon les conditions de la loi) »
- Distracteur emprunté problématique : « La compétence d’enquête et de jugement, les délais et les modes d’instruction »
- **Remplacement proposé** (pour le premier distracteur cité) : « La seule motivation psychologique de l'auteur au moment des faits »
- Longueur du remplacement : 65 caractères, soit 0.76 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-07 (thème 9, DPG) — `src/data/quiz-questions.ts`
- Énoncé : La tentative punissable suppose notamment :
- Distracteur emprunté problématique : « Non, la circulaire n’a pas valeur normative pénale ; l’incrimination vient de la loi (ou texte assimilé habilité) »
- Distracteur emprunté problématique : « L’irresponsabilité pénale peut être retenue et conduire à une mesure de sûreté ou un suivi adapté selon les cas »
- **Remplacement proposé** (pour le premier distracteur cité) : « La seule intention de commettre l'infraction, manifestée par des propos mais sans début d'exécution »
- Longueur du remplacement : 99 caractères, soit 0.87 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-08 (thème 15, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : En procédure, une nullité « substantielle » vise surtout :
- Distracteur emprunté problématique : « Prévue expressément par la loi, qui prescrit la formalité à peine de nullité »
- Distracteur emprunté problématique : « Un mois si la personne mise en examen est détenue, trois mois dans les autres cas »
- **Remplacement proposé** (pour le premier distracteur cité) : « Les simples erreurs matérielles de date relevées dans un procès-verbal »
- Longueur du remplacement : 70 caractères, soit 0.90 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-09 (thème 9, DPG) — `src/data/quiz-questions.ts`
- Énoncé : La distinction crime / délit est déterminante notamment pour :
- Distracteur emprunté problématique : « Dans le délai fixé par le code (forclusion possible pour certaines nullités) »
- Distracteur emprunté problématique : « Une riposte nécessaire, simultanée ou immédiate, proportionnée à l’agression »
- **Remplacement proposé** (pour le premier distracteur cité) : « La seule durée de la garde à vue applicable aux personnes mises en cause »
- Longueur du remplacement : 72 caractères, soit 0.94 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-10 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Une victime qui se constitue partie civile :
- Distracteur emprunté problématique : « Le procureur général, sans exclure les contrôles disciplinaires (chambre de l’instruction, etc.) »
- Distracteur emprunté problématique : « L’action publique (répression) poussée par le parquet et éventuellement l’action civile (indemnisation) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Elle perd tout recours civil et ne peut plus demander aucune réparation »
- Longueur du remplacement : 71 caractères, soit 0.73 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-11 (thème 9, DPG) — `src/data/quiz-questions.ts`
- Énoncé : La provocation d’une infraction, lorsqu’elle est punissable, sanctionne plutôt :
- Distracteur emprunté problématique : « Le comportement (acte ou omission) et ses circonstances factuelles décrites par la loi »
- Distracteur emprunté problématique : « La compétence d’enquête et de jugement, les délais et les modes d’instruction »
- **Remplacement proposé** (pour le premier distracteur cité) : « La seule pensée criminelle, même restée sans aucun acte extérieur »
- Longueur du remplacement : 65 caractères, soit 0.79 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-12 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : L’audition de la personne gardée à vue permet notamment de :
- Distracteur emprunté problématique : « Parce que le cadre juridique, les autorités compétentes et les garanties diffèrent selon l’infraction invoquée »
- Distracteur emprunté problématique : « Doit décliner son identité et dire la vérité, sans avocat systématique ; ses droits diffèrent de ceux du gardé à vue »
- **Remplacement proposé** (pour le premier distracteur cité) : « Remplacer intégralement l'information des droits par la seule lecture du procès-verbal »
- Longueur du remplacement : 86 caractères, soit 0.76 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-13 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : En garde à vue, l’information des droits fondamentaux doit en principe intervenir :
- Distracteur emprunté problématique : « Respecter la spécialité de la mesure et documenter le lien avec les faits visés »
- Distracteur emprunté problématique : « Elle peut quitter les lieux à tout moment puisqu’elle n’est pas privée de liberté »
- **Remplacement proposé** (pour le premier distracteur cité) : « À la fin de la mesure, une fois la première audition entièrement terminée »
- Longueur du remplacement : 73 caractères, soit 0.94 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-14 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Le procès-verbal doit permettre en priorité de :
- Distracteur emprunté problématique : « Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis »
- Distracteur emprunté problématique : « Un cadrage précis (périmètre, moyens, traçabilité) et une exploitation compatible avec les droits et la finalité de l’enquête »
- **Remplacement proposé** (pour le premier distracteur cité) : « Se substituer à la décision du magistrat en tranchant par avance la qualification définitive des faits reprochés »
- Longueur du remplacement : 112 caractères, soit 0.90 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-15 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La notification d’une convocation ou d’une mesure (GAV, perquisition…) doit viser surtout à :
- Distracteur emprunté problématique : « Être écrite, motivée et circonscrite aux nécessités de l’enquête, avec mention de l’autorité de saisine »
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, par décision écrite et motivée dans les cas prévus par la loi »
- **Remplacement proposé** (pour le premier distracteur cité) : « Hâter la clôture du dossier en évitant toute explication donnée à la personne concernée »
- Longueur du remplacement : 87 caractères, soit 0.83 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-16 (thème 3, DPS) — `src/data/quiz-questions.ts`
- Énoncé : Face à un refus de obtempérer en course-poursuite, la réponse opérationnelle doit :
- Distracteur emprunté problématique : « Par le code de la route, dès que l’usage est établi par les analyses, et plus lourdement si elle se cumule avec l’alcool »
- Distracteur emprunté problématique : « Tout accident lorsque le conducteur refuse de s’immobiliser en faisant preuve d’intention d’échapper à ses responsabilités »
- **Remplacement proposé** (pour le premier distracteur cité) : « Systématiquement l'usage maximal de la force pour interrompre la fuite du conducteur »
- Longueur du remplacement : 84 caractères, soit 0.81 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-17 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Un enregistrement audiovisuel d’audition ou d’interpellation s’inscrit surtout dans une logique de :
- Distracteur emprunté problématique : « Une décision judiciaire (sauf cas légaux particuliers prévus par le CPP, ex. flagrance) »
- Distracteur emprunté problématique : « Vers l’enquête préliminaire ou une autre forme prévue par le dossier et le parquet »
- **Remplacement proposé** (pour le premier distracteur cité) : « La diffusion publique des images pour informer la population de l'avancement de l'enquête »
- Longueur du remplacement : 89 caractères, soit 1.05 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-18 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La réquisition adressée à un tiers (opérateur, hébergeur, banque…) doit en principe :
- Distracteur emprunté problématique : « Le juge des libertés et de la détention, par décision écrite et motivée dans les cas prévus par la loi »
- Distracteur emprunté problématique : « Assurer que la personne comprend la nature de la mesure et les droits applicables (loyauté et lisibilité) »
- **Remplacement proposé** (pour le premier distracteur cité) : « Être orale, pour gagner du temps, dès lors que le tiers est un professionnel habitué »
- Longueur du remplacement : 84 caractères, soit 0.82 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-20 (thème 13, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : En cas de doute sur la compétence (crime / délit / juridiction), la bonne pratique est de :
- Distracteur emprunté problématique : « Oui, en principe la cour d’assises est compétente pour les crimes devant un jury (sauf dévolution légale) »
- Distracteur emprunté problématique : « La légalité des décisions, pas l’appréciation souveraine des juges du fond sur les faits »
- **Remplacement proposé** (pour le premier distracteur cité) : « Classer sans suite immédiatement, sans en informer le magistrat compétent »
- Longueur du remplacement : 73 caractères, soit 0.74 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-21 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La saisie de données « en volumétrie » impose notamment :
- Distracteur emprunté problématique : « Non : certaines formalités (garde à vue, perquisitions au domicile, etc.) relèvent de cadres et niveaux d’habilitation précis »
- Distracteur emprunté problématique : « Reconstituer les faits constatés, les personnes, les lieux, les heures et les suites données, de manière fidèle et vérifiable »
- **Remplacement proposé** (pour le premier distracteur cité) : « Saisir l'intégralité des données sans décrire les fichiers visés ni limiter le périmètre de l'exploitation »
- Longueur du remplacement : 106 caractères, soit 0.85 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-22 (thème 11, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Un témoin entendu librement (hors statut de gardé à vue) :
- Distracteur emprunté problématique : « Elle est illicite : le contrôle sur la « seule apparence » ou le profilage ethnique viole les garanties fondamentales »
- Distracteur emprunté problématique : « Recueillir sa déclaration dans le respect du droit au silence et de l’assistance d’un avocat selon le cadre légal »
- **Remplacement proposé** (pour le premier distracteur cité) : « Ne peut jamais être confrontée aux autres personnes entendues ni aux victimes des faits »
- Longueur du remplacement : 87 caractères, soit 0.75 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-23 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La « COPJ » (comparution / convocation) s’inscrit dans la chaîne :
- Distracteur emprunté problématique : « Devant la juridiction répressive saisie, avec le ministère public ou devant le juge civil si fixation des indemnités »
- Distracteur emprunté problématique : « Faits → qualification(s) → cadre procédural → actes réalisés ou à réaliser → suites judiciaires pertinentes »
- **Remplacement proposé** (pour le premier distracteur cité) : « La clôture définitive du dossier d'enquête, sans juge, dès la notification à la personne »
- Longueur du remplacement : 88 caractères, soit 0.75 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-25 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : La qualification provisoire dans un PV d’enquête doit :
- Distracteur emprunté problématique : « Non, ces voies sont régies par des articles précis du C.P.P. (alternatives aux poursuites) »
- Distracteur emprunté problématique : « Elle met en mouvement l’action publique dans les cas où la loi l’exige pour poursuivre »
- **Remplacement proposé** (pour le premier distracteur cité) : « Être définitive et figée dès la rédaction du premier procès-verbal d'enquête »
- Longueur du remplacement : 76 caractères, soit 0.85 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

### cours-28 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Pour l’épreuve d’articulation, le fil conducteur attendu est en général :
- Distracteur emprunté problématique : « Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner »
- Distracteur emprunté problématique : « La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice »
- **Remplacement proposé** (pour le premier distracteur cité) : « Une liste d'articles du code, sans lien avec les faits ni avec les actes d'enquête réalisés »
- Longueur du remplacement : 91 caractères, soit 0.85 × la longueur de la réponse attendue (cible ±30 %).
- Source : explication de la question et définitions voisines du même thème dans `src/data/quiz-questions.ts` (contenu du cours présent dans le dépôt) ; formulation fausse construite par inversion, extension ou déplacement du critère exact rappelé dans l'explication, sans toucher à l'énoncé ni à la bonne réponse.

## 2. Limite — pas de remplacement proposé (à surveiller)

### f01p1-04 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : L'empoisonnement (art. 221-5 C.P.) est une infraction :
- Distracteur emprunté : « Une contravention de 5ᵉ classe (R.625-1) ou un délit (222-13 avec CA) »
- Distracteur emprunté : « La nature de la substance (nuisible vs de nature à entraîner la mort) »
- Appréciation : Un emprunt relève du champ des violences (classification) et l'autre du critère même de la substance : rapport direct avec l'énoncé, mais forme qui ne répond qu'imparfaitement à « est une infraction : ».

### f05-q13 (thème 5, DPS) — `src/data/quiz-questions-f05.ts`
- Énoncé : 222-39 vise plutôt :
- Distracteur emprunté : « 222-34 suppose le trafic déjà commis par le groupement »
- Distracteur emprunté : « Le code de la santé publique, avec une amende forfaitaire possible »
- Appréciation : Les deux emprunts appartiennent au champ des stupéfiants (usage / trafic) et restent discriminables par rapport à l'énoncé, sans y répondre directement.

### f07-q08 (thème 7, DPS) — `src/data/quiz-questions-f07.ts`
- Énoncé : 222-54 distingue notamment :
- Distracteur emprunté : « Matériels de guerre et armes interdites à l’acquisition ou la détention »
- Distracteur emprunté : « Peut constituer un transport illicite si hors domicile sans autorisation / motif »
- Appréciation : Emprunts du même champ des armes ; l'un (transport illicite) prolonge l'énoncé, l'autre (catégorie A) ne répond pas à « distingue notamment » mais reste dans la notion voisine directe.

### f14-q-082 (thème 14, Procédure pénale) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Que recouvre l’article 14 C.P.P. lorsqu’on décrit la mission de la police judiciaire à un jury d’examens ?
- Distracteur emprunté : « Offrir une vision structurée des faits, des investigations et des pièces pour le parquet / la juridiction »
- Distracteur emprunté : « Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner »
- Appréciation : Emprunts voisins directs de la mission de police judiciaire (rapport de synthèse, transmission au parquet) : ils décrivent des actes réels de l'OPJ, sans être la mission définie par le texte visé.

### f10-q-117 (thème 10, DPG) — `src/data/quiz-questions-fascicules-theorie.ts`
- Énoncé : Qu’appelle-t-on « mesure de sûreté » par opposition à une peine classique ?
- Distracteur emprunté : « La réitération suppose une condamnation définitive antérieure, mais hors des conditions de délai et de nature exigées pour la récidive légale »
- Distracteur emprunté : « Réalise plusieurs infractions mais n’en constitue juridiquement qu’une seule pour l’application des peines (cumul juridique avec maximum légal le plus élevé) »
- Appréciation : Définitions voisines du même chapitre des sanctions (réitération, concours) présentées sous la même forme définitionnelle que l'énoncé : discrimination possible, quoique les notions soient peu confondues en pratique.

### opj-s-009 (thème 2, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le recel est le fait de :
- Distracteur emprunté : « Un détournement de biens ou fonds remis à titre de confiance »
- Distracteur emprunté : « Des infractions contre les biens du code pénal (selon les circonstances) »
- Appréciation : Un emprunt est la définition d'une infraction contre les biens voisine (abus de confiance) ; l'autre est une formule de classification vague mais du même champ des biens.

### opj-s-015 (thème 5, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le trafic de stupéfiants sanctionne en général :
- Distracteur emprunté : « Le code de la santé publique, avec une amende forfaitaire possible »
- Distracteur emprunté : « L’existence d’un comportement de cession, de transport ou de détention manifestement autre qu’exclusivement personnel »
- Appréciation : Emprunts du champ des stupéfiants (usage, indices de trafic) : rapport direct avec le trafic visé, sans en donner la définition demandée.

### opj-s-017 (thème 3, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : La conduite sous l’empire d’un état alcoolique (seuil délictuel courant) repose sur :
- Distracteur emprunté : « L’exposition d’autrui à un risque de mort ou de blessures, avec une peine aggravée »
- Distracteur emprunté : « L’appréciation par signes extérieurs, sans seuil chiffré obligatoire »
- Appréciation : Un emprunt est le critère voisin direct (ivresse manifeste, distinction classique avec la CEA) ; l'autre relève du refus d'obtempérer dangereux, même thème circulation mais notion distincte.

### opj-s-031 (thème 2, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : La destruction, dégradation ou détérioration volontaire d’un bien d’autrui relève typiquement :
- Distracteur emprunté : « Recevoir ou donner tout ou partie du prix d’un crime ou d’un délit »
- Distracteur emprunté : « Un détournement de biens ou fonds remis à titre de confiance »
- Appréciation : Définitions d'infractions contre les biens voisines (recel, abus de confiance) : même champ, mais l'énoncé demande une classification, pas une définition d'infraction.

### renfort-nation-01 (thème 4, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : La corruption passive d’un agent public suppose notamment…
- Distracteur emprunté : « La personne est l’ascendant, le descendant, le frère, la sœur ou le conjoint de l’auteur, ou tenue au secret professionnel »
- Distracteur emprunté : « Percevoir une somme indue au titre d’impôt ou taxe, ou accorder illégalement une exonération ou franchise de droits, contributions, impôts ou taxes publics »
- Appréciation : Un emprunt est la définition voisine directe (concussion, même famille des atteintes à la probité) ; l'autre (exception de non-dénonciation) ne répond pas à « suppose notamment ».

### renfort-nation-02 (thème 4, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : Le favoritisme sanctionne le fait, pour un agent public, de…
- Distracteur emprunté : « L’outrage est constitué par des paroles, gestes, menaces, écrits ou envois non publics portant atteinte à la dignité ou au respect dû à la fonction, sans violence physique »
- Distracteur emprunté : « Percevoir une somme indue au titre d’impôt ou taxe, ou accorder illégalement une exonération ou franchise de droits, contributions, impôts ou taxes publics »
- Appréciation : Définitions d'infractions voisines de la même famille (outrage, concussion) sous une forme proche de l'énoncé : discrimination possible entre atteintes des agents publics.

### f15-02 (thème 15, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : L'article 802 du CPP concerne :
- Distracteur emprunté : « Peut être relevée d’office, sans démonstration de grief »
- Distracteur emprunté : « Retirées du dossier et classées au greffe de la cour d’appel »
- Appréciation : Emprunts du même thème des nullités (nullité d'ordre public, sort des pièces annulées) : notions voisines directes de l'article visé, sans en donner l'objet.

### f02-02 (thème 2, DPS) — `src/data/quiz-questions.ts`
- Énoncé : L'escroquerie suppose notamment :
- Distracteur emprunté : « Le détournement, au préjudice d’autrui, de fonds, valeurs ou biens remis à titre de dépôt ou de location »
- Distracteur emprunté : « Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables) »
- Appréciation : Un emprunt est la définition voisine directe (abus de confiance) ; l'autre (circonstance du vol aggravé) appartient au même champ des biens mais ne répond pas à « suppose notamment ».

### f02-03 (thème 2, DPS) — `src/data/quiz-questions.ts`
- Énoncé : L'abus de confiance pénal vise surtout :
- Distracteur emprunté : « Une manoeuvre frauduleuse ou une tromperie ayant amené autrui à une remise ou à un acte portant préjudice »
- Distracteur emprunté : « Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables) »
- Appréciation : Même configuration : définition voisine directe (escroquerie) et circonstance du vol aggravé, même champ des biens.

### f02-04 (thème 2, DPS) — `src/data/quiz-questions.ts`
- Énoncé : Le recel pénal suppose notamment :
- Distracteur emprunté : « Il est commis avec violence, contrainte, menace, effraction ou en état de réunion (selon les textes applicables) »
- Distracteur emprunté : « Une manoeuvre frauduleuse ou une tromperie ayant amené autrui à une remise ou à un acte portant préjudice »
- Appréciation : Définition voisine (escroquerie) répondant partiellement à « suppose notamment » ; circonstance du vol aggravé du même champ des biens.

### f08-02 (thème 8, DPS) — `src/data/quiz-questions.ts`
- Énoncé : En matière d’atteinte aux libertés par l’autorité publique, le principe de proportionnalité impose notamment :
- Distracteur emprunté : « De la légalité des délits et des peines (DDHC et jurisprudence CEDH / Conseil constitutionnel) »
- Distracteur emprunté : « Elle doit être prévue par la loi, poursuivre un but légitime et être nécessaire et proportionnée »
- Appréciation : Un emprunt est le test complet de l'ingérence (dont la proportionnalité est une composante) : rapport direct ; l'autre (légalité des peines) est un principe voisin du même thème des libertés.

### f08-05 (thème 8, DPS) — `src/data/quiz-questions.ts`
- Énoncé : La Déclaration des droits de l’homme et du citoyen de 1789 et la Constitution :
- Distracteur emprunté : « Parce que la police du maire vise surtout l’ordre public local, distincte du procès pénal devant les juridictions répressives »
- Distracteur emprunté : « Le respect du droit au respect de la vie privée ; les ingérences doivent être prévues par la loi et proportionnées »
- Appréciation : Un emprunt (article 8 CEDH) est un principe effectivement consacré et voisin ; l'autre (police du maire) ne répond pas à l'énoncé mais reste dans le thème des libertés.

### cours-19 (thème 14, Procédure pénale) — `src/data/quiz-questions.ts`
- Énoncé : Le rapport de synthèse d’enquête sert principalement à :
- Distracteur emprunté : « La constatation des infractions, la recherche des preuves et des auteurs, et la transmission à la justice »
- Distracteur emprunté : « Transmettre sans retard les éléments utiles au procureur de la République pour apprécier la suite à donner »
- Appréciation : Emprunts voisins directs du travail de l'OPJ (mission de police judiciaire, transmission au parquet) : ils décrivent la finalité générale de l'enquête, pas spécifiquement le rapport de synthèse.

## 3. Acceptable — emprunts validés

### f01p1-09 (thème 1, DPS) — `src/data/quiz-questions-f01-p1.ts`
- Énoncé : Le viol suppose notamment :
- Distracteur emprunté : « L'exposition de parties sexuelles imposée à la vue d'autrui, lieu accessible au public »
- Distracteur emprunté : « Des propos ou comportements à connotation sexuelle répétés, ou une pression grave »
- Appréciation : Définitions des infractions sexuelles voisines (exhibition, harcèlement) présentées comme éléments possibles : discrimination directe entre infractions du même champ, forme compatible avec « suppose notamment ».

### f04-q04 (thème 4, DPS) — `src/data/quiz-questions-f04.ts`
- Énoncé : La concussion sanctionne :
- Distracteur emprunté : « L’outrage est constitué par des paroles, gestes, menaces, écrits ou envois non publics portant atteinte à la dignité ou au respect dû à la fonction, sans violence physique »
- Distracteur emprunté : « La sollicitation ou l’agrément d’offres, promesses, dons ou avantages pour accomplir ou s’abstenir d’accomplir un acte de sa fonction »
- Appréciation : Définitions des infractions voisines de la même famille (outrage, corruption passive) sous la forme « sanctionne : » : le candidat doit distinguer les atteintes commises par/dans la fonction.

### opj-s-006 (thème 2, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : Le vol (élément matériel principal) exige notamment :
- Distracteur emprunté : « Un détournement de biens ou fonds remis à titre de confiance »
- Distracteur emprunté : « La tromperie suivie de remise d’un bien ou d’un avantage »
- Appréciation : Définitions des infractions contre les biens voisines (abus de confiance, escroquerie) : discrimination classique vol / escroquerie / abus de confiance, forme compatible.

### opj-s-007 (thème 2, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : L’escroquerie sanctionne :
- Distracteur emprunté : « Une soustraction frauduleuse d’un bien appartenant à autrui »
- Distracteur emprunté : « Un détournement de biens ou fonds remis à titre de confiance »
- Appréciation : Définitions voisines (vol, abus de confiance) : même discrimination classique entre infractions contre les biens.

### opj-s-008 (thème 2, DPS) — `src/data/quiz-questions-opj-supplement.ts`
- Énoncé : L’abus de confiance suppose notamment :
- Distracteur emprunté : « Une soustraction frauduleuse d’un bien appartenant à autrui »
- Distracteur emprunté : « La tromperie suivie de remise d’un bien ou d’un avantage »
- Appréciation : Définitions voisines (vol, escroquerie) : même discrimination classique entre infractions contre les biens.

### renfort-biens-01 (thème 2, DPS) — `src/data/quiz-questions-renfort.ts`
- Énoncé : L’extorsion se distingue du vol en ce qu’elle suppose…
- Distracteur emprunté : « L’usage d’un faux nom ou d’une fausse qualité, l’abus d’une qualité vraie ou des manœuvres frauduleuses, déterminant une remise au préjudice d’autrui »
- Distracteur emprunté : « La conscience de l’origine criminelle du bien (crime ou délit) et un comportement de recel (détention, transport…) »
- Appréciation : Définitions voisines (escroquerie, recel) compatibles avec « suppose… » : discrimination directe entre infractions contre les biens.

## Limites de cette relecture

- Relecture effectuée sur la banque distribuée (253 questions) ; les 4 questions retouchées par `ad3154b` mais exclues de la distribution par le filtre « cadre légal » (189 retouchées au total dans les fichiers sources) n'ont pas été classées.
- Pour les questions « clairement hors-sujet » dont les deux distracteurs empruntés sont hors-sujet, le remplacement proposé couvre le plus problématique ; le second est cité dans la même entrée et reste à remplacer selon la même méthode avant republication.
- Les remplacements sont des propositions de relecture : ils n'ont été appliqués à aucun fichier et devront être relus juridiquement avant intégration, comme tout contenu de la banque.