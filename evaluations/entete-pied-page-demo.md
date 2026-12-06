# Validation — En-tête et pied de page du site démo (exemple-zensical)

Date : 2026-12-05. Méthode : navigation réelle + inspection HTML/DOM
(skill quebec-design, references/design.md et references/accessibilite.md).

## En-tête

### Conforme
- Structure sémantique : `<header>` avec `<nav aria-label="En-tête">`.
- Marque : lien vers la page d'accueil avec `aria-label` = nom du site.
- Bouton de menu (hamburger) : texte invisible « Navigation ».
- Bouton de recherche : texte « Recherche » + raccourci « Ctrl+K ».
- Bascule de thème : `aria-label` « Mode clair » / « Mode sombre » corrects
  sur les inputs radio.
- Palette : bleu PIV (#095797 clair / #4A98D9 sombre) surchargé via les
  variables CSS du thème — nav actif, liens et titres en bleu PIV en mode clair.

### Écarts détectés
1. **Libellés de thème croisés** (bug zensical) : le label visible « Mode clair »
   pointe vers `__palette_1` (mode sombre) et vice versa — contrairement aux
   `aria-label` des inputs. Les utilisateurs voyants croient le contraire.
2. **Mode sombre incomplet** : seul l'en-tête et le pied de page passent en
   sombre ; le corps reste blanc. La TOC devient illisible en mode sombre.
3. **Redondance de titre** : l'en-tête affiche le nom du site + le titre de
   page (« Québec · Démo… » + « Accueil ») — double affichage de la marque.
4. **Placeholder de recherche en anglais** (« Search ») alors que le site est
   en français (`language = "fr"`).
5. **Dialog de recherche non annoncé** : aucun contrôle accessible exposé
   au lecteur d'écran dans le dialog.

## Pied de page

### Conforme
- Navigation précédent/suivant : `aria-label="Suivant: Composants"` sur le lien
  suivant ; pas de double titre.

### Écarts détectés
1. **Texte « Made with Zensical » en anglais** — le site est en français ;
   il faut une traduction ou un texte personnalisé.
2. **Pas de lien vers la politique de confidentialité** — le référentiel
   quebec-design inclut « Politique de confidentialité » dans la navigation.
3. **Pas de lien vers design.quebec.ca ni d'indication de conformité**
   (SGQRI 008 2.0) dans le pied de page.

## Recommandations
- Corriger la redondance du titre d'en-tête (supprimer le titre de page du
  header ou rendre la marque discrète).
- Localiser le placeholder de recherche et « Made with Zensical »
  (surcharge CSS/JS ou configuration).
- Ajouter la politique de confidentialité et le lien vers design.quebec.ca
  au pied de page.
- Reporter à zensical : libellés croisés, mode sombre incomplet, dialog de
  recherche.
