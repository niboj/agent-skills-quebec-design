# Étiquettes

Source : https://design.quebec.ca/design/composants/navigation/etiquettes

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Cette section documente le positionnement, les dimensions et les espacements des parties constitutives de l’élément.
Étiquettes (au complet)
Positionnement et alignement : Alignement centré verticalement du texte et de l’icône (si présente).
Dimensions : La hauteur et la largeur de l’étiquette sont variables et dépendent de leur libellé (304 px au plus pour l’étiquette de navigation, 332 px pour l’étiquette avec suppression). La hauteur minimale qu’une étiquette doit avoir est de 40 px. La largeur minimale est de 56 px. La hauteur maximale est de 60 px, ce qui correspond à un libellé sur deux lignes, incluant les dégagements (padding).
Groupe d’étiquettes
Espacements : Lorsqu’il y a plusieurs étiquettes les unes à côté des autres, l’espacement horizontal et vertical entre chacune est de 8 px.
Comportements
Le comportement de l’élément, puis les instructions pour interagir avec lui à la souris et au clavier.
Fonctionnel
Fonctionnalités principales et secondaires, mécanismes, actions déclenchées et états possibles.
Étiquette avec suppression
Affiche un filtre actif.
Permet de supprimer le filtre en cliquant sur l’étiquette avec suppression (toute l’étiquette est la zone cliquable : cliquer n’importe où sur l’étiquette la supprime).
Après une suppression, le gabarit ou le modèle qui contient les étiquettes (par exemple le modèle Recherche) gère le focus et l’annonce de la suppression.
Étiquette de navigation
Redirige vers une page précise lorsqu’elle est cliquée.
Interaction
Comment interagir avec l’élément, à la souris ou au clavier.
Souris
Actions possibles à la souris :
- Cliquer sur l’étiquette de navigation pour accéder à une page.
- Cliquer sur l'étiquette avec suppresion pour retirer un filtre.
Clavier
Actions possibles au clavier :
- Tab permet de naviguer entre les étiquettes.
- Entrée active le lien ou supprime le filtre selon le contexte.
- Espace supprime aussi le filtre (étiquette avec suppression).
<div aria-labelledby="nav-c300401-tab2" class="tab-pane fade" id="nav-c300401-c3"
