---
name: mermaid-creer-diagrammes
description: Utiliser ce skill quand il faut creer un diagramme Mermaid a partir d une description de processus, d interactions, de structure, d etats, de donnees ou d architecture, surtout si le resultat doit etre rendu dans un bloc Markdown `mermaid`.
---

# Skill: creer des diagrammes Mermaid

## But

Produire un diagramme Mermaid lisible, syntaxiquement correct et adapte au besoin.

## Quand utiliser

- Pour creer un flowchart, sequence, class, state, ER, gitgraph, gantt ou autre diagramme Mermaid.
- Pour documenter un systeme, un processus, un schema de donnees ou une interaction technique.
- Pour generer un diagramme directement integrable dans du Markdown.

## Entrees

- Une description textuelle du systeme, du processus ou de la structure.
- Le type de diagramme souhaite, si deja connu.

## Procedure

1. Identifier le type de diagramme Mermaid le plus adapte au besoin.
2. Extraire les entites, etapes, decisions, relations ou participants indispensables.
3. Produire uniquement les elements utiles a la comprehension. Ne pas surcharger le diagramme.
4. Ecrire la sortie dans un bloc Markdown avec l identifiant de langage `mermaid`.
5. Utiliser des libelles explicites et coherents.
6. Respecter la syntaxe attendue par le type cible, par exemple `flowchart`, `sequenceDiagram`, `classDiagram`, `stateDiagram-v2` ou `erDiagram`.
7. Si le diagramme devient trop dense, le scinder en plusieurs diagrammes plus petits.

## Verification par type

- `flowchart` : verifier les decisions, les directions et la clarte des branches.
- `sequenceDiagram` : verifier les participants, l ordre temporel et les retours.
- `classDiagram` : verifier les classes, attributs, operations et relations.
- `stateDiagram-v2` : verifier les etats, evenements et transitions.
- `erDiagram` : verifier les cardinalites et le nommage des entites.

## Validation

- La syntaxe Mermaid est plausible et coherente.
- Le diagramme repond a la question initiale sans bruit inutile.
- Les noms des elements sont suffisamment explicites pour etre compris hors contexte oral.
- Le type de diagramme choisi reste adapte au support Markdown vise.

## Sortie

- Un bloc Markdown `mermaid` directement reutilisable.

## Cas limites

- Si la demande implique un diagramme trop riche pour Mermaid, recommander explicitement PlantUML.
- Si plusieurs vues sont necessaires, produire plusieurs blocs `mermaid` au lieu d un seul diagramme illisible.
- Si le type de diagramme n est pas connu, choisir le plus simple qui reponde a la question principale.
