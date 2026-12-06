# Feuille

La feuille est utilisée pour afficher du contenu secondaire sans interrompre la tâche principale de l'utilisateur. Elle est moins intrusive qu'un dialogue modal, mais permet tout de même de mettre en avant la consultation d'informations.

## Quand l'utiliser

- Pour afficher des informations complémentaires qui ne sont pas essentielles à la tâche en cours.
- Lorsque l'on souhaite mettre à disposition un texte explicatif, une définition ou un contenu secondaire sans recourir à un dialogue modal.
- Lorsque l'espace est limité, notamment sur mobile, et que l'utilisateur doit pouvoir consulter les informations sans perdre le contexte de la page.

La feuille est utilisée autant au format mobile qu'au format bureau en complément d'autres composants, tels que la note et l'infobulle :

- Au format mobile, elle s'affiche par défaut lorsque l'utilisateur interagit avec les composants infobulles et notes.
- Au format bureau, la feuille est utilisée uniquement pour le composant infobulles lorsqu'il y a trop de contenu à afficher. Son utilisation doit être uniforme à l'ensemble des occurrences du composant ; deux affichages ne peuvent cohabiter.

## Quand ne pas l'utiliser

- Lorsque vous devez afficher des informations essentielles à la tâche en cours : ce composant est destiné à des contenus secondaires.
- Pour afficher des contrôles interactifs complexes comme des formulaires ou des boutons d'action principaux.
- Lorsque qu'une interaction immédiate et critique est requise : privilégier un dialogue modal ou une autre approche plus appropriée.

## Anatomie

- Libellé de la feuille
- Contenu de la feuille
- Icône de fermeture
- Barre de défilement
- Fond assombri

## Contenus

**Titre de la feuille** — Même si un titre n'est pas obligatoire, il est fortement recommandé d'en inclure un pour :

- donner un contexte immédiat aux utilisateurs de lecteurs d'écran,
- améliorer l'expérience clavier en fournissant un point de repère stable,
- respecter le principe de « perceivable content » du WCAG.

Le titre doit être court, clair et représenter fidèlement le contenu de la feuille.

**Contenu de la feuille** — Le contenu de la feuille doit être court et clair. Il peut inclure du texte et des liens. Le contenu ne doit pas comporter d'éléments interactifs complexes.

## Composition

**Feuille (complète)** — Positionnement et alignement : fixée en bas de l'écran. Dimensions : la hauteur de la feuille mesure au maximum un tiers de la fenêtre et au minimum 320 px pour garantir un confort de lecture. La feuille doit s'adapter à 100 % de la largeur.

**Titre et contenu de la feuille** — Alignement et positionnement : titre et contenu alignés à gauche, selon la grille utilisée. Dimensions : la largeur maximale du contenu est de 825 px.

**Fond assombri** — Dimensions : le fond assombri couvre 100 % de la fenêtre et rend la page en arrière-plan inactive.

## Comportements

**Feuille (complète)** — La feuille s'affiche uniquement à la suite d'une action explicite de l'utilisateur, par exemple en cliquant sur l'icône de l'infobulle. Elle ne doit pas apparaître automatiquement au survol ni au chargement de la page.

Lorsqu'elle est affichée, la feuille fonctionne en mode modal :

- Le contenu de la page en arrière-plan est grisé et désactivé afin d'empêcher toute interaction.
- L'utilisateur ne peut interagir qu'avec les éléments présents dans la feuille.

La feuille peut être fermée de plusieurs façons :

- Bouton de fermeture : cliquer ou taper sur le bouton situé en haut à droite.
- Clavier : utiliser la touche Échap.
- Clic sur l'arrière-plan : cliquer sur la zone grisée en dehors de la feuille permet de la fermer.

Pour l'accessibilité :

- À l'ouverture de la feuille, le focus clavier est transféré vers le titre de la feuille si celui-ci existe. Si aucun titre n'est présent, le focus est transféré vers un élément focusable invisible ou vers le container de la feuille marqué avec les paramètres appropriés.
- La navigation dans la feuille doit être contenue dans la feuille tant qu'elle est ouverte (focus trap), afin d'éviter que l'utilisateur perde le contexte.
- À la fermeture, le focus revient automatiquement à l'élément déclencheur (par exemple, l'icône ou le lien ayant ouvert la feuille).

**Contenu de la feuille** — Lorsque le contenu dépasse la hauteur maximale autorisée, un défilement vertical s'active uniquement dans la feuille. Le défilement de la page en arrière-plan est désactivé, puisque le contenu de fond est grisé et verrouillé pour empêcher toute interaction. Pour l'accessibilité, le défilement doit être possible au clavier (touches fléchées, page haut/bas) et compatible avec les technologies d'assistance.

**Fond assombri** — Pour des raisons d'accessibilité, le fond assombri rend la page en arrière-plan inactive.

## Interaction

**Souris** — Cliquer sur le bouton de fermeture pour fermer la feuille ; cliquer sur le contenu pour interagir avec les liens ou les informations supplémentaires ; utiliser la molette pour faire défiler le contenu.

**Clavier** — Utiliser la touche Échap pour fermer la feuille ; utiliser Tab pour naviguer dans les liens et éléments ; utiliser les touches fléchées haut/bas ou Page haut/Page bas pour faire défiler le contenu ; utiliser Entrée pour activer un lien ; focus confiné à la feuille tant qu'elle est ouverte pour maintenir le contexte de l'utilisateur.

## Mises à jour

- 16 septembre 2026 — Remplacement des icônes Linearicons par les icônes Material Symbols
- 2 décembre 2025 — Mise à jour de la fiche (plusieurs ajustements aux niveaux du comportement, des contextes d'utilisations et des visuels)
- 17 septembre 2025 — Ajustement du positionnement des éléments dans les visuels
- 13 août 2025 — Simplification et standardisation de la structure de la fiche
- 12 août 2022 — Mise en ligne de la fiche

Dernière mise à jour : 19 novembre 2026
