---
name: quebec-design-mise-en-page-conception-interface
description: Utiliser ce skill quand il faut concevoir, revoir et harmoniser une interface complete a partir des cadres applicatifs, des gabarits de pages, des exigences UI, de l'accessibilite et des regles linguistiques du depot.
---

# Conception d'interface

## Objectif

Structurer ou refondre une interface complete sans casser l'architecture existante du projet.

## Quand l'utiliser

- creation d'une nouvelle page ou section majeure ;
- refonte d'une interface existante ;
- harmonisation d'une interface heterogene ;
- revue avant implementation ou avant livraison.

## Entrees attendues

- objectif de la page ou du parcours ;
- type d'application ;
- public vise ;
- contraintes de navigation ;
- contraintes d'accessibilite, de langue et de responsive.

## Sorties attendues

- type d'application recommande ;
- cadre applicatif recommande ;
- gabarit de page recommande ;
- inventaire du chrome de page ;
- structure de contenu ;
- points de vigilance UI, accessibilite et internationalisation ;
- liste des composants a reutiliser.

## Workflow

1. Identifier le contexte.
- qualifier le type d'application ;
- qualifier le gabarit de page ;
- verifier si l'interface est nouvelle ou existante.

2. Charger les references internes utiles.
- `documentation/architecture-applicative/README.md`
- `documentation/architecture-applicative/fondations/header.md`
- `documentation/architecture-applicative/fondations/footer.md`
- `documentation/architecture-applicative/types-applications/site-informationnel.md`
- `documentation/exigences-ui.md`
- `standards/ui-rules.md`
- `standards/accessibility-rules.md`
- `documentation/langue-et-localisation.md`

3. Concevoir la structure.
- choisir le cadre applicatif ;
- organiser header, navigation, contenu principal et footer ;
- inventorier explicitement `header PIV`, `zone d'entree`, `navigation thematique`, `bandeau footer institutionnel` et `footer inferieur` ;
- prioriser l'information ;
- verifier la compatibilite mobile.
- verifier si le header cible releve d'un bandeau PIV avec signature, nom long, zone personnalisable contrainte et recherche extensible.
- pour une demande de fidelite visuelle globale a `quebec.ca`, comparer aussi avec `https://www.quebec.ca/`, pas seulement avec `design.quebec.ca`.

4. Mapper les composants.
- reutiliser `@quebec-design/ui` ;
- privilegier les composants existants avant toute creation.

5. Verifier la conformite.
- structure semantique ;
- navigation clavier ;
- contrastes et focus ;
- labels et messages ;
- textes visibles issus des ressources de traduction.
- si l'interface est hebergee dans Backstage, qualifier explicitement ce qui releve du shell Backstage, d'un `QuebecPageContainer` ou d'un `QuebecGovernmentLayout`.

## Regles de decision

- utiliser d'abord les cadres et gabarits documentes ;
- documenter toute derogation ;
- ne pas introduire de libelles visibles codes en dur dans les composants reutilisables ;
- conserver le francais comme langue par defaut.
- pour un bandeau PIV, ne pas confondre bandeau institutionnel et navigation primaire.
- ne pas assimiler le footer complet de type `quebec.ca` a un composant unique ;
- viser une parite visuelle minimale du footer sous la forme `bandeau institutionnel + footer inferieur`.
- si le shell hote est Backstage, ne pas remplacer globalement sa navigation sans decision explicite ; utiliser alors `quebec-design-backstage-plugin-compatibilite`, `quebec-design-backstage-page-container` ou `quebec-design-backstage-layout-gouvernemental` selon le niveau de controle.

## Contraintes

- pas de dependance technique a un site Web externe dans l'implementation ;
- une reference visuelle externe est permise lorsqu'une demande vise explicitement la fidelite a `quebec.ca` ;
- pas de logique specifique a `qc-*` ou a des assets externes ;
- rester aligne sur les packages et standards internes du depot.

## Exemples de prompt

`Concois l'interface d'un portail authentifie pour le suivi de demandes citoyennes.`

`Revois cette page d'administration et propose une structure conforme au depot.`

`Concois une page d'accueil proche de quebec.ca en distinguant le shell, les zones editoriales et les composants SDG.`
