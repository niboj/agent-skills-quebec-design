# Erreurs frequentes

## Dupliquer des valeurs visuelles

Impact :

- theme fragile ;
- maintenance difficile ;
- divergences entre clair et sombre.

Correctif :

- remonter la valeur dans `colors.ts`, `spacing.ts`, `radius.ts` ou `shadows.ts`.

## Utiliser l ancienne API `createTheme` de Backstage

Impact :

- dette technique ;
- theme moins compatible avec les piles MUI supportees.

Correctif :

- preferer `createUnifiedTheme` et `UnifiedThemeProvider`.

## Confondre theme Backstage et shell global

Impact :

- rupture de compatibilite plugin ;
- double navigation ;
- regression UX.

Correctif :

- limiter le theme a la palette, la typographie, le spacing, le shape et les overrides.

## Mode sombre traite comme une inversion simple

Impact :

- texte secondaire illisible ;
- bordures trop faibles ;
- surfaces indistinctes.

Correctif :

- recalculer `background`, `text`, `divider` et `action` pour le sombre.

## Overrides trop locaux

Impact :

- comportement incoherent entre plugins ;
- difficulte a faire evoluer le theme.

Correctif :

- deplacer les regles recurrentes dans `components`.

## Contraste non verifie

Impact :

- non conformite accessibilite ;
- fatigue visuelle.

Correctif :

- tester les contrastes de base et verifier les etats focus, error et disabled.

## References officielles

- Backstage custom theme : https://backstage.io/docs/golden-path/create-app/custom-theme/
- Backstage UnifiedThemeProvider : https://backstage.io/docs/reference/theme.unifiedthemeprovider/
- MUI dark mode : https://mui.com/material-ui/customization/dark-mode/
