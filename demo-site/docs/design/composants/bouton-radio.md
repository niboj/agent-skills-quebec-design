# Bouton radio

Le bouton radio permet à l’utilisateur de choisir une seule option dans une liste.

## Variantes disponibles

Le composant offre deux variantes selon les contraintes d’espace de l’interface :

- Format par défaut
- Format compact

## Quand l’utiliser

Utiliser le bouton radio lorsqu’un seul choix est possible parmi un ensemble limité d’options (généralement entre 2 et 12).

Il est préférable à la liste déroulante lorsque le nombre d’options est faible, car toutes les possibilités sont visibles d’un seul coup d’œil.

Indications pour choisir le bon composant selon le nombre d’options :

- Pour 2 à 5-7 options : afficher toutes les options.
- Pour 5-7 à 10-12 options : afficher un sous-ensemble (5-7), avec un bouton Afficher/Masquer pour afficher le reste.
- Au-delà de 10-12 options : utiliser une liste déroulante.

**Format par défaut** : utiliser dans la majorité des cas, lorsque l’espace disponible permet un affichage confortable.

**Format compact** : utiliser dans les interfaces denses ou en contexte de formulaire très serré, où l’espace horizontal ou vertical est restreint.

## Quand ne pas l’utiliser

- Si plus de 12 options sont nécessaires : utiliser une liste déroulante.
- Si les options sont longues et bien connues du public cible (utiliser une liste déroulante avec boîte combinée).
- Si plusieurs réponses sont permises (utiliser le composant Case à cocher).

## Anatomie

- Libellé du groupe
- Groupe d’options
- Cercle de sélection
- Libellé d’option
- Bouton Afficher/Masquer

## Contenus

### Libellé du groupe

- Doit être clair et précis. Il explique à l’utilisateur ce qu’il doit choisir.
- Ajouter une astérisque si le champ est obligatoire. Voir la fiche Indicateur de champ obligatoire.

### Groupe d’options

- Comporte un minimum de deux options.
- Jusqu’à 5-7 options, toutes sont affichées. Au-delà, un bouton Afficher/Masquer permet d’afficher les choix restants.
- Les options doivent être présentées dans un ordre logique, en mettant les plus probables en premier.
- Les choix comme « Aucune de ces réponses », « Je ne sais pas » ou « Autre » sont à placer en dernier.

### Libellé d’option

- Le texte doit être court, compréhensible et autonome.

### Bouton Afficher/Masquer

- Ce lien apparaît automatiquement lorsque le nombre d’options affichables dépasse le seuil de 5-7. Il permet d’afficher ou masquer les options supplémentaires.

### Gestion des erreurs

- Un message d’erreur s’affiche sous le groupe si aucune option n’est sélectionnée à la validation. Le message doit être explicite, par exemple : « Vous devez sélectionner une option pour continuer ».

## Composition

### Groupe d’options

- **Positionnement et alignement** : aligné à gauche. Les boutons radio doivent être placés les uns en dessous des autres, et non côte à côte.

### Cercle de sélection

- **Dimensions** : 24 par 24 px (format par défaut), 16 par 16 px (format compact).

### Bouton Afficher/Masquer

- **Positionnement et alignement** : sous la dernière option visible.

### Message d’erreur

- **Positionnement et alignement** : sous le groupe de boutons radio ou sous le bouton Afficher/Masquer, si ce dernier est présent. Voir la page « Message d’erreur » pour plus de détails.

## Comportements

### Groupe d’options

- Une seule option peut être active.
- Aucune option ne peut être présélectionnée par défaut.
- L’option « Autre » fait apparaître un champ texte, visible uniquement lorsque cette option est sélectionnée.

### Cercle de sélection

- Passe de vide à rempli lorsque activé.
- Changer d’option désactive la précédente.

### Bouton Afficher/Masquer

- En cliquant, les options cachées s’affichent.
- Peut se refermer pour cacher les éléments qui sont excédentaires.

### Message d’erreur

- S’affiche si aucune option n’est sélectionnée.

## Interaction

### Souris

- Cliquer sur le cercle ou le libellé pour sélectionner une option.
- Cliquer sur une autre option pour changer la sélection.
- Cliquer sur le bouton Afficher/Masquer pour afficher les choix supplémentaires.

### Clavier

- **Tab** : entrer dans le groupe.
- **Flèches haut/bas** : naviguer entre les options.
- **Barre d’espace** : sélectionner l’option en focus.
- **Entrée** : activer le bouton Afficher/Masquer.
- **Échap** : refermer les options (si applicable).
- En cas d’erreur bloquante, le focus est dirigé vers le message.

## Mises à jour

**Suivi des changements passés**

| Date | Description |
| --- | --- |
| 14 août 2025 | Simplification et standardisation de la structure de la fiche |
| 17 novembre 2022 | Ajout des spécifications des formats par défaut et compact |
| 16 juin 2022 | Modification de la section Informations techniques |
| 31 août 2020 | Mise en ligne de la fiche |

Dernière mise à jour : 19 novembre 2026
