# Conceptualisation des outils

Source : https://design.quebec.ca/design/modeles/cartographie/outils/conceptualisation-des-outils

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements du modèle. Les spécifications techniques détaillées sont disponibles dans les trousses de design.
Composition
Cette section documente le positionnement, les dimensions et les espacements des éléments constitutifs du modèle.
Outil principal
Positionnement et alignement : L’outil principal est placé dans le coin supérieur gauche de la carte.
Dimensions : Il reprend le style visuel du bouton principal, au format compact.
Zone d’outils secondaires
Positionnement et alignement : La zone d’outils secondaire est placée dans le coin inférieur gauche de la carte.
Outils de navigation
Positionnement et alignement : Les outils de navigation sont toujours placés dans le coin inférieur droit, juste au-dessus du bouton Légende.
Légende
Positionnement et alignement : Il est placé sous les outils de navigation.
Comportements
Description des interactions possibles avec les éléments du modèle, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Comportement des outils
Les outils présents dans la carte activent l’ouverture du panneau secondaire, dans lequel est présenté le contenu correspondant à l’outil sélectionné. Les outils de navigation font exception : au clic, ils permettent le zoom avant, le zoom arrière ou la géolocalisation.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Survol : changement de couleur ou ajout d’un effet visuel.
- Clic : déclenchement de l’action liée.
- Survol/clic sur un bouton désactivé : aucun effet.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Tab : permet de naviguer jusqu’aux outils.
- Entrée ou barre d’espace : active l’action.
- Un cadre de focus visible doit toujours apparaître pour un outil actif recevant le focus clavier.
<div aria-labelledby="nav-c447550-tab2" class="tab-pane fade" id="nav-c447550-c3"
