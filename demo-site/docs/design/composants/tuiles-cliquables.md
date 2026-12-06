# Tuiles cliquables

Les tuiles cliquables sont des éléments de navigation mis en évidence.

## Variantes disponibles

Deux variantes sont offertes pour s'adapter à l'importance de l'information à mettre en valeur :

- **Tuile standard** : contient un texte descriptif sous le titre de tuile.
- **Tuile simple** : ne contient pas de texte descriptif sous le titre de tuile.

De plus, une icône facultative peut être ajoutée.

## Quand l'utiliser

Le composant est conçu pour mettre en valeur certains éléments de navigation importants dans une page. Il facilite le repérage visuel, notamment en début de parcours utilisateur. Il peut exceptionnellement servir de navigation principale dans un contexte où le nombre de tuiles cliquables est limité (entre deux et six).

Sur le site Québec.ca, les tuiles sont utilisées uniquement dans les pages de campagne. Voir les orientations sur les éléments autorisés pour un rappel de campagne.

## Quand ne pas l'utiliser

Il n'est pas autorisé d'utiliser les tuiles cliquables uniquement pour styliser la navigation avec des icônes, car il peut être difficile de trouver des icônes vraiment appropriées et efficaces. Pour les considérations liées à l'usage des icônes (pertinence, clarté, accessibilité), consulter la page Iconographie.

La tuile cliquable est exclusivement destinée à la navigation. Elle ne doit pas être utilisée pour intégrer des images, des boutons ou d'autres éléments interactifs comme des champs de formulaire, puisque toute la surface de la tuile est déjà cliquable. Ajouter d'autres éléments cliquables causerait des conflits d'interaction.

Toute la surface de la tuile constitue une zone interactive. Cela signifie que l'ensemble des éléments visibles (titre, texte descriptif, icône, flèche) sont intégrés dans un même lien. Il ne doit donc pas y avoir d'autres éléments cliquables à l'intérieur. Si tel était le besoin, il est préférable d'opter pour un autre composant ou de structurer l'information à l'aide d'encadrés et d'un assemblage de bases et de composants.

## Anatomie

- Icône (facultative)
- Titre de tuile
- Texte descriptif (absent dans la tuile simple)
- Flèche
- Zone cliquable

## Contenus

### Groupe de tuiles cliquables

Il est recommandé d'utiliser un seul groupe de tuiles par page et de les positionner sur un fond coloré pour renforcer leur impact visuel.

Un titre de tuile et un texte descriptif doivent toujours se trouver au-dessus des tuiles cliquables, dans le conteneur du groupe de tuiles, sauf lorsque les tuiles servent de navigation principale. Dans ce cas, le groupe est positionné plus haut dans la page et aucun contenu ne le précède.

### Icône (facultative)

Les tuiles peuvent contenir une icône facultative permettant d'illustrer le sujet du contenu. Celle-ci doit respecter le style graphique du système de design et s'intégrer harmonieusement au reste du contenu. L'utilisation d'une icône doit être justifiée par sa pertinence. Voir les principes d'accessibilité et les recommandations sur l'usage des icônes dans la section Iconographie.

### Tuiles cliquables (complètes)

Le type de contenu d'une tuile est limité aux éléments décrits ci-dessous. Il n'est pas possible d'y insérer une image autre que l'icône prévue pour représenter la nature du contenu. De plus, aucun autre composant n'est permis, tels que les boutons ou des éléments de formulaires.

La tuile standard contient :

- Un titre de tuile (maximum 45 caractères)
- Un texte descriptif (entre 80 et 140 caractères pour assurer une bonne lisibilité et un bon équilibre visuel)
- Une flèche de navigation (au survol ou persistante en mobile)
- Une icône facultative en lien avec le contenu

La tuile simple contient :

- Un titre de tuile (maximum 45 caractères)
- Une flèche de navigation (au survol ou persistante en mobile)
- Une icône facultative en lien avec le contenu

## Composition

### Tuiles cliquables (complètes)

- **Positionnement et alignement** : la flèche est positionnée dans le coin inférieur droit.
- **Dimensions** : au format bureau, leur largeur est contenue dans une grille de 3 ou 4 colonnes et leur hauteur est adaptée au contenu, mais toutes les tuiles d'une même rangée doivent avoir la même hauteur. Au format mobile, la largeur est pleine et la hauteur est adaptée au contenu.
- **Espacements** : l'espacement entre les tuiles dans le format bureau est de 32 px verticalement. L'espace horizontal s'ajuste selon la grille utilisée. Pour les tuiles dans le format mobile, l'espacement vertical entre elles est de 24 px.

### Titre de tuile

Dans la tuile simple sans icône, le titre de tuile est centré autant verticalement qu'horizontalement, sauf en format mobile où il reste aligné à gauche. Dans la tuile simple avec icône, l'icône est positionnée au-dessus du titre de tuile et les deux sont centrés verticalement. Dans ce cas, l'alignement horizontal de l'icône et du titre de tuile est fait par le haut.

## Comportements

### Fonctionnel

**Tuiles cliquables (complètes)** : au survol, la flèche apparaît (au format bureau, car la flèche est toujours visible en format mobile). Au clic, la navigation se fait vers la page cible.

## Interaction

### Souris

- Survol de la tuile : flèche visible
- Clic sur la tuile : activation du lien

### Clavier

- Touche Tab : mise au focus de la tuile
- Entrée ou Espace : activation du lien

## Mises à jour

- 16 septembre 2026 — Remplacement des icônes Linearicons par les icônes Material Symbols
- 14 août 2025 — Simplification et standardisation de la structure de la fiche
- 18 août 2022 — Mise en ligne de la fiche

Dernière mise à jour : 19 novembre 2026
