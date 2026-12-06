# Base — typography

Typographie du SDG : Roboto (titres, bandeau PIV) et Open Sans (corps).
Tailles de police utilitaires : `.qc-font-size-sm/md/lg/xl`.

Source : https://github.com/Quebecca/qc_trousse_sdg/tree/main/src/sdg/bases/typography

## Modèle

```html
<p>Lorem ipsum dolor sit amet...</p>
<p class="qc-font-size-sm">Petite taille (sm)</p>
<p class="qc-font-size-md">Taille courante (md)</p>
<p class="qc-font-size-lg">Grande taille (lg)</p>
<p class="qc-font-size-xl">Très grande taille (xl)</p>

<p style="font-family: var(--qc-font-family-header);">Famille header (Roboto)</p>
<p style="font-family: var(--qc-font-family-content);">Famille content (Open Sans)</p>

<p>Texte avec <strong>gras</strong> et <em>italique</em>. Formule H<sub>2</sub>O
   et puissance 10<sup>3</sup> sur la ligne.</p>
```

Variables : `--qc-font-family-header` (Roboto), `--qc-font-family-content`
(Open Sans), `--qc-font-weight-header-*`, `--qc-font-weight-content-*`.
Code inline : police code non distribuée (retombe sur monospace système).
