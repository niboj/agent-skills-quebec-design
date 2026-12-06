# Base — form

Formulaires : règles de formulaires (champs, libellés, erreurs, validation).

Source : https://github.com/Quebecca/qc_trousse_sdg/tree/main/src/sdg/bases/form

## Modèle

```html
<form>
  <qc-textfield label="Nom" required>
    <input type="text" name="nom" />
  </qc-textfield>
  <button type="submit" class="qc-button qc-primary qc-compact">Envoyer</button>
</form>
```
