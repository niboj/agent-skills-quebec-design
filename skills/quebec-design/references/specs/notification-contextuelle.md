# Notification contextuelle

Source : https://design.quebec.ca/design/composants/notification-contextuelle

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Notification contextuelle (complète)
Positionnement et alignement : La notification contextuelle apparaît en bas à droite de l’écran sur la version bureau et en bas de l’écran, en pleine largeur, sur un appareil mobile. S’il existe un bouton de retour en haut de page ou tout autre composant fixe au bas de l’écran, la notification contextuelle doit apparaître au-dessus de cet élément avec un espacement de 32 px au format bureau et 16 px au format mobile.
Dimensions : Dans le format bureau, la boîte est d’une largeur de 344 px. Dans le format mobile, la boîte prend toute la largeur, excluant l'espacement sécuritaire de 16 px à gauche, à droite et en bas de l’écran.
Espacements : Il y a un espacement de 32 px à droite et en bas.
À faire
Message transmis par la notification
Positionnement et alignement : à gauche, aligné verticalement au centre de la boîte.
Dimensions : largeur variable selon le nombre de caractères, limitée par la largeur totale du conteneur.
Icône de fermeture (ou libellé d’action)
Positionnement et alignement : à droite du conteneur, aligné verticalement au centre.
Dimensions : largeur minimale pour contenir le libellé, hauteur identique à celle du message.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Notification contextuelle (complète)
Une seule notification peut apparaître à la fois.
La durée de visibilité de la notification devrait être de 3 secondes en moyenne.
La règle suivante peut être appliquée pour mieux évaluer la durée d’affichage : 1 caractère équivaut à 100 millisecondes. Pour un message d’environ 30 mots, la durée est de 3 secondes.
Icône de fermeture
Une icône de fermeture « X » permet à l’utilisateur de fermer la boîte avant la fin du délai si la notification le gêne dans sa tâche.
Un clic déclenche immédiatement la disparition de la notification contextuelle.
Libellé d’action
Un libellé d’action tertiaire disposé à droite offre la possibilité de « Réessayer » ou d’« Annuler » l’action, par exemple.
Ne doit pas ouvrir de menu ou d’action secondaire : une seule action possible.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur l’icône de fermeture « X » pour fermer la notification avant la fin du délai d’affichage.
- Cliquer sur le bouton d’action tertiaire pour exécuter l’action associée (ex. : « Réessayer », « Annuler »).
- Aucun clic sur le corps du message n’est prévu : seule l’interaction avec l’élément interactif est possible.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Utiliser Tab pour naviguer vers l’élément interactif (icône de fermeture ou bouton d’action tertiaire).
- Utiliser Entrée ou Espace pour activer l’élément sélectionné.
- Le message n’est pas sélectionnable ni activable au clavier.
<div aria-labelledby="nav-c300882-tab2" class="tab-pane fade" id="nav-c300882-c3"
