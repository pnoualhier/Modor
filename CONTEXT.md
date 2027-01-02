# CONTEXT.md — Contexte du Projet Modor

## 1. Origine & Vocation du Projet

**Modor** est une encyclopédie muséale interactive, accessible et autonome consacrée à l'histoire de la mode en France (féminine, masculine et enfantine), depuis la Renaissance (vers 1500) jusqu'au XXIe siècle (2026).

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
   - *Catalogue des Vêtements & Structures* : Fiches illustrées des 66 pièces historiques avec planches et clichés issus de musées et collections publiques.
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
- `garments.ts` : 66 fiches de vêtements (dont 12 pièces masculines XVIe–XIXe, 8 coiffures et 8 chaussures) et structures avec photographies d'archives et notices techniques.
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
| 2026-12-31 | `1.6.0` | Sous-lot 1A livré : 8 fiches masculines XVIe–XVIIIe, 3 fiches enrichies, 8 images, 12 synonymes, filtres renommés, compteurs et version mis à jour. |
| 2026-12-31 | `cbcf09f` | Correctif du test e2e d'accessibilité (attente de la fin des transitions CSS avant l'audit axe-core) : 9/9. |
| 2026-12-31 | `1.7.0` | Sous-lot 1B livré : frac, costume trois-pièces, jaquette, smoking masculin, robe mantoue, grand habit de cour, robe de bal à crinoline, robe princesse ; corset et jupon enrichis ; 8 images ; 12 synonymes. |
| 2026-12-31 | `1.8.0` | Sous-lot 2A livré — Jalon 1 atteint : 8 coiffures & chapeaux, onglet « Coiffures & Chapeaux », 8 images, 12 synonymes. |
| 2026-12-31 | `1.9.0` | Sous-lot 2B livré : 8 chaussures & bottes, onglet « Chaussures & Bottes », 8 images, 12 synonymes. |
| 2027-01-01 | `1.10.0` (`9377549`) | **Outil de recherche d'images** `scripts/images/modor_images.py` et scripts d'édition `scripts/editorial/` ; sous-lot 3A (8 sous-vêtements, onglet `sous-vetements`). |
| 2027-01-01 | `1.11.0` (`cf1a9e4`) | Sous-lot 3B : populaire, travail & sport (carmagnole → polo Lacoste). |
| 2027-01-01 | `1.12.0` (`05cbc28`) | Sous-lot 6A : 9 grands couturiers (Doucet → Fath). |
| 2027-01-01 | `1.13.0` (`f0d71de`) | Sous-lot 6B : 6 métiers d'art & contemporains — **Jalon 2 atteint (82 vêtements, 50 créateurs)**. |
| 2027-01-01 | `1.14.0` (`81d4101`) | Sous-lot 5A : XXIe siècle, filtre `21e`, 3 premiers schémas générés par `make_schema.py`. |
| 2027-01-01 | `1.15.0` (`364514f`) | Sous-lot 6C : 8 créateurs de la 2e vague ; `GAR_TAILLEUR_FEMININ` enrichi ; licences `CC BY 2.5` / `CC BY-SA 2.5` acceptées. |
| 2027-01-01 | `1.16.0` (`8aa181d`) | Sous-lot 1C : 8 robes historiques (polonaise → Delphos). |
| 2027-01-01 | `1.17.0` (`99b53eb`) | Sous-lot 2C : 8 accessoires (éventail → gants glacés). |
| 2027-01-01 | `1.18.0` (`dc9bee1`) | Sous-lot 4A : 9 pièces 1910–1949 (jupe entravée → bikini). |
| 2027-01-01 | `1.19.0` (`5467858`) | Sous-lot 4B : 10 pièces 1950–1999 (tailleur Chanel → veste déconstruite). |
| 2027-01-01 | `1.20.0` (`21a73f7`) | **Sous-lot 3C : 8 costumes régionaux & professionnels — Jalon 3 atteint, feuille de route terminée.** |
| 2027-01-01 | `02b82c2` | Documentation finale de la feuille de route (README, CONTEXT, CHANGELOG, jalons, capture du catalogue) ; `bump_counts.py` durci. |
| 2027-01-01 | `c285cdb` | **Accroche élargie** : « Histoire de la mode en France » remplace « mode féminine » (application, landing, PWA, SEO, documents). |
| 2027-01-02 | `1.21.0` (`efc059e`) | Corrections d'affichage, reconstruction des images depuis le manifeste (24 images en 1600 px), premières vérifications historiques, deuxième image de l'éventail (201 images). |
| 2027-01-02 | `1.22.0` (`3599334`) | Filtre **Femme / Homme / Enfant** du vestiaire (champ obligatoire `audience`). |
| 2027-01-02 | `1.23.0` (`3556110`) | **Lot 7A** : 8 pièces masculines XVIe–XVIIIe (cape courte → chemise à jabot). |
| 2027-01-02 | `1.24.0` (`81e6df1`) | **Lot 7B** : 8 pièces masculines XIXe (bicorne → canne). |
| 2027-01-02 | `1.25.0` (`5906b89`) | **Lot 7C** : 9 pièces masculines et mixtes XXe–XXIe (blazer → nœud papillon), 2 schémas. |
| 2027-01-02 | `1.26.0` (`65e2ea4`) | **Lot 8A** : 9 pièces d'enfant (robe des petits garçons → robe à smocks), 1 schéma. |
| 2027-01-02 | `1.27.0` (`9936d11`) | **Lot 8B** : 8 costumes régionaux (gardian → frontière de Tarentaise), 1 schéma — **Jalon 4 atteint**. |

**État chiffré de référence (v1.27.0)** : 22 périodes · **175 vêtements** (13 catégories, du XVIe au XXIe siècle ; public : 122 femme, 75 homme, 14 enfant) · **58 créateurs** (42 portraits, 16 monogrammes) · 13 silhouettes · 4 modèles anatomiques (30 hotspots) · 18 questions de quiz · 13 sources · **243 images locales** (222 planches et portraits, 21 schémas SVG) · 83 tests Vitest · 10 tests e2e.

---

## 7. 📍 Journal d'avancement & point de reprise

> [!IMPORTANT]
> **Point de reprise actuel (2 janvier 2027, v1.27.0 publiée)** : la feuille de route éditoriale (15 sous-lots, Jalons 1 à 3) est terminée. La v1.22.0 a ajouté le filtre Femme / Homme / Enfant. Le **Jalon 4** (lots 7A → 8B, v1.23.0 → v1.27.0) rééquilibre le vestiaire : **175 pièces**, dont 75 portées par des hommes et 14 par des enfants, et 8 costumes régionaux (§7.23). Tout est commité et poussé. **Reste** (détail en §7.23) : le test manuel de l'auteur, la relecture historique des 42 nouvelles fiches, la décision sur les clés d'API et sur les chantiers gelés (§7.21). Les §7.1 à 7.22 sont conservés comme historique.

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

### 7.4. Suite du programme après 1A (ordre recommandé de la roadmap) — état à jour en §7.16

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

### 7.7. Sous-lot 1B — plan initial (✅ réalisé le 31 décembre 2026, voir §7.8)

1. Contrôle anti-doublon de : *Frac*, *Costume trois-pièces*, *Jaquette*, *Smoking masculin XIXe* (≠ `GAR_SMOKING_FEMININ`), *Manteau de cour (grand habit)*, *Robe mantoue*, *Robe de bal à crinoline* (≠ `GAR_CRINOLINE`, qui est la structure), *Robe princesse* ; plus enrichissement de `GAR_CORSET` et `GAR_JUPON`.
2. Périodes probables : `PER_XIX_EMPIRE` → `PER_XIX_FIN_SIECLE` (frac, trois-pièces), `PER_XIX_TOURNURE`/`FIN_SIECLE` (jaquette, smoking vers 1880–1890), `PER_BAROQUE_LOUIS_XIV`/`ROCOCO` (mantoue, grand habit), `PER_XIX_CRINOLINE` (robe de bal), `PER_XIX_TOURNURE` (robe princesse, souvent attribuée à Worth vers 1870 — formulation prudente).
3. Liens à créer avec les fiches 1A : `GAR_HABIT_FRANCAISE` → frac et habit de cour ; `GAR_GILET_BRODE` → gilet du trois-pièces ; `GAR_REDINGOTE_MASCULINE` → redingote de ville XIXe.
4. Images : mêmes règles (Commons avec licence vérifiée, The Met / Rijksmuseum / Paris Musées CC0 très riches pour le XIXe ; recherche par l'API `generator=search` en espaçant les appels) ; compression 1600 px / q80 ; ajout au manifeste.
5. Mettre à jour les compteurs : 42 → 50 vêtements, 97 → 105 images (tests `integrity`, `interactions`, `validation`, `images-integrity`, `landing` ; `landing/src/data/landingData.ts` et composants ; `QuickNavBar` badge ; README, CONTEXT, `docs/`).
6. Valider (lint, typecheck, test, build, check:links, test:e2e), cocher `1B` dans la roadmap, CHANGELOG **v1.7.0**, commit et push. Après 1B puis 2A (onglet `coiffures` à exposer), le **Jalon 1 (58 vêtements)** sera atteint.

### 7.8. Session du 31 décembre 2026 (suite) — sous-lot 1B livré (v1.7.0)

| ID | Catégorie | Siècle | Périodes | Image locale (licence) |
| --- | --- | :---: | --- | --- |
| `GAR_ROBE_MANTOUE` | `robes` | 17 | Baroque, Rococo | `robe_mantoue_met_1708.jpg` (The Met, CC0 — pièce **britannique**, dit dans la légende) |
| `GAR_GRAND_HABIT` | `robes` | 17 | Baroque, Rococo | `grand_habit_marie_antoinette_gautier_dagoty.jpg` (Versailles, DP) |
| `GAR_FRAC` | `vestes` | 19 | Révolution, Empire, Romantisme, Crinoline | `frac_costume_parisien_1810.jpg` (Rijksmuseum, CC0) |
| `GAR_ROBE_BAL_CRINOLINE` | `robes` | 19 | Crinoline | `robe_bal_crinoline_pingat_met.jpg` (The Met, CC0) |
| `GAR_ROBE_PRINCESSE` | `robes` | 19 | Tournure, Fin de siècle, 1900–1910 | `robe_princesse_vam_1878.jpg` (V&A, photo Mabalu **CC BY-SA 4.0** — champ `credit` renseigné ; 720×960 px seulement) |
| `GAR_COSTUME_TROIS_PIECES` | `vestes` | 19 | Crinoline, Tournure, Fin de siècle, 1900–1910 | `costume_trois_pieces_hallwyl_1912.jpg` (Hallwylska museet, DP) |
| `GAR_JAQUETTE` | `vestes` | 19 | Tournure, Fin de siècle, 1900–1910 | `jaquette_hallwyl.jpg` (Hallwylska museet, DP — date non précisée par le musée) |
| `GAR_SMOKING_MASCULIN` | `vestes` | 19 | Tournure, Fin de siècle, 1900–1910 | `smoking_jacket_met_1855.jpg` (The Met, CC0 — veste d'intérieur **américaine**, ancêtre du smoking) |

- **Choix effectués** : `GAR_GRAND_HABIT` et `GAR_ROBE_MANTOUE` en `century: 17` (fixés sous Louis XIV) ; le grand habit du Premier Empire est signalé comme une tenue différente (déjà illustrée dans `PER_XIX_EMPIRE`) ; aucune nouvelle source `SRC_*`.
- **Points à surveiller** : 3 des 8 images ne sont pas françaises (mantua britannique, smoking jacket américaine, costumes suédois Hallwyl) — c'est dit dans chaque légende ; la photo de la robe princesse est petite (à remplacer si un cliché CC0 de meilleure qualité est trouvé).
- **Méthode d'images plus rapide** (retour de l'auteur : la recherche du 1B a pris environ 16 minutes, jugé trop long) : interroger en priorité les collections fiables déjà repérées — The Met (`<objet> MET`), Rijksmuseum (titres en néerlandais : *japon*, *vest*, *pak*, *kniebroek*, *modeprent*), Paris Musées (Galliera, Carnavalet : titres en français, attention aux pièces féminines homonymes), Hallwylska museet (*KOSTYM*, *kavaj*, *jaquette*) — et lancer toutes les recherches d'un lot en une seule commande, puis vérifier licence et contenu sur une planche-contact unique.
- **Validations** : lint ✅, typecheck ✅, 82 tests ✅, build ✅, liens ✅ (114 OK), e2e ✅ 9/9.

### 7.9. Sous-lot 2A — plan initial (✅ réalisé le 31 décembre 2026, voir §7.10)

1. Anti-doublon de : *Perruque in-folio*, *Coiffure à la Fontange*, *Tricorne*, *Chapeau haut-de-forme*, *Capeline romantique*, *Chapeau melon*, *Chapeau cloche*, *Chapeau géant Belle Époque*. Catégorie `coiffures` (déjà définie dans `GarmentCategory`, encore vide).
2. **Prérequis UI** : ajouter `{ value: 'coiffures', label: 'Coiffures & Chapeaux' }` dans `CATEGORIES` de `src/components/garments/GarmentCatalog.tsx` (lignes 15–27) ; vérifier l'affichage mobile et relancer `test:e2e`.
3. Liens attendus : *Perruque in-folio* ↔ `GAR_JUSTAUCORPS` (l'estampe du justaucorps montre déjà une perruque) ; *Fontange* ↔ `GAR_ROBE_MANTOUE` ; *Tricorne* ↔ `GAR_HABIT_FRANCAISE` ; *Haut-de-forme* ↔ `GAR_FRAC`, `GAR_JAQUETTE` ; *Melon* ↔ `GAR_COSTUME_TROIS_PIECES` ; *Cloche* ↔ `GAR_ROBE_GARCONNE`.
4. Attention : `public/images/historical/baroque_fontange.jpg` (Madame de Montespan) est déjà utilisée par `PER_BAROQUE_LOUIS_XIV` — choisir une autre image pour la Fontange (unicité SHA-256).
5. Compteurs : 50 → 58 vêtements, 105 → 113 images (mêmes fichiers que pour 1A/1B : tests `integrity`, `interactions`, `validation`, `images-integrity`, `landing` ; `landing/` ; badge `QuickNavBar` ; README ; `CONTEXT.md` ; `docs/`).
6. Valider, cocher `2A`, CHANGELOG **v1.8.0**, commit et push. Le **Jalon 1** sera alors atteint ; mettre à jour le tableau des jalons du README et de la roadmap.

### 7.10. Session du 31 décembre 2026 (suite) — sous-lot 2A livré (v1.8.0), Jalon 1 atteint

| ID | Siècle | Périodes | Image locale (licence) |
| --- | :---: | --- | --- |
| `GAR_PERRUQUE_IN_FOLIO` | 17 | Baroque | `perruque_in_folio_rigaud_1701.jpg` (Louvre, DP) |
| `GAR_FONTANGE` | 17 | Baroque | `fontange_rijksmuseum_1703.jpg` (Rijksmuseum, CC0 — planche de Bernard Picart ; `baroque_fontange.jpg` laissée à la période) |
| `GAR_TRICORNE` | 18 | Baroque, Rococo, Révolution | `tricorne_met_xviiie.jpg` (The Met, CC0 — pièce **italienne**, dit dans la légende) |
| `GAR_HAUT_DE_FORME` | 19 | Révolution → Fin de siècle | `haut_de_forme_met_1835.jpg` (The Met, CC0 — pièce **américaine**) |
| `GAR_CAPOTE_ROMANTIQUE` | 19 | Romantisme, Crinoline | `capote_romantique_met_1830.jpg` (The Met, CC0 — « American or European ») |
| `GAR_CHAPEAU_MELON` | 19 | Crinoline → années 1920 | `chapeau_melon_besson_galliera_1865.jpg` (Galliera, CC0) |
| `GAR_CHAPEAU_BELLE_EPOQUE` | 20 | Fin de siècle, 1900–1910 | `chapeau_belle_epoque_demay_galliera_1910.jpg` (Galliera, CC0) |
| `GAR_CHAPEAU_CLOCHE` | 20 | 1920–1930 | `chapeau_cloche_poiret_met_1923.jpg` (The Met, CC0 — Paul Poiret) |

- **Choix effectués** : catégorie `coiffures` ; onglet « Coiffures & Chapeaux » ajouté après « Accessoires & Fraises » ; la « capeline romantique » de la roadmap devient **capote romantique** (forme dominante vers 1830 et seule image fiable trouvée), la fiche distingue capote et capeline ; aucune nouvelle source `SRC_*`.
- **Méthode** : 2 requêtes groupées sur Commons (The Met, Rijksmuseum, Paris Musées), une planche-contact de 10 candidats, 8 retenus (écartés : un chapeau 1830 très abîmé et un chapeau Demay en fourrure moins représentatif).
- **Non vérifié** : rendu visuel de l'onglet sur mobile (les tests e2e passent, mais pas de capture). La capture `docs/screenshots/04_catalogue_vestiaire.*` reste à régénérer.
- **Validations** : lint ✅, typecheck ✅, 82 tests ✅, build ✅, liens ✅ (122 OK), e2e ✅ 9/9.

### 7.11. Sous-lot 2B — plan initial (✅ réalisé le 31 décembre 2026, voir §7.12)

1. Fiches prévues : *Talons rouges*, *Bottines*, *Richelieu/Derby*, *Stiletto*, *Ballerine*, *Bottes go-go*, *Baskets/sneakers*, *Tabi* (catégorie `chaussures`, déjà définie et vide). Le Jalon 2 n'en retient que 4 (voir la roadmap) : décider avec l'auteur s'il faut faire les 8.
2. **Prérequis UI** : ajouter `{ value: 'chaussures', label: 'Chaussures & Bottes' }` dans `CATEGORIES` de `GarmentCatalog.tsx`.
3. Liens : *Talons rouges* ↔ `GAR_JUSTAUCORPS`, `GAR_PERRUQUE_IN_FOLIO` (le portrait de Rigaud montre les talons rouges) ; *Stiletto* ↔ `GAR_NEW_LOOK` ; *Bottes go-go* ↔ `GAR_MINI_JUPE`. Vérifier les droits pour *Tabi* (Margiela, 1988) et *Stiletto* (Roger Vivier) : pas d'image de création récente sans licence libre.
4. Images : commencer par The Met (`Shoes MET`, `Boots MET`), Rijksmuseum (*schoen*, *laars*) et Paris Musées (*Paire de chaussures*, *Bottines*), en une commande groupée puis une planche-contact.
5. Compteurs : 58 → 66 vêtements, 113 → 121 images (mêmes fichiers que pour 2A) ; version **v1.9.0** ; valider, cocher `2B`, CHANGELOG, commit et push.

### 7.12. Session du 31 décembre 2026 (suite) — sous-lot 2B livré (v1.9.0)

| ID | Siècle | Périodes | Image locale (licence) |
| --- | :---: | --- | --- |
| `GAR_TALONS_ROUGES` | 17 | Baroque, Rococo | `talons_rouges_met_1690.jpg` (The Met, CC0 — souliers **féminins** français) |
| `GAR_BOTTINES` | 19 | Romantisme → 1900–1910 | `bottine_galliera_1869.jpg` (Galliera, CC0) |
| `GAR_RICHELIEU_DERBY` | 19 | Tournure → années 1920 | `richelieu_oxfords_met_1890.jpg` (The Met, CC0 — paire **américaine** usée) |
| `GAR_STILETTO` | 20 | 1950–1960, 1980–1990 | `stiletto_corbeau_museum_rotterdam.jpg` (Museum Rotterdam, **CC BY-SA 3.0** — modèle de 2008–2009) |
| `GAR_BALLERINE` | 20 | Romantisme, 1950–1960 | `ballerines_galliera_1842.jpg` (Galliera, CC0 — ancêtre romantique) |
| `GAR_BOTTES_GO_GO` | 20 | 1960–1970 | `bottes_go_go_courreges_1965.jpg` (V&A, photo Mabalu **CC BY-SA 4.0**, 530 px seulement) |
| `GAR_BASKETS` | 20 | 1970–1980 → 2010–2020 | `baskets_converse_all_star.jpg` (photo Magnus D, **CC BY 2.0**) |
| `GAR_TABI` | 20 | 1980–1990, 1990–2000, 2010–2020 | `tabi_margiela.jpg` (photo Hajinishere, **CC BY-SA 4.0**, 682×886, vue portée) |

- **Choix effectués** : les 8 fiches de la roadmap livrées (pas seulement les 4 du Jalon 2) ; onglet « Chaussures & Bottes » ajouté après « Coiffures & Chapeaux » ; aucune nouvelle source `SRC_*`.
- **Images à remplacer si possible** : le stiletto (aucun modèle Vivier/Dior des années 1950 en licence libre trouvé ; un escarpin Dior 1960–1970 à petit talon Louis a été écarté), les bottes go-go (petite photo) et les Tabi (photo amateur portée). Ce sont des créations récentes : pas d'image CC0 de musée disponible sur Commons.
- **Validations** : lint ✅, typecheck ✅, 82 tests ✅, build ✅, liens ✅ (130 OK), e2e ✅ 9/9. Rendu visuel des nouveaux onglets non vérifié à l'écran.

### 7.13. Sous-lot 3A — plan initial (✅ réalisé en v1.10.0)

1. Fiches prévues : *Pantalette*, *Chemise de jour*, *Cache-corset*, *Soutien-gorge moderne*, *Gaine élastique*, *Guêpière*, *Bas Nylon*, *Collant* (catégorie `sous-vetements`, déjà définie et vide). Le Jalon 2 en retient 4 ; faire les 8 par défaut, comme pour 2B.
2. **Prérequis UI** : ajouter `{ value: 'sous-vetements', label: 'Sous-vêtements & Lingerie' }` dans `CATEGORIES` de `GarmentCatalog.tsx`.
3. Anti-doublon : `GAR_CORSET`, `GAR_JUPON`, `GAR_CORPS_BALEINE` existent déjà (catégories `corsets` / `jupons`) ; la *Guêpière* doit rester distincte du corset (le corset en mentionne déjà le terme). Liens : *Guêpière* ↔ `GAR_NEW_LOOK` ; *Cache-corset* ↔ `GAR_CORSET` ; *Pantalette* ↔ `GAR_ROBE_EMPIRE` ; *Bas Nylon* / *Collant* ↔ `GAR_MINI_JUPE`.
4. Images : The Met (`Drawers MET`, `Chemise MET`, `Corset cover MET`, `Brassiere MET`, `Girdle MET`, `Stockings MET`), Paris Musées (*Pantalon de femme*, *Cache-corset*, *Soutien-gorge*), Rijksmuseum (*onderbroek*, *hemd*) — en une commande groupée puis une planche-contact. Vérifier que les photos ne montrent pas de personnes en sous-vêtements identifiables sous licence douteuse.
5. Compteurs : 66 → 74 vêtements, 121 → 129 images ; version **v1.10.0** ; valider, cocher `3A`, CHANGELOG, commit et push.

### 7.14. Chantier « réduire le temps de recherche des images » (✅ réalisé le 1er janvier 2027, voir §7.17)

**Constat de l'auteur** : la recherche d'images reste trop lente (environ 16 minutes pour les 8 images du 1B, puis environ 8 minutes pour celles du 2B). L'objectif est de trouver une méthode qui ne fasse pas passer autant de temps à chercher quelques images, **si c'est possible**.

**Où part le temps (analyse du lot 2B)** :
- Les requêtes à l'API de Wikimedia Commons renvoient souvent des erreurs **429 (trop de requêtes)** ou « too busy » ; chaque erreur coûte 10 à 15 secondes d'attente, et une pause de 4 secondes est faite entre deux recherches.
- Les téléchargements passent par `Special:FilePath`, une redirection elle aussi limitée (429), et chaque image est téléchargée **deux fois** (une fois en 1200 px pour la planche-contact, une fois en 2000 px pour l'enregistrement).
- Deux séries de 10 recherches, car certains termes ne donnent rien (Galliera « Paire de souliers », « Escarpins »…) ou des faux résultats (Rigaud pour « Oxford », livres numérisés).
- Les petits scripts d'aide (`cs.py`, `fetch2b.py`, `save2b.py`) vivent dans le dossier temporaire de session : **ils sont perdus à chaque redémarrage** et doivent être réécrits.
- Une part incompressible : la vérification humaine de la licence et du contenu (fausses correspondances : veste féminine, vêtement de poupée, robe en deux pièces…).

**Pistes à évaluer en début de session (par ordre d'intérêt supposé)** :
1. **Outil permanent dans le dépôt** — créer `scripts/images/` (Python, sans dépendance hors Pillow) avec trois commandes : `search` (recherches groupées → JSON de candidats avec licence, auteur, date, dimensions), `sheet` (planche-contact numérotée) et `save` (compression 1600 px / JPEG q80, URL `sourceUrl` encodée, contrôle SHA-256, sortie du bloc `images: [...]` et de la ligne du manifeste). Fini la réécriture des scripts à chaque session.
2. **Moins de requêtes, moins de 429** — demander directement `iiprop=url&iiurlwidth=1600` dans la même requête de recherche pour obtenir l'URL de vignette sur `upload.wikimedia.org` (pas de redirection `Special:FilePath`), réutiliser ce fichier pour la planche **et** pour l'enregistrement (un seul téléchargement), utiliser `gsrlimit=20` au lieu de multiplier les requêtes, et respecter `Retry-After`.
3. **API muséales directes** — l'API Open Access du Met (`collectionapi.metmuseum.org`, sans clé, champ `isPublicDomain`) couvre une grande partie des besoins en CC0 et donne des métadonnées fiables ; Paris Musées et le Rijksmuseum ont des API, mais demandent une clé (à demander à l'auteur s'il souhaite en créer une — ne jamais en créer sans son accord).
4. **Constituer à l'avance une « banque d'images »** — lancer en une fois (en arrière-plan) les recherches de **tous** les lots restants et enregistrer les candidats dans un fichier JSON par lot (`docs/image-candidates/` ou dossier non publié), puis ne faire à chaque lot que la vérification visuelle.
5. **Liste de collections et de mots-clés qui marchent** (à garder à jour) : The Met (`<Objet> MET` en anglais : *Shoes, Boots, Oxfords, Hat, Bonnet, Top hat, Tricorne, Cloche, Wig, Mantua, Ball gown*), Paris Musées / Galliera (titres français : *Chapeau, Chapeau melon, Bottine, Paire de bottines, Paire de ballerines*), Rijksmuseum (néerlandais : *fontange, japon, vest, schoen, laars, modeprent*), Hallwylska museet (suédois : *KOSTYM, kavaj*), Museum Rotterdam (néerlandais, CC BY-SA 3.0 : *pumps, schoenen*), photos du V&A par Mabalu (CC BY-SA 4.0).
6. **Limite connue** : une image est obligatoire pour chaque vêtement (`validation.ts`, ligne ~216, et `interactions.test.ts`) ; il n'est donc pas possible de publier une fiche sans image. Pour les créations récentes protégées, il faut accepter des photos amateurs sous licence libre ou proposer à l'auteur un **schéma pédagogique original** (licence `Schéma Pédagogique Original`, déjà prévue).

**Critère de réussite proposé** : pour un lot de 8 fiches, moins de 3 minutes entre le lancement des recherches et la planche-contact prête à valider, sans perte de rigueur sur les licences.

### 7.15. Bilan complet de la journée du 31 décembre 2026

| Version | Commit | Contenu |
| --- | --- | --- |
| `1.6.0` | `6414dc9` | Sous-lot 1A : 8 fiches masculines XVIe–XVIIIe, 3 fiches enrichies (vertugadin, corps à baleines, fraise), filtres renommés |
| — | `cbcf09f` | Correctif du test e2e d'accessibilité (attente des transitions CSS avant axe-core) |
| `1.7.0` | `65affe3` | Sous-lot 1B : frac, trois-pièces, jaquette, smoking masculin, robe mantoue, grand habit, robe de bal à crinoline, robe princesse ; corset et jupon enrichis |
| `1.8.0` | `6f01e17` | Sous-lot 2A : 8 coiffures & chapeaux, onglet « Coiffures & Chapeaux » — **Jalon 1 atteint (58)** |
| `1.9.0` | `9f697cd` | Sous-lot 2B : 8 chaussures & bottes, onglet « Chaussures & Bottes » |

- **Chiffres** : 34 → **66 vêtements** (+32), 89 → **121 images** (+32), 35 créateurs (inchangé), 22 périodes, 82 tests Vitest et 9 tests e2e au vert.
- **Onglets actifs du catalogue** : robes, corsages, manteaux, structures, corsets, vestes, jupes, pantalons, accessoires, **coiffures**, **chaussures**, jupons. Restent vides et masqués : `sous-vetements` (lot 3A).
- **Méthode par lot** (identique pour 1A → 2B) : anti-doublon → recherche d'images → planche-contact → fiches dans `src/data/garments.ts` → liens symétriques dans `src/data/periods.ts` → synonymes dans `src/services/search.ts` → compteurs (tests `integrity`, `interactions`, `validation`, `images-integrity`, `landing` ; `landing/src/data/landingData.ts` et composants ; `landing/index.html` ; badge Galerie de `QuickNavBar.tsx`) → manifeste `scripts/download_all_wiki_images.mjs` → `docs/SOURCES_ET_LICENCES.md` (table 4.2 et totaux), `docs/GUIDE_EDITORIAL.md`, `docs/TESTS.md`, `docs/ARCHITECTURE.md` → version (`package.json`, `landing/package.json`, `package-lock.json`, `updateService.ts`, test `updates-and-onboarding`, `Hero.tsx`, SVG d'aperçu) → lint, typecheck, vitest, build, `check:links`, e2e → roadmap, CHANGELOG, README, CONTEXT → nettoyage `test-results/` → commit et push.
- **Points restés ouverts** (rien n'est bloquant) :
  - Les nouveaux onglets « Coiffures & Chapeaux » et « Chaussures & Bottes » n'ont **pas été vérifiés visuellement** (bureau et mobile) ; les tests e2e passent.
  - La capture `docs/screenshots/04_catalogue_vestiaire.*` montre encore l'ancien catalogue : à régénérer.
  - Le slogan « mode **féminine** en France » (CONTEXT §1, README, `landing/index.html`) ne correspond plus au contenu (masculin, chapeaux, chaussures) : formulation à choisir par l'auteur.
  - Images faibles à remplacer si une meilleure source libre apparaît : robe princesse (720×960), bottes go-go (530×530), Tabi (photo amateur), stiletto (modèle de 2008–2009, pas des années 1950).
  - Plusieurs images ne sont pas françaises (mantua britannique, smoking jacket, haut-de-forme et oxfords américains, tricorne italien, costumes suédois Hallwyl) ; c'est dit dans chaque légende.
  - Le manifeste `scripts/download_all_wiki_images.mjs` télécharge des originaux en 2000 px sans recompression : à harmoniser avec le traitement réel (1600 px, JPEG q80) si on veut pouvoir reconstruire les images à l'identique.
  - « Capeline romantique » a été livrée comme `GAR_CAPOTE_ROMANTIQUE` ; une vraie capeline pourra être ajoutée plus tard si l'auteur le souhaite.
  - Le Jalon 2 de la roadmap prévoyait 4 fiches par lot pour 2B, 3A et 3B ; 2B en a reçu 8. Il faut recalculer les cibles du Jalon 2 (70 vêtements) : avec 3A et 3B complets, on dépassera 70 (66 + 8 + 8 = 82).

### 7.16. Programme restant au 31 décembre 2026 (✅ tout réalisé le 1er janvier 2027)

| Ordre | Sous-lot | Contenu | Prérequis / vigilance | État |
| :---: | --- | --- | --- | :---: |
| 0 | **Outil images** | §7.14 | Demande de l'auteur, à faire avant 3A | ✅ |
| 5 | **3A** | Pantalette, chemise de jour, cache-corset, soutien-gorge moderne, gaine élastique, guêpière, bas Nylon, collant | Onglet `sous-vetements` ; détails en §7.13 | ✅ |
| 6 | **3B** | Carmagnole, blouse ouvrière, bleus de travail, casquette ouvrière, marinière, costume de bain en laine, tenue de tennis, polo Lacoste | Dates (polo 1933, congés payés 1936) ; `GAR_PANTALON_SANS_CULOTTE` existe déjà : la carmagnole est la **veste**, à ne pas doublonner | ✅ |
| 7 | **6A** | Doucet, Callot Sœurs, Redfern, Fortuny, Lelong, Rochas, Nina Ricci, Piguet, Fath | Créateurs (`src/data/designers.ts`) : symétrie `designerIds` ; portraits DP/CC | ✅ |
| 8 | **6B** | Caroline Reboux, Roger Vivier, Christian Louboutin, Maison Lesage, René Gruau, Hedi Slimane | Droits d'auteur stricts ; liens avec `GAR_CHAPEAU_CLOCHE`, `GAR_STILETTO`, `GAR_TALONS_ROUGES` → **fin du Jalon 2** | ✅ |
| 9 | **5A** | Jean baggy, pantalon cargo, jean taille basse, costume slim, streetwear de luxe, Le Chiquito, pièce upcyclée, costume fluide non genré | Exposer le filtre siècle `21e` | ✅ |
| 10 | **4A** | Jupe entravée, trench-coat, robe en jersey, petite robe noire, robe de style, pyjama de plage, blouson aviateur, costume zazou, bikini + enrichir `GAR_TAILLEUR_FEMININ` | Ne pas recréer la robe corolle (= `GAR_NEW_LOOK`) | ✅ |
| 11 | **4B** | Tailleur Chanel, robe-sac, jupe crayon, jean denim, caban, robe en disques, saharienne, robe bohème, robe bandage, veste déconstruite | Images souvent protégées | ✅ |
| 12 | **2C** | Éventail, châle en cachemire, réticule, ombrelle, carré de soie, sac 2.55, sac Kelly, gants glacés | Sources muséales uniquement | ✅ |
| 13 | **3C** | Coiffe bigoudène, costume d'Arlésienne, coiffe alsacienne, veste de cuisinier, blouse blanche, robe d'avocat, costume marin, tablier d'écolier | Terminologie ethnographique | ✅ |
| 14 | **1C** | Robe à la polonaise, robe à la lévite, robe de bal romantique, chemise Garibaldi, robe de visite, robe de promenade, chemisier Gibson, robe Delphos | Distinguer de `GAR_ROBE_BAL_CRINOLINE` | ✅ |
| 15 | **6C** | Molyneux, Heim, Griffe, Dessès, Laroche, Ungaro, Ghesquière, Phoebe Philo | Optionnel → **Jalon 3** | ✅ |

- Les éléments gelés (P4) de §7.5 restent gelés.
- Les règles permanentes de §7.6 s'appliquent à chaque lot ; les versions continuent en mineure (`1.10.0` pour 3A, puis `1.11.0`…).

### 7.17. Session du 1er janvier 2027 — outil d'images et fin de la feuille de route

**Consigne de l'auteur** : « Commence par l'outil de recherche d'images puis continue sur les autres sujets et les lots sans me demander, je testerai tout à la fin. Fais tous les lots jusqu'à la fin. »

**Ce qui a été livré (11 commits, tous poussés sur `main`)** :

| Version | Commit | Lot | Contenu |
| --- | --- | --- | --- |
| `1.10.0` | `9377549` | Outil + 3A | `scripts/images/`, `scripts/editorial/` ; pantalette, chemise de jour, cache-corset, soutien-gorge, gaine, guêpière, bas Nylon, collant |
| `1.11.0` | `cf1a9e4` | 3B | Carmagnole, blouse ouvrière, bleu de travail, casquette, marinière, costume de bain, tenue de tennis, polo Lacoste |
| `1.12.0` | `05cbc28` | 6A | Doucet, Callot Sœurs, Redfern, Fortuny, Lelong, Rochas, Nina Ricci, Piguet, Fath |
| `1.13.0` | `f0d71de` | 6B | Reboux, Vivier, Louboutin, Maison Lesage, Gruau, Slimane — Jalon 2 |
| `1.14.0` | `81d4101` | 5A | Jean baggy, cargo, jean taille basse, costume slim, streetwear de luxe, Chiquito, pièce upcyclée, costume non genré ; filtre `21e` |
| `1.15.0` | `364514f` | 6C | Molyneux, Heim, Griffe, Dessès, Laroche, Ungaro, Ghesquière, Phoebe Philo ; tailleur féminin enrichi (4A) |
| `1.16.0` | `8aa181d` | 1C | Robe à la polonaise, lévite, robe de bal romantique, chemise Garibaldi, robe de visite, robe de promenade, chemisier Gibson, robe Delphos |
| `1.17.0` | `99b53eb` | 2C | Éventail, châle cachemire, réticule, ombrelle, carré de soie, sac 2.55, sac Kelly, gants glacés |
| `1.18.0` | `dc9bee1` | 4A | Jupe entravée, trench, robe en jersey, petite robe noire, robe de style, pyjama de plage, blouson d'aviateur, costume zazou, bikini |
| `1.19.0` | `5467858` | 4B | Tailleur Chanel, robe-sac, jupe crayon, jean, caban, robe Rabanne, saharienne, robe bohème, robe bandage, veste déconstruite |
| `1.20.0` | `21a73f7` | 3C | Coiffe bigoudène, Arlésienne, coiffe alsacienne, veste de cuisinier, blouse blanche, robe d'avocat, costume marin, tablier d'écolier — Jalon 3 |

- **Chiffres** : 66 → **133 vêtements**, 35 → **58 créateurs**, 121 → **200 images**. Chaque lot est passé par lint, typecheck, 82 tests Vitest, build, `check:links` (0 erreur, 2 avertissements anti-bot connus) et 9 tests e2e.
- L'ordre suivi a différé de la roadmap pour ne pas attendre les recherches : 6C, 1C et 2C ont été livrés pendant que tournaient celles de 4A et 4B. Aucun lot ne dépendait d'un autre.

**Outil de recherche d'images** (`scripts/images/modor_images.py`, dépendance : Pillow) :
- `search <lot> "requête"…` : une requête API Commons par recherche, qui renvoie métadonnées, licence et URL de vignette. Le résultat va dans `scripts/images/cache/<lot>/candidates.json` (non versionné).
  - Préfixe `Category:` : parcours d'une catégorie, sans passer par le moteur de recherche.
  - Option `--met` : ajoute l'API du Met.
- `sheet <lot> [n…]` : planches-contacts numérotées (environ 5 à 30 s).
- `show <lot> <n>` : métadonnées exactes du candidat. **Toujours reprendre le titre Commons exact depuis `show`**, ne jamais le deviner.
- `save <lot> <n> <nom>` :
  - écrit `public/images/historical/<nom>.jpg` (1600 px, JPEG q80) à partir d'une vignette de taille standard ;
  - refuse les doublons SHA-256 ;
  - affiche la licence normalisée.
- `bank <fichier>` : lance les recherches de plusieurs lots en une fois (`scripts/images/banque.txt`).
- Scripts d'édition :
  - `scripts/editorial/add_entries.py <lot.py>` insère fiches, créateurs, liens de périodes, synonymes et lignes de manifeste.
  - `scripts/editorial/bump_counts.py <version>` met à jour compteurs et versions ; il refuse une baisse.
  - `scripts/editorial/make_schema.py` dessine les schémas pédagogiques SVG.

**Constats sur les sources d'images** :
- **Wikimedia Commons** reste la source principale. Son moteur de recherche répond souvent « too busy » ; une série de 8 à 10 requêtes prend 3 à 10 minutes.
  - On lance donc les recherches en arrière-plan pendant la rédaction.
  - Les requêtes `Category:` sont plus rapides et plus précises.
- Commons renvoie une **erreur 429 pour les originaux et les tailles non standard**. L'outil demande donc toujours une vignette de taille standard (330, 500, 960, 1280 ou 1920 px).
  - Conséquence : certaines images n'existent qu'en 500 px.
- **API du Met** : `/v1/search` a été retiré ; `/v1.1/search` répond 403 (protection anti-robot) après quelques appels. On passe donc par les copies du Met sur Commons (« … MET … »).
- **Openverse** est derrière une vérification Cloudflare.
- Aucune de ces protections n'a été contournée. Aucune clé d'API n'a été créée (Paris Musées et Rijksmuseum en demandent une : à décider par l'auteur).
- **17 schémas pédagogiques originaux** remplacent les photos introuvables : 3 en 5A, 2 en 2C, 3 en 4A, 2 en 4B, 4 en 3C, plus les 3 schémas historiques.
  - Pour les marques (2.55, carré Hermès), ils ne reproduisent aucun dessin commercial.

### 7.18. Points ouverts après la session du 1er janvier 2027

- 🧪 **Test manuel par l'auteur** : rien n'a été vérifié à l'œil dans l'application, ni sur bureau ni sur mobile. Les tests automatiques passent.
  - Vérifier en priorité les nouveaux onglets `sous-vetements` et `accessoires`, le filtre `21e` et le rendu des schémas SVG dans les cartes et la galerie.
- ✅ **Accroche « mode féminine en France »** : remplacée par « mode en France » à la demande de l'auteur (application, landing, manifeste PWA, SEO, documents). Les silhouettes et l'anatomie restent centrées sur le costume féminin, comme l'explique la FAQ de la landing.
- 🖼️ **Images faibles**, à remplacer si une meilleure source libre apparaît :
  - en 500 px environ : éventail, saharienne, robe-sac, veste Margiela, jupe crayon, Ungaro, pyjama de plage ;
  - Garibaldi (illustration de 1929, 307 px) ;
  - costume zazou (illustration moderne) ;
  - caban (confection civile) ;
  - les images signalées en §7.15.
- 🌍 **Images non françaises**, signalées dans les légendes : réticule britannique, costume marin et pyjama de plage photographiés hors de France, chemisier Gibson américain, jean d'une collection néerlandaise.
- 🔎 **Vérifications d'historien conseillées** : les fiches ont été écrites à partir de connaissances générales, sans consultation des notices des musées.
  - Les affirmations les plus incertaines ont été retirées ou formulées avec prudence (« selon la tradition de la maison », « dit-on »).
  - À relire en priorité : dates des lois et décrets (robe d'avocat, tablier d'écolier), anecdotes de marques (2.55, Kelly), zazous.
- 🧰 **`bump_counts.py`** ignore les nombres suivis de `%` : le badge du README (`Images-201%20libres`) se met donc à jour à la main. Deux défauts corrigés à la fin de la session :
  - il remplaçait aussi les pourcentages : `width="90%"` du README était passé à 133 % ;
  - il touchait une ligne historique de la v1.5.1 (35 créateurs passés à 58).
  - Il faut toujours relire le diff des documents après son passage.
- ✅ 📸 Les 8 captures d'écran ont été régénérées le 2 janvier 2027 (§7.20).
- ✅ 📦 Reconstruction des images depuis le manifeste : commande `rebuild` ajoutée le 2 janvier 2027 (§7.20).

### 7.19. 🗺️ Programme de la prochaine session (après la pause du 1er janvier 2027)

**État au moment de la pause** :
- Version **1.20.0**, plus deux commits de documentation et d'accroche (`02b82c2`, `c285cdb`). Section `[Non publié]` du CHANGELOG non vide.
- 133 vêtements (13 catégories), 58 créateurs (42 portraits, 16 monogrammes), 22 périodes, 200 images (183 photos et portraits, 17 schémas SVG) ; **201 images depuis le 2 janvier** (deuxième image de l'éventail, §7.20).
- Validation au vert au dernier commit : lint, typecheck, 82 tests Vitest, build de l'application et de la landing, `check:links` (0 erreur, 2 avertissements anti-bot connus), 9 tests e2e.
- Aucun travail en cours, rien de non commité, aucune branche ouverte.

**Étapes, dans l'ordre** :

1. 🧪 **Test manuel de l'auteur** (à faire par lui ; lancer `npm run dev` pour l'application, `cd landing && npm run dev` pour la landing). Liste de contrôle proposée :
   - catalogue : les 13 onglets (dont `sous-vetements`, `accessoires`, `coiffures`, `chaussures`), les filtres par siècle dont `21e`, la recherche (synonymes ajoutés à chaque lot) ;
   - fiches : lisibilité des textes, liens vers périodes et créateurs, légendes et crédits d'images ;
   - les **17 schémas SVG** dans les cartes, la fiche détaillée et la galerie (taille, contraste, mode sombre si présent) ;
   - Panthéon : 58 créateurs, dont 16 monogrammes ;
   - nouvelle accroche : barre de navigation, onboarding, pied de page, landing (titre du Hero, FAQ « Pourquoi ce projet est-il centré sur la France ? ») ;
   - mobile (largeur 375 px) et installation PWA / hors-ligne.
2. 🛠️ **Corriger ce que l'auteur relève** pendant son test (une correction = un commit, validation complète à chaque fois).
3. ✅ *(v1.21.0 publiée le 2 janvier 2027)* 🏷️ **Publier une version** une fois le test validé : transformer `[Non publié]` en `[1.20.1]` (ou `1.21.0` si les corrections touchent le contenu), avec `python3 scripts/editorial/bump_counts.py <version>` puis relecture du diff (voir §7.18 sur ses défauts passés).
4. ✅ *(fait le 2 janvier, §7.20)* 📸 **Régénérer les captures d'écran** : au minimum `07_menu_navigation` et `08_onboarding_mentions` (ancienne accroche), idéalement les 8 (compteurs anciens). Méthode utilisée pour `04` : `npx vite preview --port 4173`, script Playwright de capture, conversion en JPEG 1600×1000 avec Pillow, copie dans `public/screenshots/`.
5. 🟡 *(en partie fait le 2 janvier, §7.20)* 🔎 **Relecture historique** des fiches des lots 1A → 3C, en priorité : dates de lois et décrets (robe d'avocat, tablier d'écolier), anecdotes de marques (2.55, Kelly, Hermès), zazous, Garibaldi. Consulter les notices des musées cités et ajuster les formulations prudentes.
6. 🟡 *(en partie fait le 2 janvier, §7.20)* 🖼️ **Améliorer les images faibles** (§7.18 et §7.15) avec `scripts/images/modor_images.py` : lancer `search` en arrière-plan avec des requêtes `Category:` ; remplacer une image se fait en gardant le même nom de fichier ou en mettant à jour fiche, manifeste et `docs/SOURCES_ET_LICENCES.md`. Les 17 schémas pourraient aussi devenir des photos muséales si une source libre apparaît.
7. 🔑 **Décision de l'auteur** : créer ou non des clés d'API Paris Musées / Rijksmuseum (jamais sans son accord) pour élargir les sources françaises.
8. ✅ *(fait le 2 janvier, §7.20)* 📦 **Aligner le manifeste** `scripts/download_all_wiki_images.mjs` sur le traitement réel (vignette standard Commons, 1600 px, JPEG q80) pour pouvoir reconstruire les images à l'identique.
9. ❄️ **Éléments gelés (P4, §7.5)** : ouverture au Moyen Âge, variantes à scinder, vérifications de créateurs, champs `public` / `usage` / `origineGeo`, collections transversales. **Ne rien démarrer sans arbitrage de l'auteur** ; ils constitueraient une nouvelle feuille de route (Jalon 4).

**Rappels de méthode** :
- Validation complète avant chaque commit (§7.6 et §7.15) : lint, typecheck, Vitest, build, `check:links`, e2e, puis nettoyage de `test-results/`.
- Messages de commit en anglais, avec le trailer `Co-Authored-By`.
- Outils permanents : `scripts/images/` (recherche d'images), `scripts/editorial/` (insertion des fiches, compteurs, schémas). Leur mode d'emploi est en §7.17.

### 7.20. Session du 2 janvier 2027 — étapes de §7.19 faites sans l'auteur

**Consigne de l'auteur** : « Continue les étapes suivantes s'il en reste. » Les étapes qui demandent l'auteur (1 test, 2 corrections, 3 publication après test, 7 clés d'API, 9 éléments gelés) n'ont pas été faites.

**Contrôle visuel** (build de production servi par `vite preview`, ordinateur puis mobile 375 px) :
- La phrase d'introduction du catalogue (`GarmentCatalog.tsx`) parlait encore de « 133 vêtements féminins ». Elle cite désormais les vêtements « féminins, masculins et enfantins », les coiffures, chaussures, accessoires et tenues de métier.
- Sur les cartes du vestiaire, les dates longues (par ex. « XVIe – fin XVIIIe siècle (vers 1550 – 1789) ») chevauchaient la catégorie : la ligne passe désormais à la ligne (`items-start`, `text-right`).
- Les schémas SVG étaient recadrés (`object-cover`) sur les cartes et dans la galerie. Ils s'affichent désormais en entier sur fond blanc (`object-contain`), comme dans la fiche détaillée.
- L'onglet « Accessoires & Fraises » devient « Accessoires, Sacs & Gants » : il contient 10 pièces, dont une seule fraise.
- Rien d'autre d'anormal sur les pages vues : vestiaire, accessoires, fiche du Chiquito, accueil mobile. Le reste (chaque onglet, chaque fiche, la landing) relève toujours du test de l'auteur.
- Astuce : après un nouveau build, le service worker sert l'ancienne version. Désinscrire le service worker et vider les caches, ou recharger deux fois.

**Captures d'écran** :
- Les 8 écrans sont régénérés : `node scripts/capture_screenshots.cjs` (application servie sur `http://localhost:4173`, ou `MODOR_URL`), puis `python3 scripts/screenshots_to_jpg.py`.
- Le script de capture utilise le Chromium de Playwright si le chemin d'origine (`/ms-playwright/...`) n'existe pas.
- Une configuration `.claude/launch.json` (non versionnée) sert à lancer `vite preview` depuis l'application de bureau.

**Reconstruction des images** (`python3 -I scripts/images/modor_images.py rebuild [--write] [fichiers…]`) :
- La commande lit les 183 entrées du manifeste `scripts/download_all_wiki_images.mjs`, interroge l'API Commons (titres par paquets de 40), télécharge la vignette standard et applique le traitement de `save`. Le résultat va dans `scripts/images/cache/rebuild/` et est comparé aux images du dépôt.
- Premier passage :
  - **183 images reconstruites, 0 échec**, en une dizaine de minutes ;
  - **54 identiques** à l'octet près (toutes celles enregistrées avec l'outil depuis la v1.10.0) ;
  - 129 différentes, parce que traitées autrement avant l'outil.
- **24 images** n'existaient dans le dépôt qu'en 1200 px alors que la source permet 1600 px. Elles ont été remplacées après comparaison visuelle (même image, même cadrage) : environ +1,5 Mo sur 44 Mo. Par exemple : New Look, tailleur Chanel, saharienne, robe Mondrian, robe à la française, Paquin, Doucet, fraise.
- Trois images ont été laissées telles quelles, parce que leur version reconstruite a un autre cadrage (le dépôt contient un recadrage manuel) : costume de cycliste, redingote féminine 1790, robe portefeuille DVF.
- Pour les autres différences (le même nombre de pixels ou moins), l'image du dépôt a été gardée.
- Les images faibles de §7.18 (éventail 500 px, Garibaldi 307 px, etc.) ne peuvent pas être agrandies : leur source sur Commons est elle-même petite. Il faut une autre source.

**Vérifications historiques** (recherches web : Ordre des avocats de Paris, décision du Conseil d'État du 3 mars 2025, pages d'histoire de Lacoste, études sur les zazous) :
- Robe d'avocat : c'est un **arrêté des consuls du 2 nivôse an XI (23 décembre 1802)**, et non un décret. Le **décret du 14 décembre 1810** reconstitue l'ordre et réintroduit l'épitoge. Fiche corrigée.
- Costume zazou :
  - l'origine du nom (refrain de « Je suis swing » de Johnny Hess) est donnée comme « l'explication la plus courante », car les sources se contredisent sur la date ;
  - la campagne de presse collaborationniste de 1942 et les étoiles « Zazou » ou « Swing » de juin 1942 sont précisées.
- Polo Lacoste : aucune source ne confirme la date « 1929 ». Elle devient « fin des années 1920 » ; la société fondée avec André Gillier en 1933 et le « petit piqué » sont confirmés.
- Confirmés sans changement :
  - sac 2.55 : février 1955, réédition en 2005 ;
  - Kelly : photographie de 1956, nom officiel en 1977 ; la légende d'une couverture de *Life* est contestée, elle n'est pas dans la fiche ;
  - carré Hermès : 1937 ;
  - bikini : 5 juillet 1946, Molitor, Micheline Bernardini ;
  - petite robe noire : *Vogue*, octobre 1926 ;
  - lois Ferry : 1881–1882.

**Ce qui reste** (en plus des étapes 1, 2, 3, 7 et 9 de §7.19) :
- Relecture historique des autres fiches : Garibaldi, tablier d'écolier (aucune date précise à vérifier), costumes régionaux (bigoudène, Arlésienne, coiffe alsacienne), lots 1A à 2B. Mieux vaut consulter les notices des musées que des sites grand public.
- Images faibles sans meilleure version sur Commons : éventail, Garibaldi, bottes go-go, portraits de Kenzo, Mugler, Givenchy et Louis-Hippolyte Leroy, Gazette du Bon Ton. Il faudra chercher d'autres fichiers.
  - Recherche du 2 janvier : `Category:Garibaldi blouses`, `Garibaldi blouse MET` et `Category:Saharienne` ne donnent rien. `Fan MET 18th century French` ne donne que des photos d'archives en noir et blanc et un dessin de feuille d'éventail vers 1795 (*Fan Design with Republican Assignats*, MET DP881198, CC0). À la demande de l'auteur, ce dessin est devenu la **deuxième image** de la fiche éventail (`eventail_assignats_met_1795.jpg`) ; l'image couleur reste la première. Le catalogue compte donc **201 images** (184 photographies et planches, 17 schémas).

### 7.21. Publication de la v1.21.0 et chantiers gelés (2 janvier 2027)

**Publication** :
- La section `[Non publié]` du CHANGELOG devient `[1.21.0] — 2027-01-02`. Elle regroupe tout ce qui a été fait depuis la v1.20.0 :
  - l'accroche élargie ;
  - les corrections d'affichage ;
  - les captures d'écran ;
  - la commande `rebuild` et les 24 images en 1600 px ;
  - les vérifications historiques ;
  - la deuxième image de l'éventail.
- La version est changée par `bump_counts.py 1.21.0` : `package.json`, `landing/package.json`, `package-lock.json`, `updateService.ts`, le test `updates-and-onboarding`, le Hero de la landing et le SVG d'aperçu. Le badge du README est changé à la main.
- Comme pour les versions précédentes, il n'y a **ni tag git ni release GitHub**. À créer si l'auteur le souhaite : `git tag v1.21.0 && git push origin v1.21.0`.

**Pourquoi des chantiers sont gelés** : le plan `docs/EDITORIAL_CATALOGUE_EXPANSION_PLAN.md` (partie G, « P4 — Recherche complémentaire ») a mis de côté 33 candidats (26 pièces, 7 créateurs).
- Pour les ajouter, il ne suffit pas d'écrire des fiches : il faut d'abord **une décision de l'auteur** ou **une vérification documentaire**.
- Règle du plan : « un lot n'est jamais clôturé pour atteindre un quota ».

Les 4 groupes gelés :

1. **Moyen Âge (11 pièces)** : bliaud, surcot, houppelande, pourpoint médiéval, cotte hardie, hennin, poulaine, chausses, chaperon, escoffion, aumônière.
   - *Pourquoi gelé* : c'est une **décision de périmètre**. Modor se présente partout comme « XVIe – XXIe siècle » et « 1500–2026 » : barre de navigation, onboarding, landing, manifeste PWA, SEO, README, guide éditorial.
   - *Ce que cela implique techniquement* (risque jugé **élevé** par le plan) :
     - le type `Century` (`16 | 17 | 18 | 19 | 20 | 21`) doit accepter le Moyen Âge (`15`, voire `12`–`15`, ou une ère dédiée) ;
     - il faut au moins une ou deux **nouvelles périodes** dans `periods.ts` (textes, image, liens symétriques) ;
     - la frise chronologique, les filtres par siècle du catalogue et de la frise, `validation.ts` et les tests doivent suivre ;
     - idéalement, il faut aussi une silhouette et des questions de quiz ;
     - toutes les mentions « XVIe–XXIe » et « 1500 » du site et de la landing doivent changer.
   - *Difficultés de fond* :
     - on dispose de peu de vêtements médiévaux conservés ; l'iconographie vient surtout d'enluminures (BnF, domaine public) et non de pièces de musée ;
     - les datations sont plus larges ;
     - le vocabulaire varie selon les sources.
   - Cela représenterait un **lot complet**, d'environ 11 fiches et 11 images, plus l'outillage.
2. **Variantes à scinder (15 pièces)** : vertugadin en tambour, pierrot, robe à l'antique, Merveilleuse, robe de cour impériale, habit de cour masculin, redingote romantique, etc.
   - *Pourquoi gelé* : chacune est proche d'une fiche existante (`GAR_VERTUGADIN`, `GAR_ROBE_EMPIRE`, `GAR_GRAND_HABIT`…). Il faut décider s'il s'agit d'une nouvelle fiche ou d'un enrichissement de la fiche existante, pour respecter la règle « 0 doublon ».
3. **Créateurs à vérifier (7)** : Marguerite et Maggy Rouff (risque de confusion entre deux personnes), Augustabernard (dates), Matthieu Blazy, Glenn Martens, Demna (nominations récentes), Jacques-Henri Lartigue (photographe, mais pas de mode à proprement parler).
   - *Pourquoi gelé* : au moment du plan (décembre 2026), les dates et les postes n'étaient pas confirmés par des sources fiables.
   - Les trois nominations sont désormais publiques : Blazy chez Chanel (annoncée fin 2024), Demna chez Gucci et Glenn Martens chez Maison Margiela (2025). Elles **peuvent être vérifiées et dégelées** en priorité si l'auteur le souhaite.
4. **Évolutions techniques optionnelles** :
   - champs `public`, `usage` et `origineGeo` sur `Garment` (pour filtrer masculin, enfant, populaire, sport et origine étrangère) ;
   - collections transversales (`src/data/collections.ts`, 15 parcours thématiques) ;
   - petites corrections du guide éditorial.
   - *Pourquoi gelé* : elles changent le modèle de données ou ajoutent une vue. Le plan interdit les refontes sans décision dédiée (§7.6).

**Options proposées à l'auteur** (aucune n'est lancée sans son accord) :
- A. Garder le périmètre XVIe–XXIe et dégeler seulement les créateurs vérifiables (groupe 3) et quelques variantes (groupe 2) : c'est le plus léger.
- B. Ouvrir Modor au Moyen Âge : décision de périmètre, lot technique puis lot éditorial (nouveau Jalon 4).
- C. Faire les évolutions techniques (groupe 4), par exemple des filtres « homme / femme / enfant » qui valoriseraient le vestiaire mixte désormais présent. ✅ **Choisie par l'auteur et livrée en v1.22.0 pour le filtre par public (§7.22).**

### 7.22. v1.22.0 — filtre Femme / Homme / Enfant (2 janvier 2027)

**Demande de l'auteur** : direction C, c'est-à-dire ajouter des filtres homme, femme et enfant qui mettent en valeur le vestiaire mixte.

**Choix de conception** :
- **Un seul champ, `audience: Audience[]`** (`'femme' | 'homme' | 'enfant'`). On n'a pas créé de valeur « mixte » : une pièce mixte liste `['femme', 'homme']` et apparaît donc dans les deux filtres. Le filtre « Homme » montre ainsi tout ce qu'un homme a porté, marinière et jean compris.
- Le champ est **obligatoire**, alors que le plan le prévoyait facultatif. Toutes les pièces sont classées, le contrôle de `validation.ts` l'impose, et une future fiche ne peut pas l'oublier (`add_entries.py` le connaît).
- Le classement suit **l'usage historique décrit dans la fiche** (règle écrite dans `GUIDE_EDITORIAL.md` §3.1).
- Cas tranchés :
  - féminines : bottines (la fiche dit « chaussure de ville féminine par excellence du XIXe »), chemise de jour (portée sous le corset), Tabi, collant, éventail ;
  - mixtes : talons rouges (courtisans des deux sexes), fraise, richelieu, gants glacés, costume de bain, robe d'avocat, blouse blanche, veste de cuisinier ;
  - masculines : blouse ouvrière, costume zazou (la fiche décrit la tenue des garçons) ;
  - homme et enfant : casquette de gavroche ;
  - femme et enfant : pantalette (portée par les fillettes).
- Les filtres **usage** (travail, sport, cérémonie…) et **origine géographique**, prévus dans le même chantier, **n'ont pas été faits** : ils restent au groupe 4 de §7.21.

**Fichiers touchés** :
- `src/types/index.ts`, `src/data/garments.ts` (133 champs `audience`) ;
- `src/components/garments/GarmentCatalog.tsx` : rangée « Public », compteurs, réinitialisation, affichage dans la fiche ;
- `src/services/validation.ts` (`INVALID_GARMENT_AUDIENCE`) ;
- `src/test/integrity.test.ts` (83 tests) et `tests/e2e/app-flows.spec.ts` (10 e2e) ;
- `scripts/editorial/add_entries.py`, `docs/GUIDE_EDITORIAL.md`, `docs/TESTS.md`, README, CHANGELOG.

**Vérifications** :
- Lint, typecheck, 83 tests Vitest, builds de l'application et de la landing, 10 tests e2e, dont l'audit axe-core : il a relevé un contraste insuffisant sur les compteurs, corrigé.
- Contrôle dans le navigateur, sur ordinateur et sur mobile : filtres Homme (45) et Enfant (4), affichage « Enfant » dans la fiche du costume marin. L'étiquette « Public : » passait sur deux lignes sur mobile : corrigé.

**À faire ensuite, au choix de l'auteur** :
- Relire le classement des 133 pièces (liste complète dans `src/data/garments.ts`, champ `audience`).
- Éventuellement, afficher le public sur les cartes du vestiaire ; pour l'instant, il n'apparaît que dans la fiche détaillée.
- Ajouter le filtre à la recherche globale et à la landing.
- Les 8 captures d’écran ont été refaites : `04_catalogue_vestiaire` montre la rangée « Public ».

### 7.23. Jalon 4 — hommes, enfants et régions (lots 7A → 8B, 2 janvier 2027)

**Demande de l'auteur** : enrichir le catalogue, où hommes et enfants étaient sous-représentés (45 et 4 pièces sur 133), et savoir s'il faut parcourir la France par département ou par région.

**Réponse et règle retenue** : ni l'un ni l'autre au sens administratif. Le costume traditionnel suit les **provinces et les « pays » historiques** (pays bigouden, pays de Caux, Bresse, Tarentaise…), pas les départements créés en 1790. Le but est la **représentativité**, pas l'exhaustivité : une pièce emblématique par grande aire culturelle. Plan en cinq lots approuvé par l'auteur, livrés d'affilée sans arrêt entre les lots, avec un commit et un push par lot.

**Ce qui a été livré** :

| Lot | Version | Pièces | Images | Public ajouté |
| :---: | :---: | --- | --- | --- |
| 7A | v1.23.0 | cape courte Renaissance, rhingrave, rabat, bottes à entonnoir, chapeau de feutre à plumes, cravate Steinkerque, robe de chambre, chemise à jabot | 8 (Louvre, NGA, Rijksmuseum ×2, Met ×4) | 8 homme (Steinkerque aussi femme) |
| 7B | v1.24.0 | bicorne, habit de cour brodé, redingote romantique, pantalon à sous-pieds, lavallière, macfarlane, chapeau claque, canne | 8 (Musée de l'Armée, Met ×3, Rijksmuseum ×2, Missouri History Museum, dessin de 1835) | 8 homme (lavallière aussi femme) |
| 7C | v1.25.0 | blazer, duffle-coat, perfecto, tee-shirt, veste à col Mao, béret basque, espadrilles, mocassins, nœud papillon | 7 + 2 schémas | 9 homme, dont 7 mixtes |
| 8A | v1.26.0 | robe des petits garçons et des fillettes, bourrelet et lisières, maillot, robe de baptême, communion, culotte courte, barboteuse, uniforme scout, robe à smocks | 8 + 1 schéma | 9 enfant |
| 8B | v1.27.0 | gardian, chupenn, bragou braz, berger landais, bonnet cauchois, chapeau bressan, sabots, frontière | 7 + 1 schéma | 4 homme, 3 femme, plus les sabots (femme, homme et enfant) |

- Bilan : **133 → 175 pièces**, **201 → 243 images** (38 images libres, 4 schémas), **66 synonymes** de recherche de plus. Public : femme 109 → 122, homme 45 → 75, enfant 4 → 14.
- Écarts au plan initial, décidés pour éviter les doublons : le « gilet de dandy » de 7B est abandonné (doublon de `GAR_GILET_BRODE`) ; le « costume basque » de 8B aussi (béret et espadrilles sont déjà en 7C). 7C et 8A comptent 9 pièces, 7A, 7B et 8B en comptent 8.
- Deux fiches du lot 7B reprennent des « variantes » gelées en P4 (habit de cour masculin, redingote romantique) : elles faisaient partie du plan approuvé.
- Images non françaises signalées dans la légende : Ter Borch (rhingrave), portrait de Rome (lavallière), macfarlane et canne (États-Unis), duffle-coat (Royal Navy), mocassins, nœud papillon (Pays-Bas), maillot (Côme III de Médicis), barboteuse, robe à smocks.
- Images recadrées à la main, donc différentes de ce que produirait `rebuild` : communion de Voisenon (passe-partout retiré), daguerréotype à la canne (plaque seule), carte postale du berger landais (filigrane de revendeur retiré). **Ne pas lancer `rebuild --write` sur ces trois fichiers.** Le chapeau claque reste en 500 px : Commons refuse de servir l'original de 728 px.
- `make_schema.py` a quatre dessins de plus : `tshirt`, `col_mao`, `culotte_courte`, `coiffe_haute`. ImageMagick ne rend pas tous les contours de ces SVG (les têtes en cercle vide n'apparaissent pas) ; un navigateur les affiche normalement. À vérifier à l'écran.
- Aucune recherche n'a abouti pour le tee-shirt, la veste à col Mao, la culotte courte et le bonnet cauchois : d'où les schémas. Les catégories Commons du type `Category:Costumes of Brittany…` n'existent pas ; les recherches en texte libre (« Bretons en costume carte postale », « Costume de la Tarentaise ») et les cartes postales de la BnF ont bien mieux marché.

**Méthode de travail (à reprendre pour un prochain lot)** :
1. Rédiger les fiches dans un module Python (`GARMENTS`, `SYNONYMS`) qui lit un second module d'images (`IMG`, `MANIFEST`).
2. Lancer `modor_images.py bank <fichier> 15` en arrière-plan (une ligne `lot | requête`), puis `sheet`, `show`, `save`. Commons répond parfois « occupé » : relancer les requêtes abandonnées dans une banque suivante.
3. `add_entries.py <lot.py>`, puis ajouter la boucle d'identifiants du lot dans `integrity.test.ts`, recalculer les compteurs du test de public, ajouter les lignes du tableau 4.2 de `SOURCES_ET_LICENCES.md`.
4. `bump_counts.py <version>`, puis corriger à la main : badge `Images-N%20libres` du README, nombre de schémas (README, `SOURCES_ET_LICENCES.md`), et les deux compteurs du test e2e « filtre du vestiaire par public » (Homme et Tous).
5. Validation complète (lint, typecheck, Vitest, builds, liens, e2e), puis commit et push. **N'ajouter que les images du lot** : celles des lots suivants attendent dans `public/images/historical` sans être suivies par git.

**À faire ensuite** (rien n'est lancé sans l'auteur) :
1. 🧪 **Test manuel** de l'application : filtres Homme (75) et Enfant (14), les 42 nouvelles fiches, les 4 nouveaux schémas à l'écran (clair et sombre), la recherche par les nouveaux synonymes, la fiche de la robe des petits garçons.
2. 📚 **Relecture historique des 42 nouvelles fiches.** Points à vérifier en priorité :
   - 7A : la date de la steinkerque (bataille de 1692) et son port par les femmes ; les dates de la rhingrave (vers 1655–1680).
   - 7B : l'origine du nom « macfarlane » (présentée comme discutée) ; la date du gibus (brevet de la maison Gibus dans les années 1830) ; l'habit de cour de l'Empire et de la Restauration.
   - 7C : l'étymologie du blazer (deux récits, aucun certain) ; le mocassin « 180 » de J.M. Weston (1946, d'après l'histoire de la maison) ; le rôle de Pierre Cardin dans la veste à col Mao ; les « hirondelles » de Mauléon.
   - 8A : l'âge du culottage ; Rousseau et le maillot (*Émile*, 1762) ; Éclaireurs de France (1911) et Scouts de France (1920) ; la date de la maison Bonpoint (1975).
   - 8B : Folco de Baroncelli et la confrérie des gardians ; la loi de 1857 sur les Landes ; l'étymologie de « sabotage » (présentée comme populaire) ; la Savoie rattachée en 1860.
3. 🖼️ Images faibles à remplacer si une meilleure source libre se présente : chapeau claque (500 px), canne (petite plaque de daguerréotype), gardian (photo de 2025 en tenue de travail, pas le costume de fête), bourrelet (gravure de 500 px), blazer, perfecto et mocassins (photos modernes), et les 4 schémas.
4. 🗺️ **Régions encore absentes**, à ajouter seulement si l'auteur veut aller plus loin : Alsace (coiffe à grand nœud), Pays basque (costume complet), Auvergne et Limousin, Provence (costume d'Arlésienne), Corse, Lorraine, Poitou-Charentes, Pays nantais, outre-mer. Chaque ajout devrait rester emblématique d'une aire culturelle.
5. 🧒 Enfants, pistes non traitées : le costume Skeleton (vers 1800), la tenue de pensionnaire ou d'uniforme scolaire, la mode enfantine de créateur (années 1960–1980).
6. ✅ Les 8 captures d'écran ont été refaites le 2 janvier 2027 après la v1.27.0 : `04_catalogue_vestiaire` montre 175 pièces et les filtres Femme (122), Homme (75) et Enfant (14).
7. ❄️ Chantiers toujours gelés (§7.21), en attente de décision : Moyen Âge, variantes restantes (13 sur 15), créateurs à vérifier (7), filtres `usage` et `origineGeo`, collections transversales, et la question des clés d'API (Paris Musées, Rijksmuseum), qui relève de l'auteur.

