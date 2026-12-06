# Bannière de gestion des témoins de navigation

Source : https://design.quebec.ca/design/composants/banniere-temoins-navigation

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs de l’interface, avec des informations précises sur son anatomie.
Bannière de gestion des témoins de navigation (complète)
Positionnement et alignement : Le consentement s’affiche dans le bas de l’écran de la fenêtre de navigation. La page en arrière-plan demeure accessible et interactive.
Dimensions : La bannière de gestion des témoins occupe toute la largeur de l’écran.
Titre et contenu
Positionnement et alignement : Au format bureau, le texte est placé à gauche et les boutons à droite. Les deux sections sont centrées verticalement dans la bannière. Au format mobile, le texte est placé au-dessus et les boutons en dessous. Le contenu occupe toute la largeur disponible dans la bannière.
Boutons secondaires et bouton tertiaire
Positionnement et alignement : Au format bureau, les boutons « Accepter les témoins » et « Refuser les témoins » sont sur la même ligne (le bouton pour accepter est en premier). Le bouton « Gérer mes préférences » (s’il est présent) est en dessous de ceux-ci, centré. Au format mobile, les boutons sont placés l’un en dessous de l’autre dans cet ordre : « Accepter les témoins », « Refuser les témoins » et « Gérer mes préférences ». Ils occupent toute la largeur.
Dimensions : Les boutons « Accepter les témoins » et « Refuser les témoins » sont des boutons secondaires compacts alors que le bouton « Gérer mes préférences » est un bouton tertiaire compact.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Bannière de gestion des témoins de navigation (complète)
Lorsque requis, l’information sur la gestion des témoins et sur la politique de confidentialité doit s’afficher dès l’arrivée de l’utilisateur sur le site ou le service en ligne, peu importe sa page d’entrée.
La bannière est persistante tant que l’utilisateur n’a pas interagi avec celle-ci. Les témoins de navigations doivent être désactivés par défaut.
Boutons secondaires et bouton tertiaire
Lorsque l’utilisateur fait l’action d’accepter les témoins, la bannière disparaît et il peut poursuivre sa tâche. Les témoins peuvent alors être activés.
Lorsque l’utilisateur fait l’action de refuser les témoins, la bannière disparaît et il peut poursuivre sa tâche. Les témoins demeurent donc désactivés et ses informations ne seront tout simplement pas collectées.
Lorsque l’utilisateur fait l’action de gérer ses préférences, il accède à une page Web où il peut paramétrer ses préférences quant à la collecte de données en lien avec les témoins de navigation.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur le bouton « Accepter les témoins » pour fermer la bannière et activer les témoins.
- Cliquer sur le bouton « Refuser les témoins » pour fermer la bannière et laisser les témoins désactivés.
- Cliquer sur le bouton « Gérer mes préférences » pour ouvrir la page ou le panneau de configuration des témoins.
- Si disponible, cliquer sur le lien vers la politique de confidentialité pour consulter les informations complètes.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Utiliser la touche Tabulation (Tab) pour naviguer entre les éléments interactifs de la bannière (boutons et liens).
- Appuyer sur Entrée ou Barre d’espace lorsque le focus est sur un bouton pour activer l’action correspondante.
- Utiliser la touche Échap pour fermer la bannière sans accepter les témoins.
<div aria-labelledby="nav-c300004-tab2" class="tab-pane fade" id="nav-c300004-c3"
