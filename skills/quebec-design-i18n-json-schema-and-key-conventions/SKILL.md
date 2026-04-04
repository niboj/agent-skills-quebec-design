---
name: quebec-design-i18n-json-schema-and-key-conventions
description: Utiliser ce skill quand il faut imposer une structure JSON, des conventions de cles et une profondeur de schema coherentes pour les catalogues i18next du depot.
---

# JSON Schema and Key Conventions

## Objectif

Uniformiser la structure des fichiers JSON i18next et les conventions de cles associees.

## Quand l'utiliser

- creation d'un schema de fichiers de traduction ;
- revue d'un catalogue heterogene ;
- standardisation des separateurs et de la profondeur ;
- documentation de conventions de cles pour une bibliotheque UI.

## Entrees attendues

- format actuel des fichiers ;
- conventions existantes ;
- version cible d'i18next ;
- contraintes de partage entre applications.

## Sorties attendues

- schema recommande ;
- conventions de cles ;
- profondeur cible ;
- exemples conformes et non conformes.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/conventions-cles-traduction.md`

2. Definir le schema.
- structure imbriquee ;
- separateurs ;
- namespaces ;
- contraintes de profondeur.

3. Verifier la gouvernance.
- cles semantiques ;
- pas de langue encodee dans la cle ;
- pas de presentation dans les cles.

4. Finaliser.
- produire des exemples ;
- documenter les ecarts a corriger.

## Regles de decision

- garder des cles stables et lisibles ;
- limiter la profondeur excessive ;
- ne pas faire des fichiers JSON un miroir de l'arbre DOM.

## Exemples de prompt

`Normalise ce schema JSON i18next et propose des conventions de cles stables.`

`Evalue cette arborescence de traduction pour une bibliotheque de composants.`
