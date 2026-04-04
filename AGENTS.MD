# AGENTS

## Portee

Ces instructions s appliquent a tout le depot.

## Objectif du depot

- Maintenir une bibliotheque de skills Markdown dediees aux diagrammes textuels.
- Prioriser Mermaid, PlantUML et UML dans un premier temps.
- Preparer un perimetre extensible vers BPMN sans melanger prematurement les responsabilites.

## Regles de travail

- Lire le `SKILL.md` cible avant toute modification.
- Garder une responsabilite unique par skill.
- Privilegier des skills portables, simples a copier dans un runtime compatible Agent Skills.
- Eviter les doublons massifs entre skills. Mutualiser dans `references/` quand le contenu devient trop repetitif.
- Ne pas ajouter de scripts si une procedure Markdown suffit.

## Regles de redaction

- Rediger en francais tant que le depot reste localise pour cet usage.
- Employer une description orientee declenchement du type `Utiliser ce skill quand...`.
- Distinguer clairement objectif, entrees, procedure, validation et sortie.
- Garder les exemples courts dans `SKILL.md` et deplacer les details dans `references/` si besoin.

## Regles specifiques au domaine diagrammes

- Nommer explicitement le type de diagramme vise quand le skill n est pas generique.
- Indiquer quand utiliser Mermaid plutot que PlantUML, et inversement, si cela influence l execution.
- Pour les skills de generation, imposer une verification minimale de lisibilite, de coherence semantique et de syntaxe.
- Pour les skills de reference, viser une information stable plutot qu une liste exhaustive de variantes.

## Structure attendue d un skill

- un dossier sous `skills/<nom-skill>/`
- un `SKILL.md`
- un sous-dossier `references/` uniquement si le detail apporte une vraie valeur operationnelle
- un sous-dossier `evals/` si des cas de verification sont maintenus pour la skill

## Validation minimale

- Le nom du dossier correspond au champ `name`.
- La description indique quand utiliser le skill.
- Les chemins cites existent.
- Le `SKILL.md` reste exploitable seul, meme si des references existent.
