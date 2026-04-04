---
name: quebec-design-referentiel-design-modeles-menu-navigation-principale
description: Utiliser ce skill quand il faut documenter ou adapter le sujet Menu de navigation principale du referentiel Quebec.ca avec gabarit, controles et exemple de transposition dans le depot.
---

# Menu de navigation principale

## Objectif

Produire ou reviser une fiche sur Menu de navigation principale alignee sur le referentiel du Systeme de design gouvernemental du Quebec.

## Quand l utiliser

- creation d une page de documentation sur Menu de navigation principale ;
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
- rappeler le principe `Priorite Plus` et l interdiction du menu hamburger lorsqu ils s appliquent ;
- verifier la separation entre bandeau PIV, navigation principale et actions utilitaires.

## Gabarit

- Parcours ou besoin visé
- Sous-composants requis
- Structure de page ou de panneau
- Points de décision
- Contraintes de navigation et accessibilité
- Exemple de scénario complet

## Exemple de prompt

`Prépare une fiche Menu de navigation principale alignée sur /quebec/design/modeles/menu-navigation-principale avec gabarit, contrôles et exemple adapté au dépôt.`

## Source

- URL de depart: `https://design.quebec.ca/design/modeles/menu-navigation-principale`
- route documentaire cible: `/quebec/design/modeles/menu-navigation-principale`


<!-- referentiel-harmonise:start -->
## But

Utiliser ce skill pour cadrer une regle, un composant, un modele ou un regroupement du referentiel Design sans repartir de zero et en conservant la compatibilite avec les usages du depot.

## Quand l’utiliser

- lorsque la demande porte directement sur menu de navigation principale ;
- lorsque le besoin consiste a documenter, adapter, illustrer ou verifier ce sujet ;
- lorsque le depot doit aligner sa documentation ou ses exemples sur la reference officielle.

## Quand ne pas l’utiliser

- si le besoin porte sur un element feuille plus precis du meme regroupement ;
- si la demande vise une implementation applicative sans rapport avec ce referentiel ;
- si une skill plus operationnelle du depot couvre deja directement la tache.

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

- page d'index ou de regroupement ;
- page feuille du meme sujet ;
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
- `/quebec/design/modeles/menu-navigation-principale`
<!-- referentiel-harmonise:end -->
