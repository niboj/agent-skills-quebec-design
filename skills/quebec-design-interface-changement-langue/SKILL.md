---
name: quebec-design-interface-changement-langue
description: Utiliser ce skill quand il faut cadrer, integrer ou auditer un changement de langue visible dans ce depot, avec francais par defaut, matrice de placement claire et distinction entre lien PIV, menu contextualise et preference secondaire.
---

# Changement de langue

## Objectif

Choisir le bon pattern de changement de langue pour une page, un shell ou un parcours bilingue, puis verifier sa visibilite, sa portee reelle et son accessibilite.

## Quand l'utiliser

- ajout d'un controle de langue ;
- revue d'un header, d'une page traduite ou d'un shell bilingue ;
- choix entre lien PIV, menu contextualise ou preference secondaire ;
- audit d'un controle de langue trop cache, trop riche ou trompeur.

## Entrees attendues

- type d'application et cadre ;
- surface reellement traduite ;
- langues actives ;
- emplacement actuel ou vise du controle ;
- contraintes de contenu, d'accessibilite et de responsive.

## Sorties attendues

- pattern recommande ;
- emplacement recommande ;
- structure HTML ou React recommandee ;
- checklist de conformite ;
- anti-modeles a corriger.

## Workflow

1. Charger les references utiles.
- `references/matrice-changement-langue.md`
- `documentation/langue-et-localisation.md`
- `documentation/architecture-applicative/fondations/selecteur-de-langue.md`
- `documentation/architecture-applicative/fondations/header.md`
- `documentation/architecture-applicative/fondations/internationalisation.md`
- `documentation/architecture-applicative/fondations/menu-parametres.md`
- `documentation/internationalisation/guide-developpeurs.md`

2. Qualifier la portee reelle de la traduction.
- site fr-en complet avec bascule globale ;
- page ou section ciblee traduite ;
- contenu diffuse dans plus de 2 langues ;
- preference linguistique secondaire qui ne conditionne pas l'acces au contenu.

3. Appliquer la matrice de placement.
- site fr-en complet : lien `Francais` ou `English` dans le bandeau PIV ou le header documente, avec le francais en premier ;
- page traduite ciblee : menu contextualise visible directement sous le `h1` ;
- plus de 2 langues : liste de liens contextualisee, pas un simple toggle global ;
- preference secondaire : seulement en menu de parametres ou menu utilisateur si elle ne remplace pas le controle principal.

4. Choisir le bon mecanisme.
- pour 2 langues dans un contexte public, preferer une liste de liens visible ;
- ne pas utiliser un `select` comme pattern principal d'un controle public a 2 langues ;
- utiliser des liens et non des boutons pour changer de page ou de version linguistique ;
- si `GouvLanguageSelector` est retenu, documenter pourquoi le contexte justifie un controle secondaire, applicatif ou multilingue.

5. Verifier la mise en oeuvre.
- `html[lang]` aligne sur la langue active ;
- liens de langue avec `lang`, `hreflang` et `aria-current` pour la langue active ;
- titre, metadonnees et libelles visibles reels mis a jour quand la page est localisee ;
- changement de langue sans perte de contexte ;
- clavier, focus visible, wrapping mobile et contraste valides.

## Regles de decision

- le francais reste la langue par defaut et de reference ;
- `Francais` apparait toujours en premier, puis `English` si disponible ;
- les libelles de langue sont ecrits dans leur propre langue ;
- dans le bandeau PIV, rester sur un lien simple `Francais` ou `English`, pas un menu riche ;
- ne pas noyer le seul controle de langue dans un menu de preferences, un panneau d'affichage ou un menu hamburger ;
- ne pas multiplier les controles de langue concurrents sans hierarchie claire ;
- si la question depasse le controle de langue et porte sur toute l'interface fr-en, utiliser aussi `quebec-design-interface-internationalisation-fr-en`.

## Anti-modeles

- dropdown global de langue dans le header ;
- unique controle de langue cache dans les preferences ;
- faux selecteur qui ne traduit qu'une partie de la page sans l'annoncer ;
- bouton ou icone seule la ou un lien visible est attendu.

## Exemple de prompt

`Choisis le bon pattern de changement de langue pour une page publique traduite en francais et en anglais sans cacher l'acces a la traduction.`
