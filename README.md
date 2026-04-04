# depot-skills-diagrammes

Depot de skills reutilisables pour la creation, la selection, la conversion et la maintenance de diagrammes textuels.

## Objectif

Ce depot est specialise dans les skills de diagrammes :

- Mermaid
- PlantUML
- UML
- BPMN plus tard

Il sert de bibliotheque de skills a integrer ensuite dans des environnements compatibles Agent Skills comme Codex.

## Perimetre initial

Le premier lot de travail couvre :

- le choix du bon type de diagramme selon le besoin ;
- la creation de diagrammes Mermaid ;
- la conversion de diagrammes Mermaid en images ;
- la creation de diagrammes PlantUML ;
- la reference de syntaxe PlantUML.

Les sources initiales integrees et retravaillees proviennent de depots existants fournis localement, puis sont reformatees, traduites et alignees sur la structure de ce depot.

## Structure

```text
.
|-- AGENTS.MD
|-- README.md
|-- documentation/
|-- evaluations/
|-- exemples/
|-- gabarits/
|-- references/
|-- skills/
|   |-- diagrammes-choisir-pattern/
|   |-- mermaid-creer-diagrammes/
|   |-- mermaid-convertir-image/
|   |-- plantuml-creer-diagrammes/
|   `-- plantuml-reference-syntaxe/
`-- utilitaires/
```

## Skills principales

- `diagrammes-choisir-pattern`
  Oriente le choix du type de diagramme et de l outil selon le besoin.
- `mermaid-creer-diagrammes`
  Produit des diagrammes Mermaid pour documentation, architecture et modelisation.
- `mermaid-convertir-image`
  Convertit un diagramme Mermaid en `png`, `svg` ou `pdf` avec `mermaid-cli`.
- `plantuml-creer-diagrammes`
  Produit des diagrammes PlantUML a partir d une description technique ou metier.
- `plantuml-reference-syntaxe`
  Sert de reference de syntaxe et de types de diagrammes PlantUML.
- `plantuml-consulter-guide-reference-local`
  Exploite le guide local complet de reference PlantUML quand une question demande une recherche plus fine dans la documentation detaillee.
- `uml-choisir-diagramme`
  Oriente vers le bon type de diagramme UML selon l objectif de modelisation.
- `uml-creer-diagrammes`
  Produit des diagrammes UML textuels coherents, principalement en PlantUML et en Mermaid lorsque pertinent.

## Ligne editoriale

- Un dossier par skill sous `skills/`
- Un `SKILL.md` concis oriente usage
- Le detail lourd dans `references/` quand necessaire
- Des noms stables en minuscules avec traits d union
- Des descriptions formulees pour le declenchement

## Prochaines integrations prevues

- consolidation des exemples Mermaid en references chargeables a la demande ;
- ajout d une couche UML plus explicite pour les diagrammes conceptuels ;
- ajout progressif de skills BPMN ;
- eventuelle normalisation bilingue si le besoin apparait.
