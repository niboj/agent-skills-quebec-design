# Champ texte

Source : https://design.quebec.ca/design/composants/formulaire/champ-texte

Mode : specs

Spécifications
Cette section présente les détails techniques sur la composition et les comportements, s’il y a lieu. Les spécifications techniques détaillées sont disponibles dans la trousse de design.
Composition
Cette section documente le positionnement, les dimensions et les espacements des éléments constitutifs du composant.
Champ texte (complet)
Positionnement et alignement : Les champs texte sont placés les uns au-dessus des autres par défaut. Dans le format bureau, deux champs peuvent être placés côte à côte seulement s’ils sont complémentaires.
Espacements : L’espacement vertical entre la zone de saisie d’un champ et le libellé du champ immédiatement suivant est de 32 px. Une gouttière de 32 px doit se trouver entre les champs placés sur une même ligne.
Libellé et précision
Dimensions : Le libellé et la précision peuvent être plus larges que la zone de saisie de texte, sans toutefois dépasser 825 px.
Zone de saisie de texte (champ texte d’une seule ligne)
Dimensions : La largeur du champ texte peut varier entre cinq grandeurs selon les besoins. Les formats de largeur disponibles, leurs capacités en caractères et leurs usages typiques sont documentés dans l’onglet « Vue d’ensemble », section Contenus.
Zone de saisie de texte (champ texte multiligne)
Dimensions : Hauteur minimale de 56 px (~2 lignes). Hauteur maximale recommandée : 284 px. Sa largeur est Extra-large.
Indicateur du nombre de caractères restants (champ multiligne)
Positionnement et alignement : L’indicateur du nombre de caractères restants est aligné à droite du champ texte multiligne.
Dimensions : Il occupe la même largeur que le champ multiligne auquel il est associé.
Messages d’erreurs
Message d’erreur sur un champ obligatoire
Voir la page « Message d’erreur » pour les indications sur ce composant.
Message d’erreur concernant le nombre de caractères restants
Positionnement et alignement : Sous le champ texte multiligne, en remplacement de l’indicateur du nombre de caractères restants.
Comportements
Description des interactions possibles avec les éléments du composant, y compris l’utilisation de la souris et du clavier pour naviguer et effectuer des actions.
Fonctionnel
Fonctionnalités principales et secondaires, ainsi que leur comportement et les actions qu’ils déclenchent.
Validation
La validation se déclenche de préférence lorsque le champ perd le focus, jamais pendant la saisie active.
Débordement
Champ d’une seule ligne : En cas de contenu trop long pour une ligne, le texte peut défiler horizontalement dans la zone de saisie de texte lors du déplacement du curseur.
Champ multiligne : Si le contenu dépasse la zone verticale, l’utilisateur peut ajuster la taille de la zone de saisie de texte avec la poignée de redimensionnement ou faire défiler verticalement le contenu à l’intérieur du conteneur défini.
Champ désactivé
Un champ désactivé ne peut pas recevoir le focus, ne déclenche aucune validation et sa valeur n’est pas soumise avec le formulaire
Champ en lecture seule
Un champ en lecture seule peut recevoir le focus et sa valeur est soumise avec le formulaire. La saisie est bloquée : l’utilisateur peut sélectionner et copier le contenu, mais ne peut pas le modifier.
Libellé
Le libellé doit être explicitement lié au champ (for/id ou aria-labelledby).
L’indicateur de champ obligatoire doit être visible et programmatique (aria-required).
Précision
La précision peut être associée au champ via l’attribut aria-describedby.
Zone de saisie de texte
Type de clavier adapté (type="email" pour un courriel).
Espace réservé (placeholder)
L’espace réservé disparaît dès que l’utilisateur saisit du texte.
Valeur
Si une valeur est pré-remplie, elle doit être validée et modifiable si nécessaire.
Messages d’erreur
Messages d’erreur liés par aria-describedby.
Indicateur du nombre de caractères restants (champ multiligne)
L’indicateur du nombre de caractères restants doit mettre à jour le compte de manière dynamique. Lorsque le nombre maximal de caractères est dépassé, l’indicateur bascule en état d’erreur et affiche le nombre de caractères excédentaires (exemple : « 5 caractères en trop »).
L’indicateur est rendu avec aria-live="polite", ce qui signifie que les technologies d’assistance annoncent sa valeur dès qu’elle change. Pour éviter une annonce à chaque frappe, la mise à jour de l’indicateur doit être différée d’environ 1 000 ms après la dernière saisie (debounce).
Un message d’erreur complémentaire peut s’afficher sous l’indicateur si une validation à l’envoi est configurée.
Interaction
Assistance sur la manière d’interagir avec le composant, que ce soit via la souris ou le clavier.
Souris
Instructions sur l’interaction avec le composant via la souris :
- Cliquer dans la zone de saisie pour y placer le curseur.
- Double-cliquer pour sélectionner un mot ; triple-cliquer pour tout sélectionner.
- Cliquer et glisser pour sélectionner une portion de texte.
- Clic droit pour ouvrir le menu contextuel du navigateur (couper, copier, coller, etc.).
- Cliquer en dehors du champ pour retirer le focus et déclencher la validation.
- Champ texte multiligne uniquement : Cliquer et glisser la poignée en bas à droite pour ajuster la hauteur du champ.
- Survoler un champ désactivé affiche le curseur not-allowed ; aucune interaction n’est possible.
- Cliquer dans un champ en lecture seule place le curseur dans le texte et permet la sélection, mais pas la saisie.
Clavier
Instructions sur l’interaction avec le composant via le clavier :
- Tab/Shift + Tab : naviguer vers le champ suivant ou précédent.
- Touches directionnelles : déplacer le curseur caractère par caractère (gauche, droite) ou ligne par ligne (haut, bas dans un champ multiligne).
- Ctrl + touches directionnelles : déplacer le curseur mot par mot.
- Début/Fin : aller au début ou à la fin du contenu.
- Shift + touches directionnelles : étendre la sélection.
- Ctrl + A/C/X/V/Z : sélectionner tout, copier, couper, coller, annuler.
- Suppr/Retour arrière : supprimer le caractère suivant ou précédent.
- Champ texte d’une seule ligne uniquement : Entrée soumet le formulaire si configuré en ce sens.
- Champ texte multiligne uniquement : Entrée insère un saut de ligne (ne soumet pas le formulaire).
- Un champ désactivé est ignoré lors de la navigation par Tab.
- Un champ en lecture seule est atteignable par Tab ; le contenu peut être sélectionné avec Shift + touches directionnelles et copié avec Ctrl + C, mais aucune saisie n’est possible.
<div aria-labelledby="nav-c300111-tab2" class="tab-pane fade" id="nav-c300111-c3"
