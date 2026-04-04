---
name: mermaid-convertir-image
description: Utiliser ce skill quand il faut convertir un diagramme Mermaid existant ou nouvellement genere en image `png`, `svg` ou `pdf` avec `mermaid-cli`, notamment pour l integration dans une presentation, un document ou une documentation statique.
---

# Skill: convertir un diagramme Mermaid en image

## But

Transformer un diagramme Mermaid en fichier image ou PDF de qualite exploitable.

## Quand utiliser

- Quand un diagramme Mermaid doit etre fourni en `png`, `svg` ou `pdf`.
- Quand le rendu Markdown natif ne suffit pas.
- Quand il faut embarquer le diagramme dans un document ou une presentation.

## Entrees

- Le contenu Mermaid ou le chemin vers un fichier `.mmd` ou `.md`.
- Le format de sortie attendu.
- Les options de rendu utiles : theme, dimensions, fond, echelle.

## Procedure

1. Verifier que `mermaid-cli` et la commande `mmdc` sont disponibles avant de lancer la conversion.
2. Identifier la source du diagramme :
   - contenu Mermaid inline ;
   - fichier `.mmd` ;
   - fichier Markdown contenant un bloc Mermaid cible.
3. Si le diagramme est inline, creer un fichier temporaire `.mmd`.
4. Si la source est un fichier Markdown avec plusieurs blocs Mermaid, identifier explicitement le bloc a convertir avant de continuer.
5. Choisir le format de sortie :
   - `png` par defaut ;
   - `svg` pour le web ou les documents vectoriels ;
   - `pdf` pour impression ou diffusion formelle.
6. Determiner le chemin de sortie :
   - reutiliser le dossier courant ou celui de la source si rien n est precise ;
   - choisir un nom de fichier descriptif avec l extension adaptee.
7. Construire la commande `mmdc` avec des valeurs par defaut raisonnables :
   - largeur `1600`
   - hauteur `1200`
   - echelle `2`
8. Ajouter si besoin les options de theme, de fond ou d ajustement PDF.
9. Executer la conversion.
10. Verifier que le fichier de sortie existe.
11. Supprimer le fichier temporaire si un fichier intermediaire a ete cree.

## Validation

- Le format de sortie correspond a la demande.
- Le fichier cible est genere.
- Les options de rendu importantes sont explicites.
- Les erreurs de syntaxe Mermaid ou de dependances sont remontees clairement.
- Le chemin de sortie et le nom final du fichier sont connus.

## Sortie

- Un fichier `png`, `svg` ou `pdf` genere a partir du diagramme Mermaid.

## Cas limites

- Si `mmdc` n est pas disponible, signaler le prerequis manquant avant toute tentative de conversion.
- Si un fichier Markdown contient plusieurs diagrammes Mermaid, ne pas supposer automatiquement le bon bloc sans critere explicite.
- Si le diagramme ne passe pas la conversion, remonter l erreur de syntaxe ou de dependance sans inventer de correction.
