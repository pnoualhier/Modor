# Plan d'Action & de Corrections Priorisé — Modor

Ce plan classe l'ensemble des actions correctives de **P0 à P3** selon leur degré d'autonomie :
1. **Corrections certaines applicables directement** (erreurs factuelles, coquilles, liens symétriques et bugs UI prouvés à 100 %) ;
2. **Points nécessitant validation humaine / arbitrage juridique ou éditorial** ;
3. **Points nécessitant recherches documentaires complémentaires** (recherche d'inventaires et de clichés de remplacement vérifiés) ;
4. **Enrichissements optionnels** (complétude à long terme).

---

## Catégorie 1 — Corrections Certaines Applicables Directement

### P0 — Bibliographie & URL cassée
1. **`src/data/sources.ts` (`SRC_GALLIERA`, l. 10)** : Corriger l'URL HTTP 404 `https://www.palaisgalliera.paris.fr/fr/collections` vers `https://www.palaisgalliera.paris.fr/fr/collections/les-collections`.
2. **`src/data/sources.ts` (`SRC_LELOIR`, l. 56) & `docs/SOURCES_ET_LICENCES.md:54`** : Corriger *« des armes et des **ouvroirs** »* en *« des armes et des **étoffes** des origines à nos jours »*.
3. **`src/data/sources.ts` (`SRC_BOCHER`, l. 45–53) & `docs/SOURCES_ET_LICENCES.md:46–50`** : Scinder et corriger la triple confusion :
   - `SRC_RACINET` (ou `SRC_BOCHER` renommé proprement si alias conservé) : Auguste Racinet, *Le Costume historique*, 6 vol., 500 planches, Firmin-Didot, 1876–1888 ;
   - Jules Quicherat, *Histoire du costume en France depuis les temps les plus reculés jusqu'à la fin du XVIIIe siècle*, Hachette, 1875 ;
   - Emmanuel Bocher, *Manuel des travaux à l'aiguille*, 1911–1914 (supprimer l'ajout fictif *« et histoire du costume civil en France »*).
4. **`src/data/sources.ts` (`SRC_PAUPER`, l. 65–73) & `docs/SOURCES_ET_LICENCES.md:58–62`** : Supprimer le nom fictif **« Catherine Pauper »** et le titre hybride inventé *« Le Corps façonné... »* ; distinguer :
   - Denis Bruna & Chloé Demey (dir.), *Histoire des modes et du vêtement : du Moyen Âge au XXIe siècle*, Textuel, 2018 ;
   - Denis Bruna (dir.), *La mécanique des dessous : une histoire indiscrète de la silhouette*, MAD Paris, 2013 (correspondant à l'URL déjà en place) ;
   - Valerie Steele, *The Corset: A Cultural History*, Yale University Press, 2001.
5. **`docs/SOURCES_ET_LICENCES.md:32, 37`** : Aligner les identifiants documentaires sur ceux du code (`SRC_MAD_PARIS`, `SRC_MET_COSTUME`).
6. **Sigle `CC0`** (`sources.ts:41–42`, `periods.ts:400`, `garments.ts:104, 185`) : Remplacer `CCO` par `CC0`.

### P0/P1 — Vérité produit sur la landing page & bugs d'interface
7. **`landing/src/data/landingData.ts:178–179, 397, 476`, `landing/index.html:9, 34, 96`, `docs/LANDING_PAGE.md:99`** : Retirer la promesse fictive des *« 5 calques indépendants superposables »* et de l'*« effeuillage progressif »* pour décrire fidèlement la dissection anatomique par points d'intérêt sur 4 époques (ou implémenter ces 5 calques dans l'app avant publication).
8. **`src/components/silhouettes/SilhouetteFigure.tsx:286–304`** : Ajouter les tracés SVG de surbrillance manquants pour `'corsage'`, `'corset'`, `'structure'` et `'chaussures'` (14/30 hotspots actuellement muets, y compris la zone active par défaut).
9. **`src/components/garments/GarmentCatalog.tsx:94, 98, 105, 200–202`** : Supprimer l'étiquette codée en dur `Wikipédia` / `Photos Wikipédia & Wikimedia` et afficher dynamiquement `primaryImage.institution`.

### P1 — Liens bidirectionnels & Erreurs factuelles avérées
10. **`src/data/periods.ts` ↔ `garments.ts` & `designers.ts`** : Rétablir l'intégralité des **31 liaisons `Garment -> Period`** manquantes (dont les 12 pièces v1.5), des **17 liaisons `Period -> Garment`**, des **24 liaisons `Designer -> Period`** et de la liaison **`PER_XIX_TOURNURE -> DES_PAQUIN`**.
11. **`src/data/periods.ts:287` (`PER_XIX_ROMANTISME`)** : Remplacer `l'Opéra Garnier` par `l'Opéra de Paris (Salle Le Peletier)`.
12. **`src/data/periods.ts:193–195` (`IMG_REV_01`)** : Corriger l'amalgame David/Gérard pour attribuer le tableau affiché exclusivement à `Jacques-Louis David`, `1800`, `Musée du Louvre`.
13. **`src/data/designers.ts:752` (`DES_MARGIELA`)** : Corriger `nationality: 'Française'` en `'Belge'`.
14. **`src/data/designers.ts:1190` (`DES_MIYAKE`)** : Corriger `tissages sashimi` en `broderie sashiko` (ou `point sashiko`).
15. **`src/data/designers.ts:384` (`DES_YSL`)** : Corriger la faute `j'ai leur ai donné le pouvoir` et rectifier l'attribution (citation de Pierre Bergé ou remplacement par une citation authentifiée d'Yves Saint Laurent).
16. **`src/data/designers.ts:550` (`DES_LAGERFELD`)** : Remplacer *« ex-aequo avec Yves Saint Laurent »* par la mention exacte : *« lauréat du 1er prix catégorie Manteau au concours du Secrétariat international de la laine en 1954 (la même année qu'Yves Saint Laurent en catégorie Robe) »*.
17. **`src/data/designers.ts:1020` (`DES_RABANNE`)** : Nuancer l'attribution pour *Barbarella (1968)* (costumes dirigés par Jacques Fonteray, collaboration/création emblématique de Paco Rabanne pour Jane Fonda).
18. **`src/data/anatomy.ts:91` (`ANAT_RENAISSANCE`)** : Corriger `sous le coude` en `sous la poitrine`.
19. **Nuance brevet Crinoline 1856 (`periods.ts:328, 332`, `garments.ts:229, 237`, `anatomy.ts:284`, `silhouettes.ts:186`, `quizzes.ts:86`, `landingData.ts:277`)** : Préciser que le premier brevet français d'avril 1856 revient à **R. C. Milliet** (Besançon), suivi des modèles **Auguste Person / Tavernier (1857)** et de l'industrialisation par **W. S. Thomson**, et reformuler `QUIZ_08` en conséquence.
20. **Nuance Bon Marché (`periods.ts:319`)** : Préciser qu'Aristide Boucicaut s'associe en 1852 à l'enseigne existante (fondée en 1838 par Paul Videau) pour en faire le premier grand magasin parisien.

### P2/P3 — Synchronisation, Navigation profonde & Orthographe
21. **Versions & compteurs dynamiques** : Aligner `APP_VERSION` (`updateService.ts:1` -> `1.5.0`), `HamburgerMenu.tsx` (remplacer `67` et `v1.1.0` par des compteurs calculés et `APP_VERSION`), `OnboardingModal.tsx` (`67`), `VisualGallery.tsx:106` (`23` -> dynamique), `Hero.tsx:123` (`v1.0` -> `v1.5`), `package.json`, `README.md` (`React 19`, `78 tests`, retirer `Minimalisme 1990`, actualiser l'étendue des créateurs jusqu'à Marine Serre), `CONTEXT.md`, `docs/*.md`, et homogénéiser les bornes `1500 – 2026` vs `1515 – 2026`.
22. **Deep-linking par ancre (`src/App.tsx` + `landing/`)** : Supporter `window.location.hash` dans `App.tsx` et harmoniser les slugs d'URL entre `landing/src/components/Footer.tsx` et `landing/src/data/landingData.ts`.
23. **Coquilles textuelles & code mort** : Corriger `bride bride` (`silhouettes.ts:293`), `pailettes` (`periods.ts:489`), `fuschia` (`periods.ts:898`), uniformiser `cothurnes républicains`, supprimer la ligne morte `QuizView.tsx:46`.

---

## Catégorie 2 — Points Nécessitant Validation Humaine (Arbitrage Juridique, Éditorial & Produit)

1. **Arbitrage juridique sur les licences images (`ANO-P0-10`)** :
   - **Décision requise** : Maintenir strictement la règle « 100 % Domaine Public / CC0 / Creative Commons vérifié » (et donc **supprimer ou remplacer par des schémas/repli typographique** toutes les photographies postérieures à 1954 protégées par droit d'auteur ou non sourcées : Dior 1954, Givenchy 1978, Courrèges, YSL, Gaultier 2015, Margiela 1997, Galliano 2003, Jacquemus 2015, Marine Serre 2021) **OU** assumer l'affichage de portraits `CC BY-SA` avec un bloc de crédit juridique complet conforme aux licences Creative Commons (auteur + permalien `File:...` + lien vers la licence).
   - **Licence du dépôt de code** : Confirmer l'ajout effectif d'un fichier `LICENSE` **MIT** à la racine (conformément à `landing`) ou retirer la mention MIT de `landing` si le projet reste propriétaire / autre licence.
2. **Règle éditoriale de nationalité des créateurs (`ANO-P1-04`)** :
   - **Décision requise** : Définir si `Designer.nationality` reflète la nationalité de naissance/d'origine (`Kenzo Takada` -> Japonaise ou Franco-Japonaise ; `Elsa Schiaparelli` -> Italienne ou Franco-Italienne ; `Gaby Aghion` -> Franco-Égyptienne ; `Pierre Cardin` -> Franco-Italienne ; `Martin Margiela` -> Belge) afin d'appliquer un critère homogène dans les filtres.
3. **Politique sur les citations apocryphes ou non sourcées (`ANO-P1-06`)** :
   - **Décision requise** : Conserver les maximes célèbres (`Chanel`, `Rose Bertin`) en précisant explicitement leur caractère apocryphe/attribué, **OU** les remplacer par des citations primaires vérifiées avec référence bibliographique.
4. **Orientations produit sur la landing et le catalogue (`ANO-P0-11`, `ANO-P2-04`)** :
   - Décider si le module `Anatomie` doit être enrichi pour implémenter réellement les **5 calques superposables**, ou si les textes marketing de la landing doivent être corrigés pour décrire les hotspots actuels.
   - Décider du sort des 3 SVG orphelins (`vertugadin_schema.svg`, `panier_schema.svg`, `tournure_schema.svg`) : intégration comme planches secondaires `type: 'schema'` ou suppression.

---

## Catégorie 3 — Points Nécessitant Recherches Documentaires Complémentaires

1. **Remplacement des visuels faux ou hors sujet (`ANO-P0-01` à `ANO-P0-07`)** :
   - Rechercher et télécharger des fichiers authentifiés (Open Access Met / Paris Musées Open Content / Rijksmuseum / Wikimedia Commons avec licence vérifiée) pour :
     - `tailleur_chanel_1954.jpg` (véritable tailleur Chanel en tweed 1954–1965) ;
     - `montana_power_suit_1984.jpg` (véritable silhouette années 1980 / Power Dressing) ;
     - `claude_montana_portrait.jpg` (portrait libre ou passage au repli sans image) ;
     - `courreges_minijupe_1965.jpg` (véritable ensemble Courrèges ou mini-jupe 1965 muséale) ;
     - `doucet_1905.jpg` & `robe_belle_epoque_detail.jpg` (deux planches distinctes : mode 1900–1910 Gallica + robe Belle Époque muséale) ;
     - `dior_galliano_2003.jpg`, `flare_pants_70s.jpg`, `panier_wiki.jpg` (vrai panier LACMA ou Galliera, pas vitrine russe), `fraise_renaissance.jpg` (portrait féminin à fraise du XVIe siècle), `chanel_1926.jpg`, `dior_new_look_1947.jpg` / `dior_bar_archive.jpg`, `givenchy_1954.jpg`, `ysl_saharienne_1970.jpg`, `gaultier_corset_1984.jpg`, `robe_biais_vionnet.jpg`, `paquin_1895.jpg`, `jacquemus_2019.jpg`.
2. **Complétude des 57 crédits `author`, `year`, `sourceUrl` manquants (`ANO-P2-05`)** :
   - Retrouver les URLs exactes d'inventaire (The Met, MAD, Galliera, BnF Gallica, Wikimedia `File:...`) pour les 34 fiches de `garments.ts` et les 23 premiers créateurs de `designers.ts`, ainsi que les permaliens exacts `File:...` des 9 fiches `CC BY-SA`.
3. **Correction des 2 fiches Met Museum invalides (`ANO-P0-09`)** :
   - Identifier les véritables numéros d'accession Met (ou Gallica/Paris Musées) correspondant aux visuels affichés pour `IMG_ROC_01` (actuellement ID `82436`) et `IMG_TOU_01` (actuellement ID `81119`), ainsi que la provenance exacte de `robe_empire_met.jpg` (tableau de Blondel au Louvre).
4. **Vérification directe des notices BnF Gallica (`ANO-P0-08`)** :
   - Depuis un poste hors conteneur restreint, vérifier les deux cotes ARK déjà saisies (`bpt6k54921614` et `cb323698886`) pour confirmer qu'elles pointent bien vers Racinet et Leloir après scission de `SRC_BOCHER`.
5. **Nuance métrique du Tailleur *Bar* (`ANO-P1-10`)** :
   - Consulter les fiches d'archives Dior Héritage / Palais Galliera / V&A pour vérifier le métrage attesté de la jupe *Bar* (souvent cité entre 4 et 20+ yards selon les pièces de la ligne *Corolle*) et formuler une donnée chiffrée sourcée.

---

## Catégorie 4 — Enrichissements Optionnels (Hors Urgence P0/P1)

1. **Modélisation des 9 silhouettes manquantes (`src/data/silhouettes.ts`)** : Ajouter les profils vectoriels pour `PER_XIX_EMPIRE`, `PER_XIX_FIN_SIECLE`, `PER_XX_1910_1920`, `PER_XX_1930_1940`, `PER_XX_1950_1960`, `PER_XX_1970_1980`, `PER_XX_1990_2000`, `PER_XXI_2000_2010`, `PER_XXI_2010_2020` afin d'atteindre une couverture de 22/22 périodes dans le comparateur.
2. **Complétude des 2 créatrices sans visuel (`DES_AGHION`, `DES_ANDRE`) et des 5 citations manquantes** : Rechercher d'éventuelles photographies libres d'utilisation ou des pièces de leurs maisons conservées sous licence ouverte (Paris Musées Open Content) et des citations sourcées.
3. **Captures d'écran manquantes sur la landing (`landingData.ts`)** : Produire deux captures dédiées pour les univers *Galerie iconographique* et *Carnet de favoris* (actuellement redirigés vers les captures Quiz et Onboarding).
4. **Filtre XXIe siècle dans `GarmentCatalog.tsx`** : Ajouter l'onglet `21e` si des pièces contemporaines (2000–2026) viennent enrichir le vestiaire.

---

## Dépendances et Plan de Validation Post-Correction

### Ordre d'exécution recommandé
1. **Lot 1 (Juridique & Iconographie — bloquant)** : Arbitrage sur la politique de licences -> ajout de `LICENSE` -> audit/remplacement des visuels hors sujet et des doublons SHA-256 -> renseignement des 57 `sourceUrl`/`author`/`year` + permaliens `CC BY-SA`.
2. **Lot 2 (Bibliographie & Contenu factuel)** : Correction de `sources.ts`, `SOURCES_ET_LICENCES.md`, `periods.ts`, `garments.ts`, `designers.ts`, `anatomy.ts`, `silhouettes.ts`, `quizzes.ts`.
3. **Lot 3 (Graphe relationnel, UI & Landing)** : Réconciliation bidirectionnelle complète -> correctif `SilhouetteFigure.tsx` & `GarmentCatalog.tsx` -> mise à jour `landingData.ts`, `App.tsx` (hash routing) et compteurs dynamiques -> actualisation des captures d'écran et documentation.
4. **Lot 4 (Tests & CI)** : Déploiement des nouveaux tests d'intégrité décrits dans `STRATEGIE_QUALITE.md`.

### Critères de validation post-correction
- `npm run lint` : 0 erreur, 0 avertissement bloquant.
- `npm run typecheck` : 0 erreur TypeScript.
- `npm test -- --run` : 100 % de réussite incluant les nouveaux tests de bidirectionnalité stricte, d'unicité SHA-256 multi-corpus et de conformité licence/sourceUrl.
- `npm run build` et `npm run build:landing` : compilation sans erreur.
- Vérification HTTP externe (code 200) sur 100 % des URLs de `sources.ts` et des champs `sourceUrl`.
