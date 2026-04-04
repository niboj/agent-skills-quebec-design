---
name: quebec-design-i18n-interpolation-and-xss-safety
description: Utiliser ce skill quand il faut encadrer l'interpolation de variables dans i18next et react-i18next, avec regles de securite, prevention XSS et patrons de messages dynamiques maitrises.
---

# Interpolation and XSS Safety

## Objectif

Utiliser l'interpolation i18next de maniere sure et lisible, sans ouvrir de risque XSS.

## Quand l'utiliser

- messages dynamiques avec variables ;
- revue de `escapeValue` ;
- alertes ou contenus riches avec valeurs injectees ;
- audit d'une implementation i18next potentiellement dangereuse.

## Entrees attendues

- messages dynamiques ;
- variables injectees ;
- contexte React ou non ;
- contraintes de securite.

## Sorties attendues

- pattern d'interpolation recommande ;
- regles sur les variables autorisees ;
- decision sur `escapeValue` ;
- exemples de messages securises.

## Workflow

1. Charger les references utiles.
- `documentation/internationalisation/i18next-react-i18next.md`
- `documentation/langue-et-localisation.md`

2. Qualifier les donnees.
- texte brut ;
- HTML ou JSX ;
- donnees utilisateur ;
- valeurs preformatees.

3. Appliquer le bon pattern.
- interpolation standard ;
- valeurs preformatees quand le formatage est deja gere ;
- `Trans` si des composants React sont necessaires.

4. Verifier la securite.
- pas de concatenation HTML artisanale ;
- `escapeValue` garde par defaut sauf justification ;
- revue des cas d'injection.

## Regles de decision

- privilegier les messages complets plutot que des fragments ;
- ne desactiver `escapeValue` qu'avec documentation explicite ;
- si le besoin est du contenu JSX riche, utiliser aussi `quebec-design-i18n-translated-content-patterns`.

## Exemples de prompt

`Montre-moi un pattern i18next d'interpolation securise pour ce message dynamique.`

`Verifie si cette configuration react-i18next introduit un risque XSS.`
