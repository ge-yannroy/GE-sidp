# Éditeur de texte [ sidp-text-editor ]

Ce composant encapsule le composant Material
3 [md-text-field](https://github.com/material-components/material-web/tree/main/textfield)

L'éditeur de texte permet de formater du texte avec des marqueurs Markdown.
Seul le gras (**) et l'italique (*) sont pris en charge.

## Utilisation

L'éditeur de texte a deux types possibles :

### Champ texte classique

Par défaut, l'attribut `type` aura la valeur `text`.

```html

<sidp-text-editor name="input" label="Label"></sidp-text-editor>
```

![Éditeur de texte - champ texte classique](sidp-text-editor-example-text.png)

### Zone de texte

```html

<sidp-text-editor type="textarea"
                  rows="4"
                  name="textarea"
                  label="Label"></sidp-text-editor>
```

![Éditeur de texte - zone de texte](sidp-text-editor-example-textarea.png)

## API

### Propriétés

| Nom         | Type    | Description                                                     | Attribut    | Valeur par défaut |
|-------------|---------|-----------------------------------------------------------------|-------------|-------------------|
| disabled    | Boolean | Pour désactiver le champ de saisie.                             | disabled    | `false`           |
| label       | String  | Le libellé associé au champ.                                    | label       | `''`              |
| maxLength   | Number  | Indique le nombre maximum de caractères à saisir.               | maxlength   | `null`            |
| placeholder | String  | La placeholder affiché dans le champ.                           | placeholder | `''`              |
| readonly    | Boolean | Pour mettre le champ texte en lecture seule.                    | readonly    | `false`           |
| required    | Boolean | Pour indiquer au formulaire que le champ texte est obligatoire. | required    | `false`           |
| rows        | Number  | Quand le `type` est `textarea`, indique le nombre de lignes.    | rows        | `1`               |
| type        | String  | Le type de champ.                                               | type        | `text`            |
| value       | String  | La valeur du champ pour le formulaire.                          | value       | `''`              |

### Méthodes

Aucune.

### Évènements

| Nom   | Description                                                                           |
|-------|---------------------------------------------------------------------------------------|
| input | Déclenché quand la valeur du champ est modifiée par une intéraction de l'utilisateur. |

### Slots

Aucun.

### Sections

| Nom     | Description                             |
|---------|-----------------------------------------|
| buttons | Le conteneur des boutons de formatage.  |
| preview | Le conteneur d'aperçu du texte formaté. |

### Propriétés CSS

Aucune.
