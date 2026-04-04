---
name: quebec-design-i18n-lazy-loading-and-backends
description: Utiliser ce skill quand il faut configurer le chargement progressif des ressources i18next, les backends et les strategies de bundling partiel pour des applications de grande taille.
---

# Lazy Loading and Backends

## Objectif

Definir quand et comment charger les ressources i18next par langue et namespace, avec backend ou ressources embarquees.

## Quand l'utiliser

- application volumineuse ;
- chargement a la demande des namespaces ;
- backend de traductions ;
- combinaison de ressources bundlees et distantes.

## Entrees attendues

- taille du produit ;
- contraintes reseau ;
- namespaces a charger ;
- besoin de backend ou non.

## Sorties attendues

- strategie de chargement ;
- configuration backend ;
- usage ou non de `partialBundledLanguages` ;
- risques de performance et d'UX.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/pipeline-traduction.md`

2. Qualifier le modele.
- tout embarquer ;
- backend complet ;
- mix bundling partiel + chargement distant.

3. Definir le chargement.
- par langue ;
- par namespace ;
- au demarrage ou a la demande.

4. Verifier les risques.
- clignotement ;
- namespaces manquants ;
- chargement tardif critique ;
- dependance reseau fragile.

## Regles de decision

- ne pas complexifier le chargement sans benefice reel ;
- documenter tout backend ou chargement progressif ;
- si le contexte est SSR, utiliser aussi `quebec-design-i18n-ssr-and-hydration`.

## Exemples de prompt

`Propose une strategie i18next de lazy loading pour ce portail volumineux.`

`Explique quand utiliser partialBundledLanguages et un backend i18next.`
