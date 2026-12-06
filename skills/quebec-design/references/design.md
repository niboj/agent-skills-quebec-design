# Design

## Bases

### Couleurs (obligatoire)
- Fond : blanc `#FFFFFF`. Texte par défaut : bleu foncé `#223654`.
- Palette principale (6 tons de bleu) : `#DAE6F0` pâle, `#4A98D9` clair, `#1472BF` bleu, `#095797` Bleu PIV, `#19406C` moyen, `#223654` foncé. Couleur d'accent (rose) `#E58271`, parcimonie.
- Niveaux de gris : `#F1F1F2`, `#C5CAD2`, `#8893A2`, `#6B778A`, `#4E5662`.
- Palettes fonctionnelles : rouges (`#FFDBD6`, `#E58271`, `#CB381F`, `#692519`), verts (`#D7F0BB`, `#4F813D`, `#2C4024`), jaunes (`#F8E69A`, `#E0AD03`, `#AD781C`), violet `#6B4FA1` (liens visités).
- Accessibilité : contraste ≥ 4.5:1 texte normal, ≥ 3:1 grand texte/AA. Équivalent textuel si couleur transmet de l'information. WCAG 2.1 AA exigé (règle de la Loi G-1.03).

### Typographie (obligatoire)
- Roboto (titres, bandeau PIV) ; Open Sans (corps et complémentaires). Chaloult : usage non Web (signature, papeterie, signalisation).
- Hiérarchie : H1 titre unique en haut de page ; H2-H6 (pas de saut hiérarchique) ; surtitre (< 40 car.) ; texte d'accroche unique au besoin ; texte de corps.
- Grands écrans : H1 48/56, H2 36/40, H3 28/32, H4 20/24, H5 18/24, H6 16/20 ; petit écran ≤ 576 px : H1 36, H3 24, H4-H6 inchangés. Surtitre Open Sans 14/20 ; accroche 18/28 ; corps 16/24, légende/avis 14/20.
- Graisse : Regular 400 par défaut ; Semi-bold 600 pour mise en valeur ; Bold 700.
- Corps : max ~110 caractères par ligne (~825 px), alignement gauche, une seule colonne.

### Grille de 8 px (obligatoire)
- Multiples de 8 px (8, 16, 24, 32, 40, 48, 56, 64, 72, 80…) ; 4 px pour ajustements fins (icônes, typographie).
- Rythme vertical : interligne un multiple de 8 px.
- Rythme horizontal : colonnes par pourcentage; points de rupture : < 768 px (4 colonnes), 768-991 px (6), 992-1199 px (12), ≥ 1200 px (12). Conteneur ≤ 1200 px ; textes ≤ 825 px.
- Boîtes : `box-sizing: border-box` ; espacements intérieurs/extérieurs en multiples de 8 px.

### Iconographie / Identité / autres bases
- Iconographie : pictogrammes accessibles, étiquettes.
- Identité visuelle : fidélité à l'identité gouvernementale.
- Autres bases : citations, états, gestion d'erreurs, images, liens, liste, ombrages, séparateur, thème sombre.

## Composants (réutilisables)
- Boutons — variantes : principal (action principale, un seul par page), secondaire, tertiaire, avertissement (destructrice, avec confirmation), inactif (à éviter). Formats : Standard 56 px ou Compact 40 px ; largeur max 360 px (bureau), pleine largeur (mobile) ; coins 0 ou 4 px ; marges 32 px (Standard) ou 24 px (Compact) ; icône facultative avec libellé.
- Tableau de données — en-têtes, pagination, tri.
  - Variante standard : en-tête `#19406C` (texte blanc) ou `#F1F1F2` (sobre) ; rangées alternées `#FFFFFF` / `#F6F6F7`, première rangée en blanc ; bordure `#C5CAD2`.
  - Variante simplifiée : en-tête blanc, filet `#223654` sous l'en-tête, aucune alternance.
- Avis / alerte générale — information, avertissement, erreur, succès.
- Champ texte — libellé, aide, erreur, valide.
- Accordéon / Afficher-masquer — repliables, sémantique.
- Fil d'Ariane / Menus d'ancres / Liens de navigation — orientation.
- Onglets / Menu de navigation principale — structure.
- Autres : étiquettes, infobulle, message d'erreur, note, pagination, bouton de sélection, curseur, commutateur, liste structurée, carte, contenu bibliographique.

## En-tête / bandeau PIV
- Bandeau supérieur bleu PIV (#095797) : logo « Québec » + emblème, intitulé, icône de recherche, lien d'action.
- Barre de navigation principale bleu foncé (#223654), liens horizontaux, page active soulignée/mise en avant.
- Fil d'Ariane sous l'en-tête : chemin complet « Accueil › Design › Composants › Boutons ».
- Titre de page en Roboto avec soulignement rose (#E58271).
- Accent rose en parcimonie ; contraste texte blanc sur fond sombre ≥ 4.5:1.
- Navigation horizontale au bureau ; menu hamburger uniquement sur petits écrans.
- Menu secondaire (sous-menu) des pages composants : panneau latéral à gauche (~280 px), titre « Composants », éléments listés, groupes déroulants « Formulaire » et « Navigation » ; élément actif en bleu (#095797) + bordure rose à gauche ; groupe contenant l'élément actif ouvert automatiquement ; panneau masqué sur petits écrans (< 992 px).
- Éviter la redondance logo + titre de page.

## Modèles
- Bandeau d'en-tête du PIV.
- Cartographie — carte complète, intégrée, de référence, panneau principal/secondaire.
- Visualisation de données — graphiques (aires, colonnes, circulaires, linéaires).
- Indicateur d'étapes, Menu de navigation principale, Retour d'utilisateurs, Connexion.

## Accessibilité transversale
- Chaque composant expose le même info pour le clavier : focus visible, gestion clavier, annonces ARIA.
