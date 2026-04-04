---
name: quebec-design-mise-en-page-shell-quebec-ca
description: Utiliser ce skill quand il faut cadrer, concevoir ou verifier une page voulant reprendre le shell de quebec.ca en distinguant clairement composants SDG, compositions locales et zones editoriales structurelles.
---

# Shell quebec.ca

## Objectif

Qualifier les zones structurelles d'une page inspiree de `quebec.ca` avant de choisir des composants ou un gabarit.

## Quand l'utiliser

- demande de look and feel global proche de `quebec.ca` ;
- page d'accueil, portail public ou landing institutionnelle ;
- doute entre composant SDG et composition de page ;
- audit d'un header ou d'un footer complet.

## Entrees attendues

- type de page ;
- niveau de fidelite attendu ;
- route, maquette ou capture de reference ;
- contraintes techniques du depot.

## Sorties attendues

- inventaire du chrome de page ;
- distinction entre composant, composition et shell ;
- composition recommandee par zone ;
- ecarts et risques de confusion ;
- parite minimale attendue pour le footer.

## Workflow

1. Charger les references utiles.
- `references/chrome-page-quebec-ca.md`
- `documentation/architecture-applicative/fondations/header.md`
- `documentation/architecture-applicative/fondations/footer.md`
- `documentation/architecture-applicative/types-applications/site-informationnel.md`

2. Inventorier les zones obligatoires.
- header PIV ;
- zone d'entree ;
- navigation thematique ;
- bandeau footer institutionnel ;
- footer legal ou technique inferieur.

3. Qualifier chaque zone.
- composant SDG unique ;
- composition de plusieurs composants ;
- zone editoriale specifique au shell ;
- element hors perimetre du depot.

4. Decider la reprise.
- reutiliser `@quebec-design/ui` quand la zone correspond a un composant ou a une composition documentee ;
- completer par une section de page personnalisee quand la zone releve du shell propre a `quebec.ca` ;
- documenter tout ecart entre la cible visuelle et les composants disponibles.

## Regles de decision

- ne pas assimiler le footer complet a `qc-piv-footer` seul ;
- considerer la parite visuelle minimale du footer de type `quebec.ca` comme `bandeau institutionnel + footer inferieur` ;
- inspecter `https://www.quebec.ca/` quand la demande porte sur la fidelite visuelle d'un layout complet ;
- utiliser `design.quebec.ca` pour comprendre les composants, modeles et fondations ;
- garder la distinction entre shell `quebec.ca` et SDG reutilisable dans `quebec-design`.

## Exemple d'assemblage

- bandeau institutionnel ou section editoriale personnalisee ;
- navigation thematique conforme au cadre ;
- footer inferieur SDG ou equivalent institutionnel du cadre.

## Exemple de prompt

`Aide-moi a reproduire le shell de la page d'accueil de quebec.ca sans confondre composants SDG et composition de page.`
