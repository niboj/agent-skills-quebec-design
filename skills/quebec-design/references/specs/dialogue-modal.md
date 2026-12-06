# Dialogue modal

Source : https://design.quebec.ca/design/composants/dialogue-modal

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Dialogue modal (complet)
Positionnement et alignement : Le dialogue modal est centré horizontalement et verticalement dans la fenêtre.
Dimensions : La hauteur et la largeur du dialogue modal sont variables en fonction du contenu et du support. La largeur maximum est cependant de 600 px. Toutes les caractéristiques restent les mêmes au format mobile.
Contenu du dialogue modal
Espacements : Pour les espacements et les caractéristiques entre les différents de contenu présents dans le dialogue d’action, consulter les fiches des composants respectifs.
Bouton(s)
Positionnement et alignement : En format bureau, les boutons sont alignés en bas à droite et leur ordre est Tertiaire → Secondaire → Principal. En format mobile, si le libellé d’un bouton d’action est trop long, il est possible de placer les boutons un en dessous de l’autre et leur ordre devient Principal → Secondaire → Tertiaire.
Dimensions : Pour les dimensions et les styles de boutons, consulter la fiche Boutons.
Espacements : Pour les espacements et les caractéristiques entre les boutons, consulter la fiche Boutons.
Fond assombri
Dimensions : Le fond assombri couvre 100 % de la fenêtre et rend la page en arrière‑plan inactive.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Dialogue modal (complet)
Le dialogue demeure affiché jusqu’à ce que l’utilisateur prenne une décision.
Il n’apparaît jamais par défaut. Il est uniquement déclenché par une action de l’utilisateur.
Lorsque le dialogue modal est activé, l’arrière-plan de la page devient plus sombre pour qu’il soit en évidence.
Le dialogue modale peut être fermé de plusieurs façons :
- Bouton de fermeture : cliquer ou taper sur le bouton situé en haut à droite.
- Clavier : utiliser la touche Échap.
- Clic sur l’arrière-plan : cliquer sur la zone grisée en dehors de la feuille permet de la fermer.
Dans le cas d’une action obligatoire, ces options de fermeture ne sont pas offertes : aucun bouton de fermeture ni clic extérieur n’est permis. L’utilisateur doit alors choisir l’une des actions proposées dans le dialogue.
Fond assombri
Le fond assombri rend la page en arrière‑plan inactive.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur l’icône de fermeture « X » pour fermer le dialogue modal.
- Cliquer sur un bouton pour exécuter l’action associée.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Utiliser la touche Échap pour fermer le dialogue modal.
- Naviguer entre les éléments avec la touche Tab et activer un bouton avec Entrée.
<div aria-labelledby="nav-c300087-tab2" class="tab-pane fade" id="nav-c300087-c3"
