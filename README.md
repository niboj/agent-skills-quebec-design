# agent-skills-quebec-design

Skill unique et centralisée pour appliquer, vérifier et documenter le Système
de design gouvernemental du Québec (design.quebec.ca).

## Structure

```text
.
|-- AGENTS.MD
|-- README.md
|-- opencode.jsonc
|-- skills/
|   `-- quebec-design/
|       |-- SKILL.md
|       `-- references/
|           |-- site-map.md
|           |-- a-propos.md
|           |-- contenu.md
|           |-- design.md
|           |-- accessibilite.md
|           `-- ressources.md
`-- utilitaires/
    `-- verifier_skill.py
```

## Validation

```bash
python3 utilitaires/verifier_skill.py skills/quebec-design
```

## Contenu couvert

- À propos : fondements, arrimage des services, mises à jour.
- Contenu : orientations générales, principes de rédaction, structure, types.
- Design : bases (couleurs, typographie, iconographie, grille 8 px), composants, modèles.
- Ressources : trousses de design et de développement, navigateurs supportés.
- Accessibilité : Standard SGQRI 008 2.0, WCAG, outils de test.

## Démo Zensical

`exemple-zensical/` — site de démo construite avec Zensical pour tester la
skill `quebec-design`. Contient : menus (barre latérale + fil d'Ariane),
boutons (primaire, secondaire, danger), contrôles (accordéons, onglets,
listes de tâches, tableaux, badges), et règles de contenu et d'accessibilité
apportées à un projet minimal.

```bash
cd exemple-zensical
zensical build   # construit le site dans exemple-zensical/site/
zensical serve   # sert le site localement
```
