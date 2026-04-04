# AGENTS

## Portee

Ces instructions s appliquent a tout le depot.

## Objectif du depot

- Maintenir une bibliotheque de skills Markdown dediees au systeme de design gouvernemental du Quebec.
- Aider a appliquer, verifier, documenter et auditer la conformite UX, UI, contenu et accessibilite.
- Conserver des skills exploitables localement dans Codex via `~/.codex/skills`.

## Regles de travail

- Lire le `SKILL.md` cible avant toute modification.
- Limiter les changements au perimetre demande.
- Preserver la responsabilite unique de chaque skill.
- Ne pas refondre plusieurs familles de skills sans besoin explicite.
- Preferer une correction mecanique et repetable a des retouches manuelles diffuses quand le probleme est global.

## Regles specifiques au domaine

- Utiliser `quebec-design-*` comme prefixe des skills du depot.
- Ne pas reintroduire `quebec-design` dans les noms de skills, descriptions ou references internes de skills.
- Les references a des packages ou bibliotheques `@quebec-design/*` sont autorisees quand elles decrivent un ecosysteme technique reel.
- Distinguer clairement les skills d audit, de reference, de mise en oeuvre et de normalisation.
- Pour les skills de contenu et de referentiel, conserver la terminologie du systeme de design Quebec.ca autant que possible.

## Regles de redaction

- Rediger en francais.
- Utiliser une description orientee declenchement, idealement avec une formulation de type `Utiliser ce skill quand...`.
- Produire des instructions observables, actionnables et evaluables.
- Garder `SKILL.md` concis et procedural.
- Deplacer le detail lourd dans `references/`, `examples/`, `checklist.md`, `notes-accessibilite.md`, `template.html` ou `template.tsx` quand pertinent.

## Structure attendue d un skill

- un dossier sous `skills/<nom-skill>/`
- un `SKILL.md`
- des references ou exemples seulement si elles apportent une vraie valeur d execution ou de verification

Selon la famille de skills, il peut aussi y avoir :

- `checklist.md`
- `notes-accessibilite.md`
- `template.html`
- `template.tsx`
- `examples/`
- `references/`
- `evals/`

## Validation minimale

- Le nom du dossier doit correspondre au champ `name`.
- La description doit indiquer quand utiliser la skill.
- Les chemins cites dans `SKILL.md` doivent exister si la skill depend d artefacts locaux.
- Les references a d autres skills doivent pointer vers des skills reelles du depot.
- Les restes de branding `quebec-design` doivent etre elimines hors references `@quebec-design/*`.

## Outils locaux

- Utiliser `python3 utilitaires/verifier_skill.py <dossier>` pour verifier une skill.
- Utiliser `python3 utilitaires/verifier_toutes_skills.py` pour verifier l ensemble.
- Utiliser `python3 utilitaires/installer_skills_codex.py --force` pour installer les skills dans Codex.

## Priorites de maintenance

Quand plusieurs bonifications sont possibles, prioriser :

1. la coherence du nommage ;
2. la clarte de la description de declenchement ;
3. l elimination des references obsoletes ;
4. la qualite des checklists et des exemples ;
5. l harmonisation structurelle des sections.
