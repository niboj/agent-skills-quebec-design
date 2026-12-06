# Case à cocher

Source : https://design.quebec.ca/design/composants/formulaire/case-a-cocher

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Groupe d’options
Positionnement et alignement : Aligné à gauche. Les cases à cocher doivent être placées les unes en dessous des autres, et non côte à côte.
À faire
À ne pas faire
Carré de sélection
Dimensions : 24 par 24 px (format par défaut), 16 par 16 px (format compact).
Bouton Afficher/Masquer
Positionnement et alignement : Sous la dernière option visible.
Message d’erreur
Positionnement et alignement : Sous le groupe de cases à cocher ou sous le bouton Afficher/Masquer, si ce dernier est présent. Voir la page « Message d’erreur » pour plus de détails.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Groupe d’options
Plusieurs options peuvent être actives.
Aucune option ne peut être présélectionnée par défaut.
L’option « Autre » fait apparaître un champ texte, visible uniquement lorsque cette option est sélectionnée.
Carré de sélection
Passe de vide à rempli lorsque activé.
Changer d’option ne désactive pas la précédente.
Bouton Afficher/Masquer
En cliquant, les options cachées s’affichent.
Peut se refermer pour cacher les éléments qui sont excédentaires.
Message d’erreur
S’affiche si aucune option n’est sélectionnée.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur le carré ou le libellé pour sélectionner une option.
- Cliquer sur une autre option pour ajouter une sélection.
- Cliquer sur le bouton Afficher/Masquer pour afficher les choix supplémentaires.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Tab : entrer dans le groupe.
- Flèches haut/bas : naviguer entre les options.
- Barre d’espace : sélectionner l’option en focus.
- Entrée : activer le bouton Afficher/Masquer.
- Échap : refermer les options (si applicable).
- En cas d’erreur bloquante, le focus est dirigé vers le message.
<div aria-labelledby="nav-c300107-tab2" class="tab-pane fade" id="nav-c300107-c3"
