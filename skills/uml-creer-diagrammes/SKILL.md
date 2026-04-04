---
name: uml-creer-diagrammes
description: Utiliser ce skill quand il faut creer un diagramme UML textuel a partir d une description metier ou technique, notamment pour des diagrammes de classes, de sequence, d activite, de cas d utilisation, d etats, de composants ou de deploiement.
---

# Skill: creer des diagrammes UML

## But

Produire un diagramme UML textuel coherent, focalise et exploitable pour l analyse, la conception ou la documentation.

## Quand utiliser

- Quand il faut generer un diagramme UML a partir d une description textuelle.
- Quand un besoin de modelisation doit etre formalise en diagramme de classes, de sequence, d activite, de cas d utilisation, d etats, de composants ou de deploiement.
- Quand l utilisateur attend une sortie directement redigeable en PlantUML ou en Mermaid selon le contexte.

## Entrees

- Une description du systeme, du processus ou de la relation a modeliser.
- Le type de diagramme UML vise, s il est deja connu.
- Le format de sortie souhaite, s il est impose.

## Procedure

1. Identifier la question principale a laquelle le diagramme UML doit repondre.
2. Choisir le type UML le plus adapte si l utilisateur ne l a pas deja impose.
3. Identifier les acteurs, classes, composants, etats, transitions, activites ou cas d utilisation indispensables.
4. Garder un seul concept central par diagramme. Si necessaire, produire plusieurs vues.
5. Choisir la notation de sortie :
   - preferer PlantUML pour les diagrammes UML riches ou specialises ;
   - utiliser Mermaid si le diagramme doit etre integre simplement dans du Markdown et que le type choisi y est bien supporte.
6. Produire un diagramme syntaxiquement coherent avec le type retenu.
7. Ajouter un titre, des notes ou une legende seulement si cela augmente reellement la comprehension.

## Controles qualite

- Le diagramme repond a une question claire.
- Les elements affiches sont utiles et non redondants.
- Les relations, cardinalites, messages ou transitions sont semantiquement coherents.
- La notation choisie est compatible avec le contexte de diffusion.

## Sortie

- Un diagramme UML textuel complet, en PlantUML ou en Mermaid selon le besoin.

## Cas limites

- Si UML n est pas le meilleur langage de diagramme pour le besoin, le signaler avant de produire une sortie inadaptee.
- Si la demande melange plusieurs vues conceptuelles, decouper en plusieurs diagrammes.
- Si l utilisateur cherche surtout une syntaxe precise PlantUML, basculer vers `plantuml-reference-syntaxe` ou `plantuml-consulter-guide-reference-local`.
