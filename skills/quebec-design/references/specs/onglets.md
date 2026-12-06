# Onglets

Source : https://design.quebec.ca/design/composants/onglets

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Onglets (complet)
Positionnement et alignement : Les onglets sont toujours placés au-dessus du panneau de contenu auquel ils se rapportent. L’ensemble est sur une seule ligne, avec possibilité de défilement horizontal si le nombre d’onglets dépasse la largeur disponible.
Dimensions : Les onglets (le conteneur et la ligne horizontale) occupent 100 % de la largeur du contenu qu’ils accompagnent.
Onglets actif et inactif
Dimensions : La longueur de chaque onglet est variable selon le texte, sans dépasser 2-3 mots (~15 caractères).
Libellés
Positionnement et alignement : Centrés verticalement et horizontalement dans la hauteur de l’onglet. Toujours placés au-dessus du trait.
Dimensions : Longueur variable selon le texte, sans dépasser 2-3 mots (~15 caractères).
Chevron suivant (ou précédent, à gauche, selon le cas)
Positionnement et alignement : Placé à gauche ou à droite de la barre d’onglets pour permettre le défilement horizontal. L’icône est centrée dans son bouton carré.
Ligne horizontale
Dimensions : La ligne horizontale occupe 100 % de la largeur du contenu qu’elle accompagne.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Onglets (complets)
Les onglets permettent d’afficher différents panneaux de contenu liés, sans recharger la page.
Un seul panneau peut être affiché à la fois.
Le premier onglet est sélectionné par défaut à l’ouverture de la page.
Lorsque le nombre d’onglets dépasse l’espace disponible, des boutons de défilement (chevrons) permettent la navigation horizontale.
Les libellés des onglets ne changent pas dynamiquement et leur ordre reste fixe.
Onglet inactif
L’activation d’un onglet remplace le contenu du panneau visible par celui correspondant.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur un onglet inactif pour l’activer et afficher son panneau de contenu.
- Cliquer sur un bouton « Chevron suivant » ou « Chevron précédent » pour faire défiler la liste d’onglets horizontalement.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Tabulation : Déplacer le focus d’un onglet ou d’un bouton de défilement à l’autre.
- Entrée ou Barre d’espace : Activer l’onglet sélectionné et afficher son panneau.
- Flèche droite : Passer à l’onglet suivant (ou au bouton de défilement si c’est le dernier visible).
- Flèche gauche : Passer à l’onglet précédent (ou au bouton de défilement si c’est le premier visible).
<div aria-labelledby="nav-c300885-tab2" class="tab-pane fade" id="nav-c300885-c3"
