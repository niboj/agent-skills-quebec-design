---
name: quebec-design-navigation-verification-parcours-authentification
description: Utiliser ce skill quand il faut evaluer un flux d'authentification, d'inscription, de recuperation d'acces ou de deconnexion sous l'angle structurel, UX, i18n et accessibilite.
---

# Verificateur de parcours d'authentification

## Objectif

Verifier les pages d'acces et les transitions entre elles.

## Quand l'utiliser

- audit d'un flux d'authentification ;
- revue d'une regression d'acces ;
- validation d'un nouveau parcours.

## Entrees attendues

- parcours ;
- pages impliquees ;
- messages ;
- contraintes de session.

## Sorties attendues

- constats ;
- risques ;
- recommandations ;
- pages a revoir.

## Regles de decision

Examiner la suite complete du flux et pas seulement chaque page isolee.

## Contraintes

- messages coherents entre les pages ;
- conservation de la langue ;
- erreurs et confirmations accessibles.

## Exemple de prompt

`Analyse le flux connexion -> recuperation d'acces -> retour connexion.`
