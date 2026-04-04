---
name: quebec-design-navigation-verification-portail-public
description: Utiliser ce skill quand il faut evaluer la conformite d'un portail public non authentifie face aux regles de cadre, de navigation, d'internationalisation et d'accessibilite du depot.
---

# Verificateur de conformite portail public

## Objectif

Verifier qu'un portail public reste conforme au `CadrePortailPublic`.

## Quand l'utiliser

- revue d'un portail public ;
- audit avant mise en service ;
- comparaison entre maquette et regles du depot.

## Entrees attendues

- structure de page ;
- header ;
- navigation ;
- footer.

## Sorties attendues

- conformites ;
- ecarts ;
- recommandations de correction.

## Points de controle prioritaires pour le menu principal

- verifier que la navigation principale est distincte du bandeau PIV ;
- verifier l'absence de menu hamburger quand un menu principal public est requis ;
- verifier l'usage du principe `Plus` lorsque l'espace manque ;
- verifier un nombre cible de 3 a 6 elements de navigation principaux ;
- verifier la presence eventuelle des icones utilitaires a droite, limitees a 3 ;
- verifier que le bouton de session, s'il existe, reste a l'extreme droite.

## Points de controle prioritaires pour le footer

- verifier que le footer conserve le soutien attendu pour un portail public ;
- verifier si la page cible reprend aussi un bandeau footer institutionnel au-dessus du footer inferieur ;
- ne pas reduire le footer complet de type `quebec.ca` a un seul composant ;
- en cas de demande de fidelite visuelle globale, comparer avec `https://www.quebec.ca/`.

## Regles de decision

Comparer le resultat au `CadrePortailPublic` et a la matrice des types d'applications.

- pour un site fr-en complet, verifier un lien simple `Francais` ou `English` dans le bandeau ou le header documente ;
- pour une page traduite ciblee, verifier un menu de langue visible sous le `h1` ;
- signaler un `select` comme ecart si le controle public principal ne couvre que 2 langues.

## Contraintes

- maintien du selecteur de langue ;
- pas de menu utilisateur ;
- footer avec soutien.
- si le shell vise `quebec.ca`, footer compose d'un bandeau institutionnel puis d'un footer inferieur.
- pas de detournement du menu principal pour porter des actions institutionnelles du bandeau.
- pas de controle de langue unique cache dans les preferences.

## Exemple de prompt

`Verifie si cette maquette respecte les regles d'un portail non authentifie.`
