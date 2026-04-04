---
name: quebec-design-internationalisation-gouvernance-cles-traduction
description: Utiliser ce skill quand il faut proposer, verifier et gouverner les cles de traduction selon les conventions du depot, en evitant les duplications, les cles instables et les noms non conformes.
---

# i18n Translation Key Governance

## Cas d'utilisation

- revue de nouvelles cles
- refonte de nomenclature
- harmonisation de catalogues

## Entrees attendues

- texte source
- contexte fonctionnel
- namespace cible

## Etapes

1. Identifier le namespace approprie.
2. Proposer une cle stable en notation point.
3. Verifier les collisions possibles.
4. Valider l'alignement avec la terminologie officielle.

## Sortie attendue

- cles proposees
- justification
- cles a deprecier si necessaire

## Regles de qualite

- pas de cle dependante de la langue
- pas de cle basee sur la presentation
- prevoir des cles distinctes pour les labels, aides et etats des controles de langue et de theme
- preferer des messages complets comme `Francais`, `English`, `Theme sombre active`

## Limites

- ne pas multiplier les synonymes pour un meme message partage

## Exemples de prompts

- `Propose une cle pour ce message de formulaire.`
- `Valide ces nouvelles cles i18n.`

## Critères de validation

- la cle est stable, claire et reutilisable
