---
name: quebec-design-navigation-page-authentification
description: Utiliser ce skill quand il faut concevoir des pages d'authentification, d'inscription, de recuperation d'acces et de deconnexion conformes au cadre structurel, a l'accessibilite et a l'internationalisation du depot.
---

# Concepteur de page d'authentification

## Objectif

Structurer les pages d'acces et d'identite.

## Quand l'utiliser

- creation d'une page de connexion ;
- refonte d'un flux d'inscription ;
- harmonisation des parcours de recuperation d'acces.

## Entrees attendues

- type de page ;
- cadre ;
- champs ;
- exigences de securite.

## Sorties attendues

- structure de page ;
- liste des champs ;
- messages et erreurs attendus ;
- points de vigilance accessibilite et i18n.

## Regles de decision

S'appuyer sur les gabarits d'authentification et choisir `CadrePortailPublic` ou `CadreTransactionnel` selon la densite de parcours.

## Contraintes

- langage clair ;
- messages de securite traduits ;
- conservation du contexte linguistique.

## Exemple de prompt

`Concois une page de recuperation d'acces pour un espace libre-service.`
