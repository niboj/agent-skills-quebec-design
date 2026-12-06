# Modèles de la trousse de développement (SDG)

Modèles pour chaque composant, base et fichier SCSS de `src/sdg` de la trousse
de développement du Système de design gouvernemental
(https://github.com/Quebecca/qc_trousse_sdg).

- `components/` — un `.html` par composant (24).
- `bases/` — un `.md` par base (14).
- `scss/` — un `.scss` par fichier/dossier SCSS (12).

## Statut des modèles

**Exemples officiels (marqués « Source : » + markup extrait du dépôt) :**
- Composants : `button`, `alert`, `checkbox`, `choice-group`, `dropdown-list`,
  `external-link`, `formfield-row`.
- Bases : `typography`, `headings`.
- SCSS : `qc-design-tokens`, `qc-sdg`.

**Gabarits documentés** (structure + attributs décrits, non copies du markup
officiel — consulter le dépôt pour le markup exact) :
- Composants restants : `fieldset`, `form-error`, `icon-button`, `label`,
  `lozenge`, `notice`, `piv-footer`, `piv-header`, `radio-button`, `scrollbar`,
  `search-bar`, `search-input`, `table`, `text-field`, `to-top`, `toggle-switch`,
  `tooltip`.
- Bases restants : `accessibility`, `colors`, `figures`, `form`, `grid`,
  `icon`, `layout`, `links`, `lists`, `separator`, `shadings`, `table`.
- SCSS restants : `qc-sdg-no-grid`, `qc-sdg-rfz100`, `qc-sdg-no-grid-rfz100`,
  `qc-design-tokens-rfz100`, `qc-sdg-utilities`, `qc-sdg-lib`, `lib`, `settings`,
  `utilities`, `vendor`.

⚠️ Ces modèles sont des gabarits de démarrage. La source de vérité est le dépôt
officiel — consulter `public/index.html` et `/tests` pour les markup exacts.
Utiliser la trousse officielle (`dist/css`) en production.
