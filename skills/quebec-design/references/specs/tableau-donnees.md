# Tableau de données

Source : https://design.quebec.ca/design/composants/tableau-donnees

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Titre du tableau
Positionnement et alignement : Le titre est aligné à gauche.
Dimensions : Le titre du tableau de données a un style spécifique, indépendant de la hiérarchie des autres titres du contenu. Il occupe toute la largeur du tableau.
Espacements : Un espace de 72 px est prévu au-dessus du titre et de 24 px en dessous, assurant une séparation visuelle claire avec les autres éléments de la page.
Tableau
Positionnement et alignement : Le tableau s’aligne à gauche avec le contenu de la page.
Dimensions : Il est recommandé de limiter la largeur des tableaux pour une meilleure intégration dans l’interface. Un tableau occupant toute la largeur de la page peut sembler disproportionné et rendre la lecture difficile sur une page Web.
Espacements : Un espace de 72 px est prévu en dessous du tableau, assurant une séparation visuelle claire avec les autres éléments de la page.
Libellé
Positionnement et alignement : Les libellés d’en-tête sont alignés verticalement par le haut et horizontalement avec le contenu des cellules de la colonne correspondante.
Contenu de la cellule
Positionnement et alignement : Les contenus de la cellule sont alignés verticalement par le haut. Horizontalement, l’alignement varie selon le type de données :
- Le texte est aligné à gauche.
- Les nombres sont alignés à droite, avec la décimale.
Colonne
Dimensions : Les colonnes du tableau doivent avoir une largeur suffisante pour afficher le contenu le plus long de manière lisible. Il est important d’éviter que le contenu soit trop compact ou s’étende sur plusieurs lignes, car cela rendrait la lecture difficile.
À faire
À ne pas faire
Styles
Cette section présente les styles disponibles et documentés pour le composant.
En-têtes bleus moyens ou gris pâles (standard)
L’en-tête du tableau standard peut avoir un fond de couleur unie, au choix entre #19406C ou #F1F1F2. Le choix dépend de l’esthétisme désiré : la première couleur crée un contraste fort, tandis que la seconde offre une apparence plus sobre.
En-têtes blancs (simplifié)
L’en-tête du tableau simplifié a une couleur blanche. Le filet sous l’en-tête a la couleur #223654.
Rangées en couleurs alternées (standard)
Pour améliorer la lisibilité des tableaux standards très longs, l’utilisation de couleurs alternées (#FFFFFF et #F6F6F7) sur les rangées est recommandée. La première rangée sous l’en-tête reste en blanc ; ensuite, les couleurs sont alternées pour les rangées suivantes.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Adaptation mobile
Pour les tableaux avec peu de colonnes, le défilement horizontal est souvent plus adapté. Pour visualiser l’intégralité des données du tableau, il suffit de faire glisser le doigt vers la droite ou la gauche sur l’écran.
Pour éviter les allers-retours, il est possible de fixer la première colonne du tableau afin de maintenir les données essentielles visibles pendant le défilement horizontal. Cependant, cette pratique doit être utilisée avec précaution pour ne pas occuper plus de la moitié de la largeur de l’écran.
Changements visuels pour mobile
Le texte est réduit en taille 14 px. Lorsque la première colonne est fixe au défilement, des ombrages de niveau 3 sur les côtés, ainsi qu’une absence de marge à droite, indiquent à l’utilisateur la possibilité de faire défiler le tableau horizontalement.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Aucune interaction par la souris n’est requise.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Utiliser les touches de navigation (flèches haut, bas, gauche, droite) pour parcourir les données.
- Utiliser la touche Tab pour passer d’une cellule ou d’un élément à l’autre, si applicable.
<div aria-labelledby="nav-c370650-tab2" class="tab-pane fade" id="nav-c370650-c3"
