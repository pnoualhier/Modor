# Audit Détaillé des Sources, URLs, Provenances & Licences — Modor

Ce document audite l'ensemble des références bibliographiques (`src/data/sources.ts`, `docs/SOURCES_ET_LICENCES.md`), des **18 URLs uniques** présentes dans le corpus, ainsi que des **89 références iconographiques** (+ **3 fichiers orphelins** sur disque) et de la conformité juridique du projet.

---

## 1. Audit des Sources Bibliographiques et Institutionnelles (`src/data/sources.ts`)

| ID | Auteur / Institution déclarés | Titre / Année déclarés | URL & Statut HTTP vérifié | Statut d'audit | Constats & Preuves |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `SRC_GALLIERA` | Conservateurs du Palais Galliera (Paris Musées) | *Collections permanentes et expositions patrimoniales* (`1977-2024`) | `https://www.palaisgalliera.paris.fr/fr/collections` — **HTTP 404** | `ERRONÉ` (URL morte) | La page active est `https://www.palaisgalliera.paris.fr/fr/collections/les-collections` (la racine `https://www.palaisgalliera.paris.fr` retourne **HTTP 200**). |
| `SRC_BNF_GALLICA` | BnF Département des Estampes et de la Photographie | *Recueils de gravures de mode, Le Mercure Galant...* (`1678-1935`) | `https://gallica.bnf.fr` — **Erreur réseau (`fetch failed`)** depuis le conteneur | `VÉRIFIÉ` (institution/titres) / `NON VÉRIFIABLE` (HTTP depuis ce conteneur) | Périodiques et graveurs réels (*Mercure Galant* fondé en 1672, planches régulières à partir de 1678 ; *La Gazette du Bon Ton* jusqu'en 1925). Lien non joignable automatiquement depuis ce conteneur (pare-feu/TLS BnF). |
| `SRC_MAD_PARIS` | Direction des collections Mode & Textile (MAD) | *Fonds Mode et Textile du Musée des Arts Décoratifs* (`1864-2024`) | `https://madparis.fr` — **HTTP 200** | `VÉRIFIÉ` (note d'ID doc) | Institution et URL valides. Dans `docs/SOURCES_ET_LICENCES.md:32`, l'identifiant est noté à tort `SRC_MAD` au lieu de `SRC_MAD_PARIS`. |
| `SRC_MET_COSTUME` | Curators of The Costume Institute (Met Museum) | *The Costume Institute Collection Database* (`1937-2024`) | `https://www.metmuseum.org/art/collection/search#!?department=8` — **HTTP 429** (anti-bot) | `PARTIELLEMENT VÉRIFIÉ` | Sigle erroné **`CCO`** au lieu de **`CC0`** (`l. 41–42`). Dans `docs/SOURCES_ET_LICENCES.md:37`, l'ID est noté `SRC_MET` au lieu de `SRC_MET_COSTUME`. |
| `SRC_BOCHER` | `Auguste Racinet & Emmanuel Bocher` | *Histoire du costume en France depuis les temps les plus reculés jusqu'à nos jours* (`1888`, Firmin-Didot, « 6 vol. 500 planches ») | `https://gallica.bnf.fr/ark:/12148/bpt6k54921614` — **Erreur réseau (`fetch failed`)** | `ERRONÉ` (Triple amalgame) | **Triple confusion** : (1) *Histoire du costume en France...* (1875, Hachette) est de **Jules Quicherat** ; (2) *Le Costume historique* (6 vol., 500 planches, 1876–1888, Firmin-Didot) est d'**Auguste Racinet** seul ; (3) **Emmanuel Bocher** est l'auteur du *Manuel des travaux à l'aiguille* (1911–1914), dont `SOURCES_ET_LICENCES.md:48` déforme aussi le titre en *« ...et histoire du costume civil en France »*. |
| `SRC_LELOIR` | Maurice Leloir (Gründ / Soc. Hist. Costume) | *Dictionnaire du costume et de ses accessoires, des armes et des **ouvroirs*** (`1951`) | `https://catalogue.bnf.fr/ark:/12148/cb323698886` — **Erreur réseau (`fetch failed`)** | `ERRONÉ` (Mot inventé) | Le titre réel de l'ouvrage de 1951 est *Dictionnaire du costume et de ses accessoires, des armes et des **étoffes** des origines à nos jours*. Le mot *ouvroirs* est une erreur/hallucination répétée dans `sources.ts:56` et `SOURCES_ET_LICENCES.md:54`. |
| `SRC_PAUPER` | `Valerie Steele / Denis Bruna` (code) vs `Catherine Pauper & Denis Bruna` (doc) | *Le Corps façonné...* (`2001-2013`, Seuil/MAD) vs *Histoire des modes et du vêtement* (Textuel, 2018) | `https://madparis.fr/la-mecanique-des-dessous-une-histoire-d-une-silhouette-imposee` — **HTTP 200** | `ERRONÉ` (Co-autrice et titre fictifs) | Dans `docs/SOURCES_ET_LICENCES.md:58`, **Catherine Pauper** est un nom inventé : l'ouvrage de 2018 chez Textuel est codirigé par **Denis Bruna et Chloé Demey**. Dans `sources.ts:65–72`, *Le Corps façonné...* mélange le livre de **Valerie Steele** (*The Corset: A Cultural History*, 2001) et l'exposition MAD *La mécanique des dessous, une histoire indiscrète de la silhouette* (2013, dir. Denis Bruna). |
| `SRC_FONDATION_ALAIA` | Fondation Azzedine Alaïa & Olivier Saillard | *Fonds d'archives, collections patrimoniales et expositions...* (`2018-2024`) | `https://fondationazzedinealaia.org` — **HTTP 200** | `VÉRIFIÉ` | Institution, adresse (18 rue de la Verrerie) et direction par Olivier Saillard exactes (Fondation ouverte au public/reconnue d'utilité publique en 2020 après création du fonds antérieur). |
| `SRC_FHCM` | Fédération de la Haute Couture et de la Mode | *Registres officiels de la Haute Couture et du Prêt-à-Porter* (`1868-2024`) | `https://fhcm.paris/fr/` — **HTTP 200** (redirige vers `https://www.fhcm.paris/fr`) | `VÉRIFIÉ` | Organisme officiel régissant l'appellation *Haute Couture* (création de la Chambre Syndicale de la Couture, des Confectionneurs et des Tailleurs pour Dame en 1868). |

---

## 2. Contrôle des 18 URLs Uniques Présentes dans le Dépôt

| URL | Référencée par | Code HTTP observé | Diagnostic |
| :--- | :--- | :---: | :--- |
| `https://www.palaisgalliera.paris.fr/fr/collections` | `SRC_GALLIERA` | **404** | **Lien brisé** — à remplacer par `.../fr/collections/les-collections`. |
| `https://www.palaisgalliera.paris.fr` | `PER_XX_1940_1950`, `1980_1990`, `XXI_2000_2010` | **200** | Valide, mais trop générique (renvoie à l'accueil, pas à une notice d'œuvre). |
| `https://madparis.fr` | `SRC_MAD_PARIS`, `PER_XX_1990_2000` | **200** | Valide, mais générique pour `IMG_90S_01`. |
| `https://madparis.fr/la-mecanique-des-dessous-une-histoire-d-une-silhouette-imposee` | `SRC_PAUPER` | **200** | Page valide de l'exposition *La mécanique des dessous* (2013), mais associée à de fausses métadonnées auteur/titre. |
| `https://fondationazzedinealaia.org` | `SRC_FONDATION_ALAIA`, `DES_ALAIA` | **200** | Valide. |
| `https://fhcm.paris/fr/` | `SRC_FHCM` | **200** (→ `www.fhcm.paris/fr`) | Valide. |
| `https://museeyslparis.com` | `PER_XX_1960_1970`, `PER_XX_1970_1980` | **200** | Valide, mais générique et associé sur `1970_1980` à un cliché du de Young Museum faussement attribué à Helmut Newton. |
| `https://marineserre.com` | `PER_XXI_2020_PRESENT` | **200** | URL de marque commerciale, non d'archive muséale ; cliché en réalité issu de Wikimedia Commons (SS 2021). |
| `https://www.jacquemus.com` | `PER_XXI_2010_2020` | **403** | Bloqué aux requêtes automatisées (anti-bot) et sans lien avec le portrait Wikimedia de 2015 affiché. |
| `https://www.parismuseescollections.paris.fr` | `DES_GRES` | **200** (→ `.../fr`) | Générique (pas d'URL de fiche œuvre). |
| `https://www.cristobalbalenciagamuseoa.com` | `DES_BALENCIAGA` | **200** | Générique (pas de fiche ni lien vers la licence CC BY-SA). |
| `https://commons.wikimedia.org` | `DES_CARDIN`, `DES_RABANNE`, `DES_LACROIX`, `DES_THOMASS`, `DES_MIYAKE`, `DES_CASTELBAJAC` | **200** (→ `Main_Page`) | **Non conforme `CC BY-SA`** : renvoie vers la page d'accueil au lieu de la page `File:...` contenant la licence et l'historique requis. |
| `https://www.metmuseum.org/art/collection/search/82436` | `PER_ROCOCO_XVIII` (`IMG_ROC_01`) | **429** (vérifié par recherche web) | **Objet erroné** : l'ID `82436` est un corset italien (années 1770), et non une robe à la française / tableau de Boucher. |
| `https://www.metmuseum.org/art/collection/search/81119` | `PER_XIX_TOURNURE` (`IMG_TOU_01`) | **429** (vérifié par recherche web) | **Objet erroné** : l'ID `81119` est la robe de mariée Mainbocher (1937) de la duchesse de Windsor, pas une tournure Worth (1885). |
| `https://www.metmuseum.org/art/collection/search#!?department=8` | `SRC_MET_COSTUME` | **429** | Redirigé vers `/art/collection/search` (filtre ancre côté client non garanti). |
| `https://gallica.bnf.fr` | `SRC_BNF_GALLICA` + 12 périodes + `DES_LANVIN` | **Erreur réseau** (`fetch failed`) | Injoignable depuis ce conteneur ; surtout utilisé comme URL par défaut générique sur 12 périodes (y compris sur le cliché `chanel_1926.jpg` qui est un portrait américain de Louise Brooks issu du fonds Bain/LoC, et `doucet_1905.jpg` qui est un catalogue Harrods!). |
| `https://gallica.bnf.fr/ark:/12148/bpt6k54921614` | `SRC_BOCHER` | **Erreur réseau** (`fetch failed`) | Identifiant ARK Racinet plausible (préfixe `bpt6k`), injoignable depuis ce conteneur. |
| `https://catalogue.bnf.fr/ark:/12148/cb323698886` | `SRC_LELOIR` | **Erreur réseau** (`fetch failed`) | Identifiant ARK notice bibliographique Leloir plausible (préfixe `cb`), injoignable depuis ce conteneur. |

---

## 3. Audit de l'Iconographie et des Licences (`public/images/historical/`)

### 3.1. Bilan Quantitatif & Lacunes de Traçabilité
- **Total des références dans le code** : **89** (`22` périodes + `34` vêtements + `33` créateurs) pointant vers **76 noms de fichiers uniques**.
- **Fichiers sur disque** : **92 fichiers** dans `public/images/historical/`, dont **3 SVG orphelins** (`panier_schema.svg`, `tournure_schema.svg`, `vertugadin_schema.svg`).
- **Absence massive de métadonnées sources** :
  - **57 des 89 fiches images (64 %)** — soit **100 % des 34 vêtements** et **100 % des 23 premiers créateurs** — ne comportent **ni `author`, ni `year`, ni `sourceUrl`**.
  - `VisualGallery.tsx:236, 240` masque cette lacune par des valeurs par défaut trompeuses : `'Atelier documentaire d\'époque'` et `'Non daté précisément'`.

### 3.2. Inventaire des 12 Groupes de Doublons Binaires (SHA-256)

| Fichiers identiques (SHA-256) | Sujet visuel réel vérifié | Erreur / Contradiction induite |
| :--- | :--- | :--- |
| `christian_dior_portrait.jpg` = `dior_bar_archive.jpg` = `dior_new_look_1947.jpg` | Portrait de Christian Dior à son bureau (`Christian_Dior_1954.jpg`) | Présenté 2 fois comme le *Tailleur Bar* de 1947 par Willy Maywald sur les quais de Seine (`PER_XX_1940_1950`, `GAR_NEW_LOOK`, `landingData.ts`). |
| `chanel_1926.jpg` = `robe_garconne_1925.jpg` | Portrait de Louise Brooks (`Louise_Brooks_ggbain_32453u_crop.jpg`, robe claire et col fourrure) | Présenté sur `PER_XX_1920_1930` comme *« Petite robe noire de Gabrielle Chanel »* et *« La Gazette du Bon Ton »*. |
| `hubert_givenchy_portrait.jpg` = `givenchy_1954.jpg` | Givenchy seul en costume en 1978 (`Hubert_de_Givenchy_in_Beverly_Hills,_1978.jpg`) | Présenté sur `PER_XX_1950_1960` comme *« Audrey Hepburn en robe de bal brodée... 1954, tournage Sabrina »*. |
| `gaultier_corset_1984.jpg` = `jean_paul_gaultier_portrait.jpg` | JPG en blazer en 2015 (`Jean_Paul_Gaultier_im_Schwuz_am_17-Mar-2015_arte_2.jpg`) | Présenté sur `PER_XX_1980_1990` comme *« Corset aux seins coniques (1984) »*. |
| `jacquemus_2019.jpg` = `simon_jacquemus_portrait.jpg` | Jacquemus en marinière en 2015 | Présenté sur `PER_XXI_2010_2020` comme le défilé *Coup de Soleil* de 2019 en Provence. |
| `madeleine_vionnet_portrait.jpg` = `robe_biais_vionnet.jpg` | Portrait peint de Madeleine Vionnet par Jules Dunand | Présenté sur `GAR_ROBE_EN_BIAIS` comme une robe du soir en crêpe de soie blanche. |
| `jeanne_paquin_portrait.jpg` = `paquin_1895.jpg` | Portrait de Jeanne Paquin vers 1915 | Légendé comme un manteau de théâtre de 1895 sur `PER_XIX_FIN_SIECLE`. |
| `ysl_smoking_1966.jpg` = `ysl_saharienne_1970.jpg` | Mannequins en smoking YSL au de Young Museum | Présenté sur `PER_XX_1970_1980` comme *« La Saharienne... cliché d'Helmut Newton (1970) »*. |
| `doucet_1905.jpg` = `robe_belle_epoque_detail.jpg` | Gravure catalogue **Harrods (1909)** | Attribué à tort à Jacques Doucet / *La Mode Illustrée* / Gallica (1905). |
| `margiela_1996.jpg` = `martin_margiela_portrait.jpg` | Robe et manteau rouge Margiela AH 1997–98 | Utilisé à la fois comme pièce de période (datée 1996) et comme portrait du créateur. |
| `marine_serre_2023.jpg` = `marine_serre_portrait.jpg` | Look défilé Marine Serre PE 2021 (*Awakened Icon*) | Daté 2023 pour la période 2020 et réutilisé comme portrait personnel de la créatrice. |
| `robe_tournure_worth.jpg` = `tournure_wiki.jpg` | Même robe à tournure | Doublon exact entre période et vêtement, aggravé par l'URL Met erronée (`81119`) sur la période. |

### 3.3. Inventaire des Visuels Hors Sujet ou Mal Attribués (Inspectés Visuellement)

- `tailleur_chanel_1954.jpg` (`GAR_TAILLEUR_FEMININ`) : Photo de propagande électorale RDA 1958 (`Bundesarchiv_Bild_183-59393-0002`).
- `montana_power_suit_1984.jpg` (`GAR_TAILLEUR_ANNEES_80`) : Portrait officiel de **Margaret Thatcher**.
- `claude_montana_portrait.jpg` (`DES_MONTANA`) : Buste anonyme portant une veste en fourrure de lynx à Düsseldorf (2011).
- `courreges_minijupe_1965.jpg` (`GAR_MINI_JUPE`) : Photo de rue des années 2000 (mini-jupe jean, sac violet, voiture moderne).
- `dior_galliano_2003.jpg` (`PER_XXI_2000_2010`) : John Galliano saluant en débardeur/casquette (aucun jean taille basse, logomania ou *Saddle bag*).
- `flare_pants_70s.jpg` (`GAR_PANTALON_PATTE_ELEPHANT`) : Sonny & Cher en 1968 en pantalon rayé (pas en denim des années 1974).
- `panier_wiki.jpg` (`GAR_PANIER`) : Vitrine d'un musée russe avec panneau cyrillique (`Каркас`), pas le LACMA.
- `fraise_renaissance.jpg` (`GAR_FRAISE`) : Portrait d'Henri Ier de Guise (`Guise.jpg`), figure masculine, non conservé à Carnavalet comme pièce féminine.
- `robe_empire_met.jpg` (`GAR_ROBE_EMPIRE`) : Tableau de Merry-Joseph Blondel au **Musée du Louvre**, crédité à tort à **The MET**.
- `madame_recamier.jpg` (`PER_REVOLUTION_DIRECTOIRE`) : Tableau de **Jacques-Louis David** (1800, Louvre), crédité conjointement à François Gérard / Musée Carnavalet.
- *Contre-exemple vérifié conforme* : `azzedine_alaia_portrait.jpg` (`DES_ALAIA`) correspond bien à un portrait authentique d'Azzedine Alaïa jeune à Tunis (`File:AzzedineAlaia_Beaux_Arts_Tunis.jpg`, domaine public tunisien / photo pré-1957 vérifiée via Commons).

### 3.4. Analyse de Conformité Juridique et de Licences

1. **Contradiction sur le régime « Domaine Public / CC0 »** :
   - `docs/SOURCES_ET_LICENCES.md:8` restreint la durée de protection à 70 ans *post mortem* (ce qui, en 2026, exclut tout auteur décédé après **1955** et de nombreuses photographies postérieures à 1955 encore protégées en France/UE ou aux États-Unis).
   - Malgré cela, l'application applique l'étiquette inventée `Domaine Public / Données documentaires historiques` (ou `Domaine Public / Données documentaires`) à des œuvres/photos de **1954 à 2023** : Christian Dior (1954), Hubert de Givenchy (1978, photo américaine potentiellement sous copyright ou domaine public US sans vérification), André Courrèges, Yves Saint Laurent, Jean Paul Gaultier (photo 2015), John Galliano (2003), Margiela (1997), Jacquemus (2015), Marine Serre (2021).
   - Juridiquement, une simple mention *« Données documentaires historiques »* **ne confère aucun droit de reproduction**.
2. **Non-conformité `CC BY-SA` sur 9 fiches créateurs** :
   - Les licences Creative Commons Attribution-ShareAlike (`CC BY-SA 2.0 / 3.0 / 4.0`) exigent légalement : (a) le **nom de l'auteur**, (b) le **titre/lien direct vers l'œuvre source** et (c) le **lien vers le texte de la licence** (et la mention d'éventuelles modifications).
   - `DES_KENZO` (`CC BY-SA 4.0`) n'indique **ni `author` ni `sourceUrl`**.
   - `DES_CARDIN`, `DES_RABANNE`, `DES_LACROIX`, `DES_THOMASS`, `DES_MIYAKE`, `DES_CASTELBAJAC`, `DES_GRES`, `DES_BALENCIAGA` ne fournissent que l'URL racine (`https://commons.wikimedia.org` ou portail général), jamais le permalien `File:...` ni le lien vers la licence CC.
3. **Licence du code source (MIT absente)** :
   - `landing/src/components/Footer.tsx:67` et `landing/src/data/landingData.ts:486` annoncent que le dépôt est publié sous **licence MIT**.
   - Or aucun fichier `LICENSE` ou `LICENSE.md` n'existe à la racine du dépôt, et `README.md:17` affiche seulement `Licence - Domaine Public / CC0`. Sans fichier `LICENSE`, le code demeure par défaut sous tous droits réservés.
