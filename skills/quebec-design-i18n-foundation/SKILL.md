---
name: quebec-design-i18n-foundation
description: Utiliser ce skill quand il faut mettre en place une fondation i18next standard dans le depot ou dans une application du systeme de design, avec langues supportees, fichier d'initialisation et structure initiale des ressources.
---

# i18next Foundation

## Objectif

Creer une base i18next claire, documentee et compatible avec les regles linguistiques de `quebec-design`.

## Quand l'utiliser

- initialisation d'une application i18next ;
- ajout d'un fichier `i18n.ts` ;
- definition des langues actives, du namespace par defaut et des plugins de base ;
- cadrage d'une interoperation entre i18next et `@quebec-design/i18n`.

## Entrees attendues

- type d'application ;
- pile cible : React, Next.js ou autre ;
- langues supportees ;
- besoin de detection, backend, cache ou SSR.

## Sorties attendues

- structure de fondation recommandee ;
- fichier `i18n.ts` ou equivalent ;
- arborescence initiale des ressources ;
- decisions de langues et de fallbacks.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/architecture-i18n.md`
- `documentation/langue-et-localisation.md`

2. Definir le noyau.
- langue par defaut ;
- langues supportees ;
- namespaces ;
- options essentielles ;
- plugins necessaires seulement.

3. Structurer les ressources.
- repertoire des locales ;
- namespace par defaut ;
- exemples minimaux `fr-CA` et `en-CA`.

4. Verifier la gouvernance.
- francais canonique ;
- pas de solution parallele non documentee a `@quebec-design/i18n` ;
- configuration prete a etre testee.

## Regles de decision

- garder l'initialisation centralisee ;
- ne pas brancher trop de plugins des la premiere iteration ;
- si la cible est React, utiliser aussi `quebec-design-i18n-react-integration`.

## Exemples de prompt

`Cree une fondation i18next pour cette application avec fr-CA et en-CA.`

`Propose un i18n.ts minimal compatible avec les regles linguistiques du depot.`
