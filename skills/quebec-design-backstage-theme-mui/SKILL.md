---
name: quebec-design-backstage-theme-mui
description: Concevoir, generer, reorganiser ou documenter un theme MUI compatible Backstage avec jetons de design centralises, variantes clair et sombre, surcharges de composants et integration maintenable dans createApp. Utiliser ce skill quand une demande porte sur un theme Backstage base sur MUI, sur createUnifiedTheme, sur UnifiedThemeProvider, ou sur la separation entre tokens, thematisation et branchement applicatif.
---

# Quebec SD Backstage Theme MUI

## Nom du skill

`quebec-design-backstage-theme-mui` produit un kit reutilisable pour creer et faire evoluer un theme MUI compatible Backstage, aligne sur une approche Quebec sobre, institutionnelle et accessible.

## Cas d usage

- creer un nouveau theme MUI pour une application Backstage ;
- ajouter un mode sombre a un theme Backstage existant ;
- separer des valeurs visuelles dispersees en jetons centralises ;
- reorganiser un theme pour distinguer tokens, createurs de themes et integration `createApp` ;
- surcharger proprement des composants MUI utilises dans Backstage ;
- documenter les conventions et la methode d evolution d un theme de portail interne.

## Entrees attendues

- palette cible et couleurs de marque ;
- police principale et variantes typographiques ;
- modes requis : clair, sombre ou les deux ;
- densite souhaitee ;
- composants MUI a surcharger en priorite ;
- niveau d alignement avec le systeme de design gouvernemental du Quebec ;
- contraintes d accessibilite, de contraste et de compatibilite plugin.

## Sorties produites

- gabarits TypeScript pour tokens et createurs de themes ;
- exemple de branchement dans `App.tsx` ou dans le point d entree Backstage ;
- exemples minimal, intermediaire, institutionnel, clair/sombre et surcharges MUI ;
- checklist de qualite ;
- guides d integration, de gouvernance des tokens et de surcharges MUI ;
- prompt interne reutilisable pour guider un autre agent.

## Structure cible

```text
quebec-design-backstage-theme-mui/
  SKILL.md
  prompt.md
  template.html
  template.tsx
  notes-accessibilite.md
  checklist.md
  templates/
    colors.ts
    typography.ts
    spacing.ts
    radius.ts
    shadows.ts
    createLightTheme.ts
    createDarkTheme.ts
    app-theme-provider.tsx
    index.ts
  examples/
    example-minimal.ts
    example-institutionnel.ts
    example-light-dark.ts
    example-component-overrides.ts
    example-backstage-integration.tsx
  checklists/
    theme-quality-checklist.md
  docs/
    integration-guide.md
    design-token-guidelines.md
    component-overrides-guide.md
    common-errors.md
```

## Methode de travail

1. analyser la demande utilisateur et identifier si le theme doit etre safe for plugins ou reserve a des pages maitrisees ;
2. definir les jetons de base avant toute surcharge de composant ;
3. generer ou reorganiser `colors.ts`, `typography.ts`, `spacing.ts`, `radius.ts` et `shadows.ts` ;
4. produire `createLightTheme.ts` et `createDarkTheme.ts` autour de `createUnifiedTheme` ;
5. brancher le theme dans Backstage via `createApp` et `UnifiedThemeProvider` ;
6. documenter les surcharges MUI de `Button`, `Card`, `Paper`, `AppBar`, `Tabs` et `TextField` ;
7. fournir des exemples et une checklist de validation ;
8. expliquer brievement les choix visuels et techniques retenus.

## Regles de generation

- utiliser TypeScript strict et des exports explicites ;
- centraliser les valeurs de design dans les fichiers de jetons ;
- preferer `createUnifiedTheme` et `UnifiedThemeProvider` pour Backstage ;
- garder le shell Backstage intact et limiter la thematisation a une surcouche compatible ;
- ne pas dupliquer les memes couleurs, espacements ou rayons dans plusieurs fichiers ;
- documenter les variantes clair et sombre a partir d une intention visuelle commune ;
- traiter l accessibilite, le contraste et les etats interactifs comme des exigences de base ;
- produire une structure directement copiable dans un projet reel.

## Criteres de qualite

- separation nette entre tokens, createurs de themes et integration ;
- code lisible, modulaire et sans duplication inutile ;
- mode clair et mode sombre coherents ;
- surcharges MUI ciblees et documentees ;
- compatibilite Backstage explicite ;
- contraste et lisibilite conformes aux attentes WCAG 2.1 AA minimum ;
- documentation suffisante pour maintenance et evolution.

## Limites du skill

- ne remplace pas le shell global Backstage ;
- ne couvre pas la personnalisation exhaustive de tous les composants Backstage UI ;
- ne genere pas automatiquement un systeme complet de design tokens multi-plateforme ;
- ne valide pas a lui seul les contrastes finaux ou la perception visuelle sur donnees reelles ;
- ne doit pas servir a imposer un layout Quebec complet a des plugins tiers.

## Exemples d utilisation

- `Cree un theme MUI Backstage base sur une palette bleue institutionnelle avec mode sombre.`
- `Reorganise mon theme Backstage pour separer les jetons du code d integration.`
- `Ajoute des surcharges MUI pour Button, Tabs et TextField tout en gardant Backstage compatible.`
- `Genere un point d entree App.tsx avec UnifiedThemeProvider et deux variantes de theme.`
- `Prepare un kit de thematisation MUI Backstage pour un portail interne gouvernemental sobre.`
