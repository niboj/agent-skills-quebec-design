---
name: quebec-design-mise-en-page-selection-cadre-applicatif
description: Utiliser ce skill quand il faut recommander le cadre applicatif de reference a partir du type d'application, de la densite de navigation et des besoins de session, puis rappeler les obligations du header, de la navigation et du footer.
---

# Selecteur de cadre applicatif

## Objectif

Choisir entre `CadreContenuPublic`, `CadrePortailPublic`, `CadrePortailAuthentifie`, `CadreTransactionnel` et `CadreAdministration`.

## Quand l'utiliser

- demarrage d'une application ;
- refonte d'un cadre ;
- ajout d'une nouvelle section structurante.

## Entrees attendues

- type d'application ;
- besoin d'authentification ;
- complexite de navigation ;
- presence d'un menu utilisateur.

## Sorties attendues

- cadre recommande ;
- composition attendue ;
- points de vigilance responsive, i18n et accessibilite.

## Regles de decision

Utiliser la matrice des types d'applications comme source normative.

## Contraintes

- conserver le francais par defaut ;
- ne pas coder de libelles visibles dans le cadre ;
- privilegier un cadre existant avant d'en deriver un nouveau.

## Exemple de prompt

`Quel cadre dois-je utiliser pour un portail d'administration avec navigation laterale et menu utilisateur obligatoire ?`
