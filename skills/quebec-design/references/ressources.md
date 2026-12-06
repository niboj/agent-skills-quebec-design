# Ressources

- Trousse de design : bibliothèque visuelle (Adobe XD, Figma) pour créer des interfaces conformes (accessibilité, clarté, cohérence graphique).
- Trousse de développement : code HTML, CSS, SCSS et JS pour des interfaces conformes, avec base solide réutilisable.
- Navigateurs supportés : liste à jour sur design.quebec.ca/ressources/navigateurs-supportes (testés et pris en charge).
- Documents téléchargeables : ministères et organismes responsables de l'accessibilité.

## Ressources complémentaires (à la trousse de design)

Ressources complémentaires utilisées dans la conception d'interfaces
utilisateur, complémentaires à la trousse :

- **Bibliothèque d'icônes Material Symbols** : https://fonts.google.com/icons —
  banque d'icônes utilisée pour la conception.
- **Police Roboto** : https://fonts.google.com/specimen/Roboto — titres et
  bandeau PIV.
- **Police Open Sans** : https://fonts.google.com/specimen/Open+Sans — corps et
  texte complémentaire.
- **Programme d'identification visuelle du gouvernement du Québec** :
  https://www.quebec.ca/gouvernement/travailler-gouvernement/normes-gouvernance-pratiques-internes/identite-visuelle-et-communication-gouvernementale/programme-identification-visuelle — directives et signatures
  gouvernementales.

Source : https://design.quebec.ca/ressources/trousse-design (section
« Ressources complémentaires »).

## Trousse de développement (qc_trousse_sdg)

Dépôt officiel : https://github.com/Quebecca/qc_trousse_sdg (MIT). Projet Node.js
qui génère un jeu de ressources (feuilles de style, images, JS) pour intégrer les
composants du SDG dans un site Web. Sous la responsabilité de la Direction des
communications numériques gouvernementales (DCNG), au Secrétariat à la communication
gouvernementale (SCG).

### Variantes (root-font-size)

La trousse est livrée en deux variantes générées ensemble à chaque version, dans
`dist/css` :

- `root-font-size` 62,5 % (par défaut) : `qc-sdg.min.css`, `qc-sdg-no-grid.min.css`,
  `qc-sdg-design-tokens.min.css`.
- `root-font-size` 100 % : mêmes fichiers suffixés `-rfz100`.

Les deux variantes sont **mutuellement exclusives** : insérer **une seule** des
deux feuilles de style. Le fichier JS (`qc-sdg.min.js`) est commun aux deux.

### Utilisation au complet

Placer `dist` dans un dossier public ; insérer la feuille de style et le JS :

```html
<link rel="stylesheet" href="/dist/css/qc-sdg.min.css">
<script defer src="/dist/js/qc-sdg.min.js"></script>
```

Les composants calculent automatiquement les chemins vers CSS/images à partir des
attributs de la balise `<script>`. Si la CSS ou le dossier image sont à un emplacement
personnalisé, ajouter `sdg-assets-base-path` ou `sdg-css-path` :

```html
<script defer src="/dist/js/qc-sdg.min.js"
        sdg-assets-base-path="/path/to/assets"
        sdg-css-path="/my/path/custom.css"></script>
```

### Utilisation sans le système de grille

Si le projet utilise déjà un système de grille : insérer
`dist/css/qc-sdg-no-grid.min.css` + `dist/js/qc-sdg.min.js`. CSS plus légère.

### Jetons de design uniquement (design tokens)

Les réglages de la trousse sont isolés en variables CSS dans
`dist/css/qc-sdg-design-tokens.min.css` — intégrables à une feuille de style
existante (`@import` ou `<link>`), p. ex. `color: var(--qc-color-blue-piv)`.

### Documentation des composants

Les composants du SDG sont catalogués au format HTML dans `public/index.html`.

### Développement / extension

- **Gestionnaire de paquets : `yarn` uniquement** (`packageManager` + garde-fou
  `preinstall`). Activer yarn via Corepack (`corepack enable`).
- `yarn install` puis `yarn dev` : compilation à la volée de `/src` vers `/public`
  (documentation en direct dans le navigateur).
- `yarn build` : fichiers minifiés dans `/dist`.
- Pour étendre la trousse : forker, travailler dans la divergence, proposer la
  fusion avec le dépôt principal. Les composants non présents doivent être conçus
  en collaboration avec le SCG (design@quebec.ca).

### Ajout comme dépendance d'un projet existant

- Node.js : `npm i qc-trousse-sgd`
  (ou `npm i github:votre-organisation/qc_trousse_sdg` pour une divergence non publiée).
- PHP / Composer : ajouter le dépôt GitHub dans `composer.json` (`type: vcs`,
  `url: https://github.com/Quebecca/qc_trousse_sdg.git`), puis
  `composer req qc/qc-trousse-sdg`.
- Exemple de projet d'intégration : https://github.com/Quebecca/qc-sdg-extension-demo
  (recompilation avec de nouveaux réglages, inclusion des SCSS dans une feuille
  personnalisée, intégration dans Bootstrap).

### Tests visuels (Playwright)

Les composants sont couverts par des tests de régression visuelle dans `/tests`,
comparant une capture d'écran à une image de référence (`*.spec.ts-snapshots/`).

- `yarn test` : toute la suite. `yarn test --project=chromium` : un seul navigateur.
- `yarn test --grep @svelte` / `--grep @baseline` / `--grep @<composant>` : filtrer.
- `yarn test --update-snapshots` : régénérer les références après un changement visuel assumé.
- `yarn test --ui` : interface interactive. Rapport dans `/playwright-report`.
- Deux familles : `*Baseline.test.html` (main) et `*Svelte.test.html` (généré
  automatiquement par `plugins/buildSvelteTests.mjs` à chaque `yarn dev` — ne pas
  éditer les `*-svelte.spec.ts` à la main). Exceptions : globs dans
  `tests/buildSvelteTestsIgnore.json` (p. ex. button, dropdown-list, piv-header,
  external-link, tooltip).

### Moratoire sur les projets numériques

Avant tout projet de rehaussement, développement ou refonte : obtenir un avis
favorable de dérogation (accès VPN requis) via le moratoire du SCG —
http://communications.qc/realiser/web-medias-sociaux/moratoire.asp
