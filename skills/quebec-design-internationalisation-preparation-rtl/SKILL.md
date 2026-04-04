---
name: quebec-design-internationalisation-preparation-rtl
description: Utiliser ce skill quand il faut evaluer le niveau de preparation RTL des composants, layouts et icones du depot, sans activer immediatement une langue RTL en production.
---

# i18n RTL Readiness

## Cas d'utilisation

- revue de preparation RTL
- revue de CSS directionnel
- revue d'icones et layouts

## Entrees attendues

- composant ou page
- styles associes

## Etapes

1. Verifier les proprietes CSS physiques.
2. Verifier les icones directionnelles.
3. Verifier la navigation, la pagination et les layouts asymetriques.
4. Classer le composant : pret, a surveiller, non pret.

## Sortie attendue

- niveau de preparation RTL
- blocages
- recommandations

## Regles de qualite

- privilegier les proprietes logiques
- documenter les hypotheses directionnelles

## Limites

- ne pas annoncer un support RTL actif sans verification bout en bout

## Exemples de prompts

- `Evalue la preparation RTL de ce composant.`

## Critères de validation

- la classification RTL est justifiee
