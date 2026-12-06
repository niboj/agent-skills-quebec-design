# Grille de 8 px

Le système de grille permet d'assurer une cohérence entre les gabarits et les éléments visuels d'une interface. Tous les composants sont conçus en fonction du système de grille.

## Mesure de base

L'ensemble du système de grille est construit à partir de multiples de 8 px. Les multiples de la grille sont : 8, 16, 24, 32, 40, 48, 56, 64, 72, 80 et ainsi de suite. Il est également possible d'utiliser la moitié de la mesure de base (4 px) pour affiner des éléments comme les icônes ou la typographie.

## Rythme vertical

Créé à partir d'une ligne de base de 8 px, le rythme vertical correspond à l'espacement entre le texte et d'autres objets de l'interface. Dans un corps de texte, la mesure de l'espace entre deux lignes de base est appelée « interligne » (line-height en CSS).

## Rythme horizontal

Le rythme horizontal est créé à partir de colonnes, de marges et de gouttières adaptables à la largeur de l'écran selon l'appareil utilisé. Bien que la grille et les conteneurs puissent s'adapter à de grandes largeurs d'écrans, les contenus textuels doivent conserver une largeur de lecture maximale de **825 px**.

### Colonnes

Le contenu principal de la page s'affiche dans les colonnes. Leur largeur est définie en pourcentage et le nombre de colonnes dépend des points de rupture.

### Espaces intercolonnes

Les gouttières aident à séparer le contenu. Elles ont des largeurs fixes, mais changent selon le point de rupture. La largeur d'un élément doit prendre fin à l'intérieur d'une colonne et non à la fin d'un espace intercolonne.

### Marges

Les marges sont les espaces aux extrémités gauche et droite de l'écran. Elles évitent que le contenu soit collé à la limite de l'écran. Les marges ont des largeurs fixes, mais changent selon le point de rupture.

### Points de rupture

| Points de rupture | Taille d'écran | Largeur max du conteneur | Nombre de colonnes | Largeur des gouttières | Largeur des marges |
|---|---|---|---|---|---|
| Petit | <768 px | 416 px | 4 | 16 px | 16 px |
| Moyen | 768 à 991 px | 768 px | 6 | 16 px | 16 px |
| Grand | 992 à 1199 px | 992 px | 12 | 24 px | 1200 px et plus |
| Très grand | 1200 px et plus | 1200 px | 12 | 32 px | 32 px |

> Note : ces valeurs sont des recommandations d'usage, pas des limites techniques du CSS. 4, 6 et 12 représentent le nombre de colonnes qu'il est visuellement raisonnable d'utiliser à ces tailles d'écran.

### Disposition des éléments

La grille horizontale permet une grande flexibilité dans la disposition des blocs de contenu. Pour une grille de 12 colonnes (bureau) : 1 conteneur de 12 colonnes · 2 conteneurs de 6 colonnes · 3 conteneurs de 4 colonnes · 4 conteneurs de 3 colonnes, ou des combinaisons (8+4, 3+9). Pour une grille de 6 colonnes (tablette) : 1 conteneur de 6 · 2 conteneurs de 3 · 3 conteneurs de 2, ou des combinaisons (4+2, 2+4). Pour une grille de 4 colonnes (mobile) : 2 conteneurs.

## Boîtes et espacements

Chaque élément de l'écran se trouve à l'intérieur d'une boîte : tout vit dans un rectangle. Les boîtes se composent de 4 éléments : l'élément lui-même, la marge intérieure, la bordure et la marge extérieure.

- **Élément** : chaque élément a une taille par défaut. La hauteur de l'interligne doit être un multiple de 8 px.
- **Marge intérieure (padding)** : l'espace intérieur entre la bordure et le contenu.
- **Bordure (border)** : l'épaisseur du trait autour d'un élément. En développement, utiliser `box-sizing: border-box` (le contenu, la marge intérieure et la bordure sont inclus dans la largeur et la hauteur totales).
- **Marge extérieure (margin)** : l'espace entre les bordures d'un élément et les objets voisins.

Dernière mise à jour : 19 novembre 2026
