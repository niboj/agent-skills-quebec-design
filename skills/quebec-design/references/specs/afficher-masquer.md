# Afficher/Masquer

Source : https://design.quebec.ca/design/composants/afficher-masquer

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Description détaillée des éléments constitutifs du composant, avec des informations précises sur son anatomie.
Bouton « Afficher/masquer »
Positionnement et alignement : Pour la variante « Sous un contenu ou une liste », le bouton est positionné en dessous du contenu ou de la liste visible. Pour la variante « En continuité du texte », le bouton est intégré dans le texte, à la fin de la dernière ligne de texte visible.
Dimensions : Adaptées au texte du libellé du bouton, avec une largeur suffisante pour une interaction facile.
Espacements : Respecter un espacement minimum de 8 px autour du bouton pour ne pas gêner la lisibilité.
Style : Adapter la taille et la graisse du texte au contexte pour une bonne lisibilité. Il est possible de choisir une taille de police égale ou inférieure à celle du texte environnant ainsi qu’une graisse différente pour appuyer l’interactivité sans surcharger visuellement l’interface.
Icône visuelle (chevron)
Positionnement et alignement : Situé à droite du libellé du bouton, le chevron est centré verticalement avec le texte.
Dimensions : L’icône doit être suffisamment grande pour être facilement identifiable, mais proportionnée au texte du bouton, souvent entre 12 px et 16 px en largeur.
Espacements : Un espacement d’un minimum de 4 px et d’un maximum de 8 px entre le chevron et le texte du bouton.
Contenu masqué/affiché
Positionnement et alignement : Directement en dessous ou à la suite du bouton « Afficher/masquer », selon la variante. Le contenu s'affiche dans le prolongement visuel de l'élément auquel il est lié pour assurer une continuité visuelle.
Dimensions : Adaptées au contenu à afficher, avec une hauteur dynamique en fonction de la longueur du texte ou des éléments visibles. La largeur suit celle de l'élément parent.
Espacements : Prévoir un espacement suffisant entre le contenu affiché et les autres éléments de l'interface pour maintenir une structure claire et lisible.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leurs comportements et les actions qu’ils déclenchent.
Bouton « Afficher/masquer »
Au clic, le bouton permet d’afficher ou de masquer le contenu.
Lors du clic, l’icône change pour refléter l’état du composant : un chevron pointant vers le bas lorsque le contenu est masqué et vers le haut lorsque le contenu est affiché.
Le libellé change en conséquence, comme « Afficher les détails » devenant « Masquer les détails », pour indiquer clairement l’action à effectuer.
Contenu masqué/affiché
Pour la variante « Sous un contenu ou une liste », lorsque l’utilisateur clique pour afficher plus d’options ou d’informations, les éléments supplémentaires se déploient sous la liste ou le texte initial. Un second clic permet de masquer ces éléments, les ramenant à leur état compact d’origine.
Pour la variante « En continuité du texte », le contenu supplémentaire s’intègre directement dans le flux de lecture lorsqu’il est affiché, sans nécessiter de défilement vers une nouvelle section. Lorsqu’il est masqué, il se replie dans la ligne de texte, laissant le flux de lecture inchangé.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer sur le bouton pour révéler ou masquer le contenu.
- Survoler le bouton avec la souris pour changer son état visuel.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Appuyer sur la touche Espace ou Entrée pour activer le bouton et révéler/masquer le contenu.
- Utiliser la navigation au clavier pour atteindre et activer le composant.
<div aria-labelledby="nav-c349844-tab2" class="tab-pane fade" id="nav-c349844-c3"
