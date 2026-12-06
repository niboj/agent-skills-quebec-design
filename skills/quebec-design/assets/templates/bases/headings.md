# Base — headings

Titres h1-h6 : mise en forme automatique, aucune classe requise.
Variantes : `.qc-h1`…`.qc-h6` (niveau) et `.qc-heading-xxl`…`.qc-heading-xs`
(taille indépendante du niveau). Surtitre : `.qc-eyebrow` (span au début du h1).

Source : https://github.com/Quebecca/qc_trousse_sdg/tree/main/src/sdg/bases/headings

## Modèle

```html
<h1>Titre de niveau 1</h1>
<h2>Titre de niveau 2</h2>
<h3>Titre de niveau 3</h3>
<h4>Titre de niveau 4</h4>
<h5>Titre de niveau 5</h5>
<h6>Titre de niveau 6</h6>

<!-- Taille différente du niveau sémantique -->
<h1 class="qc-h2">Titre de niveau 1 à la taille d'un h2</h1>
<h1 class="qc-heading-xl">Titre de niveau 1 à la taille xl</h1>

<!-- Surtitre -->
<h1><span class="qc-eyebrow">Surtitre</span>Titre de niveau 1</h1>
```

Note : `.qc-subhead` est périmée — alias de `.qc-eyebrow`, ne plus utiliser.
