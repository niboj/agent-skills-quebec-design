---
name: plantuml-creer-diagrammes
description: Utiliser ce skill quand il faut produire un diagramme PlantUML a partir d une description de processus, d interactions, de structure UML, d architecture ou de donnees, en privilegiant une syntaxe PlantUML correcte et un diagramme adapte a un besoin technique ou metier.
---

# Skill: creer des diagrammes PlantUML

## But

Produire un diagramme PlantUML coherent, lisible et correctement structure.

## Quand utiliser

- Pour les diagrammes UML plus complets ou plus riches que ce que Mermaid couvre confortablement.
- Pour les diagrammes de sequence, de classe, d activite, d etat, de composant, de deploiement ou C4 en PlantUML.
- Quand la personnalisation visuelle ou la richesse syntaxique de PlantUML est utile.

## Entrees

- Une description textuelle du diagramme attendu.
- Le type de diagramme vise, si connu.

## Procedure

1. Determiner le type de diagramme PlantUML le plus pertinent.
2. Identifier les acteurs, objets, composants, etats ou relations necessaires.
3. Choisir le bon wrapper de debut et de fin selon le type :
   - `@startuml` et `@enduml` pour la plupart des diagrammes UML ;
   - `@startjson`, `@startyaml`, `@startmindmap`, `@startgantt` ou autre variante si le type le demande.
4. Construire le diagramme avec la syntaxe correspondant au type retenu.
5. Garder un niveau de detail proportionne au besoin.
6. Utiliser des alias et des labels lisibles si les noms sont longs.
7. Ajouter un `title` seulement si cela aide la comprehension ou la reutilisation.

## Validation

- Le diagramme est encadre par les bonnes balises PlantUML pour son type.
- Le type choisi correspond au besoin.
- Les relations et libelles sont semantiquement coherents.
- Le rendu attendu serait comprensible sans explication orale supplementaire.

## Sortie

- Un bloc PlantUML complet et reutilisable.

## Cas limites

- Si le type vise est mieux couvert par Mermaid dans un contexte Markdown simple, le signaler.
- Si le type exact n est pas confirme, rester sur la variante PlantUML la plus stable et la plus lisible.
- Si un diagramme non UML est demande, verifier que le wrapper choisi n est pas `@startuml` par automatisme.
