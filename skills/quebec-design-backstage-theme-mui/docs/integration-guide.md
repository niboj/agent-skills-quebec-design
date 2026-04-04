# Guide d integration

## Objectif

Brancher un theme MUI compatible Backstage en gardant Backstage comme squelette applicatif.

## Prerequis

- une application Backstage existante ;
- le package `@backstage/theme` disponible ;
- une pile MUI cohérente avec la version supportee par votre hote Backstage ;
- une arborescence `src/theme/` ou equivalente.

## Structure recommandee

```text
src/
  theme/
    tokens/
      colors.ts
      typography.ts
      spacing.ts
      radius.ts
      shadows.ts
    backstage/
      createLightTheme.ts
      createDarkTheme.ts
      index.ts
      app-theme-provider.tsx
```

## Etapes

1. Copier les fichiers de `templates/` dans la structure cible.
2. Adapter `colors.ts` a votre identite visuelle.
3. Ajuster `typography.ts`, `spacing.ts`, `radius.ts` et `shadows.ts`.
4. Verifier `createLightTheme.ts` et `createDarkTheme.ts`.
5. Importer les themes dans `App.tsx` ou votre point d entree Backstage.
6. Declarer les themes dans `createApp`.
7. Tester une page plugin standard et une page interne maitrisee.

## Branchement Backstage

Selon la documentation Backstage, la voie la plus simple pour un theme personnalise consiste a :

- construire le theme avec `createUnifiedTheme` ;
- le fournir dans `createApp` ;
- utiliser `UnifiedThemeProvider` comme `Provider` du theme.

Backstage rappelle aussi que la liste des themes personnalises remplace les themes par defaut si vous ne reexportez pas explicitement `themes.light` et `themes.dark`.

## Conseils de maintenance

- garder une seule source de verite pour les tokens ;
- versionner les changements de palette avec une justification ;
- isoler les overrides de composants les plus sensibles ;
- tester le mode sombre a chaque evolution significative.

## References officielles

- Backstage custom theme : https://backstage.io/docs/golden-path/create-app/custom-theme/
- Backstage UnifiedThemeProvider : https://backstage.io/docs/reference/theme.unifiedthemeprovider/
- MUI theming : https://mui.com/material-ui/customization/theming/
