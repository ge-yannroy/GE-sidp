## Sélecteur avec auto-complétion [ sidp-combobox ]

Ce composant est entièrement customisé, il n'encapsule pas un Web Component d'une librairie tierce.

Les champs de sélection avec auto-complétion permettent à l'utilisateur de faire un choix parmi une liste d'options tout
en proposant des suggestions basées sur la saisie.

## Utilisation

Ajouter un élément `<sidp-combobox>` au DOM et dans ce dernier, ajouter les options `<sidp-combobox-option>` possibles.

```html

<sidp-combobox label="OS préféré" placeholder="Indiquer l'OS préféré">
    <sidp-combobox-option value="windows7">Windows 7</sidp-combobox-option>
    <sidp-combobox-option value="windows10">Windows 10</sidp-combobox-option>
    <sidp-combobox-option value="windows11">Windows 11</sidp-combobox-option>
    <sidp-combobox-option value="debian">Linux Debian</sidp-combobox-option>
    <sidp-combobox-option value="ubuntu">Linux Ubuntu</sidp-combobox-option>
    <sidp-combobox-option value="mint">Linux Mint</sidp-combobox-option>
    <sidp-combobox-option value="fedora">Linux Fedora</sidp-combobox-option>
    <sidp-combobox-option value="macOs11">Mac OS 11</sidp-combobox-option>
    <sidp-combobox-option value="macOs12">Mac OS 12</sidp-combobox-option>
    <sidp-combobox-option value="macOs13">Mac OS 13</sidp-combobox-option>
    <sidp-combobox-option value="macOs14">Mac OS 14</sidp-combobox-option>
</sidp-combobox>
```

![Sélecteur avec autocomplétion](sidp-combobox.gif "Sélecteur avec autocomplétion")

### Naviguer dans les options

Deux possibilités :

- souris : cliquer dans le champ de saisie et sélectionner l'option désirée
- clavier : utiliser les flèches directionnelles pour parcourir les options et appuyer sur Entrée pour sélectionner
  l'option désirée

### Saisie libre

- Si la propriété **allow-free-input** est activée (allowFreeInput=true), l'utilisateur peut saisir une valeur qui ne
  figure pas dans la liste des options.
- Si la propriété **required-with-free-input** est activée, le champ devient obligatoire, que ce soit pour une option de
  la liste ou une saisie libre.

## API

### SidpCombobox `sidp-combobox`

#### Propriétés

| Nom                   | Type    | Description                                                                  | Attribut                 | Valeur par défaut |
|-----------------------|---------|------------------------------------------------------------------------------|--------------------------|-------------------|
| label                 | String  | Le libellé associé au combobox.                                              | label                    | ''                |
| value                 | String  | La valeur du combobox.                                                       |                          | ''                |
| placeholder           | String  | Le texte placeholder dans le champ texte.                                    | placeholder              | ''                |
| open                  | Boolean | Pour ouvrir/fermer la liste des options.                                     |                          | false             |
| allowFreeInput        | Boolean | Permet de saisir librement du texte qui n'est pas dans la liste des options. | allow-free-input         | false             |
| requiredWithFreeInput | Boolean | Indique si une valeur (sélection ou saisie libre) est obligatoire.           | required-with-free-input | false             |
| maxLength             | Number  | Indique le nombre maximum de caractères à saisir.                            | maxlength                | `null`            |

### Méthodes

Aucune.

### Évènements

| Nom    | Description                                    |
|--------|------------------------------------------------|
| change | Déclenché au changement de valeur du combobox. |

### Slots

| Nom     | Description              |
|---------|--------------------------|
| default | Les options du combobox. |

### Sections

Aucune.

### Propriétés CSS

Aucune.

### SidpComboboxOption `sidp-combobox-option`

#### Propriétés

| Nom      | Type    | Description                                                        | Attribut | Valeur par défaut |
|----------|---------|--------------------------------------------------------------------|----------|-------------------|
| value    | String  | La valeur de l'option.                                             | value    | ''                |
| active   | Boolean | Permet d'indiquer visuellement que l'option est en cours de focus. | active   | false             |
| selected | Boolean | Permet d'indiquer que l'option est sélectionnée.                   | selected | false             |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom     | Description           |
|---------|-----------------------|
| default | Le texte de l'option. |

### Sections

Aucune.

### Propriétés CSS

| Nom                   | Description                     | Valeur par défaut |
|-----------------------|---------------------------------|-------------------|
| --sidp-combobox-width | Modifie la largeur du combobox. |                   |