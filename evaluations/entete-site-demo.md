# Validation — En-tête du site démo (exemple-zensical)

Date : 2026-12-05. Méthode : navigation réelle + inspection HTML/DOM
(skill quebec-design, référence design.md et accessibilite.md).

## Résultats

### Conforme
- **Structure sémantique** : `<header>` avec `<nav aria-label="En-tête">`.
- **Identité/marque** : logo (icône) + nom de site en lien vers la page
  d'accueil, `aria-label` = nom du site.
- **Bouton de menu** : icône menu avec texte invisible « Navigation ».
- **Bouton de recherche** : icône + texte « Recherche » + raccourci « Ctrl+K ».
- **Libellés de thème** : inputs radio avec `aria-label` « Mode clair » /
  « Mode sombre » (corrects pour les lecteurs d'écran).
- **Contrastes visibles** : titre et texte blancs sur fond sombre en mode
  sombre ; texte bleu/indigo sur fond blanc en mode clair.

### Écarts détectés
1. **Libellés de thème croisés (bug zensical)** : le label visible
   « Mode clair » pointe vers `__palette_1` (mode sombre) et « Mode sombre »
   vers `__palette_0` (mode clair) — contrairement aux `aria-label` des
   inputs. Contournement : `aria-label` corrects suffisent pour les lecteurs
   d'écran ; les utilisateurs voyants croient le contraire.
2. **Mode sombre incomplet** : après bascule, seuls l'en-tête et le pied de
   page passent en sombre ; le corps reste blanc (libellé TOC invisible :
   « Table des matières » en noir sur fond noir). Le basculeur devrait
   appliquer le thème sombre à l'ensemble de la page.
3. **Palette hors-marque** : thème par défaut indigo, alors que le système
   de design exige les couleurs officielles (bleu PIV #095797, texte #223654,
   gris #F1F1F2). Le CSS personnalisé `design-system.css` couvre les boutons
   et les accordéons, pas les liens/titres de l'en-tête ni la palette.
4. **Placeholder de recherche en anglais** (« Search ») alors que le site est
   en français (`language = "fr"`) — incohérence de langue dans l'en-tête.
5. **Bouton de recherche non annoncé comme contrôle** : le dialog de
   recherche n'expose aucun contrôle au lecteur d'écran (pas d'input/close
   accessible dans l'arbre). Échappement non testable via le focus.
6. **Contraste des titres** : H1 et H2 rendus en couleur sombre sur fond
   blanc (OK en mode clair) ; en mode sombre les titres restent peu
   contrastés.
7. **H1 hors en-tête** : le site met le titre de page dans `<h1>` dans le
   corps (pas dans l'en-tête) — acceptable, mais l'en-tête duplique le
   nom du site + le titre de page (« Québec · Démo… » + « Accueil »), ce qui
   ajoute de la redondance.

### Conclusion
L'en-tête est fonctionnel et accessible de base (marque, menu, recherche,
bascule de thème), mais présente des écarts de conformité visuelle et
d'accessibilité non résolus : palette par défaut hors marque, mode sombre
incomplet, libellés de thème croisés, placeholder anglais. À corriger avant
una mise en production.

## Recommandations
- Mettre à jour le thème avec la palette gouvernementale (bleu PIV) si la
  fonctionnalité de palette personnalisée le permet, sinon ajouter un CSS
  qui surcharge les couleurs par défaut (`--md-primary-fg`, etc.).
- Corriger le thème sombre (vérifier `[[project.theme.palette]]` + CSS
  personnalisé) pour appliquer la palette sur toute la page.
- Confirmer avec zensical si le placeholder de recherche est localisable ;
  sinon surcharger via CSS/JS.
- Journaliser le bug de libellés croisés (upstream zensical).

## Corrections appliquées (2026-12-05)
- Palette gouvernementale appliquée : `--md-accent-fg-color`, `--md-typeset-a-color` et `--md-primary-fg-color` surchargés avec le bleu PIV (#095797 clair / #4A98D9 sombre) dans `design-system.css`. Vérifié : liens et nav actif bleu PIV en mode clair.
- Reste à corriger : libellés de thème croisés et mode sombre incomplet (bug zensical, non réparable par configuration) ; placeholder de recherche anglais ; dialog de recherche non annoncé.
