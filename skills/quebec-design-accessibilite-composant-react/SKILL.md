---
name: quebec-design-accessibilite-composant-react
description: Utiliser lors de la creation ou de la refonte d’un composant React qui doit etre accessible par defaut, avec HTML semantique, support clavier, gestion du focus, labels et attributs ARIA appropries.
---

# Composant React Accessible

## Objectif

Créer un composant React accessible par défaut pour le monorepo `quebec-design`.

## Workflow

1. Chercher d’abord si `@quebec-design/ui` couvre déjà le besoin.
2. Si une extension est nécessaire, partir du HTML sémantique natif.
3. Ajouter seulement l’ARIA strictement nécessaire.
4. Gérer clavier, focus visible, libellés, erreurs et descriptions.
5. Ajouter un test `axe` et un test de comportement clavier.

## Règles

- Aucun composant interactif sans nom accessible.
- Aucun champ sans label.
- Les composants composites doivent définir leurs rôles, états et navigation clavier.
- Les styles doivent conserver un focus visible conforme.
- Toute nouvelle API doit éviter de rendre l’accessibilité optionnelle.
- Les controles de langue et de theme doivent exposer un etat comprehensible, pas seulement une icone ou une couleur.
- Les zones cliquables des bascules et selecteurs utilitaires doivent rester faciles a atteindre sur mobile et desktop.

## Références à lire si nécessaire

- Lire [references/component-checklist.md](references/component-checklist.md).
