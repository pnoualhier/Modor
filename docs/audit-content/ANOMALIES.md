# Registre Exhaustif des Anomalies — Audit de Contenu Modor

Ce document recense l'ensemble des anomalies relevées lors de l'audit en lecture seule du dépôt **Modor** (`22 novembre 2026`), classées par priorité (`P0` critique/bloquant, `P1` majeur, `P2` modéré, `P3` mineur).

---

## Priorité P0 — Anomalies Critiques (Iconographie hors sujet, faux bibliographiques, infractions aux licences, fausses promesses produit)

### ANO-P0-01 — Image de propagande est-allemande (1958) présentée comme un tailleur Chanel (1954)
- **Fichier / Identifiant / Ligne** : `src/data/garments.ts` (`GAR_TAILLEUR_FEMININ`, `IMG_GAR_TAILLEUR`, l. 480–486) et `scripts/download_all_wiki_images.mjs:171–174`
- **Texte / État actuel** : `imageUrl: '/images/historical/tailleur_chanel_1954.jpg'`, `title: 'Tailleur féminin en tweed gansé par Gabrielle Chanel'`, `institution: 'Wikipédia / Wikimedia Commons (Palais Galliera)'`, `caption: 'Le tailleur en tweed gansé de 1954 par Coco Chanel : chaîne d\'or cousue dans l\'ourlet pour un tombé parfait.'`
- **Nature du problème** : `ERRONÉ` (Visuel totalement hors sujet et fausse provenance muséale).
- **Justification & Preuve** : Inspection visuelle directe de `/public/images/historical/tailleur_chanel_1954.jpg` et source de téléchargement `Bundesarchiv_Bild_183-59393-0002,_Zur_Vorbereitung_der_Wahlen,_Kleiner_Betrieb_mit_großen_Zielen..jpg`. Il s'agit d'une photographie en noir et blanc de RDA (1958) montrant deux ouvriers/employés en atelier préparant les élections, sans aucun rapport avec Gabrielle Chanel ni avec le Palais Galliera.
- **Correction recommandée** : Remplacer le cliché par une photographie libre/Open Access authentique d'un tailleur Chanel en tweed des collections du Met Museum ou de Paris Musées (Palais Galliera), avec URL pérenne d'inventaire.
- **Niveau de confiance** : Élevé (100 % vérifié visuellement et par nom de fichier source).

---

### ANO-P0-02 — Portrait de Margaret Thatcher utilisé comme « Tailleur Claude Montana (1984) »
- **Fichier / Identifiant / Ligne** : `src/data/garments.ts` (`GAR_TAILLEUR_ANNEES_80`, `IMG_GAR_TAILLEUR_80S`, l. 587–594) et `scripts/download_all_wiki_images.mjs:187–190`
- **Texte / État actuel** : `imageUrl: '/images/historical/montana_power_suit_1984.jpg'`, `title: 'Tailleur aux épaules structurées par Claude Montana'`, `institution: 'Wikipédia / Wikimedia Commons (Musée des Arts Décoratifs)'`, `caption: 'Tailleur d\'affaires aux épaules XXL et taille cintrée par Claude Montana en 1984.'`
- **Nature du problème** : `ERRONÉ` (Fausse attribution créateur, fausse date, fausse provenance MAD Paris).
- **Justification & Preuve** : Inspection visuelle + source `Margaret_Thatcher_stock_portrait_(cropped).jpg`. Le cliché est un portrait officiel de la Première ministre britannique Margaret Thatcher en tailleur bleu à foulard blanc, sans lien ni avec Claude Montana ni avec le MAD Paris.
- **Correction recommandée** : Remplacer par un cliché sourcé d'un véritable ensemble Power Dressing années 1980 (Claude Montana, Thierry Mugler ou archivage muséal vérifié) ou utiliser un visuel illustrant explicitement le Power Dressing politique si documenté comme tel.
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P0-03 — Photo d'une veste en fourrure utilisée comme portrait de Claude Montana
- **Fichier / Identifiant / Ligne** : `src/data/designers.ts` (`DES_MONTANA`, `IMG_DES_MONTANA`, l. 493–501) et `scripts/download_all_wiki_images.mjs:61–64`
- **Texte / État actuel** : `imageUrl: '/images/historical/claude_montana_portrait.jpg'`, `title: 'Portrait de Claude Montana'`, `caption: 'Claude Montana photographié dans son atelier parisien.'`
- **Nature du problème** : `ERRONÉ` (Sujet absent du cliché et légende inventée).
- **Justification & Preuve** : Inspection visuelle + source `Montana_lynx_fur_jacket,_Slupinski_Düsseldorf_2011_(1).jpg`. L'image montre en gros plan le buste d'un mannequin féminin portant une veste en fourrure de lynx à Düsseldorf en 2011, et aucunement Claude Montana dans son atelier.
- **Correction recommandée** : Remplacer par un portrait libre de droits vérifié du créateur, ou appliquer le repli typographique/graphique sans portrait (comme pour `DES_AGHION` et `DES_ANDRE`) si aucun portrait sous licence libre n'existe.
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P0-04 — Photographie de rue des années 2000 présentée comme une mini-jupe Courrèges de 1965
- **Fichier / Identifiant / Ligne** : `src/data/garments.ts` (`GAR_MINI_JUPE`, `IMG_GAR_MINIJUPE`, l. 533–540) et `scripts/download_all_wiki_images.mjs:179–182`
- **Texte / État actuel** : `imageUrl: '/images/historical/courreges_minijupe_1965.jpg'`, `title: 'Mini-jupe trapèze en gabardine blanche par André Courrèges'`, `institution: 'Wikipédia / Wikimedia Commons (Musée des Arts Décoratifs)'`, `caption: 'La mini-jupe trapèze blanche et bottes vinyle d\'André Courrèges, révolution spatiale de 1965.'`
- **Nature du problème** : `ERRONÉ` (Anachronisme de 40 ans, vêtement sans rapport, fausse provenance MAD Paris).
- **Justification & Preuve** : Inspection visuelle + source `Woman_in_miniskirt_with_big_purple_bag.jpg`. Le cliché montre de dos une passante des années 2000 portant une mini-jupe en denim taille basse, un sac hobo violet et des sandales compensées, devant une berline Mazda 3 des années 2004–2008.
- **Correction recommandée** : Remplacer par une photographie muséale vérifiée d'une robe ou mini-jupe Courrèges des années 1960 (ex. fonds Met Museum / Rijksmuseum / Paris Musées Open Content sous licence vérifiée).
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P0-05 — Catalogue Harrods de Londres (1909) attribué à Jacques Doucet sur Gallica
- **Fichier / Identifiant / Ligne** : `src/data/periods.ts` (`PER_XX_1900_1910`, `IMG_BEL_01`, l. 499–508), `src/data/garments.ts` (`GAR_ROBE_BELLE_EPOQUE`, `IMG_GAR_ROBE_BELLE`, l. 341–348) et `scripts/download_all_wiki_images.mjs:151–154`
- **Texte / État actuel** : `imageUrl: '/images/historical/doucet_1905.jpg'` et `/images/historical/robe_belle_epoque_detail.jpg` (identiques par SHA-256), attribués à `Maison Jacques Doucet / La Mode Illustrée` (`1905`, `https://gallica.bnf.fr`, `Palais Galliera / BnF`).
- **Nature du problème** : `ERRONÉ` (Attribution et provenance fabriquées + doublon SHA-256).
- **Justification & Preuve** : Inspection visuelle + source `Harrods_1909.jpg`. Le mot `HARRODS` figure en bas à droite de la planche de vitrine londonienne datée de 1909 ; ce n'est ni une création de Jacques Doucet, ni une gravure de *La Mode Illustrée*, ni une archive de 1905.
- **Correction recommandée** : Remplacer les deux fichiers par deux planches distinctes authentiques (ex. une véritable planche *Les Modes* / *La Mode Illustrée* sur Gallica pour la Belle Époque et une robe Belle Époque du Met / Paris Musées pour le vêtement).
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P0-06 — Douze (12) groupes de fichiers images dupliqués (SHA-256) causant de fausses légendes
- **Fichier / Identifiant / Ligne** : `public/images/historical/`, `src/data/periods.ts`, `src/data/garments.ts`, `src/data/designers.ts`, `landing/src/data/landingData.ts`
- **Texte / État actuel** : Douze paires/triplets partagent exactement le même contenu binaire SHA-256 sous des noms et légendes différents :
  1. `christian_dior_portrait.jpg` === `dior_bar_archive.jpg` === `dior_new_look_1947.jpg` (portrait de Christian Dior écrivant à son bureau en 1954) -> légendé à tort comme *« Le Tailleur Bar... cliché iconique de Willy Maywald (1947)... sur les quais de Seine »* dans `periods.ts` (`IMG_NEW_01`, l. 685–696), `garments.ts` (`GAR_NEW_LOOK`, l. 453–460) et `landingData.ts:149`.
  2. `chanel_1926.jpg` === `robe_garconne_1925.jpg` (portrait de l'actrice Louise Brooks en robe claire de satin et manteau à col de fourrure, `Louise_Brooks_ggbain_32453u_crop.jpg`) -> légendé à tort sur `PER_XX_1920_1930` (`IMG_FOL_01`, l. 585–595) comme *« Petite robe noire... de Gabrielle Chanel »* et *« La Gazette du Bon Ton »*.
  3. `hubert_givenchy_portrait.jpg` === `givenchy_1954.jpg` (portrait en extérieur d'Hubert de Givenchy seul en costume en 1978 à Beverly Hills) -> légendé à tort sur `PER_XX_1950_1960` (`IMG_50S_01`, l. 751–761) comme *« Audrey Hepburn en robe de bal brodée par Hubert de Givenchy »* (`1954`, *tournage Sabrina*).
  4. `gaultier_corset_1984.jpg` === `jean_paul_gaultier_portrait.jpg` (photo de Jean Paul Gaultier en blazer en 2015) -> légendé à tort sur `PER_XX_1980_1990` (`IMG_80S_01`, l. 904–914) comme *« Corset aux seins coniques par Jean Paul Gaultier (1984) »*.
  5. `jacquemus_2019.jpg` === `simon_jacquemus_portrait.jpg` (photo portrait de Simon Porte Jacquemus en marinière en 2015) -> légendé à tort sur `PER_XXI_2010_2020` (`IMG_10S_01`, l. 1057–1067) comme *« La robe solaire et le micro-sac Chiquito... au défilé des dix ans en Provence (2019) »*.
  6. `madeleine_vionnet_portrait.jpg` === `robe_biais_vionnet.jpg` (portrait Art déco de Madeleine Vionnet par Jules Dunand) -> légendé sur `GAR_ROBE_EN_BIAIS` (`garments.ts:425–432`) et `landingData.ts:301` comme une robe du soir en crêpe de soie coupée en biais.
  7. `jeanne_paquin_portrait.jpg` === `paquin_1895.jpg` (portrait c. 1915 de Madame Paquin) -> légendé sur `PER_XIX_FIN_SIECLE` (`IMG_FIN_01`) comme un manteau de théâtre de 1895.
  8. `ysl_smoking_1966.jpg` === `ysl_saharienne_1970.jpg` (mannequins en smoking YSL au de Young Museum) -> légendé sur `PER_XX_1970_1980` (`IMG_70S_01`, l. 853–864) comme *« La Saharienne... cliché magistral d'Helmut Newton »* en 1970, et sur `GAR_SMOKING_FEMININ` (`garments.ts:507–513`) comme *« photographié par Helmut Newton rue Aubriot »*.
  9. `margiela_1996.jpg` === `martin_margiela_portrait.jpg` (pièce de défilé Automne-Hiver 1997–98, pas un portrait du créateur).
  10. `marine_serre_2023.jpg` === `marine_serre_portrait.jpg` (look du défilé SS 2021 *Awakened Icon*, daté 2023 dans `IMG_20S_01`, et utilisé comme portrait de la créatrice).
  11. `robe_tournure_worth.jpg` === `tournure_wiki.jpg` (même cliché de tournure).
  12. `doucet_1905.jpg` === `robe_belle_epoque_detail.jpg` (catalogue Harrods 1909, cf. ANO-P0-05).
- **Nature du problème** : `ERRONÉ` et `CONTRADICTOIRE`.
- **Justification & Preuve** : Vérification par empreinte SHA-256 de tous les fichiers dans `public/images/historical/` + inspection visuelle et croisement avec `scripts/download_all_wiki_images.mjs`. Notons que `src/test/images-integrity.test.ts:72–86` ne contrôle que la diversité des tailles de fichiers des 22 périodes entre elles, laissant passer les collisions entre périodes, vêtements et créateurs.
- **Correction recommandée** : Dissocier strictement chaque visuel de période, de vêtement et de créateur (1 fichier = 1 sujet vérifié), corriger les légendes et interdire tout doublon SHA-256 entre `Garment` et `Designer`/`Period` dans les tests.
- **Niveau de confiance** : Élevé (100 % prouvé par SHA-256 et inspection visuelle).

---

### ANO-P0-07 — Visuels erronés supplémentaires : `dior_galliano_2003.jpg`, `flare_pants_70s.jpg`, `panier_wiki.jpg`, `fraise_renaissance.jpg`, `madame_recamier.jpg`
- **Fichier / Identifiant / Ligne** :
  - `src/data/periods.ts:1009–1018` (`PER_XXI_2000_2010`, `IMG_00S_01`)
  - `src/data/garments.ts:560–567` (`GAR_PANTALON_PATTE_ELEPHANT`)
  - `src/data/garments.ts:155–162` (`GAR_PANIER`)
  - `src/data/garments.ts:46–54` (`GAR_FRAISE`)
  - `src/data/periods.ts:191–200` (`PER_REVOLUTION_DIRECTOIRE`, `IMG_REV_01`)
- **Texte / État actuel & Nature du problème** :
  - `dior_galliano_2003.jpg` (`ERRONÉ`) : Photographie en noir et blanc de **John Galliano saluant seul en débardeur et casquette** en fin de défilé, légendée *« La silhouette Y2K : jean taille basse et logomania »* / *« le Saddle bag de John Galliano »*.
  - `flare_pants_70s.jpg` (`ERRONÉ`) : Photographie promotionnelle de **1968 du duo Sonny & Cher** (`TeenIn11968a.jpg`) en pantalon rayé noir et blanc, légendée *« Pantalon évasé pattes d'éléphant en denim avec surpiqûres orange vers 1974 »*.
  - `panier_wiki.jpg` (`CONTRADICTOIRE` / `ERRONÉ`) : Bien que nommé `Woman's_Corset_LACMA_M.2007.211.353.jpg` sur Commons, le cliché inspecté visuellement montre un mannequin en corset et paniers derrière une vitrine avec **cartel cyrillique russe (« Каркас... ») et panneau vert de sortie de secours**, et non l'objet du LACMA.
  - `fraise_renaissance.jpg` (`PARTIELLEMENT VÉRIFIÉ` / `INADAPTÉ`) : Provient de `Guise.jpg` (portrait d'**Henri Ier de Guise**, un homme, portant une fraise modeste, et non une pièce de mode féminine du Musée Carnavalet comme annoncé).
  - `madame_recamier.jpg` (`CONTRADICTOIRE`) : L'image inspectée est le tableau célèbre de **Jacques-Louis David** (`1800`, Musée du Louvre), mais `IMG_REV_01` amalgame deux œuvres distinctes en créditant `author: 'François Gérard / Jacques-Louis David'`, `year: '1800-1802'`, `institution: 'Musée du Louvre / Musée Carnavalet'` (le portrait par Gérard de 1802–1805 étant conservé à Carnavalet).
- **Correction recommandée** : Remplacer `dior_galliano_2003.jpg`, `flare_pants_70s.jpg`, `panier_wiki.jpg` et `fraise_renaissance.jpg` par des œuvres conformes aux légendes ; corriger `IMG_REV_01` pour attribuer exclusivement le cliché à `Jacques-Louis David`, `1800`, `Musée du Louvre`.
- **Niveau de confiance** : Élevé (100 % vérifié visuellement).

---

### ANO-P0-08 — Amalgames et inventions bibliographiques graves dans `sources.ts` et `SOURCES_ET_LICENCES.md`
- **Fichier / Identifiant / Ligne** : `src/data/sources.ts:45–73` (`SRC_BOCHER`, `SRC_LELOIR`, `SRC_PAUPER`) et `docs/SOURCES_ET_LICENCES.md:46–62`
- **Texte / État actuel** :
  - `SRC_BOCHER` (`sources.ts:45–53`) : `title: 'Histoire du costume en France depuis les temps les plus reculés jusqu\'à nos jours'`, `author: 'Auguste Racinet & Emmanuel Bocher'`, `institution: 'Éditions Firmin-Didot / BnF'`, `year: '1888'`, notes : *« six volumes comprenant 500 planches »*.
  - `SRC_LELOIR` (`sources.ts:56` & `SOURCES_ET_LICENCES.md:54`) : `Dictionnaire du costume et de ses accessoires, des armes et des ouvroirs`.
  - `SRC_PAUPER` (`SOURCES_ET_LICENCES.md:58–61`) : *« Catherine Pauper & Denis Bruna — Histoire des modes et du vêtement : du Moyen Âge au XXIe siècle (2018) »* ; et dans `sources.ts:65–73` : *« Valerie Steele / Denis Bruna — Le Corps façonné : Histoire du corset et du vêtement féminin de la Renaissance au XXe siècle (2001-2013) »* avec URL `https://madparis.fr/la-mecanique-des-dessous-une-histoire-d-une-silhouette-imposee`.
- **Nature du problème** : `ERRONÉ` (Faux titres, co-autrice fictive, triple confusion d'ouvrages).
- **Justification & Preuve** : Vérification bibliographique externe :
  - *Histoire du costume en France depuis les temps les plus reculés jusqu'à la fin du XVIIIe siècle* (1875, Hachette) est l'ouvrage de **Jules Quicherat** ; l'ouvrage en 6 volumes / 500 planches (1876–1888, Firmin-Didot) est *Le Costume historique* d'**Auguste Racinet** seul ; **Emmanuel Bocher** est l'auteur du *Manuel des travaux à l'aiguille* (1911–1914), dont le titre a de plus été altéré dans `SOURCES_ET_LICENCES.md:48` en *« ...et histoire du costume civil en France »*.
  - L'ouvrage de **Maurice Leloir** (1951, Gründ) s'intitule *Dictionnaire du costume et de ses accessoires, des armes et des **étoffes** des origines à nos jours* (et non *ouvroirs*).
  - L'ouvrage collectif de 2018 aux éditions Textuel a été dirigé par **Denis Bruna et Chloé Demey** — « Catherine Pauper » n'existe pas dans la notice éditoriale de cet ouvrage (possible contamination/hallucination d'une ancienne rédaction).
  - *Le Corps façonné...* est un titre inexistant fusionnant *The Corset: A Cultural History* de **Valerie Steele** (2001, Yale UP) et l'exposition du MAD *La mécanique des dessous : une histoire indiscrète de la silhouette* (2013, dir. Denis Bruna).
- **Correction recommandée** : Séparer ces références en notices bibliographiques distinctes et authentiques (Quicherat / Racinet / Bocher / Leloir / Bruna & Demey 2018 / Bruna dir. 2013 / Steele 2001).
- **Niveau de confiance** : Élevé (vérifié auprès des catalogues BnF, Éditions Textuel et MAD Paris).

---

### ANO-P0-09 — URLs de référence pointant vers de mauvais objets du Met Museum ou en erreur HTTP 404
- **Fichier / Identifiant / Ligne** :
  - `src/data/periods.ts:154` (`PER_ROCOCO_XVIII`, `IMG_ROC_01`) : `https://www.metmuseum.org/art/collection/search/82436`
  - `src/data/periods.ts:401` (`PER_XIX_TOURNURE`, `IMG_TOU_01`) : `https://www.metmuseum.org/art/collection/search/81119`
  - `src/data/sources.ts:10` (`SRC_GALLIERA`) : `https://www.palaisgalliera.paris.fr/fr/collections`
- **Texte / État actuel & Nature du problème** : `ERRONÉ` (Objets sans rapport / lien mort).
- **Justification & Preuve** :
  - Vérification web de `metmuseum.org/art/collection/search/82436` : il s'agit d'un **corset italien en soie des années 1770** (sans lien avec la peinture *La Marchande de modes* / *Robe à la française* décrite dans `IMG_ROC_01`).
  - Vérification web de `metmuseum.org/art/collection/search/81119` : il s'agit de la **robe de mariée de la duchesse de Windsor par Mainbocher (1937)**, sans lien avec une robe à tournure Worth c. 1885.
  - Test HTTP direct sur `https://www.palaisgalliera.paris.fr/fr/collections` : retourne **HTTP 404** (la page officielle active des collections est `https://www.palaisgalliera.paris.fr/fr/collections/les-collections`).
- **Correction recommandée** : Mettre à jour l'URL de `SRC_GALLIERA` et retrouver les identifiants d'inventaire/URL exacts correspondant réellement aux œuvres affichées pour `IMG_ROC_01` et `IMG_TOU_01`.
- **Niveau de confiance** : Élevé (vérifié).

---

### ANO-P0-10 — Infractions aux licences (faux « Domaine Public », non-respect `CC BY-SA`, absence de fichier `LICENSE` MIT)
- **Fichier / Identifiant / Ligne** : `docs/SOURCES_ET_LICENCES.md:7–10`, `src/data/periods.ts`, `src/data/garments.ts`, `src/data/designers.ts`, `landing/src/components/Footer.tsx:66–68`, `landing/src/data/landingData.ts:486`, racine du dépôt
- **Texte / État actuel** :
  - `docs/SOURCES_ET_LICENCES.md:8` déclare que toutes les œuvres sont exclusivement du Domaine Public (auteur décédé > 70 ans), CC0 ou schémas Modor.
  - En pratique, des œuvres et photographies postérieures à 1954 (Christian Dior 1954, Givenchy 1978, YSL de Young Museum, Jean Paul Gaultier 2015, Margiela 1997, John Galliano 2003, Simon Porte Jacquemus 2015, Marine Serre 2021) portent la mention inventée `Domaine Public / Données documentaires historiques` ou `Domaine Public`.
  - **9 fiches créateurs** utilisent des images `CC BY-SA 2.0 / 3.0 / 4.0` : `DES_KENZO` omet totalement `author` et `sourceUrl` (violation directe de la clause BY) ; les 8 autres (`DES_GRES`, `DES_BALENCIAGA`, `DES_CARDIN`, `DES_RABANNE`, `DES_LACROIX`, `DES_THOMASS`, `DES_MIYAKE`, `DES_CASTELBAJAC`) renvoient à la page d'accueil générique `https://commons.wikimedia.org` (ou un portail générique) au lieu du permalien exact de l'image et de la licence Creative Commons requise.
  - La landing page (`Footer.tsx:67`, `landingData.ts:486`) revendique la **Licence MIT** pour le code, mais **aucun fichier `LICENSE` n'est présent** à la racine du dépôt (`README.md:17` mentionne uniquement `Domaine Public / CC0`).
- **Nature du problème** : `ERRONÉ` et `CONTRADICTOIRE` (Risque juridique réel).
- **Correction recommandée** : Auditer chaque licence Wikimedia Commons réelle, indiquer le permalien exact `File:...`, l'auteur exact, le lien de licence `CC BY-SA x.0`, retirer toute photo sous droit d'auteur ou non libre présentée comme « Domaine Public », et ajouter un fichier `LICENSE` (MIT) cohérent avec `README.md` et `landing`.
- **Niveau de confiance** : Élevé (100 % constaté dans le code et le système de fichiers).

---

### ANO-P0-11 — Fonctionnalité inexistante promue sur la landing page : « Anatomie en 5 calques superposables & effeuillage progressif »
- **Fichier / Identifiant / Ligne** : `landing/src/data/landingData.ts:178–179, 397, 476`, `landing/index.html:9, 34, 96`, `docs/LANDING_PAGE.md:99` vs `src/components/anatomy/AnatomyExplorer.tsx` et `src/components/silhouettes/SilhouetteFigure.tsx`
- **Texte / État actuel** : `landingData.ts:178–179` promet *« Une vue en coupe pédagogique à 5 couches : dessous hygiéniques, armatures et corps rigides, juponnages, robe d'apparat et ornements extérieurs »*, *« 5 calques indépendants superposables »* et *« Effeuillage progressif du vêtement »*.
- **Nature du problème** : `ERRONÉ` (Fausse fonctionnalité produit).
- **Justification & Preuve** : L'inspection intégrale de `AnatomyExplorer.tsx` (234 lignes) montre qu'il n'existe **aucune gestion de calques activables ni d'effeuillage** : le composant affiche un unique mannequin SVG statique avec `showStructureLayer={true}` figé et des pastilles cliquables (`hotspots`) ouvrant une fiche texte latérale.
- **Correction recommandée** : Soit aligner le texte de la landing page et du SEO sur la fonctionnalité réelle (dissection interactive par points d'intérêt anatomiques sur 4 époques), soit implémenter les bascules de couches dans `AnatomyExplorer.tsx`.
- **Niveau de confiance** : Élevé (100 % vérifié dans le code source).

---

## Priorité P1 — Anomalies Majeures (Liens cassés dans le graphe, erreurs historiques, bugs d'interface)

### ANO-P1-01 — Asymétrie massive des liens bidirectionnels (`periods.ts` ↔ `garments.ts` / `designers.ts`)
- **Fichier / Identifiant / Ligne** : `src/data/periods.ts`, `src/data/garments.ts`, `src/data/designers.ts`
- **Texte / État actuel** :
  - **31 liaisons `Garment -> Period` absentes de `period.garmentIds`** (notamment **toutes les 12 nouvelles pièces v1.5** : `GAR_ROBE_VOLANTE`, `GAR_CASAQUIN`, `GAR_ROBE_CHEMISE`, `GAR_REDINGOTE_FEMININE`, `GAR_SPENCER`, `GAR_TEA_GOWN`, `GAR_PELISSE`, `GAR_COSTUME_CYCLISTE`, `GAR_JUPE_CULOTTE`, `GAR_ROBE_FOURREAU`, `GAR_ROBE_TRAPEZE`, `GAR_ROBE_PORTEFEUILLE` sont invisibles depuis les fiches d'époque dans `PeriodDetailView`).
  - **17 liaisons `Period -> Garment` absentes de `garment.periodIds`** (ex. `PER_XXI_2000_2010` lie `GAR_PANTALON_PATTE_ELEPHANT` et `GAR_MINI_JUPE`, mais ces fiches vêtements n'affichent pas la période 2000–2010 ; idem pour `GAR_CORSET` sur `PER_XX_1940_1950`, `1950_1960`, `1980_1990` et `GAR_TAILLEUR_FEMININ` sur `1910_1920`, `1930_1940`, `1940_1950`, `1960_1970`, `1970_1980`, `1980_1990`, `1990_2000`, `2010_2020`, `2020_PRESENT`).
  - **24 liaisons `Designer -> Period` absentes de `period.designerIds`** (contrairement à ce qu'affirme `CHANGELOG.md:53` : `DES_LANVIN`, `DES_GRES`, `DES_BALENCIAGA`, `DES_AGHION`, `DES_CARDIN`, `DES_RABANNE`, `DES_ALAIA`, `DES_LACROIX`, `DES_THOMASS`, `DES_ANDRE`, `DES_MIYAKE`, `DES_CASTELBAJAC`, `DES_PAQUIN`, `DES_SCHIAPARELLI`, `DES_GIVENCHY`, `DES_YSL`).
  - **1 liaison `Period -> Designer` absente de `designer.periodIds`** : `PER_XIX_TOURNURE -> DES_PAQUIN`.
- **Nature du problème** : `CONTRADICTOIRE` (Rupture de navigation croisée ; angle mort de `src/services/validation.ts`).
- **Correction recommandée** : Réconcilier la symétrie complète entre `periodIds` et `garmentIds`/`designerIds`, et ajouter un contrôle de réciprocité stricte dans `validation.ts` et `integrity.test.ts`.
- **Niveau de confiance** : Élevé (100 % vérifié par script `npx tsx`).

---

### ANO-P1-02 — Anachronisme de l'Opéra Garnier dans la période Romantisme (1820–1840)
- **Fichier / Identifiant / Ligne** : `src/data/periods.ts:287` (`PER_XIX_ROMANTISME`, champ `clothingUses`)
- **Texte / État actuel** : `'Salons littéraires du faubourg Saint-Germain, représentations à l\'Opéra Garnier, visites de charité chrétienne.'`
- **Nature du problème** : `ERRONÉ` (Anachronisme de 35 à 55 ans).
- **Justification & Preuve** : Le Palais Garnier (Opéra Garnier) a été construit entre 1861 et 1875 et inauguré le **5 janvier 1875** (soit sous la IIIe République / période Tournure, où il est d'ailleurs cité à la ligne 389). De 1821 à 1873, l'Opéra de Paris siégeait à la **Salle Le Peletier** (rue Le Peletier).
- **Correction recommandée** : Remplacer `l'Opéra Garnier` par `l'Opéra de Paris (Salle Le Peletier)` ou `l'Opéra (Salle Le Peletier)`.
- **Niveau de confiance** : Élevé (fait historique établi).

---

### ANO-P1-03 — Attribution simplifiée / inexacte du brevet de la crinoline cage (1856) à « Tavernier »
- **Fichier / Identifiant / Ligne** : `src/data/periods.ts:328, 332` (`PER_XIX_CRINOLINE`), `src/data/garments.ts:229, 237` (`GAR_CRINOLINE`), `src/data/anatomy.ts:284` (`ANAT_CRINOLINE`), `src/data/silhouettes.ts:186`, `src/data/quizzes.ts:86` (`QUIZ_08`), `landing/src/data/landingData.ts:277`
- **Texte / État actuel** : *« brevetée en 1856 par Tavernier »* / *« Crinoline cage métallique brevetée Tavernier »*.
- **Nature du problème** : `PARTIELLEMENT VÉRIFIÉ` / `ERRONÉ` (Raccourci historiographique trompeur érigé en vérité absolue dans le quiz).
- **Justification & Preuve** : Selon les archives de brevets et travaux muséaux (Palais Galliera / INPI / Victoria & Albert Museum), le **premier brevet français de crinoline cage à ressorts en acier** déposé le **24 avril 1856** est au nom d'**Angélique Caroline Milliet** (épouse R. C. Milliet, Besançon). L'industriel **Auguste Person** mit au point et céda à **Tavernier** un modèle commercialisé en **1857** (Maison Tavernier-Delacroix), tandis que **W. S. Thomson** popularisa l'industrialisation aux États-Unis et en Europe (comme indiqué correctement dans `docs/SOURCES_ET_LICENCES.md:22`).
- **Correction recommandée** : Nuancer l'attribution dans toutes les fiches et reformuler `QUIZ_08` pour interroger sur la matière (cerceaux d'acier flexible) ou citer R. C. Milliet / Tavernier / Thomson avec exactitude.
- **Niveau de confiance** : Élevé (vérifié dans l'historiographie du costume et brevets 1856–1857).

---

### ANO-P1-04 — Nationalité erronée de Martin Margiela (`Française` au lieu de `Belge`) et critères incohérents
- **Fichier / Identifiant / Ligne** : `src/data/designers.ts:752` (`DES_MARGIELA`) ; voir aussi `l. 719` (`DES_KENZO`), `l. 224` (`DES_SCHIAPARELLI`), `l. 1046` (`DES_ALAIA`)
- **Texte / État actuel** :
  - `DES_MARGIELA`: `nationality: 'Française'`
  - `DES_KENZO`: `nationality: 'Française'` (alors que `DES_MIYAKE` est `'Japonaise'`)
  - `DES_SCHIAPARELLI`: `nationality: 'Italienne'` (naturalisée française en 1931)
  - `DES_ALAIA`: `nationality: 'Tunisienne'` (naturalisé / actif toute sa vie à Paris)
  - `DES_CARDIN`: `nationality: 'Française'` (né italien, naturalisé français)
  - `DES_AGHION`: `nationality: 'Française'` (née à Alexandrie en Égypte, nationalité française)
- **Nature du problème** : `ERRONÉ` (pour Margiela) et `CONTRADICTOIRE` (pour la règle de catégorisation).
- **Justification & Preuve** : Martin Margiela est né à Louvain (Belgique) en 1957, diplômé de l'Académie royale des beaux-arts d'Anvers (membre des « Six d'Anvers » / scène anversoise), et est de **nationalité belge** (sa maison était établie à Paris, comme Balenciaga ou Miyake qui eux portent `'Espagnole'` et `'Japonaise'`). De même, Kenzo Takada est né au Japon (Himeji, 1939) et souvent qualifié de créateur japonais ou franco-japonais.
- **Correction recommandée** : Corriger `DES_MARGIELA.nationality` en `'Belge'` (ou ajouter `'Belge'` au filtre des nationalités) et définir dans `GUIDE_EDITORIAL.md` la règle retenue (nationalité d'origine vs double nationalité / pays de création).
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P1-05 — Confusion lexicale grave dans la biographie d'Issey Miyake : « tissages sashimi » au lieu de « sashiko »
- **Fichier / Identifiant / Ligne** : `src/data/designers.ts:1190` (`DES_MIYAKE`)
- **Texte / État actuel** : `'...entre tradition ancestrale nippone (origami, papier washi, tissages sashimi) et haute technologie industrielle...'`
- **Nature du problème** : `ERRONÉ` (Contresens culturel/technique).
- **Justification & Preuve** : Le *sashimi* désigne du poisson cru tranché en cuisine japonaise ; la technique textile traditionnelle japonaise de matelassage/broderie au point devant utilisée dans les créations textiles est le **sashiko** (刺し子) — terme d'ailleurs souvent associé aux tissus *boro* ou *sakiori*.
- **Correction recommandée** : Remplacer `tissages sashimi` par `broderie sashiko` (ou `tissages traditionnels et point sashiko`).
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P1-06 — Citations erronées, fautives ou non sourcées (`DES_YSL`, `DES_CHANEL`, `DES_ROSE_BERTIN`)
- **Fichier / Identifiant / Ligne** :
  - `src/data/designers.ts:384` (`DES_YSL`) et `landing/src/data/landingData.ts:373`
  - `src/data/designers.ts:169` (`DES_CHANEL`) et `landing/src/data/landingData.ts:353`
  - `src/data/designers.ts:28` (`DES_ROSE_BERTIN`) et `landing/src/data/landingData.ts:324`
- **Texte / État actuel** :
  - `DES_YSL`: `'Chanel a libéré les femmes, j\'ai leur ai donné le pouvoir.'` (et sur la landing : `'« Chanel a donné la liberté aux femmes. J’ai donné le pouvoir. »'`).
  - `DES_CHANEL`: `'La mode passe, le style reste.'`
  - `DES_ROSE_BERTIN`: `'Il n\'y a de nouveau que ce qui a été oublié.'`
- **Nature du problème** : `ERRONÉ` (`DES_YSL` : faute de français + attribution contestée), `INCERTAIN` / `APOCRYPHE` (`DES_CHANEL`, `DES_ROSE_BERTIN`).
- **Justification & Preuve** :
  - `DES_YSL` contient une faute grammaticale flagrante (`j'ai leur ai`). Sur le fond, la formule célèbre *« Si Chanel a donné la liberté aux femmes, Yves Saint Laurent leur a donné le pouvoir »* est attribuée par les sources institutionnelles à **Pierre Bergé** parlant d'Yves Saint Laurent, et non à Saint Laurent lui-même (d'autant que deux variantes divergentes coexistent entre l'app et la landing).
  - *« La mode passe, le style reste »* (variante de *« La mode se démode, le style jamais »*) est un aphorisme traditionnel sans source écrite primaire attestée dans les mémoires autorisés de Chanel (absent de Paul Morand, *L'Allure de Chanel*).
  - *« Il n'y a de nouveau que ce qui a été oublié »* est attribué à Rose Bertin par les *Mémoires sur la reine Marie-Antoinette* / *Mémoires de Mlle Bertin* (1824, ouvrage apocryphe rédigé par Jacques Peuchet) et popularisé par ses biographes modernes : sa provenance primaire n'est pas authentifiée.
- **Correction recommandée** : Corriger immédiatement la syntaxe de `DES_YSL` et soit attribuer la formule à Pierre Bergé en contexte, soit la remplacer par une citation sourcée d'YSL (ex. *« Le plus beau vêtement qui puisse habiller une femme, ce sont les bras de l'homme qu'elle aime »* ou propos attestés sur le smoking). Pour Chanel et Bertin, utiliser des formules sourcées ou préciser l'attribution apocryphe/traditionnelle.
- **Niveau de confiance** : Élevé pour la faute et Pierre Bergé ; Élevé pour l'absence d'attestation primaire chez Bertin (Peuchet 1824).

---

### ANO-P1-07 — Fausse attribution photographique à Helmut Newton (rue Aubriot) et incohérence de date Saharienne (1968 vs 1970)
- **Fichier / Identifiant / Ligne** : `src/data/garments.ts:511` (`GAR_SMOKING_FEMININ`) et `src/data/periods.ts:855–864` (`PER_XX_1970_1980`, `IMG_70S_01`) vs `src/data/designers.ts:380` (`DES_YSL`)
- **Texte / État actuel** :
  - `garments.ts:511`: `'Smoking Haute Couture Automne-Hiver 1966 par Yves Saint Laurent, photographié par Helmut Newton rue Aubriot.'`
  - `periods.ts:856–863`: `author: 'Helmut Newton / Maison Yves Saint Laurent'`, `year: '1970'`, `caption: 'Cliché magistral d\'Helmut Newton immortalisant la saharienne lacée d\'Yves Saint Laurent, emblème de la femme libre des années 1970.'`
- **Nature du problème** : `ERRONÉ` et `CONTRADICTOIRE`.
- **Justification & Preuve** : L'image affichée (`ysl_smoking_1966.jpg` === `ysl_saharienne_1970.jpg`) est une photographie contemporaine prise dans une vitrine du **de Young Museum (San Francisco)** montrant des mannequins en smoking, et en aucun cas le cliché célèbre d'Helmut Newton pour *Vogue Paris* rue Aubriot (lequel date d'ailleurs de **1975**, et non 1966 ou 1970). De plus, `DES_YSL` (`designers.ts:380`) date correctement la saharienne de **1968** alors que `PER_XX_1970_1980` titre sur `1970`.
- **Correction recommandée** : Corriger la légende et les crédits de `GAR_SMOKING_FEMININ` (photographie muséale d'exposition, auteur Wikimedia Commons à vérifier, sans mention d'Helmut Newton ni rue Aubriot) et remplacer `ysl_saharienne_1970.jpg` par une image libre distincte documentant véritablement la mode des années 1970 / saharienne 1968.
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P1-08 — Coquille anatomique dans `ANAT_RENAISSANCE` : « sous le coude » au lieu de « sous la poitrine »
- **Fichier / Identifiant / Ligne** : `src/data/anatomy.ts:91` (`ANAT_RENAISSANCE`, `HOT_REN_TAILLE`, `usageEvolutions`)
- **Texte / État actuel** : `'La position de la taille remontera sous le coude au Directoire avant de revenir à sa base.'`
- **Nature du problème** : `ERRONÉ` (Erreur anatomique rendant la phrase absurde).
- **Justification & Preuve** : La taille Empire / Directoire remonte **sous la poitrine** (ou *sous les seins*), jamais « sous le coude » (`silhouettes.ts:110` et `garments.ts:173` indiquent correctement *sous les seins* / *sous la poitrine*).
- **Correction recommandée** : Remplacer `sous le coude` par `sous la poitrine`.
- **Niveau de confiance** : Élevé (100 % vérifié).

---

### ANO-P1-09 — Bug visuel dans `SilhouetteFigure.tsx` : 4 zones anatomiques sur 9 ne s'illuminent jamais
- **Fichier / Identifiant / Ligne** : `src/components/silhouettes/SilhouetteFigure.tsx:286–304` vs `src/components/anatomy/AnatomyExplorer.tsx:11, 86`
- **Texte / État actuel** : `AnatomyExplorer.tsx` initialise `activeZone` sur `'structure'` et définit **30 hotspots** répartis sur **9 zones** (`coiffure`, `col`, `manches`, `corsage`, `corset`, `taille`, `structure`, `jupe`, `chaussures`). Or `SilhouetteFigure.tsx:288–302` ne gère que **5 zones** (`coiffure`, `col`, `manches`, `taille`, `jupe`).
- **Nature du problème** : `ERRONÉ` / `INCOMPLET` (Défaut d'affichage interactif sur 14 des 30 points d'intérêt, y compris la zone sélectionnée par défaut au chargement !).
- **Correction recommandée** : Ajouter le rendu visuel de surbrillance SVG pour `'corsage'`, `'corset'`, `'structure'` et `'chaussures'` dans `SilhouetteFigure.tsx`.
- **Niveau de confiance** : Élevé (100 % vérifié dans le code).

---

### ANO-P1-10 — Imprécisions biographiques ponctuelles (`DES_LAGERFELD`, `DES_RABANNE`, `PER_XX_1940_1950`, `PER_XIX_CRINOLINE`)
- **Fichier / Identifiant / Ligne** :
  - `src/data/designers.ts:550` (`DES_LAGERFELD`)
  - `src/data/designers.ts:1020` (`DES_RABANNE`)
  - `src/data/periods.ts:687` (`PER_XX_1940_1950`), `src/data/garments.ts:445` (`GAR_NEW_LOOK`), `src/data/anatomy.ts:390`, `src/data/silhouettes.ts:308`, `src/data/quizzes.ts:156`
  - `src/data/periods.ts:319` (`PER_XIX_CRINOLINE`)
  - `src/data/garments.ts:522` (`GAR_MINI_JUPE`) et `src/data/quizzes.ts:174` (`QUIZ_16`)
- **Texte / État actuel & Nature du problème** :
  - `DES_LAGERFELD` (`PARTIELLEMENT VÉRIFIÉ`) : *« lauréat du prix du Secrétariat international de la laine en 1954 ex-aequo avec Yves Saint Laurent »* -> Imprécis : au concours Woolmark / IWS de 1954, **Yves Saint Laurent** a remporté le 1er prix catégorie **Robe**, et **Karl Lagerfeld** le 1er prix catégorie **Manteau** (catégories distinctes, non un classement *ex-aequo* sur la même épreuve).
  - `DES_RABANNE` (`PARTIELLEMENT VÉRIFIÉ`) : *« Le costume vertigineux de Jane Fonda dans le film culte Barbarella (1968) »* -> Le chef costumier officiel de *Barbarella* était **Jacques Fonteray** ; Paco Rabanne a conçu une pièce spécifique (la robe verte finale / pièces expérimentales associées à sa collaboration), mais pas l'ensemble du costume du film.
  - `12 mètres` pour la jupe du Tailleur *Bar* (`PARTIELLEMENT VÉRIFIÉ` / `INCERTAIN`) : Plusieurs fiches affirment que la jupe plissée du tailleur *Bar* consomme exactement *« 12 mètres »* de drap de laine noir. Les sources muséales (Dior Héritage / Met / V&A) distinguent les métrages réels des pièces (certaines jupes de la collection Corolle atteignant 12 à 40 mètres, la jupe plissée *Bar* étant estimée selon les sources autour de ~4 à 12+ mètres de lainage plissé ou crêpe plissé fin). Présenter *« jusqu'à 12 mètres (et davantage pour certaines robes du soir) »* comme ordre de grandeur de la collection New Look évite un absolutisme contestable sur le seul tailleur *Bar*.
  - `Le Bon Marché fondé par Aristide Boucicaut en 1852` (`periods.ts:319`, `PARTIELLEMENT VÉRIFIÉ`) : La boutique *Au Bon Marché* existait depuis 1838 (frères Videau) ; Aristide Boucicaut s'y associe en **1852** pour la transformer en grand magasin moderne.
  - `Mini-jupe : 1962 à nos jours` (`garments.ts:522`, `PARTIELLEMENT VÉRIFIÉ`) : Mary Quant commercialise ses premières mini-jupes entre 1958 et 1964 (baptisées *mini* vers 1963–1964), tandis qu'André Courrèges présente ses jupes courtes géométriques en 1964–1965. Préciser la chronologie croisée Quant / Courrèges.
- **Niveau de confiance** : Élevé.

---

### ANO-P1-11 — Étiquetage « Wikipédia » codé en dur sur toutes les fiches du catalogue des vêtements
- **Fichier / Identifiant / Ligne** : `src/components/garments/GarmentCatalog.tsx:94, 98, 105, 200–202`
- **Texte / État actuel** : Badge `Photos Wikipédia & Wikimedia` dans l'en-tête et pastille `Wikipédia` superposée à **chacune** des 34 cartes, y compris les fiches issues du Met Museum, LACMA, RISD Museum, Gallica BnF ou Muséum de Toulouse.
- **Nature du problème** : `ERRONÉ` / `CONTRADICTOIRE` (Trompe l'utilisateur sur la source réelle des 12 nouvelles pièces v1.5 et des musées partenaires).
- **Correction recommandée** : Afficher dynamiquement le nom réel de l'institution ou source (`primaryImage.institution` ou un champ dédié `sourceLabel`), et corriger les descriptions de `GarmentCatalog.tsx:94, 105`.
- **Niveau de confiance** : Élevé (100 % vérifié dans le code).

---

### ANO-P1-12 — Écart de provenance muséale sur `GAR_ROBE_EMPIRE` (`robe_empire_met.jpg`)
- **Fichier / Identifiant / Ligne** : `src/data/garments.ts:184–186` (`GAR_ROBE_EMPIRE`, `IMG_GAR_ROBE_EMP`) et `scripts/download_all_wiki_images.mjs:127–130`
- **Texte / État actuel** : `institution: 'Wikipédia / Wikimedia Commons (The MET)'`, `license: 'Domaine Public / Open Access CCO'`, `imageUrl: '/images/historical/robe_empire_met.jpg'`.
- **Nature du problème** : `ERRONÉ` (Fausse institution conservatrice).
- **Justification & Preuve** : Le fichier téléchargé est `Merry-Joseph_Blondel_-_Felicite-Louise-Julie-Constance_de_Durfort.jpg` (peinture de Merry-Joseph Blondel conservée au **Musée du Louvre**, non au Metropolitan Museum of Art).
- **Correction recommandée** : Corriger l'institution en `Musée du Louvre` (ou remplacer l'image par une véritable robe Empire conservée au Costume Institute du Met).
- **Niveau de confiance** : Élevé (100 % vérifié).

---

## Priorité P2 — Anomalies Modérées (Documentation obsolète, compteurs figés, couverture partielle, liens profonds cassés)

### ANO-P2-01 — Désynchronisation généralisée des numéros de version et compteurs codés en dur
- **Fichier / Identifiant / Ligne** :
  - `src/services/updateService.ts:1–2` (`APP_VERSION = '1.1.0'`, `RELEASE_DATE = '5 Novembre 2026'`)
  - `src/components/common/HamburgerMenu.tsx:79, 81, 348` (`67 planches`, `67 œuvres`, `Modor v1.1.0`)
  - `src/components/common/OnboardingModal.tsx:77` (`67 planches d'archives`)
  - `src/components/gallery/VisualGallery.tsx:106` (`Portraits de créateurs (23)` au lieu de **33**)
  - `landing/src/components/Hero.tsx:72, 123` (`Modor — v1.0 Production`, `1515 – 2026`)
  - `package.json:4` (`"version": "0.0.0"`)
  - `README.md:13, 117, 140, 180, 184, 202` (`68 tests` au lieu de 78, `React 18` au lieu de 19, modèle inexistant `Minimalisme 1990`, *de Rose Bertin (1770) à Simon Porte Jacquemus (2026)* omettant Marine Serre née en 1991)
  - `CONTEXT.md:44, 74` (`23 biographies`, `React 18`)
  - `docs/ARCHITECTURE.md:11, 52, 69–70` (`22 vêtements`, `23 créateurs`, `67 planches`)
  - `docs/SOURCES_ET_LICENCES.md:32, 37, 66, 70, 98` (`67 Planches`, `23 Grands Créateurs`, `44 Planches`, anciens IDs `SRC_MAD`/`SRC_MET`)
  - `docs/TESTS.md:43, 68` (`62 chemins d'images`, `58 tests`)
  - `docs/LANDING_PAGE.md:3, 95, 149` (`1515 – 2026`, `77 tests`)
  - `docs/RAPPORT_FINAL.md:56–57, 69, 113, 124, 141` (`67` images, `58 tests`)
- **Nature du problème** : `OBSOLÈTE` et `CONTRADICTOIRE`.
- **Correction recommandée** : Dériver dynamiquement tous les compteurs UI depuis les tableaux de données réels et synchroniser la documentation, `APP_VERSION` (`1.5.0`) et `package.json`.
- **Niveau de confiance** : Élevé.

---

### ANO-P2-02 — Documentation `GUIDE_EDITORIAL.md` divergente du schéma TypeScript réel
- **Fichier / Identifiant / Ligne** : `docs/GUIDE_EDITORIAL.md:11–45` vs `src/types/index.ts` & `src/components/garments/GarmentCatalog.tsx:15–27`
- **Texte / État actuel** : Le guide cite des noms de propriétés qui n'existent pas (`accessoriesAndUndergarments`, `shoesAndAdornments`, `sumptuaryLaws` au lieu de `undergarmentsDescription`, `shoesDescription`, `lawsAndSumptuaryRules`) et liste la catégorie `'ensembles'` qui n'existe ni dans `GarmentCategory` ni dans `GarmentCatalog.tsx` (qui utilise `corsages`, `manteaux`, `corsets`, `vestes`, `jupes`, `jupons`, etc.).
- **Nature du problème** : `OBSOLÈTE` / `CONTRADICTOIRE`.
- **Correction recommandée** : Mettre à jour `GUIDE_EDITORIAL.md` d'après `src/types/index.ts`.
- **Niveau de confiance** : Élevé.

---

### ANO-P2-03 — Liens profonds par ancre (`/#silhouettes`, `/#quiz`...) non gérés dans `src/App.tsx`
- **Fichier / Identifiant / Ligne** : `landing/src/components/Footer.tsx:9–16` (`#timeline`, `#silhouettes`, `#anatomy`, `#garments`, `#designers`, `#gallery`, `#quiz`, `#favorites`) et `landing/src/data/landingData.ts:162, 172, 182, 192, 202, 212, 222, 232` (`#chronologie`, `#anatomie`, etc.) vs `src/App.tsx:25`
- **Texte / État actuel** : `useState<NavTab>('timeline')` ignore totalement `window.location.hash` ; de plus, `landingData.ts` utilise des ancres en français (`#chronologie`, `#vestiaire`) différentes de celles du footer de la landing (`#timeline`, `#garments`).
- **Nature du problème** : `CONTRADICTOIRE` (Liens morts au sens fonctionnel — mènent toujours sur l'onglet Chronologie).
- **Correction recommandée** : Lire et synchroniser `window.location.hash` dans `src/App.tsx` et unifier les noms d'ancres dans `landingData.ts` et `landing/src/components/Footer.tsx`.
- **Niveau de confiance** : Élevé.

---

### ANO-P2-04 — Trois (3) fichiers SVG orphelins sur disque et captures d'écran manquantes sur la landing
- **Fichier / Identifiant / Ligne** : `public/images/historical/{panier_schema.svg, tournure_schema.svg, vertugadin_schema.svg}` et `landing/src/data/landingData.ts:211, 231`
- **Texte / État actuel** : 3 schémas SVG mentionnés dans `docs/SOURCES_ET_LICENCES.md:103, 106, 110` existent dans `public/images/historical/` mais ne sont plus référencés nulle part (car les images ont été remplacées par des JPG). Sur la landing page, `UNIVERS_MODULES` pour `galerie` réutilise `06_grand_quiz` et `favoris` réutilise `08_onboarding_mentions`.
- **Nature du problème** : `OBSOLÈTE` / `CONTRADICTOIRE`.
- **Correction recommandée** : Soit réintégrer ces 3 schémas comme illustrations secondaires (`type: 'schema'`) sur `GAR_VERTUGADIN`, `GAR_PANIER` et `GAR_TOURNURE` (ce qui valorise le travail pédagogique), soit nettoyer les orphelins ; produire des captures dédiées `09_galerie.png` et `10_favoris.png` pour la landing.
- **Niveau de confiance** : Élevé.

---

### ANO-P2-05 — Couverture incomplète des silhouettes (9 périodes sans modèle) et métadonnées images manquantes (57/89)
- **Fichier / Identifiant / Ligne** : `src/data/silhouettes.ts`, `src/data/garments.ts`, `src/data/designers.ts`
- **Texte / État actuel** :
  - **9 périodes sur 22** n'ont aucun modèle dans `SILHOUETTE_DEFINITIONS` : `PER_XIX_EMPIRE`, `PER_XIX_FIN_SIECLE`, `PER_XX_1910_1920`, `PER_XX_1930_1940`, `PER_XX_1950_1960`, `PER_XX_1970_1980`, `PER_XX_1990_2000`, `PER_XXI_2000_2010`, `PER_XXI_2010_2020`.
  - **57 crédits images sur 89** (l'intégralité des 34 fiches `garments.ts` et des 23 premiers `designers.ts`) n'ont ni `author`, ni `year`, ni `sourceUrl`.
  - **2 créatrices** (`DES_AGHION`, `DES_ANDRE`) n'ont aucun visuel ; **5 créateurs** (`DES_PAQUIN`, `DES_MONTANA`, `DES_LEROY`, `DES_KENZO`, `DES_ANDRE`) n'ont pas de citation.
- **Nature du problème** : `INCOMPLET` / `NON VÉRIFIABLE` sans `sourceUrl`.
- **Correction recommandée** : Compléter systématiquement `author`, `year` et `sourceUrl` pour les 57 fiches dépourvues de provenance traçable ; planifier l'ajout des 9 silhouettes manquantes.
- **Niveau de confiance** : Élevé (100 % vérifié par script).

---

### ANO-P2-06 — Bornes chronologiques incohérentes (`1500` vs `1515`) et filtre siècle du catalogue vestiaire incomplet (`XXIe` absent)
- **Fichier / Identifiant / Ligne** : `landing/src/data/landingData.ts:71, 83, 383`, `landing/index.html:6`, `landing/src/components/Hero.tsx:72` vs `src/data/periods.ts` (`startYear: 1500`) et `README.md:27` (`1500–2026`) ; `src/components/garments/GarmentCatalog.tsx:139`
- **Texte / État actuel** : La landing page annonce partout `1515 – 2026` alors que l'application débute à `1500` (`PER_RENAISSANCE: 1500–1600`). De plus, `GarmentCatalog.tsx:139` limite les boutons de siècles à `16, 17, 18, 19, 20` (sans `21`, contrairement à `QuizView.tsx:81` et `TimelineView.tsx`).
- **Nature du problème** : `CONTRADICTOIRE` / `INCOMPLET`.
- **Correction recommandée** : Unifier la borne de départ (`1500 – 2026` ou justifier `1515` avènement de François Ier) et aligner les filtres de siècles si des pièces XXIe s. sont ajoutées.
- **Niveau de confiance** : Élevé.

---

## Priorité P3 — Anomalies Mineures (Orthographe, typographie, dette technique mineure)

### ANO-P3-01 — Fautes d'orthographe, de frappe et de sigle dans les données historiques
- **Fichiers et lignes exactes** :
  - `src/data/silhouettes.ts:293` (`SIL_GARCONNE`) : `'Souliers salomé à bride bride pour danser le charleston'` -> mot doublé (`bride bride`).
  - `src/data/periods.ts:489` (`PER_XX_1900_1910`) : `'tulle brodé de pailettes d\'argent'` -> `paillettes`.
  - `src/data/periods.ts:898` (`PER_XX_1980_1990`) : `'Couleurs néon flashy (fuschia, jaune fluo...'` -> `fuchsia`.
  - `src/data/sources.ts:41–42`, `src/data/periods.ts:400`, `src/data/garments.ts:104, 185` : `'CCO'` (lettre `O` majuscule) -> `'CC0'` (chiffre zéro pour *Creative Commons Zero*).
  - `src/data/periods.ts` & `src/data/silhouettes.ts` : Vérifier `'cothurnes républicaines'` (selon les dictionnaires, *cothurne* est masculin : *cothurnes républicains*, à uniformiser).
- **Nature du problème** : `ERRONÉ` (Coquilles rédactionnelles).
- **Niveau de confiance** : Élevé.

---

### ANO-P3-02 — Expression morte inutile dans `QuizView.tsx` et tests vitrifiés sur compteurs dans `landing.test.ts`
- **Fichier / Identifiant / Ligne** : `src/components/quiz/QuizView.tsx:46` et `src/test/landing.test.ts`
- **Texte / État actuel** : `const finalScore = score + (selectedAnswer === currentQ.correctIndex ? 0 : 0);` (variable inutilisée avec calcul factice `+ 0`). Par ailleurs, `src/test/landing.test.ts` code en dur les totaux actuels (`22`, `34`, `35`), fragilisant toute extension future si la landing et les données ne partagent pas une source unique.
- **Nature du problème** : `Détail de qualité / maintenabilité`.
- **Niveau de confiance** : Élevé.
