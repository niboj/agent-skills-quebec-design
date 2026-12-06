# Notification contextuelle

La notification contextuelle affiche un message temporaire qui apparaît à la suite d’une interaction humaine.

## Variantes disponibles

- **Positif** : pour indiquer le succès d’une action.
- **Négatif** : pour indiquer l’échec d’une action ou une erreur.
- **Neutre** : pour tout autre message.

## Quand l’utiliser

Ce composant est utilisé pour donner un retour d’information à l’utilisateur, par exemple pour lui confirmer l’ajout d’un item à son panier d’achats. La notification rassure l’utilisateur en l’informant que sa tâche est complétée ou en cours. Le message transmis par la notification n’est pas prioritaire.

## Quand ne pas l’utiliser

Ne pas utiliser ce composant lorsque le message est hautement prioritaire pour tous les utilisateurs (préférer l’alerte générale) ou lorsque le message est lié spécifiquement à une page ou section (préférer l’avis).

## Anatomie

- Message transmis par la notification
- Icône de fermeture (ou libellé d’action)

## Contenus

### Notification contextuelle (complète)

Il n’est pas possible d’utiliser une icône de fermeture et un libellé d’action dans la même notification contextuelle ; la notification doit être accompagnée de l’un ou l’autre, mais jamais les deux à la fois. Aucun autre icône ou élément ne peut être utilisé.

### Message transmis par la notification

- La notification peut contenir un maximum de **2 lignes** de texte.
- Le message doit être concis et facile à interpréter puisqu’il est affiché de façon temporaire.
- Préciser l’état ou le résultat d’une action de façon directe (ex. : « Document enregistré », « Échec du téléchargement »).

### Libellé d’action

- Utiliser un verbe d’action clair (ex. : « Réessayer », « Annuler », « Ouvrir »).
- Si le libellé du bouton est trop long, il peut être placé sur une 2ᵉ ou 3ᵉ ligne, mais devrait idéalement être d’un à deux mots.
- Le libellé doit indiquer précisément l’action déclenchée et être cohérent avec le message affiché.

## Composition

### Notification contextuelle (complète)

- **Positionnement et alignement** : apparaît en bas à droite de l’écran sur la version bureau et en bas de l’écran, en pleine largeur, sur mobile. S’il existe un bouton de retour en haut de page ou tout autre composant fixe au bas de l’écran, la notification doit apparaître au-dessus avec un espacement de **32 px** (bureau) et **16 px** (mobile).
- **Dimensions** : bureau — largeur de **344 px** ; mobile — toute la largeur, excluant l’espacement sécuritaire de 16 px à gauche, à droite et en bas.
- **Espacements** : 32 px à droite et en bas.

### Message transmis par la notification

- **Positionnement et alignement** : à gauche, aligné verticalement au centre de la boîte.
- **Dimensions** : largeur variable selon le nombre de caractères, limitée par la largeur totale du conteneur.

### Icône de fermeture (ou libellé d’action)

- **Positionnement et alignement** : à droite du conteneur, aligné verticalement au centre.
- **Dimensions** : largeur minimale pour contenir le libellé, hauteur identique à celle du message.

## Comportements

### Notification contextuelle (complète)

- Une seule notification peut apparaître à la fois.
- La durée de visibilité devrait être de **3 secondes** en moyenne. Règle : 1 caractère équivaut à 100 millisecondes. Pour un message d’environ 30 mots, la durée est de 3 secondes.

### Icône de fermeture

- Une icône de fermeture « X » permet de fermer la boîte avant la fin du délai si la notification gêne l’utilisateur.
- Un clic déclenche immédiatement la disparition de la notification.

### Libellé d’action

- Un libellé d’action tertiaire disposé à droite offre la possibilité de « Réessayer » ou d’« Annuler » l’action, par exemple.
- Ne doit pas ouvrir de menu ou d’action secondaire : une seule action possible.

## Interaction

### Souris

- Cliquer sur l’icône de fermeture « X » pour fermer la notification avant la fin du délai d’affichage.
- Cliquer sur le bouton d’action tertiaire pour exécuter l’action associée.
- Aucun clic sur le corps du message n’est prévu.

### Clavier

- Utiliser **Tab** pour naviguer vers l’élément interactif (icône de fermeture ou bouton d’action tertiaire).
- Utiliser **Entrée** ou **Espace** pour activer l’élément sélectionné.
- Le message n’est pas sélectionnable ni activable au clavier.

## Mises à jour

**Suivi des changements passés**

| Date | Description |
| --- | --- |
| 16 septembre 2026 | Remplacement des icônes Linearicons par les icônes Material Symbols |
| 13 août 2025 | Simplification et standardisation de la structure de la fiche |
| 20 novembre 2020 | Mise en ligne de la fiche |

Dernière mise à jour : 19 novembre 2026
