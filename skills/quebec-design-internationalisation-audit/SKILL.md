---
name: quebec-design-internationalisation-audit
description: Utiliser ce skill quand il faut auditer un composant, une page ou un module pour detecter les lacunes d'internationalisation, evaluer les risques et proposer des correctifs alignes sur la fondation i18n du depot. Utiliser ce skill pour toute revue i18n, verification de cles, detection de libelles en dur, validation des fallbacks, pseudo-localisation ou preparation RTL.
---

# i18n Audit

## Cas d'utilisation

- revue de composant React
- revue de page ou de parcours
- verification des messages, formats, pluralisation et genres
- verification du changement de langue, de la pseudo-localisation et du support RTL

## Entrees attendues

- code React, TypeScript, HTML ou CSS
- fichiers de messages
- captures, si disponibles
- contexte d'usage du composant

## Etapes

1. Identifier les textes visibles, les libelles ARIA et les formats.
2. Verifier s'ils viennent du catalogue i18n.
3. Controler detection, fallback, preference utilisateur et support URL si pertinent.
4. Evaluer textes longs, pseudo-localisation et preparation RTL.
5. Evaluer l'accessibilite linguistique.
6. Produire un rapport priorise.

## Sortie attendue

- constats
- risques
- recommandations
- correctifs proposes
- tests manquants

## Regles de qualite

- privilegier le francais comme source canonique
- signaler toute chaine visible codée en dur
- distinguer blocages, risques et ameliorations

## Limites

- ne pas conclure a une conformite complete sans verification des catalogues et des tests

## Exemples de prompts

- `Audite ce composant et verifie sa conformite i18n.`
- `Analyse cette page et liste les ecarts de localisation.`

## Critères de validation

- les problemes sont localises precisement
- les recommandations sont applicables dans ce depot
