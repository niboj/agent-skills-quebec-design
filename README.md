# agent-skills-quebec-design

Bibliotheque de skills Markdown pour appliquer, documenter, verifier et auditer la conformite au systeme de design gouvernemental du Quebec.

## Objectif

Ce depot sert de base de travail pour :

- conserver des skills reutilisables reliees au systeme de design Quebec ;
- guider la conception et la correction d interfaces, de contenus et de parcours ;
- produire des audits de conformite actionnables ;
- structurer des references editoriales, UX, accessibilite et composants ;
- installer ces skills dans un environnement local Codex.

Le depot est une bibliotheque d auteur. Les skills publiees ici peuvent ensuite etre copiees ou synchronisees dans `~/.codex/skills` ou dans d autres runtimes compatibles.

## Perimetre

Le contenu du depot couvre principalement :

- l accessibilite et les revues WCAG ;
- l internationalisation et les interfaces fr-en ;
- la mise en page et les cadres applicatifs ;
- les composants, modeles et referentiels Quebec.ca ;
- les usages Backstage adaptes au contexte Quebec Design ;
- les contenus et regles editoriales du systeme de design.

## Structure du depot

```text
.
|-- AGENTS.MD
|-- README.md
|-- documentation/
|-- evaluations/
|-- exemples/
|-- gabarits/
|-- references/
|-- skills/
|   |-- quebec-design-*
|   `-- _templates/
`-- utilitaires/
```

## Familles de skills

- `quebec-design-accessibilite-*`
  Audits et revues d accessibilite.
- `quebec-design-i18n-*` et `quebec-design-internationalisation-*`
  Fondation, integration, verification et gouvernance i18n.
- `quebec-design-interface-*`
  Choix de composants, themes et comportements d interface.
- `quebec-design-mise-en-page-*` et `quebec-design-layout-*`
  Cadres, gabarits et structures de page.
- `quebec-design-navigation-*`
  Parcours, menus, recherche, profil et verifications structurelles.
- `quebec-design-ref-*` et `quebec-design-referentiel-*`
  Skills de reference et de transposition du referentiel Quebec.ca.
- `quebec-design-backstage-*`
  Adaptations et garde-fous pour Backstage dans un contexte Quebec Design.

## Regles editoriales

- Un dossier par skill sous `skills/`.
- Chaque skill doit contenir un `SKILL.md`.
- Le frontmatter doit contenir `name` et `description`.
- La description doit indiquer quand utiliser la skill.
- Les details lourds vont dans `references/`, `examples/`, `checklist.md`, `notes-accessibilite.md`, `template.html` ou `template.tsx` selon le besoin.
- Les references a des packages `@quebec-design/*` sont permises quand elles decrivent un ecosysteme technique reel.

## Resultats attendus des skills

Selon le type de skill, la sortie attendue peut etre :

- un diagnostic de conformite ;
- une liste d ecarts et de recommandations ;
- une fiche de transposition d un sujet du referentiel ;
- une structure de page ou de composant ;
- une checklist de verification ;
- un exemple HTML ou React exploitable.

## Validation

Verifications legeres sur une skill :

```bash
python3 utilitaires/verifier_skill.py skills/quebec-design-accessibilite-audit-wcag
```

Verification de toutes les skills :

```bash
python3 utilitaires/verifier_toutes_skills.py
```

## Installation locale dans Codex

Installer les skills dans le repertoire global Codex :

```bash
python3 utilitaires/installer_skills_codex.py --force
```

Cible par defaut :

- `$CODEX_HOME/skills` si `CODEX_HOME` est defini ;
- sinon `~/.codex/skills`.

## Maintenance

Quand une skill evolue :

- preserver son perimetre ;
- eviter de melanger audit, reference et implementation dans une seule skill ;
- harmoniser le nom du dossier et le `name` du frontmatter ;
- conserver une description orientee declenchement ;
- preferer une correction locale a une refonte transversale non necessaire.
