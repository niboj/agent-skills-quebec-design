---
name: quebec-design-internationalisation-redaction-documentation
description: Utiliser ce skill quand il faut generer ou mettre a jour la documentation d'internationalisation du depot, en francais, avec un style institutionnel et en couvrant architecture, conventions, impacts developpeurs, impacts traducteurs et impacts produit.
---

# i18n Doc Writer

## Cas d'utilisation

- creation de guide i18n
- mise a jour de conventions de cles
- documentation de pseudo-localisation, RTL ou accessibilite linguistique

## Entrees attendues

- changement technique
- fichiers concernes
- public cible

## Etapes

1. Identifier l'impact du changement.
2. Mettre a jour la page i18n pertinente.
3. Ajouter exemples, decisions et impacts.
4. Verifier qu'aucun chemin local ou URL locale ne reste dans la doc.

## Sortie attendue

- documentation prete a utiliser
- liens internes coherents

## Regles de qualite

- francais clair
- ton sobre
- pas d'anglicismes inutiles

## Limites

- ne pas decrire un fonctionnement non implemente comme deja livre

## Exemples de prompts

- `Mets a jour la documentation i18n apres ce changement.`
- `Rédige la page de pseudo-localisation pour ce depot.`

## Critères de validation

- la documentation est alignée sur le code reel
