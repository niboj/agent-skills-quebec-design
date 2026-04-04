---
name: quebec-design-backstage-layout-gouvernemental
description: Maintenir le skill legacy de layout gouvernemental Backstage comme alias documente vers le layout Quebec maitrise. Utiliser ce skill quand une demande porte sur Layout gouvernemental Backstage Quebec dans l ecosysteme quebec-design et Backstage.
---

# Layout gouvernemental Backstage Quebec

## But

Maintenir le skill legacy de layout gouvernemental Backstage comme alias documente vers le layout Quebec maitrise.

## Portee

- niveau d action : layout ;
- mode principal : reserved for owned pages ;
- resultat attendu : gabarits, exemples, garde-fous et criteres de validation ;
- contexte : collection de skills quebec-design pour Web, React TypeScript et Backstage.

## Quand l utiliser

- quand une demande vise explicitement Layout gouvernemental Backstage Quebec ;
- quand une page, un plugin ou un composant doit appliquer la conformite Quebec sans casser Backstage ;
- quand il faut distinguer clairement le mode plugin compatible du mode page maitrisee.

## Quand ne pas l utiliser

- si le besoin consiste a remplacer le shell global de Backstage ;
- si la demande vise un composant hors perimetre sans impact sur Layout gouvernemental Backstage Quebec ;
- si un skill plus specialise du depot couvre deja exactement le besoin.

## Compatibilite Backstage

- statut : reserved for owned pages ;
- niveau : layout ;
- peut modifier : layout complet, en tete de page, fil d Ariane, sections editoriales, conteneurs et wrappers ;
- ne doit pas modifier : shell global de Backstage pour tout le site, routeur central, navigation des plugins tiers et contrats d extension ;
- risques de compatibilite : double shell, duplication de navigation, divergence de tokens, regressions clavier, perte de compatibilite plugin ;
- garde-fous : conserver Backstage comme squelette, reutiliser les tokens et wrappers du depot, documenter toute derogation, verifier au moins un cas plugin tiers et un cas page interne quand applicable.

Ce skill est reserve aux routes internes, pages maitrisees et plugins developpes par l equipe.

## Structure attendue

- SKILL.md pour le cadrage ;
- template.html pour le gabarit HTML semantique ;
- template.tsx pour le gabarit React TypeScript ;
- examples/example-wrapper.tsx pour un usage de surcouche ou de wrapper ;
- examples/example-plugin-safe.tsx pour le mode A ;
- examples/example-owned-page.tsx pour le mode B ;
- examples/example-anti-pattern.tsx pour un contre exemple ;
- notes-accessibilite.md pour les controles WCAG 2.2 AA ;
- checklist.md pour la validation finale.

## Regles de contenu

- rediger en francais clair, simple et institutionnel ;
- traiter le francais comme langue canonique et source de reference des cles ;
- sortir tous les libelles visibles dans des ressources de traduction ;
- expliciter ce qui est safe for plugins et ce qui est reserved for owned pages ;
- ne pas presenter un layout gouvernemental complet comme solution universelle.

## Regles d accessibilite

- viser WCAG 2.2 AA ;
- utiliser HTML semantique, landmarks coherents et titre principal unique ;
- garantir focus visible, navigation clavier et ordre de tabulation stable ;
- verifier contrastes, etats d erreur, aides et annonces ;
- accepter un allongement d au moins 50 pour cent des textes visibles.

## Variantes

- mode de reference pour page maitrisee ;
- variante dense pour contenu ou donnees ;
- variante avec header leger quand le shell Backstage reste visible

## Etats

- etat nominal ;
- etat de chargement ;
- etat d erreur ou vide ;
- etat mobile et zoom

## Gabarit HTML

- utiliser template.html comme base semantique ;
- conserver une hierarchie de titres lisible et des sections nommees ;
- montrer ce qui releve de Backstage et ce qui releve de la surcouche Quebec ;
- ne jamais recreer un shell monolithique pour un simple exemple.

## Gabarit React

- utiliser template.tsx comme base React TypeScript stricte ;
- garder une API lisible, minimale et composee ;
- reutiliser les ressources de traduction pour tous les libelles visibles ;
- preferer des wrappers et conteneurs compatibles aux substitutions brutales.

## Exemple Backstage

- examples/example-wrapper.tsx montre un usage leger et compatible ;
- examples/example-plugin-safe.tsx montre le mode A ;
- examples/example-owned-page.tsx montre le mode B ;
- examples/example-anti-pattern.tsx montre ce qu il ne faut pas faire.

## Erreurs frequentes

- remplacer le shell global de Backstage pour un besoin local ;
- imposer un layout Quebec complet a un plugin tiers ;
- dupliquer des styles au lieu d utiliser themes et tokens ;
- coder en dur des libelles visibles ou des messages systeme ;
- oublier la verification responsive, clavier et theme sombre.

## Criteres d acceptation

- le niveau d action et le statut Backstage sont explicites ;
- les fichiers compagnons existent et racontent le meme comportement ;
- les exemples distinguent mode A, mode B et anti pattern ;
- les garde-fous de compatibilite plugin sont visibles ;
- les regles de contenu, d accessibilite et d internationalisation sont coherentes avec le depot.

## References internes

- documentation/backstage/README.md
- documentation/backstage/architecture-integration.md
- documentation/backstage/thematisation-et-wrappers.md
- documentation/architecture-applicative/README.md
- documentation/architecture-applicative/fondations/layout.md
- documentation/architecture-applicative/fondations/header.md
- documentation/architecture-applicative/fondations/navigation.md
- documentation/architecture-applicative/fondations/internationalisation.md
- documentation/exigences-ui.md
- documentation/langue-et-localisation.md
- documentation/internationalisation/README.md
- documentation/internationalisation/backstage.md
- AGENTS.md
