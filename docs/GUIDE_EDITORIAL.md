# Charte Éditoriale et Méthodologique de l'Histoire du Costume Français

## 1. Vocation Scientifique et Pédagogique

**Modor — Mode & Mémoire** documente l'évolution du vêtement en France (féminin, masculin et enfantin, accessoires et tenues de métier) du XVIe au XXIe siècle sous un double prisme :
- **L'histoire matérielle et technique** : La construction physique du vêtement, les matières premières, les armatures internes (fanons de baleine, joncs, fils d'acier, toiles gommées, coutils) et les métiers d'art (tailleurs de corps, marchandes de modes, couturières, plumassiers, brodeurs) ;
- **L'histoire sociale et culturelle** : Les lois somptuaires, la mise en scène du pouvoir politique et aristocratique, la morale des époques, le rôle de la femme dans l'espace public et les grandes étapes de l'émancipation corporelle.

---

## 2. Structure Canonique des Périodes Historiques (19 Rubriques Obligatoires)

Toute période intégrée dans `HISTORICAL_PERIODS` doit obligatoirement renseigner les 19 sections d'analyse pour garantir une rigueur encyclopédique homogène :

1. **Identifiant (`id`)** : Préfixé par `PER_` (ex: `PER_XIX_CRINOLINE`).
2. **Titre (`title`)** : Désignation historique reconnue de l'époque.
3. **Sous-titre (`subtitle`)** : Énoncé du paradigme esthétique.
4. **Siècle (`century`)** : Entier numérique (16, 17, 18, 19, 20, 21).
5. **Dates extrêmes (`startYear`, `endYear`)** : Bornes chronologiques justifiées.
6. **Description synthétique (`shortDescription`)** : Résumé de l'époque en 2 à 3 phrases.
7. **Contexte historique (`historicalContext`)** : Régime politique, guerres, traités ou mutations majeures influençant la société.
8. **Contexte social (`socialContext`)** : Organisation des classes, rôles féminins, salons, vie de cour ou de rue.
9. **Description de la silhouette (`silhouetteDescription`)** : Géométrie corporelle imposée (forme en cône, sablier, colonne, trapèze, droite).
10. **Typologie des robes (`dressesDescription`)** : Coupes principales (robe à la française, robe à l'anglaise, robe chemise, robe princesse).
11. **Matières et techniques (`materialsAndTechniques`)** : Textiles, soieries lyonnaises, toiles peintes, velours, teintures, découpes.
12. **Gamme de couleurs et motifs (`colorsAndPatterns`)** : Nuances dominantes (bleu pastel, rose Pompadour, noir de suie, blanc immaculé).
13. **Dessous & sous-structures (`undergarmentsDescription`)** : Corps à baleines, vertugadins, paniers, crinolines, tournures, corsets et gaines.
14. **Accessoires (`accessoriesDescription`)** : Éventails, manchons, réticules, ombrelles, gants longs et sacs.
15. **Coiffures et parures de tête (`hairstylesDescription`)** : Coiffes en cœur, fontanges, poufs, bandeaux, coupes à la garçonne.
16. **Souliers (`shoesDescription`)** : Chopines, mules à talon, escarpins plats, bottines à boutons, stilettos.
17. **Usages vestimentaires & hiérarchies sociales (`clothingUses`, `socialDifferences`, `notableFigures`, `evolutionToNext`)** : Tenues de cour, ville, bal ou sport ; clivages sociaux ; figures de référence et transition vers l'époque suivante.
18. **Typologie générale du vêtement (`clothingDescription`)** : Synthèse des pièces quotidiennes et vestiaires complémentaires.
19. **Liens croisés et sources (`garmentIds`, `designerIds`, `sourceIds`, `images`)** : Références croisées **strictement bidirectionnelles** contrôlées par `validateEncyclopediaIntegrity()`.

---

## 3. Typologie des Vêtements Historiques (`GarmentCategory`)

Les 167 pièces du catalogue relèvent des catégories définies dans `src/types/index.ts` :
- **Structures (`structures`)** : Armatures modifiant le volume naturel du corps (vertugadin, corps à baleines, panier, crinoline cage, tournure).
- **Corsets & Jupons (`corsets`, `jupons`)** : Dessous structurants et jupons d'apparat.
- **Robes (`robes`)** : Robes d'apparat ou du quotidien (robe volante, robe à la française, robe à l'anglaise, robe-chemise, robe Empire, tea-gown, robe garçonne, robe en biais, tailleur Bar, robe fourreau, robe trapèze, robe portefeuille, mini-jupe...).
- **Corsages & Vestes (`corsages`, `vestes`)** : Casaquin, spencer, tailleur féminin, smoking féminin, tailleur années 1980.
- **Manteaux (`manteaux`)** : Redingote féminine, pelisse.
- **Pantalons (`pantalons`)** : Costume de cycliste, jupe-culotte, pantalon pattes d'éléphant.
- **Accessoires (`accessoires`)** : Éléments d'encadrement emblématiques (fraise tuyautée, manche gigot).

### 3.1. Public (`audience`, obligatoire)

Chaque pièce indique qui la porte : `audience: ['femme']`, `['homme']`, `['enfant']` ou une combinaison.
- Une pièce **mixte** liste `'femme'` et `'homme'`, par exemple la marinière, le trench, le jean ou la veste de cuisinier.
- Une pièce portée aussi par les enfants ajoute `'enfant'` : pantalette (fillettes), casquette de gavroche.
- Le classement suit l'usage historique décrit dans la fiche, pas l'usage actuel. Le smoking masculin reste `['homme']` ; le smoking féminin d'Yves Saint Laurent est `['femme']`.
- `validation.ts` refuse une pièce sans public, avec un doublon ou une valeur inconnue (erreur `INVALID_GARMENT_AUDIENCE`). Le vestiaire propose le filtre **Public : Tous / Femme / Homme / Enfant**.
- Répartition en v1.22.0 : 109 pièces portées par des femmes, 45 par des hommes (dont 23 mixtes), 4 par des enfants.

---

## 4. Panthéon des Créateurs, Nationalités & Iconographie

Pour figurer au panthéon de l'encyclopédie (`src/data/designers.ts`), chaque notice doit documenter :
- Le nom de naissance et d'usage, la nationalité civile attestée (sans amalgame avec le pays d'activité de la maison, ex. Worth Britannique, Balenciaga & Rabanne Espagnols, Alaïa Tunisien, Miyake Japonais, Margiela Belge), et le statut de la maison ;
- Les innovations techniques et créations attestées, ainsi que des citations sourcées (aucune citation apocryphe) ;
- **Règle d'authenticité iconographique (« 1 fiche = 1 objet attesté »)** : Chaque fichier d'image dans `public/images/historical/` porte obligatoirement `author`, `year`, `institution`, un `license` figurant sur la liste blanche `VALID_IMAGE_LICENSES` et un `sourceUrl` précis. En l'absence de visuel libre ou vérifié, la fiche utilise un repli typographique monogrammé (`images: []`).

