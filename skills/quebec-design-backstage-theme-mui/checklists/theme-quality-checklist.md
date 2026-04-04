# Theme Quality Checklist

## Cohérence visuelle

- [ ] la palette primaire et la palette secondaire restent lisibles sur fonds clairs et sombres ;
- [ ] les surfaces `background.default` et `background.paper` sont distinctes ;
- [ ] la hiérarchie typographique reste stable entre `h1` a `body2` ;
- [ ] les rayons, espacements et ombres forment un systeme coherent.

## Jetons

- [ ] aucune couleur cle n est dupliquee sans justification ;
- [ ] les tokens de typographie, spacing, radius et shadows sont centralises ;
- [ ] les createurs de theme consomment les tokens au lieu de redefinir des valeurs ;
- [ ] les noms des tokens sont explicites et evolutifs.

## Clair et sombre

- [ ] le mode clair est complet et verifie ;
- [ ] le mode sombre n est pas une simple inversion automatique ;
- [ ] les textes secondaires, bordures et fonds restent perceptibles en sombre ;
- [ ] les etats `hover`, `selected`, `disabled` et `error` sont verifiables dans les deux modes.

## Accessibilite

- [ ] le contraste texte/fond vise au moins 4.5:1 pour le texte courant ;
- [ ] le focus visible est defini et testable ;
- [ ] les champs de formulaire restent lisibles en erreur, focus et disabled ;
- [ ] les onglets et boutons ne reposent pas uniquement sur la couleur.

## Maintenabilite

- [ ] le theme peut etre branche dans `createApp` sans code dispersé ;
- [ ] les surcharges de composants restent limitees et documentees ;
- [ ] la structure des dossiers est stable et understandable par une autre equipe ;
- [ ] la documentation d integration et les erreurs frequentes sont a jour.

## Compatibilite Backstage

- [ ] le shell global Backstage reste intact ;
- [ ] les plugins tiers restent utilisables ;
- [ ] le theme est fourni via `UnifiedThemeProvider` ;
- [ ] les composants MUI personnalises ne cassent pas les usages Backstage existants.
