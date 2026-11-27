# Chips [ sidp-chip ]

Ce composant encapsule le composant Material 3 [md-chip](https://github.com/material-components/material-web/blob/main/docs/components/chip.md).

Les chips permettent à l'utilisateur d'entrer des informations, prendre des décisions, filtrer du contenu ou déclencher
des actions.

## Types

Quatre types de chip sont disponibles : assist, filter, input et suggestion

1. [Assist](#chip-assist)
2. [Filter](#chip-filter)
3. [Input](#chip-input)
4. [Suggestion](#chip-suggestion)

## Utilisation

Les chips sont toujours englobés dans un tag parent `sidp-chip-set`

### Chip assist

Les chips "assist" représentent des actions intelligentes ou automatisées qui peuvent s'étendre sur plusieurs
applications.

```html

<sidp-chip-set>
    <sidp-chip assist label="Chip n°1"></sidp-chip>
    <sidp-chip assist label="Chip n°2"></sidp-chip>
    <sidp-chip assist label="Chip n°3"></sidp-chip>
</sidp-chip-set>
```

![Chip assist](sidp-chip-assist.png "Chip assist")

### Chip filter

Les chips "filter" représentent les filtres d'une collection.

```html

<sidp-chip-set>
    <sidp-chip filter selected label="Chip n°1"></sidp-chip>
    <sidp-chip filter selected label="Chip n°2"></sidp-chip>
    <sidp-chip filter label="Chip n°3"></sidp-chip>
</sidp-chip-set>
```

![Chip filter](sidp-chip-filter.png "Chip filter")

### Chip input

Les chips "input" représentent des informations discrètes saisies par un utilisateur.

```html

<sidp-chip-set>
    <sidp-chip input label="Chip n°1"></sidp-chip>
    <sidp-chip input label="Chip n°2"></sidp-chip>
    <sidp-chip input label="Chip n°3" remove-only></sidp-chip>
</sidp-chip-set>
```

![Chip input](sidp-chip-input.png "Chip input")

### Chip suggestion

Les chips "suggestion" aident à affiner l'intention d'un utilisateur en présentant des suggestions générées
dynamiquement.

```html

<sidp-chip-set>
    <sidp-chip suggestion label="Chip n°1"></sidp-chip>
    <sidp-chip suggestion label="Chip n°2"></sidp-chip>
    <sidp-chip suggestion label="Chip n°3"></sidp-chip>
</sidp-chip-set>
```

![Chip suggestion](sidp-chip-suggestion.png "Chip suggestion")

## API

### Propriétés

| Nom        | Type    | Description                                                             | Attribut    | Valeur par défaut |
|------------|---------|-------------------------------------------------------------------------|-------------|-------------------|
| label      | String  | Libellé du chip.                                                        | label       | ''                |
| assist     | Boolean | Pour créer un [Chip assist](#chip-assist).                              | assist      | false             |
| input      | Boolean | Pour créer un [Chip input](#chip-input).                                | input       | false             |
| filter     | Boolean | Pour créer un [Chip filter](#chip-filter).                              | filter      | false             |
| suggestion | Boolean | Pour créer un [Chip suggestion](#chip-suggestion).                      | suggestion  | true              |
| removeOnly | Boolean | Flag indiquant que seule l'action de suppression du chip est autorisée. | remove-only | false             |
| selected   | Boolean | Pour sélectionner le chip au rendering.                                 | selected    | false             |

### Méthodes

### Évènements

| Nom    | Description                                                          |
|--------|----------------------------------------------------------------------|
| remove | Déclenché au clic sur le bouton de suppression du `sidp-chip input`. |

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                            | Description                            | Valeur par défaut           |
|--------------------------------|----------------------------------------|-----------------------------|
| `--sidp-chip-outline-color`    | Définit la couleur du contour du chip. | `--md-sys-color-outline`    |
| `--sidp-chip-label-text-color` | Définit la couleur du texte du chip.   | `--md-sys-color-on-surface` |
