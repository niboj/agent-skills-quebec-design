---
name: quebec-design-navigation-menu-parametres
description: Utiliser ce skill quand il faut concevoir un menu de parametres pour preferences utilisateur, notamment le theme, en l'alignant sur les fondations du depot, l'accessibilite et l'internationalisation.
---

# Menu de parametres

## Objectif

Structurer un menu de parametres distinct de la navigation principale et du menu utilisateur.

## Quand l utiliser

- ajout d'un point d'entree pour le theme ;
- regroupement de preferences utilisateur ;
- conception d'une zone utilitaire ou d'une page de parametres.

## Entrees attendues

- type d'application ;
- cadre ;
- preferences a exposer ;
- contraintes de langue, d'accessibilite et de responsive.

## Sorties attendues

- structure du menu ou de la page ;
- liste des preferences autorisees ;
- comportement attendu pour la preference de theme ;
- composants a reutiliser ;
- points de vigilance d'integration.

## Workflow

1. Qualifier le point d'entree.
- menu utilitaire dans la navigation principale ;
- page de parametres dediee ;
- presence d'un acces rapide deja existant.

2. Charger les references utiles.
- `documentation/architecture-applicative/fondations/menu-parametres.md`
- `documentation/architecture-applicative/fondations/selecteur-de-langue.md`
- `documentation/themes/README.md`
- `documentation/themes/themes-disponibles.md`
- `documentation/themes/accessibilite-et-contrastes.md`
- `skills/quebec-design-referentiel-design-bases-theme-sombre/SKILL.md`

3. Definir la preference de theme.
- suivre par defaut la preference du systeme ;
- permettre une surcharge explicite par l'utilisateur ;
- exposer le choix via un libelle comprehensible et un etat courant explicite ;
- appliquer le theme choisi a toute l'interface concernee sans melanger clair et sombre.

## Regles de decision

- utiliser le menu de parametres pour les preferences reversibles, pas pour la navigation ;
- inclure la preference de theme lorsqu'elle est offerte ;
- distinguer menu de parametres, menu utilisateur et selecteur de langue principal ;
- utiliser `GouvThemeSwitcher` et `@quebec-design/themes` quand un controle de theme est requis.
- presenter le theme sombre comme une preference de confort optionnelle, pas comme un remplacement du theme `high-contrast` ;
- privilegier un acces via une icone utilitaire ou une page de parametres dediee plutot qu'un detournement du menu principal ;
- conserver l'option `system` ou equivalente quand le depot suit la preference du systeme.
- ne pas utiliser le menu de parametres comme seul point d'entree d'un contenu traduit ;
- une preference de langue secondaire n'est acceptable ici que si le controle principal de langue est deja visible ailleurs.

## Checklist

- entree du menu nommee explicitement ;
- etat d'ouverture annonce ;
- controle de theme avec libelle, aide et etat courant compréhensible ;
- option automatique ou systeme disponible si l'application suit `prefers-color-scheme` ;
- preference de theme synchronisee avec la valeur stockee ;
- theme applique a toute l'interface, sans ilots clairs et sombres melanges ;
- aucun libelle visible code en dur ;
- persistance sans perte de contexte ;
- aucun controle de langue essentiel cache dans le menu.

## Exemple de prompt

`Concois un menu de parametres pour un portail authentifie avec theme, densite et preferences d'affichage.`

`Aide-moi a exposer un choix de theme dans un menu de parametres en respectant la preference systeme et sans melanger theme clair et theme sombre.`
