---
name: quebec-design-mise-en-page-revue-cadre-adaptatif
description: Utiliser ce skill quand il faut examiner un cadre ou une page sur petit ecran pour identifier les ruptures de layout, de priorisation et d'accessibilite.
---

# Reviseur de cadre adaptatif

## Objectif

Verifier la tenue d'un cadre en contexte mobile.

## Quand l'utiliser

- revue responsive d'un cadre ;
- verification d'une maquette mobile ;
- correction d'une regression d'empilement ou de priorisation.

## Entrees attendues

- cadre ou page ;
- largeur cible ;
- navigation ;
- zones prioritaires.

## Sorties attendues

- ruptures de structure ;
- risques de priorisation ;
- recommandations responsive.

## Regles de decision

Verifier d'abord les zones critiques : header, navigation, contenu principal, footer.

## Contraintes

- pas de perte du selecteur de langue ;
- priorite des actions maintenue ;
- double defilement evite.

## Exemple de prompt

`Examine ce cadre admin sur mobile et releve les regressions.`
