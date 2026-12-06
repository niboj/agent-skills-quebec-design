# Curseur

Le curseur est un élément de contrôle qui permet à l’utilisateur de définir une valeur numérique située entre deux valeurs prédéterminées.

## Variantes disponibles

Le curseur peut être présenté de différentes manières selon les besoins de l’interface :
- Curseur à une seule poignée
- Curseur à deux poignées

## Quand l’utiliser

Le curseur permet d’appliquer un filtre à une liste d’éléments. Par exemple, il permet à l’utilisateur de filtrer des emplois en fonction d’une plage de salaires horaires (entre x $ et x $) ou encore de trouver des centres de services dans un rayon de x kilomètres de chez soi.

Comme la manipulation du curseur donne des résultats approximatifs, on peut l’utiliser pour spécifier une plage de prix, mais pas pour demander l’âge exact d’une personne.

- **Curseur à une seule poignée** : utilisé lorsque l’utilisateur a besoin de définir une seule valeur, par exemple pour un montant maximal.
- **Curseur à deux poignées** : utilisé pour spécifier une plage de valeurs, comme une plage de prix ou de distances.

## Quand ne pas l’utiliser

Le curseur n’est pas un bon choix si la plage est trop petite (entre 1 et 3) ou trop grande (entre 1 et 1000).

## Anatomie

- Barre de progression
- Poignée
- Valeurs repères minimales et maximales
- Champ numérique

## Contenus

### Valeurs repères minimales et maximales

Les valeurs minimum et maximum sont indiquées à chaque extrémité du curseur et un libellé présente la ou les valeurs définies par l’utilisateur.

### Champ numérique

Un champ numérique doit être positionné à proximité du curseur afin d’assurer l’accessibilité du composant, notamment pour les personnes qui ont des problèmes de motricité.

## Composition

### Curseur (complet)

- **Dimensions** : le curseur doit avoir une longueur suffisante pour permettre à l’utilisateur de définir une plage ou une valeur précise sans difficulté.
- **Espacements** : un espacement de 32 px doit être respecté au-dessus et en dessous du commutateur.

### Poignée

- **Dimensions** : dans le format mobile, la poignée doit être plus grosse afin d’assurer une meilleure précision au toucher. Peu importe le format, sa zone cliquable est de 40 px.

## Comportements

### Fonctionnel

- Le curseur permet de définir une valeur ou une plage de valeurs.
- Il offre un retour visuel immédiat lors du déplacement de la poignée, permettant à l’utilisateur de voir instantanément l’effet de son action.
- Si possible, les incréments doivent être magnétiques.

### Poignée

La poignée du curseur peut être déplacée par l’utilisateur pour ajuster la valeur ou la plage de valeurs. Elle est conçue pour être facilement manipulable, particulièrement sur les appareils mobiles.

## Interaction

### Souris

- Cliquer et glisser la poignée pour ajuster la valeur.
- Cliquer directement sur le curseur pour déplacer la poignée à une position précise.

### Clavier

- Utiliser les touches fléchées pour ajuster la valeur.
- Appuyer sur la touche Tab pour naviguer vers d’autres éléments de l’interface.

## Mises à jour

### Statut de disponibilité

| Emplacement | Statut |
| --- | --- |
| Trousse de design Adobe XD | Disponible |
| Trousse de design Figma | Disponible |
| Trousse de développement | À venir |
| Québec.ca (TYPO3) | Disponible sur demande |

### Suivi des changements passés

| Date | Description |
| --- | --- |
| 13 août 2025 | Simplification et standardisation de la structure de la fiche |
| 13 juillet 2020 | Mise en ligne de la fiche |

Dernière mise à jour : 19 novembre 2026
