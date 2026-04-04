# Notes accessibilite

## Objectif

Rappeler les controles minimaux a effectuer sur un theme MUI Backstage avant diffusion.

## Points a verifier

- contraste minimal de 4.5:1 pour le texte courant ;
- lisibilite des surfaces `background.default`, `background.paper`, `divider` et `text.*` ;
- focus visible sur `Button`, `Tabs`, `TextField`, liens et controles de navigation ;
- etats `hover`, `selected`, `disabled` et `error` discernables sans dependre uniquement de la couleur ;
- compatibilite du mode sombre avec les textes secondaires, bordures et fonds ;
- espace suffisant pour un allongement d au moins 50 pour cent des libelles ;
- prise en charge correcte de `helperText`, `aria-describedby` et des messages d erreur.

## Points Backstage

- conserver le shell et les reperes natifs de Backstage ;
- ne pas rendre les plugins tiers moins lisibles ou moins navigables ;
- tester au moins une page plugin compatible et une page interne maitrisee ;
- verifier la coherence entre pile Backstage historique et composants MUI surcharges.
