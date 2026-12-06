# Indicateur d’étapes

Source : https://design.quebec.ca/design/modeles/indicateur-etapes

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Indicateur d’étapes (complet)
Positionnement et alignement : Placé en haut de page, en dessous du titre principal. Alignement à gauche pour les libellés.
Dimensions : Occupe la même largeur que le formulaire qu’il accompagne. Largeur maximale de 825 px.
Espacements : Espacement vertical minimal de 24 px au-dessus et en dessous.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Informations d’avancement
L’information d’avancement doit être générée dynamiquement à partir du nombre total d’étapes et mis à jour en temps réel. Pour l’accessibilité, il est recommandé d’inclure l’attribut aria-live="polite" afin que les lecteurs d’écran annoncent la progression sans interrompre la navigation.
Lien d’affichage/masquage des étapes
Lorsque l’indicateur est déplié, toutes les étapes sont visibles. Lorsqu’il est replié, seule l’étape en cours est affichée, accompagnée du lien « Voir les étapes » avec un chevron (haut ou bas).
Liste des étapes et sous-étapes
Le niveau d’interaction du composant dépend de la façon dont l’utilisateur peut se déplacer entre les étapes. Il existe trois types de navigation :
- Navigation guidée, sans possibilité de retour (parcours verrouillé) : L’utilisateur suit le processus étape par étape, sans pouvoir revenir en arrière ni sauter d’étape. L’indicateur est alors purement informatif. C’est l’approche à privilégier dans la plupart des cas, car elle réduit les risques d’erreur.
- Navigation guidée, avec retour possible : L’utilisateur avance étape par étape, mais peut revenir à une étape précédente pour corriger ou modifier des informations. Dans ce cas, les étapes déjà complétées sont cliquables, et l’indicateur devient interactif. Le système doit cependant s’assurer que les données sont bien conservées.
- Navigation libre (parcours flexible) : L’utilisateur peut accéder aux étapes dans n’importe quel ordre, sans obligation de suivre une séquence. Cette approche est rarement recommandée, car elle peut créer de la confusion, rendre les validations plus complexes et nuire à l’accessibilité. Elle n’est acceptable que si chaque section est indépendante et que le système gère bien les données.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Déplier/Replier les étapes : Un clic sur le bouton « Voir les étapes » / « Masquer les étapes » ouvre ou ferme la liste.
- Dans la liste des étapes et sous-étapes :- Si le lien est non interactif, aucun clic n’est possible.
- Si le lien permet le retour à une étape précédente, l’utilisateur peut cliquer sur une étape déjà complétée pour y retourner.
- Si la navigation est libre, chaque étape est cliquable, quelle que soit sa position dans le processus.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Tab pour atteindre le bouton « Voir les étapes ».
- Entrée ou Espace pour ouvrir ou refermer la liste.
- Tab pour naviguer entre les étapes visibles.
- Entrée pour activer une étape (si elle est cliquable).
- Échap pour refermer la liste.
- L’étape en cours doit être indiquée par aria-current="step".
- Le focus clavier doit être visible et suivre l’ordre logique (tabindex).
- Les boutons et liens doivent avoir des libellés accessibles (aria-label).
- Le bouton « Étapes » doit utiliser aria-expanded et aria-controls.
<div aria-labelledby="nav-c404338-tab2" class="tab-pane fade" id="nav-c404338-c3"
