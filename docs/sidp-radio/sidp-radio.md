# Bouton radio [ sidp-radio ]

Ce composant englobe le composant Material 3 [md-radio](https://github.com/material-components/material-web/tree/main/radio)

Les boutons radio sont généralement utilisés pour construire des groupes d'options (donc deux boutons radio au minimum) parmi lesquelles on ne peut choisir qu'une valeur.

Les « boutons radio » sont représentés par des cercles remplis lorsqu'ils sont sélectionnés.

## Utilisation

L'objectif d'un bouton radio est de permettre à l'utilisateur de choisir une et une seule option parmi plusieurs possibles.


### Groupe de 3 boutons radio

Voici une utilisation standard d'un groupe de 3 boutons radio.

```html
<label>
    <sidp-radio name="sidp-radio" value="1"></sidp-radio>
    Option 1
</label>
<label>
    <sidp-radio name="sidp-radio" value="2"></sidp-radio>
    Option 2
</label>
<label>
    <sidp-radio name="sidp-radio" value="3"></sidp-radio>
    Option 3
</label>
```

![Groupe de 3 boutons radio](radio.png "Groupe de 3 boutons radio")

### Désactivé

Un bouton radio peut être désactivé.

```html
<label>
    <sidp-radio name="sidp-radio" value="1" disabled></sidp-radio>
    Option 1
</label>
```

![Bouton radio désactivé](radio_disabled.png "Bouton radio désactivé")

## API

### Propriétés

| Nom      | Type    | Description                        | Attribut | Valeur par défaut |
|----------|---------|------------------------------------|----------|-------------------|
| label    | String  | Label associé au bouton radio.     | label    | `''`              |
| name     | String  | Nom du bouton radio.               | name     | `''`              |
| value    | String  | Valeur du bouton radio.            | value    | `''`              |
| checked  | Boolean | Indique le bouton radio est coché. | checked  | `false`           |
| disabled | Boolean | Pour désactiver le bouton radio.   | disabled | `false`           |

### Méthodes

Aucune.

### Évènements

| Nom    | Description                                    |
|--------|------------------------------------------------|
| change | Déclenché quand le bouton radio change d'état. |

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

Aucune.
