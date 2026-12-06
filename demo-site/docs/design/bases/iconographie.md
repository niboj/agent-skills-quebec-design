# Iconographie

L'iconographie regroupe l'ensemble des icônes utilisées dans une interface. Une icône communique une action, une idée ou un objet ; à utiliser quand elle remplace ou renforce le texte de façon non ambiguë.

## Quand l'utiliser

Une icône est justifiée si elle remplit au moins deux des trois rôles suivants :

- Communiquer une information que le texte seul ne rendrait pas aussi clairement, par une représentation universellement reconnue.
- Attirer l'attention sur un élément qui doit être repéré avant même la lecture du texte.
- Inviter à l'interaction en signalant sans équivoque qu'un élément est actionnable.

Les icônes sont déjà intégrées dans plusieurs composants du système de design (Boutons, Tuiles cliquables, Accordéon, Avis, Coordonnées, Liste déroulante, etc.).

## Accessibilité

Une icône peut autant aider que nuire à l'accessibilité : elle facilite la navigation pour les personnes ayant des difficultés de lecture ou une langue différente, mais une icône sans équivalent textuel est invisible aux lecteurs d'écran. La règle à appliquer est précisée sous Contenus.

## Quand ne pas l'utiliser

- Lorsqu'elle est purement décorative et ne remplit aucun des rôles ci-dessus (voir Images).
- Lorsque son sens est ambigu dans le contexte — privilégier le texte seul.
- Lorsque son utilisation surcharge l'interface ou nuit à la lisibilité.

## Contenus

### Sélection de l'icône

Source : sélectionner dans la bibliothèque **Material Symbols**, style **Rounded** uniquement.

Si aucune icône de la librairie ne convient, il est possible d'en créer une qui :

- s'inscrit visuellement dans le style Rounded de Material Symbols ;
- reste minimaliste ;
- demeure lisible à 16 px ;
- est monochrome, sauf sur l'accueil de Québec.ca.

**Icône avec texte visible** (cas par défaut) : toujours accompagner l'icône d'un texte adjacent.

**Icône seule** (exception) : permis uniquement si sa signification est universellement reconnue (bouton fermer « X », loupe de recherche, logos de réseaux sociaux en pied de page), ou si elle fait partie d'un code visuel expliqué une seule fois. Dans tous les cas, ajouter un équivalent textuel accessible (aria-label).

## Spécifications

### Composition

- **Icône** : positionnement et alignement avant ou après le texte associé, centrée verticalement (si le texte fait plusieurs lignes, l'icône s'aligne en haut du bloc).
- **Dimensions** : toujours égale à l'interligne (line-height) du texte associé, jamais à la taille de police. Minimum 16 px, maximum 40 px.
- **Espacements** : maintenir un espacement entre l'icône et le texte selon la fiche Grille de 8 px.

### Styles

Styles de Material Symbols : **Rounded** et **Rounded Filled**. Utiliser Rounded par défaut ; passer en Rounded Filled (FILL 1) seulement à l'état actif ou sélectionné d'un élément interactif hôte, ou pour les exceptions documentées.

Paramètres des variables de Material Symbols (seules valeurs permises) :

- GRAD : 0
- opsz : 40 (peu importe la taille d'affichage)
- FILL : 0 par défaut, 1 en Rounded Filled (exception : icônes d'infobulle (i, ?) utilisent aussi FILL 1, avec opsz 24 en tout temps)
- wght : selon l'échelle ci-dessous (exception : icônes de 32 px ou plus utilisent toujours wght 300)

| Graisse du texte | wght sur fond pâle | wght sur fond foncé (renversé) |
|---|---|---|
| Regular (400) | 400 | 500 |
| Medium (500) ou Semibold (600) | 500 | 600 |
| Bold (700) | 600 | 600 (plafond) |

### Standard et renversé

- **Standard** : icône #223654 sur fond blanc.
- **Renversé** : icône blanche sur fond #19406C, en thème pâle uniquement. Le thème sombre garde les mêmes paramètres, seules les couleurs changent.

Contraste minimum de 3:1 avec le fond, dans les deux cas. En renversé, augmenter la graisse pour compenser la perte de contraste perceptuel.

## Mises à jour

| Date | Description |
|---|---|
| 29 juin 2026 | Spécifications concernant la nouvelle bibliothèque Material Symbols |
| 29 avril 2026 | Spécifications concernant la nouvelle bibliothèque Material Symbols. Simplification et standardisation de la structure de la fiche |
| 13 février 2026 | Modification de la fiche (changement de bibliothèque d'icônes) |
| 31 mai 2022 | Mise en ligne de la fiche |

Dernière mise à jour : 20 novembre 2026
