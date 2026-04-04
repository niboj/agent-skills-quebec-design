---
name: quebec-design-i18n-fallback-strategy
description: Utiliser ce skill quand il faut definir une strategie de fallback linguistique i18next coherente avec les langues, variantes regionales et regles UX du depot.
---

# Fallback Strategy

## Objectif

Formaliser `fallbackLng` et la resolution linguistique sans affaiblir la priorite du francais dans le contexte Quebec.

## Quand l'utiliser

- definition d'une chaine de repli ;
- ajout de variantes `fr-CA`, `fr`, `en-CA`, `en` ;
- revue d'un fallback ambigu ;
- documentation des consequences UX et metier.

## Entrees attendues

- langues actives ;
- variantes regionales ;
- besoins de repli ;
- consequences metier d'une traduction manquante.

## Sorties attendues

- configuration de fallback recommandee ;
- matrice de repli ;
- risques produit et UX ;
- recommandations de documentation.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/architecture-i18n.md`
- `documentation/langue-et-localisation.md`

2. Qualifier les langues.
- langue canonique ;
- variantes regionales ;
- langues optionnelles ;
- pseudo-localisation si pertinente.

3. Definir le repli.
- cas `fr-CA`
- cas `fr`
- cas `en` ;
- cas sans correspondance exacte.

4. Verifier les impacts.
- parcours plus complet en anglais interdit ;
- messages juridiques et critiques ;
- comportement des tests et audits.

## Regles de decision

- le fallback ne doit pas contourner la priorite du francais ;
- documenter clairement tout repli conditionnel ;
- si le besoin est plus global, utiliser aussi `quebec-design-i18n-foundation`.

## Exemples de prompt

`Definis une strategie fallbackLng pour fr-CA, fr et en dans ce produit.`

`Explique les consequences UX de ce fallback i18next pour une application Quebec.`
