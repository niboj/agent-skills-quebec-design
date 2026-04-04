---
name: plantuml-reference-syntaxe
description: Utiliser ce skill quand il faut retrouver rapidement la syntaxe PlantUML d un type de diagramme, d un mot-cle, d une relation ou d un patron courant, afin de produire ou corriger un diagramme PlantUML avec moins d erreurs.
---

# Skill: reference de syntaxe PlantUML

## But

Servir de reference concise pour les usages PlantUML les plus frequents.

## Quand utiliser

- Quand il faut verifier une syntaxe PlantUML.
- Quand il faut choisir entre plusieurs types de diagrammes pris en charge par PlantUML.
- Quand un diagramme PlantUML doit etre corrige ou complete rapidement.

## Entrees

- Une question sur la syntaxe PlantUML ou sur un type de diagramme.

## Procedure

1. Identifier le type de diagramme ou la construction syntaxique recherchee.
2. Donner la forme minimale correcte avant d ajouter des variantes.
3. Si utile, rappeler le contexte d usage du type de diagramme.
4. Limiter la reponse aux elements necessaires pour produire ou corriger le diagramme demande.

## Rappels essentiels

- la plupart des diagrammes utilisent `@startuml` et `@enduml` ;
- PlantUML couvre sequence, class, activity, component, deployment, state, use case, gantt, mindmap, WBS, JSON, YAML et d autres variantes ;
- certains diagrammes ou rendus demandent Java, GraphViz ou un serveur PlantUML selon l environnement.

## Validation

- La syntaxe fournie est minimale, exacte et exploitable.
- Les variantes ne noient pas l information principale.
- Les prerequis ou limites utiles sont signales si elles influencent l execution.

## Sortie

- Une reference ciblee de syntaxe ou de patron PlantUML.

## Cas limites

- Si plusieurs syntaxes sont possibles, donner d abord la plus simple et la plus stable.
- Si la demande porte en realite sur la conception du diagramme plutot que sa syntaxe, reorienter vers une skill de creation.
- Si un prerequis d execution influence fortement la faisabilite, le signaler avec la syntaxe.
