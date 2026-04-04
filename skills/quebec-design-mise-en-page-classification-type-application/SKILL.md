---
name: quebec-design-mise-en-page-classification-type-application
description: Utiliser ce skill quand il faut classifier une application Web gouvernementale parmi les types officiels du depot et recommander le le cadre, la navigation et les obligations structurelles associees.
---

# Classificateur de type d'application

## Objectif

Determiner le type d'application officiel le plus approprie avant toute conception de cadre ou de page.

## Quand l'utiliser

- creation d'une nouvelle application ;
- refonte d'une application existante ;
- arbitrage entre portail, application transactionnelle et espace libre-service.

## Entrees attendues

- objectifs du produit ;
- presence ou non d'authentification ;
- nature des parcours ;
- besoins de navigation et de soutien.

## Sorties attendues

- type retenu ;
- justification ;
- cadre recommande ;
- risques de confusion avec un autre type.

## Regles de decision

- privilegier le type qui correspond au parcours dominant ;
- distinguer consultation, orientation, libre-service, transaction et administration ;
- se referer a `documentation/architecture-applicative/types-applications/`.

## Contraintes

- francais par defaut ;
- accessibilite structurelle prise en compte ;
- pas de labels visibles codes en dur.

## Exemple de prompt

`Classifie cette application de suivi de demandes citoyennes avec connexion obligatoire et espace profil.`
