# Commandes et verifications

## Commandes principales

- `pnpm install` : installe le workspace
- `pnpm dev` : lance l’application exemple en local
- `pnpm build` : construit tous les packages et applications
- `pnpm docker:up` : lance le demonstrateur en conteneur

## Accessibilite et conformite

- `pnpm test:a11y` : tests `axe` des composants partages
- `pnpm audit:pa11y` : audit automatise d’une application rendue
- `pnpm lighthouse` : audit Lighthouse
- `pnpm ci:accessibility` : chaine complete de verification accessibilite

## Quand lancer quoi

- Apres une modification de code : `pnpm build`
- Apres une modification de composant interactif : `pnpm test:a11y`
- Avant integration : `pnpm ci:accessibility`
