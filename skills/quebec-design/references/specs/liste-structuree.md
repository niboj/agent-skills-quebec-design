# Liste structurée

Source : https://design.quebec.ca/design/composants/liste-structuree

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Titre de la liste structurée
Positionnement et alignement : Le titre est aligné à gauche.
Dimensions : Le titre de la liste structurée a un style spécifique, indépendant de la hiérarchie des autres titres du contenu. Il occupe toute la largeur de la liste structurée.
Espacements : Un espace de 72 px est prévu au-dessus du titre et de 24 px en dessous, assurant une séparation visuelle claire avec les autres éléments de la page.
Liste structurée
Positionnement et alignement : La liste structurée s’aligne à gauche avec le contenu de la page.
Dimensions : Il est recommandé de limiter la largeur des listes structurées pour une meilleure intégration dans l’interface. Une liste structurée occupant toute la largeur de la page peut sembler disproportionnée et rendre la lecture difficile sur une page Web.
Espacements : Un espace de 72 px est prévu en dessous de la liste, assurant une séparation visuelle claire avec les autres éléments de la page.
En-tête
Positionnement et alignement : Les en-têtes sont toujours placés dans le haut de la liste structurée.
Libellé
Positionnement et alignement : Les libellés d’en-tête sont alignés verticalement par le haut et horizontalement à gauche.
Contenu de la cellule
Positionnement et alignement : Les contenus de la cellule sont alignés verticalement par le haut et horizontalement à gauche.
Colonne
Dimensions : La colonne qui contient le texte le plus court doit occuper moins de 50 % de la largeur totale de la liste structurée. Si le texte dépasse cette limite, il doit s’enrouler sur deux lignes ou plus. La colonne qui contient le texte le plus long doit être suffisamment large pour afficher le contenu de manière lisible. Éviter un contenu trop compact ou étendu sur plusieurs lignes afin de préserver la lisibilité.
À faire
À ne pas faire
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Adaptation mobile
Chaque rangée de la liste est transformée en une boîte représentant une entrée, offrant une présentation adaptée et intuitive. Cela évite le défilement horizontal, même si cela entraîne une augmentation du défilement vertical. Cependant, le défilement vertical reste plus naturel et accessible que le défilement horizontal.
Changements visuels dans une liste structurée sans en-tête
Chaque élément, auparavant disposé horizontalement, est désormais présenté verticalement.
Changements visuels dans une liste structurée avec en-tête
Le filet foncé qui séparait l’en-tête de la première ligne dans la liste structurée en format bureau se trouve désormais en haut de la boîte dans la liste structurée en format mobile.
Chaque élément, auparavant disposé horizontalement, est désormais présenté verticalement.
Les libellés d’en-tête sont répétés pour chaque élément. Ceux-ci sont en demi-gras. Il n’y a pas d’espacement sous le libellé.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Aucune interaction par la souris n’est requise.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Utiliser les touches de navigation (flèches haut, bas, gauche, droite) pour parcourir les données.
- Utiliser la touche Tab pour passer d’une cellule ou d’un élément à l’autre, si applicable.
<div aria-labelledby="nav-c377010-tab2" class="tab-pane fade" id="nav-c377010-c3"
