---
name: quebec-design-referentiel-ressources-trousse-developpement
description: Utiliser ce skill quand il faut documenter ou adapter le sujet Trousse de développement du referentiel Quebec.ca avec gabarit, controles et exemple de transposition dans le depot.
---

# Trousse de développement

## Objectif

Produire ou reviser une fiche sur Trousse de développement alignee sur le referentiel du Systeme de design gouvernemental du Quebec.

## Quand l utiliser

- creation d une page de documentation sur Trousse de développement ;
- adaptation d une regle Quebec.ca dans `quebec-design` ;
- revue d un contenu existant pour le rapprocher du referentiel cible.

## Entrees attendues

- contexte du produit ou de la page ;
- public vise ;
- contraintes techniques ou editoriales ;
- ecarts connus avec le referentiel source.

## Sorties attendues

- structure de page ou de composant ;
- liste de controles de conformite ;
- limites de la trousse a rappeler ;
- exemple adapte au contexte local ;
- points ouverts a arbitrer.

## Regles de decision

- reprendre l intention du sujet avant de copier une structure ;
- preferer une adaptation concise et operationnelle ;
- expliciter les ecarts quand le depot ne peut pas suivre le referentiel a l identique.
- rappeler que la trousse fournit d'abord des fondations, composants et modeles, pas toute la composition visuelle d'une page d'accueil reelle.
- ne pas assimiler le footer complet a `qc-piv-footer` seul.
- si la demande vise la fidelite au shell `quebec.ca`, utiliser aussi `quebec-design-mise-en-page-shell-quebec-ca`.
- rappeler que le pattern officiel de changement de langue ne se reduit pas a un composant unique fourni par la trousse.
- dans `quebec-design`, ne pas presenter `GouvLanguageSelector` comme equivalent automatique du pattern public officiel a 2 langues.

## Limites a rappeler

- la trousse ne remplace pas l'inventaire des zones structurelles de page ;
- un bandeau footer institutionnel peut relever d'une composition editoriale distincte du footer legal ou technique ;
- la parite visuelle minimale du footer de type `quebec.ca` reste `bandeau institutionnel + footer inferieur`.
- le changement de langue contextualise peut demander une composition manuelle de liens visible sous le `h1`, meme si le depot expose des primitives ou composants applicatifs pour d'autres contextes.

## Gabarit

- Artefact ou trousse
- Format et emplacement
- Dépendances ou prérequis
- Mode d’intégration
- Compatibilité ou limites
- Exemple d’usage dans un projet

## Exemple de prompt

`Prépare une fiche Trousse de développement alignée sur /quebec/ressources/trousse-developpement avec gabarit, contrôles et exemple adapté au dépôt.`

`Explique ce que la trousse couvre et ne couvre pas pour reproduire la page d'accueil de quebec.ca.`

## Source

- URL de depart: `https://design.quebec.ca/ressources/trousse-developpement`
- URL de controle visuel: `https://www.quebec.ca/`
- route documentaire cible: `/quebec/ressources/trousse-developpement`
