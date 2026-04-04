---
name: quebec-design-interface-theme-sombre
description: Utiliser ce skill quand il faut concevoir, integrer ou diagnostiquer une interface en theme sombre dans ce depot, en reutilisant @quebec-design/themes, les tokens semantiques et les regles d'accessibilite du projet.
---

# Theme sombre

## Objectif

Concevoir ou revoir une interface destinee au theme sombre sans dupliquer les couleurs, sans casser le theme clair et sans degrader l'accessibilite.

## Quand l'utiliser

- ajout d'une page ou d'un composant devant bien fonctionner en theme sombre ;
- diagnostic d'un contraste, d'un focus ou d'un etat incorrect en theme sombre ;
- ajout d'une nouvelle variante visuelle sombre ;
- revue d'un `ThemeSwitcher` ou d'un comportement de thematisation.

## Entrees attendues

- application, page ou composant cible ;
- theme sombre vise ;
- contraintes d'usage, de contraste et de responsive ;
- ecart observe ou resultat attendu.

## Sorties attendues

- strategie d'integration recommandee ;
- regles d'activation et de portee du theme ;
- tokens et variables a reutiliser ;
- ecarts de contraste ou de thematisation ;
- tests et documentation a mettre a jour.

## Workflow

1. Identifier le contexte.
- type d'application et cadre applicatif ;
- surfaces concernees : page complete, composant partage, navigation, formulaire, tableau ;
- theme sombre de destination et coexistence avec le theme clair.

2. Charger les references utiles.
- `documentation/themes/themes-disponibles.md`
- `documentation/themes/architecture-thematique.md`
- `documentation/themes/accessibilite-et-contrastes.md`
- `documentation/themes/utilisation-dans-les-composants.md`
- `skills/quebec-design-referentiel-design-bases-theme-sombre/SKILL.md`
- `packages/themes/`
- `packages/tokens/`
- `packages/ui/`

3. Integrer avec les fondations du depot.
- utiliser `@quebec-design/themes` et les tokens semantiques ;
- suivre d'abord la preference du systeme, puis une preference utilisateur explicite si elle existe ;
- ne pas coder de couleurs en dur dans l'application ;
- ne pas melanger theme clair et theme sombre dans une meme interface active ;
- appliquer le theme sombre a toute l'interface concernee, pas a un sous-ensemble arbitraire ;
- conserver les memes bases et composants qu'en theme clair, en ne faisant varier que les couleurs via les jetons ;
- privilegier des gris bleutes et eviter le noir et le blanc purs sur les grandes surfaces ;
- verifier que le rendu reste coherent aussi en theme clair ;
- utiliser `GouvThemeSwitcher` si un controle utilisateur est requis.

4. Verifier les risques d'accessibilite.
- contraste texte, bordures, aides, alertes et focus ;
- comprehension des etats sans dependre uniquement de la couleur ;
- lisibilite des contenus denses, tableaux et formulaires ;
- coherence des icones et illustrations sur fond sombre.
- verifier que les elevations reposent sur des surfaces progressivement plus claires, pas seulement sur des ombrages plus forts ;
- rappeler que le theme sombre n'est pas un substitut a un theme `high-contrast` ou a une strategie d'accessibilite.

5. Finaliser.
- mettre a jour les tests utiles ;
- documenter toute evolution de theme, token semantique ou `ThemeSwitcher` dans `documentation/themes/`.

## Regles de decision

- priorite aux tokens semantiques et aux themes existants ;
- aucune duplication locale d'un theme sombre deja pris en charge ;
- toute extension thematique doit rester compatible avec les autres themes du depot ;
- ne pas imposer le theme sombre comme seule experience par defaut quand le mode `system` ou une preference utilisateur est possible ;
- considerer le theme sombre comme un confort optionnel en environnement peu eclaire, pas comme une obligation generale ;
- si l'interface cible est hebergee dans Backstage, utiliser aussi `quebec-design-backstage-theme` ;
- si un besoin depasse un simple assemblage, verifier d'abord `quebec-design-interface-selection-composants`.

## Contraintes

- ne pas introduire de palette locale hors `@quebec-design/themes` ;
- ne pas casser le theme clair par un ajustement isole ;
- ne pas presenter le theme sombre comme solution unique d'accessibilite ;
- respecter WCAG 2.1 AA.

## Exemples de prompt

`Aide-moi a corriger une page qui devient illisible en theme sombre dans le portail admin.`

`Propose l'integration correcte d'un bloc KPI compatible avec le theme sombre et le theme clair.`

`Verifie si ce theme sombre respecte la preference systeme, evite les noirs purs et garde des elevations lisibles.`
