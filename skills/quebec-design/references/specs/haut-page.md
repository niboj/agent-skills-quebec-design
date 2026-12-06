# Haut de page

Source : https://design.quebec.ca/design/composants/haut-page

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Zone cliquable
Positionnement et alignement : Il est positionné dans le coin inférieur droit de l’écran.
Espacements : L’espacement vertical est de 96 px et l’espacement horizontal, de 32 px.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Haut de page (complet)
Le bouton se rend visible uniquement lorsque l’utilisateur défile vers le haut de la page. Ce comportement est le même dans les formats bureau et mobile.
Un clic permet de revenir immédiatement en haut de la page.
Pour des raisons d’accessibilité, s’il est impossible de rendre le bouton atteignable et utilisable à l’aide du clavier, l’attribut aria-hidden="true" doit lui être associé. Cet attribut lui permettra de ne pas être détecté par les outils de synthèse vocale.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur la zone cliquable pour remonter en haut de la page.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Naviguer jusqu’à la zone cliquable à l’aide de la touche Tab (si non masqué par aria-hidden="true").
- Appuyer sur Entrée ou Espace pour activer le retour en haut de la page.
<div aria-labelledby="nav-c300132-tab2" class="tab-pane fade" id="nav-c300132-c3"
