---
name: quebec-design-i18n-testing
description: Utiliser ce skill quand il faut outiller les tests unitaires et d'integration des composants traduits avec i18next et react-i18next, en couvrant mocks, composants purs et verification multi-langue.
---

# i18n Testing

## Objectif

Definir des patterns de test fiables pour les composants et modules internationalises.

## Quand l'utiliser

- tests de composants traduits ;
- mock de `t()` ;
- verification multi-langue ;
- revue de strategie de test react-i18next.

## Entrees attendues

- type de test ;
- framework de test ;
- composant ou module cible ;
- langues critiques a verifier.

## Sorties attendues

- pattern de test recommande ;
- niveau de mock approprie ;
- assertions de rendu et de comportement ;
- risques de faux positifs ou de couplage excessif.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/guide-developpeurs.md`

2. Qualifier le test.
- composant pur ;
- composant branche au provider ;
- rendu multi-langue ;
- test de fallback.

3. Choisir le pattern.
- mock simple de `t()` ;
- composant pur exporte ;
- provider de test si necessaire.

4. Verifier les risques.
- tests trop couples aux fichiers de traduction ;
- absence de verif langue secondaire ;
- faux sentiment de couverture.

## Regles de decision

- commencer par le composant pur quand c'est suffisant ;
- verifier au moins un cas de rendu secondaire sur les composants critiques ;
- si le besoin est plus large que les tests, utiliser aussi `quebec-design-i18n-react-integration`.

## Exemples de prompt

`Propose les tests react-i18next pour ce composant et un mock propre de t().`

`Definis une strategie de test multi-langue pour cette bibliotheque UI.`
