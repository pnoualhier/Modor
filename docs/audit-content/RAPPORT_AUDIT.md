# Rapport d'Audit Complet du Contenu — Modor (Mode & Mémoire)

**Date d'audit** : 22 novembre 2026  
**Dépôt audité** : `pnoualhier/Modor` (`https://github.com/pnoualhier/Modor` / `https://modor.pages.dev/`)  
**Périmètre** : Ensemble des contenus encyclopédiques (`src/data/`), logique métier et composants d'affichage (`src/services/`, `src/components/`), site vitrine (`landing/`), ressources iconographiques locales (`public/images/historical/`), documentation (`README.md`, `CHANGELOG.md`, `CONTEXT.md`, `docs/`) et tests (`src/test/`).  
**Contrainte d'audit** : Audit en lecture seule — aucune donnée applicative, code source ou image existante n'a été modifiée ou supprimée.

---

## 1. Synthèse Exécutive & Verdict de Publiabilité

### Verdict Global : **NON PUBLIABLE EN L'ÉTAT (Rejet Conditionnel — Corrections P0/P1 Requises)**

Sur le plan architectural et ergonomique, l'application **Modor** repose sur une base logicielle propre (`TypeScript` strict, `React 19`, `Vite 8`, PWA fonctionnelle, **11 suites / 78 tests Vitest passés à 100 %**) et offre une couverture historique structurée du XVIe au XXIe siècle.

En revanche, **l'audit de fond révèle des défaillances critiques d'ordre iconographique, bibliographique, juridique et factuel** qui rendent le contenu impropre à une publication culturelle, éducative ou muséale sans assainissement préalable :

1. **Faillite iconographique majeure (P0)** : Au moins **7 à 8 visuels historiques majeurs** sont totalement hors sujet (ex. une photo d'usine est-allemande de 1958 de la Bundesarchiv présentée comme un tailleur Chanel de 1954 ; un portrait de Margaret Thatcher présenté comme un tailleur Claude Montana de 1984 ; une photographie de rue des années 2000 avec voiture moderne présentée comme une mini-jupe Courrèges de 1965 ; un gros plan sur une veste en fourrure utilisé comme portrait de Claude Montana ; une gravure londonienne Harrods 1909 attribuée à Jacques Doucet sur Gallica). S'y ajoutent **12 groupes de doublons binaires exacts (SHA-256)** faisant passer des portraits de couturiers (Dior, Givenchy, Gaultier, Vionnet, Jacquemus, Paquin) pour des pièces vestimentaires, ou réutilisant le smoking YSL du de Young Museum comme une saharienne photographiée par Helmut Newton.
2. **Allégations juridiques et de licences erronées / non conformes (P0)** : Le dépôt affirme que toutes les images appartiennent au **Domaine Public** ou sont sous **CC0** (`docs/SOURCES_ET_LICENCES.md:8`, `README.md:17`), alors qu'il héberge des photographies et créations contemporaines récentes (1954–2023, auteurs vivants ou décédés depuis moins de 70 ans) ainsi que **9 fiches `CC BY-SA`** dont plusieurs omettent l'auteur ou le lien exact requis par la licence. Par ailleurs, la landing page et sa FAQ revendiquent une **licence MIT** alors qu'aucun fichier `LICENSE` n'existe à la racine du dépôt.
3. **Erreurs et amalgames bibliographiques graves (P0)** : Plusieurs notices de `src/data/sources.ts` et `docs/SOURCES_ET_LICENCES.md` fusionnent ou altèrent des titres et auteurs de référence (`SRC_BOCHER` attribue à Racinet & Bocher l'ouvrage de Jules Quicherat ; `SRC_LELOIR` transforme *« des armes et des étoffes »* en *« des armes et des ouvroirs »* ; `SRC_PAUPER` invente une co-autrice « Catherine Pauper » à la place de Chloé Demey et fabrique un titre hybride attribué à Valerie Steele / Denis Bruna), tandis que deux URLs du Metropolitan Museum (`82436` et `81119`) pointent vers de mauvais objets et l'URL `SRC_GALLIERA` renvoie **HTTP 404**.
4. **Fonctionnalités inventées sur la landing page et défauts de cohérence interne (P0/P1)** : La landing page promet un module d'« anatomie en 5 calques superposables avec effeuillage progressif » qui n'existe pas dans `AnatomyExplorer.tsx` ; **31 liens `Garment -> Period`** (toutes les 12 nouvelles pièces v1.5) et **24 liens `Designer -> Period`** ne sont pas réciproques dans `periods.ts`, brisant la navigation croisée.
5. **Erreurs historiques, géographiques et lexicales ponctuelles (P1)** : Anachronisme de l'Opéra Garnier (inauguré en 1875) cité pour la période 1820–1840 ; attribution exclusive et simplifiée du brevet de la crinoline cage 1856 à « Tavernier » (omettant R. C. Milliet et Auguste Person) érigée en question de quiz ; nationalité « Française » attribuée au créateur belge Martin Margiela ; coquille anatomique « sous le coude » au lieu de « sous la poitrine » ; confusion entre *sashiko* et « tissages sashimi » chez Issey Miyake ; attribution d'un cliché de musée au photographe Helmut Newton rue Aubriot.

---

## 2. Méthodologie et Périmètre de Vérification

L'audit a combiné cinq axes complémentaires :

1. **Inspection statique et programmatique intégrale** : Exécution de scripts TypeScript (`npx tsx`) sur l'ensemble des fichiers `src/data/*.ts` pour contrôler les cardinalités, la symétrie bidirectionnelle des identifiants, la complétude des métadonnées (`author`, `year`, `sourceUrl`, `license`), la détection des chaînes orphelines et le hachage **SHA-256** de tous les fichiers dans `public/images/historical/`.
2. **Contrôle des tests existants** : Exécution de `npm test -- --run` (**11 fichiers de test, 78 tests passés**), mettant en évidence les angles morts de `src/services/validation.ts` et `src/test/images-integrity.test.ts`.
3. **Vérification technique des liens externes (HTTP GET)** : Contrôle en ligne des **18 URLs uniques** présentes dans `sources.ts`, `periods.ts` et `designers.ts`.
4. **Inspection visuelle directe des fichiers images** : Lecture visuelle via outil d'inspection de **12 visuels suspects** et recoupement systématique avec les URLs Wikimedia Commons d'origine consignées dans `scripts/download_all_wiki_images.mjs`.
5. **Vérification factuelle et bibliographique externe** : Recherches web croisées auprès des catalogues muséaux (The Met, Palais Galliera, MAD Paris, BnF Gallica), notices biographiques officielles et archives de brevets.

### Limites constatées durant l'audit
- **Blocage réseau / anti-bot partiel** : Dans l'environnement d'audit, les serveurs de la BnF (`gallica.bnf.fr`, `catalogue.bnf.fr`) ont échoué au niveau réseau (`fetch failed`), le site du Met Museum a répondu **HTTP 429** aux requêtes automatisées (contourné via recherche web ciblée par identifiant d'objet), et `www.jacquemus.com` a renvoyé **HTTP 403**. Les vérifications sur les contenus complets des notices ARK BnF sont donc marquées selon leur niveau réel d'attestation.
- **Vérification visuelle partielle sur les 89 visuels** : Les visuels du corpus identifiés par anomalies de nommage, taille, doublons SHA-256 ou script de téléchargement ont été inspectés visuellement ; les gravures XVIIIe/XIXe déjà nommées d'après des numéros d'inventaire Met/MAD cohérents n'ont pas toutes fait l'objet d'une expertise iconographique pièce par pièce en l'absence d'URL source dans `garments.ts`.

---

## 3. Cartographie Quantitative Réelle du Dépôt

| Catégorie / Module | Fichier(s) de référence | Volume réel vérifié | Chiffres déclarés dans les docs / UI (écarts notables) |
| :--- | :--- | :--- | :--- |
| **Périodes historiques** | `src/data/periods.ts` | **22 périodes** (1500–2026, XVIe–XXIe s.) | Cohérent partout (`22`), mais `landing` affiche `1515 – 2026` |
| **Vêtements & structures** | `src/data/garments.ts` | **34 fiches** (22 initiales + 12 v1.5) | `ARCHITECTURE.md` et `SOURCES_ET_LICENCES.md` mentionnent encore `22` |
| **Créateurs & modistes** | `src/data/designers.ts` | **35 fiches** (23 initiales + 12 v1.4) ; **33 images**, **30 citations** | `CONTEXT.md`, `SOURCES_ET_LICENCES.md`, `VisualGallery.tsx:106` mentionnent encore `23` |
| **Silhouettes vectorielles** | `src/data/silhouettes.ts` | **13 silhouettes** | Couvrent 13 périodes sur 22 (**9 périodes sans silhouette**) |
| **Anatomie du costume** | `src/data/anatomy.ts` | **4 modèles**, **30 hotspots** | `README.md:117` cite un modèle inexistant (`Minimalisme 1990`) |
| **Questions de quiz** | `src/data/quizzes.ts` | **18 questions** | Cohérent (`18`) |
| **Sources documentaires** | `src/data/sources.ts` | **9 sources** (`SRC_*`) | `SOURCES_ET_LICENCES.md` en liste 7 avec 2 anciens IDs (`SRC_MAD`, `SRC_MET`) |
| **Références d'images** | `periods.ts`, `garments.ts`, `designers.ts` | **89 références** (`22 + 34 + 33`), **76 URLs uniques** | `HamburgerMenu`, `Onboarding`, `SOURCES_ET_LICENCES`, `RAPPORT_FINAL` affichent `67` |
| **Fichiers images sur disque** | `public/images/historical/` | **92 fichiers** (dont **3 SVG orphelins**, **12 groupes de doublons SHA-256**) | Non détecté par `images-integrity.test.ts` |
| **Captures d'écran** | `docs/screenshots/` & `landing/public/screenshots/` | **8 écrans** (PNG + JPG = 16 fichiers dans `docs/`) | `galerie` réutilise la capture `06_grand_quiz`, `favoris` réutilise `08_onboarding_mentions` |
| **Suite de tests automatisés** | `src/test/*.test.ts` | **11 fichiers / 78 tests** (100 % passés) | `README.md` (`68`), `TESTS.md` (`58`), `LANDING_PAGE.md` (`77`) |
| **Version applicative** | `src/services/updateService.ts`, `HamburgerMenu.tsx`, `CHANGELOG.md`, `Hero.tsx` | `updateService.ts` = `1.1.0` | `CHANGELOG.md`/`README.md` = `1.5.0` ; `Hero.tsx` = `v1.0 Production` ; `package.json` = `0.0.0` |

---

## 4. Tableau Synthétique de Vérification par Catégorie de Contenu

Légende des statuts :
- **VÉRIFIÉ** : Confirmé par au moins une source primaire ou institutionnelle fiable et cohérent en interne.
- **PARTIELLEMENT VÉRIFIÉ** : Fond globalement exact mais comportant des raccourcis, omissions chronologiques ou imprécisions significatives.
- **INCERTAIN** : Formulation vraisemblable ou reprise courante mais sans attestation primaire univoque (ex. citations apocryphes, chiffres variables).
- **OBSOLÈTE** : Information autrefois vraie (ex. v1.0/v1.1) devenue fausse suite aux évolutions ultérieures.
- **ERRONÉ** : Fait matériellement faux prouvé par source directe ou inspection visuelle.
- **CONTRADICTOIRE** : Affirmations incompatibles entre deux fichiers du même dépôt.
- **NON VÉRIFIABLE** : Impossibilité technique ou documentaire de trancher en l'état (ex. serveur distant bloqué ou absence d'identifiant d'inventaire).

| Domaine audité | Statut dominant | Note de fiabilité | Synthèse des constats majeurs |
| :--- | :--- | :---: | :--- |
| **Textes des 22 périodes (`periods.ts`)** | `PARTIELLEMENT VÉRIFIÉ` / `ERRONÉ` (ponctuel) | **B-** | Rédaction historiquement solide dans l'ensemble, mais anachronismes (*Opéra Garnier* en 1820–1840), sursimplification du brevet crinoline 1856, coquilles (`pailettes`, `fuschia`, `cothurnes républicaines`, `CCO`), et lacunes de liens réciproques vers les vêtements/créateurs. |
| **Fiches vêtements (`garments.ts`, 34 pièces)** | `PARTIELLEMENT VÉRIFIÉ` / `CONTRADICTOIRE` | **B** | Descriptions techniques riches et généralement justes (y compris les 12 fiches v1.5), mais **aucune des 34 fiches ne possède d'image créditée avec `author`/`year`/`sourceUrl`**, plusieurs illustrations sont fausses ou hors sujet, et aucune des 12 nouvelles pièces v1.5 n'est reliée en retour dans `periods.ts`. |
| **Fiches créateurs (`designers.ts`, 35 fiches)** | `PARTIELLEMENT VÉRIFIÉ` / `ERRONÉ` (ponctuel) | **B-** | Données biographiques majoritairement exactes (notamment les 12 ajouts v1.4), mais erreurs nettes : nationalité de Margiela (`Française` au lieu de Belge), *tissages sashimi* pour *sashiko* chez Miyake, prix IWS 1954 *ex-aequo* imprécis chez Lagerfeld, *Barbarella* sur-attribué à Rabanne, citations problématiques (YSL mal rédigée + attribuée à tort à YSL au lieu de Bergé ; Chanel & Bertin apocryphes/non sourcées). |
| **Iconographie & crédits (`public/images/historical/`)** | `ERRONÉ` / `CONTRADICTOIRE` | **E** | **Point le plus critique du dépôt.** Plusieurs images sont totalement fausses (Bundesarchiv 1958, Thatcher, photo années 2000, fourrure de lynx, Harrods, Sonny & Cher), **12 groupes de doublons SHA-256** substituent des portraits à des vêtements ou confondent deux pièces, 3 SVG sont orphelins, et 2 URLs Met (`82436`, `81119`) pointent vers d'autres œuvres. |
| **Sources bibliographiques (`sources.ts`, `SOURCES_ET_LICENCES.md`)** | `ERRONÉ` / `CONTRADICTOIRE` | **D** | Titres et auteurs inventés ou mélangés (`SRC_BOCHER`, `SRC_LELOIR`, `SRC_PAUPER`), URL `SRC_GALLIERA` en **HTTP 404**, IDs incohérents entre code et documentation. |
| **Licences & cadre légal** | `ERRONÉ` / `CONTRADICTOIRE` | **E** | Allégation globale « Domaine Public / CC0 » fausse pour les photos contemporaines et défilés récents ; violation formelle des obligations d'attribution `CC BY-SA` sur 9 fiches ; revendication de licence MIT sans fichier `LICENSE`. |
| **Silhouettes & Anatomie (`silhouettes.ts`, `anatomy.ts`, UI)** | `PARTIELLEMENT VÉRIFIÉ` | **B-** | Modèles vectoriels pertinents, mais 9/22 périodes non couvertes, coquille `sous le coude` au lieu de `sous la poitrine` (`ANAT_RENAISSANCE`), `bride bride` (`SIL_GARCONNE`), et bug UI dans `SilhouetteFigure.tsx` empêchant la surbrillance de 4 zones sur 9 (14/30 hotspots). |
| **Quiz (`quizzes.ts`, `QuizView.tsx`)** | `PARTIELLEMENT VÉRIFIÉ` | **B** | 17/18 questions pédagogiquement valides, mais `QUIZ_08` valide une paternité brevet simplifiée/incomplète (`Tavernier` 1856), `QUIZ_14`/`QUIZ_16` gagnent à être nuancées, et ligne morte dans `QuizView.tsx:46`. |
| **Site vitrine (`landing/`) & Documentation (`README.md`, `docs/`)** | `OBSOLÈTE` / `CONTRADICTOIRE` | **D** | Fausses promesses fonctionnelles (*5 calques superposables / effeuillage progressif* inexistants), badge UI codé en dur (`Photos Wikipédia`), liens profonds `#...` inopérants vers `App.tsx`, et compteurs/versions désynchronisés partout (`v1.0` / `v1.1.0` / `v1.5.0`, `React 18` vs `19`, `58/68/77` vs `78` tests, `67` vs `89` images). |

---

## 5. Synthèse des Risques (par Niveau de Gravité)

- **Risques critiques (P0 — Bloquants pour toute publication)** :
  - **Atteinte aux droits d'auteur / non-respect des licences** : Utilisation de photographies modernes sous étiquette « Domaine Public », non-respect de la clause d'attribution `CC BY-SA` (auteur + lien exact vers l'œuvre + mention de la licence), absence de fichier `LICENSE` MIT malgré la communication publique.
  - **Désinformation visuelle grave** : Affichage de clichés historiques faux (propagande/élections RDA 1958 présentée comme Chanel ; Margaret Thatcher présentée comme Claude Montana ; passante des années 2000 présentée comme Courrèges 1965 ; portrait de Dior/Givenchy/Vionnet/Gaultier présenté comme des robes ou tailleurs).
  - **Crédibilité académique compromise** : Faux ouvrages bibliographiques (`Catherine Pauper`, *ouvroirs* au lieu d'*étoffes*, Quicherat attribué à Racinet & Bocher), liens Met Museum pointant vers d'autres pièces, lien Galliera cassé (404), promesse de fonctionnalité d'anatomie en 5 calques inexistante.
- **Risques majeurs (P1 — À corriger avant mise en avant publique)** :
  - **Rupture de navigation et asymétrie du graphe** : 31 fiches vêtements (dont les 12 ajouts majeurs v1.5) et 24 créateurs n'apparaissent pas depuis les fiches périodes correspondantes.
  - **Inexactitudes factuelles** : Anachronisme de l'Opéra Garnier (1820–1840), nationalité de Martin Margiela, coquille *sashimi* / *sashiko*, attribution de citation à YSL avec faute de syntaxe (`j'ai leur ai`), erreur anatomique (`sous le coude`), bug d'affichage sur 14/30 hotspots anatomiques.
- **Risques modérés et mineurs (P2 / P3)** :
  - Désynchronisation des versions (`v1.1.0` affiché dans l'app pour une base `v1.5.0`), compteurs codés en dur (`67`, `23`, `22`, `58/68/77`), fautes d'orthographe (`pailettes`, `fuschia`, `bride bride`, `CCO`), absence de support des ancres `#` pour les liens du footer de la landing page.

---

## 6. Livrables Associés

Le détail complet des preuves, références de lignes, résultats HTTP et actions correctives est consigné dans les quatre documents complémentaires du dossier `docs/audit-content/` :

1. [`ANOMALIES.md`](./ANOMALIES.md) — Registre exhaustif et classifié (P0 à P3) de toutes les anomalies identifiées, avec textes actuels exacts, preuves et corrections recommandées.
2. [`SOURCES.md`](./SOURCES.md) — Audit complet des sources bibliographiques, URLs externes, provenance des 89 visuels (+ 3 orphelins) et conformité juridique des licences.
3. [`PLAN_CORRECTIONS.md`](./PLAN_CORRECTIONS.md) — Plan d'exécution priorisé distinguant corrections automatisables/certaines, arbitrages humains, recherches documentaires complémentaires et enrichissements optionnels.
4. [`STRATEGIE_QUALITE.md`](./STRATEGIE_QUALITE.md) — Gouvernance éditoriale durable, règles anti-dette de compteurs, et extension des tests Vitest/CI pour prévenir toute récidive.
