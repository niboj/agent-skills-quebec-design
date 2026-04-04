# Chrome de page quebec.ca

## Quand charger cette reference

- si la demande vise le look and feel global d'une page `quebec.ca` ;
- si un doute existe entre composant SDG et composition de page ;
- si le footer complet semble manquer apres integration d'un composant unique.

## Sources a comparer

- `https://design.quebec.ca/` pour les fondations, composants et modeles ;
- `https://www.quebec.ca/` pour la composition reelle d'une page complete et son shell visible.

## Checklist minimale du shell

- header PIV ;
- zone d'entree ou hero ;
- navigation thematique ;
- bandeau footer institutionnel ;
- footer legal ou technique inferieur.

## Regle de decision sur le footer

- un composant de footer inferieur ne remplace pas a lui seul le bandeau footer institutionnel ;
- ne pas assimiler le footer complet a `qc-piv-footer` seul ;
- la parite visuelle minimale du footer de type `quebec.ca` est `bandeau institutionnel + footer inferieur`.

## Heuristique de mapping

- composant SDG : element reutilisable autonome ;
- composition locale : assemblage de plusieurs composants ou primitives du depot ;
- shell de page : structure editoriale globale propre a `quebec.ca`.

## Assemblage de reference

- `section institutionnelle personnalisee` + `footer inferieur SDG`

## Anti-modele

- integrer un composant de footer, constater qu'il manque le grand bandeau bleu, puis supposer que le depot ou la trousse est incomplet.
