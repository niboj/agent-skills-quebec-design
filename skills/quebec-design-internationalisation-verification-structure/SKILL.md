---
name: quebec-design-internationalisation-verification-structure
description: Utiliser ce skill quand il faut verifier qu'un cadre, une navigation ou un gabarit de page respecte les regles structurelles d'internationalisation du depot, avec francais par defaut et conservation du contexte.
---

# Verificateur de structure i18n

## Objectif

Detecter les ecarts structurels lies a la langue.

## Quand l'utiliser

- revue d'un cadre ;
- audit d'une navigation bilingue ;
- verification avant livraison.

## Entrees attendues

- cadre ou page ;
- labels visibles ;
- strategie de routes ;
- mecanisme de changement de langue.

## Sorties attendues

- ecarts ;
- gravite ;
- correctifs ;
- documentation a mettre a jour.

## Workflow

1. Qualifier la portee du changement de langue.
- site fr-en complet ;
- page ciblee traduite ;
- plus de 2 langues ;
- preference secondaire uniquement.

2. Verifier le placement attendu.
- lien simple `Francais` ou `English` dans le header ou le bandeau PIV pour un site fr-en complet ;
- menu contextualise sous le `h1` pour une page traduite ;
- pas de controle principal cache dans un menu de parametres ou de preferences.

3. Verifier le balisage et les retours visuels.
- `html[lang]` coherent ;
- liens avec `lang`, `hreflang` et `aria-current` ;
- focus visible, navigation clavier et wrapping mobile corrects ;
- titre, metadonnees et libelles visibles mis a jour si la page est localisee.

## Regles de decision

Verifier le selecteur de langue, les routes localisees, les labels de navigation et la conservation du contexte.

- pour un controle public principal a 2 langues, signaler un `select` comme ecart ;
- signaler tout controle de langue unique noye dans les preferences ;
- signaler tout faux selecteur qui ne traduit qu'une partie de la page sans l'annoncer.

## Contraintes

- le francais reste la reference ;
- le francais apparait en premier puis `English` si disponible ;
- aucune chaine visible codée en dur ;
- prendre en compte l'accessibilite linguistique.

## Exemple de prompt

`Audite la structure i18n de ce cadre de portail authentifie.`
