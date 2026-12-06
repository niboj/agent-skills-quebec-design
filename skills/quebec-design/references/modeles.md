# Modèles

- **Bandeau d'en-tête du PIV** : bandeau supérieur avec l'identité gouvernementale et la navigation ; outil d'ancrage de marque.
- **Visualisation de données** : graphiques (aires, colonnes, circulaires, linéaires) avec titre, légende, échelles et texte de remplacement.
- **Indicateur d'étapes** : progression (ex. 3 étapes) avec états (actif, complété, inactif).
- **Menu de navigation principale** : menus de navigation principaux (bandeau + liens).
- **Cartographie** : carte complète, intégrée, de référence ; panneaux principal/secondaire.
- **Connexion** : formulaires de connexion avec liens et sécurité.
  - Anatomie : titre, création de compte (facultatif), champs d'identification,
    mémorisation de l'identifiant (facultatif), lien de récupération de mot de
    passe/identifiant, bouton de connexion, accès alternatif, boîte de
    contenu, arrière-plan.
  - Composition : arrière-plan #dae6f0 ; la section est située 80 px sous le
    bandeau d'en-tête du PIV et à 72 px du pied de page ; 40 px de
    dégagement entre les éléments du formulaire et la boîte de contenu ;
    40 px entre les éléments du formulaire ; création de compte à 24 px au-
    dessus du premier champ ; mémorisation et lien de récupération à 8 px
    sous le champ auquel ils sont rattachés ; accès alternatif à 40 px sous
    le cadre du formulaire ; dégagements gauche/droite de 16 px en mobile.
  - Démonstration : une démonstration conforme peut être intégrée à la page
    du modèle (arrière-plan #dae6f0, boîte blanche max-width 400 px,
    40 px de dégagement, titre Roboto gras, bouton bleu #095797 à texte
    blanc forcé).

## Structure en index + sous-pages

Les modèles de l'originale sont organisés en index + sous-pages (chemins imbriqués) : la page index présente un résumé de chaque sous-section avec un
lien « Voir plus → » vers la sous-page correspondante. Les sous-pages
n'apparaissent pas dans la barre de navigation principale — elles sont
accessibles depuis l'index.

- **Cartographie** — 4 sous-pages : conceptualisation, outils
  (conceptualisation des outils), types de cartes, panneaux.
- **Menu de navigation principale** — 5 sous-pages : conceptualisation,
  éléments de navigation, sous-menus, icônes utilitaires, bouton de session.
- **Visualisation de données** — 4 sous-pages : conceptualisation,
  réalisation, couleurs, types de graphiques.
- **Bandeau d'en-tête du PIV**, **Indicateur d'étapes**, **Page de connexion**,
  **Rétroaction des utilisateurs** — pages sans sous-pages.

## Règles transverses
- Un modèle combine des composants ; ne pas créer de modèle sans composants vérifiés.
- Accessibilité : texte de remplacement pour les graphiques, structure sémantique, focus clavier.

## Bandeau d'en-tête du PIV (conforme design.quebec.ca)
- Bandeau supérieur **bleu PIV** (#095797) : logo officiel « Québec » (`assets/QUEBEC_blanc.svg` en version claire — source : https://design.quebec.ca) à gauche, suivi du titre du site (ex. « Système de design gouvernemental », Roboto poids régulier), puis « Nous joindre » (texte blanc, sans bordure) à droite et le sélecteur de langue (icône de globe seule, sans bordure ni libellé) à droite de « Nous joindre ».
- Pied de page : bandeau bleu foncé (#19406C) — titre « Système de design gouvernemental » (Roboto, gras, blanc, 1,5 rem / 24 px) + navigation verticale des 4 sections (À propos, Contenu, Design, Ressources) — liens blancs NON soulignés par défaut (souligné au survol), 0,9 rem / 14 px, padding 32 px en haut / 48 px en bas ; zone blanche — liens « Accessibilité » et « Politique de confidentialité » (bleu #095797, 0,9 rem / 14 px, centrés, espacés de 16 px) ; logo couleur « Québec » centré (max-height 35 px) ; « © Gouvernement du Québec, {année} » centré (0,85 rem / 13,6 px, gris #5c6470) ; bouton « Retour en haut » circulaire bleu #095797 en bas à droite (flèche blanche ↑).
- Barre de navigation principale **bleu foncé** (#223654) : liens horizontaux
  (À propos, Contenu, Design, Ressources, Accessibilité, Politique de
  confidentialité) ; page active soulignée ou mise en avant.
- **Fil d'Ariane** sous l'en-tête : chemin complet « Accueil › Design › Composants › Boutons » (chevrons roses, dernière page en gras, non cliquable).
- Titre de page en Roboto avec **soulignement rose** (#E58271) sur la page active.
- Bouton de menu uniquement pour petits écrans ; navigation horizontale au bureau.
- Texte d'en-tête : blanc sur fond sombre, contraste ≥ 4.5:1.
- Pas de double marque (logo + titre de page redondant).

## Pied de page conforme (design.quebec.ca)
- Bandeau bleu foncé (#19406C) : titre « Système de design gouvernemental »
  (Roboto, gras, blanc, 1,5 rem / 24 px, marge-bottom 24 px) + navigation
  verticale des 4 sections (À propos, Contenu, Design, Ressources) — liens
  blancs NON soulignés par défaut (souligné au survol), 0,9 rem / 14 px,
  marge verticale 6 px ; padding 32 px en haut / 48 px en bas.
- Zone blanche : liens « Accessibilité » et « Politique de confidentialité »
  (bleu #095797, 0,9 rem / 14 px, centrés, espacés de 16 px, padding 32 px en
  haut).
- Logo couleur « Québec » centré (max-height 35 px, marge-top 24 px).
- Mention « © Gouvernement du Québec, {année} » centrée (0,85 rem / 13,6 px,
  gris #5c6470, padding-bottom 32 px).
- Bouton « Retour en haut » flottant en bas à droite : circulaire, bleu
  #095797, flèche blanche ↑, 48 px de diamètre.
- Le logo blanc (bandeau PIV) est obligatoire dans l'en-tête et ne doit pas
  être remplacé par le logo couleur dans le pied de page ; le logo couleur
  apparaît dans le pied de page, mais l'en-tête doit toujours comporter le
  logo officiel.
- Couleurs : texte blanc sur fond #19406C ; liens #095797 dans la zone blanche.
- Pas de crédit générique (ex. « Made with Zensical ») ; masquer `.md-copyright`.
- Navigation précédent/suivant (générateur de site) remplacée par le pied de page.
