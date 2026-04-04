---
name: quebec-design-i18n-language-detection-and-switcher
description: Utiliser ce skill quand il faut normaliser la detection de langue, la persistance du choix utilisateur et le composant de changement de langue pour une implementation i18next dans le contexte Quebec du depot.
---

# Language Detection and Switcher

## Objectif

Definir une detection de langue et un controle de changement de langue compatibles avec i18next et les regles d'accessibilite du depot.

## Quand l'utiliser

- ajout d'un detecteur de langue ;
- creation d'un changement de langue ;
- persistance de la preference utilisateur ;
- revue d'un parcours linguistique i18next.

## Entrees attendues

- langues supportees ;
- contexte public ou applicatif ;
- sources de detection possibles ;
- emplacement envisage du controle de langue.

## Sorties attendues

- strategie de detection ;
- regles de persistance ;
- pattern de controle de langue ;
- risques UX et accessibilite.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/langue-et-localisation.md`
- `skills/quebec-design-interface-changement-langue/SKILL.md`

2. Choisir les sources.
- preference explicite ;
- URL ;
- stockage ;
- entete HTTP si pertinent.

3. Concevoir le switcher.
- noms de langue dans leur propre langue ;
- contexte conserve ;
- accessibilite clavier et focus ;
- pas de controle cache sans justification.

4. Verifier la gouvernance Quebec.
- francais par defaut ;
- pas d'anglais deduit par defaut du navigateur ;
- route equivalente preservee.

## Regles de decision

- la preference explicite de l'utilisateur prime ;
- pour un controle visible, reutiliser d'abord les regles structurelles du depot ;
- si le besoin est d'abord UI, utiliser aussi `quebec-design-interface-internationalisation-fr-en`.

## Exemples de prompt

`Definis la detection de langue i18next et un switcher accessible pour cette application.`

`Diagnostique ce changement de langue qui perd le contexte apres un switch.`
