---
name: quebec-design-backstage-entity-page-guidelines
description: Encadrer les adaptations Quebec des entity pages Backstage sans casser les extensions. Utiliser ce skill quand une demande porte sur Entity Page Guidelines Backstage Quebec dans l ecosysteme quebec-design et Backstage.
---

# Entity Page Guidelines Backstage Quebec

## But

Encadrer les adaptations Quebec des entity pages Backstage sans casser les extensions.

## Portee

- niveau d action : patron d usage ;
- mode principal : safe for plugins avec garde-fous ;
- resultat attendu : gabarits, exemples, garde-fous et criteres de validation ;
- contexte : collection de skills quebec-design pour Web, React TypeScript et Backstage.

## Quand l utiliser

- quand une demande vise explicitement Entity Page Guidelines Backstage Quebec ;
- quand une page, un plugin ou un composant doit appliquer la conformite Quebec sans casser Backstage ;
- quand il faut distinguer clairement le mode plugin compatible du mode page maitrisee.

## Quand ne pas l utiliser

- si le besoin consiste a remplacer le shell global de Backstage ;
- si la demande vise un composant hors perimetre sans impact sur Entity Page Guidelines Backstage Quebec ;
- si un skill plus specialise du depot couvre deja exactement le besoin.

## Compatibilite Backstage

- statut : safe for plugins avec garde-fous ;
- niveau : patron d usage ;
- peut modifier : presentation locale, structure de contenu interne a la page, wrappers et comportements de surface ;
- ne doit pas modifier : routeur Backstage, contrats d extension, structure globale du shell et points d integration des plugins ;
- risques de compatibilite : double shell, duplication de navigation, divergence de tokens, regressions clavier, perte de compatibilite plugin ;
- garde-fous : conserver Backstage comme squelette, reutiliser les tokens et wrappers du depot, documenter toute derogation, verifier au moins un cas plugin tiers et un cas page interne quand applicable.

Ce skill est acceptable dans des plugins si l adaptation reste locale, reversible et testee sur plusieurs pages.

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

- mode A compatibilite plugin ;
- mode B experience Quebec enrichie ;
- adaptation locale documentee

## Etats

- etat nominal ;
- etat limite ou degradable ;
- etat responsive ;
- etat d erreur si applicable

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
