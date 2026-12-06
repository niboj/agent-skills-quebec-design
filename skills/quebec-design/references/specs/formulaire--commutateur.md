# Commutateur

Source : https://design.quebec.ca/design/composants/formulaire/commutateur

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Commutateur (complet)
Dimensions : Les commutateurs peuvent être configurés pour prendre toute la largeur disponible (limité à 825 px).
Espacements : Un commutateur seul comporte un espacement de 32 px au-dessus et au-dessous du composant. Dans un groupe de commutateurs, le même espacement de 32 px encadre l’ensemble du groupe, tandis qu’un espacement de 24 px sépare chaque commutateur à l’intérieur.
Groupe de commutateurs
Positionnement, alignement et dimensions : Tous les commutateurs d’un groupe partagent les mêmes réglages de largeur et d’alignement, afin que l’ensemble reste uniforme et cohérent visuellement.
Libellé d’option
Positionnement et alignement : Recommandé à gauche, mais peut être placé à droite selon le design, tout en respectant la cohérence du groupe.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Commutateur (complet)
L’option choisie doit prendre effet immédiatement. L’utilisateur ne doit pas avoir à cliquer sur un bouton « Sauvegarder » ou « Appliquer ». Si cela n’est pas possible, il est préférable d’utiliser une case à cocher unique.
Le commutateur est activé lorsque l’élément de contrôle est glissé vers la droite et désactivé lorsqu’il est glissé vers la gauche.
Le commutateur doit être accompagné du texte de remplacement « activé » ou « désactivé », selon son état.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur l’élément de contrôle du commutateur pour alterner entre l’état activé et désactivé.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Utiliser la touche Tab pour naviguer jusqu’au commutateur.
- Utiliser la touche Espace pour basculer l’état du commutateur.
<div aria-labelledby="nav-c300115-tab2" class="tab-pane fade" id="nav-c300115-c3"
