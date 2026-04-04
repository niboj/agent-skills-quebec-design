---
name: quebec-design-navigation-verification-menu-parametres
description: Utiliser ce skill quand il faut verifier qu'un menu de parametres respecte les regles du depot pour la gestion des preferences utilisateur, notamment le theme, l'accessibilite et la persistance.
---

# Verification de menu de parametres

## Objectif

Auditer un menu de parametres ou une page de parametres avant livraison.

## Quand l utiliser

- revue d'une zone utilitaire ;
- verification d'un controle de theme ;
- audit d'une page de parametres.

## Entrees attendues

- structure du menu ;
- liste des preferences exposees ;
- comportement clavier ;
- regles de persistance.

## Sorties attendues

- conformites ;
- ecarts ;
- corrections recommandees.

## Regles de decision

- verifier que le theme suit d'abord la preference systeme, puis la preference explicite utilisateur ;
- verifier que le controle de theme ne repose pas sur une icone seule ;
- verifier que le menu de parametres n'absorbe pas des fonctions relevant du menu utilisateur ou de la navigation principale ;
- verifier que le menu de parametres ne devient pas le seul point d'entree d'un contenu traduit ;
- verifier que le theme choisi s'applique a toute l'interface concernee et ne cree pas de melange clair/sombre non documente ;
- verifier que le theme sombre n'est pas presente comme substitut a un mode `high-contrast` ;
- verifier la persistance de la preference sans changement de contexte inattendu.

## Points de controle prioritaires

- nom accessible et etat d'ouverture ;
- ordre de tabulation et retour du focus ;
- libelles traduisibles et etat courant explicite ;
- presence d'une option systeme ou automatique si le depot suit `prefers-color-scheme` ;
- si une preference de langue est presente, verifier qu'elle reste secondaire et ne remplace pas le controle principal documente ;
- synchronisation entre menu de parametres, acces rapide eventuel et preference stockee.

## Exemple de prompt

`Verifie ce menu de parametres avec choix de theme et preferences d'affichage dans un portail client.`
