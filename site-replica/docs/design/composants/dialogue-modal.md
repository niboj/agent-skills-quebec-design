# Dialogue modal

Le dialogue modal est une boîte qui se superpose au contenu de la page, en plein centre, à la suite d'une action déclenchée directement par l'utilisateur. Il sert à communiquer de l'information contextuelle.

## Variantes disponibles

- Dialogue d'alerte
- Dialogue de confirmation
- Dialogue d'action

## Quand l'utiliser

Le dialogue modal est utilisé pour attirer l'attention de l'utilisateur sur des informations contextuelles à la tâche (par exemple, confirmer ou non la suppression d'un compte) ou pour demander des informations à l'utilisateur (par exemple, les informations de connexion à un compte).

On l'utilise seulement lorsque l'information communiquée est essentielle, puisque son apparition peut distraire ou même perturber le cheminement de l'utilisateur. Il est préférable de limiter l'utilisation du dialogue modal, car il peut être perçu comme du bruit visuel plutôt qu'une boîte communiquant de l'information.

Contextes d'utilisation selon les variantes :

- **Dialogue d'alerte** : il apparaît lorsqu'une action immédiate est requise.
- **Dialogue de confirmation** : contrairement au dialogue d'alerte, il n'est pas de nature urgente. Il offre un retour d'information à l'utilisateur, lui permettant de confirmer ou non la réussite de la tâche effectuée.
- **Dialogue d'action** : sert à effectuer une courte tâche contextuelle, par exemple la création d'un nouvel événement au calendrier.

## Quand ne pas l'utiliser

Ne pas utiliser le dialogue modal lorsque l'information est secondaire ou qu'elle peut être intégrée directement dans la page sans interrompre l'utilisateur.

## Anatomie

- Titre du dialogue modal
- Contenu du dialogue modal
- Bouton de fermeture
- Bouton(s)
- Fond assombri

## Contenus

L'information contenue dans le dialogue doit être claire et concise. Un dialogue n'est pas une page de contenu. Ne pas dépasser l'équivalent de trois phrases.

Idéalement, un dialogue modal ne devrait pas comporter de barre de défilement. Cette option est ajoutée seulement en cas de nécessité, et la barre de défilement doit être désactivée de la page en arrière-plan pour éviter tout conflit.

Ne pas insérer de données complexes, d'images ni de tableaux.

Contenu selon les variantes :

- **Dialogue d'alerte** : contient un message ainsi qu'un ou plusieurs boutons d'action.
- **Dialogue de confirmation** : peut inclure des champs de formulaire, mais ne doit pas remplacer un formulaire complet. Par exemple, il peut servir à renommer le nom d'un dossier et à le sauvegarder.
- **Dialogue d'action** : requiert la complétion de un à quatre champs de formulaire.

**Titre du dialogue modal** — Le dialogue modal comprend toujours un titre.

**Bouton de fermeture** — Dans le cas d'une action obligatoire, le bouton de fermeture n'est pas affiché. L'utilisateur doit alors compléter l'action en choisissant l'une des options proposées dans le dialogue.

## Composition

**Dialogue modal (complet)** — Positionnement et alignement : centré horizontalement et verticalement dans la fenêtre. Dimensions : hauteur et largeur variables en fonction du contenu et du support. La largeur maximale est de 600 px. Toutes les caractéristiques restent les mêmes au format mobile.

**Contenu du dialogue modal** — Espacements : pour les espacements et les caractéristiques entre les différents éléments de contenu présents dans le dialogue d'action, consulter les fiches des composants respectifs.

**Bouton(s)** — Positionnement et alignement : en format bureau, les boutons sont alignés en bas à droite et leur ordre est Tertiaire → Secondaire → Principal. En format mobile, si le libellé d'un bouton d'action est trop long, il est possible de placer les boutons un en dessous de l'autre et leur ordre devient Principal → Secondaire → Tertiaire. Dimensions : pour les dimensions et les styles de boutons, consulter la fiche Boutons. Espacements : pour les espacements et les caractéristiques entre les boutons, consulter la fiche Boutons.

**Fond assombri** — Dimensions : le fond assombri couvre 100 % de la fenêtre et rend la page en arrière-plan inactive.

## Comportements

**Dialogue modal (complet)** — Le dialogue demeure affiché jusqu'à ce que l'utilisateur prenne une décision. Il n'apparaît jamais par défaut : il est uniquement déclenché par une action de l'utilisateur. Lorsque le dialogue modal est activé, l'arrière-plan de la page devient plus sombre pour qu'il soit en évidence.

Le dialogue modal peut être fermé de plusieurs façons :

- Bouton de fermeture : cliquer ou taper sur le bouton situé en haut à droite.
- Clavier : utiliser la touche Échap.
- Clic sur l'arrière-plan : cliquer sur la zone grisée en dehors de la feuille permet de la fermer.

Dans le cas d'une action obligatoire, ces options de fermeture ne sont pas offertes : aucun bouton de fermeture ni clic extérieur n'est permis. L'utilisateur doit alors choisir l'une des actions proposées dans le dialogue.

**Fond assombri** — Le fond assombri rend la page en arrière-plan inactive.

## Interaction

**Souris** — Cliquer sur l'icône de fermeture « X » pour fermer le dialogue modal ; cliquer sur un bouton pour exécuter l'action associée.

**Clavier** — Utiliser la touche Échap pour fermer le dialogue modal ; naviguer entre les éléments avec la touche Tab et activer un bouton avec Entrée.

## Mises à jour

- 16 septembre 2026 — Remplacement des icônes Linearicons par les icônes Material Symbols
- 2 décembre 2025 — Précisions concernant la fermeture du dialogue modal
- 29 octobre 2025 — Modification du visuel de l'icône de fermeture
- 15 août 2025 — Simplification et standardisation de la structure de la fiche
- 15 août 2023 — Amélioration de la section Comment l'utiliser
- 12 août 2021 — Mise en ligne de la fiche

Dernière mise à jour : 19 novembre 2026
