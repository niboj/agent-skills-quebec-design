---
name: quebec-design-mise-en-page-structure-cadre
description: Utiliser ce skill quand il faut generer un layout de cadre applicatif compose de slots reutilisables, landmarks accessibles et zones structurelles conformes aux regles du depot.
---

# Generateur de structure de cadre

## Objectif

Produire une structure de cadre maintenable et reutilisable.

## Quand l'utiliser

- creation d'un nouveau cadre ;
- derivation legere d'un cadre existant ;
- normalisation d'une application heterogene.

## Entrees attendues

- cadre cible ;
- zones a exposer ;
- comportement responsive ;
- contraintes de navigation.

## Sorties attendues

- proposition de layout ;
- structure React ;
- obligations de documentation ;
- checklist d'integration.

## Regles de qualite

- landmarks semantiques ;
- lien d'evitement ;
- slots sans libelles codes en dur ;
- compatibilite avec `@quebec-design/i18n`.
- pour un bandeau PIV, separation explicite entre bandeau institutionnel, recherche et navigation principale ;
- adaptation verticale du header quand le nom du site depasse une ligne ;
- repli mobile sans permutation de l'ordre logique des elements interactifs.

## Contraintes

- composer a partir de `@quebec-design/ui` ;
- documenter toute variation majeure dans `documentation/architecture-applicative/`.
- ne pas injecter d'elements non autorises dans la zone personnalisable d'un bandeau PIV.

## Exemple de prompt

`Genere un cadre de portail authentifie avec header, menu utilisateur, alertes globales et footer institutionnel.`

`Genere un cadre public avec bandeau PIV, nom de site multiline, lien English, lien Nous joindre et recherche extensible sous le bandeau.`
