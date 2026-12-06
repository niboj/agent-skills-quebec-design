# Étiquettes

L'étiquette est un élément interactif permettant d'indiquer une sélection ou de mettre en évidence un lien.

## Variantes disponibles

Les étiquettes peuvent se présenter dans deux variantes principales :

- Étiquette avec suppression
- Étiquette de navigation

## Quand l'utiliser

Le composant étiquette s'utilise principalement dans deux contextes distincts : l'affichage de filtres actifs et la navigation rapide vers du contenu.

### Étiquette avec suppression

Dans un contexte de recherche ou de filtrage, l'étiquette permet d'illustrer les options sélectionnées par la personne utilisatrice. Elle est accompagnée d'une icône de suppression (« X ») qui permet de retirer facilement un critère appliqué. L'étiquette doit être suffisamment visible pour indiquer clairement qu'un filtre est en cours.

Cas d'usage courants : lorsqu'un utilisateur ou une utilisatrice sélectionne un filtre sur une page de recherche, une étiquette s'affiche automatiquement.

### Étiquette de navigation

L'étiquette peut également servir de lien vers une page de contenu. Dans ce cas, elle agit comme un raccourci de navigation, sans icône de suppression. Ce type d'utilisation est détaillé dans la fiche Les plus consultés.

Cas d'usage courants : dans une liste d'articles ou de résultats classés par catégories, les étiquettes identifient les catégories associées.

## Quand ne pas l'utiliser

Ne pas utiliser l'étiquette si l'information n'est ni supprimable ni cliquable (par exemple, pour afficher un statut statique comme « Nouveau » ou « Brouillon ») ; préférer la pastille dans ces cas.

Dans un contexte de navigation, ne pas utiliser l'étiquette de navigation si le contenu à afficher dépasse largement la limite de caractères recommandée.

## Anatomie

- Libellé
- Icône de suppression

## Contenus

### Étiquette avec suppression

Pour une étiquette avec suppression, le libellé accessible transmis aux technologies d'assistance doit préciser l'action de retrait associée au critère (exemple : « Retirer le filtre : [nom du filtre] »).

**Libellé**

Le libellé doit être clair, concis et ne pas dépasser 40 caractères. Au-delà de ce nombre, le texte s'affiche sur deux lignes au plus, puis est tronqué par une ellipse.

Si l'espace est restreint (exemple : mobile), le texte peut être affiché sur deux lignes maximum.

## Composition

### Étiquettes (au complet)

**Positionnement et alignement** : Alignement centré verticalement du texte et de l'icône (si présente).

**Dimensions** : La hauteur et la largeur de l'étiquette sont variables et dépendent de leur libellé (304 px au plus pour l'étiquette de navigation, 332 px pour l'étiquette avec suppression). La hauteur minimale qu'une étiquette doit avoir est de 40 px. La largeur minimale est de 56 px. La hauteur maximale est de 60 px, ce qui correspond à un libellé sur deux lignes, incluant les dégagements (padding).

### Groupe d'étiquettes

**Espacements** : Lorsqu'il y a plusieurs étiquettes les unes à côté des autres, l'espacement horizontal et vertical entre chacune est de 8 px.

## Comportements

### Étiquette avec suppression

- Affiche un filtre actif.
- Permet de supprimer le filtre en cliquant sur l'étiquette avec suppression (toute l'étiquette est la zone cliquable : cliquer n'importe où sur l'étiquette la supprime).
- Après une suppression, le gabarit ou le modèle qui contient les étiquettes (par exemple le modèle Recherche) gère le focus et l'annonce de la suppression.

### Étiquette de navigation

- Redirige vers une page précise lorsqu'elle est cliquée.

## Interaction

### Souris

- Cliquer sur l'étiquette de navigation pour accéder à une page.
- Cliquer sur l'étiquette avec suppression pour retirer un filtre.

### Clavier

- Tab permet de naviguer entre les étiquettes.
- Entrée active le lien ou supprime le filtre selon le contexte.
- Espace supprime aussi le filtre (étiquette avec suppression).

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
| 19 novembre 2026 | Modification des sections Quand l'utiliser, Quand ne pas l'utiliser, Contenus, Composition et Comportements |
| 16 septembre 2026 | Remplacement des icônes Linearicons par les icônes Material Symbols |
| 13 août 2025 | Simplification et standardisation de la structure de la fiche |
| 23 février 2023 | Modification des sections Quand l'utiliser et Comment l'utiliser |
| 16 août 2021 | Mise en ligne de la fiche |

Dernière mise à jour : 4 décembre 2026
