---
name: quebec-design-i18n-typescript-safety
description: Utiliser ce skill quand il faut securiser i18next et react-i18next en TypeScript avec `CustomTypeOptions`, typage des ressources, namespace par defaut et experience de developpement stricte.
---

# TypeScript Safety

## Objectif

Outiller le typage des ressources i18next pour limiter les erreurs de cles et fiabiliser les gabarits TypeScript.

## Quand l'utiliser

- projet TypeScript strict ;
- ajout de `CustomTypeOptions` ;
- typage des ressources et du `defaultNS` ;
- revue de la DX autour des cles de traduction.

## Entrees attendues

- structure des ressources ;
- namespaces existants ;
- niveau de strictesse TypeScript ;
- outillage de build.

## Sorties attendues

- configuration de typage recommandee ;
- structure de declarations ;
- decisions sur le namespace par defaut ;
- limites et impacts DX.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/internationalisation/architecture-i18n.md`

2. Definir le typage.
- ressources de reference ;
- `CustomTypeOptions` ;
- `defaultNS` ;
- declarations partages.

3. Verifier l'integration.
- build TypeScript ;
- autocomplete ;
- erreurs de cles ;
- compatibilite avec les gabarits.

4. Finaliser.
- documenter les conventions ;
- prevoir l'evolution du schema.

## Regles de decision

- garder TypeScript strict ;
- faire du francais la ressource de reference si elle est canonique ;
- si l'extraction et la generation de types doivent etre automatisees, utiliser aussi `quebec-design-i18n-extraction-linting-and-sync`.

## Exemples de prompt

`Ajoute le typage i18next a ce projet TypeScript avec CustomTypeOptions.`

`Diagnostique pourquoi mes cles react-i18next ne sont pas typees correctement.`
