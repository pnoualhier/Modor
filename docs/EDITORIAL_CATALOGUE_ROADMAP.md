# Feuille de route éditoriale — Modor (La mode en France)

> Document synthétique et opérationnel destiné au pilotage des futurs lots d’enrichissement du catalogue.  
> Référence complète d’audit et de stratégie : `docs/EDITORIAL_CATALOGUE_EXPANSION_PLAN.md`.

---

## 1. Point de départ vérifié (Modor v1.5.1)

- **Périodes** : 22 (XVIe–XXIe siècle, 1500–2026) — 9 sans silhouette dédiée, 4 sans créateur lié.
- **Vêtements & structures** : 34 (33 féminins exclusifs, 1 mixte textuel `GAR_FRAISE`, 0 masculin exclusif, 0 enfant, 0 avec `century: 21`).
- **Catégories vides (masquées dans l’UI)** : `sous-vetements` (0), `chaussures` (0), `coiffures` (0).
- **Créateurs & maisons** : 35 (30 avec portrait local, 5 avec repli monogramme).
- **Silhouettes** : 13 | **Anatomie** : 4 modèles (30 hotspots) | **Quiz** : 18 | **Sources** : 13 | **Images locales** : 89 (+1 aperçu UI).
- **Inventaire Phase 1/2** : 429 lignes examinées → **356 `NOUVEAU`**, **30 `EXISTANT`**, **7 `À ENRICHIR`** (6 fiches uniques), **14 `VARIANTE À ÉTUDIER`**, **22 `DOUBLON`**.
- **Reclassification Phase 2/2 (310 candidats vêtements + 60 créateurs)** : **P1 : 69** (54 + 15) · **P2 : 134** (112 + 22) · **P3 : 134** (118 + 16) · **P4 gelés : 33** (26 + 7).

---

## 2. Jalons de développement progressifs

| Jalon | Cible vêtements | Cible créateurs | Résultat attendu |
| --- | ---: | ---: | --- |
| **Actuel (v1.5.1)** | 34 | 35 | Base encyclopédique féminine XVIe–XXe |
| **Après `1A` (v1.6.0)** | **42** (+8) | 35 | Vestiaire masculin XVIe–XVIIIe ouvert |
| **Après `1B` (v1.7.0)** | **50** (+16) | 35 | Masculin XIXe, robes de cour et du Second Empire |
| **Jalon 1 (`1A` + `1B` + `2A`) — ✅ atteint en v1.8.0** | **58** (+24) | 35 | Ouverture du masculin XVIe–XIXe et activation de `coiffures` |
| **Après `2B` (v1.9.0)** | **66** (+32) | 35 | Activation de `chaussures` (8 fiches, au-delà des 4 prévues pour le Jalon 2) |
| **Jalon 2 — Cible principale (+ sélections `2B` [4], `3A` [4], `3B` [4] + `6A` [9] + `6B` [6]) — ✅ atteint en v1.13.0 (82 vêtements, 50 créateurs)** | **70** (+36) | **50** (+15) | Activation de `chaussures`, `sous-vetements`, populaire/sport, métiers d’art & grands couturiers absents |
| **Jalon 3 — Longue traîne (tous sous-lots `1A`–`5A` & `6A`–`6C`) — ✅ atteint en v1.20.0 (133 vêtements, 58 créateurs, 200 images)** | **133** (+99) | **58** (+23) | Couverture complète XXe, XXIe (`21e`), régional, enfantin, professionnel & créateurs 2e vague |
| **Jalon 4 — Hommes, enfants et régions (lots `7A`–`8B`, hors feuille initiale) — ✅ atteint en v1.27.0 (175 vêtements, 58 créateurs, 243 images)** | **175** (+42) | **58** | 75 pièces d'homme, 14 d'enfant, 8 costumes régionaux par provinces et « pays » historiques (détail dans `CONTEXT.md` §7.23) |

> Ne jamais sacrifier la fiabilité des sources ou des licences pour atteindre un objectif numérique.

---

## 3. Ordre d’exécution recommandé des sous-lots (8 à 10 fiches / mission)

| Ordre | Sous-lot | Contenu synthétique | Nb | Priorité | Prérequis / activation UI | Statut |
| :---: | --- | --- | ---: | :---: | --- | :---: |
| 1 | **1A** | Masculin XVIe–XVIIIe (`Pourpoint`, `Haut-de-chausses`, `Justaucorps`, `Culotte`, `Habit à la française`, `Gilet brodé`, `Redingote masculine`, `Pantalon de sans-culotte`) + enrichissement `GAR_VERTUGADIN`, `GAR_CORPS_BALEINE`, `GAR_FRAISE` | 8 | P1 | Ajouter `SRC_VAM` si nécessaire *(non requis : aucune notice V&A utilisée)* | `[x]` v1.6.0 |
| 2 | **1B** | Masculin XIXe & féminin majeur (`Frac`, `Costume trois-pièces`, `Jaquette`, `Smoking masculin XIXe`, `Manteau de cour`, `Robe mantoue`, `Robe de bal à crinoline`, `Robe princesse`) + enrichissement `GAR_CORSET`, `GAR_JUPON` | 8 | P1 | Vérifier distinction avec `GAR_SMOKING_FEMININ` *(fait : `GAR_SMOKING_MASCULIN` distinct)* | `[x]` v1.7.0 |
| 3 | **2A** | Coiffures & chapeaux (`Perruque in-folio`, `Fontange`, `Tricorne`, `Haut-de-forme`, `Capeline romantique` *(livrée comme `Capote romantique`)*, `Chapeau melon`, `Chapeau cloche`, `Chapeau géant Belle Époque`) | 8 | P1 | Exposer l’onglet **`coiffures`** dans `GarmentCatalog.tsx` *(fait)* | `[x]` v1.8.0 |
| 4 | **2B** | Chaussures & bottes (`Talons rouges`, `Bottines`, `Richelieu/Derby`, `Stiletto`, `Ballerine`, `Bottes go-go`, `Baskets/sneakers`, `Tabi`) | 8 | P1 | Exposer l’onglet **`chaussures`** dans `GarmentCatalog.tsx` *(fait ; les 8 fiches livrées)* | `[x]` v1.9.0 |
| 5 | **3A** | Sous-vêtements & lingerie (`Pantalette`, `Chemise de jour`, `Cache-corset`, `Soutien-gorge moderne`, `Gaine élastique`, `Guêpière`, `Bas Nylon`, `Collant`) | 8 | P1 | Exposer l’onglet **`sous-vetements`** dans `GarmentCatalog.tsx` | `[x]` v1.10.0 |
| 6 | **3B** | Populaire, travail & sport (`Carmagnole`, `Blouse ouvrière`, `Bleus de travail`, `Casquette ouvrière`, `Marinière`, `Costume de bain en laine`, `Tenue de tennis`, `Polo Lacoste`) | 8 | P1 | Vérifier dates exactes et origines | `[x]` v1.11.0 |
| 7 | **6A** | Grands créateurs absents XIXe–mi-XXe (`Doucet`, `Callot Sœurs`, `Redfern`, `Fortuny`, `Lelong`, `Rochas`, `Nina Ricci`, `Piguet`, `Fath`) | 9 | P1 | Portraits DP/CC vérifiés ou `images: []` | `[x]` v1.12.0 |
| 8 | **6B** | Métiers d’art & contemporains (`Caroline Reboux`, `Roger Vivier`, `Christian Louboutin`, `Maison Lesage`, `René Gruau`, `Hedi Slimane`) | 6 | P1 | Vérification stricte des droits d’auteur | `[x]` v1.13.0 |
| 9 | **5A** | XXIe siècle (`Jean baggy`, `Pantalon cargo`, `Jean taille basse`, `Costume slim`, `Streetwear de luxe`, `Le Chiquito`, `Pièce upcyclée`, `Costume fluide non genré`) | 8 | P1/P2 | Exposer le filtre **`21e`** dans `GarmentCatalog.tsx` | `[x]` v1.14.0 |
| 10 | **4A** | 1910–1949 & ruptures (`Jupe entravée`, `Trench-coat`, `Robe en jersey`, `Petite robe noire`, `Robe de style`, `Pyjama de plage`, `Blouson aviateur`, `Costume zazou`, `Bikini`) + enrichir `GAR_TAILLEUR_FEMININ` | 9 | P1/P2 | Ne **pas** recréer `Robe corolle` (`DOUBLON` de `GAR_NEW_LOOK`) | `[x]` v1.18.0 |
| 11 | **4B** | 1950–1999 (`Tailleur Chanel`, `Robe-sac`, `Jupe crayon`, `Jean denim`, `Caban`, `Robe en disques`, `Saharienne`, `Robe bohème`, `Robe bandage`, `Veste déconstruite`) | 10 | P1/P2 | Schémas ou photos libres vérifiées | `[x]` v1.19.0 |
| 12 | **2C** | Sacs, gants & accessoires (`Éventail`, `Châle en cachemire`, `Réticule`, `Ombrelle`, `Carré de soie`, `Sac 2.55`, `Sac Kelly`, `Gants glacés`) | 8 | P1/P2 | Sources muséales uniquement | `[x]` v1.17.0 |
| 13 | **3C** | Régionaux, professionnels & enfants (`Coiffe bigoudène`, `Costume d’Arlésienne`, `Coiffe alsacienne`, `Veste de cuisinier`, `Blouse blanche`, `Robe d’avocat`, `Costume marin`, `Tablier d’écolier`) | 8 | P2 | Terminologie ethnographique rigoureuse | `[x]` v1.20.0 |
| 14 | **1C** | Nuances féminines XVIIIe–début XXe (`Robe à la polonaise`, `Robe à la lévite`, `Robe de bal romantique`, `Chemise Garibaldi`, `Robe de visite`, `Robe de promenade`, `Chemisier Gibson`, `Robe Delphos`) | 8 | P2 | Dépend de `1A`–`1B` | `[x]` v1.16.0 |
| 15 | **6C** | Créateurs 2e vague (`Molyneux`, `Heim`, `Griffe`, `Dessès`, `Laroche`, `Ungaro`, `Ghesquière`, `Phoebe Philo`) | 8 | P2 | Optionnel après Jalon 2 | `[x]` v1.15.0 |

---

## 4. Protocole d’exécution obligatoire pour chaque future mission

1. **Vérifier le périmètre et l’anti-doublon** : contrôler que chaque nom, synonyme et identifiant (`GAR_*` / `DES_*`) n’existe pas déjà dans `src/data/*.ts`.
2. **Documenter avant d’écrire** : réunir 1 à 3 sources `SRC_*` fiables (`Palais Galliera`, `MAD Paris`, `Met Museum`, `V&A`, `BnF/Gallica`, `Paris Musées`). Distinguer *date d’apparition / popularisation / apogée* et *création française / adaptation / influence étrangère*.
3. **Vérifier les visuels** : enregistrer localement dans `/public/images/historical/` (sans doublon SHA-256), licence exacte issue de `VALID_IMAGE_LICENSES`, `sourceUrl` précis (jamais une racine générique). En cas de droits réservés, utiliser `images: []` (créateurs) ou un schéma pédagogique original.
4. **Maintenir la bidirectionnalité stricte** : toute fiche ajoutée dans `garments.ts` ou `designers.ts` doit être réciproquement inscrite dans `period.garmentIds` / `period.designerIds` (`src/data/periods.ts`).
5. **Respecter les garde-fous techniques** : ne modifier aucun ID existant, ne supprimer aucune fiche, ne pas refaire le design, ne pas créer de nouvelle catégorie tant qu’une évolution technique dédiée n’est pas approuvée.
6. **Valider systématiquement en fin de lot** :
   - `npm run lint`
   - `npm run typecheck`
   - `npm test` (valide `integrity.test.ts`, `images-integrity.test.ts`, `validation.test.ts`)
   - `npm run check:links` (si de nouvelles URLs externes ont été ajoutées)
   - `npm run build`
   - `npm run test:e2e` (si un filtre UI ou un composant a été modifié)

---

## 5. Éléments gelés (P4 — Ne pas démarrer sans arbitrage)

- **Ouverture éventuelle au Moyen Âge** (11 pièces de la Section 0) — impacte `type Century` et le contrat éditorial « XVIe–XXIe ».
- **Vérifications documentaires créateurs** : `Marguerite Rouff` vs `Maggy Rouff`, dates exactes d’`Augustabernard`, nominations récentes 2024–2026 (`Matthieu Blazy`, `Glenn Martens`, `Demna`), pertinence de `Jacques-Henri Lartigue`.
- **Variantes à arbitrer avant scission** : `Vertugadin en tambour`, `Pierrot`, `Robe à l’antique`, `Costume de Merveilleuse`, `Robe de cour impériale`, `Habit de cour masculin`, `Redingote romantique`, `Costume de plage 1900`, `Smoking Années Folles`, `Robe portefeuille précoce 1930s`, `Veste cuir oversize 1980s`.
- **Évolutions techniques optionnelles** : champs `public` / `usage` / `origineGeo` optionnels sur `Garment`, module de `collections` transversales (`src/data/collections.ts`), mise à jour mineure de `docs/GUIDE_EDITORIAL.md` (`GAR_MANCHE_GIGOT`, `GAR_MINI_JUPE`) et ajout de synonymes (`robe battante`, `chemise à la reine`, `balantine`, `corolle`) dans `src/services/search.ts`.

---

## 6. Critères d’acceptation d’un lot terminé

- [ ] Toutes les fiches du lot suivent le standard éditorial de la **Partie L** du plan.
- [ ] Aucun doublon créé ni ID existant modifié.
- [ ] 100 % des liens `period ↔ garment/designer` sont bidirectionnels.
- [ ] 100 % des sources et licences respectent `VALID_IMAGE_LICENSES` et les règles anti-URL générique.
- [ ] Poids des nouvelles images maîtrisé pour le cache PWA hors-ligne.
- [ ] `lint`, `typecheck`, `test`, `build` (et `test:e2e` / `check:links` le cas échéant) passent au vert.
