# Ombrages

L'ombrage est un style utilisé pour créer une hiérarchie visuelle et une apparence d'élévation entre les surfaces. L'effet d'élévation est défini par l'intensité et la profondeur de l'ombre projetée.

## Quand l'utiliser

Les ombrages sont utilisés pour représenter l'interactivité de certains composants. Leur niveau d'élévation dépend donc du degré d'interactivité de ces éléments. Il ne faut pas utiliser les ombrages pour des raisons purement esthétiques : ils doivent contribuer à la hiérarchie de l'information et faciliter l'utilisation des interfaces.

## Comment l'utiliser

- Appliquez des ombrages identiques aux objets similaires.
- N'utilisez pas d'ombrages uniquement pour le style. Leur application doit avoir un sens (superposition ou interaction).
- N'utilisez pas trop d'ombrages, car cela créerait une hiérarchie confuse.
- Lors de l'utilisation du thème sombre, assurez-vous que les couleurs d'arrière-plan et d'ombrage des éléments en élévation suivent les principes de la page Thème sombre.

## Concept clé

Les éléments de l'interface sont des objets placés dans un environnement en 3 dimensions et ils sont superposés au-dessus de l'arrière-plan. Certains objets peuvent être proches de l'utilisateur (surélevés), offrant une affordance (capacité d'un objet à suggérer son utilisation) qui incite à l'interaction. D'autres objets peuvent être éloignés de l'utilisateur (non surélevés), apparaissant comme des objets statiques.

## Échelle d'élévation

L'échelle d'élévation va de 0 à 4 : 0 étant l'arrière-plan et 4 étant le point le plus élevé. Plus l'élévation est grande, plus l'ombre projetée par chaque couche est étendue.

| Élévation | Usage | Style |
|---|---|---|
| 0 | Encadré — composants directement déposés sur l'arrière-plan (texte, hyperliens) | background-color: #FFFFFF; border: 1px solid #C5CAD2 |
| 1 | Tuiles cliquables, boutons principaux — légèrement surélevés | background-color: #FFFFFF; box-shadow: 0px 1px 4px 0px rgba(34, 54, 84, 0.24) |
| 2 | Infobulle — cachés par défaut | background-color: #FFFFFF; box-shadow: 0px 2px 8px 0px rgba(34, 54, 84, 0.24) |
| 3 | Champ date avec calendrier, sous-menu, notification contextuelle — cachés par défaut, entièrement interactifs | background-color: #FFFFFF; box-shadow: 0px 4px 16px 0px rgba(34, 54, 84, 0.24) |
| 4 | Dialogue modal — hautement interactifs | background-color: #FFFFFF; box-shadow: 0px 6px 24px 0px rgba(34, 54, 84, 0.24) |

### Fonctionnement

Par souci de simplicité, il faut supposer que :

- Le composant qui emploie une élévation est situé entre l'arrière-plan et la source lumineuse ;
- La source lumineuse est dirigée vers l'arrière-plan ;
- La source de lumière est toujours une valeur directe.

Formule :

- Z = valeur d'élévation
- Décalage en X = 0
- Décalage en Y = Z [1-4]
- Flou de l'ombre = Z × 4
- Étendue de l'ombre = 0
- Opacité de l'ombre = 24 %

Dernière mise à jour : 19 novembre 2026
