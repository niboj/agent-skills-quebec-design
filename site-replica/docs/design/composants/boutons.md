# Boutons

Les boutons permettent à l'utilisateur d'exécuter des actions sur une page. Le texte du bouton indique clairement ce qui se passe lorsqu'on clique dessus.

## Variantes disponibles

- **Bouton principal** : pour l'action principale de la page. Un seul par page, sauf pour les boutons de navigation.
- **Bouton secondaire** : pour une action complémentaire. Peut exister seul ou en complément du bouton principal (ex. : « Refuser », « Annuler »).
- **Bouton tertiaire** : pour les actions secondaires ou contextuelles. Plusieurs peuvent apparaître.
- **Bouton d'avertissement** : pour les actions destructrices ou irréversibles. Doit être utilisé avec prudence et, si possible, suivi d'une confirmation.
- **Bouton inactif** : bouton non fonctionnel. À éviter dans la plupart des cas.

## Quand l'utiliser

Utiliser un bouton pour mettre en évidence une action ou une tâche précise (ex. : confirmer un paiement, soumettre un formulaire, télécharger un document). Éviter de multiplier les boutons sur une même page. Trop de choix nuisent à la clarté de l'interface et à la prise de décision.

Emplacements courants : dialogue modal, formulaire, barre d'outils, etc.

## Quand ne pas l'utiliser

On n'utilise pas un bouton à des fins purement esthétiques ou lorsqu'aucune action n'est attendue. Dans ce cas, privilégiez un lien hypertexte.

## Anatomie

- **Libellé** : obligatoire, même en présence d'une icône. Doit être court, précis et décrire l'action.
- **Icône** : facultative. Si elle est ajoutée, elle doit être directement liée à l'action et respecter les règles définies dans la fiche Iconographie. Tous les boutons avec icône doivent inclure un libellé textuel.
- **Zone cliquable** : la zone cliquable couvre l'ensemble du bouton.

## Composition

- **Positionnement et alignement** : en format bureau, les boutons regroupés sont disposés côte à côte. En format mobile, ils peuvent aussi être disposés côte à côte si l'espace le permet, sinon ils sont placés un en dessous de l'autre. Dans un formulaire, les boutons sont alignés en bas à gauche et leur ordre est selon le contexte utilisateur (ex. : Principal → Secondaire → Tertiaire). Dans un dialogue modal, ils suivent un ordre particulier.
- **Dimensions** : en format bureau, la largeur des boutons est déterminée par le libellé, jusqu'à un maximum de 360 px. En format mobile, ils peuvent occuper toute la largeur de l'écran. La hauteur dépend du format choisi : Standard (56 px) ou Compact (40 px).
- **Espacements** : en disposition horizontale, 32 px pour le format Standard et 24 px pour le format Compact. En disposition verticale, 24 px pour le format Standard et 16 px pour le format Compact.
- **Icône** : alignée à gauche du libellé (ou à droite pour « Suivant » ou lien externe).

## Styles

Deux styles de coins sont disponibles :

- **Rectangulaire** : les quatre coins arrondis à 0 px.
- **Arrondi** : les quatre coins arrondis à 4 px.

Tous les autres arrondis sont interdits. Lorsqu'un style est choisi, il doit être appliqué pour l'ensemble des boutons du site Web ou de l'application.

Pour les boutons placés sur un fond sombre, utiliser les styles du Thème sombre.

## Comportements

- **Boutons complets** : le bouton exécute une action dès qu'il est activé. Son apparence doit refléter son état (normal, survolé, cliqué ou désactivé) pour guider l'utilisateur.
- **Bouton d'avertissement** : devrait être suivi d'une confirmation en utilisant un dialogue modal, par exemple.
- **Boutons inactifs** : à éviter. Il n'informe pas l'utilisateur sur l'action attendue. D'autres approches sont recommandées : laisser le bouton actif avec un message d'erreur clair ; rendre le bouton actif seulement lorsque la condition est remplie.

### Interaction

- **Souris** : clic (déclenche l'action) ; survol (état :hover visible).
- **Clavier** : Tab (navigation) ; Entrée ou Espace (activation du bouton).

## Mises à jour

- 16 septembre 2026 — Remplacement des icônes Linearicons par les icônes Material Symbols
- 15 août 2025 — Simplification et standardisation de la structure de la fiche
- 18 novembre 2021 — Amélioration de la section Informations techniques
- 13 décembre 2019 — Mise en ligne de la fiche

Dernière mise à jour : 19 novembre 2026
