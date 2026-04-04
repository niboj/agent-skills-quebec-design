---
name: quebec-design-referentiel-contenu-types-contenus-libelles-boutons
description: Utiliser ce skill quand il faut documenter ou adapter le sujet Libellés des boutons du referentiel Quebec.ca avec gabarit, controles et exemple de transposition dans le depot.
---

# Libellés des boutons

## Objectif

Produire ou reviser une fiche sur Libellés des boutons alignee sur le referentiel du Systeme de design gouvernemental du Quebec.

## Quand l utiliser

- creation d une page de documentation sur Libellés des boutons ;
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

- Intention éditoriale
- Public cible
- Règles de ton ou de langue
- Structure attendue du contenu
- Exemples à favoriser et à éviter
- Contrôle de conformité avant publication

## Exemple de prompt

`Prépare une fiche Libellés des boutons alignée sur /quebec/contenu/types-contenus/libelles-boutons avec gabarit, contrôles et exemple adapté au dépôt.`

## Source

- URL de depart: `https://design.quebec.ca/contenu/types-contenus/libelles-boutons`
- route documentaire cible: `/quebec/contenu/types-contenus/libelles-boutons`


<!-- referentiel-harmonise:start -->
## But

Utiliser ce skill pour cadrer une regle editoriale, un type de contenu ou un regroupement du referentiel Contenu sans repartir de zero et en conservant la compatibilite avec les usages du depot.

## Quand l’utiliser

- lorsque la demande porte directement sur libellés des boutons ;
- lorsque le besoin consiste a documenter, adapter, illustrer ou verifier ce sujet ;
- lorsque le depot doit aligner sa documentation ou ses exemples sur la reference officielle.
- lorsque des wrappers Backstage ou des pages internes ont besoin de libelles d action courts, explicites et traduisibles.

## Quand ne pas l’utiliser

- si le besoin porte sur une section plus large que cet element ;
- si la demande vise uniquement un audit technique hors cadre referentiel ;
- si la reponse attendue ne depend pas du sujet traite par cette fiche.

## Structure attendue

- intention editoriale ;
- structure semantique du contenu ;
- exemples conformes et points a eviter ;
- gabarits HTML et React dans `template.html` et `template.tsx` ;
- exemples dans `examples/` ;
- controles dans `checklist.md` et `notes-accessibilite.md`.

## Règles de contenu

- rediger en francais clair, stable et institutionnel ;
- conserver une structure editoriale orientee tache ;
- montrer au moins un exemple conforme et un exemple a eviter ;
- preciser les decisions de ton, de langue et de portee quand elles s'appliquent.

## Règles d’accessibilité

- viser WCAG 2.2 AA pour les exemples et contenus proposes ;
- conserver une hierarchie de titres coherent ;
- rediger des liens, boutons et libelles compréhensibles hors contexte ;
- prevoir la lecture au clavier, au lecteur d'ecran et sur petit ecran.

## Variantes

- exemple minimal ;
- exemple avance avec cas limites ;
- adaptation au contexte `quebec-design`.
- adaptation au contexte Backstage pour boutons de plugin compatibles et actions de pages maitrisees.

## États

- version conforme ;
- version a corriger ;
- avant/apres lorsque le sujet s'y prete ;
- cas de contenu long ou dense.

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

- rester trop generique ou abstrait ;
- ecrire des exemples qui ne montrent pas la bonne structure ;
- ne pas distinguer contenu conforme et contenu a eviter ;
- oublier la langue, le ton ou la clarte des libelles.

## Critères d’acceptation

- le skill renvoie vers tous les fichiers compagnons attendus ;
- les exemples montrent clairement le conforme et l'a-corriger ;
- la checklist editoriale est exploitable avant publication ;
- les exigences d'accessibilite et de langue sont explicites.

## Références internes

- `checklist.md`
- `notes-accessibilite.md`
- `template.html`
- `template.tsx`
- `examples/example-basic.html`
- `examples/example-advanced.html`
- `examples/example-basic.tsx`
- `examples/example-advanced.tsx`
- `documentation/langue-et-localisation.md`
- `documentation/internationalisation/README.md`
- `documentation/backstage/thematisation-et-wrappers.md`
- `documentation/conformite-accessibilite.md`
- `skills/quebec-design-backstage-button/SKILL.md`
- `/quebec/contenu/types-contenus/libelles-boutons`
<!-- referentiel-harmonise:end -->
