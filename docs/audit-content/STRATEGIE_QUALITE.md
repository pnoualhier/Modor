# Stratégie de Qualité Durable & Gouvernance Éditoriale — Modor

L'audit a montré que l'application dispose déjà d'une architecture typée solide, mais que **la plupart des dérives critiques (doublons images, liens cassés dans le graphe, fausses licences, compteurs obsolètes) sont passées inaperçues parce que les tests et la documentation reposaient sur des contrôles trop permissifs et des chiffres dupliqués à la main**.

Cette stratégie définit les garde-fous techniques et éditoriaux à pérenniser.

---

## 1. Source Unique de Vérité (Éliminer les Compteurs Codés en Dur)

Toutes les métriques affichées dans l'interface et sur la landing page doivent être dérivées dynamiquement des données ou centralisées :

1. **Interface principale (`src/`)** :
   - Remplacer tous les littéraux figés (`67 planches`, `67 œuvres`, `23` dans `HamburgerMenu.tsx`, `OnboardingModal.tsx`, `VisualGallery.tsx`) par des calculs directs à partir de `HISTORICAL_PERIODS.length`, `HISTORICAL_GARMENTS.length`, `HISTORICAL_DESIGNERS.length` et du décompte agrégé des images.
   - Synchroniser `APP_VERSION` (`src/services/updateService.ts`) avec `package.json` via injection Vite (`define: { __APP_VERSION__: JSON.stringify(pkg.version) }`) afin qu'il n'y ait jamais d'écart entre `package.json`, `SystemSettingsModal`, `HamburgerMenu`, `CHANGELOG.md` et la landing page.
2. **Site vitrine (`landing/`)** :
   - Exporter ou générer un manifeste JSON léger lors du build (`scripts/export-metrics.mjs`) consommant directement `src/data/*.ts`, afin que `landingData.ts` et `landing.test.ts` valident toujours l'état réel sans saisie manuelle divergente.

---

## 2. Renforcement des Tests Automatisés (`src/test/`) et de `validation.ts`

Plusieurs angles morts critiques doivent être verrouillés par des tests Vitest exécutés systématiquement en CI :

### 2.1. Intégrité bidirectionnelle stricte du graphe (`validation.ts` + `integrity.test.ts`)
- Vérifier que **pour chaque** `garment.periodIds`, la période réciproque contient `garment.id` dans `period.garmentIds` (et inversement).
- Vérifier que **pour chaque** `designer.periodIds`, la période réciproque contient `designer.id` dans `period.designerIds` (et inversement).
- Toute asymétrie (comme les 31 liens vêtements et 24 liens créateurs actuels) doit faire échouer le test en erreur bloquante (`level: 'error'`), et non passer silencieusement.

### 2.2. Intégrité physique, empreinte SHA-256 et traçabilité iconographique (`images-integrity.test.ts`)
- **Anti-doublon inter-corpus par SHA-256** : Calculer l'empreinte SHA-256 de tous les fichiers dans `public/images/historical/` et interdire qu'une même empreinte soit associée à deux entités de nature différente (`Period` vs `Garment` vs `Designer`) — ce qui aurait bloqué instantanément les 12 paires/triplets erronés.
- **Zéro fichier orphelin** : Vérifier que tout fichier présent dans `public/images/historical/` est référencé dans au moins un fichier `src/data/*.ts` (détection automatique des 3 SVG orphelins).
- **Contrôle de provenance obligatoire selon la licence** :
  - Exiger `author`, `year` et `sourceUrl` (URL HTTP(S) complète, et jamais une racine générique `https://commons.wikimedia.org` ou `https://gallica.bnf.fr` seule) sur 100 % des images de type `patrimoine`.
  - Si `license` contient `CC BY`, exiger impérativement `author` non vide et un `sourceUrl` pointant vers la page de l'œuvre/fichier (`File:...` ou URL muséale d'objet).
  - Interdire les libellés ambigus ou non juridiques tels que `Domaine Public / Données documentaires historiques` ou la faute `CCO` (seuls les formats de licence normalisés d'une liste blanche doivent être acceptés).

### 2.3. Cohérence taxonomique et couverture UI
- Vérifier que chaque `zone` utilisée dans `ANATOMY_MODELS` possède un handler de surbrillance correspondant dans `SilhouetteFigure.tsx` (éviter qu'une zone comme `structure` ou `corset` reste muette).
- Vérifier que les ancres de liens profonds exposées par la landing page correspondent exactement aux identifiants `NavTab` reconnus par `App.tsx`.

---

## 3. Contrôle Périodique des Liens Externes (CI Hebdomadaire)

Les URLs externes ne pouvant pas être testées dans les tests unitaires hors-ligne (`vitest run`), mettre en place un script dédié (`npm run check:links`, hors suite unitaire rapide) exécuté avant chaque release et mensuellement en GitHub Actions :
- Requête HTTP `HEAD`/`GET` avec gestion des codes `404`/`410` (échec bloquant, ex. `SRC_GALLIERA` actuellement en 404) et journalisation des codes `403`/`429` ou timeouts pour contrôle manuel.
- Vérification trimestrielle de correspondance sur échantillon entre l'ID d'objet des musées (Met, Paris Musées, Gallica ARK) et le titre de l'image dans Modor.

---

## 4. Charte Éditoriale, Iconographique et Bibliographique Révisée

Mettre à jour `docs/GUIDE_EDITORIAL.md` et `docs/SOURCES_ET_LICENCES.md` avec un protocole impératif avant toute intégration de fiche :

1. **Règle d'or iconographique (« 1 fiche = 1 objet attesté »)** :
   - Ne jamais recycler un portrait de créateur pour illustrer un vêtement, ni un vêtement pour illustrer un autre vêtement ou une autre décennie.
   - Toujours conserver dans un registre (ou dans `scripts/` + `sourceUrl`) le nom exact du fichier Commons / numéro d'inventaire muséal et vérifier visuellement l'image téléchargée avant commit.
   - Vérifier la date de création et la date de décès de l'auteur (photographe et créateur) : en droit français/européen, aucune œuvre ou photographie protégée d'auteur vivant ou décédé après 1955 ne peut être étiquetée `Domaine Public`.
2. **Règle bibliographique (« Zéro citation de mémoire »)** :
   - Toute référence ajoutée à `src/data/sources.ts` doit être vérifiée mot pour mot (auteur(s), titre exact, éditeur, année, cote ARK/ISBN) sur le catalogue de la BnF ou de l'éditeur d'origine.
   - Toute citation (`Designer.quote`) doit comporter une source primaire vérifiée ou mentionner explicitement son caractère attribué/traditionnel ; en l'absence de source fiable, laisser le champ `quote` vide (le type `Designer` l'autorise déjà comme optionnel).
3. **Normalisation des champs documentaires** :
   - Documenter explicitement la convention choisie pour `nationality` (pays de naissance vs nationalité juridique/carrière) et aligner `GUIDE_EDITORIAL.md` sur les interfaces réelles de `src/types/index.ts`.

---

## 5. Cadence de Revue et Checklist de Release

Avant chaque nouvelle version (`1.5.x` / `1.6.0`) :
1. Exécuter `npm run lint && npm run typecheck && npm test -- --run`.
2. Exécuter `npm run check:links` et vérifier l'absence de 404.
3. Contrôler visuellement tout nouveau visuel ajouté dans `public/images/historical/`.
4. Mettre à jour `CHANGELOG.md`, `package.json`, `README.md` et regénérer les captures d'écran si l'interface a changé.
5. Vérifier la présence et la cohérence du fichier `LICENSE` racine avec les mentions légales de l'application et de la landing page.
