---
name: quebec-design-i18n-namespaces-and-files
description: Utiliser ce skill quand il faut definir une strategie de namespaces, de fichiers et de decoupage des ressources i18next pour les applications, pages, modules et bibliotheques UI du depot.
---

# Namespaces and Files

## Objectif

Structurer les fichiers de traduction i18next pour qu'ils restent lisibles, chargeables et gouvernables.

## Quand l'utiliser

- definition d'une arborescence de locales ;
- separation des traductions par namespace ;
- chargement par page ou module ;
- revue d'un catalogue devenu trop monolithique.

## Entrees attendues

- taille du produit ;
- pages et modules ;
- bibliotheques partagees ;
- contraintes de chargement initial.

## Sorties attendues

- structure de namespaces ;
- conventions de nommage ;
- regles de separation par page, module et UI ;
- examples de chargement par namespace.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/conventions-cles-traduction.md`

2. Definir les namespaces.
- `common`
- `forms`
- `navigation`
- `validation`
- `glossary`
- `pages/*`

3. Mapper les fichiers.
- ressources partagees ;
- ressources d'ecran ;
- ressources de bibliotheque UI ;
- chargement a la demande si necessaire.

4. Verifier les risques.
- namespace fourre-tout ;
- cles trop plates ;
- duplication entre pages et commun ;
- chargement excessif au demarrage.

## Regles de decision

- separer les fichiers quand le volume augmente ;
- garder les namespaces semantiques ;
- ne pas multiplier des namespaces minuscules sans justification.

## Exemples de prompt

`Definis une strategie de namespaces i18next pour ce portail et sa bibliotheque UI.`

`Reorganise ces fichiers de traduction en namespaces plus maintenables.`
