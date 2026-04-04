---
name: quebec-design-internationalisation-pseudolocalisation
description: Utiliser ce skill quand il faut activer, utiliser et analyser la pseudo-localisation dans ce depot pour verifier l'allongement des textes, detecter les chaines oubliees et tester la robustesse des interfaces.
---

# i18n Pseudolocalization

## Cas d'utilisation

- verification de textes longs
- detection de chaines non internationalisees
- revue de robustesse UI

## Entrees attendues

- composant ou application cible
- parcours critique

## Etapes

1. Activer le mode pseudo-localisation.
2. Parcourir l'interface.
3. Relever debordements, troncatures et oublis.
4. Proposer les correctifs de mise en page ou de catalogues.

## Sortie attendue

- liste des ecarts
- captures ou references de code
- correctifs proposes

## Regles de qualite

- verifier au moins les boutons, menus, formulaires et tables

## Limites

- la pseudo-localisation ne remplace pas une vraie revue de traduction

## Exemples de prompts

- `Active la pseudo-localisation pour cette page et liste les problemes.`

## Critères de validation

- les chaines oubliees et problemes d'allongement sont identifies
