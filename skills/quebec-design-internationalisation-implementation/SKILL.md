---
name: quebec-design-internationalisation-implementation
description: Utiliser ce skill quand il faut guider l'implementation technique d'un composant ou d'un module compatible i18n dans ce depot, en reutilisant @quebec-design/i18n, les catalogues de messages, les formats regionaux et les conventions linguistiques du systeme de design.
---

# i18n Implementation

## Cas d'utilisation

- creation de composant internationalisable
- branchement a `@quebec-design/i18n`
- ajout de messages et de formats
- adaptation des composants aux textes longs et a la pseudo-localisation

## Entrees attendues

- composant cible
- besoins UX
- langues a supporter
- contraintes d'accessibilite

## Etapes

1. Rechercher s'il existe deja une cle ou un message equivalent.
2. Ajouter les cles `fr-CA` puis `en-CA`.
3. Utiliser `t()` et les helpers de format.
4. Eviter les largeurs fixes et prevoir l'allongement du texte.
5. Pour un selecteur de langue, afficher les noms de langues dans leur propre langue.
6. Pour les controles de theme, exposer un etat clair et traduisible.
7. Conserver la page ou le contexte apres changement de langue.
8. Ajouter les tests i18n associes.
9. Si le module est heberge dans Backstage, utiliser `createTranslationRef`, `TranslationBlueprint` ou `createTranslationResource` selon le perimetre, avec `quebec-design-backstage-internationalisation`.

## Sortie attendue

- code modifie
- cles ajoutees
- tests
- documentation a mettre a jour

## Regles de qualite

- aucun libelle visible codé en dur dans le composant partage
- francais par defaut
- respect du terme `Conseiller en architecture`
- prise en compte de `prefers-color-scheme` quand un theme est propose

## Limites

- ne pas introduire une deuxieme solution i18n parallele

## Exemples de prompts

- `Implante ce composant avec @quebec-design/i18n.`
- `Ajoute la gestion des pluriels et des formats a ce module.`

## Critères de validation

- le code compile
- les messages existent dans les langues actives
