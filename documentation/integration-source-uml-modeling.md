# Integration de la source `uml-modeling`

## Source

- depot local : `/mnt/c/Users/jobph02/OneDrive - Gouv Qc/Téléchargements/uml-modeling`
- fichier unique : `SKILL.md`

## Constat

La source `uml-modeling` melange plusieurs responsabilites :

- choisir le bon type de diagramme UML ;
- rappeler des bonnes pratiques UML ;
- generer des diagrammes UML ;
- comparer implicitement PlantUML et Mermaid.

Le contenu est utile, mais trop large pour une seule skill si l objectif est d avoir des activations precises et une maintenance simple.

## Decoupage retenu

### `skills/uml-choisir-diagramme/`

Responsabilite :

- orienter vers le bon diagramme UML selon le besoin de modelisation.

### `skills/uml-creer-diagrammes/`

Responsabilite :

- produire un diagramme UML textuel coherent a partir d un besoin metier ou technique.

## Decisions

- ne pas recopier les longs exemples anglais tels quels ;
- garder UML comme cadre conceptuel et PlantUML/Mermaid comme notations de sortie ;
- laisser les details de syntaxe profonde a `plantuml-reference-syntaxe` et `plantuml-consulter-guide-reference-local`.
