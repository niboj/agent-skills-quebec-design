---
name: quebec-design-skills-nommage
description: Utiliser ce skill quand il faut definir, verifier et corriger le nommage des skills du depot `quebec-design`, incluant le choix entre prefixe `quebec-design-` et famille generique, l alignement dossier/frontmatter, la limite operationnelle de 64 caracteres et la mise a jour des references documentaires et scripts.
---

# Nommage des skills

## Objectif

Produire ou corriger un nom de skill compatible avec les regles du depot et chargeable par Codex.

## Quand l utiliser

- creation d une nouvelle skill ;
- renommage d une skill existante ;
- revue d un catalogue de skills ;
- correction d une skill ignoree par Codex ;
- mise a jour de la documentation de gouvernance des skills.

## Quand ne pas l utiliser

- si la demande porte sur le contenu d une skill sans impact sur son nom ;
- si le besoin concerne une famille generique deja stable et hors ecosysteme `quebec-design` ;
- si la tache concerne uniquement des exemples, templates ou assets internes a une skill.

## Entrees attendues

- objectif de la skill ;
- perimetre : skill propre a `quebec-design` ou skill generique ;
- nom actuel si la skill existe deja ;
- references a mettre a jour si un renommage est prevu.

## Regles de decision

1. Determiner d abord si la skill appartient a l ecosysteme du depot.
2. Utiliser `quebec-design-<domaine>-<capacite>` pour une skill propre au systeme de design.
3. Utiliser une famille generique explicite seulement si la skill est vraiment transversale, par exemple `react-`, `clean-code-` ou `openshift-`.
4. Garder uniquement des minuscules et le separateur `-`.
5. Aligner strictement le nom du dossier et le champ frontmatter `name`.
6. Garder `name` a 64 caracteres ou moins, sinon Codex peut ignorer la skill au chargement.
7. Si le nom depasse 64 caracteres, raccourcir par une abreviation lisible et stable plutot que par un sigle opaque.

## Strategie de raccourcissement

- conserver `quebec-design-` pour une skill du depot ;
- raccourcir d abord les segments les plus repetitifs ou documentaires ;
- privilegier des formes lisibles comme `ref`, `apropos`, `ori`, `redac`, `struct`, `notif`, `carto`, `nav`, `data` ;
- ne pas sacrifier le domaine ou la capacite principale ;
- verifier qu aucun autre nom existant ne devient ambigu apres raccourcissement.

## Verification minimale

- le dossier sous `skills/` porte exactement le meme nom que `name` ;
- le nom respecte la convention du depot ;
- le nom reste chargeable par Codex avec la limite `<= 64` ;
- les references sont mises a jour dans `AGENTS.md`, `documentation/`, `skills/index.md`, `skills/catalogue.json` et les scripts si necessaire ;
- la skill reste listable et valide apres `pnpm audit:skills`.

## Procedure recommande

1. Proposer 1 a 3 noms candidats.
2. Eliminer les noms trop generiques, ambigus ou trop longs.
3. Choisir le nom final et l appliquer au dossier et au frontmatter.
4. Mettre a jour les references documentaires et les scripts relies.
5. Reexecuter la validation.

## Sorties attendues

- nom final recommande ;
- justification courte du choix ;
- liste des fichiers a mettre a jour en cas de renommage ;
- ecarts restants si le depot n est pas encore entierement aligne.

## References internes

- `documentation/convention-nommage-skills.md`
- `documentation/guide-creation-skills.md`
- `documentation/integration-des-skills.md`
- `documentation/inventaire-skills-non-conformes.md`
- `AGENTS.md`
- `scripts/check-skill-names.mjs`
