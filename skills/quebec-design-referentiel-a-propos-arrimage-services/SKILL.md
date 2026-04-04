---
name: quebec-design-referentiel-a-propos-arrimage-services
description: Utiliser ce skill quand il faut documenter ou adapter le sujet Arrimage des services à Québec.ca du referentiel Quebec.ca avec gabarit, controles et exemple de transposition dans le depot.
---

# Arrimage des services à Québec.ca

## Objectif

Produire ou reviser une fiche sur Arrimage des services à Québec.ca alignee sur le referentiel du Systeme de design gouvernemental du Quebec.

Si la demande vise le shell complet, le look and feel ou la page d'accueil de `quebec.ca`, utiliser aussi `quebec-design-mise-en-page-shell-quebec-ca`.

## Quand l utiliser

- creation d une page de documentation sur Arrimage des services à Québec.ca ;
- adaptation d une regle Quebec.ca dans `quebec-design` ;
- revue d un contenu existant pour le rapprocher du referentiel cible.

## Entrees attendues

- contexte du produit ou de la page ;
- public vise ;
- contraintes techniques ou editoriales ;
- ecarts connus avec le referentiel source.

## Sorties attendues

- structure de page ou de composant ;
- inventaire des zones structurelles a conserver ;
- liste de controles de conformite ;
- exemple adapte au contexte local ;
- points ouverts a arbitrer.

## Regles de decision

- reprendre l intention du sujet avant de copier une structure ;
- preferer une adaptation concise et operationnelle ;
- expliciter les ecarts quand le depot ne peut pas suivre le referentiel a l identique.
- distinguer ce qui releve du SDG Quebec, de la composition editoriale et du shell propre a `quebec.ca`.
- pour une demande de fidelite visuelle globale, comparer `design.quebec.ca` et la page reelle `https://www.quebec.ca/`.
- ne pas assimiler le footer complet a `qc-piv-footer` seul ou a un composant unique.
- considerer la parite visuelle minimale du footer de type `quebec.ca` comme `bandeau footer institutionnel + footer inferieur`.
- pour un site fr-en complet, garder le lien simple `Francais` ou `English` dans le bandeau plutot qu'un menu de traduction riche.
- pour une page traduite ciblee, attendre un menu contextualise de langue sous le `h1`.
- pour plus de 2 langues, ne pas reduire le besoin a un simple toggle global.

## Controle structurel minimal

- header PIV ;
- zone d entree ou hero ;
- navigation thematique ;
- bandeau footer institutionnel ;
- footer legal ou technique inferieur.

## Gabarit

- Titre de la page
- Décision ou principe à cadrer
- Publics ou équipes concernées
- Règles obligatoires à retenir
- Liens avec Québec.ca, PIV ou accessibilité
- Prochaine action recommandée

## Exemple de prompt

`Prépare une fiche Arrimage des services à Québec.ca alignée sur /quebec/a-propos/arrimage-services avec gabarit, contrôles et exemple adapté au dépôt.`

## Source

- URL de depart: `https://design.quebec.ca/a-propos/arrimage-services`
- URL de controle visuel: `https://www.quebec.ca/`
- route documentaire cible: `/quebec/a-propos/arrimage-services`
