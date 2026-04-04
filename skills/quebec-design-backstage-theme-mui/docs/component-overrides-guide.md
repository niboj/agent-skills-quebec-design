# Guide de surcharge des composants MUI

## Objectif

Surcharger les composants MUI de maniere maintenable sans recreer une bibliotheque parallele.

## Cible minimale

- `MuiButton`
- `MuiCard`
- `MuiPaper`
- `MuiAppBar`
- `MuiTabs`
- `MuiTextField`

## Approche recommandee

1. Poser les tokens.
2. Definir les surcharges via `components`.
3. Garder les overrides proches du theme et non des ecrans.
4. Utiliser des `defaultProps` seulement si la regle est globale.
5. Verifier les etats interactifs.

## Exemple de logique

- `MuiButton` : rayon, poids de police, padding, elevation ;
- `MuiCard` : bordure, ombre, rayon, surface ;
- `MuiAppBar` : fond, bordure, contraste ;
- `MuiTabs` : indicateur et etat selectionne ;
- `MuiTextField` : variante, helper text, etats focus et erreur.

## Risques

- overrides trop nombreux et difficiles a maintenir ;
- surcharges contradictoires entre theme et `sx` local ;
- dependance a des structures internes fragiles ;
- contraste degrade en mode sombre.

## Reference officielle

La documentation MUI recommande `styleOverrides` dans `components` pour les changements globaux de rendu.

- MUI themed components : https://mui.com/material-ui/customization/theme-components/
