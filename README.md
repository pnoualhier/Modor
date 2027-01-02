<p align="center">
  <img src="./logo-modor.svg" alt="Modor Logo" width="340" />
</p>

<p align="center">
  <strong>Encyclopédie interactive &amp; muséale de l'histoire de la mode en France (XVIe – XXIe siècle)</strong><br />
  <em>Silhouettes vectorielles normalisées • Armatures et sous-structures mécaniques • Panthéon de la Haute Couture • PWA 100% Hors-Ligne</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.22.0-9A3412?style=flat-square" alt="Version 1.22.0" />
  <img src="https://img.shields.io/badge/PWA-100%25%20Hors--Ligne-242321?style=flat-square" alt="PWA Hors-Ligne" />
  <img src="https://img.shields.io/badge/Tests-83%20passed%20·%20e2e%2010-10B981?style=flat-square" alt="Tests Vitest et e2e" />
  <img src="https://img.shields.io/badge/Vestiaire-133%20pièces-9A3412?style=flat-square" alt="175 Vêtements" />
  <img src="https://img.shields.io/badge/Créateurs-58%20fiches-242321?style=flat-square" alt="58 Créateurs" />
  <img src="https://img.shields.io/badge/Images-243%20libres-242321?style=flat-square" alt="243 images libres" />
  <img src="https://img.shields.io/badge/Confidentialité-Zéro%20Tracking-242321?style=flat-square" alt="Confidentialité" />
  <img src="https://img.shields.io/badge/Licence-MIT%20%2F%20Open%20Access-77736D?style=flat-square" alt="Licence MIT & Open Access" />
  <img src="https://img.shields.io/badge/Roadmap-15%2F15%20sous--lots%20livrés-10B981?style=flat-square" alt="Roadmap : 15 sous-lots sur 15 livrés" />
</p>

---

## 🚧 État d'avancement (2 janvier 2027)

> [!IMPORTANT]
> 🏷️ **Point au 2 janvier 2027** : la **v1.27.0** est publiée. Le **Jalon 4** (cinq lots 7A → 8B) ajoute **42 pièces** pour rééquilibrer le vestiaire : **75 pièces portées par des hommes** (contre 45) et **14 par des enfants** (contre 4), plus 8 costumes régionaux choisis par provinces et « pays » historiques. **Reste** : le test manuel de l'auteur et ses éventuelles corrections, puis sa décision sur les chantiers gelés (Moyen Âge, variantes, créateurs à vérifier, filtres `usage` et `origineGeo`) ([`CONTEXT.md` §7.23](./CONTEXT.md)).

> [!NOTE]
> 🎉 **La feuille de route éditoriale est entièrement livrée** : les 15 sous-lots (1A → 6C) sont en ligne, et les **Jalons 1, 2 et 3** sont atteints (v1.8.0, v1.13.0 et v1.20.0). Le **Jalon 4** (lots 7A → 8B, hommes, enfants et régions) est atteint en v1.27.0.
> Le catalogue compte **175 vêtements**, **58 créateurs** et **243 images** : 222 planches et portraits libres et 21 schémas pédagogiques originaux.
> Un **outil de recherche d'images** (`scripts/images/modor_images.py`) a ramené le tri des candidats de plusieurs minutes à quelques secondes par planche-contact.
> Tout a été validé automatiquement (lint, typecheck, 83 tests, build, liens, 10 tests e2e) ; **la relecture et le test manuel par l'auteur restent à faire**. Le détail est dans [`CONTEXT.md`](./CONTEXT.md#7--journal-davancement--point-de-reprise).

| | Étape | Statut |
| :---: | --- | :---: |
| 🔍 | Audit, stratégie et feuille de route en 15 sous-lots ([`docs/EDITORIAL_CATALOGUE_ROADMAP.md`](./docs/EDITORIAL_CATALOGUE_ROADMAP.md)) | ✅ Terminé |
| 👔 | **1A** Masculin XVIe–XVIIIe · **1B** Masculin XIXe & grandes robes | ✅ v1.6.0 · v1.7.0 |
| 🎀 | **2A** Coiffures & chapeaux · **2B** Chaussures & bottes | ✅ v1.8.0 (**Jalon 1**) · v1.9.0 |
| ⚡ | **Outil de recherche d'images** (planches-contacts, cache, enregistrement vérifié) | ✅ v1.10.0 |
| 🩱 | **3A** Sous-vêtements & lingerie · **3B** Populaire, travail & sport | ✅ v1.10.0 · v1.11.0 |
| 👑 | **6A** Grands couturiers absents · **6B** Métiers d'art & contemporains | ✅ v1.12.0 · v1.13.0 (**Jalon 2**) |
| 🧢 | **5A** XXIe siècle (+ filtre `21e`) · **6C** Créateurs de la 2e vague | ✅ v1.14.0 · v1.15.0 |
| 👗 | **1C** Robes historiques complémentaires · **2C** Accessoires | ✅ v1.16.0 · v1.17.0 |
| 🧥 | **4A** XXe siècle, 1re moitié · **4B** XXe siècle, 2de moitié | ✅ v1.18.0 · v1.19.0 |
| 🧑‍🍳 | **3C** Costumes régionaux & professionnels | ✅ v1.20.0 (**Jalon 3**) |
| ✍️ | Accroche élargie : « Histoire de la mode en France » | ✅ Fait |
| 🧪 | Test manuel complet par l'auteur | ⏭️ Prochaine session |
| 🔧 | Contrôle visuel, 8 captures refaites, reconstruction des images (`rebuild`), 24 images en 1600 px, premières vérifications historiques | ✅ 2 janvier 2027 |
| 🏷️ | **Publication de la v1.21.0** | ✅ 2 janvier 2027 |
| 👥 | **Filtre Femme / Homme / Enfant** (direction C des chantiers gelés) | ✅ v1.22.0 |
| 🎩 | **7A** Homme XVIe–XVIIIe · **7B** Homme XIXe · **7C** Homme et mixte XXe–XXIe | ✅ v1.23.0 · v1.24.0 · v1.25.0 |
| 🧒 | **8A** Vestiaire des enfants · **8B** Costumes régionaux (**Jalon 4**) | ✅ v1.26.0 · v1.27.0 |
| 🔎 | Suite de la relecture historique et des images faibles (facultatif) | ⏳ |

### 🎯 Jalons éditoriaux

| Jalon | 👗 Vêtements | 👑 Créateurs | 🖼️ Images | Ouverture principale |
| --- | ---: | ---: | ---: | --- |
| Départ (v1.5.1) | 34 | 35 | 89 | Base encyclopédique féminine XVIe–XXe |
| Jalon 1 ✅ (v1.8.0) | 58 | 35 | — | Vestiaire masculin XVIe–XIXe, onglet `coiffures` |
| Jalon 2 ✅ (v1.13.0) | 82 | 50 | — | `chaussures`, `sous-vetements`, populaire/sport, métiers d'art |
| Jalon 3 ✅ (v1.20.0) | 133 | 58 | 200 | XXIe siècle (`21e`), accessoires, régional, enfantin, professionnel |
| **Jalon 4 ✅ (v1.27.0)** | **175** | **58** | **243** | Rééquilibrage : 75 pièces d'homme, 14 d'enfant, 8 costumes régionaux |

---

## 📸 Aperçu Général de l'Interface

<p align="center">
  <img src="./docs/screenshots/01_chronologie_frise.png" alt="Modor — Frise Chronologique Interactive et Barre de Navigation Rapide" width="100%" />
</p>
<p align="center"><em>Vue principale de l'application : Frise chronologique interactive (1500–2026), cartes richement documentées avec iconographie patrimoniale du domaine public et barre de navigation rapide permanente (QuickNavBar).</em></p>

---

## 🖼️ Galerie des Écrans Réels de l'Application

Les captures d'écran ci-dessous sont issues directement de l'application en cours d'exécution. Elles documentent l'état réel et actuel des 8 modules majeurs pour la documentation technique, le guide utilisateur et la préparation de la future page de destination (*landing page*).

| Module | Capture d'écran réelle | Description & Fonctionnalités clés |
| :--- | :--- | :--- |
| **1. Frise Chronologique** | [![Frise Chronologique](./docs/screenshots/01_chronologie_frise.jpg)](./docs/screenshots/01_chronologie_frise.png) | • 22 périodes historiques de 1500 à 2026<br />• Filtre par siècle (XVIe au XXIe siècle)<br />• Barre d'accès rapide sticky (QuickNavBar)<br />• Raccourcis clavier `Alt+1` à `Alt+8` |
| **2. Comparateur de Silhouettes** | [![Comparateur Morphologique](./docs/screenshots/02_silhouettes_comparateur.jpg)](./docs/screenshots/02_silhouettes_comparateur.png) | • Mannequin vectoriel à échelle constante (8,5 têtes)<br />• Mode Duo et mode Galerie comparative<br />• Calques de sous-structures (vertugadin, panier, crinoline)<br />• Tableau morphologique différentiel automatisé |
| **3. Anatomie du Costume** | [![Anatomie du Costume](./docs/screenshots/03_anatomie_costume.jpg)](./docs/screenshots/03_anatomie_costume.png) | • Dissection interactive strate par strate<br />• Hotspots tactiles sur le corps féminin<br />• Analyse de la mécanique des dessous<br />• Fiches techniques : coupe, matières et fonction |
| **4. Catalogue du Vestiaire (175 pièces)** | [![Catalogue du Vestiaire](./docs/screenshots/04_catalogue_vestiaire.jpg)](./docs/screenshots/04_catalogue_vestiaire.png) | • 175 pièces historiques de référence, du XVIe au XXIe siècle, vestiaires féminin, masculin et enfantin<br />• 13 catégories dont *Coiffures*, *Chaussures*, *Sous-vêtements* et *Accessoires*, filtre par siècle jusqu'au `21e`<br />• Clichés muséaux haute définition, schémas pédagogiques originaux et modales de détails |
| **5. Panthéon des Créateurs (58 fiches)** | [![Panthéon des Créateurs](./docs/screenshots/05_pantheon_createurs.jpg)](./docs/screenshots/05_pantheon_createurs.png) | • 58 créateurs et modistes de Rose Bertin à Marine Serre<br />• Filtres par nationalité (*France, Espagne, Italie, Japon, Tunisie, Belgique, etc.*)<br />• Citations historiques authentifiées<br />• Innovations stylistiques majeures |
| **6. Grand Quiz de la Mode** | [![Grand Quiz Historique](./docs/screenshots/06_grand_quiz.jpg)](./docs/screenshots/06_grand_quiz.png) | • 18 questions d'érudition par niveau et par siècle<br />• Validation immédiate avec justification historique<br />• Encadré didactique *« Le saviez-vous ? »*<br />• Score mémorisé localement |
| **7. Menu Hamburger & Système PWA** | [![Menu Hamburger](./docs/screenshots/07_menu_navigation.jpg)](./docs/screenshots/07_menu_navigation.png) | • Menu latéral catégorisé en 6 univers<br />• Bouton d'installation PWA en 1 clic<br />• Mises à jour automatiques en arrière-plan<br />• Paramètres système et purge sécurisée des caches |
| **8. Accueil & Mentions Légales** | [![Onboarding Mentions Légales](./docs/screenshots/08_onboarding_mentions.jpg)](./docs/screenshots/08_onboarding_mentions.png) | • Parcours d'accueil didactique en 3 étapes<br />• **Clause exonératoire de responsabilité explicite**<br />• Engagement de stricte confidentialité (zéro pistage)<br />• Infobulles d'aide contextuelle pour novices |

---

## 🗺️ Nouveautés du Jalon 4 (v1.23.0 → v1.27.0, 2 janvier 2027)

Cinq lots pour que le vestiaire ne soit plus presque seulement féminin. Le but est la **représentativité**, pas l'exhaustivité : les régions sont prises par **provinces et « pays » historiques**, car le costume traditionnel ne suit pas les départements.

| Lot | Version | Contenu |
| :---: | :---: | --- |
| 🎩 **7A** | v1.23.0 | Homme XVIe–XVIIIe : cape courte Renaissance, rhingrave, rabat, bottes à entonnoir, chapeau de feutre à plumes, cravate Steinkerque, robe de chambre, chemise à jabot |
| 🎩 **7B** | v1.24.0 | Homme XIXe : bicorne, habit de cour brodé, redingote romantique, pantalon à sous-pieds, lavallière, macfarlane, chapeau claque, canne |
| 🧥 **7C** | v1.25.0 | Homme et mixte XXe–XXIe : blazer, duffle-coat, perfecto, tee-shirt, veste à col Mao, béret basque, espadrilles, mocassins, nœud papillon |
| 🧒 **8A** | v1.26.0 | Enfants : robe des petits garçons (le « culottage »), bourrelet et lisières, maillot, robe de baptême, communion, culotte courte, barboteuse, uniforme scout, robe à smocks |
| 🗺️ **8B** | v1.27.0 | Régions : gardian de Camargue, chupenn et bragou braz bretons, berger landais sur échasses, bonnet cauchois, chapeau bressan, sabots, frontière de Tarentaise |

- 📈 **175 pièces** (+42) et **243 images** (+42) : 38 images libres nouvelles (Louvre, Met, Rijksmuseum, BnF, Musée de l'Armée, Mucem, Musée départemental breton…) et 4 nouveaux schémas pédagogiques (tee-shirt, col Mao, culotte courte, bonnet cauchois).
- 👥 Public : **122** pièces portées par des femmes, **75** par des hommes, **14** par des enfants.
- 🔎 66 synonymes de recherche de plus (« rhingrave », « banyan », « gibus », « perfecto », « culottage », « tchanques »…).

## 👥 Nouveautés de la v1.22.0 (2 janvier 2027)

- 👥 **Filtre par public dans le vestiaire** : **Tous / Femme / Homme / Enfant**, avec le nombre de pièces. Il se combine avec le siècle, la catégorie et la recherche.
  - Chaque pièce porte désormais un champ `audience` : 109 pièces portées par des femmes, 45 par des hommes (dont 23 mixtes), 4 par des enfants.
  - Le public s'affiche aussi dans la fiche détaillée.

## 🏷️ Nouveautés de la v1.21.0 (2 janvier 2027)

- ✍️ **Accroche élargie** : « Histoire de la mode en France » remplace « mode féminine » (application, landing, PWA, SEO).
- 🖥️ **Affichage corrigé** :
  - l'introduction du catalogue cite les vêtements féminins, masculins et enfantins ;
  - les dates longues des cartes ne chevauchent plus la catégorie ;
  - les schémas ne sont plus recadrés ;
  - l'onglet des accessoires s'appelle « Accessoires, Sacs & Gants ».
- 🖼️ **Images** :
  - 24 photographies passent de 1200 à 1600 px ;
  - l'éventail reçoit une deuxième image, une feuille aux assignats (vers 1795), ce qui porte le total à **243 images** ;
  - la commande `modor_images.py rebuild` reconstruit toutes les images à partir du manifeste.
- 🔎 **Vérifications historiques** : robe d'avocat (arrêté de 1802, décret de 1810), zazous, polo Lacoste.
- 📸 **Captures d'écran** : les 8 sont régénérées.

## 🌟 Nouveautés de la feuille de route (v1.10.0 → v1.20.0)

- ⚡ **Outil de recherche d'images** `scripts/images/modor_images.py`. Il cherche sur Wikimedia Commons, en texte libre ou dans une catégorie (`Category:…`).
  - **Tri rapide** : planches-contacts numérotées, cache par lot et normalisation des licences.
  - **Enregistrement vérifié** : refus des doublons SHA-256 et vignettes de taille standard (pour éviter les refus 429).
  - **Schémas originaux** : `scripts/editorial/make_schema.py` dessine les pièces sans image libre.
- 🩱 **3A Sous-vêtements** (v1.10.0) : pantalette, chemise de jour, cache-corset, soutien-gorge, gaine, guêpière, bas Nylon, collant ; nouvel onglet `sous-vetements`.
- 🧰 **3B Populaire, travail & sport** (v1.11.0) : carmagnole, blouse ouvrière, bleu de travail, casquette, marinière, costume de bain, tenue de tennis, polo Lacoste.
- 👑 **6A et 6B Créateurs** (v1.12.0, v1.13.0) :
  - Doucet, Callot Sœurs, Redfern, Fortuny, Lelong, Rochas, Ricci, Piguet, Fath ;
  - Reboux, Vivier, Louboutin, Lesage, Gruau, Slimane.
- 🧢 **5A XXIe siècle** (v1.14.0) : jean baggy, cargo, jean taille basse, costume slim, streetwear de luxe, Chiquito, pièce upcyclée, costume non genré ; filtre `21e`.
- 🪡 **6C Créateurs de la 2e vague** (v1.15.0) : Molyneux, Heim, Griffe, Dessès, Laroche, Ungaro, Ghesquière, Phoebe Philo.
- 👗 **1C Robes** (v1.16.0) : robe à la polonaise, lévite, robe de bal romantique, chemise Garibaldi, robe de visite, robe de promenade, chemisier Gibson, robe Delphos.
- 👜 **2C Accessoires** (v1.17.0) : éventail, châle cachemire, réticule, ombrelle, carré de soie, sac 2.55, sac Kelly, gants glacés.
- 🧥 **4A et 4B XXe siècle** (v1.18.0, v1.19.0) :
  - 1re moitié : jupe entravée, trench, robe en jersey, petite robe noire, robe de style, pyjama de plage, blouson d'aviateur, costume zazou, bikini ;
  - 2de moitié : tailleur Chanel, robe-sac, jupe crayon, jean, caban, robe Rabanne, saharienne, robe bohème, robe bandage, veste déconstruite.
- 🧑‍🍳 **3C Régional & métiers** (v1.20.0) : coiffe bigoudène, Arlésienne, coiffe alsacienne, veste de cuisinier, blouse blanche, robe d'avocat, costume marin, tablier d'écolier.

## 👞 Nouveautés de la v1.9.0

- 👞 **Sous-lot 2B — Chaussures & bottes** : 8 fiches dans le nouvel onglet **« Chaussures & Bottes »** :
  - *Souliers à talons rouges* (France, 1690–1700), *Bottines* (Galliera, vers 1869), *Richelieu et derby*, *Escarpin à talon aiguille*, *Ballerine* (de l'époque romantique à Repetto), *Bottes go-go* (Courrèges, 1965), *Baskets* et *Bottines Tabi* (Margiela).
  - 🖼️ 8 images libres vérifiées (The Met, Palais Galliera, Museum Rotterdam, Victoria and Albert Museum, Flickr/Commons) ; auteurs crédités pour les licences CC BY et CC BY-SA.
  - 🔎 12 nouveaux synonymes (*talon rouge*, *oxford*, *blücher*, *stiletto*, *talon aiguille*, *Repetto*, *Courrèges*, *sneakers*, *Margiela*…).

## 🎀 Nouveautés de la v1.8.0 — Jalon 1 atteint

- 🎀 **Sous-lot 2A — Coiffures & chapeaux** : 8 fiches dans le nouvel onglet **« Coiffures & Chapeaux »** du catalogue :
  - *Perruque in-folio* (Louis XIV par Rigaud), *Coiffure à la Fontange*, *Tricorne*, *Chapeau haut-de-forme*, *Capote romantique*, *Chapeau melon* (Besson Frères, Galliera), *Chapeau géant Belle Époque* (Marcelle Demay, Galliera) et *Chapeau cloche* (Paul Poiret).
  - 🖼️ 8 images libres vérifiées (Louvre, Rijksmuseum, The Met, Palais Galliera).
  - 🔎 12 nouveaux synonymes (*tuyau de poêle*, *gibus*, *bowler*, *derby*, *capeline*, *modiste*…).

## 🎩 Nouveautés de la v1.7.0

- 🎩 **Sous-lot 1B — Masculin XIXe & grandes robes féminines** — 8 nouvelles fiches illustrées :
  - Côté masculin : *Frac*, *Costume trois-pièces* (complet-veston), *Jaquette* et *Smoking masculin* (strictement distinct du Smoking féminin d'YSL).
  - Côté féminin : *Robe mantoue*, *Grand habit de cour*, *Robe de bal à crinoline* (Émile Pingat) et *Robe princesse*.
  - 🖼️ 8 images libres vérifiées (The Met, Rijksmuseum, château de Versailles, Victoria and Albert Museum, Hallwylska museet).
  - ✍️ Fiches *Corset* (corset tissé Werly 1839, corset cuirasse, corset droit devant) et *Jupon* (étoffe de crin à l'origine du mot « crinoline », jupon populaire) enrichies.
  - 🔎 12 nouveaux synonymes (*habit noir*, *complet*, *morning coat*, *tuxedo*, *mantua*, *ligne princesse*…).

## 🗃️ Nouveautés de la v1.6.0

- 👔 **Ouverture du vestiaire masculin XVIe–XVIIIe (sous-lot 1A)** — 8 nouvelles fiches illustrées :
  - *Pourpoint*, *Haut-de-chausses* (trousses, grègues, rhingrave), *Justaucorps*, *Culotte à la française*, *Habit à la française*, *Gilet brodé* (veste puis gilet), *Redingote masculine* et *Pantalon de sans-culotte*.
  - 🖼️ 8 images libres vérifiées notice par notice (The Met, Rijksmuseum, Kunsthistorisches Museum, Livrustkammaren, Musée Carnavalet, château de Versailles, Victoria and Albert Museum, Hallwylska museet), compressées pour le cache hors-ligne.
  - ✍️ Fiches *Vertugadin*, *Corps à baleines* et *Fraise* enrichies (satires de 1563, distinction corps / corset, port masculin de la fraise, golilla espagnole).
  - 🔎 12 nouveaux synonymes de recherche (*trousses*, *grègues*, *rhingrave*, *doublet*, *riding coat*, *carmagnole*…).
  - 🏷️ Filtres renommés : *Vestes, Habits & Tailleurs* et *Culottes, Pantalons & Jupe-culottes*.

## 🗃️ Nouveautés de la v1.5.1

- ✂️ **Catalogue Raisonné Étendu à 34 Pièces Historiques** :
  - Conservation rigoureuse et inchangée des 22 pièces patrimoniales d'origine.
  - Ajout de 12 nouvelles notices historiques complètes : *Robe volante*, *Casaquin*, *Robe-chemise (Chemise à la reine)*, *Redingote féminine*, *Spencer féminin*, *Tea-gown*, *Pelisse féminine*, *Costume de cycliste féminin (1895)*, *Jupe-culotte (scandale d'Auteuil 1911)*, *Robe fourreau (1950)*, *Robe trapèze (1958)* et *Robe portefeuille (1974)*.
  - Nouveaux filtres de catégorie intégrés : *Corsages & Casaquins*, *Manteaux & Redingotes*, *Pantalons & Jupe-culottes*.
- 👑 **Panthéon Porté à 35 Grands Créateurs et Modistes** :
  - Ajout de 12 fiches biographiques illustrées : *Jeanne Lanvin*, *Madame Grès*, *Cristóbal Balenciaga*, *Gaby Aghion (Chloé)*, *Pierre Cardin*, *Paco Rabanne*, *Azzedine Alaïa*, *Christian Lacroix*, *Chantal Thomass*, *Adeline André*, *Issey Miyake* et *Jean-Charles de Castelbajac*.
  - Filtre dynamique par nationalité (France, Espagne, Italie, Japon, Tunisie, etc.).
- 🧭 **Barre de Menu Rapide Inter-Pages (QuickNavBar)** :
  - Barre de navigation sticky permanente sous l'en-tête permettant de basculer instantanément en un clic entre toutes les sections :
    - *Chronologie* (22 époques de 1500 à 2026)
    - *Silhouettes* (Comparateur vectoriel morphologique)
    - *Anatomie* (Dissection par strates et points tactiles)
    - *Vestiaire* (Catalogue des 175 pièces et structures)
    - *Créateurs* (Panthéon des 58 maisons et modistes)
    - *Galerie* (243 œuvres et photographies d'archives)
    - *Quiz* (Grand test d'érudition de 18 questions)
    - *Favoris & Notes* (Espace privé sauvegardé localement)
  - Défilement tactile fluide sur mobile, chevrons d'assistance, fil d'Ariane contextuel, menu déroulant « Saut rapide » et raccourcis clavier `Alt+1` à `Alt+8`.
- 🎨 **Visuels Historiques Authentiques du Domaine Public** :
  - 121 photographies d'archives et chefs-d'œuvre patrimoniaux issus des collections ouvertes (The Met, BnF Gallica, Palais Galliera, Muséum de Toulouse, LACMA, RISD Museum, MAD Paris, Rijksmuseum, Kunsthistorisches Museum, Livrustkammaren, Musée Carnavalet).
  - Optimisation haute définition et mise en cache PWA hors-ligne.
- 🍔 **Menu Hamburger Catégorisé** :
  - Regroupement méthodique en 6 univers : *Histoire & Époques*, *Morphologie & Silhouettes*, *Vestiaire & Haute Couture*, *Pédagogie & Recherche*, *Espace Personnel*, et *Système & Application*.
- ⚙️ **Paramètres Système & Mises à Jour Automatiques en Arrière-Plan** :
  - Affichage de la version, date de sortie et horodatage de la dernière vérification.
  - Boutons « Vérifier les mises à jour » et « Forcer la mise à jour » avec purge sécurisée préservant les données privées.
  - Détection périodique automatique en arrière-plan sans interruption de l'utilisateur.
- 🛡️ **Onboarding & Mentions Légales Déclaratives** :
  - Parcours d'accueil guidé en 3 étapes.
  - **Clause exonératoire de responsabilité explicite** stipulant que l'auteur et éditeur décline formellement toute responsabilité quant aux données fournies.
- 💡 **Infobulles et Aide Contextuelle pour Utilisateurs Novices** :
  - Composant accessible `HelpTooltip` sur l'ensemble des écrans pour expliquer simplement la terminologie historique.
- 📲 **Bouton d'Installation PWA Intégré** :
  - Installation en 1 clic sur desktop (Chrome, Edge) et mobile (Android, iOS avec guide Safari personnalisé).

---

## 🏛️ Les Modules de l'Application en Détail

### 1. 📜 Chronologie Interactive (1500–2026)

<p align="center">
  <img src="./docs/screenshots/01_chronologie_frise.png" alt="Frise Chronologique Modor" width="90%" />
</p>

- **22 périodes historiques** de la Renaissance au XXIe siècle, structurées selon une grille uniforme de 19 rubriques patrimoniales.
- Filtrage direct par siècle (du XVIe au XXIe siècle).
- Fiches détaillées avec contexte géopolitique, évolution de la condition féminine, pièces d'apparat, coiffures, cosmétiques et souliers.

### 2. 📐 Comparateur de Silhouettes Normalisé

<p align="center">
  <img src="./docs/screenshots/02_silhouettes_comparateur.png" alt="Comparateur de Silhouettes Modor" width="90%" />
</p>

- Mannequin vectoriel unique respectant scrupuleusement la même échelle (canon anatomique de 8,5 têtes, vue de face, posture uniforme).
- Mode **Duo** (comparaison directe de 2 périodes) et **Galerie** (4 périodes simultanées).
- Calques d'armatures internes activables : vertugadin, paniers à coudes, crinoline cage, tournure, corolle New Look.
- Tableau morphologique différentiel calculant automatiquement les ratios de taille, d'épaules et d'envergure.

### 3. 🔬 Module « Anatomie d'une Silhouette »

<p align="center">
  <img src="./docs/screenshots/03_anatomie_costume.png" alt="Anatomie du Costume Modor" width="90%" />
</p>

- Dissection visuelle par points d'intérêt interactifs (*hotspots*) répartis sur le corps.
- Analyse couche par couche de quatre repères historiques majeurs (Valois XVIe s., Cour de Louis XV 1765, Crinoline 1860, New Look 1947).
- Fiches techniques pour chaque zone : rôle anatomique, architecture de coupe, matières textiles et évolutions d'usage.

### 4. ✂️ Catalogue Raisonné des Vêtements & Structures

<p align="center">
  <img src="./docs/screenshots/04_catalogue_vestiaire.png" alt="Catalogue du Vestiaire Modor" width="90%" />
</p>

- **175 pièces emblématiques répertoriées** (extrait) :
  - *Robes* : Robe volante, Robe à la française, Robe à l'anglaise, Robe-chemise, Robe Empire, Robe Belle Époque, Robe garçonne, Robe charleston, Robe en biais, Robe fourreau, Robe trapèze, Robe portefeuille, Tea-gown.
  - *Corsages & Vestes* : Casaquin, Spencer, Tailleur féminin, Smoking féminin, Tailleur Power Dressing (années 1980).
  - *Manteaux* : Redingote féminine, Pelisse d'hiver.
  - *Structures & Dessous* : Vertugadin, Fraise, Corps à baleines, Paniers, Crinoline cage, Tournure, Corset sablier, Jupon d'apparat.
  - *Bifurcations & Émancipation* : Costume de cycliste (1895), Jupe-culotte (1911), Mini-jupe (1965), Pantalon flare (1970).
  - 👔 *Vestiaire masculin XVIe–XVIIIe (sous-lot 1A)* : Pourpoint, Haut-de-chausses, Justaucorps, Culotte à la française, Habit à la française, Gilet brodé, Redingote masculine, Pantalon de sans-culotte.
  - 🎩 *Masculin XIXe & grandes robes (sous-lot 1B)* : Frac, Costume trois-pièces, Jaquette, Smoking masculin, Robe mantoue, Grand habit de cour, Robe de bal à crinoline, Robe princesse.
  - 🎀 *Coiffures & chapeaux (sous-lot 2A)* : Perruque in-folio, Coiffure à la Fontange, Tricorne, Chapeau haut-de-forme, Capote romantique, Chapeau melon, Chapeau géant Belle Époque, Chapeau cloche.
  - 👞 *Chaussures & bottes (sous-lot 2B)* : Souliers à talons rouges, Bottines, Richelieu et derby, Escarpin à talon aiguille, Ballerine, Bottes go-go, Baskets, Bottines Tabi.
  - 🩱 *Sous-vêtements (3A)* et 🧰 *populaire, travail & sport (3B)* : de la pantalette au collant, de la carmagnole au polo Lacoste.
  - 👗 *Robes complémentaires (1C)*, 👜 *accessoires (2C)*, 🧥 *XXe siècle (4A, 4B)*, 🧢 *XXIe siècle (5A)*, 🧑‍🍳 *régional & métiers (3C)*.
- Photographies muséales haute résolution issues des collections ouvertes (The Met, BnF Gallica, Palais Galliera, MAD Paris, LACMA, Rijksmuseum, RISD Museum), complétées de 21 schémas pédagogiques originaux.

### 5. 👑 Panthéon des Grands Créateurs

<p align="center">
  <img src="./docs/screenshots/05_pantheon_createurs.png" alt="Panthéon des Créateurs Modor" width="90%" />
</p>

- **44 fiches biographiques complètes** de Rose Bertin (1747–1813) à Marine Serre et Simon Porte Jacquemus (2026).
- Présence des maîtres internationaux ayant façonné Paris : Cristóbal Balenciaga, Paco Rabanne, Azzedine Alaïa, Issey Miyake.
- Clichés photographiques et portraits patrimoniaux d'époque.
- Citations historiques vérifiées, innovations de coupe et créations emblématiques.

### 6. 🏆 Grand Quiz de la Mode Française

<p align="center">
  <img src="./docs/screenshots/06_grand_quiz.png" alt="Grand Quiz Historique Modor" width="90%" />
</p>

- 18 questions d'érudition réparties par siècle et niveau de difficulté (*Facile*, *Intermédiaire*, *Érudit*).
- Validation instantanée avec justification documentaire et encadré historique « Le saviez-vous ? ».
- Progression et meilleurs scores enregistrés localement.

### 7. 🍔 Navigation Catégorisée, PWA & Paramètres Système

<p align="center">
  <img src="./docs/screenshots/07_menu_navigation.png" alt="Menu Hamburger et Paramètres Système Modor" width="90%" />
</p>

- Tiroir de navigation structuré en 6 rubriques thématiques.
- Bouton d'installation de la Progressive Web App sur l'écran d'accueil ou le bureau.
- Gestionnaire de mise à jour en arrière-plan avec purge sélective des caches et conservation des données utilisateur.

### 8. 🛡️ Parcours d'Onboarding & Mentions Légales

<p align="center">
  <img src="./docs/screenshots/08_onboarding_mentions.png" alt="Onboarding et Mentions Légales Modor" width="90%" />
</p>

- Dialogue d'accueil en 3 étapes avec clause de non-responsabilité juridique explicite.
- Précision des engagements de confidentialité : données strictement confinées à l'appareil de l'utilisateur, zéro collecte externe.

---

## 🛠️ Stack Technique & Performance

| Domaine | Technologies |
| :--- | :--- |
| **Langage & Framework** | TypeScript (mode strict), React 19, Vite 8 |
| **Design & Stylisme** | Tailwind CSS v4, Cormorant Garamond (titres), Plus Jakarta Sans (corps de texte) |
| **Composants & Icônes** | Lucide React |
| **Architecture PWA** | Web App Manifest, Service Worker avec stratégies de mise en cache intelligentes (CacheFirst + StaleWhileRevalidate) |
| **Qualité & Tests** | Vitest (83 tests automatisés : validation bidirectionnelle de schéma, intégrité et déduplication SHA-256 des 243 images, parité landing page, interactions UI, navigation rapide), ESLint |
| **Déploiement** | 100% statique (Cloudflare Pages, Vercel, Netlify, Nginx) |

---

## 🚀 Installation & Commandes Développeur

```bash
# 1. Cloner le dépôt GitHub
git clone https://github.com/pnoualhier/Modor.git
cd Modor

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement local (port 3000)
npm run dev

# 4. Exécuter l'ensemble des 83 tests automatisés
npm test -- --run

# 5. Valider la qualité du code (linter ESLint)
npm run lint

# 6. Compiler l'application et la landing page pour la production
npm run build
npm run build:landing
```

---

## ⚖️ Mentions Légales & Avertissement

> **Clause de non-responsabilité :** L'auteur et éditeur de l'application Modor décline formellement toute responsabilité quant aux informations historiques, dates, attributions, descriptions techniques, reconstitutions et illustrations fournies. Ces contenus sont mis à disposition à titre purement culturel et informatif.
> 
> Code source sous licence MIT ([`LICENSE`](./LICENSE)). Toutes les illustrations et photographies d'archives proviennent du domaine public ou de licences libres vérifiées (Wikimedia Commons, BnF Gallica, Palais Galliera, The Metropolitan Museum of Art, MAD Paris, LACMA, RISD Museum). Aucune donnée personnelle n'est transmise ni collectée : vos favoris et vos notes demeurent exclusivement stockés sur votre terminal local.

---

## 📄 Dossiers Documentaires & Méthodologie

Retrouvez les dossiers méthodologiques détaillés dans le répertoire [`docs/`](./docs) :
- [`docs/screenshots/`](./docs/screenshots/) : Répertoire des 8 captures d'écran réelles en haute définition (formats PNG 2160x1350 et JPG optimisé).
- [`docs/AUDIT_INITIAL.md`](./docs/AUDIT_INITIAL.md) : Audit technique, sécuritaire et accessibilité initial.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) : Architecture modulaire, flux de données et stratégie offline.
- [`docs/SOURCES_ET_LICENCES.md`](./docs/SOURCES_ET_LICENCES.md) : Inventaire patrimonial des fonds et licences.
- [`docs/ACCESSIBILITE.md`](./docs/ACCESSIBILITE.md) : Conformité WCAG 2.2 AA.
- [`docs/TESTS.md`](./docs/TESTS.md) : Matrice de couverture des tests Vitest.
- 📘 [`docs/GUIDE_EDITORIAL.md`](./docs/GUIDE_EDITORIAL.md) : Règles de rédaction des fiches.
- 🗂️ [`docs/EDITORIAL_CATALOGUE_EXPANSION_PLAN.md`](./docs/EDITORIAL_CATALOGUE_EXPANSION_PLAN.md) : Audit exhaustif, inventaire des 429 candidats, priorités P1–P4, standard éditorial (Partie L) et protocole iconographique (Partie M).
- 🗺️ [`docs/EDITORIAL_CATALOGUE_ROADMAP.md`](./docs/EDITORIAL_CATALOGUE_ROADMAP.md) : Feuille de route opérationnelle des 15 sous-lots, protocole d'exécution et critères d'acceptation.
- 🧠 [`CONTEXT.md`](./CONTEXT.md) : Contexte du projet, journal d'avancement et point de reprise détaillé.
- 📝 [`CHANGELOG.md`](./CHANGELOG.md) : Journal des modifications.
