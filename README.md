<p align="center">
  <img src="./logo-modor.svg" alt="Modor Logo" width="340" />
</p>

<p align="center">
  <strong>Encyclopédie interactive &amp; muséale de l'histoire de la mode féminine en France (XVIe – XXIe siècle)</strong><br />
  <em>Silhouettes vectorielles normalisées • Armatures et sous-structures mécaniques • Panthéon de la Haute Couture • PWA 100% Hors-Ligne</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.9.0-9A3412?style=flat-square" alt="Version 1.9.0" />
  <img src="https://img.shields.io/badge/PWA-100%25%20Hors--Ligne-242321?style=flat-square" alt="PWA Hors-Ligne" />
  <img src="https://img.shields.io/badge/Tests-82%20passed-10B981?style=flat-square" alt="Tests Vitest" />
  <img src="https://img.shields.io/badge/Vestiaire-66%20pièces-9A3412?style=flat-square" alt="66 Vêtements" />
  <img src="https://img.shields.io/badge/Créateurs-58%20fiches-242321?style=flat-square" alt="58 Créateurs" />
  <img src="https://img.shields.io/badge/Confidentialité-Zéro%20Tracking-242321?style=flat-square" alt="Confidentialité" />
  <img src="https://img.shields.io/badge/Licence-MIT%20%2F%20Open%20Access-77736D?style=flat-square" alt="Licence MIT & Open Access" />
  <img src="https://img.shields.io/badge/Roadmap-Lot%202B%20livré%20·%20prochain%203A-B45309?style=flat-square" alt="Roadmap : lot 2B livré, prochain 3A" />
</p>

---

## 🚧 État d'avancement (31 décembre 2026)

> [!NOTE]
> Le **Jalon 1** est atteint (v1.8.0) et le **sous-lot 2B** (chaussures & bottes, nouvel onglet `chaussures`) est livré en **v1.9.0**. Le catalogue compte **66 vêtements**, 58 créateurs et **121 images**. Prochaine étape : **sous-lot 3A** (sous-vêtements & lingerie).
> ⏸️ **Pause du 31 décembre 2026** : quatre sous-lots livrés dans la journée (1A, 1B, 2A, 2B ; v1.6.0 → v1.9.0, de 34 à 66 vêtements). À la reprise, priorité à un **outil pour accélérer la recherche d'images libres**, puis au sous-lot 3A.
> Le point de reprise détaillé, étape par étape, est consigné dans [`CONTEXT.md`](./CONTEXT.md#7--journal-davancement--point-de-reprise).

| | Étape | Statut |
| :---: | --- | :---: |
| 🔍 | Audit exhaustif du catalogue (Phase 1/2 — 429 candidats inventoriés) | ✅ Terminé |
| 🧭 | Stratégie d'enrichissement & priorités P1–P4 (Phase 2/2) | ✅ Terminé |
| 🗺️ | Feuille de route en 15 sous-lots ([`docs/EDITORIAL_CATALOGUE_ROADMAP.md`](./docs/EDITORIAL_CATALOGUE_ROADMAP.md)) | ✅ Terminé |
| 👔 | **Sous-lot 1A** — Masculin XVIe–XVIIIe (8 fiches + 3 enrichissements) | ✅ Livré (v1.6.0) |
| 🎩 | **Sous-lot 1B** — Masculin XIXe & grandes robes féminines (8 fiches + 2 enrichissements) | ✅ Livré (v1.7.0) |
| 🎀 | **Sous-lot 2A** — Coiffures & chapeaux (+ onglet `coiffures`) | ✅ Livré (v1.8.0) — **Jalon 1 atteint** |
| 👞 | **Sous-lot 2B** — Chaussures & bottes (+ onglet `chaussures`) | ✅ Livré (v1.9.0) |
| ⚡ | **Outil de recherche d'images** — réduire le temps passé à trouver et vérifier les images libres | ⏭️ À la reprise |
| 🩱 | **Sous-lot 3A** — Sous-vêtements & lingerie (+ onglet `sous-vetements`) | ⏭️ Prochain |
| 🗂️ | Sous-lots 3B → 6C (Jalons 2 et 3) | ⏳ À faire |

### 🎯 Jalons éditoriaux

| Jalon | 👗 Vêtements | 👑 Créateurs | Ouverture principale |
| --- | ---: | ---: | --- |
| Départ (v1.5.1) | 34 | 35 | Base encyclopédique féminine XVIe–XXe |
| Après 1A (v1.6.0) | 42 | 35 | Ouverture du vestiaire masculin XVIe–XVIIIe |
| Après 1B (v1.7.0) | 50 | 35 | Masculin XIXe, robes de cour et du Second Empire |
| Jalon 1 ✅ (v1.8.0, après 2A) | 58 | 35 | Vestiaire masculin XVIe–XIXe, onglet `coiffures` |
| **Actuel (v1.9.0, après 2B)** | **66** | 35 | Onglet `chaussures` |
| **Jalon 2** (cible principale) | 70 | 50 | `chaussures`, `sous-vetements`, populaire/sport, métiers d'art |
| **Jalon 3** (longue traîne) | 133 | 58 | XXIe siècle (`21e`), régional, enfantin, professionnel |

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
| **4. Catalogue du Vestiaire (66 pièces)** | [![Catalogue du Vestiaire](./docs/screenshots/04_catalogue_vestiaire.jpg)](./docs/screenshots/04_catalogue_vestiaire.png) | • 66 pièces historiques de référence, dont 12 pièces masculines XVIe–XIXe, 8 coiffures et 8 chaussures<br />• Filtres : *Robes*, *Corsages & Casaquins*, *Manteaux & Redingotes*, *Structures*, *Vestes, Habits & Tailleurs*, *Culottes, Pantalons & Jupe-culottes*<br />• Clichés muséaux haute définition et modales de détails |
| **5. Panthéon des Créateurs (58 fiches)** | [![Panthéon des Créateurs](./docs/screenshots/05_pantheon_createurs.jpg)](./docs/screenshots/05_pantheon_createurs.png) | • 58 créateurs et modistes de Rose Bertin à Marine Serre<br />• Filtres par nationalité (*France, Espagne, Italie, Japon, Tunisie, Belgique, etc.*)<br />• Citations historiques authentifiées<br />• Innovations stylistiques majeures |
| **6. Grand Quiz de la Mode** | [![Grand Quiz Historique](./docs/screenshots/06_grand_quiz.jpg)](./docs/screenshots/06_grand_quiz.png) | • 18 questions d'érudition par niveau et par siècle<br />• Validation immédiate avec justification historique<br />• Encadré didactique *« Le saviez-vous ? »*<br />• Score mémorisé localement |
| **7. Menu Hamburger & Système PWA** | [![Menu Hamburger](./docs/screenshots/07_menu_navigation.jpg)](./docs/screenshots/07_menu_navigation.png) | • Menu latéral catégorisé en 6 univers<br />• Bouton d'installation PWA en 1 clic<br />• Mises à jour automatiques en arrière-plan<br />• Paramètres système et purge sécurisée des caches |
| **8. Accueil & Mentions Légales** | [![Onboarding Mentions Légales](./docs/screenshots/08_onboarding_mentions.jpg)](./docs/screenshots/08_onboarding_mentions.png) | • Parcours d'accueil didactique en 3 étapes<br />• **Clause exonératoire de responsabilité explicite**<br />• Engagement de stricte confidentialité (zéro pistage)<br />• Infobulles d'aide contextuelle pour novices |

---

## 🌟 Nouveautés Récentes (v1.9.0)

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
- 👑 **Panthéon Porté à 58 Grands Créateurs et Modistes** :
  - Ajout de 12 fiches biographiques illustrées : *Jeanne Lanvin*, *Madame Grès*, *Cristóbal Balenciaga*, *Gaby Aghion (Chloé)*, *Pierre Cardin*, *Paco Rabanne*, *Azzedine Alaïa*, *Christian Lacroix*, *Chantal Thomass*, *Adeline André*, *Issey Miyake* et *Jean-Charles de Castelbajac*.
  - Filtre dynamique par nationalité (France, Espagne, Italie, Japon, Tunisie, etc.).
- 🧭 **Barre de Menu Rapide Inter-Pages (QuickNavBar)** :
  - Barre de navigation sticky permanente sous l'en-tête permettant de basculer instantanément en un clic entre toutes les sections :
    - *Chronologie* (22 époques de 1500 à 2026)
    - *Silhouettes* (Comparateur vectoriel morphologique)
    - *Anatomie* (Dissection par strates et points tactiles)
    - *Vestiaire* (Catalogue des 66 pièces et structures)
    - *Créateurs* (Panthéon des 58 maisons et modistes)
    - *Galerie* (121 œuvres et photographies d'archives)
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
  <img src="./docs/screenshots/04_catalogue_vestiaire.png" alt="Catalogue du Vestiaire Modor" width="106%" />
</p>

- **66 pièces emblématiques répertoriées** :
  - *Robes* : Robe volante, Robe à la française, Robe à l'anglaise, Robe-chemise, Robe Empire, Robe Belle Époque, Robe garçonne, Robe charleston, Robe en biais, Robe fourreau, Robe trapèze, Robe portefeuille, Tea-gown.
  - *Corsages & Vestes* : Casaquin, Spencer, Tailleur féminin, Smoking féminin, Tailleur Power Dressing (années 1980).
  - *Manteaux* : Redingote féminine, Pelisse d'hiver.
  - *Structures & Dessous* : Vertugadin, Fraise, Corps à baleines, Paniers, Crinoline cage, Tournure, Corset sablier, Jupon d'apparat.
  - *Bifurcations & Émancipation* : Costume de cycliste (1895), Jupe-culotte (1911), Mini-jupe (1965), Pantalon flare (1970).
  - 👔 *Vestiaire masculin XVIe–XVIIIe (sous-lot 1A)* : Pourpoint, Haut-de-chausses, Justaucorps, Culotte à la française, Habit à la française, Gilet brodé, Redingote masculine, Pantalon de sans-culotte.
  - 🎩 *Masculin XIXe & grandes robes (sous-lot 1B)* : Frac, Costume trois-pièces, Jaquette, Smoking masculin, Robe mantoue, Grand habit de cour, Robe de bal à crinoline, Robe princesse.
  - 🎀 *Coiffures & chapeaux (sous-lot 2A)* : Perruque in-folio, Coiffure à la Fontange, Tricorne, Chapeau haut-de-forme, Capote romantique, Chapeau melon, Chapeau géant Belle Époque, Chapeau cloche.
  - 👞 *Chaussures & bottes (sous-lot 2B)* : Souliers à talons rouges, Bottines, Richelieu et derby, Escarpin à talon aiguille, Ballerine, Bottes go-go, Baskets, Bottines Tabi.
- Photographies muséales haute résolution issues des collections ouvertes (The Met, BnF Gallica, Palais Galliera, MAD Paris, LACMA).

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
| **Qualité & Tests** | Vitest (82 tests automatisés : validation bidirectionnelle de schéma, intégrité et déduplication SHA-256 des 121 images, parité landing page, interactions UI, navigation rapide), ESLint |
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

# 4. Exécuter l'ensemble des 82 tests automatisés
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
