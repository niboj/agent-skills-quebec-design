---
name: quebec-design-accessibilite-audit-wcag
description: Utiliser pour auditer une page React, une page HTML ou une capture d’ecran selon WCAG 2.1 AA, notamment pour les labels, la structure de titres, l’usage d’ARIA, la navigation clavier, le focus visible et les risques de contraste.
---

# Audit WCAG

## Objectif

Produire un rapport d’accessibilité structuré pour une page, un composant ou un extrait HTML/React.

## Workflow

1. Identifier la surface à auditer.
- Code React
- HTML rendu
- Capture d’écran

2. Vérifier les écarts WCAG 2.1 AA en priorité.
- Titres et structure
- Labels de formulaire
- Alternatives textuelles
- Focus visible
- Navigation clavier
- Couleur et contraste
- ARIA et sémantique

3. Classer les constats.
- Critique : bloque l’usage ou viole un critère WCAG majeur
- Majeur : gêne forte ou parcours dégradé
- Mineur : amélioration nécessaire sans blocage immédiat

4. Rendre le résultat sous forme exploitable.
- Écart détecté
- Gravité
- Impact utilisateur
- Correction recommandée
- Exemple de code corrigé si utile

## Références à lire si nécessaire

- Lire [references/wcag-checklist.md](references/wcag-checklist.md) pour la checklist détaillée.
