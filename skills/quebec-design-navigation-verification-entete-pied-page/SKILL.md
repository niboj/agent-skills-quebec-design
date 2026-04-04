---
name: quebec-design-navigation-verification-entete-pied-page
description: Utiliser ce skill quand il faut verifier que le header et le footer d'une application respectent les obligations du type d'application, du cadre et des regles de langue et d'accessibilite.
---

# Verificateur de conformite entete pied de page

## Objectif

Verifier les zones structurelles les plus stables.

## Quand l'utiliser

- revue d'un cadre ;
- controle d'une page publique ;
- verification avant publication.

## Entrees attendues

- type d'application ;
- cadre ;
- contenu du header ;
- contenu du footer.

## Sorties attendues

- elements manquants ;
- elements superflus ;
- verdict sur la composition du footer ;
- corrections a appliquer.

## Points de controle prioritaires pour le bandeau

- verifier que le bandeau institutionnel reste distinct de la navigation principale ;
- verifier la presence de la signature gouvernementale et du nom complet du site ;
- verifier que la hauteur du bandeau absorbe les noms longs sans troncature ;
- verifier la composition mobile : signature et zone personnalisable sur la premiere ligne, nom du site sur la seconde ;
- verifier que la zone personnalisable se limite aux elements autorises comme `English`, `Nous joindre` et la recherche ;
- verifier que le controle de langue du bandeau reste un lien simple et non un menu riche ;
- verifier que l'ouverture de la recherche se fait sous le bandeau, avec un libelle et un placeholder derives du nom du site ;
- verifier que tous les libelles visibles proviennent des ressources de traduction.

## Points de controle prioritaires pour le footer

- verifier si le shell cible impose un bandeau footer institutionnel distinct du footer inferieur ;
- verifier que le footer inferieur conserve les liens institutionnels obligatoires ;
- ne pas considerer un composant unique comme suffisant quand la page cible reproduit le shell `quebec.ca` ;
- verifier la parite visuelle minimale du footer sous la forme `bandeau institutionnel + footer inferieur` ;
- en cas de doute sur le look and feel global, comparer avec `https://www.quebec.ca/`.

## Regles de decision

Croiser la verification avec le type d'application et le cadre recommande.

## Contraintes

- selecteur de langue dans le header ;
- pas de controle principal de langue cache dans un menu de parametres ou un panneau secondaire ;
- liens institutionnels dans le footer ;
- pas de contenu local non documente.
- pas de menu hamburger ni d'actions non documentees dans la zone personnalisable du bandeau PIV.

## Exemple de prompt

`Verifie le header et le footer de ce portail authentifie.`
