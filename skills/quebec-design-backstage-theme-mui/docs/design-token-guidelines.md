# Regles de definition des jetons

## Principe

Un jeton de design decrit une intention reutilisable, pas une exception locale.

## Regles

- nommer par semantique plutot que par ecran ;
- separer les tokens de base des createurs de theme ;
- garder une granularite stable d un fichier a l autre ;
- ne pas recopier une meme valeur dans plusieurs composants ;
- traiter clair et sombre comme deux projections d une meme intention visuelle.

## Fichiers conseilles

- `colors.ts` pour palette, surfaces, textes et bordures ;
- `typography.ts` pour polices, tailles, poids et hauteurs de ligne ;
- `spacing.ts` pour l echelle d espacement ;
- `radius.ts` pour les rayons ;
- `shadows.ts` pour les niveaux d elevation.

## A eviter

- `blue500`, `gray200` ou d autres noms purement chromatiques a l interieur des themes applicatifs ;
- un rayon ou un espacement definis directement dans les overrides ;
- des exceptions locales non documentees pour un composant Backstage.

## Conseil TypeScript

Quand vous ajoutez des variables de theme hors des cles MUI standard, la documentation MUI recommande la module augmentation pour etendre proprement `Theme` et `ThemeOptions`.

## References officielles

- MUI theming et ThemeProvider : https://mui.com/material-ui/customization/theming/
- MUI palette : https://mui.com/material-ui/customization/palette/
- MUI typography : https://mui.com/material-ui/customization/typography/
