# Comparaison — Démo Zensical vs design.quebec.ca/design

Date : 2026-12-05. Skill : quebec-design.

## Comparaison

### Couleurs et palette
- **Officiel** : palette obligatoire — fond blanc, texte bleu foncé #223654, 6 tons de bleu, accent rose #E58271, gris (5), palettes fonctionnelles (rouge/vert/jaune/violet pour liens visités). Contraste ≥ 4.5:1 (normal) et 3:1 (grand), WCAG 2.1 AA.
- **Démo** : palette PIV appliquée (#095797, #4A98D9, #223654, #F1F1F2) via variables CSS. Manque : tons de bleu supplémentaires, gris fonctionnels, rose accent pour mise en avant, violet pour liens visités.

### Typographie
- **Officiel** : Roboto (titres), Open Sans (corps), Chaloult non Web. Hiérarchie H1 (48px) → H6 (16px), surtitre, accroche, corps 16/24 px. Corps ≤ 110 caractères/ligne (~825 px).
- **Démo** : polices Open Sans/Roboto via thème, mais H1 2.25rem sans échelle officielle ; pas de règles sur le nombre de caractères par ligne.

### Boutons
- **Officiel** : 5 variantes (principal, secondaire, tertiaire, avertissement, inactif), une seule action principale par page, hauteur 56 px (Standard) ou 40 px (Compact), max 360 px, marges 32/24 px, coins 0 ou 4 px, icône facultative avec libellé, bouton avertissement suivi d'une confirmation.
- **Démo** : 3 variantes (primaire, secondaire, danger), coins 4 px, pas de tertiaire, pas de avertissement différencié, pas de règles de marge/hauteur, boutons en parallèle en haut de page (non alignés en bas de formulaire).

### Composants
- **Officiel** : ~40 composants (boutons, tableau, avis, champ texte, accordéon, fil d'Ariane, onglets, pagination, liste structurée, menu d'ancres, etc.).
- **Démo** : boutons, accordéon, onglets (statiques), liste de tâches, tableau — pas de avis, fil d'Ariane visible via navigation.path, pagination, liste structurée, alertes, infobulles.

### Modèles
- **Officiel** : bandeau d'en-tête du PIV, visualisation de données, indicateur d'étapes, menu de navigation principale, cartographie.
- **Démo** : aucun modèle. L'en-tête est un hamburger générique, pas le bandeau PIV.

### Icônes
- **Officiel** : Material Symbols.
- **Démo** : lucide (icônes par défaut zensical).

### Accessibilité
- **Officiel** : SGQRI 008 2.0, WCAG 2.1 AA.
- **Démo** : même objectif, mais placeholder de recherche anglais, dialog de recherche non accessible, mode sombre incomplet (header/footer seulement).

### Navigation
- **Officiel** : fil d'Ariane, menu de navigation principale, menus d'ancres, pagination.
- **Démo** : sidebar + fil d'Ariane (navigation.path), pas de menus d'ancres ni de pagination.

## Corrections/bonifications recommandées (ordre de priorité)

1. **Boutons** : ajouter variantes tertiaire et avertissement ; aligner hauteur/largeur (56/40 px, max 360 px) ; coins 0 ou 4 px ; une action principale par page ; confirmer les actions destructrices.
2. **Typographie** : échelle officielle (H1 48 → H6 16, petits écrans 36/24) ; limite ~110 caractères par ligne ; surtitre/accroche.
3. **Couleurs** : ajouter la palette complète (bleu PIV, gris, fonctionnelle) via variables CSS.
4. **En-tête** : aligner sur le modèle « Bandeau d'en-tête du PIV » ; afficher la marque et le titre de page sans redondance.
5. **Icônes** : remplacer lucide par Material Symbols (ou confirmer que lucide est acceptable pour la démo).
6. **Composants** : ajouter avis, fil d'Ariane, pagination, liste structurée, infobulle, menu d'ancres.
7. **Accessibilité** : localiser le placeholder de recherche (fr) ; ajouter un bouton de fermeture/Escape au dialog ; corriger le mode sombre (palette complète) ; vérifier le contraste des titres en mode sombre.
8. **Modèles** : ajouter le modèle PIV (bandeau + barre d'en-tête) ou le signaler comme manquant.
9. **Contenu** : ajouter textes d'accroche, pyramide inversée et règles de titre visibles dans chaque page.
10. **Ménage** : documenter la démo comme squelette, pas comme référence.

## Recommandations sur le skill

- Ajouter les détails de boutons (variantes, dimensions, règles) dans `references/design.md`.
- Ajouter une référence `references/modeles.md` pour les modèles (PIV, visualisation, indicateur, menu principal, cartographie).
- Ajouter les règles de typographie et palette complète dans `references/design.md`.
- Ajouter les corrections vérifiées (palette, CSS, boutons, mode sombre, placeholder anglais) dans `references/design.md` ou un `references/implementation.md`.
