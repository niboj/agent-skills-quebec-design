---
name: quebec-design-i18n-react-integration
description: Utiliser ce skill quand il faut integrer i18next et react-i18next dans des composants React du systeme de design, avec `useTranslation`, conventions `t()` et branchement de changement de langue.
---

# i18n React Integration

## Objectif

Normaliser l'integration de react-i18next dans des composants React et dans une bibliotheque UI.

## Quand l'utiliser

- ajout de `useTranslation` dans un composant React ;
- branchement du provider i18n dans une application ;
- integration d'un changement de langue ;
- revue d'un composant React mal internationalise.

## Entrees attendues

- composant ou application cible ;
- namespaces a charger ;
- besoin de Suspense ou non ;
- contraintes de bibliotheque UI ou de SSR.

## Sorties attendues

- pattern React recommande ;
- conventions `t()` ;
- points d'integration a documenter ;
- verifications de rendu et de fallback.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/guide-developpeurs.md`

2. Integrer le provider et le hook.
- initialiser i18next ;
- brancher `useTranslation` dans les composants fonctionnels ;
- sortir les libelles visibles des composants.

3. Gerer le changement de langue.
- mettre a jour la preference utilisateur ;
- conserver le contexte ;
- verifier les labels et le focus.

4. Verifier les risques.
- Suspense non maitrise ;
- namespace manquant ;
- libelles codes en dur ;
- troncature des textes.

## Regles de decision

- `useTranslation` est le mecanisme principal ;
- reserver `Trans` aux phrases enrichies ;
- si le besoin est centré sur `Trans` et le contenu riche, utiliser aussi `quebec-design-i18n-translated-content-patterns`.

## Exemples de prompt

`Integre react-i18next proprement dans ce composant React du systeme de design.`

`Montre-moi le pattern recommandé pour t() et le changement de langue dans une app React.`
