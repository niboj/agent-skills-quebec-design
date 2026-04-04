# Matrice de changement de langue

## Matrice de decision

| Contexte | Controle attendu | Emplacement | A eviter |
| --- | --- | --- | --- |
| Site fr-en complet | lien simple `Francais` / `English` | bandeau PIV ou header documente | dropdown global de langue |
| Page traduite ciblee | liste de liens contextualisee | directement sous le `h1` | controle cache dans les preferences |
| Plus de 2 langues | liste de liens contextualisee | debut du contenu traduit | toggle binaire global |
| Preference secondaire | controle secondaire documente | menu de parametres ou menu utilisateur | remplacement du controle principal |

## Regles obligatoires

- le francais reste la langue par defaut et de reference ;
- `Francais` apparait toujours en premier ;
- les libelles de langue sont ecrits dans leur propre langue ;
- dans le bandeau PIV, ne pas remplacer le lien simple par un menu de traduction riche ;
- si le contenu traduit est essentiel a l'acces a la page, le controle doit etre visible immediatement.

## Checklist technique

- `html[lang]` mis a jour ;
- liens de langue avec `lang` et `hreflang` ;
- langue active marquee avec `aria-current` ;
- titre, metadonnees et libelles visibles synchronises ;
- navigation clavier, focus visible, wrapping mobile et contraste verifies.

## Anti-modeles

- `select` public comme controle principal a 2 langues ;
- controle de langue unique noye dans le menu de parametres ;
- lien de langue discret dont le contraste ou la visibilite est insuffisant ;
- faux changement de langue qui ne traduit qu'une partie de la page.

## Notes pour `quebec-design`

- `GouvLanguageSelector` existe dans le depot, mais ne doit pas etre considere comme l'equivalent automatique du pattern public officiel a 2 langues ;
- pour une page publique a 2 langues, preferer une liste de liens visible ;
- si `GouvLanguageSelector` est retenu, documenter pourquoi le contexte est applicatif, secondaire ou multilingue.

## References officielles

- `https://design.quebec.ca/design/composants/changement-langue`
- `https://design.quebec.ca/design/composants/afficher-masquer`
- `https://design.quebec.ca/design/composants/boutons`
- `https://www.quebec.ca/`
