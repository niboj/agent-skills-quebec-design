---
name: quebec-design-internationalisation-revue-composant
description: Utiliser ce skill quand il faut produire une fiche d'evaluation i18n complete pour un composant du systeme de design, couvrant messages, formats, textes longs, pseudo-localisation, accessibilite linguistique et preparation RTL.
---

# i18n Component Review

## Cas d'utilisation

- revue approfondie d'un composant partage
- preparation de fiche de conformite i18n

## Entrees attendues

- nom du composant
- code source
- usages connus

## Etapes

1. Identifier tous les textes et labels.
2. Verifier leur externalisation.
3. Evaluer formats, pluriels, genres et erreurs.
4. Evaluer textes longs, pseudo-localisation et RTL.
5. Evaluer accessibilite linguistique.

## Sortie attendue

- description du composant
- points conformes
- ecarts
- recommandations
- tests manquants

## Regles de qualite

- rester specifique au composant
- ne pas melanger diagnostic technique et contenu produit

## Limites

- la fiche doit rester liee au composant audite

## Exemples de prompts

- `Produis une fiche i18n pour GouvPagination.`

## Critères de validation

- la fiche est actionnable par une equipe de developpement
