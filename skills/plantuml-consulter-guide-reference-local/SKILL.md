---
name: plantuml-consulter-guide-reference-local
description: Utiliser ce skill quand il faut consulter le guide local complet de reference PlantUML pour retrouver une syntaxe detaillee, une variante avancée, un exemple precis ou une section specialisee qui depasse la reference concise du depot.
---

# Skill: consulter le guide local de reference PlantUML

## But

S appuyer sur le guide local exhaustif de reference PlantUML pour repondre a des questions de syntaxe avancee ou retrouver une section precise de documentation.

## Quand utiliser

- Quand `plantuml-reference-syntaxe` ne suffit pas.
- Quand une question porte sur une construction PlantUML avancee, rare ou tres specifique.
- Quand il faut retrouver un exemple ou une rubrique precise du guide local.

## Entrees

- Une question precise sur PlantUML.
- Eventuellement un type de diagramme, un mot-cle ou un comportement recherche.

## Sources locales

- index principal : `/mnt/c/Users/jobph02/git/documentation-plantuml/sortie/guide_de_r_f_rence_du_langage_plantuml/index.md`
- table des matieres volumineuse : `/mnt/c/Users/jobph02/git/documentation-plantuml/sortie/guide_de_r_f_rence_du_langage_plantuml/838-contents.md`
- repertoire racine du guide : `/mnt/c/Users/jobph02/git/documentation-plantuml/sortie/guide_de_r_f_rence_du_langage_plantuml`

## Procedure

1. Reformuler la question en termes de type de diagramme, mot-cle, construction syntaxique ou effet recherche.
2. Consulter d abord `index.md` pour identifier les sections candidates.
3. Ouvrir seulement les pages pertinentes au lieu de lire le corpus complet.
4. Extraire la syntaxe minimale correcte, puis les variantes utiles si elles changent reellement la reponse.
5. Si plusieurs pages se recoupent, privilegier la section la plus directement liee a la question.
6. Citer explicitement le ou les fichiers du guide qui ont servi a la reponse.
7. Si le besoin devient un travail de conception de diagramme et non plus de consultation documentaire, basculer vers `plantuml-creer-diagrammes`.

## Validation

- La reponse s appuie sur une ou plusieurs pages identifiees du guide local.
- La syntaxe restituee est minimale, exploitable et reliee a la question posee.
- Le volume de lecture reste proportionne a la question.

## Sortie

- Une reponse ciblee appuyee sur les fichiers pertinents du guide local, avec syntaxe et orientation de lecture.

## Cas limites

- Si la question est trop large, commencer par restreindre a un type de diagramme ou a une famille de constructions.
- Si plusieurs sections semblent plausibles, signaler l ambiguite et donner le meilleur point d entree.
- Si le guide local ne couvre pas clairement le besoin, le dire explicitement au lieu de surinterpreter.
