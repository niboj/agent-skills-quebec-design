---
name: quebec-design
description: "Utiliser ce skill quand il faut concevoir, vérifier, corriger ou documenter une interface, un contenu, un parcours ou un composant selon le Système de design gouvernemental du Québec (design.quebec.ca) : règles de contenu (rédaction, structure, types), bases de design (couleurs, typographie, iconographie, grille 8 px), composants, modèles, accessibilité (Standard SGQRI 008 2.0 / WCAG), internationalisation fr-en, trousses de design et de développement, navigateurs supportés."
license: Proprietary
metadata:
  author: agent-skills-quebec-design
  version: "2.27"
  source: https://design.quebec.ca
---

# Système de design gouvernemental du Québec

## But

Fournir tout ce qu'il faut pour appliquer et vérifier le système de design
gouvernemental du Québec : À propos, Contenu, Design, Ressources et
Accessibilité, répartis dans les references/.

## Quand utiliser

- Passer en revue ou créer une page, un parcours, un composant ou un modèle.
- Vérifier une interface ou un contenu avant publication.
- Documenter ou adapter le référentiel Quebec.ca à un projet local.
- Traduire les règles du système de design en checklist ou en fiche.

## Méthode

1. Identifier le domaine concerné (À propos, Contenu, Design, Ressources,
   Accessibilité) et charger la référence correspondante.
2. Comparer le travail proposé aux règles du site. Ne pas inventer de
   règles : si un détail n'est pas dans la référence, signaler l'écart et
   consulter design.quebec.ca.
3. Livrer un résultat concret : fiche, checklist, corrections ou exemple —
   pas une liste de recommandations sans agir.
4. Signaler les écarts et les points à arbitrer.

## Spécifications par élément (specs)

Chaque base, composant et modèle documenté possède un fichier de référence
dans `references/specs/` contenant ses spécifications officielles :
composition, positionnement, dimensions, comportements fonctionnels et
interactions (souris et clavier). Le mode « specs » indique que le contenu
provient de l'onglet « Spécifications » de la page originale ; le mode « full »
indique que la page originale n'a pas d'onglet Spécifications et que le
fichier contient la page complète.

Avant de créer, vérifier ou corriger un élément :
1. identifier l'élément (base, composant, modèle) ;
2. charger le fichier correspondant dans `references/specs/` (voir
   `references/specs/INDEX.md` pour la liste complète) ;
3. appliquer ses spécifications (composition, dimensions, comportements,
   interactions) — ne pas inventer de valeur absente du fichier ; signaler
   l'écart si l'élément n'est pas couvert.

## Références (charger selon le besoin)

- `references/site-map.md` — structure complète et navigation du site.
- `references/a-propos.md` — fondements, arrimage des services, mises à jour.
- `references/contenu.md` — orientations générales, principes de rédaction,
  structure, types de contenus (images, liens, boutons, formulaires, médias).
- `references/design.md` — bases (couleurs, typographie, iconographie, grille
  8 px), composants, modèles, cartographie et visualisation de données.
- `references/accessibilite.md` — Standard SGQRI 008 2.0, WCAG, outils de
  test, icônes d'accessibilité.
- `references/ressources.md` — trousse de design, trousse de développement
  (variantes, tokens, dépendances, tests Playwright, extension), navigateurs
  supportés, ressources complémentaires (Material Symbols, Roboto, Open Sans,
  Programme d'identification visuelle).
- `references/specs/` — spécifications par élément (bases, composants, modèles) ; voir `references/specs/INDEX.md`.
- `references/modeles.md` — modèles (bandeau PIV, visualisation, indicateur,
  menu principal, cartographie, connexion).

## Règles transverses

- Viser le Standard sur l'accessibilité des sites Web (SGQRI 008 2.0) et la
  norme WCAG 2.2 AA au minimum.
- Ton neutre, informatif, clair et inclusif. Langue française, respect du
  français épicène et de la terminologie gouvernementale.
- **Multilingue** : le français est la langue officielle et de référence ; le
  contenu doit exister d'abord en français. La langue par défaut dans le
  bandeau d'en-tête et la navigation générale est toujours le français ;
  seules les pages ciblées sont traduites ; le chemin de navigation depuis
  la page d'accueil n'est pas traduit. Le changement de langue est assuré
  par un sélecteur global dans le bandeau d'en-tête PIV (non contextualisé),
  placé à droite de « Nous joindre » : bouton icône de globe seule (sans
  bordure visible, sans libellé de langue affiché dans le bandeau), ouvrant
  un menu déroulant positionné sous le bandeau, au-dessus de la barre de
  navigation horizontale. Anatomie du menu : langue sélectionnée (en gras,
  coche rose, `menuitemradio`), autres langues (`menuitem` désactivé si non
  disponible), filet séparatrice entre les lignes. Seules les langues
  supportées sont listées — « Français » (sélectionné) et « English » —
  les langues non disponibles sont visibles mais désactivées (non
  cliquables), sans lien inventé. Navigation clavier (Tab + Entrée/Espace
  pour ouvrir, Échap pour fermer) ; `aria-expanded`, `role="menu"` /
  `menuitemradio` / `menuitem`. Le bandeau PIV ne contient pas de menu de
  traduction autre que ce sélecteur.
- Grille de 8 px, composants réutilisables, documents centrés sur l'usager.
- Ne pas dupliquer le référentiel : renvoyer vers design.quebec.ca pour les
  détails exhaustifs et versionnés.

## Gotchas (corrections d'implémentation)

- **Couleur de marque** : la palette par défaut du générateur de site (ex.
  zensical) est indigo — la surcharger via les variables CSS du thème
  (`--md-accent-fg-color`, `--md-typeset-a-color`, `--md-primary-fg-color`)
  avec le bleu PIV (#095797 clair / #4A98D9 sombre), pas seulement via les
  classes CSS utilitaires.
- **Fichier CSS externe** : dans la configuration zensical, `extra_css`
  doit être placé sous `[project]`, pas sous `[project.theme]`, sinon le
  fichier n'est pas chargé.
- **Boutons sur un thème de liens** : le navigateur applique le style de
  lien par défaut ; forcer la couleur du texte avec `color: #ffffff !important`
  sur les boutons primaires/danger et `color: #095797 !important` sur les
  secondaires.
- **Mode sombre incomplet** : les thèmes génératifs appliqués uniquement
  sur l'en-tête/pied de page ne couvrent pas le corps — vérifier la palette
  complète avant de publier.
- **Libellés de bascule croisés** : les thèmes génératifs peuvent croiser
  les `for` des labels visibles et des inputs de bascule (clair/sombre) ;
  vérifier l'`aria-label` des inputs, pas seulement le texte du label.
- **Placeholder de recherche** : les thèmes génératifs peuvent rester en
  anglais (ex. « Search ») même avec `language = "fr"` — à surcharger ou
  signaler.
- **Headers** : la marque (logo + nom du site) et le titre de page
  peuvent apparaître deux fois dans l'en-tête ; éviter la redondance.
- **Logo officiel** : utiliser `assets/QUEBEC_blanc.svg` (blanc, bandeau PIV)
  et `assets/QUEBEC_couleur.svg` (coloré, fond clair). Depuis un générateur
  de site (ex. zensical), injecter via `extra_javascript` (ex.
  `javascripts/header.js`) — le logo n'est pas configurable via le thème.
- **Navigation horizontale + fil d'Ariane** : les thèmes génératifs
  n'offrent que la barre latérale ; injecter la barre de navigation
  principale horizontale (bleu foncé #223654, soulignement rose actif) et
  le fil d'Ariane via `extra_javascript`, et masquer `.md-sidebar` sur
  bureau (`@media (min-width: 992px)`).
- **Menu secondaire (sous-menu)** : les pages composants affichent un
  panneau latéral à gauche listant les composants (avec groupes déroulants
  « Formulaire » et « Navigation »). Injecter via `extra_javascript`
  (ex. `javascripts/sidebar.js`) ; l'élément actif est mis en évidence
  (fond bleu clair #e8eef6 + texte gras #223654, sans bordure rose) et le groupe contenant l'élément
  actif s'ouvre automatiquement. Le panneau est positionné sous l'en-tête
  (calculer la hauteur de `.md-header`, `.demo-mainnav` et
  `.demo-breadcrumb`), occupe ~280 px de large, défile indépendamment et
  est masqué sur petits écrans (< 992 px). Le contenu principal reçoit
  `margin-left: 280px` via un sélecteur de classe (ex. `.demo-side-open
  .md-content`).
- **Crédit non conforme** : masquer `.md-copyright` (ex. « Made with
  Zensical ») — le référentiel exige un pied de page conforme.
- **Bordure rose** : ne pas mettre de bordure rose sur toute la barre de
  navigation (ni sur le bandeau PIV) ; le rose (#E58271) doit apparaître
  uniquement sous le lien actif de la navigation — pas comme barre pleine
  largeur.
- **En-tête (PIV)** : bandeau bleu #095797 — logo officiel blanc à gauche
  suivi du titre du site (ex. « Système de design gouvernemental », Roboto
  poids régulier 400), « Nous joindre » à droite (texte blanc, sans bordure),
  sélecteur de langue à droite de « Nous joindre » (icône de globe seule,
  sans bordure ni libellé) ; masquer la barre d'outils par défaut du
  générateur (hamburger, sélecteur de thème, recherche) et le pilcrow « ¶ »
  des titres (`.md-typeset .headerlink`). Le logo blanc est obligatoire dans
  l'en-tête.
- **Fil d'Ariane** : chemin complet « Accueil › Design › Composants › Boutons »
  (chevrons roses « › », dernière page en gras, non cliquable) — injecter via
  `extra_javascript` (ex. `javascripts/header.js`).
- **Pied de page conforme** : injecter via `extra_javascript` un pied de
  page en quatre parties :
  1. bandeau bleu foncé (#19406C) — titre « Système de design gouvernemental »
     (Roboto, gras, blanc, 1,5 rem / 24 px, marge-bottom 24 px) + navigation
     verticale des 4 sections (À propos, Contenu, Design, Ressources) —
     liens blancs NON soulignés par défaut (souligné au survol), 0,9 rem /
     14 px, marge verticale 6 px, padding 32 px en haut et 48 px en bas ;
  2. zone blanche — liens « Accessibilité » et « Politique de confidentialité »
     (bleu #095797, 0,9 rem / 14 px, centrés, espacés de 16 px, padding 32 px
     en haut) ;
  3. logo couleur « Québec » centré (max-height 35 px, marge-top 24 px) ;
  4. mention « © Gouvernement du Québec, {année} » centrée (0,85 rem / 13,6 px,
     gris #5c6470, padding-bottom 32 px) ;
  + bouton « Retour en haut » flottant en bas à droite (circulaire, bleu
  #095797, flèche blanche ↑, 48 px de diamètre).
  Masquer la barre précédente/suivante par défaut et `.md-copyright`. Placer le
  pied de page à pleine largeur, juste après le contenu (ne pas le pousser en
  bas du viewport en étirant `.md-main` — cela crée un vide vertical
  inesthétique).
- **Couleurs et typographie** : surcharger `body { font-size: 1rem;
  line-height: 1.5; }` et l'échelle h1-h6 (H1 48/56, H2 36/40, H3 28/32,
  H4 20/24, H5 18/24, H6 16/20) avec Roboto pour les titres et Open Sans
  pour le corps ; largeur de lecture ~825 px ; fond blanc, texte #223654,
  bleu PIV #095797, rose #E58271 (accent en parcimonie).
- **Boutons (zensical)** : le texte des boutons doit être forcé en `!important`
  (sinon le style de lien par défaut domine) — appliquer la même règle aux
  variantes tertiaire et désactivé avec des sélecteurs à haute spécificité
  (`.md-typeset a.demo-btn.demo-btn--tertiary`).
- **Typographie (zensical)** : la hiérarchie par défaut n'est pas conforme ;
  surcharger h1-h6 avec l'échelle officielle (H1 48/56, H2 36/40, H3 28/32,
  H4 20/24, H5 18/24, H6 16/20) et limiter la largeur de lecture à ~825 px
  (`.md-typeset { max-width: 825px; }`).
- **Pages de sections** : les pages de section (ex. « Bases », « Composants »)
  utilisent un titre h1 (48/56, soulignement rose sous le texte) suivi d'un
  paragraphe d'introduction, puis des h2 en bleu foncé (#223654) pour les
  sous-sections et des h3 en bleu PIV (#095797) pour les entrées de liste,
  avec des liens bleus « Voir plus → » sous chaque entrée. Masquer les pilcrows
  « ¶ » (`.md-typeset .headerlink { display: none; }`). Sur les pages de détail
  (composants, bases, modèles), les h2 et h3 sont en bleu foncé (#223654).
- **Modèles (index + sous-pages)** : les modèles de l'originale sont
  organisés en index + sous-pages (chemins imbriqués). La page index
  présente un résumé de chaque sous-section avec un lien « Voir plus → »
  vers la sous-page correspondante ; les sous-pages ne sont pas dans la
  barre de navigation principale. Cartographie (4 sous-pages), Menu de
  navigation principale (5), Visualisation de données (4). Les autres
  modèles n'ont pas de sous-pages.
- **Page de connexion** : arrière-plan #dae6f0, boîte de contenu blanche
  (max-width 400 px), 40 px de dégagement entre les éléments, 40 px entre le
  formulaire et la boîte, création de compte à 24 px au-dessus du premier
  champ, mémorisation et lien de récupération à 8 px sous le champ auquel
  ils sont rattachés, accès alternatif à 40 px sous le cadre ; 80 px sous
  le bandeau d'en-tête du PIV et 72 px du pied de page ; 16 px de dégagement
  gauche/droite en mobile ; bouton de connexion bleu #095797 à texte blanc
  forcé. Ne pas inclure de formulaire de connexion directement dans une
  page comme la page d'accueil.
- **Tableaux de données** : surcharger le style minimal de zensical
  (`.md-typeset table`) avec les couleurs du référentiel — variante standard :
  en-tête `#19406C` (texte blanc, gras, Roboto, padding 12×16 px), rangées
  alternées `#FFFFFF` / `#F6F6F7` (première rangée sous l'en-tête en blanc),
  bordure `#C5CAD2`, hover `#f0f4f9`, `border-collapse: collapse`,
  `font-size: 0.9rem`, largeur 100 %. Variante simplifiée (sélecteur
  `.table--simplifie`) : en-tête blanc, filet `#223654` sous l'en-tête,
  aucune alternance.

## Workflow type

- Contexte → identifier le domaine → charger la référence → vérifier la
  conformité → produire la fiche / la checklist / les corrections → signaler
  les écarts.

## Exemple de prompt

`Relis cette page selon le Système de design gouvernemental du Québec et
produire le rapport d'écarts.`

## Modèles (assets/templates/)

Des modèles de démarrage sont fournis dans `assets/templates/` pour chaque
composant, base et fichier SCSS de `src/sdg` de la trousse de développement :

- `assets/templates/components/<composant>.html` — un modèle par composant (24) ;
- `assets/templates/bases/<base>.md` — un modèle par base (14) ;
- `assets/templates/scss/<fichier>.scss` — un modèle par fichier/dossier SCSS (12).

Voir `assets/templates/README.md` pour le statut des modèles (exemples officiels vs gabarits documentés). La source de vérité est le dépôt officiel (https://github.com/Quebecca/qc_trousse_sdg). Utiliser la trousse officielle (dist/css) en production.

## En-tête et pied de page communs (zensical)

zensical n'offre pas de layout partagé à la MkDocs/11ty — il n'y a pas de
partials « header/footer » personnalisables. Les mécanismes natifs disponibles
sont :

- **En-tête** : barre d'annonce (`{% extends "base.html" %}` + block `announce`
  — extension du thème, pas un fichier séparé), `header.autohide` (masque l'en-tête
  au défilement), `announce.dismiss` (bouton « marquer comme lu »). Le logo et la
  barre de navigation horizontale restent configurables via CSS/JS (`extra_css`,
  `extra_javascript`), car le thème ne les permet pas.
- **Navigation** : `navigation.tabs` rend les sections de niveau 1 dans un menu
  horizontal sous l'en-tête (bureau >1220 px) — c'est le mécanisme officiel pour
  la barre de navigation, à privilégier à une injection JS. `navigation.tabs.sticky`
  la fige sous l'en-tête ; `navigation.path` affiche le fil d'Ariane au-dessus du
  titre (remplace l'injection JS du fil d'Ariane).
- **Pied de page** : `navigation.footer` (liens précédent/suivant),
  `copyright` (`[project] copyright = "..."`), `[[project.extra.social]]` (liens
  sociaux), `[project.extra] generator = false` (masque « Made with Zensical »).
  Pour un pied de page entièrement conforme (colonnes, « Retour en haut »),
  injecter via `extra_javascript` — mais masquer la barre native
  `.md-copyright` et les liens précédent/suivant.
- **Front matter** : `hide: [navigation]`, `hide: [toc]`, `hide: [path]`,
  `hide: [footer]` masquent les blocs natifs sur une page donnée.

**Règle** : préférer les features natifs zensical (`navigation.tabs`,
`navigation.path`, `navigation.footer`, `copyright`, `generator = false`) aux
injections JS. N'injecter du JS que pour ce que zensical ne couvre pas (logo PIV,
bandeau bleu #095797, soulignement rose actif).

## En-tête conforme au référentiel

Le logo officiel « Québec » est fourni dans `assets/QUEBEC_blanc.svg` (blanc,
sur fond sombre/PIV) et `assets/QUEBEC_couleur.svg` (coloré, sur fond clair).

L'en-tête du site doit ressembler au bandeau du site officiel
(design.quebec.ca) : bandeau bleu PIV (#095797) avec logo + intitulé, barre
de navigation bleu foncé (#223654) avec liens horizontaux et page active
souslignée, fil d'Ariane sous l'en-tête, titre de page en Roboto avec
souslignement rose (#E58271), navigation horizontale au bureau et menu
hamburger uniquement sur petits écrans. Si le générateur de site (ex. zensical)
ne permet pas de produire cette structure, surcharger par CSS/JS ou documenter
l'écart — ne pas publier un en-tête générique comme conforme.
