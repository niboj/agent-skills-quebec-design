# Tableau de données

Le tableau de données est utilisé pour afficher des données majoritairement/principalement numériques organisées en lignes et en colonnes.

## Variantes disponibles

Les variantes permettent de s’adapter à la complexité visuelle de la page :

- **Tableau standard** : avec un en-tête coloré bleu ou gris.
- **Tableau simplifié** : sans en-tête coloré. Il est visuellement plus léger.

## Quand l’utiliser

Les tableaux servent à présenter des ensembles de données structurées, qu’ils soient petits, volumineux ou complexes, facilitant ainsi la comparaison et la visualisation claire des informations. Ils sont principalement utilisés pour la présentation de données chiffrées, comme des statistiques, en vue d’une analyse quantitative.

Le tableau standard est généralement le choix par défaut, car sa présence visuelle attire naturellement l’attention de l’utilisateur.

Le tableau simplifié est préférable lorsque plusieurs tableaux sont présents sur une même page ou lorsque d’autres éléments doivent être mis en avant plutôt que le tableau lui-même.

## Quand ne pas l’utiliser

Ne pas utiliser un tableau de données pour les cas suivants :

- **Des listes de définitions ou des listes hiérarchiques** : les listes à puces sont plus appropriées.
- **De la mise en page** : le tableau est destiné à afficher des données sous forme tabulaire, et non à contrôler la mise en page d’une page web ou d’un document.
- **Du contenu trop long** : si le contenu dépasse la capacité d’un tableau, cela peut compliquer la lecture. Divisez-le en sections ou utilisez d’autres moyens de présentation plus adaptés.

## Anatomie

- Titre du tableau
- Tableau
- En-tête
- Libellé
- Cellule
- Contenu de la cellule
- Colonne
- Rangée

## Contenus

### Tableau de données (complet)

Un tableau, malgré sa capacité à contenir de nombreuses données, doit rester simple pour une meilleure compréhension.

### Titre du tableau

- Utiliser un titre clair et directif pour orienter la lecture du tableau.

### Libellé

- Chaque tableau de données doit inclure une rangée d’en-têtes avec des libellés pour identifier les titres des colonnes.
- Les libellés d’en-tête doivent être concis et commencer par une majuscule.
- Si le tableau nécessite des en-têtes pour chaque rangée, ils doivent être situés dans la première colonne.

### Cellule, colonne et rangée

- Éviter la fusion des cellules.
- Limiter le nombre de colonnes et de rangées pour une présentation efficace, conformément aux directives d’accessibilité pour les tableaux HTML.

### Contenu de la cellule

- Privilégier des informations concises dans les cellules pour une lecture rapide et efficace.

## Composition

### Titre du tableau

- **Positionnement et alignement** : aligné à gauche.
- **Dimensions** : style spécifique, indépendant de la hiérarchie des autres titres du contenu. Il occupe toute la largeur du tableau.
- **Espacements** : 72 px au-dessus du titre et 24 px en dessous.

### Tableau

- **Positionnement et alignement** : s’aligne à gauche avec le contenu de la page.
- **Dimensions** : limiter la largeur des tableaux pour une meilleure intégration. Un tableau occupant toute la largeur de la page peut sembler disproportionné.
- **Espacements** : 72 px en dessous du tableau.

### Libellé

- **Positionnement et alignement** : les libellés d’en-tête sont alignés verticalement par le haut et horizontalement avec le contenu des cellules de la colonne correspondante.

### Contenu de la cellule

- **Positionnement et alignement** : alignés verticalement par le haut. Horizontalement, l’alignement varie selon le type de données :
  - Le texte est aligné à gauche.
  - Les nombres sont alignés à droite, avec la décimale.

### Colonne

- **Dimensions** : les colonnes doivent avoir une largeur suffisante pour afficher le contenu le plus long de manière lisible.

## Styles

### En-têtes bleus moyens ou gris pâles (standard)

L’en-tête du tableau standard peut avoir un fond de couleur unie, au choix entre **#19406C** ou **#F1F1F2**. Le choix dépend de l’esthétisme désiré : la première couleur crée un contraste fort, tandis que la seconde offre une apparence plus sobre.

### En-têtes blancs (simplifié)

L’en-tête du tableau simplifié a une couleur blanche. Le filet sous l’en-tête a la couleur **#223654**.

### Rangées en couleurs alternées (standard)

Pour améliorer la lisibilité des tableaux standards très longs, l’utilisation de couleurs alternées (**#FFFFFF** et **#F6F6F7**) sur les rangées est recommandée. La première rangée sous l’en-tête reste en blanc ; ensuite, les couleurs sont alternées pour les rangées suivantes.

## Comportements

### Adaptation mobile

- Pour les tableaux avec peu de colonnes, le défilement horizontal est souvent plus adapté. Faire glisser le doigt vers la droite ou la gauche sur l’écran pour visualiser l’intégralité des données.
- Pour éviter les allers-retours, il est possible de fixer la première colonne pour maintenir les données essentielles visibles pendant le défilement horizontal. Cette pratique doit être utilisée avec précaution pour ne pas occuper plus de la moitié de la largeur de l’écran.

### Changements visuels pour mobile

- Le texte est réduit en taille 14 px.
- Lorsque la première colonne est fixe au défilement, des ombrages de niveau 3 sur les côtés, ainsi qu’une absence de marge à droite, indiquent à l’utilisateur la possibilité de faire défiler le tableau horizontalement.

## Interaction

### Souris

Aucune interaction par la souris n’est requise.

### Clavier

- Utiliser les touches de navigation (flèches haut, bas, gauche, droite) pour parcourir les données.
- Utiliser la touche **Tab** pour passer d’une cellule ou d’un élément à l’autre, si applicable.

## Mises à jour

**Suivi des changements passés**

| Date | Description |
| --- | --- |
| 19 août 2025 | Mise en ligne de la fiche |

Dernière mise à jour : 19 novembre 2026
