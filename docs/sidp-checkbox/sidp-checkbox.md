# Case à cocher [ sidp-checkbox ]

Ce composant englobe le composant Material
3 [md-checkbox](https://github.com/material-components/material-web/blob/main/docs/components/checkbox.md)

Les cases à cocher permettent aux utilisateurs de sélectionner un ou plusieurs éléments dans un ensemble.

## Utilisation

Les cases à cocher peuvent être cochées, décochées ou indéterminées.

```html

<sidp-checkbox></sidp-checkbox>
<sidp-checkbox checked></sidp-checkbox>
<sidp-checkbox indeterminate></sidp-checkbox>
```

![checkbox.png](checkbox.png)

## Désactivée

La case à cocher peut être désactivée

```html

<sidp-checkbox disabled></sidp-checkbox>
```

![Case à cocher désactivée](checkbox_disabled.png "Case à cocher désactivée")

## API

## Propriétés

| Nom           | Type    | Description                                                                            | Attribut      | Valeur par défaut |
|---------------|---------|----------------------------------------------------------------------------------------|---------------|-------------------|
| label         | String  | Le texte associé à la checkbox.                                                        | label         | ''                |
| value         | String  | La valeur de la checkbox.                                                              | value         | 'on'              |
| checked       | Boolean | Pour cocher la checkbox au rendering.                                                  | checked       | false             |
| indeterminate | Boolean | Pour indiquer l'état incertain.                                                        | indeterminate | false             |
| disabled      | Boolean | Pour désactiver la checkbox.                                                           | disabled      | false             |
| required      | Boolean | Pour indiquer au formulaire que la checkbox doit être sélectionnée pour la soumission. | required      | false             |
| unfocusable   | Boolean | Pour désactiver le focus sur la checkbox.                                              | unfocusable   | false             |

## Méthodes

Aucune.

### Évènements

| Nom    | Description                                     |
|--------|-------------------------------------------------|
| change | Déclenché quand la case à cocher change d'état. |

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                              | Description                                                                     | Valeur par défaut |
|----------------------------------|---------------------------------------------------------------------------------|-------------------|
| --sidp-checkbox-hover-ring-size  | Définit la taille du cercle lorsque la souris passe sur la zone de la checkbox. | 40px              |
