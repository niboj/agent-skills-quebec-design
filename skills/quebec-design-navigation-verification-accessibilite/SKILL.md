---
name: quebec-design-navigation-verification-accessibilite
description: Utiliser ce skill quand il faut evaluer une navigation principale, secondaire, laterale ou un fil d'Ariane sous l'angle accessibilite, orientation et etat actif.
---

# Verificateur d'accessibilite de la navigation

## Objectif

Detecter les ecarts de navigation et d'accessibilite structurelle.

## Quand l'utiliser

- revue d'un menu principal ;
- audit d'une navigation laterale ;
- verification d'onglets ou fil d'Ariane.

## Entrees attendues

- type de navigation ;
- cadre ;
- etats actifs ;
- comportement mobile.

## Sorties attendues

- ecarts clavier ;
- ecarts landmarks ;
- recommandations de correction.

## Regles de decision

Verifier l'etat actif, la profondeur, la lisibilite des labels et le comportement mobile.

Verifier en plus, pour un menu principal public :

- l'absence de menu hamburger ;
- l'ouverture clavier des sous-menus ;
- la visibilite du soulignement et du focus ;
- la coherence entre l'element `Plus`, les sous-menus et la navigation mobile sur deux rangees si necessaire.

## Contraintes

- menu et onglets operables au clavier ;
- annonces claires pour lecteur d'ecran ;
- coherence entre navigation primaire et secondaire.
- sous-menus masques par defaut et reveals sans pieger le focus ;
- icones utilitaires jamais depourvues d'un nom accessible.

## Exemple de prompt

`Analyse l'accessibilite de cette navigation laterale d'administration.`
