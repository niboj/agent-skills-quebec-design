# Integration des sources diagrammes

## Objectif

Tracer l origine des skills reprises dans ce depot et la direction de transformation appliquee.

## Sources fournies

- `diagram-patterns`
- `mermaid-diagram-to-image`
- `mermaid-diagrams`
- `mermaid-creator`
- `plantuml-diagram-generator`
- `plantuml-syntax`

## Mapping initial

### `diagram-patterns`

Repris principalement dans `skills/diagrammes-choisir-pattern/`.

Transformation appliquee :

- recentrage sur la decision de type de diagramme ;
- simplification du contenu trop encyclopedique ;
- traduction en francais ;
- reformulation orientee declenchement.

### `mermaid-diagram-to-image`

Repris dans `skills/mermaid-convertir-image/`.

Transformation appliquee :

- conservation du workflow de conversion ;
- simplification procedurale ;
- traduction en francais ;
- neutralisation des references a un agent specifique.

### `mermaid-diagrams`

Repris en partie dans `skills/mermaid-creer-diagrammes/`.

Transformation appliquee :

- reduction de la reference syntaxique longue ;
- recentrage sur la creation de diagrammes ;
- traduction en francais.

### `mermaid-creator`

Repris en partie dans `skills/mermaid-creer-diagrammes/`.

Transformation appliquee :

- fusion avec `mermaid-diagrams` pour eviter deux skills redondantes ;
- conservation de l intention creation plutot que stockage massif d exemples ;
- report possible de references detaillees dans un second temps.

### `plantuml-diagram-generator`

Source faible et generique. Repris seulement comme intention de skill dans `skills/plantuml-creer-diagrammes/`.

Transformation appliquee :

- remplacement du contenu generique par une vraie procedure ;
- alignement sur le domaine diagrammes.

### `plantuml-syntax`

Repris dans `skills/plantuml-reference-syntaxe/` et partiellement dans `skills/plantuml-creer-diagrammes/`.

Transformation appliquee :

- separation entre skill de reference et skill de generation ;
- reduction du volume au niveau du `SKILL.md` ;
- traduction en francais.

### guide local `documentation-plantuml/sortie/guide_de_r_f_rence_du_langage_plantuml`

Repris comme source documentaire externe pour `skills/plantuml-consulter-guide-reference-local/`.

Transformation appliquee :

- pas de copie du corpus dans ce depot ;
- exploitation via `index.md` et navigation ciblee ;
- usage reserve aux questions PlantUML detaillees qui depassent la skill de reference concise.

### `uml-modeling`

Repris dans `skills/uml-choisir-diagramme/` et `skills/uml-creer-diagrammes/`.

Transformation appliquee :

- decoupage d une skill trop large en deux responsabilites distinctes ;
- suppression de la dependance implicite a une autre skill non presente ;
- traduction et normalisation en francais ;
- recentrage sur UML comme intention de modelisation, tout en restant pragmatique sur PlantUML et Mermaid.

## Decisions de normalisation

- un nom de dossier stable en francais ;
- un `SKILL.md` court ;
- une description formulee pour le declenchement ;
- une responsabilite unique par skill ;
- pas de copie brute des longs catalogues d exemples a ce stade.

## Suite recommandee

- ajouter des `references/` par skill pour les syntaxes detaillees ;
- integrer quelques exemples minimaux testes pour Mermaid et PlantUML ;
- preparer un futur axe `bpmn-*` sans le melanger au lot initial.
