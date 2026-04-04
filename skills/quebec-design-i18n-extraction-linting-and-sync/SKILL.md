---
name: quebec-design-i18n-extraction-linting-and-sync
description: Utiliser ce skill quand il faut industrialiser l'extraction, le linting, la synchronisation des locales et la generation de types autour d'i18next, notamment avec i18next-cli et la CI du depot.
---

# Extraction Linting and Sync

## Objectif

Automatiser la maintenance des cles de traduction et la coherence des locales.

## Quand l'utiliser

- mise en place de `i18next-cli` ;
- extraction automatique des cles ;
- synchronisation des langues ;
- validation CI des catalogues et des types.

## Entrees attendues

- stack outillage actuelle ;
- structure des locales ;
- scripts existants ;
- attentes CI et QA.

## Sorties attendues

- strategie d'extraction et de sync ;
- scripts recommandes ;
- controle CI minimal ;
- impacts sur les developpeurs et traducteurs.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/pipeline-traduction.md`

2. Qualifier le besoin.
- extraction seule ;
- linting ;
- generation de types ;
- synchronisation multi-langues.

3. Concevoir les scripts.
- commande locale ;
- commande CI ;
- seuils d'echec ;
- artefacts generes.

4. Verifier les risques.
- bruit excessif en CI ;
- ecrasement de travail traducteur ;
- types obsoletes ;
- cles orphelines non traitees.

## Regles de decision

- documenter tout nouvel outillage de traduction ;
- faire echouer la CI sur les ecarts bloquants ;
- si le besoin est d'abord TypeScript, utiliser aussi `quebec-design-i18n-typescript-safety`.

## Exemples de prompt

`Propose l'industrialisation i18next-cli de ce depot avec extraction, sync et CI.`

`Definis des scripts de linting et de synchronisation pour ces locales react-i18next.`
