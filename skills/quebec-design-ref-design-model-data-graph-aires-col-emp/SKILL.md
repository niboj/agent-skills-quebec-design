---
name: quebec-design-ref-design-model-data-graph-aires-col-emp
description: Utiliser ce skill quand il faut documenter ou adapter le sujet Graphique à aires empilées ou à colonnes empilées du referentiel Quebec.ca avec gabarit, controles et exemple de transposition dans le depot.
---

# Graphique à aires empilées ou à colonnes empilées

## Objectif

Produire ou reviser une fiche sur Graphique à aires empilées ou à colonnes empilées alignee sur le referentiel du Systeme de design gouvernemental du Quebec.

## Quand l utiliser

- creation d une page de documentation sur Graphique à aires empilées ou à colonnes empilées ;
- adaptation d une regle Quebec.ca dans `quebec-design` ;
- revue d un contenu existant pour le rapprocher du referentiel cible.

## Entrees attendues

- contexte du produit ou de la page ;
- public vise ;
- contraintes techniques ou editoriales ;
- ecarts connus avec le referentiel source.

## Sorties attendues

- structure de page ou de composant ;
- liste de controles de conformite ;
- exemple adapte au contexte local ;
- points ouverts a arbitrer.

## Regles de decision

- reprendre l intention du sujet avant de copier une structure ;
- preferer une adaptation concise et operationnelle ;
- expliciter les ecarts quand le depot ne peut pas suivre le referentiel a l identique.

## Gabarit

- Parcours ou besoin visé
- Sous-composants requis
- Structure de page ou de panneau
- Points de décision
- Contraintes de navigation et accessibilité
- Exemple de scénario complet

## Exemple de prompt

`Prépare une fiche Graphique à aires empilées ou à colonnes empilées alignée sur /quebec/design/modeles/visualisation-donnees/graphiques/aires-empilees-colonnes-empilees avec gabarit, contrôles et exemple adapté au dépôt.`

## Source

- URL de depart: `https://design.quebec.ca/design/modeles/visualisation-donnees/graphiques/aires-empilees-colonnes-empilees`
- route documentaire cible: `/quebec/design/modeles/visualisation-donnees/graphiques/aires-empilees-colonnes-empilees`


<!-- referentiel-harmonise:start -->
## But

Utiliser ce skill pour cadrer une regle, un composant, un modele ou un regroupement du referentiel Design sans repartir de zero et en conservant la compatibilite avec les usages du depot.

## Quand l’utiliser

- lorsque la demande porte directement sur graphique à aires empilées ou à colonnes empilées ;
- lorsque le besoin consiste a documenter, adapter, illustrer ou verifier ce sujet ;
- lorsque le depot doit aligner sa documentation ou ses exemples sur la reference officielle.

## Quand ne pas l’utiliser

- si le besoin porte sur une section plus large que cet element ;
- si la demande vise uniquement un audit technique hors cadre referentiel ;
- si la reponse attendue ne depend pas du sujet traite par cette fiche.

## Structure attendue

- intention du composant, de la base ou du modele ;
- structure semantique attendue ;
- variantes, etats et points de vigilance ;
- gabarits HTML et React dans `template.html` et `template.tsx` ;
- exemples dans `examples/` ;
- controles dans `checklist.md` et `notes-accessibilite.md`.

## Règles de contenu

- rester aligne sur la terminologie du referentiel Quebec.ca et du depot ;
- decrire l'intention avant de decrire la variante ;
- expliciter les limites d'usage, les cas frontiere et les ecarts locaux ;
- ne pas confondre composant, composition et shell de page.

## Règles d’accessibilité

- viser WCAG 2.2 AA sans descendre sous les exigences actuelles du depot ;
- utiliser HTML semantique et noms accessibles explicites ;
- documenter les etats de focus, contraste, clavier et annonces ;
- verifier les variantes mobile, bureau et textes longs.

## Variantes

- exemple minimal ;
- exemple avance avec cas limites ;
- adaptation au contexte `quebec-design`.

## États

- etat par defaut ;
- etat actif, ouvert ou selectionne selon le sujet ;
- etat desactive, erreur ou indisponible lorsque pertinent ;
- etat responsive ou compact lorsque le sujet l'exige.

## Gabarit HTML

- utiliser le fichier "template.html" comme point de depart ;
- conserver une structure semantique lisible et des libelles explicites.

## Gabarit React

- utiliser le fichier "template.tsx" comme point de depart ;
- produire un exemple React TypeScript sans dependance inutile.

## Exemples

- "examples/example-basic.html"
- "examples/example-advanced.html"
- "examples/example-basic.tsx"
- "examples/example-advanced.tsx"

## Erreurs fréquentes

- reproduire visuellement le sujet sans conserver son intention ;
- ne pas documenter les etats et variantes ;
- oublier les contraintes clavier, focus ou contraste ;
- proposer un exemple React et un exemple HTML qui divergent.

## Critères d’acceptation

- le skill renvoie vers tous les fichiers compagnons attendus ;
- les gabarits HTML et React sont coherents entre eux ;
- les variantes et etats principaux sont documentes ;
- la checklist permet une validation reutilisable.

## Références internes

- `checklist.md`
- `notes-accessibilite.md`
- `template.html`
- `template.tsx`
- `examples/example-basic.html`
- `examples/example-advanced.html`
- `examples/example-basic.tsx`
- `examples/example-advanced.tsx`
- `documentation/exigences-ui.md`
- `documentation/conformite-accessibilite.md`
- `documentation/architecture-applicative/fondations/navigation.md`
- `/quebec/design/modeles/visualisation-donnees/graphiques/aires-empilees-colonnes-empilees`
<!-- referentiel-harmonise:end -->
