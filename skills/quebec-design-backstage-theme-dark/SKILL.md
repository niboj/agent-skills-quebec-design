---
name: quebec-design-backstage-theme-dark
description: Concevoir, documenter, verifier ou adapter la variante sombre Quebec compatible avec Backstage. Utiliser ce skill quand une demande porte sur Theme sombre Backstage Quebec dans le contexte de compatibilite Backstage et de conformite Quebec du depot.
---

# Theme sombre Backstage Quebec

## But

Produire une implementation, une recommandation ou un cadrage reutilisable pour la variante sombre Quebec compatible avec Backstage, sans compromettre l'approche Backstage retenue par .

## Portee

- niveau d'action : theme ;
- contexte principal : safe for plugins ;
- usage cible : la variante sombre Quebec compatible avec Backstage ;
- livrables : , gabarits, exemples, notes d'accessibilite et checklist.

## Quand l'utiliser

- quand une demande vise explicitement Theme sombre Backstage Quebec ;
- quand une page, un plugin ou un composant Backstage doit respecter la conformite Quebec par surcouche compatible ;
- quand il faut distinguer ce qui est sur pour tous les plugins de ce qui est reserve aux pages maitrisees.

## Quand ne pas l'utiliser

- si le besoin releve d'un shell Backstage complet qui remplacerait l'application ;
- si le besoin concerne uniquement une page Web hors Backstage sans impact sur cette capacite ;
- si un autre skill plus specialise couvre deja precisement le composant ou le gabarit vise.

## Compatibilite Backstage

- mode principal : safe for plugins ;
- niveau : theme ;
- peut modifier : surfaces, contrastes, focus, elevations et etats en theme sombre ;
- ne doit pas modifier : mecanique globale du shell Backstage et logique fonctionnelle ;
- risques de compatibilite : double shell, duplication de navigation, divergence visuelle, rupture de focus ou d'API ;
- garde-fous : conserver Backstage comme squelette, limiter les surcharges globales, documenter toute derogation et tester au moins un plugin tiers et une page interne maitrisee quand applicable.

## Structure attendue

-  pour le cadrage et les regles ;
-  pour un gabarit semantique minimal ;
-  pour un gabarit React TypeScript ;
-  pour les usages Backstage ;
-  pour les controles WCAG 2.2 AA ;
-  pour la validation finale.

## Regles de contenu

- rediger en francais clair et institutionnel ;
- expliciter la distinction entre plugin tiers et page interne maitrisee ;
- utiliser des libelles visibles provenant de ressources de traduction ;
- documenter les limites, variantes et anti-modeles ;
- ne pas presenter un layout gouvernemental comme universel s'il est reserve a des routes internes.

## Regles d'accessibilite

- viser WCAG 2.2 AA ;
- utiliser HTML semantique et noms accessibles explicites ;
- documenter focus visible, navigation clavier, annonces et contrastes ;
- verifier petits ecrans, zoom navigateur et allongement d'au moins 50 % des textes ;
- ne jamais faire porter le sens uniquement par la couleur.

## Variantes

- theme sombre standard ;

## Etats



## Gabarit HTML

- utiliser  comme base semantique ;
- conserver une hierarchie de titres lisible ;
- montrer explicitement les zones structurelles qui appartiennent au shell Backstage et celles qui appartiennent a la couche Quebec.

## Gabarit React

- utiliser  comme base React TypeScript ;
- conserver une API minimale, lisible et compatible avec les wrappers ou pages Backstage ;
- sortir tous les libelles visibles dans une ressource de traduction.

## Exemple Backstage

-  illustre un usage compatible ou leger ;
-  montre le mode A ;
-  montre le mode B ;
-  montre ce qu'il ne faut pas faire.

## Erreurs frequentes

- remplacer le shell global Backstage pour un besoin local ;
- imposer un layout Quebec complet a un plugin tiers ;
- multiplier les styles locaux au lieu d'utiliser les tokens et themes ;
- oublier la traduction des libelles visibles ;
- presenter comme universel un pattern reserve aux pages internes.

## Criteres d'acceptation

- le skill expose clairement son niveau d'action et son mode Backstage ;
- les gabarits HTML et React racontent le meme comportement ;
- les exemples distinguent plugin tiers, page interne et anti-pattern ;
- la checklist permet une revue reutilisable ;
- les garde-fous de compatibilite plugin sont explicites.

## References internes

- 
- 
- 
- 
- 
- 
- 
- 
- 
- 
- 
- 
- 
- 
