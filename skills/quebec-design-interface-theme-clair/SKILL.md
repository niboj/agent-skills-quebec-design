---
name: quebec-design-interface-theme-clair
description: Utiliser ce skill quand il faut concevoir, integrer ou diagnostiquer une interface en theme clair dans ce depot, en reutilisant @quebec-design/themes, les tokens semantiques et les regles UI du projet.
---

# Theme clair

## Objectif

Concevoir ou revoir une interface alignee sur le theme clair institutionnel du depot, avec une hierarchie visuelle nette, des contrastes suffisants et une compatibilite avec les autres themes.

## Quand l'utiliser

- creation d'une page ou d'un composant dans le theme clair par defaut ;
- revue d'une interface trop terne, trop contrastee ou incoherente avec le systeme ;
- diagnostic d'un composant qui diverge du theme institutionnel ;
- harmonisation d'une interface publique ou documentaire.

## Entrees attendues

- application, page ou composant cible ;
- contexte d'usage public, authentifie, transactionnel ou administratif ;
- ecarts visuels observes ;
- contraintes de contenu, de responsive et d'accessibilite.

## Sorties attendues

- choix de theme et de tokens recommandes ;
- corrections de contraste, de surfaces et d'etats ;
- points de coherence avec le theme sombre et les autres themes ;
- documentation et tests a mettre a jour.

## Workflow

1. Identifier le contexte.
- type d'application, cadre et gabarit de page ;
- statut du theme clair : theme par defaut, variante documentaire ou portail ;
- composants structurants concernes : header, navigation, cartes, formulaires, tableaux.

2. Charger les references utiles.
- `documentation/themes/themes-disponibles.md`
- `documentation/themes/diagnostic-gestion-themes.md`
- `documentation/themes/utilisation-dans-les-composants.md`
- `documentation/exigences-ui.md`
- `packages/themes/`
- `packages/tokens/`
- `packages/ui/`

3. Integrer avec les fondations du depot.
- reutiliser les themes et tokens existants ;
- conserver le theme clair comme reference institutionnelle si rien ne justifie une variante ;
- aligner les surfaces, bordures, accents et etats sur les tokens semantiques ;
- eviter toute couleur ou ombrage code en dur.

4. Verifier les risques.
- contraste du texte, des liens et des etats de focus ;
- lisibilite des informations secondaires et aides de formulaire ;
- surcharge visuelle par accumulation de cartes, bordures ou fonds trop proches ;
- compatibilite avec le passage en theme sombre via `ThemeSwitcher`.

5. Finaliser.
- valider le rendu desktop et mobile ;
- mettre a jour `documentation/themes/` si le comportement thematique change ;
- ajouter les tests utiles si un composant partage evolue.

## Regles de decision

- priorite au theme clair existant avant toute nouvelle variante ;
- conserver une apparence sobre et institutionnelle ;
- si l'interface cible est hebergee dans Backstage, utiliser aussi `quebec-design-backstage-theme` ;
- si le besoin porte d'abord sur le choix d'un composant, utiliser `quebec-design-interface-selection-composants`.

## Contraintes

- ne pas dupliquer un theme clair local dans une application ;
- ne pas introduire de contraste insuffisant sous pretexte de legerete visuelle ;
- conserver la compatibilite avec les autres themes du depot.

## Exemples de prompt

`Aide-moi a remettre une page documentaire dans le theme clair institutionnel du depot.`

`Diagnostique pourquoi mes cartes se confondent avec le fond en theme clair.`
