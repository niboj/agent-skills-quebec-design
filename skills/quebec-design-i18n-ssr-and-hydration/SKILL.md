---
name: quebec-design-i18n-ssr-and-hydration
description: Utiliser ce skill quand il faut encadrer l'utilisation d'i18next et react-i18next en SSR, avec etat initial, hydratation stable et prevention du clignotement de langue au rendu initial.
---

# SSR and Hydration

## Objectif

Eviter les ecarts de rendu et les chargements tardifs de traduction dans les applications SSR.

## Quand l'utiliser

- application React ou Next.js rendue cote serveur ;
- transmission de `initialLanguage` et `initialI18nStore` ;
- prevention du clignotement au premier rendu ;
- diagnostic d'ecarts SSR/hydratation.

## Entrees attendues

- framework SSR ;
- langues actives ;
- mode de chargement des ressources ;
- symptomes observes.

## Sorties attendues

- pattern SSR recommande ;
- donnees a transmettre au client ;
- risques d'hydratation identifies ;
- strategie de verification.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/architecture-i18n.md`

2. Definir les donnees initiales.
- langue initiale ;
- store initial ;
- namespaces critiques ;
- ordre d'hydratation.

3. Verifier le rendu.
- pas de clignotement de langue ;
- pas de fallback tardif non maitrise ;
- pas de mismatch de contenu.

4. Finaliser.
- documenter la sequence serveur/client ;
- verifier les ecrans critiques.

## Regles de decision

- ne pas compter sur un chargement asynchrone tardif pour les textes structurants ;
- precharger les namespaces critiques ;
- si l'application utilise aussi un backend de chargement progressif, utiliser aussi `quebec-design-i18n-lazy-loading-and-backends`.

## Exemples de prompt

`Propose le pattern SSR react-i18next pour eviter un clignotement de langue au chargement.`

`Diagnostique ce mismatch d'hydratation lie aux traductions.`
