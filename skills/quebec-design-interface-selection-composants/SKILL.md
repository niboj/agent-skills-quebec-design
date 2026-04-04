---
name: quebec-design-interface-selection-composants
description: Utiliser ce skill quand il faut choisir, integrer et diagnostiquer les composants du depot a partir d'un besoin UI, en reutilisant les composants partages, les tokens et les cadres applicatifs existants.
---

# Selection de composants

## Objectif

Mapper un besoin d'interface vers les bons composants, cadres et tokens du depot, puis verifier leur bonne integration en distinguant composant, composition et shell de page.

## Quand l'utiliser

- ajout d'un nouveau bloc UI ;
- choix entre plusieurs composants partages ;
- integration d'un composant dans une application ;
- diagnostic d'un rendu ou d'un comportement incorrect.

## Entrees attendues

- besoin fonctionnel ;
- contexte d'usage ;
- application ou package cible ;
- contraintes d'accessibilite, de langue et de responsive.

## Sorties attendues

- composants recommandes ;
- tokens ou styles a reutiliser ;
- mode d'integration recommande ;
- ecarts ou risques d'implementation ;
- tests ou verifications a lancer.

## Workflow

1. Identifier le besoin.
- composant simple, composition de plusieurs composants ou cadre ;
- determiner si la demande porte sur un composant SDG ou sur un shell complet de page ;
- contexte public, authentifie, transactionnel ou administratif.

2. Charger les references internes utiles.
- `packages/ui/src/index.ts`
- `packages/ui/src/index.ts`
- `packages/tokens/src/index.ts`
- `documentation/guide-d-utilisation.md`
- `documentation/exigences-ui.md`
- `documentation/architecture-applicative/fondations/selecteur-de-langue.md`
- `documentation/architecture-applicative/fondations/header.md`
- `documentation/architecture-applicative/fondations/footer.md`

3. Choisir la meilleure option.
- reutiliser un composant existant ;
- verifier si un cadre applicatif ou un gabarit couvre deja le besoin ;
- n'envisager un nouveau composant qu'en dernier recours.
- pour un bandeau PIV, privilegier une composition de composants existants plutot qu'un composant monolithique non documente.
- pour une page inspiree de `quebec.ca`, distinguer ce qui releve d'un composant SDG, d'une composition locale et du shell de page.
- ne pas assimiler un footer complet a un seul composant.
- pour un changement de langue public a 2 langues, privilegier une liste de liens visible plutot qu'un `select`.
- ne pas assimiler `GouvLanguageSelector` au pattern principal attendu pour une page publique fr-en.

4. Integrer proprement.
- utiliser les tokens ;
- eviter les couleurs ou espacements codes en dur ;
- aligner les libelles visibles avec `@quebec-design/i18n`.
- prevoir une variante de recherche deployee sous le bandeau lorsque la loupe est activee.
- pour un menu principal public, privilegier une composition `elements de navigation + Plus + icones utilitaires + bouton de session`.
- pour un footer de type `quebec.ca`, assembler un bandeau institutionnel puis un footer inferieur conforme au cadre.
- pour un changement de langue qui ouvre une autre version de page, utiliser des liens plutot que des boutons.
- si un menu contextualise de langue est requis, le placer sous le `h1` et permettre le retour a la ligne en mobile.

5. Diagnostiquer si necessaire.
- verifier les props ;
- verifier l'ordre de chargement des styles ;
- verifier les states interactifs, le focus et la semantique ;
- verifier la coherence des variantes et des messages visibles.

## Regles de decision

- priorite a `@quebec-design/ui` pour les composants de base ;
- utiliser `@quebec-design/ui` pour les cadres et les compositions de plus haut niveau ;
- reutiliser `@quebec-design/tokens` avant de creer une nouvelle valeur visuelle ;
- documenter toute extension importante.
- verifier que le composant choisi permet au nom du site de s'etendre verticalement sans casser l'alignement du bandeau.
- verifier que la solution ne reintroduit pas un menu hamburger en mobile si le cadre vise un menu principal public.
- ne pas considerer `qc-piv-footer` seul comme equivalent a un footer complet de type `quebec.ca` quand on reprend la trousse historique ou un exemple externe.
- si la demande vise une fidelite visuelle globale a `quebec.ca`, utiliser aussi `quebec-design-mise-en-page-shell-quebec-ca`.
- si la demande vise le choix du controle de langue ou son emplacement, utiliser aussi `quebec-design-interface-changement-langue`.
- si la cible est hebergee dans Backstage, utiliser aussi `quebec-design-backstage-wrappers-composants` et `quebec-design-backstage-page-container`.

## Contraintes

- aucune reference a des composants externes au depot ;
- aucun contournement CSS fragile si un composant partage existe deja ;
- respecter les regles d'accessibilite et d'internationalisation du projet.

## Exemples de prompt

`Quel composant du depot faut-il utiliser pour une alerte de maintenance avec action secondaire ?`

`Aide-moi a integrer un tableau avec pagination et filtres dans un portail d'administration.`

`Je veux reproduire le footer de la page d'accueil de quebec.ca sans confondre composant SDG et composition de page.`
