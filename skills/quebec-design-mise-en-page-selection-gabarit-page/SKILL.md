---
name: quebec-design-mise-en-page-selection-gabarit-page
description: Utiliser ce skill quand il faut choisir le gabarit de page approprie selon le besoin fonctionnel, le type d'application et le cadre retenu, puis rappeler les regles structurelles associees.
---

# Selecteur de gabarit de page

## Objectif

Mapper un besoin de page vers un gabarit documente du depot.

## Quand l'utiliser

- definition d'une nouvelle page ;
- revue d'une page existante ;
- alignement d'une maquette ou d'une story.

## Quand l'utiliser

- definition d'une nouvelle page ;
- revue d'une page existante ;
- alignement d'une story ou d'un prototype.

## Entrees attendues

- but de la page ;
- type d'application ;
- cadre courant ;
- contenu principal et actions attendues.

## Sorties attendues

- gabarit recommande ;
- structure minimale ;
- inventaire du chrome de page ;
- exigences i18n et accessibilite ;
- anti-modeles a eviter.

## Workflow

1. Qualifier la page.
- objectif principal ;
- type d'application ;
- niveau de densite du contenu.

2. Inventorier les zones structurelles.
- header PIV ou header applicatif ;
- controle principal de langue ;
- zone d'entree ou hero ;
- navigation thematique ou navigation locale ;
- bandeau footer institutionnel ;
- footer legal ou technique inferieur.

3. Choisir le gabarit.
- s'appuyer sur `documentation/architecture-applicative/pages-particulieres/` ;
- garder la coherence avec le cadre parent ;
- pour une page inspiree de `quebec.ca`, preserver les invariants du shell avant de mapper les composants.
- si la page est traduite de maniere ciblee, reserver un menu de langue contextualise sous le `h1`.

## Regles de decision

S'appuyer sur `documentation/architecture-applicative/pages-particulieres/` et sur la matrice des pages particulieres.

- si la demande vise la page d'accueil ou le look and feel global de `quebec.ca`, utiliser aussi `quebec-design-mise-en-page-shell-quebec-ca` ;
- ne pas reduire le footer complet a un seul composant si le gabarit vise un shell de site informationnel de type `quebec.ca`.
- si la page est reellement traduite, ne pas enfouir le controle de langue principal dans un menu de parametres ou un panneau secondaire ;
- pour un site fr-en complet, garder un lien simple `Francais` ou `English` en header plutot qu'un menu riche ;
- si le sujet principal devient le controle de langue, utiliser aussi `quebec-design-interface-changement-langue`.

## Contraintes

- conserver la coherence avec le cadre parent ;
- garder le francais comme langue par defaut ;
- rappeler les obligations d'accessibilite.

## Exemple de prompt

`Choisis le gabarit pour une page de resultats de recherche dans un portail non authentifie.`
