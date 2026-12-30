# Plan d’extension éditoriale et inventaire exhaustif du catalogue — Modor

> **Statut du document** : Audit éditorial et inventaire documenté (Phase 1/2 — **aucune modification** n’a été apportée aux données de l’application `src/data/*.ts`, aux identifiants, aux catégories techniques, aux filtres ni à l’interface).  
> **Version de référence auditée** : Modor v1.5.1 — *La mémoire de la mode féminine* (`https://modor.pages.dev/`).  
> **Langue** : Français.  
> **Règle de réconciliation des doublons** : chaque candidat reçoit obligatoirement l’un des cinq statuts suivants : `NOUVEAU`, `EXISTANT`, `À ENRICHIR`, `VARIANTE À ÉTUDIER`, `DOUBLON`.

---

## Sommaire

1. [Partie A — État des lieux exact du catalogue existant](#partie-a--état-des-lieux-exact-du-catalogue-existant)
2. [Partie B — Inventaire exhaustif des candidats (vêtements, structures, accessoires, vestiaires)](#partie-b--inventaire-exhaustif-des-candidats-vêtements-structures-accessoires-vestiaires)
3. [Partie C — Créateurs, maisons de couture et métiers de la mode](#partie-c--créateurs-maisons-de-couture-et-métiers-de-la-mode)
4. [Partie D — Doublons, synonymes, variantes et réconciliations](#partie-d--doublons-synonymes-variantes-et-réconciliations)
5. [Partie E — Référentiel de sources institutionnelles et cadre méthodologique](#partie-e--référentiel-de-sources-institutionnelles-et-cadre-méthodologique)

---

## Partie A — État des lieux exact du catalogue existant

Tous les chiffres ci-dessous sont calculés **directement et sans estimation** à partir des fichiers TypeScript du dépôt (`src/data/periods.ts`, `src/data/garments.ts`, `src/data/designers.ts`, `src/data/silhouettes.ts`, `src/data/anatomy.ts`, `src/data/quizzes.ts`, `src/data/sources.ts`, `src/types/index.ts`, `src/components/garments/GarmentCatalog.tsx`).

### A.1. Chiffres globaux

| Entité / Ressource | Fichier source | Total exact | Remarques structurelles |
| --- | --- | ---: | --- |
| Périodes historiques (`HISTORICAL_PERIODS`) | `src/data/periods.ts` | **22** | XVIe au XXIe siècle (1500–2026) |
| Vêtements et structures (`HISTORICAL_GARMENTS`) | `src/data/garments.ts` | **34** | Aucun champ `public` / `genre` structuré |
| Créateurs et maisons (`HISTORICAL_DESIGNERS`) | `src/data/designers.ts` | **35** | 30 avec portrait local, 5 sans portrait (`images: []`) |
| Silhouettes vectorielles (`SILHOUETTE_DEFINITIONS`) | `src/data/silhouettes.ts` | **13** | 9 périodes sans silhouette dédiée |
| Modèles d’anatomie (`ANATOMY_MODELS`) | `src/data/anatomy.ts` | **4** | **30** zones interactives (*hotspots*) au total |
| Questions de quiz (`QUIZ_QUESTIONS`) | `src/data/quizzes.ts` | **18** | Réparties sur 6 catégories |
| Sources bibliographiques / institutionnelles (`HISTORICAL_SOURCES`) | `src/data/sources.ts` | **13** | Toutes dotées d’un identifiant `SRC_*` |
| Fichiers d’images locales (`public/images/`) | `public/images/` | **90** | 89 fichiers dans `public/images/historical/` (22 périodes + 37 visuels vêtements dont 3 schémas SVG + 30 portraits créateurs) + 1 aperçu UI (`modor-interface-preview.svg`) |

**Contrôle d’intégrité relationnelle** :
- Fiches `garments` non référencées dans `periods` : **0**.
- Fiches `designers` non référencées dans `periods` : **0**.
- Asymétries bidirectionnelles `period.garmentIds ↔ garment.periodIds` : **0**.
- Asymétries bidirectionnelles `period.designerIds ↔ designer.periodIds` : **0**.

### A.2. Répartition exacte des 34 vêtements par catégorie (`GarmentCategory`)

Le type `GarmentCategory` dans `src/types/index.ts` définit **13 catégories**. Le composant `src/components/garments/GarmentCatalog.tsx` (tableau `CATEGORIES`) n’affiche toutefois que **10 boutons de filtre** (+ « Toutes les catégories ») et omet les 3 catégories vides.

| Catégorie technique (`GarmentCategory`) | Nombre de fiches | Part exacte | Présence dans les filtres UI (`GarmentCatalog.tsx`) | Constat éditorial |
| --- | ---: | ---: | :---: | --- |
| `robes` | **14** | 41,2 % | Oui | Catégorie largement dominante |
| `structures` | **5** | 14,7 % | Oui | Bien couverte sur XVIe–XIXe (`vertugadin`, `corps à baleines`, `panier`, `crinoline`, `tournure`) |
| `vestes` | **4** | 11,8 % | Oui | `casaquin` absent (classé `corsages`) ; uniquement féminin |
| `pantalons` | **3** | 8,8 % | Oui | Uniquement féminins (cycliste, jupe-culotte, flare) |
| `corsages` | **2** | 5,9 % | Oui | `GAR_CASAQUIN` et `GAR_MANCHE_GIGOT` |
| `manteaux` | **2** | 5,9 % | Oui | `GAR_REDINGOTE_FEMININE` et `GAR_PELISSE` |
| `jupes` | **1** | 2,9 % | Oui | `GAR_MINI_JUPE` uniquement |
| `corsets` | **1** | 2,9 % | Oui | `GAR_CORSET` uniquement (pas de brassière, gaine, guêpière, soutien-gorge) |
| `jupons` | **1** | 2,9 % | Oui | `GAR_JUPON` uniquement |
| `accessoires` | **1** | 2,9 % | Oui | `GAR_FRAISE` uniquement (aucun sac, éventail, gant, bijou, ceinture, ombrelle) |
| `sous-vetements` | **0** | 0,0 % | **Non (masquée)** | Vide — lingerie et linge de corps absents |
| `chaussures` | **0** | 0,0 % | **Non (masquée)** | Vide — aucun soulier, botte ni bottine |
| `coiffures` | **0** | 0,0 % | **Non (masquée)** | Vide — aucune coiffe, chapeau ni parure de tête |
| **Total** | **34** | **100,0 %** | **10 / 13 affichées** | Déséquilibre fort en faveur des robes et armatures féminines |

> **Anomalie documentaire relevée (sans modification)** : `docs/GUIDE_EDITORIAL.md` (section 3) cite « manche gigot » dans la description de la catégorie `accessoires` et « mini-jupe » dans la description de `robes`, alors que dans `src/data/garments.ts`, `GAR_MANCHE_GIGOT` est classé en `corsages` et `GAR_MINI_JUPE` en `jupes`.

### A.3. Répartition exacte des 34 vêtements par siècle (`century`)

Dans `src/components/garments/GarmentCatalog.tsx` (ligne 144), le filtre de siècle propose uniquement `['all', 16, 17, 18, 19, 20]`, omettant le **21e siècle**. Le type `Century` (`16 | 17 | 18 | 19 | 20 | 21`) exclut en outre le Moyen Âge (avant 1500).

| Siècle (`century`) | Nombre de fiches | Fiches exactes (`id`) | Remarque |
| --- | ---: | --- | --- |
| Moyen Âge (< 1500) | **0** | — | Non couvert par le type `Century` actuel |
| **XVIe** (`16`) | **2** | `GAR_VERTUGADIN`, `GAR_FRAISE` | Très sous-représenté |
| **XVIIe** (`17`) | **1** | `GAR_CORPS_BALEINE` | Siècle le moins doté des siècles couverts |
| **XVIIIe** (`18`) | **7** | `GAR_ROBE_FRANCAISE`, `GAR_ROBE_ANGLAISE`, `GAR_PANIER`, `GAR_ROBE_VOLANTE`, `GAR_CASAQUIN`, `GAR_ROBE_CHEMISE`, `GAR_REDINGOTE_FEMININE` | Base solide côté féminin de cour et de demi-parure |
| **XIXe** (`19`) | **11** | `GAR_ROBE_EMPIRE`, `GAR_MANCHE_GIGOT`, `GAR_CRINOLINE`, `GAR_TOURNURE`, `GAR_CORSET`, `GAR_JUPON`, `GAR_TAILLEUR_FEMININ`, `GAR_SPENCER`, `GAR_TEA_GOWN`, `GAR_PELISSE`, `GAR_COSTUME_CYCLISTE` | Bonne densité sur les structures et robes bourgeoises |
| **XXe** (`20`) | **13** | `GAR_ROBE_BELLE_EPOQUE`, `GAR_ROBE_GARCONNE`, `GAR_ROBE_CHARLESTON`, `GAR_ROBE_EN_BIAIS`, `GAR_NEW_LOOK`, `GAR_SMOKING_FEMININ`, `GAR_MINI_JUPE`, `GAR_PANTALON_PATTE_ELEPHANT`, `GAR_TAILLEUR_ANNEES_80`, `GAR_JUPE_CULOTTE`, `GAR_ROBE_FOURREAU`, `GAR_ROBE_TRAPEZE`, `GAR_ROBE_PORTEFEUILLE` | Siècle le plus dense ; années 1990 très pauvres (1 seule fiche liée) |
| **XXIe** (`21`) | **0** | *(Aucune fiche avec `century: 21`)* | Seulement 3 fiches rattachées indirectement via `periodIds` : `GAR_TAILLEUR_FEMININ`, `GAR_MINI_JUPE`, `GAR_PANTALON_PATTE_ELEPHANT` |
| **Total** | **34** | | |

### A.4. Répartition par public / genre

L’interface `Garment` (`src/types/index.ts`) ne comporte **aucun** champ `public`, `genre` ou `targetAudience` (`id, name, category, periodIds, century, eraDates, definition, anatomicalRole, constructionDetails, materials, socialContext, evolution, silhouetteEffect, images, sourceIds`). En analysant le contenu éditorial des 34 fiches :

| Public | Nombre exact | Détail |
| --- | ---: | --- |
| Féminin exclusif | **33** | 33 fiches dédiées exclusivement au vestiaire féminin |
| Mixte (mention textuelle uniquement) | **1** | `GAR_FRAISE` (« portée par les femmes et les hommes » dans `definition`) |
| Masculin exclusif | **0** | Aucune fiche dédiée au vestiaire masculin |
| Enfant | **0** | Aucune fiche dédiée au vestiaire enfantin |
| **Total** | **34** | **Manque éditorial majeur : hommes, enfants, métiers, uniformes, milieux populaires et régionaux** |

### A.5. Matrice complète des 22 périodes historiques

| ID période | Siècle | Dates | Vêtements liés | Créateurs liés | Silhouette dédiée | Titre |
| --- | :---: | :---: | ---: | ---: | :---: | --- |
| `PER_RENAISSANCE` | 16e | 1500–1600 | 3 | **0** | Oui | Renaissance |
| `PER_BAROQUE_LOUIS_XIV` | 17e | 1600–1700 | 2 | **0** | Oui | Grand Siècle & Versailles |
| `PER_ROCOCO_XVIII` | 18e | 1700–1789 | 8 | 1 | Oui | Rococo & Siècle des Lumières |
| `PER_REVOLUTION_DIRECTOIRE` | 18e | 1789–1800 | 5 | **0** | Oui | Révolution & Directoire |
| `PER_XIX_EMPIRE` | 19e | 1800–1820 | 4 | 1 | **Non** | Premier Empire |
| `PER_XIX_ROMANTISME` | 19e | 1820–1840 | 6 | **0** | Oui | Restauration & Romantisme |
| `PER_XIX_CRINOLINE` | 19e | 1840–1870 | 4 | 1 | Oui | Second Empire & Crinoline |
| `PER_XIX_TOURNURE` | 19e | 1870–1890 | 4 | 1 | Oui | Tournure & Faux-Cul |
| `PER_XIX_FIN_SIECLE` | 19e | 1890–1900 | 6 | 2 | **Non** | Fin de Siècle & 1900 |
| `PER_XX_1900_1910` | 20e | 1900–1910 | 6 | 3 | Oui | Belle Époque (1900–1910) |
| `PER_XX_1910_1920` | 20e | 1910–1920 | 2 | 5 | **Non** | Transition & Grande Guerre (1910–1920) |
| `PER_XX_1920_1930` | 20e | 1920–1930 | 4 | 5 | Oui | Années Folles & Garçonne (1920–1930) |
| `PER_XX_1930_1940` | 20e | 1930–1940 | 3 | 5 | **Non** | Années 1930 : Coupe en Biais & Glamour |
| `PER_XX_1940_1950` | 20e | 1940–1950 | 4 | 4 | Oui | Années 1940 : Vêtements Utilitaires & New Look |
| `PER_XX_1950_1960` | 20e | 1950–1960 | 6 | 8 | **Non** | Années 1950 : L'Âge d'Or de la Haute Couture |
| `PER_XX_1960_1970` | 20e | 1960–1970 | 5 | 7 | Oui | Années 1960 : Mini-Jupe, Espace & Pop |
| `PER_XX_1970_1980` | 20e | 1970–1980 | 4 | 10 | **Non** | Années 1970 : Bohème, Denim & Diversité |
| `PER_XX_1980_1990` | 20e | 1980–1990 | 4 | 11 | Oui | Années 1980 : Power Dressing & Créateurs Stars |
| `PER_XX_1990_2000` | 20e | 1990–2000 | **1** | 9 | **Non** | Années 1990 : Minimalisme & Déconstruction |
| `PER_XXI_2000_2010` | 21e | 2000–2010 | 3 | 5 | **Non** | Années 2000 : Mondialisation & Ère Y2K |
| `PER_XXI_2010_2020` | 21e | 2010–2020 | **1** | **1** | **Non** | Années 2010 : Streetwear de Luxe & Réseaux |
| `PER_XXI_2020_PRESENT` | 21e | 2020–2026 | **1** | 2 | Oui | Années 2020 : Éco-responsabilité, Upcycling & Inclusivité |

- **9 périodes sans silhouette vectorielle dédiée** : `PER_XIX_EMPIRE`, `PER_XIX_FIN_SIECLE`, `PER_XX_1910_1920`, `PER_XX_1930_1940`, `PER_XX_1950_1960`, `PER_XX_1970_1980`, `PER_XX_1990_2000`, `PER_XXI_2000_2010`, `PER_XXI_2010_2020`.
- **4 périodes sans créateur lié** : `PER_RENAISSANCE`, `PER_BAROQUE_LOUIS_XIV`, `PER_REVOLUTION_DIRECTOIRE`, `PER_XIX_ROMANTISME`.
- **3 périodes avec 1 seul vêtement lié** : `PER_XX_1990_2000`, `PER_XXI_2010_2020`, `PER_XXI_2020_PRESENT`.

### A.6. État exact des 35 créateurs existants (`HISTORICAL_DESIGNERS`)

- **Total** : **35** créateurs.
- **Répartition par nationalité civile déclarée** : Française (**27**), Espagnole (**2**), Britannique (**1**), Italienne (**1**), Allemande (**1**), Belge (**1**), Tunisienne (**1**), Japonaise (**1**).
- **Couverture iconographique** : **30** avec portrait vérifié ; **5** sans portrait (`images: []`) : `DES_MONTANA` (Claude Montana), `DES_MARGIELA` (Martin Margiela), `DES_SERRE` (Marine Serre), `DES_AGHION` (Gaby Aghion), `DES_ANDRE` (Adeline André).
- **Liste exhaustive des 35 IDs existants** :
  `DES_ROSE_BERTIN` (Rose Bertin, 1747–1813), `DES_LEROY` (Louis Hippolyte Leroy, 1763–1829), `DES_WORTH` (Charles Frederick Worth, 1825–1895), `DES_LANVIN` (Jeanne Lanvin, 1867–1946), `DES_PAQUIN` (Jeanne Paquin, 1869–1936), `DES_VIONNET` (Madeleine Vionnet, 1876–1975), `DES_POIRET` (Paul Poiret, 1879–1944), `DES_CHANEL` (Coco Chanel, 1883–1971), `DES_PATOU` (Jean Patou, 1887–1936), `DES_SCHIAPARELLI` (Elsa Schiaparelli, 1890–1973), `DES_BALENCIAGA` (Cristóbal Balenciaga, 1895–1972), `DES_GRES` (Madame Grès, 1903–1993), `DES_DIOR` (Christian Dior, 1905–1957), `DES_BALMAIN` (Pierre Balmain, 1914–1982), `DES_AGHION` (Gaby Aghion, 1921–2014), `DES_CARDIN` (Pierre Cardin, 1922–2020), `DES_COURREGES` (André Courrèges, 1923–2016), `DES_GIVENCHY` (Hubert de Givenchy, 1927–2018), `DES_RYKIEL` (Sonia Rykiel, 1930–2016), `DES_LAGERFELD` (Karl Lagerfeld, 1933–2019), `DES_RABANNE` (Paco Rabanne, 1934–2023), `DES_ALAIA` (Azzedine Alaïa, 1935–2017), `DES_YSL` (Yves Saint Laurent, 1936–2008), `DES_MIYAKE` (Issey Miyake, 1938–2022), `DES_KENZO` (Kenzo Takada, 1939–2020), `DES_MONTANA` (Claude Montana, 1947–2024), `DES_THOMASS` (Chantal Thomass, 1947–), `DES_MUGLER` (Thierry Mugler, 1948–2022), `DES_ANDRE` (Adeline André, 1949–), `DES_CASTELBAJAC` (Jean-Charles de Castelbajac, 1949–), `DES_LACROIX` (Christian Lacroix, 1951–), `DES_GAULTIER` (Jean Paul Gaultier, 1952–), `DES_MARGIELA` (Martin Margiela, 1957–), `DES_JACQUEMUS` (Simon Porte Jacquemus, 1990–), `DES_SERRE` (Marine Serre, 1991–).

### A.7. Répartition exacte des 18 questions de quiz

| Catégorie (`category`) | Nombre |
| --- | ---: |
| `vêtements` | **5** |
| `créateurs` | **5** |
| `structures` | **3** |
| `silhouettes` | **3** |
| `accessoires` | **1** |
| `chronologie` | **1** |
| **Total** | **18** |

### A.8. Évolutions du modèle de données à prévoir séparément (NON réalisées en Phase 1)

L’extension du catalogue vers un panorama complet de la mode en France nécessitera ultérieurement (en Phase 2/3, après validation éditoriale) d’étudier les évolutions techniques suivantes, **sans créer dès maintenant de nouvelles catégories dans le code** :

1. **Champ `public` / `genre`** sur `Garment` (valeurs envisagées : `feminin`, `masculin`, `mixte`, `enfant`) + filtre UI correspondant.
2. **Champ `usage` / `contexte`** (ex. : `cour`, `ceremonie`, `ville`, `quotidien`, `travail`, `professionnel`, `populaire`, `regional`, `militaire`, `sport`, `plage`, `soiree`, `deuil`, `nuit`, `intime`).
3. **Champ `origineGeo`** ou métadonnée de provenance distinguant *création française*, *adaptation française* et *influence étrangère*.
4. **Extension chronologique** : prise en charge éventuelle du Moyen Âge (`century < 16` ou `era` dédiée), et ajout du filtre `21e` dans `GarmentCatalog.tsx`.
5. **Exposition des 3 catégories existantes vides** dans `GarmentCatalog.tsx` : `sous-vetements`, `chaussures`, `coiffures`.
6. **Éventuelles sous-catégories ou facettes** au sein d’`accessoires` (maroquinerie/sacs, bijouterie/parure, gants, ceintures, éventails/ombrelles, lunettes) et de `sous-vetements` (lingerie historique, corseterie, bonneterie).
7. **Champ `role` / `domaine` sur `Designer`** pour distinguer *couturier*, *marchand(e) de modes*, *tailleur*, *modiste*, *chapelier*, *bottier*, *plumassier*, *brodeur*, *costumier*, *styliste*, *illustrateur de mode*, *photographe de mode*.
8. **Enrichissement des filtres de `DesignerGallery.tsx`** : aujourd’hui limité à la nationalité ; un filtre par époque/domaine facilitera la navigation si le panthéon passe de 35 à 70+ notices.

---

## Partie B — Inventaire exhaustif des candidats (vêtements, structures, accessoires, vestiaires)

> **Conventions de notation** :
> - **Catégorie** : utilise les 13 catégories actuelles (`robes`, `jupes`, `corsages`, `corsets`, `sous-vetements`, `structures`, `vestes`, `manteaux`, `pantalons`, `accessoires`, `chaussures`, `coiffures`, `jupons`) ; lorsqu’un sujet dépasse le périmètre actuel (ex. Moyen Âge), la catégorie cible la plus proche est indiquée.
> - **Public** : `Féminin`, `Masculin`, `Mixte`, `Enfant`.
> - **Statut** : exclusivement `NOUVEAU`, `EXISTANT`, `À ENRICHIR`, `VARIANTE À ÉTUDIER`, `DOUBLON`.
> - **Priorité provisoire** : `P1 — Critique` (lacune majeure ou pièce fondatrice), `P2 — Importante` (enrichissement patrimonial significatif), `P3 — Complémentaire` (précision typologique ou niche historique), `—` (sans ajout requis : `EXISTANT` / `DOUBLON`).

### Section 0 — Moyen Âge (pré-1500 — hors type `Century` actuel, à étudier pour extension future)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Bliaud médiéval | Moyen Âge (XIIe) | robes | Mixte | NOUVEAU | — | P2 — Importante |
| Surcot | Moyen Âge (XIIIe–XVe) | robes | Mixte | NOUVEAU | — | P2 — Importante |
| Houppelande | Moyen Âge (fin XIVe–XVe) | manteaux | Mixte | NOUVEAU | — | P1 — Critique |
| Pourpoint médiéval | Moyen Âge (XIVe–XVe) | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Cotte hardie | Moyen Âge (XIVe) | robes | Mixte | NOUVEAU | — | P2 — Importante |
| Hennin | Moyen Âge (XVe) | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Poulaine | Moyen Âge (XIVe–XVe) | chaussures | Mixte | NOUVEAU | — | P2 — Importante |
| Chausses (médiévales) | Moyen Âge (XIIe–XVe) | sous-vetements | Masculin | NOUVEAU | — | P2 — Importante |
| Chaperon | Moyen Âge (XIIIe–XVe) | coiffures | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Escoffion / bourrelet | Moyen Âge (XVe) | coiffures | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Aumônière médiévale | Moyen Âge (XIIIe–XVe) | accessoires | Mixte | NOUVEAU | — | P3 — Complémentaire |

### Section A — Renaissance (`PER_RENAISSANCE`, XVIe siècle, 1500–1600)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Vertugadin espagnol | Renaissance (XVIe) | structures | Féminin | À ENRICHIR | `GAR_VERTUGADIN` | P2 — Importante |
| Vertugadin en tambour (à la française) | Renaissance (fin XVIe) | structures | Féminin | VARIANTE À ÉTUDIER | `GAR_VERTUGADIN` | P2 — Importante |
| Robe à corps baleiné Renaissance | Renaissance (XVIe) | structures | Féminin | À ENRICHIR | `GAR_CORPS_BALEINE` | P2 — Importante |
| Fraise tuyautée | Renaissance (XVIe) | accessoires | Mixte | À ENRICHIR | `GAR_FRAISE` | P2 — Importante |
| Pourpoint Renaissance | Renaissance (XVIe) | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Haut-de-chausses | Renaissance (XVIe) | pantalons | Masculin | NOUVEAU | — | P1 — Critique |
| Bas-de-chausses | Renaissance (XVIe) | sous-vetements | Mixte | NOUVEAU | — | P2 — Importante |
| Braguette rembourrée | Renaissance (XVIe) | accessoires | Masculin | NOUVEAU | — | P3 — Complémentaire |
| Collerette Médicis | Renaissance (fin XVIe–début XVIIe) | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Chemise de lin Renaissance | Renaissance (XVIe) | sous-vetements | Mixte | NOUVEAU | — | P2 — Importante |
| Cote / cotillon Renaissance | Renaissance (XVIe) | jupes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Robe de cour à manches crevées | Renaissance (XVIe) | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Toque et béret Renaissance | Renaissance (XVIe) | coiffures | Mixte | NOUVEAU | — | P2 — Importante |
| Escoffion / attifet en cœur | Renaissance (XVIe) | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Chopines | Renaissance (XVIe) | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Escarpins plats à crevés (patte d’ours) | Renaissance (XVIe) | chaussures | Masculin | NOUVEAU | — | P3 — Complémentaire |
| Cape courte (cape à l’espagnole) | Renaissance (XVIe) | manteaux | Masculin | NOUVEAU | — | P3 — Complémentaire |
| Robe d’apparat à devantière | Renaissance (XVIe) | robes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Manches rapportées (lacées) | Renaissance (XVIe) | corsages | Féminin | NOUVEAU | — | P3 — Complémentaire |

### Section B — Grand Siècle & Versailles (`PER_BAROQUE_LOUIS_XIV`, XVIIe siècle, 1600–1700)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Corps à baleines XVIIe | Grand Siècle (XVIIe) | structures | Féminin | EXISTANT | `GAR_CORPS_BALEINE` | — |
| Manteau de cour (grand habit de cour) | Grand Siècle (fin XVIIe) | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe mantoue (mantua) | Grand Siècle (fin XVIIe) | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Justaucorps | Grand Siècle (XVIIe) | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Rhingrave | Grand Siècle (milieu XVIIe) | pantalons | Masculin | NOUVEAU | — | P2 — Importante |
| Culotte à la française | Grand Siècle–XVIIIe | pantalons | Masculin | NOUVEAU | — | P1 — Critique |
| Veste longue (habit XVIIe) | Grand Siècle (fin XVIIe) | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Col rabattu (rabat en dentelle) | Grand Siècle (XVIIe) | accessoires | Mixte | NOUVEAU | — | P2 — Importante |
| Cravate / Steinkerque | Grand Siècle (fin XVIIe) | accessoires | Masculin | NOUVEAU | — | P2 — Importante |
| Perruque in-folio | Grand Siècle (XVIIe) | coiffures | Masculin | NOUVEAU | — | P1 — Critique |
| Coiffure à la Fontange | Grand Siècle (fin XVIIe) | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Robe de chambre masculine (banyan) | Grand Siècle–XVIIIe | manteaux | Masculin | NOUVEAU | — | P2 — Importante |
| Robe de chambre féminine XVIIe | Grand Siècle (XVIIe) | robes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Bas de soie (XVIIe) | Grand Siècle (XVIIe) | sous-vetements | Mixte | NOUVEAU | — | P2 — Importante |
| Souliers à talons rouges (cour Louis XIV) | Grand Siècle (XVIIe) | chaussures | Mixte | NOUVEAU | — | P1 — Critique |
| Bottes à entonnoir | Grand Siècle (XVIIe) | chaussures | Masculin | NOUVEAU | — | P2 — Importante |
| Manchon en fourrure | Grand Siècle–XIXe | accessoires | Mixte | NOUVEAU | — | P2 — Importante |
| Chapeau de feutre à plumes | Grand Siècle (XVIIe) | coiffures | Masculin | NOUVEAU | — | P3 — Complémentaire |
| Jupe secrète / friponne / modeste (triple jupe) | Grand Siècle (XVIIe) | jupes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Écharpe et ceinture à glands | Grand Siècle (XVIIe) | accessoires | Mixte | NOUVEAU | — | P3 — Complémentaire |

### Section C — Rococo & Siècle des Lumières (`PER_ROCOCO_XVIII`, XVIIIe siècle, 1700–1789)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Robe à la française | Rococo (XVIIIe) | robes | Féminin | EXISTANT | `GAR_ROBE_FRANCAISE` | — |
| Robe à l’anglaise | Rococo (XVIIIe) | robes | Féminin | EXISTANT | `GAR_ROBE_ANGLAISE` | — |
| Robe volante | Régence / Rococo (XVIIIe) | robes | Féminin | EXISTANT | `GAR_ROBE_VOLANTE` | — |
| Robe battante | Régence (XVIIIe) | robes | Féminin | DOUBLON | `GAR_ROBE_VOLANTE` | — |
| Panier (grand panier et panier de côté) | Rococo (XVIIIe) | structures | Féminin | EXISTANT | `GAR_PANIER` | — |
| Casaquin | Rococo (XVIIIe) | corsages | Féminin | EXISTANT | `GAR_CASAQUIN` | — |
| Robe-chemise / Chemise à la reine | Fin XVIIIe | robes | Féminin | EXISTANT | `GAR_ROBE_CHEMISE` | — |
| Redingote féminine | Fin XVIIIe–XIXe | manteaux | Féminin | EXISTANT | `GAR_REDINGOTE_FEMININE` | — |
| Robe à la polonaise | Rococo (vers 1770–1785) | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe à la lévite | Fin XVIIIe (vers 1775–1790) | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Robe circassienne | Fin XVIIIe (vers 1775–1790) | robes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Robe à l’italienne | Rococo (vers 1770–1785) | robes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Caraco | Rococo (XVIIIe) | corsages | Féminin | VARIANTE À ÉTUDIER | `GAR_CASAQUIN` | P2 — Importante |
| Pierrot (veste féminine) | Fin XVIIIe | corsages | Féminin | VARIANTE À ÉTUDIER | `GAR_CASAQUIN` | P3 — Complémentaire |
| Pièce d’estomac | Rococo (XVIIIe) | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Fichu de linon | XVIIIe | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Engageantes (manchettes en dentelle) | XVIIIe | accessoires | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Poche (poches amovibles nouées) | XVIIIe | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Habit à la française | XVIIIe | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Habit habillé / habit de cour masculin | XVIIIe | vestes | Masculin | VARIANTE À ÉTUDIER | Habit à la française (proposé) | P2 — Importante |
| Gilet brodé (veste XVIIIe) | XVIIIe | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Redingote masculine | XVIIIe–XIXe | manteaux | Masculin | NOUVEAU | — | P1 — Critique |
| Tricorne | XVIIIe | coiffures | Masculin | NOUVEAU | — | P1 — Critique |
| Pouf (coiffure monumentale) | Rococo (vers 1774–1780) | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Calèche (capote à arceaux) | Fin XVIIIe | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Éventail plié en éventail / brisé | XVIIIe | accessoires | Féminin | NOUVEAU | — | P1 — Critique |
| Souliers à boucle | XVIIIe | chaussures | Mixte | NOUVEAU | — | P2 — Importante |
| Mules brodées à talon courbe | XVIIIe | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Mantelet féminin | Fin XVIIIe–XIXe | manteaux | Féminin | NOUVEAU | — | P2 — Importante |
| Réticule (balantine) | Fin XVIIIe–XIXe | accessoires | Féminin | NOUVEAU | — | P1 — Critique |
| Tabatière et châtelaine | XVIIIe | accessoires | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Garde-robe d’enfant « en matelot » / à la Rousseau | Fin XVIIIe | robes | Enfant | NOUVEAU | — | P3 — Complémentaire |

### Section D — Révolution & Directoire (`PER_REVOLUTION_DIRECTOIRE`, fin XVIIIe, 1789–1800)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Robe de mousseline | Révolution / Directoire | robes | Féminin | DOUBLON | `GAR_ROBE_CHEMISE`, `GAR_ROBE_EMPIRE` | — |
| Robe à l’antique | Directoire (1795–1800) | robes | Féminin | VARIANTE À ÉTUDIER | `GAR_ROBE_EMPIRE` | P2 — Importante |
| Carmagnole | Révolution (1792–1795) | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Pantalon de sans-culotte | Révolution (1789–1799) | pantalons | Masculin | NOUVEAU | — | P1 — Critique |
| Bonnet phrygien | Révolution (1792–1795) | coiffures | Mixte | NOUVEAU | — | P1 — Critique |
| Cocarde tricolore | Révolution (1789–1799) | accessoires | Mixte | NOUVEAU | — | P2 — Importante |
| Costume d’Incroyable | Directoire (1795–1799) | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Costume de Merveilleuse | Directoire (1795–1799) | robes | Féminin | VARIANTE À ÉTUDIER | `GAR_ROBE_EMPIRE` | P2 — Importante |
| Châle en cachemire | Directoire–Second Empire | accessoires | Féminin | NOUVEAU | — | P1 — Critique |
| Réticule (période Directoire) | Directoire | accessoires | Féminin | DOUBLON | Voir Section C (Réticule) | — |
| Cothurnes / sandales à l’antique | Directoire / Consulat | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Bonnet de liberté / bonnet à la paysanne | Révolution | coiffures | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Sabots (portés en ville sous la Révolution) | Révolution | chaussures | Mixte | NOUVEAU | — | P2 — Importante |
| Bicorne | Directoire–Empire | coiffures | Masculin | NOUVEAU | — | P2 — Importante |
| Spencer féminin | Directoire–Romantisme | vestes | Féminin | EXISTANT | `GAR_SPENCER` | — |
| Pelisse féminine | Directoire–Crinoline | manteaux | Féminin | EXISTANT | `GAR_PELISSE` | — |

### Section E — Premier Empire (`PER_XIX_EMPIRE`, 1800–1820)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Robe Empire | Premier Empire (1795–1820) | robes | Féminin | EXISTANT | `GAR_ROBE_EMPIRE` | — |
| Habit de cour masculin Premier Empire | Premier Empire (1804–1815) | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Frac masculin | Premier Empire–Restauration | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Pantalon à pont | Premier Empire (début XIXe) | pantalons | Masculin | NOUVEAU | — | P2 — Importante |
| Chapeau haut-de-forme (tuyau de poêle) | Premier Empire–Belle Époque | coiffures | Masculin | NOUVEAU | — | P1 — Critique |
| Capote / bonnet cabriolet (poke bonnet) | Premier Empire–Romantisme | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Bottes à revers (à la hussarde) | Premier Empire | chaussures | Masculin | NOUVEAU | — | P2 — Importante |
| Escarpins plats sans talon | Premier Empire | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Bottines lacées (début XIXe) | Premier Empire–Romantisme | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Canne de dandy | Premier Empire–XIXe | accessoires | Masculin | NOUVEAU | — | P3 — Complémentaire |
| Mantelet (XIXe) | Premier Empire–Romantisme | manteaux | Féminin | DOUBLON | Voir Section C (Mantelet féminin) | — |
| Diadème et peigne à l’antique | Premier Empire | coiffures | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Redingote à pèlerine (carrik) | Premier Empire–Restauration | manteaux | Masculin | NOUVEAU | — | P2 — Importante |
| Uniforme de la Grande Armée (référence civile) | Premier Empire | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Robe de cour impériale à traîne brodée | Premier Empire (1804–1815) | robes | Féminin | VARIANTE À ÉTUDIER | `GAR_ROBE_EMPIRE` | P2 — Importante |

### Section F — Restauration & Romantisme (`PER_XIX_ROMANTISME`, 1820–1840)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Manche gigot | Romantisme (1825–1836) & 1890s | corsages | Féminin | EXISTANT | `GAR_MANCHE_GIGOT` | — |
| Corset XIXe (à soufflets / industriel) | Romantisme–Belle Époque | corsets | Féminin | À ENRICHIR | `GAR_CORSET` | P2 — Importante |
| Jupon empesé / en crin | Romantisme–Second Empire | jupons | Féminin | À ENRICHIR | `GAR_JUPON` | P2 — Importante |
| Robe de bal romantique à épaules tombantes | Romantisme (1825–1840) | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Pèlerine féminine | Romantisme–Second Empire | manteaux | Féminin | NOUVEAU | — | P2 — Importante |
| Canzou (collerette à berthe) | Romantisme | accessoires | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Redingote cintrée romantique (homme) | Romantisme–Second Empire | manteaux | Masculin | VARIANTE À ÉTUDIER | Redingote masculine (Section C) | P2 — Importante |
| Gilet de dandy (façon romantique) | Romantisme (1830–1848) | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Pantalon à sous-pied | Romantisme (1820–1850) | pantalons | Masculin | NOUVEAU | — | P2 — Importante |
| Blouse ouvrière (blouse bleue) | XIXe siècle | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Lorgnon et face-à-main | Romantisme–Belle Époque | accessoires | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Gants glacés longs | XIXe siècle | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Chapeau de paille / capeline romantique | Romantisme | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Robe de deuil (en crêpe noir) | XIXe siècle | robes | Féminin | NOUVEAU | — | P2 — Importante |

### Section G — Second Empire & Crinoline (`PER_XIX_CRINOLINE`, 1840–1870)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Crinoline cage | Second Empire (1856–1868) | structures | Féminin | EXISTANT | `GAR_CRINOLINE` | — |
| Robe de bal à crinoline | Second Empire | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe princesse | Second Empire–Belle Époque | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Zouave (veste boléro à la zouave) | Second Empire (vers 1858–1865) | vestes | Féminin | NOUVEAU | — | P2 — Importante |
| Burnous / manteau opéra | Second Empire | manteaux | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Chemise Garibaldi | Second Empire (1860–1868) | corsages | Féminin | NOUVEAU | — | P2 — Importante |
| Costume trois-pièces masculin | Second Empire–XXe | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Jaquette (habit du matin masculin) | Second Empire–Belle Époque | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Paletot / pardessus masculin | Second Empire–XXe | manteaux | Masculin | NOUVEAU | — | P2 — Importante |
| Pantalon masculin droit (XIXe) | Second Empire–Belle Époque | pantalons | Masculin | NOUVEAU | — | P2 — Importante |
| Pantalette / culotte fendue | XIXe siècle | sous-vetements | Féminin | NOUVEAU | — | P1 — Critique |
| Chemise de jour féminine (XIXe) | XIXe siècle | sous-vetements | Féminin | NOUVEAU | — | P2 — Importante |
| Chapeau melon | Second Empire–Années 1930 | coiffures | Masculin | NOUVEAU | — | P1 — Critique |
| Canotier | Fin XIXe–Années 1920 | coiffures | Mixte | NOUVEAU | — | P1 — Critique |
| Bottines à boutons / à élastiques | Second Empire–Belle Époque | chaussures | Mixte | NOUVEAU | — | P1 — Critique |
| Bottines lacées (fin XIXe) | Fin XIXe | chaussures | Féminin | DOUBLON | Voir Section E (Bottines lacées) | — |
| Ombrelle de soie / en-tout-cas | Second Empire–Belle Époque | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Costume de bain en laine (XIXe) | Second Empire–Belle Époque | robes | Mixte | NOUVEAU | — | P1 — Critique |
| Costume marin pour enfant | Second Empire–Début XXe | vestes | Enfant | NOUVEAU | — | P2 — Importante |
| Tablier de travail / blouse ménagère | XIXe–début XXe | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Smoking masculin (veste d’intérieur / dîner) | Fin XIXe (vers 1865–1900) | vestes | Masculin | NOUVEAU | — | P1 — Critique |

### Section H — Tournure & IIIe République (`PER_XIX_TOURNURE`, 1870–1890) & Fin de Siècle (`PER_XIX_FIN_SIECLE`, 1890–1900)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Tournure / faux-cul | Tournure (1869–1889) | structures | Féminin | EXISTANT | `GAR_TOURNURE` | — |
| Tea-gown / robe d’intérieur | Tournure–Belle Époque | robes | Féminin | EXISTANT | `GAR_TEA_GOWN` | — |
| Tailleur féminin | Fin XIXe à nos jours | vestes | Féminin | EXISTANT | `GAR_TAILLEUR_FEMININ` | — |
| Costume de cycliste féminin | Fin XIXe (1892–1905) | pantalons | Féminin | EXISTANT | `GAR_COSTUME_CYCLISTE` | — |
| Robe de visite (tournure) | Tournure (1870–1889) | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Robe de promenade (tournure / fin de siècle) | Fin XIXe | robes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Corsage à basques / cuirasse | Tournure (1875–1885) | corsages | Féminin | NOUVEAU | — | P2 — Importante |
| Corsage lingerie / chemisier Gibson | Fin XIXe–Belle Époque | corsages | Féminin | NOUVEAU | — | P1 — Critique |
| Robe esthétique / réforme (dress reform) | Fin XIXe | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Jupe cloche / trompette | Fin XIXe–Belle Époque | jupes | Féminin | NOUVEAU | — | P2 — Importante |
| Cache-corset | Fin XIXe–Début XXe | sous-vetements | Féminin | NOUVEAU | — | P2 — Importante |
| Combinaison-culotte (union suit) | Fin XIXe–Début XXe | sous-vetements | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Macfarlane / cape Inverness | Fin XIXe | manteaux | Masculin | NOUVEAU | — | P3 — Complémentaire |
| Capote / bibi (fin XIXe) | Tournure–Fin XIXe | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Canotier (version féminine fin XIXe) | Fin XIXe | coiffures | Féminin | DOUBLON | Voir Section G (Canotier) | — |
| Boa de plumes | Fin XIXe–Belle Époque | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Bas de soie brodés (fin XIXe) | Fin XIXe–Belle Époque | sous-vetements | Féminin | DOUBLON | Voir Section B (Bas de soie) | — |
| Escarpins à bride (Charles IX / Mary Jane) | Fin XIXe–Années 1920 | chaussures | Enfant / Féminin | NOUVEAU | — | P2 — Importante |
| Casquette ouvrière / gavroche | Fin XIXe–Début XXe | coiffures | Masculin | NOUVEAU | — | P1 — Critique |
| Bleus de travail (cottes et salopettes) | Fin XIXe–XXe | pantalons | Mixte | NOUVEAU | — | P1 — Critique |

### Section I — Belle Époque (`PER_XX_1900_1910`, 1900–1910)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Robe Belle Époque (ligne en S) | Belle Époque (1900–1908) | robes | Féminin | EXISTANT | `GAR_ROBE_BELLE_EPOQUE` | — |
| Corset droit devant (ligne en S) | Belle Époque (1900–1908) | corsets | Féminin | À ENRICHIR | `GAR_CORSET` | P2 — Importante |
| Robe Delphos (plissé Fortuny) | Belle Époque–Années 1930 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe Directoire / taille haute (Poiret) | 1906–1912 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Chapeau géant Belle Époque | 1900–1914 | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Écharpe et voilette d’automobiliste | 1900–1914 | accessoires | Mixte | NOUVEAU | — | P2 — Importante |
| Manteau cache-poussière (automobile) | 1900–1914 | manteaux | Mixte | NOUVEAU | — | P2 — Importante |
| Aigrette et parure de plumes | Belle Époque | coiffures | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Sac aumônière / pochette perlée | Belle Époque–Années 1920 | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Costume de plage féminin (1900–1910) | Belle Époque | robes | Féminin | VARIANTE À ÉTUDIER | Costume de bain en laine (Section G) | P3 — Complémentaire |
| Escarpins Richelieu (Louis XV) | Belle Époque | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Chaussures Derby / Richelieu homme | Début XXe à nos jours | chaussures | Masculin | NOUVEAU | — | P1 — Critique |
| Jaquette et complet de ville 1900 | Belle Époque | vestes | Masculin | VARIANTE À ÉTUDIER | Costume trois-pièces (Section G) | P3 — Complémentaire |

### Section J — Transition & Grande Guerre (`PER_XX_1910_1920`, 1910–1920)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Jupe-culotte (scandale Poiret 1911) | 1911–Années 1930 | pantalons | Féminin | EXISTANT | `GAR_JUPE_CULOTTE` | — |
| Jupe entravée (hobble skirt) | 1910–1914 | jupes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe abat-jour (lampshade) | 1913–1914 | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Robe tonneau (1914–1917) | Grande Guerre | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Soutien-gorge moderne (premiers modèles brevetés) | Début XXe (1907–1920) | sous-vetements | Féminin | NOUVEAU | — | P1 — Critique |
| Trench-coat | Grande Guerre (1914–1918) à nos jours | manteaux | Mixte | NOUVEAU | — | P1 — Critique |
| Uniforme bleu horizon (poilu) | 1915–1918 | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Marinière | XIXe–XXe (reprise Chanel ~1917) | corsages | Mixte | NOUVEAU | — | P1 — Critique |
| Robe et tailleur en jersey (Chanel) | 1916–1920 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Tenue d’infirmière / de travail féminine (1914–1918) | Grande Guerre | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Guêtres militaires / civiles | Fin XIXe–Années 1920 | chaussures | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Manteau cape militaire | 1914–1918 | manteaux | Mixte | NOUVEAU | — | P3 — Complémentaire |

### Section K — Années Folles & Garçonne (`PER_XX_1920_1930`, 1920–1930)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Robe garçonne | Années 1920 | robes | Féminin | EXISTANT | `GAR_ROBE_GARCONNE` | — |
| Robe charleston | Années 1920 | robes | Féminin | EXISTANT | `GAR_ROBE_CHARLESTON` | — |
| Robe tubulaire | Années 1920 | robes | Féminin | DOUBLON | `GAR_ROBE_GARCONNE` | — |
| Robe à taille basse | Années 1920 | robes | Féminin | DOUBLON | `GAR_ROBE_GARCONNE` | — |
| Robe du soir à franges | Années 1920 | robes | Féminin | DOUBLON | `GAR_ROBE_CHARLESTON` | — |
| Petite robe noire (1926) | 1926 à nos jours | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe de style (Lanvin) | Années 1920 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Chapeau cloche | Années 1920 | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Bandeau de perles / aigrette Art déco | Années 1920 | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Pyjama de plage | Fin Années 1920–1930 | pantalons | Féminin | NOUVEAU | — | P1 — Critique |
| Maillot de bain tricoté (Patou / Chanel) | Années 1920 | sous-vetements | Mixte | NOUVEAU | — | P2 — Importante |
| Tenue de tennis (Suzanne Lenglen / Patou) | Années 1920 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Gaine élastique (remplaçant le corset) | Années 1920–1960 | sous-vetements | Féminin | NOUVEAU | — | P1 — Critique |
| Bande-poitrine (flattening bandeau) | Années 1920 | sous-vetements | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Manteau fourrure / pelisse Art déco | Années 1920 | manteaux | Féminin | NOUVEAU | — | P2 — Importante |
| Smoking masculin Années Folles | Années 1920 | vestes | Masculin | VARIANTE À ÉTUDIER | Smoking masculin (Section G) | P2 — Importante |
| Pantalon Oxford bag / large homme | Années 1920–1930 | pantalons | Masculin | NOUVEAU | — | P2 — Importante |
| Plus-fours (golf) | Années 1920–1930 | pantalons | Masculin | NOUVEAU | — | P3 — Complémentaire |
| Escarpins à bride en T (T-strap) | Années 1920 | chaussures | Féminin | NOUVEAU | — | P1 — Critique |
| Pochette Art déco / minaudière | Années 1920–1930 | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Sautoir de perles | Années 1920 | accessoires | Féminin | NOUVEAU | — | P2 — Importante |

### Section L — Années 1930 : Coupe en Biais & Glamour (`PER_XX_1930_1940`, 1930–1940)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Robe en biais | Années 1930 | robes | Féminin | EXISTANT | `GAR_ROBE_EN_BIAIS` | — |
| Tailleur féminin des années 1930 | Années 1930 | vestes | Féminin | À ENRICHIR | `GAR_TAILLEUR_FEMININ` | P2 — Importante |
| Robe portefeuille précoce (Schiaparelli / 1930s) | Années 1930 | robes | Féminin | VARIANTE À ÉTUDIER | `GAR_ROBE_PORTEFEUILLE` | P3 — Complémentaire |
| Robe drapée antique (Madame Grès) | Années 1930–1960 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Tailleur à épaules carrées (Schiaparelli) | Années 1930 | vestes | Féminin | NOUVEAU | — | P2 — Importante |
| Pull-over trompe-l’œil (Schiaparelli) | Fin 1920–1930 | corsages | Féminin | NOUVEAU | — | P2 — Importante |
| Chapeau-chaussure / chapeau surréaliste | Années 1930 | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Béret basque (usage populaire et mode) | Années 1930–1950 | coiffures | Mixte | NOUVEAU | — | P1 — Critique |
| Chapeau fédora / borsalino | Années 1930–1950 | coiffures | Masculin | NOUVEAU | — | P1 — Critique |
| Costume croisé masculin années 1930 | Années 1930 | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Short de loisir (congés payés 1936) | 1936–1940 | pantalons | Mixte | NOUVEAU | — | P1 — Critique |
| Combinaison de ski (premières versions mode) | Années 1930–1970 | pantalons | Mixte | NOUVEAU | — | P2 — Importante |
| Pantalon palazzo / pantalon de yachting | Années 1930–1970 | pantalons | Féminin | NOUVEAU | — | P2 — Importante |
| Veste / blouson en cuir (aviateur) | Années 1930–1950 | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Chaussures compensées (Ferragamo / Paris) | Fin Années 1930–1940 | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Gants courts de jour | Années 1930–1950 | accessoires | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Lunettes de soleil (essor 1930s) | Années 1930 à nos jours | accessoires | Mixte | NOUVEAU | — | P2 — Importante |
| Polo Lacoste (1933) | 1933 à nos jours | corsages | Mixte | NOUVEAU | — | P1 — Critique |

### Section M — Années 1940 : Restrictions & New Look (`PER_XX_1940_1950`, 1940–1950)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Silhouette New Look (Tailleur Bar) | 1947–1957 | robes | Féminin | EXISTANT | `GAR_NEW_LOOK` | — |
| Robe corolle | 1947–1957 | robes | Féminin | DOUBLON | `GAR_NEW_LOOK` | — |
| Tailleur utilitaire de guerre (rationnement) | 1940–1945 | vestes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe-tablier / robe de restriction | 1940–1945 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Turban drapé de guerre | 1940–1946 | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Semelles de bois / liège (restrictions) | 1940–1945 | chaussures | Féminin | NOUVEAU | — | P1 — Critique |
| Guêpière (Marcel Rochas, 1946) | 1946–1958 | corsets | Féminin | NOUVEAU | — | P1 — Critique |
| Bas Nylon (et traits au crayon) | 1940–1960 | sous-vetements | Féminin | NOUVEAU | — | P1 — Critique |
| Costume zazou | 1940–1944 | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Pantalon féminin de guerre (travail et vélo) | 1940–1945 | pantalons | Féminin | NOUVEAU | — | P2 — Importante |
| Bikini (Louis Réard, Paris 1946) | 1946 à nos jours | sous-vetements | Féminin | NOUVEAU | — | P1 — Critique |
| Chapeau bibi / capeline New Look | 1947–1955 | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Sac à main structuré (année 1940–1950) | 1940–1959 | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Gants courts (années 1940) | Années 1940 | accessoires | Féminin | DOUBLON | Voir Section L (Gants courts de jour) | — |
| Manteau cape swing / manteau ample | Fin 1940–1950 | manteaux | Féminin | NOUVEAU | — | P2 — Importante |

### Section N — Années 1950 : Âge d’Or de la Haute Couture (`PER_XX_1950_1960`, 1950–1960)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Robe fourreau | 1950–1968 | robes | Féminin | EXISTANT | `GAR_ROBE_FOURREAU` | — |
| Robe trapèze | 1958–1968 | robes | Féminin | EXISTANT | `GAR_ROBE_TRAPEZE` | — |
| Robe trapèze précoce (1958) | 1958 | robes | Féminin | DOUBLON | `GAR_ROBE_TRAPEZE` | — |
| Tailleur Chanel (veste en tweed gansée) | 1954 à nos jours | vestes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe-sac (Balenciaga / Givenchy, 1957) | 1957–1959 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe baby-doll (Balenciaga) | 1957–1960 | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Jupe crayon | 1950 à nos jours | jupes | Féminin | NOUVEAU | — | P1 — Critique |
| Jupe circulaire / jupe à godets (jupon tulle) | 1950–1959 | jupes | Féminin | NOUVEAU | — | P1 — Critique |
| Veste baloon / manteau cocon (Balenciaga) | 1950–1958 | manteaux | Féminin | NOUVEAU | — | P2 — Importante |
| Escarpin talon aiguille (stiletto, Roger Vivier) | 1954 à nos jours | chaussures | Féminin | NOUVEAU | — | P1 — Critique |
| Escarpin bicolore (Chanel, 1957) | 1957 à nos jours | chaussures | Féminin | NOUVEAU | — | P1 — Critique |
| Ballerine (Repetto, 1956) | 1956 à nos jours | chaussures | Féminin | NOUVEAU | — | P1 — Critique |
| Sac 2.55 (Chanel, 1955) | 1955 à nos jours | accessoires | Féminin | NOUVEAU | — | P1 — Critique |
| Sac Kelly (Hermès, popularisé 1956) | 1956 à nos jours | accessoires | Féminin | NOUVEAU | — | P1 — Critique |
| Carré de soie (Hermès) | 1937–1960 à nos jours | accessoires | Féminin | NOUVEAU | — | P1 — Critique |
| Pull col roulé noir (Saint-Germain-des-Prés) | Années 1950–1960 | corsages | Mixte | NOUVEAU | — | P1 — Critique |
| Blouson Perfecto / blouson noir | Années 1950–1960 | vestes | Mixte | NOUVEAU | — | P1 — Critique |
| Pantalon cigarette / corsaire (capri) | Années 1950–1960 | pantalons | Féminin | NOUVEAU | — | P1 — Critique |
| Duffle-coat | Années 1950–1960 | manteaux | Mixte | NOUVEAU | — | P2 — Importante |
| Jean denim (diffusion en France 1950s) | Années 1950 à nos jours | pantalons | Mixte | NOUVEAU | — | P1 — Critique |
| Soutien-gorge obus (bullet bra) | Années 1950 | sous-vetements | Féminin | NOUVEAU | — | P2 — Importante |
| Ceinture large cintrée (années 1950) | Années 1950 | accessoires | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Chapeau tambourin (pillbox) | Fin 1950–Début 1960 | coiffures | Féminin | NOUVEAU | — | P2 — Importante |
| Cardigan twin-set | Années 1950 | corsages | Féminin | NOUVEAU | — | P3 — Complémentaire |

### Section O — Années 1960 : Mini-Jupe, Espace & Pop (`PER_XX_1960_1970`, 1960–1970)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Mini-jupe | 1962 à nos jours | jupes | Féminin | EXISTANT | `GAR_MINI_JUPE` | — |
| Smoking féminin (YSL, 1966) | 1966 à nos jours | vestes | Féminin | EXISTANT | `GAR_SMOKING_FEMININ` | — |
| Robe géométrique (Mondrian / Courrèges) | Années 1960 | robes | Féminin | VARIANTE À ÉTUDIER | `GAR_ROBE_TRAPEZE`, `GAR_MINI_JUPE` | P2 — Importante |
| Robe en disques de plastique / métal (Paco Rabanne) | 1966–1969 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Saharienne (YSL, 1968) | 1968 à nos jours | vestes | Mixte | NOUVEAU | — | P1 — Critique |
| Combinaison Cosmonaute / spatiale (Courrèges / Cardin) | 1964–1969 | pantalons | Mixte | NOUVEAU | — | P1 — Critique |
| Bottes go-go blanches (Courrèges) | 1964–1969 | chaussures | Féminin | NOUVEAU | — | P1 — Critique |
| Cuissardes (Roger Vivier / YSL) | Fin Années 1960 | chaussures | Féminin | NOUVEAU | — | P2 — Importante |
| Collant en nylon (essor 1960s) | Années 1960 à nos jours | sous-vetements | Féminin | NOUVEAU | — | P1 — Critique |
| Caban (YSL 1962 & origine marine) | 1962 à nos jours | manteaux | Mixte | NOUVEAU | — | P1 — Critique |
| Costume Nehru / col Mao (Cardin) | Années 1960 | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Casque / bonnet d’aviateur futuriste | 1964–1969 | coiffures | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Lunettes de soleil oversize / géométriques | Années 1960–1970 | accessoires | Mixte | NOUVEAU | — | P2 — Importante |
| Robe-chignon / robe en vinyle | Années 1960 | robes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Ceinture large (chaîne / métal 1960s) | Années 1960 | accessoires | Féminin | DOUBLON | Voir Section N (Ceinture large cintrée) | — |
| K-Way (1965, France) | 1965 à nos jours | manteaux | Mixte | NOUVEAU | — | P2 — Importante |

### Section P — Années 1970 : Bohème, Denim & Diversité (`PER_XX_1970_1980`, 1970–1980)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Pantalon pattes d’éléphant (flare) | 1968–1978 (revivals) | pantalons | Féminin | EXISTANT | `GAR_PANTALON_PATTE_ELEPHANT` | — |
| Robe portefeuille | 1974 à nos jours | robes | Féminin | EXISTANT | `GAR_ROBE_PORTEFEUILLE` | — |
| Robe paysanne / bohème (YSL « Opéra-Ballets russes ») | Années 1970 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Maille rayée et couture à l’envers (Sonia Rykiel) | Années 1970 | corsages | Féminin | NOUVEAU | — | P1 — Critique |
| Combinaison pantalon (disco / utilitaire) | Années 1970 | pantalons | Mixte | NOUVEAU | — | P2 — Importante |
| Pantalon palazzo (années 1970) | Années 1970 | pantalons | Féminin | DOUBLON | Voir Section L (Pantalon palazzo) | — |
| Combinaison de ski (essor démocratisation 1970s) | Années 1970 | pantalons | Mixte | DOUBLON | Voir Section L (Combinaison de ski) | — |
| Salopette en denim | Années 1970 | pantalons | Mixte | NOUVEAU | — | P2 — Importante |
| Doudoune (essor montagne et ville) | Années 1970–1980 | manteaux | Mixte | NOUVEAU | — | P1 — Critique |
| Chaussures à semelle compensée disco / sabots | Années 1970 | chaussures | Mixte | NOUVEAU | — | P2 — Importante |
| Costume disco blanc / polyester | Fin Années 1970 | vestes | Masculin | NOUVEAU | — | P2 — Importante |
| Lingerie structurée à armatures colorées (Chantal Thomass) | Fin 1970–1990 | sous-vetements | Féminin | NOUVEAU | — | P2 — Importante |
| Blouson en jean | Années 1970–1980 | vestes | Mixte | NOUVEAU | — | P2 — Importante |
| Lunettes oversize (années 1970) | Années 1970 | accessoires | Mixte | DOUBLON | Voir Section O (Lunettes oversize) | — |
| Ceinture large (cuir 1970s) | Années 1970 | accessoires | Mixte | DOUBLON | Voir Section N (Ceinture large) | — |
| Tunique hippie brodée | Années 1970 | corsages | Mixte | NOUVEAU | — | P2 — Importante |

### Section Q — Années 1980 : Power Dressing & Créateurs Stars (`PER_XX_1980_1990`, 1980–1990)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Tailleur Power Dressing (années 1980) | 1980–1989 | vestes | Féminin | EXISTANT | `GAR_TAILLEUR_ANNEES_80` | — |
| Veste à épaulettes | Années 1980 | vestes | Féminin | DOUBLON | `GAR_TAILLEUR_ANNEES_80` | — |
| Costume à épaules larges (masculin) | Années 1980 | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Robe bandage / bodycon (Alaïa) | Années 1980–1990 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Robe-pouf (Christian Lacroix, 1987) | Fin Années 1980 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Bustier conique (Jean Paul Gaultier) | 1984–1990 | corsets | Féminin | NOUVEAU | — | P1 — Critique |
| Jupe pour homme (Jean Paul Gaultier, 1985) | 1985 | jupes | Masculin | NOUVEAU | — | P1 — Critique |
| Robe asymétrique (années 1980) | Années 1980 | robes | Féminin | NOUVEAU | — | P2 — Importante |
| Justaucorps / legging d’aérobic | Années 1980 | sous-vetements | Féminin | NOUVEAU | — | P1 — Critique |
| Survêtement de sport / jogging | Années 1980 à nos jours | pantalons | Mixte | NOUVEAU | — | P1 — Critique |
| Jean délavé / stonewashed | Années 1980 | pantalons | Mixte | NOUVEAU | — | P2 — Importante |
| Veste en cuir oversize (Montana / Mugler) | Années 1980 | vestes | Mixte | VARIANTE À ÉTUDIER | Veste / blouson en cuir (Section L) | P2 — Importante |
| Trench en vinyle / latex | Années 1980–1990 | manteaux | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Baskets / sneakers (essor urbain 1980s) | Années 1980 à nos jours | chaussures | Mixte | NOUVEAU | — | P1 — Critique |
| Escarpin à semelle rouge (Louboutin, 1992–1993) | Début 1990 à nos jours | chaussures | Féminin | NOUVEAU | — | P1 — Critique |
| Sac Birkin (Hermès, 1984) | 1984 à nos jours | accessoires | Féminin | NOUVEAU | — | P1 — Critique |

### Section R — Années 1990 : Minimalisme & Déconstruction (`PER_XX_1990_2000`, 1990–2000)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Bottine Tabi (Martin Margiela, 1988–1990s) | 1988–Années 1990 | chaussures | Mixte | NOUVEAU | — | P1 — Critique |
| Veste déconstruite (Margiela) | Années 1990 | vestes | Mixte | NOUVEAU | — | P1 — Critique |
| Robe nuisette (slip dress) | Années 1990 | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Chemise blanche oversize minimaliste | Années 1990 | corsages | Mixte | NOUVEAU | — | P2 — Importante |
| Jean baggy (féminin et masculin) | Années 1990 | pantalons | Mixte | NOUVEAU | — | P1 — Critique |
| Pantalon cargo | Années 1990–2000 | pantalons | Mixte | NOUVEAU | — | P1 — Critique |
| Sweat-shirt à capuche (hoodie) | Années 1990 à nos jours | corsages | Mixte | NOUVEAU | — | P1 — Critique |
| Plissé thermique (Pleats Please, Miyake, 1993) | 1993 à nos jours | robes | Mixte | NOUVEAU | — | P1 — Critique |
| Sac Baguette / sac baguette-épaule | Fin Années 1990–2000 | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Choker / ras-de-cou tatouage ou velours | Années 1990 | accessoires | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Robe asymétrique (années 1990) | Années 1990 | robes | Féminin | DOUBLON | Voir Section Q (Robe asymétrique) | — |
| Chemise à carreaux grunge | Années 1990 | corsages | Mixte | NOUVEAU | — | P2 — Importante |

### Section S — XXIe siècle : Années 2000, 2010 et 2020 (`PER_XXI_2000_2010`, `PER_XXI_2010_2020`, `PER_XXI_2020_PRESENT`)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Jean taille basse (Y2K) | Années 2000 | pantalons | Féminin | NOUVEAU | — | P1 — Critique |
| Survêtement en velours (Y2K) | Années 2000 | pantalons | Féminin | NOUVEAU | — | P2 — Importante |
| Robe sur jean (superposition 2000s) | Années 2000 | robes | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Costume slim (Hedi Slimane, Dior Homme) | 2000–2010 | vestes | Masculin | NOUVEAU | — | P1 — Critique |
| Jean skinny | 2004–2015 | pantalons | Mixte | NOUVEAU | — | P1 — Critique |
| Pantalon cargo (revival 2000s) | Années 2000 | pantalons | Mixte | DOUBLON | Voir Section R (Pantalon cargo) | — |
| Robe-bandeau / top dos nu (Y2K) | Années 2000 | corsages | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Jean Mom / taille haute | Années 2010–2020 | pantalons | Féminin | NOUVEAU | — | P2 — Importante |
| Streetwear de luxe (hoodie couture / doudoune oversize) | Années 2010 | manteaux | Mixte | NOUVEAU | — | P1 — Critique |
| Baskets massives (« dad shoes ») | Fin Années 2010 | chaussures | Mixte | NOUVEAU | — | P2 — Importante |
| Combinaison à motif croissant (Marine Serre) | Fin 2010–2020 | sous-vetements | Mixte | NOUVEAU | — | P1 — Critique |
| Mini-sac iconique (Le Chiquito, Jacquemus) | 2017–2020s | accessoires | Féminin | NOUVEAU | — | P1 — Critique |
| Pièce upcyclée / patchwork haute couture | Années 2020 | robes | Mixte | NOUVEAU | — | P1 — Critique |
| Athleisure (legging et brassière de ville) | Années 2010–2020 | pantalons | Mixte | NOUVEAU | — | P2 — Importante |
| Costume fluide non genré | Années 2020 | vestes | Mixte | NOUVEAU | — | P1 — Critique |
| Pantalon large contemporain (wide-leg) | Années 2020 | pantalons | Mixte | NOUVEAU | — | P2 — Importante |
| Pantalon cargo contemporain (revival 2020s) | Années 2020 | pantalons | Mixte | DOUBLON | Voir Section R (Pantalon cargo) | — |

### Section T — Catégories transversales sous-représentées (régionaux, professionnels, militaires, populaires, enfants, parures)

| Nom proposé | Période | Catégorie | Public | Statut | Fiche existante correspondante | Priorité provisoire |
| --- | --- | --- | --- | --- | --- | --- |
| Coiffe bigoudène (Bretagne) | XIXe–XXe | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Costume d’Arlésienne (Provence) | XVIIIe–XXe | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Coiffe alsacienne (grand nœud) | XIXe–XXe | coiffures | Féminin | NOUVEAU | — | P1 — Critique |
| Costume traditionnel basque (béret, espadrilles) | XIXe–XXe | accessoires | Mixte | NOUVEAU | — | P2 — Importante |
| Espadrilles (Pays basque / Roussillon) | XIXe–XXIe | chaussures | Mixte | NOUVEAU | — | P2 — Importante |
| Charentaises (pantoufle patrimoniale) | XVIIe–XXIe | chaussures | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Veste de cuisinier / toque blanche | XIXe–XXIe | vestes | Mixte | NOUVEAU | — | P2 — Importante |
| Blouse blanche (médecine / laboratoire) | Fin XIXe–XXIe | vestes | Mixte | NOUVEAU | — | P2 — Importante |
| Robe d’avocat / magistrat | XIXe–XXIe | robes | Mixte | NOUVEAU | — | P2 — Importante |
| Tablier de boucher / artisan / forgeron | XIXe–XXIe | accessoires | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Képi (militaire et administration) | XIXe–XXe | coiffures | Mixte | NOUVEAU | — | P2 — Importante |
| Vareuse de marin / bonnet à pompon rouge | XIXe–XXe | vestes | Mixte | NOUVEAU | — | P2 — Importante |
| Tablier d’écolier (blouse scolaire) | Fin XIXe–XXe | vestes | Enfant | NOUVEAU | — | P1 — Critique |
| Barboteuse / robe de baptême | XIXe–XXe | robes | Enfant | NOUVEAU | — | P2 — Importante |
| Culotte courte (garçon) | Fin XIXe–Années 1960 | pantalons | Enfant | NOUVEAU | — | P2 — Importante |
| Robe de mariée blanche (diffusion XIXe–XXIe) | 1840 à nos jours | robes | Féminin | NOUVEAU | — | P1 — Critique |
| Parure de diamants / rivière / broche camée | XVIIIe–XXe | accessoires | Féminin | NOUVEAU | — | P2 — Importante |
| Montre de gousset / bracelet-montre | XVIIIe–XXe | accessoires | Mixte | NOUVEAU | — | P3 — Complémentaire |
| Maillot de corps / tricot de peau (marcel) | XXe | sous-vetements | Mixte | NOUVEAU | — | P2 — Importante |
| Corset de grossesse / bandeau | XIXe–début XXe | corsets | Féminin | NOUVEAU | — | P3 — Complémentaire |
| Robe-tablier provençale / indienne (Toiles de Jouy / Marseille) | XVIIIe–XIXe | robes | Féminin | NOUVEAU | — | P2 — Importante |

---

## Partie C — Créateurs, maisons de couture et métiers de la mode

> **Règle d’audit** : Les **35 créateurs déjà présents** dans `src/data/designers.ts` sont listés en Partie A.6 et ne sont pas dupliqués ci-dessous. Tous les candidats ci-dessous sont absents du tableau `HISTORICAL_DESIGNERS` (`NOUVEAU`), même lorsque certains sont déjà **cités en prose** dans les fiches existantes (indication explicite `Cité dans : P/G/D` = nombre de fiches périodes / vêtements / créateurs mentionnant ce nom).  
> **Précision historique** : Les dates et statuts comportant la mention `(à vérifier)` devront être confirmés sur source institutionnelle avant rédaction de la fiche en Phase 2.

### C.1. Pionniers, grandes maisons historiques et couturiers du XIXe à la mi-XXe siècle

| Nom | Période | Domaine | Statut | Importance historique | Priorité provisoire |
| --- | --- | --- | --- | --- | --- |
| Jacques Doucet | Fin XIXe–Années 1920 | Couture / Mécénat | NOUVEAU | Maître de la Belle Époque, formateur de Poiret et Vionnet. Cité dans : 2 P, 2 G, 2 D. | P1 — Critique |
| Callot Sœurs | 1895–1937 | Couture | NOUVEAU | Maison célèbre pour les dentelles, mousselines et drapiés ; Vionnet y fit ses classes. Cité dans : 1 D. | P1 — Critique |
| Redfern (John Redfern) | Fin XIXe–Début XXe | Couture / Tailleur | NOUVEAU | Maison britannique avec salon parisien majeur, pionnière du tailleur féminin. Cité dans : 1 G. | P1 — Critique |
| Maison Chéruit (Louise Chéruit) | 1906–1935 | Couture | NOUVEAU | Première couturière dirigeant une maison place Vendôme ; référence du début XXe. | P2 — Importante |
| Boué Sœurs | 1899–1957 | Couture / Lingerie | NOUVEAU | Spécialistes des robes de lingerie et broderies fines. | P3 — Complémentaire |
| Marguerite Rouff (Maison Rouff) | Fin XIXe–Milieu XXe | Couture | NOUVEAU | Maison parisienne active dans la mode sportive et la couture (dates à vérifier). | P3 — Complémentaire |
| Mariano Fortuny | Début XXe (1907–1949) | Création textile / Robes | NOUVEAU | Créateur espagnol établi à Venise, diffusé à Paris ; inventeur du plissé Delphos. Cité dans : 1 G. | P1 — Critique |
| Edward Molyneux | 1919–1950 | Couture | NOUVEAU | Couturier britannique établi à Paris, pilier du minimalisme chic de l’entre-deux-guerres. Cité dans : 1 D. | P2 — Importante |
| Lucien Lelong | 1918–1948 | Couture / Direction syndicale | NOUVEAU | Président de la Chambre Syndicale sous l’Occupation, sauveteur de la couture parisienne. Cité dans : 2 P, 3 D. | P1 — Critique |
| Marcel Rochas | 1925–1953 | Couture / Corseterie | NOUVEAU | Inventeur de la guêpière et des jupes à poches ; figure des années 1930–1940. Cité dans : 1 P. | P1 — Critique |
| Nina Ricci | 1932–1970 (maison active) | Couture | NOUVEAU | Couturière italienne fondatrice d’une maison française emblématique du drapé féminin. | P1 — Critique |
| Robert Piguet | 1933–1951 | Couture | NOUVEAU | Mentor de Christian Dior, Hubert de Givenchy et Pierre Balmain. Cité dans : 2 D. | P1 — Critique |
| Mainbocher | 1929–1971 | Couture | NOUVEAU | Couturier américain établi à Paris (1929–1939), créateur du corset de taille guêpe de fin 1930s. | P3 — Complémentaire |
| Augustabernard | 1923–1934 | Couture | NOUVEAU | Spécialiste de la coupe en biais et des robes de soirée épurées en crêpe blanc (dates précises à vérifier). | P3 — Complémentaire |
| Jacques Fath | 1937–1954 | Couture | NOUVEAU | L’un des grands piliers du New Look et du glamour parisien d’après-guerre. Cité dans : 2 P, 1 G, 2 D. | P1 — Critique |
| Jacques Heim | 1925–1966 | Couture / Mode balnéaire | NOUVEAU | Pionnier de la fourrure moderne et du maillot deux-pièces (« Atome », 1946). | P2 — Importante |
| Jacques Griffe | 1942–1968 | Couture | NOUVEAU | Ancien élève de Madeleine Vionnet, maître du flou et du drapé. Cité dans : 2 D. | P2 — Importante |
| Jean Dessès | 1937–1970 | Couture | NOUVEAU | Couturier grec établi à Paris, célèbre pour ses mousselines drapées d’après-guerre. | P2 — Importante |
| Maggy Rouff | 1929–1948 (maison jusqu’en 1965) | Couture | NOUVEAU | Figure majeure de la couture parisienne des années 1930–1940 (à vérifier vs Marguerite Rouff). | P2 — Importante |

### C.2. Créateurs de la seconde moitié du XXe siècle et contemporains

| Nom | Période | Domaine | Statut | Importance historique | Priorité provisoire |
| --- | --- | --- | --- | --- | --- |
| Guy Laroche | 1957–1989 | Couture / Prêt-à-porter | NOUVEAU | Pionnier du prêt-à-porter de luxe et de la coupe sportive chic. | P2 — Importante |
| Marc Bohan | 1958–1989 (Dior 1961–1989) | Couture | NOUVEAU | Directeur artistique de Christian Dior pendant près de trois décennies. | P2 — Importante |
| Emanuel Ungaro | 1965–2004 | Couture / Prêt-à-porter | NOUVEAU | Élève de Balenciaga, maître des imprimés fleuris, drapés et couleurs vives des années 1980. | P2 — Importante |
| Louis Réard | 1946 | Mode balnéaire | NOUVEAU | Ingénieur automobile français, inventeur du nom et du modèle moderne du bikini (1946). | P2 — Importante |
| René Lacoste | 1933 | Mode sportive | NOUVEAU | Champion de tennis français, co-créateur de la chemise polo L.12.12 en petit piqué. | P2 — Importante |
| Hedi Slimane | 1996 à nos jours | Couture / Prêt-à-porter | NOUVEAU | Révolutionne la silhouette masculine chez Dior Homme puis marque Saint Laurent et Celine. Cité dans : 1 P. | P1 — Critique |
| Nicolas Ghesquière | 1997 à nos jours | Prêt-à-porter de luxe | NOUVEAU | Direction artistique de Balenciaga (1997–2012) puis Louis Vuitton (depuis 2013). | P1 — Critique |
| Phoebe Philo | 1997 à nos jours | Prêt-à-porter de luxe | NOUVEAU | Britannique, directrice artistique marquante de Chloé et Céline à Paris (minimalisme contemporain). | P1 — Critique |
| Olivier Rousteing | 2011 à nos jours | Prêt-à-porter / Couture | NOUVEAU | Directeur artistique de Balmain, figure du glamour médiatique et des réseaux sociaux. | P2 — Importante |
| Julien Dossena | 2013 à nos jours | Prêt-à-porter de luxe | NOUVEAU | Directeur artistique de Rabanne, actualisation de l’héritage métallique et artisanal. | P2 — Importante |
| Glenn Martens | 2013 à nos jours | Prêt-à-porter / Couture | NOUVEAU | Créateur belge basé à Paris (Y/Project, Diesel, Maison Margiela selon nomination à vérifier). Cité dans : 2 P. | P1 — Critique |
| Matthieu Blazy | 2021 à nos jours | Prêt-à-porter / Couture | NOUVEAU | Créateur franco-belge, figure contemporaine majeure des maisons parisiennes et milanaises (statut récent à vérifier). | P2 — Importante |
| Coperni (Sébastien Meyer & Arnaud Vaillant) | 2013 à nos jours | Prêt-à-porter / Tech-mode | NOUVEAU | Duo français incarnant l’innovation technologique et la communication virale parisienne. | P1 — Critique |
| Demna (Demna Gvasalia) | 2014 à nos jours | Prêt-à-porter / Streetwear | NOUVEAU | Fondateur de Vetements à Paris et DA de Balenciaga ; mutation streetwear de luxe années 2010–2020. | P1 — Critique |
| Guillaume Henry | 2009 à nos jours | Prêt-à-porter | NOUVEAU | Renouveau des maisons françaises Carven, Nina Ricci et Patou. | P3 — Complémentaire |
| Alexandre Mattiussi (AMI Paris) | 2011 à nos jours | Prêt-à-porter masculin/mixte | NOUVEAU | Nouvelle figure du vestiaire parisien masculin et unisexe contemporain. | P3 — Complémentaire |
| Bouchra Jarrar | 2010 à nos jours | Couture / Prêt-à-porter | NOUVEAU | Haute couture française épurée, ex-directrice artistique de Lanvin. | P3 — Complémentaire |
| Stéphane Rolland | 2007 à nos jours | Haute Couture | NOUVEAU | Couture sculpturale française inscrite au calendrier officiel FHCM. | P3 — Complémentaire |
| Alexis Mabille | 2005 à nos jours | Couture / Prêt-à-porter | NOUVEAU | Couture contemporaine et détournement du nœud papillon et du masculin-féminin. | P3 — Complémentaire |
| Ludovic de Saint Sernin | 2017 à nos jours | Prêt-à-porter | NOUVEAU | Représentant de la génération contemporaine de la mode fluide et sensuelle à Paris. | P3 — Complémentaire |
| Anthony Vaccarello | 2009 à nos jours | Prêt-à-porter de luxe | NOUVEAU | Créateur belgo-italien dirigeant la maison Saint Laurent depuis 2016. | P2 — Importante |
| Rick Owens | 1994 à nos jours (Paris dès 2003) | Prêt-à-porter | NOUVEAU | Créateur américain basé à Paris, figure majeure de l’avant-garde et de la silhouette drapée sombre. | P2 — Importante |

### C.3. Modistes, bottiers, chapeliers, maisons d’art, illustrateurs et photographes liés à la mode en France

| Nom | Période | Domaine | Statut | Importance historique | Priorité provisoire |
| --- | --- | --- | --- | --- | --- |
| Caroline Reboux | Fin XIXe–Début XXe | Modiste | NOUVEAU | « Reine des modistes » parisienne, inventrice de la voilette et mentor de nombreuses modistes. | P1 — Critique |
| Rose Valois | 1927–1970 | Modiste | NOUVEAU | Grande maison de chapellerie parisienne (années 1930–1950). | P3 — Complémentaire |
| Paulette (Pauline Adam de la Bruyère) | 1939–1986 | Modiste | NOUVEAU | Créatrice emblématique du turban de guerre et de la chapellerie couture parisienne. | P2 — Importante |
| Roger Vivier | 1937–1998 | Bottier / Chaussures | NOUVEAU | Créateur français des escarpins Dior et popularisateur du talon aiguille (1954). Cité dans : 1 P. | P1 — Critique |
| André Perugia | 1906–1977 | Bottier | NOUVEAU | Maître bottier français d’avant-garde (collaborations Poiret, Schiaparelli, Dior). | P2 — Importante |
| Raymond Massaro | 1929–2019 | Bottier d’art | NOUVEAU | Créateur de l’escarpin bicolore de Chanel (1957) ; maître d’art. | P2 — Importante |
| Christian Louboutin | 1991 à nos jours | Bottier / Chaussures | NOUVEAU | Créateur français de la semelle laquée rouge iconique (1992–1993). | P1 — Critique |
| Maison Lesage (Albert & François Lesage) | 1924 à nos jours | Broderie d’art | NOUVEAU | Fournisseur incontournable des broderies de la haute couture parisienne. | P1 — Critique |
| Maison Lemarié | 1880 à nos jours | Plumasserie / Fleurs | NOUVEAU | Atelier parisien de référence pour le travail des plumes et des camélias. | P2 — Importante |
| Maison Michel | 1936 à nos jours | Chapellerie / Modiste | NOUVEAU | Atelier parisien de chapeaux d’art, mémoire vivante de la modisterie française. | P2 — Importante |
| Thierry Hermès / Maison Hermès | 1837 à nos jours | Sellerie / Maroquinerie | NOUVEAU | Référence patrimoniale du carré de soie et des sacs Kelly et Birkin. | P1 — Critique |
| Louis Vuitton | 1854 à nos jours | Malletier / Maroquinerie | NOUVEAU | Pionnier de la malle moderne et pilier historique du luxe français. | P1 — Critique |
| Paul Iribe | Début XXe (1908–1935) | Illustrateur de mode | NOUVEAU | Auteur des *Robes de Paul Poiret* (1908), renouveau de l’illustration moderne. | P2 — Importante |
| Georges Lepape | 1911–1971 | Illustrateur de mode | NOUVEAU | Figure centrale de la *Gazette du Bon Ton* et du graphisme Art déco. | P2 — Importante |
| René Gruau | 1909–2004 | Illustrateur de mode | NOUVEAU | Illustrateur emblématique de Christian Dior, du New Look et de la presse parisienne. | P1 — Critique |
| Guy Bourdin | 1928–1991 | Photographe de mode | NOUVEAU | Photographe français majeur de *Vogue Paris*, esthétique surréaliste des années 1970–1980. | P2 — Importante |
| Man Ray | 1890–1976 | Photographe de mode | NOUVEAU | Photographe américain installé à Paris, renouvellement surréaliste de la photo de mode. | P2 — Importante |
| Jeanloup Sieff | 1933–2000 | Photographe de mode | NOUVEAU | Photographe français emblématique du noir et blanc de mode (1960–1990). | P3 — Complémentaire |
| Jacques-Henri Lartigue | Début XXe | Photographie documentaire | NOUVEAU | Témoin visuel irremplaçable de la Belle Époque parisienne (à évaluer : documentariste plutôt que mode). | P3 — Complémentaire |

> *Note hors périmètre créateurs* : **Henri Cartier-Bresson** (XXe siècle) n’est pas retenu comme candidat créateur de mode (à citer uniquement comme source documentaire le cas échéant).

---

## Partie D — Doublons, synonymes, variantes et réconciliations

### D.1. Doublons directs et synonymes à ne PAS créer en fiches séparées (`DOUBLON`)

| Terme candidat écarté | Fiche / Entrée canonique | Justification éditoriale |
| --- | --- | --- |
| `Robe battante` | `GAR_ROBE_VOLANTE` | Synonyme historique direct de la robe volante de la Régence (déjà explicité dans la `definition` de `GAR_ROBE_VOLANTE`). |
| `Robe de mousseline` | `GAR_ROBE_CHEMISE`, `GAR_ROBE_EMPIRE` | Désignation par la matière et non par une coupe autonome ; couverte par les deux fiches existantes. |
| `Robe tubulaire` (1920s) | `GAR_ROBE_GARCONNE` | Caractéristique géométrique de la silhouette garçonne déjà couverte. |
| `Robe à taille basse` (1920s) | `GAR_ROBE_GARCONNE` | Descriptif morphologique déjà inclus dans la fiche `GAR_ROBE_GARCONNE`. |
| `Robe du soir à franges` (1920s) | `GAR_ROBE_CHARLESTON` | Attribut décoratif emblématique déjà traité par `GAR_ROBE_CHARLESTON`. |
| `Robe corolle` | `GAR_NEW_LOOK` | Terme donné par Christian Dior à sa ligne de 1947, déjà traité dans `GAR_NEW_LOOK`. |
| `Robe trapèze précoce` (1958) | `GAR_ROBE_TRAPEZE` | Correspond exactement à la collection Printemps-Été 1958 d’Yves Saint Laurent chez Dior (`GAR_ROBE_TRAPEZE`). |
| `Veste à épaulettes` (1980s) | `GAR_TAILLEUR_ANNEES_80` | Couverte par la fiche *Tailleur Power Dressing (années 1980)*. |
| `Réticule (Directoire)` | Section C — `Réticule (balantine)` | Doublon inter-sections : une seule fiche doit couvrir le Directoire et le XIXe siècle. |
| `Mantelet (XIXe)` | Section C — `Mantelet féminin` | Doublon inter-sections : traiter l’évolution XVIIIe–XIXe dans une fiche unique. |
| `Bottines lacées (fin XIXe)` | Section E — `Bottines lacées (début XIXe)` | Doublon inter-sections : réunir dans une fiche évolutive XIXe–début XXe. |
| `Canotier (féminin fin XIXe)` | Section G — `Canotier` | Doublon inter-sections : un seul article mixte documentant les usages masculin et féminin. |
| `Bas de soie brodés (fin XIXe)` | Section B — `Bas de soie (XVIIe)` | Doublon inter-sections : traiter l’évolution technique de la bonneterie de soie du XVIIe au XIXe. |
| `Gants courts (années 1940)` | Section L — `Gants courts de jour` | Doublon inter-sections : fiche transversale 1930–1950. |
| `Ceinture large (1960s)` / `(1970s)` | Section N — `Ceinture large cintrée` | Doublons inter-sections : regrouper en une fiche transversale de l’accessoire (1950–1970). |
| `Pantalon palazzo (1970s)` | Section L — `Pantalon palazzo / de yachting` | Doublon inter-sections : documenter l’émergence (1930s) et l’apogée (1970s) ensemble. |
| `Combinaison de ski (1970s)` | Section L — `Combinaison de ski` | Doublon inter-sections : même typologie, évolution des matières entre 1930 et 1970. |
| `Lunettes oversize (1970s)` | Section O — `Lunettes oversize` | Doublon inter-sections : couvrir les décennies 1960–1970 dans une fiche unique. |
| `Robe asymétrique (1990s)` | Section Q — `Robe asymétrique (1980s)` | Doublon inter-sections : regrouper les coupes asymétriques contemporaines. |
| `Pantalon cargo (2000s)` / `(2020s)` | Section R — `Pantalon cargo` | Doublons inter-sections : une seule fiche documentant l’origine militaire, les années 1990 et les revivals Y2K/2020. |

### D.2. Fiches existantes à enrichir plutôt qu’à dupliquer (`À ENRICHIR`)

- `GAR_VERTUGADIN` : préciser la distinction chronologique et formelle entre vertugadin espagnol en cône et vertugadin français en tambour (et vérifier si une seconde fiche est justifiée).
- `GAR_CORPS_BALEINE` : renforcer le volet Renaissance (XVIe) et le rôle d’ancêtre technique du corset industriel.
- `GAR_FRAISE` : préciser explicitement l’usage mixte (femmes et hommes), en attendant un champ `public` structuré.
- `GAR_CORSET` : détailler la phase romantique (à soufflets) et la ligne en S de la Belle Époque (corset droit devant).
- `GAR_JUPON` : enrichir sur les jupons empesés/de crin du Romantisme et le juponnage tulle des années 1950.
- `GAR_TAILLEUR_FEMININ` : documenter explicitement l’évolution des années 1930 et le lien avec `Redfern` et `Chanel`.

### D.3. Variantes à étudier avant décision de scission (`VARIANTE À ÉTUDIER`)

- `Vertugadin en tambour (à la française)` vs `GAR_VERTUGADIN`.
- `Caraco` et `Pierrot` vs `GAR_CASAQUIN` (déjà distingués dans `GAR_CASAQUIN.constructionDetails`).
- `Robe à l’antique` et `Costume de Merveilleuse` et `Robe de cour impériale` vs `GAR_ROBE_EMPIRE`.
- `Habit habillé / de cour masculin` vs `Habit à la française`.
- `Redingote cintrée romantique (homme)` vs `Redingote masculine`.
- `Costume de plage féminin (1900–1910)` vs `Costume de bain en laine`.
- `Jaquette et complet de ville 1900` vs `Costume trois-pièces`.
- `Smoking masculin Années Folles` vs `Smoking masculin (XIXe)` — à garder **strictement distinct** de `GAR_SMOKING_FEMININ` (YSL, 1966).
- `Robe portefeuille précoce (1930s)` vs `GAR_ROBE_PORTEFEUILLE` (déjà évoquée dans `socialContext`).
- `Robe géométrique (1960s)` vs `GAR_ROBE_TRAPEZE` et `GAR_MINI_JUPE`.
- `Veste en cuir oversize (1980s)` vs `Veste / blouson en cuir`.

### D.4. Synonymes de recherche existants et manquants (`src/services/search.ts`)

`HISTORICAL_SYNONYMS` couvre actuellement **25 entrées** (`faux-cul`, `faux cul`, `cul de paris`, `watteau`, `plis watteau`, `lbd`, `petite robe noire`, `gibson`, `manche ballon`, `vertugale`, `verdugado`, `corps pique`, `baleines`, `cage`, `crinoline cage`, `tailleur bar`, `bar suit`, `power dressing`, `smoking`, `pattes d'eph`, `patte d elephant`, `mini`, `robe chemise`, `fourreau`, `paniers`).

Synonymes à envisager ultérieurement (hors Phase 1) : `robe battante → robe volante`, `chemise à la reine → robe-chemise`, `balantine → réticule`, `steinkerque → cravate`, `poke bonnet → capote cabriolet`, `tuyau de poêle → haut-de-forme`, `hobble skirt → jupe entravée`, `wrap dress → robe portefeuille`, `stiletto → talon aiguille`, `flapper → garçonne`, `culotte → pantalon`, `faux-cul → tournure`.

### D.5. Points nécessitant une recherche documentaire complémentaire avant Phase 2

1. **Distinction `Marguerite Rouff` vs `Maggy Rouff`** : vérifier les liens familiaux/maison et dates exactes de direction et d’activité.
2. **Augustabernard** : vérifier les dates exactes de vie et d’ouverture/fermeture de sa maison parisienne.
3. **Nominations contemporaines récentes (2024–2026)** : vérifier à date exacte les directions artistiques actuelles de **Matthieu Blazy**, **Glenn Martens**, **Demna** et **Coperni** avant toute mention dans les fiches biographiques.
4. **Frontière création française / influence étrangère** : documenter précisément les origines étrangères adaptées en France (*redingote*, *spencer*, *trench-coat*, *denim/jean*, *duffle-coat*, *smoking*, *polo*, *sneakers*, *cargo*, *hoodie*, *Fortuny*, *Redfern*, *Molyneux*, *Mainbocher*, *Phoebe Philo*, *Rick Owens*).
5. **Moyen Âge (`Section 0`)** : décider si le périmètre officiel de Modor reste « XVIe–XXIe siècle » (cohérent avec le titre actuel) ou s’ouvre au Moyen Âge.
6. **Droits iconographiques (XXe–XXIe siècles)** : les œuvres d’illustrateurs (Gruau, Lepape, Iribe), photographes (Bourdin, Sieff, Man Ray) et créateurs récents sont généralement protégées par le droit d’auteur ; prévoir la règle de repli typographique (`images: []`) conformément à `docs/GUIDE_EDITORIAL.md`.
7. **Harmonisation documentaire** : corriger l’écart mineur de `docs/GUIDE_EDITORIAL.md` concernant les catégories de `GAR_MANCHE_GIGOT` (`corsages`) et `GAR_MINI_JUPE` (`jupes`).

---

## Partie E — Référentiel de sources institutionnelles et cadre méthodologique

### E.1. Sources déjà intégrées dans `src/data/sources.ts` (13)

- `SRC_GALLIERA` — Palais Galliera, Musée de la Mode de la Ville de Paris (`palaisgalliera.paris.fr`)
- `SRC_BNF_GALLICA` — Bibliothèque nationale de France / Gallica (`gallica.bnf.fr`)
- `SRC_MAD_PARIS` — Musée des Arts Décoratifs, Fonds Mode & Textile (`madparis.fr`)
- `SRC_MET_COSTUME` — The Metropolitan Museum of Art, Costume Institute (`metmuseum.org/art/collection`)
- `SRC_RACINET` — Auguste Racinet, *Le Costume historique* (1876–1888)
- `SRC_QUICHERAT` — Jules Quicherat, *Histoire du costume en France* (1875)
- `SRC_BOCHER` — Emmanuel Bocher, *Manuel des travaux à l’aiguille* (1911–1919)
- `SRC_LELOIR` — Maurice Leloir, *Dictionnaire du costume* (1951)
- `SRC_BRUNA_DEMEY` — Denis Bruna & Chloé Demey (dir.), *Histoire des modes et du vêtement* (2018)
- `SRC_BRUNA_DESSOUS` — Denis Bruna (dir.), *La mécanique des dessous* (2013)
- `SRC_STEELE` — Valerie Steele, *The Corset: A Cultural History* (2001)
- `SRC_FONDATION_ALAIA` — Fondation Azzedine Alaïa (`fondationazzedinealaia.org`)
- `SRC_FHCM` — Fédération de la Haute Couture et de la Mode (`fhcm.paris/fr/`)

### E.2. Domaines institutionnels complémentaires à consulter en Phase 2

*(Aucune URL profonde ou cote d’inventaire non vérifiée n’est fabriquée à ce stade.)*

- **Paris Musées Collections** (`parismuseescollections.paris.fr`) — portail unifié incluant Palais Galliera, Carnavalet (portraits et costume historique) et Petit Palais.
- **Victoria and Albert Museum (Londres)** (`collections.vam.ac.uk`) — notices techniques détaillées de coupes européennes, lingerie, chaussures, modisterie et créateurs parisiens.
- **Bibliothèque nationale de France — catalogue général et Gallica** (`bnf.fr`, `gallica.bnf.fr`) — gravures de mode, périodiques (*Le Mercure Galant*, *Journal des Dames et des Modes*, *La Gazette du Bon Ton*), catalogues de grands magasins (*Le Bon Marché*, *La Samaritaine*).
- **Archive.org** (`archive.org`) — éditions numérisées du domaine public pour la vérification terminologique ancienne.

### E.3. Grille méthodologique obligatoire pour les futures fiches (Phase 2)

Afin d’éviter les raccourcis anachroniques ou nationalistes, toute nouvelle fiche devra distinguer explicitement :

1. **Date d’apparition** : première attestation documentée (même marginale ou étrangère).
2. **Date de popularisation** : moment où la pièce entre dans l’usage social ou la presse de mode française.
3. **Période d’apogée** : décennies ou règne où sa présence domine la silhouette.
4. **Création française** : inventée et diffusée depuis la France (ex. *robe à la française*, *crinoline cage* brevetée, *guêpière*, *bikini* nommé à Paris, *tailleur Bar*).
5. **Adaptation française** : modèle d’origine étrangère transformé dans les ateliers parisiens (ex. *redingote*, *spencer*, *robe à l’anglaise*, *tailleur féminin*).
6. **Influence étrangère** : pièce largement adoptée en France sans y avoir été conçue (ex. *vertugadin espagnol*, *trench-coat britannique*, *jean denim américain*, *hoodie*).

### E.4. Synthèse chiffrée exacte de l’inventaire

| Volet d’inventaire | Total lignes examinées | `NOUVEAU` | `EXISTANT` | `À ENRICHIR` | `VARIANTE À ÉTUDIER` | `DOUBLON` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Partie B — Vêtements, structures & accessoires** | **369** | **296** | **30** | **7** *(6 fiches uniques)* | **14** | **22** |
| **Partie C — Créateurs, maisons & métiers** | **60** | **60** | **0** *(35 déjà en Partie A.6)* | **0** | **0** | **0** |
| **Total global examiné** | **429** | **356** | **30** | **7** | **14** | **22** |

> *Précision de réconciliation* : les **34** identifiants `GAR_*` existants de `src/data/garments.ts` sont tous couverts par les 30 lignes `EXISTANT` et les 7 lignes `À ENRICHIR` (trois fiches — `GAR_CORPS_BALEINE`, `GAR_CORSET` et `GAR_TAILLEUR_FEMININ` — apparaissent sur deux périodes distinctes pour préciser leur évolution ou leur enrichissement). Ce document constitue la référence unique pour la validation éditoriale préalable avant toute écriture dans `src/data/*.ts`.

---

# Stratégie d’enrichissement éditorial et plan de développement (Phase 2/2)

> **Complément au document d’audit Phase 1/2** : les Parties **F à N** ci-dessous transforment l’inventaire vérifié des Parties A à E en une stratégie éditoriale hiérarchisée, réaliste et progressive.  
> **Rappel des contraintes** : aucune fiche existante n’est supprimée, aucun identifiant `PER_*` / `GAR_*` / `DES_*` / `SRC_*` n’est modifié, aucune refonte technique ou ajout massif n’est effectué dans le code applicatif à ce stade.

---

## Partie F — Diagnostic éditorial approfondi des lacunes

Ce diagnostic s’appuie exclusivement sur les chiffres exacts extraits du dépôt (`src/data/*.ts`, `src/types/index.ts`, `src/components/garments/GarmentCatalog.tsx`) et sur l’inventaire de la Partie B (**310** candidats `NOUVEAU` + `VARIANTE À ÉTUDIER`) et de la Partie C (**60** créateurs/métiers `NOUVEAU`).

### F.1. Équilibre historique

- **Périodes anciennes très lacunaires** :
  - Le **Moyen Âge** (pré-1500) est totalement hors périmètre (`type Century = 16 | 17 | 18 | 19 | 20 | 21`). Si le titre actuel de Modor privilégie le XVIe–XXIe siècle, cette limite doit rester explicitement assumée jusqu’à une décision éditoriale dédiée.
  - Le **XVIe siècle** (`2` fiches : `GAR_VERTUGADIN`, `GAR_FRAISE`) et surtout le **XVIIe siècle** (`1` fiche : `GAR_CORPS_BALEINE`) sont dramatiquement sous-représentés alors qu’ils fondent la silhouette française moderne (pourpoint, haut-de-chausses, justaucorps, mantoue, perruque, fontange, talons rouges).
  - Les **4 périodes anciennes sans aucun créateur ou acteur lié** (`PER_RENAISSANCE`, `PER_BAROQUE_LOUIS_XIV`, `PER_REVOLUTION_DIRECTOIRE`, `PER_XIX_ROMANTISME`) accentuent l’impression que l’histoire du goût débute réellement avec Worth, à l’exception de Rose Bertin et Louis Hippolyte Leroy.
- **Transitions historiques lisibles mais parfois brusques** :
  - Les textes des 22 périodes (`evolutionToNext`) assurent la continuité narrative, mais certaines charnières manquent de pièces pivots : fin XVIIe–Régence (`mantoue`, `justaucorps`), Directoire–Empire (`costume d’Incroyable`, `châle en cachemire`, `haut-de-forme`), 1910–1920 (`2` fiches seulement : manque `jupe entravée`, `trench-coat`, `soutien-gorge`), 1990–2000 (`1` fiche liée seulement : manque `déconstruction`, `nuisette`, `streetwear`).
- **Déséquilibre XIXe / XXe / XXIe** :
  - Les XIXe (`11` fiches) et XXe siècles (`13` fiches) concentrent **70,6 %** du catalogue actuel.
  - Le **XXIe siècle** compte **`0` fiche** portant `century: 21` (seules `3` fiches du XIXe/XXe lui sont rattachées par `periodIds`), et le filtre de siècle de `GarmentCatalog.tsx` s’arrête à `20e`.
  - **9 périodes sur 22** n’ont pas encore de silhouette vectorielle dédiée dans `SILHOUETTE_DEFINITIONS` (`PER_XIX_EMPIRE`, `PER_XIX_FIN_SIECLE`, `PER_XX_1910_1920`, `PER_XX_1930_1940`, `PER_XX_1950_1960`, `PER_XX_1970_1980`, `PER_XX_1990_2000`, `PER_XXI_2000_2010`, `PER_XXI_2010_2020`).

### F.2. Équilibre vestimentaire

- **Sur-représentation massive des robes** : `robes` compte **14 fiches sur 34 (41,2 %)**, tandis que `structures` (5), `vestes` (4) et `pantalons` (3) restent minoritaires et que `jupes` (1), `corsets` (1), `jupons` (1) et `accessoires` (1) sont quasi symboliques.
- **Absence totale du vestiaire masculin** : **0 fiche masculine exclusive** (contre 33 féminines exclusives et 1 mixte mentionnée uniquement en prose, `GAR_FRAISE`). Cette lacune biaise la compréhension des transferts de coupes essentiels à l’histoire de la mode (emprunts féminins à l’habit, à la redingote, au spencer, au tailleur, au smoking, au caban, au denim).
- **Trois catégories techniques totalement vides** : `sous-vetements` (**0**), `chaussures` (**0**), `coiffures` (**0**). Ces trois catégories sont définies dans `src/types/index.ts` mais masquées dans `GarmentCatalog.tsx`. Or elles portent des révolutions techniques majeures (soutien-gorge, gaine, bas nylon, escarpin stiletto, bottines, chapeau cloche, coiffe régionale, haut-de-forme).
- **Sous-représentation des vêtements de dessus, de travail et du quotidien** : seulement `2` manteaux (`GAR_REDINGOTE_FEMININE`, `GAR_PELISSE`), aucun vêtement de travail ni de pluie (`blouse ouvrière`, `bleu de travail`, `trench-coat`, `caban`, `doudoune`).

### F.3. Équilibre social

| Registre social | Couverture actuelle (34 fiches) | Diagnostic |
| --- | --- | --- |
| **Mode aristocratique et de cour** | Élevée (XVIe–XVIIIe : vertugadin, fraise, corps à baleines, robe à la française, panier) | Bien documentée côté féminin ; manque le versant masculin (pourpoint, justaucorps, habit à la française, perruque) et la mantoue. |
| **Mode bourgeoise** | Élevée (XIXe : crinoline, tournure, tea-gown, tailleur, corset, pelisse) | Bonne base féminine ; manque la garde-robe bourgeoise masculine (frac, costume trois-pièces, jaquette, haut-de-forme, melon) et les tenues de deuil/visite. |
| **Mode populaire et ouvrière** | **Quasi nulle** | Absence totale (`blouse ouvrière`, `bleu de travail`, `carmagnole`, `pantalon de sans-culotte`, `casquette ouvrière`, `tablier ménager`, `sabots`). |
| **Vêtements régionaux** | **Nulle** | Aucun patrimoine textile régional (`coiffe bigoudène`, `costume d’Arlésienne`, `coiffe alsacienne`, `espadrilles`, `indienne provençale`). |
| **Vêtements professionnels** | **Nulle** | Aucune tenue codifiée de métier (`veste de cuisinier`, `blouse blanche`, `robe d’avocat`, `uniforme`, `tenue d’infirmière`). |
| **Vêtements d’enfants** | **Nulle** | Aucune fiche dédiée (`costume marin`, `tablier d’écolier`, `culotte courte`, `barboteuse`). |
| **Mode de loisirs et de sport** | **Très faible** (`1` fiche : `GAR_COSTUME_CYCLISTE`) | Manquent `costume de bain`, `tenue de tennis`, `polo Lacoste`, `bikini`, `pyjama de plage`, `short 1936`, `doudoune`, `jogging/athleisure`. |

### F.4. Équilibre culturel

- **Haute couture** : très fortement représentée (Worth, Poiret, Chanel, Vionnet, Schiaparelli, Balenciaga, Dior, Givenchy, YSL, Courrèges, Mugler, Gaultier, Lacroix, etc.), même si plusieurs maisons historiques majeures manquent encore (`Doucet`, `Callot Sœurs`, `Redfern`, `Lelong`, `Rochas`, `Fath`, `Piguet`, `Nina Ricci`).
- **Prêt-à-porter** : présent de façon partielle (Gaby Aghion, Sonia Rykiel, Kenzo, Castelbajac, Jacquemus), mais peu incarné en tant que mutation industrielle et vestimentaire (`jupe crayon`, `jean denim`, `pull col roulé`, `cardigan`, `marinière`).
- **Modes alternatives et mouvements de jeunesse** : presque absents en tant que fiches d’objets (`costume zazou`, `blouson noir/Perfecto`, `tunique hippie`, `salopette`, `jean baggy`, `hoodie`).
- **Streetwear & mode contemporaine** : très insuffisants (`0` fiche `century: 21`, absence des `sneakers`, `pantalon cargo`, `streetwear de luxe`, `upcycling` documenté en fiche vêtement, `costume fluide non genré`, `mini-sac iconique`).
- **Mode durable et expérimentale** : abordée en texte dans `PER_XXI_2020_PRESENT`, `DES_MARGIELA` et `DES_SERRE`, mais sans fiche vêtement dédiée (`plissé thermique`, `veste déconstruite`, `pièce upcyclée`, `robe en disques métal/plastique` Paco Rabanne).

---

## Partie G — Priorités définitives (P1 à P4)

### G.1. Critères de classement

- **`P1 — Indispensable`** : pièce ou figure fondatrice comblant un angle mort majeur du catalogue (vestiaire masculin de base, catégories techniques vides `chaussures` / `coiffures` / `sous-vetements`, vêtements populaires/professionnels/sportifs pivots, ruptures clés du XXe–XXIe siècle).
- **`P2 — Fortement recommandée`** : pièce ou créateur qui enrichit substantiellement la lecture historique, stylistique ou sociale d’une période déjà couverte, ou prolonge une évolution technique déjà amorcée.
- **`P3 — Complémentaire`** : accessoire secondaire, variante typologique fine, métier connexe ou objet patrimonial spécialisé à intégrer une fois les bases P1 et P2 consolidées.
- **`P4 — Recherche complémentaire`** : candidat dont les bornes chronologiques, l’attribution, la délimitation géographique (*création française* vs *influence étrangère*), l’appartenance au périmètre (*Moyen Âge*) ou le statut juridique iconographique exigent une vérification documentaire préalable avant toute mise en production. **Aucun candidat P4 ne doit être intégré sans validation.**

### G.2. Réconciliation des exemples du brief avec l’audit de Phase 1

- **Exemples P1 confirmés** : `Pourpoint Renaissance` (Section A), `Justaucorps` (B), `Haut-de-chausses` (A), `Culotte à la française` (B), `Gilet brodé` / `Gilet de dandy` (C/F — classé P1 au sein de la transition XVIIIe–XIXe), `Habit à la française` (C), `Frac masculin` (E), `Costume trois-pièces masculin` (G), `Jaquette` (G — promue P1 pour la cohérence du triptyque masculin XIXe), `Marinière` (J), `Bleus de travail` (H), `Blouse ouvrière` (F), `Chapeau cloche` (K), `Capeline romantique` (F — promue P1 pour le couvre-chef féminin XIXe), `Bottines à boutons / lacées` (G / E), `Soutien-gorge moderne` (J), `Lingerie` (`pantalette`, `gaine élastique`, `cache-corset`, `bas nylon`), `Vêtement de sport historique` (`costume de bain`, `tenue de tennis`, `polo Lacoste`).
- **Exemples P2 confirmés et point de vigilance doublon** : `Robe à la polonaise` (C), `Caraco` (C, `VARIANTE À ÉTUDIER`), `Robe de promenade` (H), `Costume zazou` (M — classé P2 pour l’équilibrage global des lots), `Robe Delphos` (I), `Pyjama de plage` (K), `Robe baby-doll` (N), `Robe géométrique / Mondrian` (O, `VARIANTE À ÉTUDIER`), `Pantalon palazzo` (L), `Robe nuisette` (R), `Blouson aviateur` (L).  
  > **⚠️ Vigilance doublon sur « Robe corolle »** : citée en exemple P2 dans le cadrage, la **robe corolle** est déjà classée **`DOUBLON` de `GAR_NEW_LOOK`** en Partie D.1. Elle ne doit **pas** faire l’objet d’une nouvelle fiche ; il convient uniquement de vérifier sa visibilité textuelle et d’ajouter si utile le synonyme `corolle → new look` dans `src/services/search.ts`.
- **Exemples P3 confirmés** : `Voilette` (intégrée à *Écharpe et voilette d’automobiliste*, Section I), `Réticule` (Section C), `Col amovible` (*collerette Médicis*, *engageantes*, *canzou*, Sections A/C/F), `Sac minaudière` (*pochette Art déco / minaudière*, Section K), variantes de chaussures (`patte d’ours`, `guêtres`, `charentaises`). *Note* : **épingle à chapeau** n’avait pas de ligne distincte dans l’inventaire de Partie B ; elle est rattachable en mention interne à la future fiche `Chapeau géant Belle Époque` ou en fiche P3 ultérieure si la documentation muséale le justifie.

### G.3. Synthèse chiffrée de la reclassification définitive (P1–P4)

Ce reclassement couvre l’intégralité des **310 candidats vêtements/accessoires** (`NOUVEAU` : 296 + `VARIANTE À ÉTUDIER` : 14) et des **60 candidats créateurs/métiers** (`NOUVEAU` : 60) issus de la Phase 1.

| Priorité définitive | Vêtements & accessoires (`310`) | Créateurs & métiers (`60`) | Total (`370`) | Politique d’exécution |
| --- | ---: | ---: | ---: | --- |
| **P1 — Indispensable** | **54** | **15** | **69** | Cœur des **Lots 1 à 6** (cible immédiate pour équilibrer le catalogue) |
| **P2 — Fortement recommandée** | **112** | **22** | **134** | Seconde vague éditoriale après stabilisation des fondations P1 |
| **P3 — Complémentaire** | **118** | **16** | **134** | Enrichissement de longue traîne (accessoires fins, variantes spécialisées) |
| **P4 — Recherche complémentaire** | **26** | **7** | **33** | **Gelé** jusqu’à validation documentaire, juridique ou de périmètre |
| **Total** | **310** | **60** | **370** | *Hors 30 `EXISTANT`, 7 `À ENRICHIR` (6 fiches uniques) et 22 `DOUBLON`* |

### G.4. Sélection directrice P1 — Indispensable (les 54 pièces prioritaires)

- **Vestiaire masculin historique & structurant (14)** : `Pourpoint Renaissance`, `Haut-de-chausses`, `Justaucorps`, `Culotte à la française`, `Habit à la française`, `Gilet brodé (veste XVIIIe)`, `Redingote masculine`, `Pantalon de sans-culotte`, `Frac masculin`, `Costume trois-pièces masculin`, `Jaquette (habit du matin)`, `Smoking masculin (XIXe)`, `Costume à épaules larges (1980s)`, `Costume slim (années 2000)`.
- **Pièces féminines pivots manquantes (6)** : `Manteau de cour (grand habit)`, `Robe mantoue (mantua)`, `Robe princesse`, `Robe de bal à crinoline`, `Petite robe noire (1926)`, `Tailleur Chanel (tweed gansé)`.
- **Coiffures et chapeaux — catégorie `coiffures` vide (7)** : `Perruque in-folio`, `Coiffure à la Fontange`, `Tricorne`, `Chapeau haut-de-forme`, `Capeline romantique`, `Chapeau cloche`, `Chapeau melon` *(+ `Coiffe bigoudène` ou `Béret basque` dans le lot régional/populaire : voir Lot 3C)*.
- **Chaussures — catégorie `chaussures` vide (7)** : `Souliers à talons rouges`, `Bottines à boutons / lacées` (regroupement unique XIXe), `Chaussures Derby / Richelieu homme`, `Escarpin talon aiguille (stiletto)`, `Ballerine (Repetto)`, `Bottes go-go blanches`, `Baskets / sneakers`.
- **Sous-vêtements & lingerie — catégorie `sous-vetements` vide (6)** : `Pantalette / culotte fendue`, `Soutien-gorge moderne`, `Gaine élastique`, `Bas Nylon`, `Collant en nylon`, `Bikini (1946)`.
- **Vêtements populaires, travail, sport & quotidien (8)** : `Carmagnole`, `Blouse ouvrière`, `Bleus de travail`, `Marinière`, `Costume de bain en laine (XIXe)`, `Tenue de tennis (années 1920)`, `Trench-coat`, `Jean denim`.
- **Accessoires & maroquinerie (3)** : `Éventail`, `Sac 2.55 (Chanel)`, `Sac Kelly (Hermès)`.
- **XXIe siècle, expérimentation & inclusivité (3)** : `Streetwear de luxe (hoodie couture)`, `Pièce upcyclée / patchwork couture`, `Costume fluide non genré`.

*(Total : `14 + 6 + 7 + 7 + 6 + 8 + 3 + 3 = 54` fiches P1.)*

### G.5. Sélection représentative P2 — Fortement recommandée (112 pièces)

Inclut notamment les pièces clés de nuance historique et culturelle (dont les exemples P2 confirmés) :
- `Robe à la polonaise`, `Robe à la lévite`, `Caraco` (`VARIANTE À ÉTUDIER`), `Robe de visite`, `Robe de promenade`, `Robe de bal romantique`, `Chemise Garibaldi`, `Corsage lingerie / chemisier Gibson`, `Robe Delphos`, `Robe Directoire (Poiret)`, `Jupe entravée`, `Robe et tailleur en jersey (Chanel)`, `Robe de style (Lanvin)`, `Pyjama de plage`, `Pantalon palazzo`, `Robe drapée antique (Grès)`, `Veste / blouson en cuir (aviateur)`, `Polo Lacoste`, `Costume zazou`, `Guêpière (Rochas)`, `Tailleur utilitaire de guerre`, `Robe-sac`, `Robe baby-doll`, `Jupe crayon`, `Jupe circulaire`, `Escarpin bicolore (Chanel)`, `Robe géométrique (Mondrian / Courrèges)` (`VARIANTE À ÉTUDIER`), `Robe en disques de plastique/métal (Rabanne)`, `Saharienne`, `Caban`, `Combinaison spatiale`, `Robe paysanne / bohème (YSL)`, `Maille rayée (Rykiel)`, `Doudoune`, `Robe bandage (Alaïa)`, `Robe-pouf (Lacroix)`, `Bustier conique (Gaultier)`, `Jupe pour homme (Gaultier)`, `Bottine Tabi (Margiela)`, `Veste déconstruite`, `Robe nuisette`, `Jean baggy`, `Pantalon cargo`, `Plissé thermique (Miyake)`, `Jean taille basse`, `Mini-sac iconique (Le Chiquito)`, `Coiffe bigoudène`, `Costume d’Arlésienne`, `Coiffe alsacienne`, `Tablier d’écolier`, `Costume marin pour enfant`, `Robe de mariée blanche`, `Veste de cuisinier`, `Blouse blanche`, `Robe d’avocat`, `Képi`, `Uniforme bleu horizon`.

### G.6. Sélection représentative P3 — Complémentaire (118 pièces)

Regroupe les accessoires spécialisés, variantes stylistiques fines et pièces secondaires (ex. `voilette`, `réticule`, `engageantes`, `collerette Médicis`, `canzou`, `tabatière et châtelaine`, `pochette Art déco / minaudière`, `sautoir de perles`, `choker`, `lorgnon`, `ombrelle`, `boa de plumes`, `escarpins patte d’ours`, `charentaises`, `guêtres`, `espadrilles`, `burnous`, `macfarlane`, `aigrette`, `casque futuriste`, `trench en vinyle`, `chapeau tambourin`, `cardigan twin-set`, `chemise à carreaux grunge`, `robe sur jean`, `baskets massives`).

### G.7. Liste explicite P4 — Recherche complémentaire (26 vêtements/structures + 7 créateurs gelés)

Ne doivent **pas** être intégrés avant résolution documentaire ou décision éditoriale :
1. **Périmètre Moyen Âge (11 pièces — `Section 0`)** : `Bliaud`, `Surcot`, `Houppelande`, `Pourpoint médiéval`, `Cotte hardie`, `Hennin`, `Poulaine`, `Chausses`, `Chaperon`, `Escoffion / bourrelet`, `Aumônière médiévale` — *décision préalable requise : maintien du périmètre XVIe–XXIe ou extension officielle au Moyen Âge*.
2. **Frontière de scission / variantes complexes (15 pièces)** : `Vertugadin en tambour` (scission ou fusion avec `GAR_VERTUGADIN` ?), `Pierrot`, `Robe à l’antique`, `Costume de Merveilleuse`, `Robe de cour impériale`, `Habit habillé / de cour masculin`, `Redingote cintrée romantique`, `Costume de plage féminin 1900–1910`, `Jaquette et complet de ville 1900`, `Smoking masculin Années Folles`, `Robe portefeuille précoce (1930s)`, `Veste en cuir oversize (1980s)`, `Corset de grossesse` (rôle médical vs mode), `Épingle à chapeau` (hors table B, pertinence d’une fiche dédiée), `Uniforme de la Grande Armée` (frontière histoire militaire / histoire de la mode).
3. **Créateurs / métiers à vérifier avant intégration (7)** : `Marguerite Rouff` (confusion possible avec `Maggy Rouff`), `Maggy Rouff` (dates exactes d’activité), `Augustabernard` (dates exactes de vie et d’atelier), `Matthieu Blazy` (nomination 2024–2026 à confirmer à date), `Glenn Martens` (périmètre exact des directions artistiques 2024–2026), `Demna` (nomination récente 2025–2026 à vérifier), `Jacques-Henri Lartigue` (statut documentariste plutôt que photographe de mode).

---

## Partie H — Objectifs de développement progressifs

Les objectifs chiffrés du brief sont **réalistes et cohérents** s’ils sont échelonnés sur **deux jalons** sans jamais sacrifier la qualité documentaire ni l’exigence iconographique.

| Indicateur | État actuel (v1.5.1) | **Jalon 1** (fin Vague 1 — Lots 1 à 3) | **Jalon 2 — Cible du brief** (fin Vague 2 — Lots 4 à 6) | Progression |
| --- | ---: | ---: | ---: | --- |
| **Fiches vêtements & structures** | **34** | **58** (+24) | **68 à 70** (+34 à +36) | **×2,0** |
| **Créateurs & métiers** | **35** | **35** *(inchangé)* | **45 à 50** (+10 à +15) | **+29 à +43 %** |
| **Part de fiches `robes`** | 41,2 % (14/34) | ~29 % | **~24–26 %** | Rééquilibrage net |
| **Vestiaire masculin / mixte** | 0 masc. / 1 mixte | ~14 masc. / ~8 mixtes | **~16–18 masc. / ~14–16 mixtes** | Couverture équilibrée |
| **Catégorie `chaussures`** | 0 | 4–5 | **6–7** | Catégorie activable en UI |
| **Catégorie `coiffures`** | 0 | 4–5 | **6–7** | Catégorie activable en UI |
| **Catégorie `sous-vetements`** | 0 | 4–5 | **6–7** | Catégorie activable en UI |
| **Catégorie `accessoires`** | 1 | 4–5 | **6–8** | Représentation solide |
| **Populaire / travail / sport / régional / enfant** | 1 (cycliste) | 6–8 | **10–12** | Diversification sociale réelle |
| **Fiches `century: 21`** | 0 | 0 | **4–5** | Activation du filtre `21e` |

> **Principe directeur** : un lot n’est jamais clôturé pour atteindre un quota. Si une fiche manque de source institutionnelle fiable ou soulève un doute historique, elle reste en attente ou bascule en P4.

---

## Partie I — Catalogue des créateurs recommandés en priorité

> **Règles de gouvernance du panthéon** :
> 1. Ne jamais créer de fiche créateur pour une simple marque commerciale sans personnalité créative ou histoire de maison structurante.
> 2. **Zéro doublon** entre une maison, son fondateur et ses directeurs artistiques : par défaut, une fiche représente **la personne créatrice** (le nom de maison étant renseigné dans `fashionHouse`), sauf pour les collectifs/tandems indivisibles (`Callot Sœurs`, `Coperni`) ou une maison d’art patrimoniale (`Maison Lesage`).
> 3. Les **15 créateurs ci-dessous** constituent la cible prioritaire pour faire passer `HISTORICAL_DESIGNERS` de **35 à 50 notices**.

### I.1. Tableau détaillé des 15 créateurs et métiers prioritaires (P1)

| # | Nom complet / professionnel | Dates | Période d’activité | Domaine | Maison / marque associée | Importance & contribution à la mode française | Fiches vêtements / silhouettes reliées | Sources disponibles |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Jacques Doucet** | 1853–1929 | 1871–1929 | Couturier | Maison Doucet (Paris) | Maître des nuances pastel Belle Époque et mécène d’art ; formateur décisif de Poiret et Vionnet. | `GAR_ROBE_BELLE_EPOQUE`, `GAR_TEA_GOWN`, `SIL_BELLE_EPOQUE` | `SRC_GALLIERA`, `SRC_BNF_GALLICA`, `SRC_MAD_PARIS`, `SRC_MET_COSTUME` |
| 2 | **Callot Sœurs** *(Marie, Marthe, Régine et Joséphine Callot)* | Maison 1895–1937 | 1895–1937 | Couturières (collectif) | Callot Sœurs (Paris) | Sommet des dentelles anciennes, lamés et drapés ; creuset technique où Vionnet se forme. | `GAR_ROBE_BELLE_EPOQUE`, `GAR_ROBE_EN_BIAIS`, `SIL_BELLE_EPOQUE` | `SRC_GALLIERA`, `SRC_MET_COSTUME`, `SRC_BRUNA_DEMEY` |
| 3 | **John Redfern** *(Maison Redfern)* | 1820–1895 | 1847–1895 *(Paris dès 1881, à vérifier)* | Couturier / Tailleur | Maison Redfern (Londres / Paris) | Pionnier du tailleur féminin structuré et des tenues de sport/voyage (*yachting*, *cyclisme*). | `GAR_TAILLEUR_FEMININ`, `GAR_COSTUME_CYCLISTE`, `SIL_TOURNURE` | `SRC_MET_COSTUME`, `SRC_VAM` (`collections.vam.ac.uk`), `SRC_GALLIERA` |
| 4 | **Mariano Fortuny y Madrazo** | 1871–1949 | 1907–1949 | Créateur textile / Robes | Fortuny (Venise, diffusé à Paris) | Inventeur de la robe *Delphos* en soie plissée ; pont entre art textile, Antiquité et avant-garde parisienne. | *Robe Delphos* (P2), `GAR_ROBE_EN_BIAIS`, `SIL_BELLE_EPOQUE` | `SRC_MET_COSTUME`, `SRC_VAM`, `SRC_MAD_PARIS` |
| 5 | **Lucien Lelong** | 1889–1958 | 1918–1948 | Couturier / Dirigeant syndical | Maison Lucien Lelong (Paris) | Président de la Chambre Syndicale sous l’Occupation ; empêche la délocalisation de la haute couture et forme Dior et Balmain. | `SIL_NEW_LOOK`, *Tailleur utilitaire de guerre* (Lot 4A) | `SRC_FHCM`, `SRC_GALLIERA`, `SRC_BRUNA_DEMEY` |
| 6 | **Marcel Rochas** | 1902–1955 | 1925–1953 | Couturier / Corseterie | Maison Rochas (Paris) | Inventeur de la guêpière (1946) et promoteur des silhouettes taille marquée et des jupes à poches. | *Guêpière* (Lot 4A), `GAR_CORSET`, `SIL_NEW_LOOK` | `SRC_GALLIERA`, `SRC_MAD_PARIS`, `SRC_BRUNA_DESSOUS` |
| 7 | **Nina Ricci** *(Maria Nielli)* | 1883–1970 | 1932–1959 *(maison active)* | Couturière | Maison Nina Ricci (Paris) | Couturière italienne installée à Paris, maître du drapé à même le mannequin et de l’élégance accessible d’avant-guerre. | `GAR_ROBE_EN_BIAIS`, `GAR_ROBE_FOURREAU` | `SRC_GALLIERA`, `SRC_FHCM`, `SRC_MAD_PARIS` |
| 8 | **Robert Piguet** | 1898–1953 | 1933–1951 | Couturier | Maison Robert Piguet (Paris) | Couturier suisse établi à Paris, mentor majeur de Christian Dior, Pierre Balmain et Hubert de Givenchy. | `GAR_NEW_LOOK`, `SIL_NEW_LOOK` | `SRC_GALLIERA`, `SRC_MET_COSTUME`, `SRC_BRUNA_DEMEY` |
| 9 | **Jacques Fath** | 1912–1954 | 1937–1954 | Couturier | Maison Jacques Fath (Paris) | L’un des grands piliers parisiens de l’après-guerre aux côtés de Dior et Balmain ; modernise le glamour et les silhouettes asymétriques. | `GAR_NEW_LOOK`, `GAR_ROBE_FOURREAU`, `SIL_NEW_LOOK` | `SRC_GALLIERA`, `SRC_MAD_PARIS`, `SRC_FHCM` |
| 10 | **Caroline Reboux** | vers 1837–1927 | 1865–1927 *(à vérifier)* | Modiste | Maison Caroline Reboux (Paris) | Surnommée la « reine des modistes », créatrice et diffuseuse de la voilette et mentor de grandes modistes du XXe siècle. | *Chapeau cloche* (Lot 2A), *Chapeau géant Belle Époque* | `SRC_GALLIERA`, `SRC_BNF_GALLICA`, `SRC_MET_COSTUME` |
| 11 | **Roger Vivier** | 1907–1998 | 1937–1998 | Bottier / Chaussures | Maison Roger Vivier / Dior | Maître bottier français ayant popularisé l’escarpin à talon aiguille (1954) et les talons sculpturaux chez Dior. | *Escarpin talon aiguille (stiletto)* (Lot 2B), *Bottes / cuissardes* | `SRC_GALLIERA`, `SRC_MET_COSTUME`, `SRC_VAM` |
| 12 | **Christian Louboutin** | né en 1963 | 1991 à nos jours | Bottier / Chaussures | Maison Christian Louboutin (Paris) | Renouvelle la chaussure couture contemporaine par la semelle laquée rouge iconique (1992–1993). | *Escarpin à semelle rouge* (Lot 2B/4B) | `SRC_MAD_PARIS`, `SRC_GALLIERA` *(repli monogramme probable)* |
| 13 | **Maison Lesage** *(Albert & François Lesage)* | Fondée 1924 | 1924 à nos jours | Broderie d’art (métier) | Maison Lesage (Paris) | Conservatoire vivant des broderies de haute couture parisienne, collaborant avec Schiaparelli, Dior, Saint Laurent et Chanel. | `GAR_NEW_LOOK`, *Tailleur Chanel*, `GAR_ROBE_CHARLESTON` | `SRC_MAD_PARIS`, `SRC_FHCM`, `SRC_GALLIERA` |
| 14 | **René Gruau** *(Renato Zavagli)* | 1909–2004 | 1930–1990s | Illustrateur de mode | Collaborations Dior, Balmain, *Vogue*, *L’Officiel* | Illustrateur italien emblématique de l’image graphique du New Look et de la presse parisienne d’après-guerre. | `GAR_NEW_LOOK`, `SIL_NEW_LOOK` | `SRC_GALLIERA`, `SRC_MAD_PARIS`, `SRC_BNF_GALLICA` *(droits à vérifier)* |
| 15 | **Hedi Slimane** | né en 1968 | 1996 à nos jours | Couturier / DA Prêt-à-porter | Dior Homme, Saint Laurent, Celine *(vérifier statut actuel)* | Redéfinit radicalement la silhouette masculine et rock contemporaine (tailoring slim dès 2000–2001). | *Costume slim* (Lot 5A), `GAR_SMOKING_FEMININ` | `SRC_FHCM`, `SRC_BRUNA_DEMEY` *(repli monogramme)* |

### I.2. Réserve de deuxième vague (créateurs P2 / métiers complémentaires)

- **Couturiers & prêt-à-porter** : `Edward Molyneux`, `Jacques Heim`, `Jacques Griffe`, `Jean Dessès`, `Guy Laroche`, `Marc Bohan`, `Emanuel Ungaro`, `Nicolas Ghesquière`, `Phoebe Philo`, `Olivier Rousteing`, `Julien Dossena`, `Anthony Vaccarello`, `Rick Owens`.
- **Mode sportive & balnéaire** : `René Lacoste`, `Louis Réard`.
- **Modistes, bottiers, maroquinerie & image** : `Paulette`, `André Perugia`, `Raymond Massaro`, `Maison Lemarié`, `Maison Michel`, `Thierry Hermès / Hermès` *(à évaluer comme patrimoine de maison d’accessoires, sans doublon avec le fondateur)*, `Louis Vuitton`, `Paul Iribe`, `Georges Lepape`, `Guy Bourdin`, `Man Ray`.
- **En attente P4 (vérification avant décision)** : `Marguerite Rouff`, `Maggy Rouff`, `Augustabernard`, `Matthieu Blazy`, `Glenn Martens`, `Demna`, `Jacques-Henri Lartigue`.

---

## Partie J — Collections éditoriales transversales (15 collections)

> **Principe d’architecture éditoriale** : les collections ne dupliquent **aucune** fiche. Elles regroupent par référence (`garmentIds`, `designerIds`, `silhouetteIds`, `periodIds`) des pièces déjà présentes ou planifiées afin d’offrir des parcours thématiques inter-époques.

| # | Collection candidate | Intérêt pédagogique | Périodes concernées | Fiches existantes réutilisables | Nouvelles fiches clés nécessaires | Liens silhouettes & créateurs | Mode de navigation recommandé |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | **L’histoire du costume masculin** | Combler le biais féminin et montrer les transferts masculin ↔ féminin | XVIe–XXIe | `GAR_FRAISE` (mixte), `GAR_REDINGOTE_FEMININE`, `GAR_SMOKING_FEMININ` | `Pourpoint`, `Haut-de-chausses`, `Justaucorps`, `Culotte`, `Habit à la française`, `Frac`, `Costume trois-pièces`, `Jaquette`, `Smoking masculin`, `Costume slim` | `DES_YSL`, `DES_POIRET`, Hedi Slimane | Parcours chronologique horizontal (époques) |
| 2 | **Les dessous et la transformation de la silhouette** | Expliquer la mécanique cachée derrière chaque géométrie corporelle | XVIe–XXIe | `GAR_VERTUGADIN`, `GAR_CORPS_BALEINE`, `GAR_PANIER`, `GAR_CRINOLINE`, `GAR_TOURNURE`, `GAR_CORSET`, `GAR_JUPON` | `Pantalette`, `Soutien-gorge moderne`, `Gaine élastique`, `Guêpière`, `Bas Nylon`, `Collant` | `SIL_RENAISSANCE` à `SIL_NEW_LOOK`, `ANATOMY_MODELS`, `DES_WORTH`, `DES_THOMASS`, Rochas | Comparateur avant/après (silhouette + structure) |
| 3 | **Les accessoires qui ont changé la mode** | Montrer le rôle social et pratique des objets satellites | XVIe–XXIe | `GAR_FRAISE` | `Éventail`, `Chapeau cloche`, `Chapeau melon`, `Haut-de-forme`, `Sac 2.55`, `Sac Kelly`, `Carré de soie`, `Lunettes de soleil` | `DES_ROSE_BERTIN`, `DES_CHANEL`, Caroline Reboux | Galerie filtrable par zone du corps (tête, cou, mains) |
| 4 | **L’histoire des chaussures** | Révéler l’ergonomie, la posture et les statuts sociaux par le soulier | XVIe–XXIe | *(aucune)* | `Souliers à talons rouges`, `Bottines`, `Richelieu/Derby`, `Stiletto`, `Ballerine`, `Bottes go-go`, `Baskets/sneakers`, `Tabi` | Roger Vivier, Louboutin, `DES_COURREGES`, `DES_MARGIELA` | Frise de profils (talon, pointe, matière) |
| 5 | **La mode et le travail** | Documenter le vêtement utile, l’uniforme et l’émancipation professionnelle | XIXe–XXIe | `GAR_TAILLEUR_FEMININ`, `GAR_TAILLEUR_ANNEES_80` | `Blouse ouvrière`, `Bleus de travail`, `Blouse blanche`, `Veste de cuisinier`, `Robe d’avocat`, `Tenue d’infirmière` | `DES_CHANEL`, `DES_YSL` | Parcours par secteur (industrie, soin, droit, artisanat) |
| 6 | **La mode et le sport** | Comprendre comment le sport a libéré le corps et créé le sportswear | XIXe–XXIe | `GAR_COSTUME_CYCLISTE`, `GAR_JUPE_CULOTTE` | `Costume de bain en laine`, `Tenue de tennis`, `Polo Lacoste`, `Bikini`, `Short 1936`, `Jogging`, `Baskets/sneakers` | `DES_PATOU`, `DES_CHANEL`, René Lacoste | Chronologie « corps contraint → corps mobile » |
| 7 | **La mode des enfants** | Montrer le passage de l’enfant « adulte miniature » au vêtement dédié | XVIIIe–XXe | *(aucune)* | `Costume marin`, `Tablier d’écolier`, `Culotte courte`, `Barboteuse`, `Escarpins Charles IX` | `DES_LANVIN` *(ligne enfant)* | Parcours court en 5 étapes (nécessite Lot 3C) |
| 8 | **Les vêtements populaires** | Sortir d’une histoire exclusivement élitiste et parisienne | XVIIIe–XXe | *(aucune)* | `Carmagnole`, `Pantalon de sans-culotte`, `Blouse ouvrière`, `Bleus de travail`, `Marinière`, `Casquette ouvrière`, `Béret basque`, `Coiffe bigoudène` | — | Carte sociale (ville / campagne / ateliers / régions) |
| 9 | **Les grandes révolutions vestimentaires** | Souligner les ruptures politiques, morales et esthétiques majeures | XVIe–XXIe | `GAR_ROBE_CHEMISE`, `GAR_ROBE_GARCONNE`, `GAR_NEW_LOOK`, `GAR_MINI_JUPE`, `GAR_SMOKING_FEMININ` | `Pantalon de sans-culotte`, `Soutien-gorge`, `Bikini`, `Jean denim`, `Jupe pour homme` | `DES_POIRET`, `DES_CHANEL`, `DES_DIOR`, `DES_COURREGES`, `DES_YSL`, `DES_GAULTIER` | Parcours guidé en « 10 dates de rupture » |
| 10 | **La mode et les mouvements culturels** | Relier le vêtement aux musiques, arts, cinéma et contre-cultures | XXe–XXIe | `GAR_ROBE_CHARLESTON`, `GAR_PANTALON_PATTE_ELEPHANT` | `Costume zazou`, `Pull col roulé noir`, `Blouson noir/Perfecto`, `Tunique hippie`, `Jean baggy`, `Hoodie` | `DES_SCHIAPARELLI`, `DES_KENZO`, `DES_GAULTIER`, `DES_CASTELBAJAC` | Dossiers croisés par courant (Art déco, Swing, Rock, Hip-hop) |
| 11 | **Les créateurs qui ont transformé la silhouette** | Mettre en regard les coupes techniques et les créateurs | XVIIIe–XXIe | `GAR_ROBE_EN_BIAIS`, `GAR_NEW_LOOK`, `GAR_ROBE_TRAPEZE`, `GAR_TAILLEUR_ANNEES_80` | `Robe Delphos`, `Tailleur Chanel`, `Robe-sac`, `Robe bandage`, `Veste déconstruite`, `Plissé thermique` | `DES_VIONNET`, `DES_BALENCIAGA`, `DES_DIOR`, `DES_ALAIA`, `DES_MARGIELA`, `DES_MIYAKE`, Fortuny | Fiches duos « créateur ↔ coupe signature » |
| 12 | **L’évolution du vêtement quotidien** | Suivre la démocratisation des basiques de la garde-robe moderne | XVIIIe–XXIe | `GAR_CASAQUIN`, `GAR_TAILLEUR_FEMININ`, `GAR_ROBE_PORTEFEUILLE` | `Marinière`, `Trench-coat`, `Caban`, `Jean denim`, `Polo`, `Pull col roulé`, `Doudoune`, `Hoodie` | `DES_CHANEL`, `DES_RYKIEL`, `DES_AGHION` | Comparateur fonctionnel (pluie, froid, ville) |
| 13 | **La mode française et les influences étrangères** | Montrer la circulation européenne et mondiale des formes | XVIe–XXIe | `GAR_VERTUGADIN`, `GAR_ROBE_ANGLAISE`, `GAR_REDINGOTE_FEMININE`, `GAR_SPENCER` | `Robe à la polonaise`, `Trench-coat`, `Jean denim`, `Duffle-coat`, `Sneakers`, `Pantalon cargo`, `Robe Delphos` | `DES_WORTH`, `DES_BALENCIAGA`, `DES_SCHIAPARELLI`, `DES_MIYAKE`, `DES_KENZO`, Redfern, Fortuny | Filtre origine (*création / adaptation / influence*) |
| 14 | **L’histoire du sac et de la maroquinerie** | Tracer l’autonomie féminine par la disparition des poches cousues | XVIIIe–XXIe | *(aucune)* | `Poche amovible XVIIIe`, `Réticule`, `Pochette Art déco / minaudière`, `Sac 2.55`, `Sac Kelly`, `Sac Birkin`, `Mini-sac` | `DES_CHANEL`, `DES_JACQUEMUS`, Hermès, Vuitton | Frise de formats et portés (main, épaule, bandoulière) |
| 15 | **La mode durable et les nouvelles matières** | Relier innovation chimique/textile et enjeux écologiques | XIXe–XXIe | `GAR_CRINOLINE` (acier), `GAR_ROBE_EN_BIAIS` | `Bas Nylon`, `Robe en disques métal/plastique`, `Plissé thermique`, `Veste déconstruite`, `Pièce upcyclée` | `DES_RABANNE`, `DES_MARGIELA`, `DES_MIYAKE`, `DES_SERRE` | Parcours par innovation matière (acier → nylon → upcycling) |

> **Recommandation de déploiement** : activer d’abord **les collections 1, 2, 3, 4, 6 et 9** (fortement alimentées dès la fin de la Vague 1) puis les collections 5, 7, 8, 10 à 15 au fil des Lots 3 à 5.

---

## Partie K — Plan de réalisation progressif par lots

Pour éviter tout lot trop volumineux et préserver la qualité historique, les **6 lots thématiques** sont découpés en **sous-lots de production de 8 à 10 fiches maximum**.

### LOT 1 — Compléter les bases historiques (24 fiches — 3 sous-lots)

| Sous-lot | Fiches concernées | Nb | Priorité | Difficulté doc. | Dépendances & contrôles qualité |
| --- | --- | ---: | :---: | :---: | --- |
| **1A — Masculin XVIe–XVIIIe** | `Pourpoint Renaissance`, `Haut-de-chausses`, `Justaucorps`, `Culotte à la française`, `Habit à la française`, `Gilet brodé (XVIIIe)`, `Redingote masculine`, `Pantalon de sans-culotte` | **8** | **P1** | Moyenne (sources Gallica/Met/MAD riches) | Enrichir également `GAR_VERTUGADIN`, `GAR_CORPS_BALEINE`, `GAR_FRAISE`. Vérifier liens bidirectionnels XVIe–XVIIIe. |
| **1B — Masculin XIXe & structures féminines** | `Frac masculin`, `Costume trois-pièces masculin`, `Jaquette`, `Smoking masculin (XIXe)`, `Manteau de cour (grand habit)`, `Robe mantoue`, `Robe de bal à crinoline`, `Robe princesse` | **8** | **P1** | Moyenne | Enrichir `GAR_CORSET` et `GAR_JUPON`. Garder `Smoking masculin (XIXe)` strictement distinct de `GAR_SMOKING_FEMININ`. |
| **1C — Nuances historiques féminines (option Vague 2)** | `Robe à la polonaise`, `Robe à la lévite`, `Robe de bal romantique`, `Chemise Garibaldi`, `Robe de visite`, `Robe de promenade`, `Corsage lingerie / chemisier Gibson`, `Robe Delphos` | **8** | **P2** | Moyenne–Élevée (`Fortuny` droits image) | Dépend de `1A`/`1B` pour l’équilibre global. Vérifier source muséale de chaque pièce. |

- **Intérêt pédagogique** : résorbe le déficit critique des XVIe–XVIIe siècles et fonde l’histoire du costume masculin en France.

### LOT 2 — Accessoires et chaussures (24 fiches — 3 sous-lots)

| Sous-lot | Fiches concernées | Nb | Priorité | Difficulté doc. | Dépendances & contrôles qualité |
| --- | --- | ---: | :---: | :---: | --- |
| **2A — Chapeaux et coiffes** | `Perruque in-folio`, `Coiffure à la Fontange`, `Tricorne`, `Chapeau haut-de-forme`, `Capeline romantique`, `Chapeau melon`, `Chapeau cloche`, `Chapeau géant Belle Époque` | **8** | **P1** | Moyenne | **Prérequis UI léger** : activer l’onglet `coiffures` dans `GarmentCatalog.tsx` dès que la catégorie n’est plus vide. |
| **2B — Chaussures et bottes** | `Souliers à talons rouges`, `Bottines à boutons / lacées`, `Chaussures Derby / Richelieu homme`, `Escarpin talon aiguille (stiletto)`, `Ballerine (Repetto)`, `Bottes go-go blanches`, `Baskets / sneakers`, `Bottine Tabi` | **8** | **P1** | Élevée (droits d’auteur XXe : Vivier, Repetto, Margiela) | **Prérequis UI léger** : activer l’onglet `chaussures` dans `GarmentCatalog.tsx`. Repli si pas d’image libre. |
| **2C — Sacs, gants, foulards et accessoires** | `Éventail`, `Châle en cachemire`, `Réticule`, `Ombrelle de soie`, `Carré de soie (Hermès)`, `Sac 2.55 (Chanel)`, `Sac Kelly (Hermès)`, `Gants glacés longs` | **8** | **P1 / P2** | Élevée pour `2.55` / `Kelly` (marques et droits) | Privilégier sources institutionnelles (Galliera, MAD, V&A). Aucune URL commerciale. |

- **Intérêt pédagogique** : active deux catégories techniques jusque-là vides (`coiffures`, `chaussures`) et consolide `accessoires`.

### LOT 3 — Lingerie et vêtements du quotidien (24 fiches — 3 sous-lots)

| Sous-lot | Fiches concernées | Nb | Priorité | Difficulté doc. | Dépendances & contrôles qualité |
| --- | --- | ---: | :---: | :---: | --- |
| **3A — Sous-vêtements et lingerie** | `Pantalette / culotte fendue`, `Chemise de jour (XIXe)`, `Cache-corset`, `Soutien-gorge moderne`, `Gaine élastique`, `Guêpière (Rochas)`, `Bas Nylon`, `Collant en nylon` | **8** | **P1** | Moyenne–Élevée (peu de photos libres XXe) | **Prérequis UI léger** : activer l’onglet `sous-vetements` dans `GarmentCatalog.tsx`. S’appuyer sur `SRC_BRUNA_DESSOUS` et `SRC_STEELE`. |
| **3B — Populaire, travail et sport historique** | `Carmagnole`, `Blouse ouvrière`, `Bleus de travail`, `Casquette ouvrière`, `Marinière`, `Costume de bain en laine`, `Tenue de tennis (1920s)`, `Polo Lacoste` | **8** | **P1** | Moyenne | Vérifier dates exactes (*marinière*, *polo L.12.12 1933*, *congés payés 1936*). Sources Gallica / musées d’arts et traditions. |
| **3C — Régionaux, professionnels et enfants** | `Coiffe bigoudène`, `Costume d’Arlésienne`, `Coiffe alsacienne`, `Veste de cuisinier`, `Blouse blanche`, `Robe d’avocat`, `Costume marin pour enfant`, `Tablier d’écolier` | **8** | **P2** | Moyenne–Élevée (terminologie régionale précise) | Éviter tout folklorisme ; distinguer les usages ruraux/urbains et dates de fixation des coiffes. |

- **Intérêt pédagogique** : transforme Modor d’une vitrine élitiste en véritable encyclopédie sociale de la mode en France.

### LOT 4 — XXe siècle et mouvements culturels (19 fiches — 2 sous-lots)

| Sous-lot | Fiches concernées | Nb | Priorité | Difficulté doc. | Dépendances & contrôles qualité |
| --- | --- | ---: | :---: | :---: | --- |
| **4A — 1910–1949 : guerres, sports et ruptures** | `Jupe entravée`, `Trench-coat`, `Robe et tailleur en jersey`, `Petite robe noire (1926)`, `Robe de style (Lanvin)`, `Pyjama de plage`, `Blouson aviateur`, `Costume zazou`, `Bikini (1946)` | **9** | **P1 / P2** | Moyenne–Élevée (droits d’auteur années 1920–1940) | Enrichir `GAR_TAILLEUR_FEMININ` (volet années 1930). Ne **pas** recréer `Robe corolle` (`DOUBLON` de `GAR_NEW_LOOK`). |
| **4B — 1950–1999 : couture, pop et contre-cultures** | `Tailleur Chanel`, `Robe-sac`, `Jupe crayon`, `Jean denim`, `Caban`, `Robe en disques (Rabanne)`, `Saharienne`, `Robe paysanne / bohème`, `Robe bandage (Alaïa)`, `Veste déconstruite` | **10** | **P1 / P2** | Élevée (droits d’auteur iconographiques) | Repli `images: []` ou photo muséale CC/DP vérifiée. Prévoir la révision de `GARMENT_WITHOUT_IMAGE` uniquement si politique d’avertissement assumée. |

- **Intérêt pédagogique** : renforce `PER_XX_1910_1920`, `PER_XX_1930_1940`, `PER_XX_1990_2000` et documente le prêt-à-porter et les mouvements culturels.

### LOT 5 — Mode contemporaine / XXIe siècle (8 fiches — 1 sous-lot)

| Sous-lot | Fiches concernées | Nb | Priorité | Difficulté doc. | Dépendances & contrôles qualité |
| --- | --- | ---: | :---: | :---: | --- |
| **5A — 2000–2026 : streetwear, tech & durabilité** | `Jean baggy`, `Pantalon cargo`, `Jean taille basse`, `Costume slim`, `Streetwear de luxe`, `Mini-sac iconique (Le Chiquito)`, `Pièce upcyclée / patchwork couture`, `Costume fluide non genré` | **8** | **P1 / P2** | Élevée (droits d’image quasi tous protégés, recul historique limité) | **Prérequis UI léger** : ajouter `21` au filtre de siècle dans `GarmentCatalog.tsx`. Distinguer fait établi et tendance récente. |

- **Intérêt pédagogique** : corrige l’absence totale de fiches portant `century: 21` et illustre la transition écologique et inclusive.

### LOT 6 — Créateurs, maisons et métiers (22 notices — 2 sous-lots prioritaires + 1 optionnel)

| Sous-lot | Notices concernées | Nb | Priorité | Difficulté doc. | Dépendances & contrôles qualité |
| --- | --- | ---: | :---: | :---: | --- |
| **6A — Grands couturiers absents (XIXe–mi-XXe)** | `Jacques Doucet`, `Callot Sœurs`, `John Redfern`, `Mariano Fortuny`, `Lucien Lelong`, `Marcel Rochas`, `Nina Ricci`, `Robert Piguet`, `Jacques Fath` | **9** | **P1** | Moyenne (portraits DP/CC à vérifier sur Gallica/Wikimedia) | Mise à jour bidirectionnelle `period.designerIds ↔ designer.periodIds` dans `src/data/periods.ts`. |
| **6B — Métiers d’art, image & créateurs contemporains** | `Caroline Reboux`, `Roger Vivier`, `Christian Louboutin`, `Maison Lesage`, `René Gruau`, `Hedi Slimane` | **6** | **P1** | Élevée (droits d’auteur XXe–XXIe : repli monogramme autorisé pour `designers`) | Permet d’atteindre exactement **50 créateurs** (`35 + 9 + 6`). |
| **6C — Seconde vague créateurs (optionnel)** | `Edward Molyneux`, `Jacques Heim`, `Jacques Griffe`, `Jean Dessès`, `Guy Laroche`, `Emanuel Ungaro`, `Nicolas Ghesquière`, `Phoebe Philo` | **8** | **P2** | Élevée | À n’engager qu’après clôture des Lots 1 à 6B et vérification biographique. |

> **Feuille de route réaliste vers la cible du brief (68–70 vêtements, 45–50 créateurs)** :  
> - **Jalon 1 (+24 vêtements → 58 fiches)** : exécuter **1A (8) + 1B (8) + 2A (8)**.  
> - **Jalon 2 — Cible du brief (+12 vêtements → 70 fiches ; +15 créateurs → 50 notices)** : ajouter une sélection **2B (4) + 3A (4) + 3B (4)**, puis **6A (9) + 6B (6)**. *(Alternative : inclure 4 fiches de **5A** pour activer le filtre `21e` dès le Jalon 2 en décalant 4 fiches vers la vague suivante.)*  
> - **Jalon 3 — Parcours complet (longue traîne)** : achever l’intégralité des sous-lots `1A` à `5A` (+99 → **133 vêtements**) et `6A` à `6C` (+23 → **58 créateurs**).

---

## Partie L — Standard éditorial des futures fiches

### L.1. Correspondance avec le schéma TypeScript actuel (`src/types/index.ts`)

Le modèle actuel **ne doit pas être réinventé** sans nécessité démontrée. Chaque exigence éditoriale trouve déjà sa place dans les champs existants (les champs marqués *« futur »* relèvent uniquement de l’analyse technique en Partie M.2).

**Pour une fiche vêtement / structure (`Garment`)** :

| Information éditoriale attendue | Champ actuel (`Garment`) | Consigne de rédaction |
| --- | --- | --- |
| Identifiant unique | `id` | Format `GAR_NOM_EN_MAJUSCULES` (ASCII, jamais renommé après publication). |
| Nom principal | `name` | Terme canonique en français (sans parenthèses superflues). |
| Appellations alternatives | `definition` *(+ `HISTORICAL_SYNONYMS`)* | Mentionner synonymes, noms d’époque ou termes étrangers dès la première phrase. |
| Catégorie | `category` | Une des 13 valeurs de `GarmentCategory`. |
| Périodes historiques | `periodIds` | Liste exacte d’IDs `PER_*` **miroir strict** de `period.garmentIds`. |
| Siècle principal | `century` | Siècle de popularisation ou d’apogée principale (`16..21`). |
| Dates approximatives | `eraDates` | Distinguer apparition, popularisation, apogée et revivals (ex. `vers 1770 – 1785`). |
| Public concerné | `definition` / `socialContext` *(futur champ `public`)* | Préciser explicitement féminin, masculin, mixte ou enfant dans la phrase d’accroche. |
| Description & rôle anatomique | `definition`, `anatomicalRole` | 1 à 2 phrases factuelles ; fonction corporelle et mécanique. |
| Coupe et construction | `constructionDetails` | Assemblage, coutures, fermetures, armatures, doublures. |
| Matières et techniques | `materials` | Tableau de 3 à 6 matières historiquement attestées. |
| Origines & évolution historique | `evolution` | Distinguer explicitement **création française**, **adaptation française** ou **influence étrangère**. |
| Contexte social, culturel & usage | `socialContext` | Milieux sociaux, circonstances d’usage (cour, ville, travail, sport, deuil, cérémonie), enjeux symboliques. |
| Effet sur la silhouette | `silhouetteEffect` | Impact visuel mesurable (taille, hanches, épaules, longueur) et lien éventuel avec `SIL_*`. |
| Créateurs / fiches connexes | prose de `socialContext` / `evolution` | Citer les créateurs attestés sans dupliquer de données. |
| Références documentaires | `sourceIds` | Au moins **1 à 3** identifiants `SRC_*` vérifiés ; jamais de blog commercial unique. |
| Références iconographiques | `images` (`ImageCredit[]`) | Métadonnées complètes (`id`, `title`, `author`, `year`, `institution`, `license` dans `VALID_IMAGE_LICENSES`, `sourceUrl` précis non racine, `imageUrl` local `/images/historical/...`, `caption`, `type`). |

**Pour une fiche créateur / maison / métier (`Designer`)** :

| Information éditoriale attendue | Champ actuel (`Designer`) | Consigne de rédaction |
| --- | --- | --- |
| Identifiant unique | `id` | Format `DES_NOM_EN_MAJUSCULES`. |
| Identité / nom professionnel | `name` | Nom usuel (+ nom de naissance entre parenthèses si différent). |
| Dates de vie | `birthYear`, `deathYear?` | Entiers vérifiés ; `deathYear` omis si vivant ; aucune date inventée. |
| Nationalité civile | `nationality` | Nationalité civile attestée (sans amalgame avec le pays d’activité de la maison). |
| Maison / marque | `fashionHouse` | Adresse historique si établie et rôle (fondateur, directeur artistique). |
| Périodes d’activité | `activeDecades`, `periodIds` | `periodIds` **miroir strict** de `period.designerIds`. |
| Biographie, formation, parcours | `biography` | 120–220 mots neutres, sourcés, distinguant formation, ouverture de maison et jalons majeurs. |
| Innovations techniques | `innovations` | 2 à 5 apports précis et vérifiés (pas de superlatifs creux). |
| Créations emblématiques | `iconicCreations` | 2 à 5 pièces attestées (liées au vocabulaire du catalogue). |
| Influence & héritage | `historicalInfluence` | Portée mesurable dans l’histoire de la mode française et internationale. |
| Citation (optionnelle) | `quote?` | Uniquement si sourcée et authentifiée ; **sinon omettre**. |
| Sources & portrait | `sourceIds`, `images` | `sourceIds` obligatoires ; `images: []` (repli monogramme) autorisé si droits réservés. |

### L.2. Règles de rigueur historique et de gestion de l’incertitude

- Distinguer systématiquement : **fait établi** (*datation par brevet, défilé ou inventaire muséal*), **datation approximative** (*mention « vers AAAA »*), et **attribution discutée** (*formulation prudente « souvent attribué à », « selon certains historiens »*).
- Ne jamais présenter une information non vérifiée comme certaine ni utiliser une citation apocryphe.
- Toujours préciser les **origines étrangères** d’un vêtement popularisé en France (ex. *trench-coat*, *denim*, *duffle-coat*, *vertugadin*, *spencer*, *smoking*).

---

## Partie M — Sources, iconographie, risques et analyse technique éventuelle

### M.1. Sources institutionnelles et protocole iconographique

- **Institutions prioritaires** (domaines de référence vérifiés) :
  - Palais Galliera — `https://www.palaisgalliera.paris.fr/` (`SRC_GALLIERA`)
  - Musée des Arts Décoratifs (MAD Paris) — `https://madparis.fr/` (`SRC_MAD_PARIS`)
  - The Metropolitan Museum of Art — `https://www.metmuseum.org/art/collection` (`SRC_MET_COSTUME`)
  - Victoria and Albert Museum — `https://collections.vam.ac.uk/` *(nouvelle source `SRC_VAM` à ajouter lors du Lot 1 si utilisée)*
  - Bibliothèque nationale de France — `https://www.bnf.fr/` et Gallica — `https://gallica.bnf.fr/` (`SRC_BNF_GALLICA`)
  - Paris Musées Collections — `https://www.parismuseescollections.paris.fr/` *(à référencer en complément de Galliera/Carnavalet)*
- **Règles de validation automatique existantes (`src/services/validation.ts`)** :
  - `license` doit appartenir à la liste blanche `VALID_IMAGE_LICENSES` (12 libellés exacts : `Domaine Public`, `Domaine Public (Gallica BnF)`, `CC0`, `CC0 (Open Access)`, `CC BY 2.0/3.0/4.0`, `CC BY-SA 2.0/3.0/4.0`, `No restrictions`, `Schéma Pédagogique Original`).
  - `sourceUrl` ne doit **jamais** pointer vers une racine générique (`GENERIC_SOURCE_ROOTS`).
  - Chaque `imageUrl` doit être unique dans le dépôt, stockée localement sous `/images/historical/` (pour le fonctionnement PWA hors-ligne) et sans doublon SHA-256.
  - Distinguer explicitement `type: 'patrimoine'`, `'schema'` et `'reconstitution'`.
  - **Ne jamais inventer une URL ni une licence**. Pour les créateurs/pièces contemporains sous droits d’auteur, préférer un repli typographique ou un schéma pédagogique original plutôt qu’une image non libre.

### M.2. Analyse distincte d’une éventuelle évolution technique (NON exécutée ici)

| Évolution envisagée | Pourquoi nécessaire | Données impactées | Composants impactés | Risques de régression | Tests nécessaires |
| --- | --- | --- | --- | --- | --- |
| **Exposer les 3 catégories vides (`sous-vetements`, `chaussures`, `coiffures`)** | Elles existent déjà dans `GarmentCategory` mais sont masquées dans l’UI | Aucune modification de schéma (dès que les Lots 2A, 2B, 3A ajoutent des fiches) | `src/components/garments/GarmentCatalog.tsx` (`CATEGORIES`) | Mineur : barre de filtres plus large sur mobile (défilement horizontal déjà géré) | `typecheck`, `lint`, `test:e2e` (navigation/filtres), `axe-core` |
| **Ajouter le bouton de filtre `21e` siècle** | Dès le Lot 5A, des fiches auront `century: 21` | Aucune modification de schéma (`Century` inclut déjà `21`) | `src/components/garments/GarmentCatalog.tsx` (ligne 144) | Mineur | `typecheck`, `test:e2e`, `build` |
| **Ajouter `public` / `usage` / `origineGeo` optionnels sur `Garment`** | Filtrer le masculin, l’enfant, le populaire, le sport et l’origine géographique | `src/types/index.ts`, `src/data/garments.ts` (champs **optionnels** pour préserver 100 % de rétrocompatibilité) | `GarmentCatalog.tsx`, `search.ts`, `validation.ts` | Faible si optionnels ; moyen si nouveaux filtres UI | `vitest` (`integrity`, `validation`, `search`), `typecheck`, `test:e2e` |
| **Ajouter le modèle de collections transversales** | Matérialiser les 15 parcours éditoriaux de la Partie J | Nouveau fichier `src/data/collections.ts` (références d’IDs uniquement, zéro duplication) | Nouvelle vue ou section de navigation (hors refonte) | Moyen : impact UX et routage par onglets | `integrity.test.ts`, `test:e2e`, `build`, contrôle PWA |
| **Ouvrir `Century` au Moyen Âge (< 1500)** | Uniquement si la décision P4 d’étendre le périmètre avant 1500 est validée | `Century`, `periods.ts`, `silhouettes.ts`, `quizzes.ts` | `TimelineView`, `GarmentCatalog`, `validation.ts` | **Élevé** (change le contrat éditorial « XVIe–XXIe ») | Suite complète + audit landing page |

### M.3. Risques éditoriaux, juridiques et dépendances

- **Risque iconographique (élevé sur XXe–XXIe)** : environ la moitié des fiches des Lots 2B, 2C, 4B, 5A et 6B concernent des créations post-1950 souvent protégées. *Mitigation* : vérifier les collections Open Access du Met / RISD / Paris Musées ou réaliser des schémas vectoriels pédagogiques originaux ; utiliser `images: []` pour les créateurs sans portrait libre (comme les 5 déjà gérés).
- **Risque d’anachronisme ou d’anglocentrisme** : plusieurs pièces majeures (*trench*, *jean*, *smoking*, *polo*, *sneakers*, *cargo*) ont une origine étrangère. *Mitigation* : appliquer systématiquement la grille d’origine (création / adaptation / influence) de la Partie E.3.
- **Risque d’incohérence bidirectionnelle & poids PWA** : chaque lot modifie `garments.ts` ou `designers.ts` **et** `periods.ts`. L’ajout de ~50 images locales alourdit le pré-cache du service worker (`vite-plugin-pwa`). *Mitigation* : optimiser chaque image (compression JPEG/WebP raisonnable), dédupliquer en SHA-256 et exécuter `npm test` (`integrity.test.ts`, `images-integrity.test.ts`), `npm run check:links`, `npm run typecheck`, `npm run lint`, `npm run build` et `npm run test:e2e` à la fin de **chaque** lot.
- **Risque de surcharge des filtres & de l’UX** : conserver un design sobre et ne pas multiplier les onglets avant que les données correspondantes ne soient réellement publiées.
- **Dépendances inter-lots** : `1A` et `1B` précèdent `1C` ; l’ajout des fiches `2A`, `2B` et `3A` précède l’activation des filtres `coiffures`, `chaussures`, `sous-vetements` ; `5A` précède l’activation du filtre `21e` ; les nouveaux IDs `GAR_*` doivent exister avant de les lier dans les `COLLECTIONS` ou les quiz.

---

## Partie N — Recommandations finales

1. **Commencer par la qualité des fondations (Lots 1A, 1B, 2A, 2B, 3A, 3B)** plutôt que par le volume : ce sont ces pièces qui corrigent les quatre angles morts majeurs (masculin, chaussures, coiffures, sous-vêtements/populaire) avec le meilleur ratio impact pédagogique / risque juridique.
2. **Respecter la cadence de 8 à 10 fiches par lot** (environ 3 à 4 missions distinctes pour atteindre **60–70 vêtements** et **45–50 créateurs** sans dégrader la vérification historique ni les tests automatisés).
3. **Maintenir la politique stricte « 0 doublon / 0 source inventée »** : laisser en `P4` toute information non vérifiée (Moyen Âge, `Marguerite`/`Maggy Rouff`, `Augustabernard`, nominations 2024–2026) et ne pas recréer `Robe corolle` (`GAR_NEW_LOOK`).
4. **Ne lancer les évolutions techniques mineures qu’au moment où les données les rendent utiles** : exposer `coiffures`, `chaussures`, `sous-vetements` et `21e` dans `GarmentCatalog.tsx` au fur et à mesure des lots livrés, et réserver l’introduction des champs optionnels (`public`, `usage`, `origineGeo`) et des collections transversales à un jalon dédié après stabilisation du Jalon 1.
5. **Corriger opportunément deux micro-écarts documentaires** relevés lors de l’audit (à traiter lors d’un lot d’entretien dédié) : la description de `GAR_MANCHE_GIGOT` / `GAR_MINI_JUPE` dans `docs/GUIDE_EDITORIAL.md` et l’ajout des synonymes manquants (`robe battante`, `chemise à la reine`, `balantine`, `corolle`) dans `src/services/search.ts`.

---

*Voir le document compagnon synthétique directement exploitable pour l’exécution des futurs lots : `docs/EDITORIAL_CATALOGUE_ROADMAP.md`.*
