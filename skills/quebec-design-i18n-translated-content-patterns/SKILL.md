---
name: quebec-design-i18n-translated-content-patterns
description: Utiliser ce skill quand il faut encadrer la traduction du contenu simple et riche avec i18next et react-i18next, en distinguant `t()` et `Trans` et en couvrant libelles, aides, erreurs et messages d'interface.
---

# Translated Content Patterns

## Objectif

Choisir le bon pattern de traduction pour du contenu simple, enrichi ou complet.

## Quand l'utiliser

- traduction de libelles et textes simples ;
- phrases contenant des liens ou du balisage ;
- messages d'erreur, aides, alertes et textes d'interface ;
- revue des contenus envoyes aux traducteurs.

## Entrees attendues

- nature du contenu ;
- composants ou balisage inclus ;
- ton attendu ;
- contraintes d'accessibilite et de traduction.

## Sorties attendues

- pattern recommande : `t()` ou `Trans` ;
- exemples de structure de message ;
- points de vigilance pour les traducteurs ;
- decisions de contenu a documenter.

## Workflow

1. Identifier le contenu.
- texte simple ;
- phrase enrichie ;
- message dynamique ;
- aide ou erreur.

2. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/langue-et-localisation.md`

3. Choisir le pattern.
- `t()` pour la majorite des textes ;
- `Trans` pour les phrases contenant des composants React ;
- pas de concatentation manuelle de morceaux de phrase.

4. Verifier la qualite.
- phrase complete traduisible ;
- pas de markup inutile ;
- lisibilite pour les traducteurs ;
- accessibilite du contenu enrichi.

## Regles de decision

- preferer `t()` par defaut ;
- reserver `Trans` aux cas qui en ont reellement besoin ;
- ne pas enfermer le texte dans la structure JSX quand une phrase complete doit rester traduisible.

## Exemples de prompt

`Aide-moi a choisir entre t() et Trans pour ce message d'interface.`

`Propose des patterns de traduction pour des erreurs, aides et libelles avec react-i18next.`
