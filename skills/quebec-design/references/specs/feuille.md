# Feuille

Source : https://design.quebec.ca/design/composants/feuille

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Feuille (complète)
Positionnement et alignement : Fixée en bas de l’écran.
Dimensions : La hauteur de la feuille mesure au maximum un tiers de la fenêtre et au minimum 320 px pour garantir un confort de lecture. La feuille doit s’adapter à 100 % de la largeur.
Titre et contenu de la feuille
Alignement et positionnement : Titre et contenu alignés à gauche, selon la grille utilisée.
Dimensions : La largeur maximale du contenu est de 825 px.
Fond assombri
Dimensions : Le fond assombri couvre 100 % de la fenêtre et rend la page en arrière‑plan inactive.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Feuille (complète)
La feuille s’affiche uniquement à la suite d’une action explicite de l’utilisateur, par exemple en cliquant sur l’icône de l’infobulle. Elle ne doit pas apparaître automatiquement au survol ni au chargement de la page.
Lorsqu’elle est affichée, la feuille fonctionne en mode modal :
- Le contenu de la page en arrière-plan est grisé et désactivé afin d’empêcher toute interaction.
- L’utilisateur ne peut interagir qu’avec les éléments présents dans la feuille.
La feuille peut être fermée de plusieurs façons :
- Bouton de fermeture : cliquer ou taper sur le bouton situé en haut à droite.
- Clavier : utiliser la touche Échap.
- Clic sur l’arrière-plan : cliquer sur la zone grisée en dehors de la feuille permet de la fermer.
Pour l’accessibilité :
- À l’ouverture de la feuille, le focus clavier est transféré vers le titre de la feuille si celui-ci existe. Si aucun titre n’est présent, le focus est transféré vers un élément focusable invisible ou vers le container de la feuille marqué avec les paramètres appropriés.
- La navigation dans la feuille doit être contenue dans la feuille tant qu’elle est ouverte (focus trap), afin d’éviter que l’utilisateur perde le contexte.
- À la fermeture, le focus revient automatiquement à l’élément déclencheur (par exemple, l’icône ou le lien ayant ouvert la feuille).
Contenu de la feuille
Lorsque le contenu dépasse la hauteur maximale autorisée, un défilement vertical s’active uniquement dans la feuille. Le défilement de la page en arrière-plan est désactivé, puisque le contenu de fond est grisé et verrouillé pour empêcher toute interaction.
Pour l’accessibilité : le défilement doit être possible au clavier (touches fléchées, page haut/bas) et compatible avec les technologies d’assistance.
Fond assombri
Pour des raisons d’accessibilité, le fond assombri rend la page en arrière‑plan inactive.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur le bouton de fermeture pour fermer la feuille.
- Cliquer sur le contenu pour interagir avec les liens ou les informations supplémentaires.
- Utiliser la molette pour faire défiler le contenu.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Utiliser la touche Échap pour fermer la feuille.
- Utiliser Tab pour naviguer dans les liens et éléments.
- Utiliser les touches fléchées haut/bas ou Page haut/Page bas pour faire défiler le contenu.
- Utiliser Entrée pour activer un lien.
- Focus confiné à la feuille tant qu’elle est ouverte pour maintenir le contexte de l’utilisateur.
<div aria-labelledby="nav-c300095-tab2" class="tab-pane fade" id="nav-c300095-c3"
