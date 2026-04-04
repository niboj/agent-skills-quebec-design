---
name: diagrammes-choisir-pattern
description: Utiliser ce skill quand il faut choisir le bon type de diagramme et le bon outil entre Mermaid et PlantUML pour representer un processus, une interaction, une structure, une architecture ou un modele de donnees de facon claire.
---

# Skill: choisir le bon diagramme

## But

Orienter rapidement vers le type de diagramme le plus pertinent et vers l outil le plus adapte.

## Quand utiliser

- Quand la demande parle de schema, diagramme, visualisation ou modelisation sans type precis.
- Quand il faut trancher entre Mermaid et PlantUML.
- Quand plusieurs representations sont possibles et qu il faut choisir la plus lisible.

## Entrees

- Le besoin de visualisation exprime par l utilisateur.
- Le contexte de diffusion du diagramme : documentation Markdown, depot Git, document image, architecture plus complexe.

## Procedure

1. Identifier la nature principale de ce qui doit etre represente : temps, structure, etats, donnees, architecture, planning ou idee.
2. Choisir le type de diagramme :
   - interactions dans le temps : sequence ;
   - structure objet ou domaine : classe ;
   - schema de donnees : ER ;
   - transitions : etat ;
   - processus : flowchart ou activite ;
   - architecture : C4, composant ou deploiement.
3. Choisir l outil :
   - preferer Mermaid pour un rendu natif dans GitHub ou GitLab, pour des diagrammes simples a moyens, ou pour la documentation Markdown ;
   - preferer PlantUML pour des besoins UML plus complets, des modeles C4 plus riches, ou une personnalisation plus poussee.
4. Si le besoin reste ambigu, proposer au maximum deux options justifiees plutot qu une liste large.
5. Donner une recommandation finale explicite avec le type de diagramme, l outil conseille et une justification courte.

## Validation

- Le choix du diagramme correspond bien a la question centrale.
- Le choix de l outil est relie au contexte d usage, pas seulement a une preference generale.
- La recommandation finale est courte, exploitable et non ambigue.

## Sortie

- Une recommandation argumentee du type de diagramme et de l outil a utiliser.

## Cas limites

- Si la demande melange plusieurs besoins distincts, proposer plusieurs diagrammes complementaires plutot qu un seul diagramme fourre tout.
- Si Mermaid et PlantUML sont tous deux acceptables, choisir celui qui minimise le cout d integration dans le contexte donne.
- Si le besoin reste trop vague, commencer par expliciter l incertitude principale avant de recommander un type de diagramme.
