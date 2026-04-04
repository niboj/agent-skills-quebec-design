---
name: quebec-design-internationalisation-revue-accessibilite
description: Utiliser ce skill quand il faut evaluer les impacts d'accessibilite lies a la langue, au changement de langue et aux contenus multilingues, en combinant les exigences i18n et WCAG du depot.
---

# i18n Accessibility Review

## Cas d'utilisation

- revue du changement de langue
- verification des libelles ARIA traduits
- verification des attributs `lang`
- revue des erreurs et aides multilingues

## Entrees attendues

- composant ou page
- langue active
- messages et aides

## Etapes

1. Verifier la langue du document et des segments changes.
2. Verifier les libelles annonces par lecteur d'ecran.
3. Verifier la navigation clavier lors du changement de langue.
4. Verifier que les noms de langues sont affiches dans leur propre langue.
5. Verifier que le changement de langue reste facile a trouver et n'est pas cache inutilement.
6. Verifier que le contexte de navigation est conserve apres bascule.
7. Signaler les risques de comprehension.

## Sortie attendue

- ecarts
- severite
- recommandations

## Regles de qualite

- privilegier la comprehension en francais
- ne pas oublier les textes d'erreur et d'aide
- refuser les sigles seuls `FR` ou `EN` quand ils remplacent un libelle complet
- exiger un focus visible et un libelle explicite pour le controle de langue

## Limites

- un audit final peut exiger une verification manuelle avec lecteur d'ecran

## Exemples de prompts

- `Verifie l'accessibilite linguistique de ce formulaire.`

## Critères de validation

- les impacts d'accessibilite sont explicitement traites
