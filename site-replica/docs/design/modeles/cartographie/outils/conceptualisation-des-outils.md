# Conceptualisation des outils

Les outils permettent aux utilisateurs d’interagir avec une carte pour accomplir des tâches spécifiques. Ils doivent être choisis et hiérarchisés en fonction de la tâche utilisateur.

## Composants du modèle

Les composants qui constituent ce modèle :

- **Outils de navigation** : zoom avant, zoom arrière, géolocalisation, recentrer.
- **Outils d’analyse** : mesurer une distance, mesurer une surface.
- **Outils de sélection et d’interrogation** : sélection, recherche, filtres, couches.
- **Outils de production** : dessiner, annoter, commenter, exporter.

## Variantes disponibles

- **Outil principal** : pour l’action principale de la page.
- **Outil secondaire** : pour une action complémentaire.

## Quand l’utiliser

Les outils sont utilisés lorsque :

- l’utilisateur doit interagir avec la carte au-delà de la navigation de base ;
- une tâche précise nécessite une fonction dédiée (mesurer une distance, dessiner une zone, exporter des données, etc.) ;
- leur utilisation améliore la compréhension ou l’exploitation des données géographiques.

## Quand ne pas l’utiliser

Il n’est pas recommandé de proposer des outils lorsque leur présence ne sert pas l’utilisateur dans la réalisation de sa tâche ou surcharge inutilement l’interface.

Par exemple, si la carte sert à la consultation d’information géospatiale (repérer un lieu ou visualiser des données), l’ajout d’outils comme le tracé, l’exportation de données ou la mesure d’une distance peut confondre l’utilisateur et alourdir inutilement l’interface s’ils n’ont pas de lien direct avec la tâche attendue.

## Principes de conception

### Sobriété des outils

Puisque l’ajout d’un outil augmente la complexité de la carte, il est recommandé de présenter seulement ceux nécessaires à la tâche qui aura été identifiée à l’étape de conceptualisation de la cartographie.

### Choix d’un outil principal versus des outils secondaires

Un outil principal est prévu uniquement lorsqu’une tâche prévaut sur les autres et doit être mise en valeur ; les autres outils utilisent la variante secondaire.

### Rôle des icônes et des libellés

L’outil principal est toujours accompagné d’un libellé textuel, auquel peut s’ajouter une icône.

Les outils secondaires sont représentés par une icône, un libellé, ou les deux, selon les besoins de reconnaissance de l’outil. Par exemple, la légende conserve un libellé pour faciliter son identification.

L’icône doit être descriptive et universellement reconnaissable.

Lorsqu’un libellé est utilisé, il doit être clair et concis (ex. : « Légende » plutôt que « Liste des symboles et des couleurs »). Il doit rester intelligible hors contexte visuel.

## Anatomie du modèle assemblé

- Outil principal
- Zone d’outils secondaires
- Outils de navigation
- Légende

## Règles d’assemblage

### Principe général

Les outils sont placés sur la carte complète selon leur catégorie (navigation, analyse, sélection et production) et leur variante (principale ou secondaire).

### Zone d’outils secondaires

Elle affiche par défaut un maximum de trois boutons. Lorsque plus de trois outils sont nécessaires, seuls deux boutons sont affichés, accompagnés d’un troisième bouton portant une icône « … ». Ce bouton permet d’ouvrir le panneau secondaire qui présente l’ensemble des outils secondaires disponibles.

### Outils de navigation

Ils sont constitués des éléments suivants : géolocalisation, zoom avant et zoom arrière.

### Légende

Le bouton Légende est constitué d’un libellé textuel seulement.

## Composition

### Outil principal

- **Positionnement et alignement** : l’outil principal est placé dans le coin supérieur gauche de la carte.
- **Dimensions** : il reprend le style visuel du bouton principal, au format compact.

### Zone d’outils secondaires

- **Positionnement et alignement** : la zone d’outils secondaire est placée dans le coin inférieur gauche de la carte.

### Outils de navigation

- **Positionnement et alignement** : les outils de navigation sont toujours placés dans le coin inférieur droit, juste au-dessus du bouton Légende.

### Légende

- **Positionnement et alignement** : il est placé sous les outils de navigation.

## Comportements

### Fonctionnel

Les outils présents dans la carte activent l’ouverture du panneau secondaire, dans lequel est présenté le contenu correspondant à l’outil sélectionné. Les outils de navigation font exception : au clic, ils permettent le zoom avant, le zoom arrière ou la géolocalisation.

### Interaction

- **Souris** : survol (changement de couleur ou effet visuel) ; clic (déclenchement de l’action) ; survol/clic sur un bouton désactivé (aucun effet).
- **Clavier** : Tab (navigation jusqu’aux outils) ; Entrée ou barre d’espace (activation de l’action) ; un cadre de focus visible doit toujours apparaître pour un outil actif recevant le focus clavier.

## Mises à jour

Dernière mise à jour : 19 novembre 2026
