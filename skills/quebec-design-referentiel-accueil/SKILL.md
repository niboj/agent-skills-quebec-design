---
name: quebec-design-referentiel-accueil
description: Utiliser ce skill quand il faut documenter ou adapter le sujet Référentiel Québec.ca du referentiel Quebec.ca avec gabarit, controles et exemple de transposition dans le depot.
---

# Référentiel Québec.ca

## Objectif

Produire ou reviser une fiche sur Référentiel Québec.ca alignee sur le referentiel du Systeme de design gouvernemental du Quebec.

Si la demande vise la page d'accueil reelle, le shell de page ou la fidelite visuelle globale, utiliser aussi `quebec-design-mise-en-page-shell-quebec-ca`.

## Quand l utiliser

- creation d une page de documentation sur Référentiel Québec.ca ;
- adaptation d une regle Quebec.ca dans `quebec-design` ;
- revue d un contenu existant pour le rapprocher du referentiel cible.

## Entrees attendues

- contexte du produit ou de la page ;
- public vise ;
- contraintes techniques ou editoriales ;
- ecarts connus avec le referentiel source.

## Sorties attendues

- structure de page ou de composant ;
- inventaire du chrome de page ;
- liste de controles de conformite ;
- exemple adapte au contexte local ;
- points ouverts a arbitrer.

## Regles de decision

- reprendre l intention du sujet avant de copier une structure ;
- preferer une adaptation concise et operationnelle ;
- expliciter les ecarts quand le depot ne peut pas suivre le referentiel a l identique.
- pour une page d'accueil de type `quebec.ca`, distinguer explicitement header PIV, zone d'entree, navigation thematique, bandeau footer institutionnel et footer inferieur.
- ne pas assimiler le footer complet a un composant unique.
- verifier la page reelle `https://www.quebec.ca/` lorsque la demande vise le look and feel d'une page complete.

## Gabarit

- Titre de la page
- Décision ou principe à cadrer
- Publics ou équipes concernées
- Règles obligatoires à retenir
- Liens avec Québec.ca, PIV ou accessibilité
- Prochaine action recommandée

## Controle structurel minimal

- header PIV ;
- zone d'entree ;
- navigation thematique ;
- bandeau footer institutionnel ;
- footer legal ou technique inferieur.

## Exemple de prompt

`Prépare une fiche Référentiel Québec.ca alignée sur /quebec avec gabarit, contrôles et exemple adapté au dépôt.`

## Source

- URL de depart: `https://design.quebec.ca/a-propos`
- URL de controle visuel: `https://www.quebec.ca/`
- route documentaire cible: `/quebec`
