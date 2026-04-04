---
name: quebec-design-i18n-migration-retrofit
description: Utiliser ce skill quand il faut planifier une migration progressive vers i18next et react-i18next dans un site existant, avec reperage des chaines en dur, sequence d'introduction et retrofit par page ou module.
---

# i18n Migration Retrofit

## Objectif

Introduire i18next de maniere incrementale dans un produit existant sans refonte totale.

## Quand l'utiliser

- retrofit d'un site existant ;
- reperage des chaines en dur ;
- migration page par page ou module par module ;
- plan de conversion progressive vers i18next.

## Entrees attendues

- etat actuel du code ;
- dette i18n connue ;
- ordre de priorite produit ;
- contraintes de livraison.

## Sorties attendues

- sequence de migration ;
- priorites de conversion ;
- risques et quick wins ;
- exemples avant/apres.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/architecture-i18n.md`
- `documentation/internationalisation/pipeline-traduction.md`

2. Cartographier l'existant.
- chaines en dur ;
- composants partages ;
- pages critiques ;
- dette de fallback et de formatage.

3. Planifier l'introduction.
- fondation ;
- pages prioritaires ;
- composants partages ;
- automation et tests.

4. Verifier les risques.
- dette melangee ancien/nouveau systeme ;
- regressions de traduction ;
- charge CI ;
- documentation manquante.

## Regles de decision

- migrer par lots fonctionnels ;
- commencer par les zones a plus forte visibilite ou reutilisation ;
- documenter la coexistence temporaire des patterns.

## Exemples de prompt

`Planifie une migration progressive vers i18next pour ce portail existant.`

`Repere les chaines en dur et propose une sequence de conversion page par page.`
