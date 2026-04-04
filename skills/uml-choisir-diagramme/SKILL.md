---
name: uml-choisir-diagramme
description: Utiliser ce skill quand il faut choisir le bon type de diagramme UML pour representer une structure, une interaction, un processus, un cycle de vie, des acteurs ou une architecture logique avec un niveau de modelisation adapte.
---

# Skill: choisir un diagramme UML

## But

Orienter vers le type de diagramme UML le plus pertinent selon la question de modelisation a traiter.

## Quand utiliser

- Quand une demande parle de UML sans preciser le diagramme.
- Quand plusieurs diagrammes UML sont possibles et qu il faut choisir le plus utile.
- Quand il faut distinguer structure, comportement, interactions, processus ou etats.

## Entrees

- Le probleme de modelisation exprime par l utilisateur.
- Le contexte d usage du diagramme : analyse, conception, documentation ou communication.

## Procedure

1. Identifier ce que le diagramme doit principalement expliquer.
2. Choisir le type UML le plus adapte :
   - structure statique : diagramme de classes, de composants, d objets ou de packages ;
   - interactions dans le temps : diagramme de sequence ;
   - processus ou workflow : diagramme d activite ;
   - acteurs et objectifs : diagramme de cas d utilisation ;
   - cycle de vie ou transitions : diagramme d etats ;
   - structure applicative ou logique : diagramme de composants ;
   - infrastructure ou deploiement : diagramme de deploiement.
3. Verifier qu un seul diagramme suffit. Sinon, recommander plusieurs vues UML complementaires.
4. Si la notation de sortie compte, indiquer si PlantUML ou Mermaid est le meilleur support pour le diagramme retenu.
5. Donner une recommandation finale concise avec diagramme, objectif et justification.

## Validation

- Le type de diagramme choisi repond a la question principale.
- La recommandation distingue bien structure, comportement et interaction.
- Le conseil reste praticable dans le contexte de documentation vise.

## Sortie

- Une recommandation ciblee du diagramme UML a utiliser, avec justification courte.

## Cas limites

- Si le besoin melange plusieurs questions, recommander plusieurs diagrammes plutot qu un diagramme UML trop large.
- Si UML n est pas la meilleure option pour le support ou l audience, le signaler explicitement.
- Si la demande reste tres vague, commencer par reformuler l objectif de modelisation avant de choisir le diagramme.
