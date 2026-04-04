---
name: quebec-design-navigation-verification-profil-utilisateur
description: Utiliser ce skill quand il faut evaluer la qualite UX, structurelle et linguistique d'une page de profil utilisateur ou de preferences dans un contexte authentifie.
---

# Verificateur UX profil utilisateur

## Objectif

Detecter les frictions d'un espace profil.

## Quand l'utiliser

- revue d'une page profil ;
- analyse d'une baisse de completion ;
- verification avant publication.

## Entrees attendues

- structure de page ;
- sections ;
- messages d'etat ;
- actions de securite.

## Sorties attendues

- constats UX ;
- ecarts i18n/accessibilite ;
- recommandations prioritaires.

## Regles de decision

Verifier la separation entre informations personnelles, preferences, securite et sessions.

## Contraintes

- cadre authentifie ou admin ;
- actions critiques facilement identifiables ;
- contenu traduisible.

## Exemple de prompt

`Evalue la page de profil de ce portail authentifie.`
