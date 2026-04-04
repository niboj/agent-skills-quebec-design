---
name: quebec-design-i18n-plurals-context-formatting
description: Utiliser ce skill quand il faut normaliser les pluriels, les contextes et le formatage i18next pour les nombres, dates, monnaies et variantes de message du depot.
---

# Plurals Context Formatting

## Objectif

Structurer les messages i18next dependants du `count`, du contexte et du formatage regional.

## Quand l'utiliser

- pluriels ;
- variations par statut, genre ou etat ;
- formatage de date, nombre, monnaie ou unite ;
- revue de messages dependants du contexte.

## Entrees attendues

- messages concernes ;
- variables et compteurs ;
- format regional attendu ;
- contexte metier utile.

## Sorties attendues

- patrons de cles ;
- pattern de message recommande ;
- formats regionaux a utiliser ;
- points de vigilance traduction et QA.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/architecture-i18n.md`

2. Qualifier le besoin.
- pluriel simple ;
- cas `_zero` ;
- contexte statut/genre ;
- formatage `Intl`.

3. Structurer les cles.
- cles dependantes de `count` ;
- contexte explicite ;
- pas de duplication inutile.

4. Verifier le rendu.
- francais naturel ;
- format regional coherent ;
- absence de phrase bancale sur les cas `0`, `1` et `n`.

## Regles de decision

- utiliser `count` pour les pluriels ;
- separer le contexte seulement quand la phrase change reellement ;
- reutiliser les formats regionaux du depot.

## Exemples de prompt

`Definis des patrons i18next pour ces pluriels et ces statuts.`

`Aide-moi a formatter montants, dates et unites dans ces messages react-i18next.`
