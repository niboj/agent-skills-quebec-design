# Iconographie

Source : https://design.quebec.ca/design/bases/iconographie

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements de la base. Les spécifications techniques détaillées sont disponibles dans les trousses de design.
Composition
Cette section documente le positionnement, les dimensions et les espacements des éléments constitutifs de la base.
Icône
Positionnement et alignement : avant ou après le texte associé, centrée verticalement. Si le texte fait plusieurs lignes, l’icône s’aligne en haut du bloc.
Dimensions : toujours égale à l’interligne (line-height) du texte associé, jamais à la taille de police (font-size) (exemple : texte 16 px/interligne 24 px → icône 24 x 24 px). Minimum 16 px, maximum 40 px. Consulter la section Styles plus bas pour les détails sur la graisse de l’icône à utiliser.
Espacements : Maintenir un espacement entre l’icône et le texte qu’elle accompagne en respectant les indications de la fiche Grille de 8 px.
Styles
Cette section présente les styles disponibles et documentés pour la base.
Styles de Material Symbols : Rounded et Rounded Filled
Utiliser Material Symbols dans le style Rounded par défaut.
Passer en Rounded Filled (FILL 1) seulement à l’état actif ou sélectionné d’un élément interactif hôte, ou pour les exceptions documentées plus bas. Ce style équivaut au gras pour le texte : il signale l’état courant sans changer la couleur ni la taille.
Exemple d’icône dans un élément interactif (menu de navigation principale)
Paramètres des variables de Material Symbols
Voici les seules valeurs permises (toute autre combinaison nécessite une exception documentée) :
- GRAD : 0 (axe non utilisé).
- opsz : 40, peu importe la taille d’affichage.
- FILL : 0 par défaut, 1 en Rounded Filled (voir ci-dessus). Exception : les icônes d’infobulle (i, ?) utilisent aussi FILL 1, avec opsz 24 en tout temps pour assurer un meilleur repérage de l’icône au travers des textes.
- wght : selon l’échelle dans le tableau ci-dessous. Exception : les icônes de 32 px ou plus utilisent toujours un wght de 300, peu importe le texte associé.
Graisse (wght) à appliquer selon le texte associéGraisse du texte | wght sur fond pâle (standard) | wght sur fond foncé (renversé) |
Regular (400) | 400 | 500 |
Medium (500) ou Semibold (600) | 500 | 600 |
Bold (700) | 600 | 600 (plafond ; aucun palier supérieur disponible) |
Standard et renversé
L’icône s’adapte au fond :
- Standard : icône #223654 sur fond blanc, par exemple.
- Renversé : icône blanche sur fond #19406C, par exemple, en thème pâle uniquement ; le thème sombre garde les mêmes paramètres, seules les couleurs changent.
Contraste minimum de 3:1 avec le fond, dans les deux cas. En renversé, augmenter la graisse pour compenser la perte de contraste perceptuel (valeurs exactes ci-dessus).
Usage standard
Usage renversé
<div aria-labelledby="nav-c418996-tab2" class="tab-pane fade" id="nav-c418996-c3"
