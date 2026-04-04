---
name: quebec-design-interface-internationalisation-fr-en
description: Utiliser ce skill quand il faut concevoir, integrer ou reviser une interface francais-anglais dans ce depot, avec le francais comme langue canonique, en reutilisant @quebec-design/i18n et les regles linguistiques du projet.
---

# Internationalisation fr-en

## Objectif

Concevoir ou revoir une interface francais-anglais alignee sur les regles du depot, avec le francais comme langue par defaut, l'anglais comme variante conditionnelle et un changement de langue accessible, visible et proportionne a la portee reelle de la traduction.

## Quand l'utiliser

- ajout d'un selecteur de langue ;
- implementation d'un parcours bilingue fr-en ;
- revue d'une page ou d'un composant devant supporter le francais et l'anglais ;
- diagnostic d'un changement de langue qui perd le contexte ou casse l'accessibilite.

## Entrees attendues

- contexte d'affaires justifiant ou non l'anglais ;
- application, page ou composant cible ;
- langues actives et routes concernees ;
- contraintes de contenu, d'accessibilite et de responsive.

## Sorties attendues

- strategie fr-en recommandee ;
- points d'integration `@quebec-design/i18n` a utiliser ;
- ecarts de langue, de structure ou d'accessibilite ;
- tests et documentation a mettre a jour.

## Workflow

1. Confirmer le cadre linguistique.
- verifier si l'anglais est reellement autorise ;
- conserver le francais comme source canonique ;
- verifier le type d'application, le cadre et le comportement attendu du selecteur de langue.

2. Charger les references utiles.
- `documentation/langue-et-localisation.md`
- `documentation/internationalisation/architecture-i18n.md`
- `documentation/internationalisation/guide-developpeurs.md`
- `documentation/architecture-applicative/fondations/internationalisation.md`
- `documentation/architecture-applicative/fondations/selecteur-de-langue.md`
- `skills/quebec-design-interface-changement-langue/SKILL.md`
- `packages/i18n/`
- `packages/i18n-core/`

3. Integrer correctement la fondation.
- utiliser `@quebec-design/i18n` pour les types et utilitaires server-safe ;
- utiliser `@quebec-design/i18n/react` pour les hooks et providers React ;
- stocker les libelles visibles dans les messages, pas dans le composant ;
- afficher les noms de langues dans leur propre langue, avec `Francais` en premier puis `English` si disponible ;
- pour un site fr-en complet, garder un lien simple `Francais` ou `English` dans le bandeau PIV ou le header documente ;
- pour une page traduite ciblee, placer le menu de langue visible directement sous le `h1` ;
- ne pas utiliser un `select` comme controle public principal a 2 langues ;
- si `GouvLanguageSelector` est retenu, documenter pourquoi le contexte justifie un controle secondaire, applicatif ou multilingue ;
- conserver la page ou la route equivalente au changement de langue.

4. Verifier les risques.
- aucun parcours plus complet en anglais qu'en francais ;
- aucun libelle visible en anglais par defaut dans le contexte Quebec ;
- `lang` coherent sur le document et les segments de langue ;
- `hreflang` et `aria-current` coherents sur les liens de langue ;
- titre, metadonnees et libelles visibles reellement mis a jour si la page est localisee ;
- interface compatible avec l'allongement des textes ;
- focus, annonces et navigation clavier corrects lors du changement de langue.

5. Finaliser.
- mettre a jour les catalogues, la documentation i18n et les regles structurelles si necessaire ;
- verifier `pnpm audit:i18n` et les tests utiles.

## Regles de decision

- si une interface reste uniquement francophone, ne pas afficher de selecteur de langue ;
- si la cible est une application Backstage, utiliser aussi `quebec-design-backstage-internationalisation` ;
- si le besoin principal porte sur le choix, le placement ou l'audit du controle de langue, utiliser aussi `quebec-design-interface-changement-langue` ;
- si le besoin principal est une revue i18n globale, preferer `quebec-design-internationalisation-audit` ;
- si le besoin principal est un diagnostic d'accessibilite lie a la langue, preferer `quebec-design-internationalisation-revue-accessibilite`.

## Contraintes

- pas d'anglais par defaut sans justification explicite ;
- pas de chaines visibles codees en dur dans les composants reutilisables ;
- conserver la synchronisation entre versions francaise et anglaise.

## Exemples de prompt

`Aide-moi a ajouter un selecteur francais-anglais dans un portail public sans perdre la page courante.`

`Revois cette interface fr-en et liste les ecarts avec les regles linguistiques du depot.`
