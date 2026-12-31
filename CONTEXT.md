# CONTEXT.md — Contexte du Projet Modor

## 1. Origine & Vocation du Projet

**Modor** est une encyclopédie muséale interactive, accessible et autonome consacrée à l'histoire de la mode féminine en France, depuis la Renaissance (vers 1500) jusqu'au XXIe siècle (2026).

Le projet a été développé en réponse aux besoins des étudiants, chercheurs, créateurs et amateurs d'histoire du costume souhaitant :
- Visualiser objectivement l'impact des sous-structures mécaniques (vertugadins, paniers à coudes, crinolines cages en acier, tournures « faux-cul », corsets baleinés) sur la métamorphose des silhouettes féminines.
- Disposer d'une ressource rigoureusement documentée, traçable et respectueuse des collections patrimoniales (fonds BnF Gallica, Palais Galliera, MAD Paris, The MET).
- Consulter l'ensemble des données, fiches et planches graphiques de façon **100% hors-ligne**, sans dépendance vis-à-vis d'un serveur ou d'une connexion internet.
- Bénéficier d'une interface adaptée aussi bien aux spécialistes qu'aux utilisateurs novices grâce à une navigation claire et des explications contextuelles permanentes.

---

## 2. Principes Fondateurs & Règles d'Architecture

### A. Autonomie & Respect de la Vie Privée
- **Zéro base de données distante / Zéro backend propriétaire** : L'application est un SPA compilé statiquement fonctionnant exclusivement dans le navigateur de l'utilisateur.
- **Stockage 100% Local** : Toutes les données personnelles (marquages de favoris, notes de recherche, scores de quiz, historique de consultation) sont conservées dans le `localStorage` de l'appareil.
- **Zéro pistage publicitaire ou analytique** : Aucun tracker, cookie tiers ou télémétrie n'est employé.

### B. Fiabilité & Continuité Hors-Ligne (PWA)
- L'application est enregistrée en tant que Progressive Web App (PWA).
- Le Service Worker implémente une stratégie de cache hybride permettant la consultation intégrale des fiches et des données statiques même sans réseau.
- Un système de surveillance en arrière-plan vérifie automatiquement les mises à jour sans bloquer l'usage.

### C. Décharge de Responsabilité & Cadre Juridique
- Une clause exonératoire de responsabilité est explicitement stipulée dans le parcours d'accueil (Onboarding) et dans les paramètres : l'auteur et éditeur décline expressément toute responsabilité quant aux données historiques, dates, attributions ou descriptions techniques fournies, ces dernières étant fournies à titre culturel et didactique.

---

## 3. Structure Fonctionnelle de l'Application

Les fonctionnalités sont réparties selon une arborescence claire, accessible depuis la barre supérieure et le **Menu Hamburger Catégorisé** :

1. **Histoire & Époques** :
   - *Frise Chronologique* : 22 époques de 1500 à 2026 structurées selon 19 rubriques normalisées.
   - *Galerie Iconographique* : Consultation des gravures, peintures et photographies d'époque.
2. **Morphologie & Silhouettes** :
   - *Comparateur de Silhouettes* : Canon de proportion normalisé (8,5 têtes), calques d'armature et métriques comparatives.
   - *Anatomie du Costume* : Dissection interactive par hotspots sur le corps du mannequin.
3. **Vestiaire & Haute Couture** :
   - *Catalogue des Vêtements & Structures* : Fiches illustrées des 42 pièces historiques avec planches et clichés issus de musées et collections publiques.
   - *Panthéon des Créateurs* : 35 biographies documentées des grands couturiers, couturières et modistes.
4. **Pédagogie & Recherche** :
   - *Grand Quiz de la Mode* : 18 questions d'érudition réparties par siècles.
   - *Recherche Globale* : Recherche instantanée plein texte (`Ctrl+K`).
5. **Espace Personnel** :
   - *Favoris & Notes Locales* : Sélection privée et carnet de recherche.
   - *Export / Import JSON versionné* : Sauvegarde atomique avec validation stricte de schéma.
6. **Système & Application** :
   - *Paramètres Système* : Version, date de sortie, vérification manuelle et purge complète du cache.
   - *Guide d'Accueil & Mentions Légales* : Onboarding interactif et clause de non-responsabilité.
   - *Bouton d'Installation PWA* : Ajout sur écran d'accueil mobile et desktop.

---

## 4. Données & Typologie des Modèles

L'ensemble des données est centralisé dans des fichiers TypeScript typés de manière stricte dans `src/data/` :
- `periods.ts` : 22 périodes historiques respectant l'interface `Period`.
- `garments.ts` : 42 fiches de vêtements (dont 8 pièces masculines XVIe–XVIIIe) et structures avec photographies d'archives et notices techniques.
- `designers.ts` : 35 fiches de créateurs avec clichés d'époque et innovations stylistiques.
- `silhouettes.ts` : Définitions vectorielles SVG paramétriques des silhouettes.
- `anatomy.ts` : Modèles anatomiques et coordonnées des points tactiles.
- `quizzes.ts` : Banque de questions avec justifications documentaires.
- `sources.ts` : Répertoire des 13 sources institutionnelles et bibliographiques de référence (Galliera, BnF Gallica, MAD Paris, The MET, Racinet, Quicherat, Bocher, Leloir, Bruna & Demey, Bruna, Steele, Fondation Alaïa, FHCM).

---

## 5. Environnement d'Exécution & Déploiement

- **Serveur de développement** : Vite sur le port 3000.
- **Framework** : React 19 avec TypeScript.
- **Styles** : Tailwind CSS v4.
- **Hébergement** : 100% compatible Cloudflare Pages, Vercel, Netlify, serveurs statiques Nginx ou GitHub Pages.

---

## 6. 🏛️ Historique du Développement (ce qui a été réalisé)

| Date | Version / commit | Réalisation |
| --- | --- | --- |
| 2026-10-31 | `1.0.0` | Fondations de l'application : React 19 + Vite + TypeScript strict, 22 périodes, silhouettes vectorielles, catalogue initial de 22 vêtements, créateurs, quiz, recherche globale, favoris et notes locales, PWA hors-ligne. |
| 2026-11-04 | `1.0.1` | Métadonnées d'images enrichies, validation (`src/services/validation.ts`), accessibilité et outillage. |
| 2026-11-05 | `1.1.0` | Onboarding en 3 étapes, clause de non-responsabilité, infobulles `HelpTooltip`, mises à jour automatiques. |
| 2026-11-07 | `1.2.0` → `1.5.0` | Barre de navigation rapide (QuickNavBar), +12 créateurs (35 au total), +12 vêtements (34 au total), nouveaux filtres de catégories. |
| 2026-11-08/09 | — | Landing page (`landing/`), métriques projet, repli d'images. |
| 2026-12-11 | `1.5.1` | Audit documentaire et iconographique complet : 13 sources corrigées, 89 images locales normalisées (licences en liste blanche, `sourceUrl` précis, SHA-256 unique), symétrie bidirectionnelle à 100 %, routage par hash. Rapports dans `docs/audit-content/`. |
| 2026-12-28 | `eb03df5` | Routage par hash consolidé, version exposée depuis `package.json`, documentation mise à jour. |
| 2026-12-30 | `7c9891d` | Accessibilité : contrastes corrigés, `aria-label` manquants, Playwright + axe-core (`npm run test:e2e`), workflow CI GitHub (`.github/workflows/ci.yml`). |
| 2026-12-30 | `a34b6d8` | Plan d'extension éditoriale : `docs/EDITORIAL_CATALOGUE_EXPANSION_PLAN.md` (audit de 429 candidats, priorités P1–P4, standard éditorial Partie L, protocole iconographique Partie M) et `docs/EDITORIAL_CATALOGUE_ROADMAP.md` (15 sous-lots). |
| 2026-12-30 | `1e701ee` | Démarrage puis mise en pause du sous-lot 1A ; documentation de reprise (README, CONTEXT, CHANGELOG). |
| 2026-12-31 | `1.6.0` | **Sous-lot 1A livré** : 8 fiches masculines XVIe–XVIIIe, 3 fiches enrichies, 8 images, 12 synonymes, filtres renommés, compteurs et version mis à jour. |

**État chiffré de référence (v1.6.0)** : 22 périodes · 42 vêtements (dont 8 masculins) · 35 créateurs (30 portraits, 5 monogrammes) · 13 silhouettes · 4 modèles anatomiques (30 hotspots) · 18 questions de quiz · 13 sources · 97 images locales (dont 3 schémas SVG) · 82 tests Vitest (assertions étendues).

---

## 7. 📍 Journal d'avancement & point de reprise

> [!IMPORTANT]
> **Point de reprise actuel : sous-lot 1B** (voir §7.7). Le sous-lot 1A est terminé et publié en v1.6.0 (§7.6 bis). Les §7.1 à 7.3 sont conservés comme historique de la session du 30 décembre.

### 7.1. Session du 30 décembre 2026 — ce qui a été fait

1. **Synchronisation vérifiée** : `main` local identique à `origin/main` (0 commit d'écart) avant le travail.
2. **Lecture de la feuille de route** : les 15 sous-lots sont tous au statut `[ ]` ; le premier à exécuter est **1A — Masculin XVIe–XVIIIe**.
3. **Sous-lot 1A lancé** — étapes réalisées :
   - ✅ Étude du schéma `Garment` (`src/types/index.ts`), du standard éditorial (Partie L du plan), des règles d'images (`VALID_IMAGE_LICENSES`, `GENERIC_SOURCE_ROOTS` dans `src/services/validation.ts`) et des tests d'intégrité.
   - ✅ **Contrôle anti-doublon** : aucun des 8 termes (`pourpoint`, `haut-de-chausses`, `justaucorps`, `culotte` masculine, `habit à la française`, `gilet`, `redingote` masculine, `sans-culotte`) n'existe dans `src/data/*.ts` ni dans `HISTORICAL_SYNONYMS` (`src/services/search.ts`). Seuls voisins à **ne pas confondre** : `GAR_REDINGOTE_FEMININE` (fiche distincte, féminine) et `GAR_JUPE_CULOTTE`.
   - 🟡 **Recherche iconographique entamée** sur Wikimedia Commons (API parfois saturée : erreur `cirrussearch-too-busy-error`, il suffit de réessayer avec une pause). Pistes trouvées, **non encore téléchargées ni vérifiées notice par notice** :
     - `File:Suit_MET_DT207687.jpg` — habit complet (habit, veste, culotte), The Met, **CC0**, daté 1774–92 → candidat pour *Habit à la française* (et/ou *Culotte*, *Gilet*).
     - `File:Suit_MET_CI27.300dpi.jpg` — même ensemble The Met, **CC0**, 1774–92 (vue alternative ; ne garder qu'un seul cliché pour éviter les doublons visuels).
     - `File:Pak (habit à la française) Pak of habit à la française, BK-BR-331.jpg` — Rijksmuseum, **CC0**, vers 1775–1785 → alternative pour *Habit à la française*.
     - `File:Tröja - Livrustkammaren - 2673.tif` — pourpoint (tröja) des années 1620, Livrustkammaren, **Domaine public** → candidat pour *Pourpoint* (convertir le TIFF en JPEG optimisé).
     - `File:William Parker, 4th Baron Monteagle and 11th Baron Morley by John de Critz.jpg` — portrait vers 1615, **Domaine public** → candidat pour *Haut-de-chausses* / *Pourpoint* (portrait anglais : le préciser dans la légende).
     - `File:Anonym Erzherzog Karl II.jpg` — portrait 1569, **Domaine public** → autre candidat *Haut-de-chausses* (portrait autrichien).
     - À chercher encore : *Justaucorps* (fin XVIIe), *Gilet brodé* (MET / Rijksmuseum « waistcoat »), *Redingote masculine* (vers 1785–1800), *Pantalon de sans-culotte* (gravures révolutionnaires BnF/Carnavalet : Boilly, *Le Chanteur Chénard en sans-culotte*, 1792, Musée Carnavalet — vérifier licence CC0 Paris Musées).
   - ⛔ **Aucune modification de code ni de données** : `src/data/garments.ts`, `src/data/periods.ts` et `public/images/historical/` sont intacts. Aucune image téléchargée.

### 7.2. Décisions préparées pour le sous-lot 1A (à confirmer à la reprise)

| Fiche (ID proposé) | `category` | `century` | `periodIds` (miroir obligatoire dans `periods.ts`) | `eraDates` indicatif |
| --- | --- | :---: | --- | --- |
| Pourpoint (`GAR_POURPOINT`) | `vestes` | 16 | `PER_RENAISSANCE`, `PER_BAROQUE_LOUIS_XIV` | XIVe s. – vers 1670 (apogée 1540–1640) |
| Haut-de-chausses (`GAR_HAUT_DE_CHAUSSES`) | `pantalons` | 16 | `PER_RENAISSANCE`, `PER_BAROQUE_LOUIS_XIV` | vers 1520 – 1670 (trousses, grègues, rhingrave) |
| Justaucorps (`GAR_JUSTAUCORPS`) | `vestes` (ou `manteaux`) | 17 | `PER_BAROQUE_LOUIS_XIV`, `PER_ROCOCO_XVIII` | vers 1665 – 1730 |
| Culotte à la française (`GAR_CULOTTE`) | `pantalons` | 18 | `PER_BAROQUE_LOUIS_XIV`, `PER_ROCOCO_XVIII`, `PER_REVOLUTION_DIRECTOIRE` | vers 1670 – 1830 |
| Habit à la française (`GAR_HABIT_FRANCAISE`) | `vestes` | 18 | `PER_ROCOCO_XVIII`, `PER_REVOLUTION_DIRECTOIRE` | vers 1730 – 1790 (habit de cour ensuite) |
| Gilet brodé (`GAR_GILET_BRODE`) | `vestes` | 18 | `PER_ROCOCO_XVIII`, `PER_REVOLUTION_DIRECTOIRE` | veste à manches puis gilet sans manches, vers 1700 – 1800 |
| Redingote masculine (`GAR_REDINGOTE_MASCULINE`) | `manteaux` | 18 | `PER_ROCOCO_XVIII`, `PER_REVOLUTION_DIRECTOIRE`, `PER_XIX_EMPIRE` | de l'anglais *riding coat*, en France vers 1725, généralisée vers 1780 |
| Pantalon de sans-culotte (`GAR_PANTALON_SANS_CULOTTE`) | `pantalons` | 18 | `PER_REVOLUTION_DIRECTOIRE` | 1789 – 1795 |

- **Enrichissements prévus (sans changer les IDs)** : `GAR_VERTUGADIN` (distinguer clairement vertugadin espagnol / « à la française » en bourrelet et la chronologie française), `GAR_CORPS_BALEINE` (corps d'enfant, corps de cour, distinction corps/corset), `GAR_FRAISE` (port masculin explicite, rabat et col Médicis, liens avec `GAR_POURPOINT`).
- **Point de vigilance « public »** : le standard (Partie L) impose de préciser *masculin* dès la première phrase de `definition`. Le type `Garment` n'a pas encore de champ `public` (évolution optionnelle gelée, Partie M.2).
- **Libellés UI** : les catégories `vestes` (« Vestes & Tailleurs »), `pantalons` (« Pantalons & Jupe-culottes ») et `manteaux` (« Manteaux & Redingotes ») recevront des pièces masculines ; envisager d'ajuster les libellés dans `src/components/garments/GarmentCatalog.tsx` (lignes 15–27) sans créer de nouvelle catégorie.
- **Contrat éditorial** : `CONTEXT.md` (§1), le README et la landing parlent de « mode **féminine** en France ». L'ouverture au vestiaire masculin (souhaitée par la roadmap, titrée « La mode en France ») implique de reformuler ces accroches — à arbitrer avec l'auteur avant publication.
- **Sources** : `SRC_QUICHERAT`, `SRC_LELOIR`, `SRC_RACINET`, `SRC_MET_COSTUME`, `SRC_BNF_GALLICA`, `SRC_BRUNA_DEMEY` couvrent le lot. Ajouter `SRC_VAM` (Victoria and Albert Museum, `https://collections.vam.ac.uk/`) **uniquement** si une notice V&A est réellement utilisée ; envisager aussi une source Rijksmuseum si ses clichés CC0 sont retenus.

### 7.3. Reprise du sous-lot 1A — étapes (✅ toutes réalisées le 31 décembre 2026)

1. Finaliser la recherche iconographique (1 image libre par fiche minimum) : vérifier sur la page Commons/musée l'auteur, la date, l'institution et la licence exacte (libellé de `VALID_IMAGE_LICENSES`), retenir un `sourceUrl` précis (jamais une racine générique).
2. Télécharger dans `public/images/historical/` en noms `snake_case` explicites (ex. `pourpoint_livrustkammaren.jpg`), compresser (JPEG ≈ 1600 px de haut max, `sharp` est disponible en devDependency), vérifier l'unicité SHA-256. Mettre à jour le manifeste `scripts/download_all_wiki_images.mjs`. Si aucune image libre n'existe : schéma pédagogique SVG original (`type: 'schema'`, licence `Schéma Pédagogique Original`).
3. Rédiger les 8 fiches dans `src/data/garments.ts` (insérer chronologiquement près des fiches XVIe–XVIIIe) avec **tous** les champs : `definition` (public + synonymes d'époque), `anatomicalRole`, `constructionDetails`, `materials` (3–6), `socialContext`, `evolution` (création / adaptation française / influence étrangère), `silhouetteEffect`, `images`, `sourceIds` (1–3). Formulations prudentes pour les datations incertaines (Partie L.2).
4. Enrichir `GAR_VERTUGADIN`, `GAR_CORPS_BALEINE`, `GAR_FRAISE` (texte uniquement, IDs et images inchangés).
5. Ajouter les IDs dans `garmentIds` des périodes concernées de `src/data/periods.ts` (symétrie stricte) ; enrichir si utile les textes `clothingDescription` des périodes XVIe–XVIIIe.
6. Ajouter des synonymes dans `HISTORICAL_SYNONYMS` (`src/services/search.ts`) : `trousses`, `grègues`, `chausses`, `rhingrave`, `veste` (XVIIIe), `habit habillé`, `riding coat`, `sans-culotte`, `carmagnole` (attention : la *Carmagnole* fait l'objet d'une fiche future du lot 3B — ne pas créer de doublon).
7. **Mettre à jour les tests dépendant des comptes** :
   - `src/test/images-integrity.test.ts` : nombre total d'images (89 → 89 + nouvelles) et nombre de schémas SVG (3) ; libellé du test.
   - `src/test/landing.test.ts` : `garmentsCount` / `HISTORICAL_GARMENTS.length` (34 → 42) ; mettre à jour `METRICS` (landing).
   - `src/test/integrity.test.ts` : ajouter les 8 nouveaux IDs à la liste des pièces indispensables.
8. Mettre à jour les compteurs documentaires : README (badges et textes « 34 pièces », « 89 œuvres »), `CONTEXT.md` §3–4, `docs/GUIDE_EDITORIAL.md`, `docs/SOURCES_ET_LICENCES.md`, `docs/TESTS.md`, landing (`landing/`), `metadata.json` si concerné.
9. Valider : `npm run lint`, `npm run typecheck`, `npm test`, `npm run check:links` (nouvelles URLs), `npm run build`, `npm run test:e2e` (si `GarmentCatalog.tsx` modifié).
10. Cocher `1A` dans `docs/EDITORIAL_CATALOGUE_ROADMAP.md`, ajouter l'entrée de version au `CHANGELOG.md` (proposition : **v1.6.0**, avec `package.json` et `APP_VERSION` / `src/test/updates-and-onboarding.test.ts` à aligner), commit puis push.

### 7.4. Suite du programme après 1A (ordre recommandé de la roadmap)

| Ordre | Sous-lot | Contenu | Prérequis technique |
| :---: | --- | --- | --- |
| 2 | **1B** | Frac, costume trois-pièces, jaquette, smoking masculin XIXe, manteau de cour, robe mantoue, robe de bal à crinoline, robe princesse + enrichir `GAR_CORSET`, `GAR_JUPON` | Garder le smoking masculin distinct de `GAR_SMOKING_FEMININ` → **fin du Jalon 1 avec 2A** |
| 3 | **2A** | Perruque in-folio, Fontange, tricorne, haut-de-forme, capeline romantique, melon, cloche, chapeau géant Belle Époque | Exposer l'onglet `coiffures` dans `GarmentCatalog.tsx` |
| 4 | **2B** | Talons rouges, bottines, Richelieu/Derby, stiletto, ballerine, go-go, sneakers, Tabi | Exposer l'onglet `chaussures` ; droits d'image XXe élevés |
| 5 | **3A** | Pantalette, chemise de jour, cache-corset, soutien-gorge, gaine, guêpière, bas Nylon, collant | Exposer l'onglet `sous-vetements` |
| 6 | **3B** | Carmagnole, blouse ouvrière, bleus de travail, casquette, marinière, costume de bain, tennis, polo | Vérifier les dates (polo 1933, congés payés 1936) |
| 7 | **6A** | Doucet, Callot Sœurs, Redfern, Fortuny, Lelong, Rochas, Nina Ricci, Piguet, Fath | Portraits DP/CC ou `images: []` ; symétrie `designerIds` |
| 8 | **6B** | Reboux, Vivier, Louboutin, Lesage, Gruau, Slimane | Droits d'auteur stricts → **fin du Jalon 2 (70 vêtements / 50 créateurs)** |
| 9 | **5A** | Baggy, cargo, taille basse, costume slim, streetwear de luxe, Chiquito, upcycling, costume non genré | Exposer le filtre `21e` |
| 10 | **4A** | Jupe entravée, trench, jersey, petite robe noire, robe de style, pyjama de plage, blouson aviateur, zazou, bikini + enrichir `GAR_TAILLEUR_FEMININ` | Ne pas recréer *Robe corolle* (= `GAR_NEW_LOOK`) |
| 11 | **4B** | Tailleur Chanel, robe-sac, jupe crayon, jean, caban, robe en disques, saharienne, robe bohème, robe bandage, veste déconstruite | Images souvent protégées |
| 12 | **2C** | Éventail, châle cachemire, réticule, ombrelle, carré de soie, 2.55, Kelly, gants glacés | Sources muséales uniquement, aucune URL commerciale |
| 13 | **3C** | Coiffe bigoudène, Arlésienne, coiffe alsacienne, veste de cuisinier, blouse blanche, robe d'avocat, costume marin, tablier d'écolier | Terminologie ethnographique rigoureuse |
| 14 | **1C** | Polonaise, lévite, robe de bal romantique, chemise Garibaldi, robe de visite, de promenade, chemisier Gibson, Delphos | Après 1A/1B |
| 15 | **6C** | Molyneux, Heim, Griffe, Dessès, Laroche, Ungaro, Ghesquière, Phoebe Philo | Optionnel → **Jalon 3 (133 / 58)** |

### 7.5. Éléments gelés (P4) — ne pas démarrer sans arbitrage de l'auteur

- Ouverture au Moyen Âge (11 pièces, impacte le type `Century` et le contrat « XVIe–XXIe »).
- Vérifications créateurs : Marguerite Rouff / Maggy Rouff, dates d'Augustabernard, nominations 2024–2026 (Matthieu Blazy, Glenn Martens, Demna), pertinence de Jacques-Henri Lartigue.
- Variantes à arbitrer avant scission (vertugadin en tambour, pierrot, robe à l'antique, Merveilleuse, robe de cour impériale, habit de cour masculin, redingote romantique, etc.).
- Évolutions techniques optionnelles : champs `public` / `usage` / `origineGeo` sur `Garment`, collections transversales (`src/data/collections.ts`), corrections mineures de `docs/GUIDE_EDITORIAL.md` (`GAR_MANCHE_GIGOT`, `GAR_MINI_JUPE`), synonymes manquants (`robe battante`, `chemise à la reine`, `balantine`, `corolle`).

### 7.6. Règles permanentes à respecter à chaque lot

- 8 à 10 fiches maximum par mission ; aucun ID existant modifié, aucune fiche supprimée, aucune refonte de design, aucune nouvelle catégorie sans décision dédiée.
- 0 doublon, 0 source inventée, 0 URL ou licence inventée ; formulations prudentes pour l'incertain.
- Symétrie stricte `period.garmentIds ↔ garment.periodIds` et `period.designerIds ↔ designer.periodIds`.
- Images locales sous `/images/historical/`, licence en liste blanche, `sourceUrl` précis, SHA-256 unique, poids maîtrisé (cache PWA).
- Critères d'acceptation : voir `docs/EDITORIAL_CATALOGUE_ROADMAP.md` §6.

### 7.6 bis. Session du 31 décembre 2026 — sous-lot 1A livré (v1.6.0)

- **Fiches créées** (avec `periodIds` miroirs dans `periods.ts`) :

| ID | Catégorie | Siècle | Périodes | Image locale (licence) |
| --- | --- | :---: | --- | --- |
| `GAR_POURPOINT` | `vestes` | 16 | Renaissance, Baroque | `pourpoint_livrustkammaren_1620.jpg` (Livrustkammaren, DP — photo ancienne N&B) |
| `GAR_HAUT_DE_CHAUSSES` | `pantalons` | 16 | Renaissance, Baroque | `haut_de_chausses_charles_ix_clouet.jpg` (KHM Vienne, DP) |
| `GAR_JUSTAUCORPS` | `vestes` | 17 | Baroque, Rococo | `justaucorps_estampe_rijksmuseum.jpg` (Rijksmuseum, CC0) |
| `GAR_CULOTTE` | `pantalons` | 18 | Baroque, Rococo, Révolution, Empire | `culotte_rijksmuseum_1750.jpg` (Rijksmuseum, CC0) |
| `GAR_HABIT_FRANCAISE` | `vestes` | 18 | Rococo, Révolution | `habit_francaise_met.jpg` (The Met C.I.61.13.2a–c, CC0) |
| `GAR_GILET_BRODE` | `vestes` | 18 | Rococo, Révolution | `gilet_brode_rijksmuseum_1770.jpg` (Rijksmuseum, CC0) |
| `GAR_REDINGOTE_MASCULINE` | `manteaux` | 18 | Rococo, Révolution, Empire | `redingote_masculine_1791.jpg` (Rijksmuseum, CC0) |
| `GAR_PANTALON_SANS_CULOTTE` | `pantalons` | 18 | Révolution | `sans_culotte_boilly_chenard.jpg` (Carnavalet, DP) |

- **Choix effectués** : `GAR_CULOTTE` étendue à `PER_XIX_EMPIRE` (culotte encore portée en tenue habillée sous l'Empire) ; aucune nouvelle source `SRC_*` (pas de `SRC_VAM` : aucune notice V&A utilisée ; les clichés Rijksmuseum sont crédités dans `ImageCredit`, sans entrée bibliographique) ; libellés UI ajustés (*Vestes, Habits & Tailleurs*, *Culottes, Pantalons & Jupe-culottes*) sans nouvelle catégorie.
- **Validations** : `npm run lint` ✅, `npm run typecheck` ✅, `npm test` ✅ (82/82), `npm run build` ✅, `npm run check:links` ✅ (106 OK, 2 avertissements anti-bot, 0 erreur), `npm run test:e2e` ✅ 9/9 (après correctif). L'audit axe-core de `#garments` échouait sur un contraste de la `QuickNavBar` : le changement de hash ne recharge pas la page et axe mesurait l'onglet actif **pendant** sa transition de couleurs (`transition-all`). Échec antérieur au lot 1A ; corrigé dans `tests/e2e/accessibility.spec.ts`, qui attend désormais la fin des transitions CSS finies (animations infinies ignorées) avant l'audit. L'état final respecte les contrastes WCAG AA ; aucune couleur de l'application n'a été modifiée.
- **Outillage** : les dépendances avaient disparu (`node_modules` absent) → `npm ci` à relancer si besoin. L'API Commons renvoie parfois `429` / `cirrussearch-too-busy-error` : espacer les requêtes (4–15 s).
- **Toujours en suspens (arbitrage de l'auteur)** : accroche « mode **féminine** en France » (CONTEXT §1, README, landing `index.html`) à reformuler maintenant que le vestiaire masculin est ouvert ; capture d'écran `docs/screenshots/04_catalogue_vestiaire.*` à régénérer (`scripts/capture_screenshots.cjs`) ; le manifeste `scripts/download_all_wiki_images.mjs` télécharge les originaux non redimensionnés (relancer la compression après usage).

### 7.7. Prochaine reprise — sous-lot 1B (masculin XIXe & grandes robes féminines)

1. Contrôle anti-doublon de : *Frac*, *Costume trois-pièces*, *Jaquette*, *Smoking masculin XIXe* (≠ `GAR_SMOKING_FEMININ`), *Manteau de cour (grand habit)*, *Robe mantoue*, *Robe de bal à crinoline* (≠ `GAR_CRINOLINE`, qui est la structure), *Robe princesse* ; plus enrichissement de `GAR_CORSET` et `GAR_JUPON`.
2. Périodes probables : `PER_XIX_EMPIRE` → `PER_XIX_FIN_SIECLE` (frac, trois-pièces), `PER_XIX_TOURNURE`/`FIN_SIECLE` (jaquette, smoking vers 1880–1890), `PER_BAROQUE_LOUIS_XIV`/`ROCOCO` (mantoue, grand habit), `PER_XIX_CRINOLINE` (robe de bal), `PER_XIX_TOURNURE` (robe princesse, souvent attribuée à Worth vers 1870 — formulation prudente).
3. Liens à créer avec les fiches 1A : `GAR_HABIT_FRANCAISE` → frac et habit de cour ; `GAR_GILET_BRODE` → gilet du trois-pièces ; `GAR_REDINGOTE_MASCULINE` → redingote de ville XIXe.
4. Images : mêmes règles (Commons avec licence vérifiée, The Met / Rijksmuseum / Paris Musées CC0 très riches pour le XIXe ; recherche par l'API `generator=search` en espaçant les appels) ; compression 1600 px / q80 ; ajout au manifeste.
5. Mettre à jour les compteurs : 42 → 50 vêtements, 97 → 105 images (tests `integrity`, `interactions`, `validation`, `images-integrity`, `landing` ; `landing/src/data/landingData.ts` et composants ; `QuickNavBar` badge ; README, CONTEXT, `docs/`).
6. Valider (lint, typecheck, test, build, check:links, test:e2e), cocher `1B` dans la roadmap, CHANGELOG **v1.7.0**, commit et push. Après 1B puis 2A (onglet `coiffures` à exposer), le **Jalon 1 (58 vêtements)** sera atteint.

