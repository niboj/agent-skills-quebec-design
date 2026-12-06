# Boutons

Source : https://design.quebec.ca/design/composants/boutons

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Boutons (complets)
Positionnement et alignement : En format bureau, les boutons regroupés sont disposés côte à côte. En format mobile, ils peuvent aussi être disposés côte à côte si l’espace le permet, sinon ils peuvent être placés un en dessous de l’autre. Dans un formulaire, les boutons sont alignés en bas à gauche et leur ordre est selon le contexte utilisateur (ex. : Principal → Secondaire → Tertiaire). Dans un dialogue modal, suivent un ordre particulier ; consulter la fiche pour les indications.
Dimensions : En format bureau, la largeur des boutons est déterminée par le libellé, jusqu’à un maximum de 360 px. En format mobile, ils peuvent occuper toute la largeur de l’écran. La hauteur dépend du format choisi, c’est-à-dire format Standard (56 px) ou format Compact (40 px).
Espacements : L’espacement entre les boutons varie selon leur disposition et leur format. En disposition horizontale, il est de 32 px pour le format Standard et de 24 px pour le format Compact. En disposition verticale, il est de 24 px pour le format Standard et de 16 px pour le format Compact.
Icône
Positionnement et alignement : Alignée à gauche du libellé (ou à droite pour « Suivant » ou lien externe).
Styles
Cette section présente les styles disponibles et documentés pour le composant.
Coins rectangulaires ou arrondis
Deux styles de coins sont disponibles :
- Rectangulaire : les quatre coins arrondis à 0 px)
- Arrondi : les quatre coins arrondis à 4 px)
Tous les autres arrondis sont interdits.
Lorsqu’un style est choisi, il doit être appliqué pour l’ensemble des boutons du site Web ou de l’application.
Sur arrière-plan foncé
Pour les boutons placés sur un fond sombre, utiliser les styles du Thème sombre.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Boutons (complets)
Le bouton exécute une action dès qu’il est activé. Son apparence doit refléter son état (normal, survolé, cliqué ou désactivé) pour guider l’utilisateur. Il doit être visible, accessible et réactif.
Bouton d’avertissement
Devrait être suivi d’une confirmation en utilisant un dialogue modal, par exemple.
Boutons inactifs
À éviter. Il n’informe pas l’utilisateur sur l’action attendue.
D’autres approches sont recommandées :
- Laisser le bouton actif avec un message d’erreur clair.
- Rendre le bouton actif seulement lorsque la condition est remplie.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Clic : déclenche l’action.
- Survol : état :hover visible.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Tab : navigation.
- Entrée ou Espace : activation du bouton.
<div aria-labelledby="nav-c300012-tab2" class="tab-pane fade" id="nav-c300012-c3"
