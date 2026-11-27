## Sélection [ sidp-select ]

Ce composant englobe le composant Material 3 [md-select](https://github.com/material-components/material-web/tree/main/select)

Les champs de sélection permettent à l'utilisateur de faire un choix parmi une liste d'options.

## Utilisation

Ils peuvent être utilisées de différentes manières :

- Simple
- Rempli
- Désactivé
- Avec ou sans label
- En erreur

## Select simple
Champ select simple.

```html
    <sidp-select>
        <sidp-select-option></sidp-select-option>
        <sidp-select-option value="pomme"><div slot="headline">Pomme</div></sidp-select-option>
        <sidp-select-option value="abricot"><div slot="headline">Abricot</div></sidp-select-option>
        <sidp-select-option value="avocat"><div slot="headline">Avocat</div></sidp-select-option>
        <sidp-select-option value="raisin"><div slot="headline">Raisin</div></sidp-select-option>
        <sidp-select-option value="radis"><div slot="headline">Radis</div></sidp-select-option>
        <sidp-select-option value="orange"><div slot="headline">Orange</div></sidp-select-option>
    </sidp-select>
```
![Select par defaut](select.png "Select par defaut")
![Select par defaut](select_default_label.png "Select avec label par defaut")

## Select rempli
Champ select rempli (filled).

```html
    <sidp-select label="My label">
        <sidp-select-option></sidp-select-option>
        <sidp-select-option value="pomme"><div slot="headline">Pomme</div></sidp-select-option>
        <sidp-select-option value="abricot"><div slot="headline">Abricot</div></sidp-select-option>
        <sidp-select-option value="avocat"><div slot="headline">Avocat</div></sidp-select-option>
        <sidp-select-option value="raisin"><div slot="headline">Raisin</div></sidp-select-option>
        <sidp-select-option value="radis"><div slot="headline">Radis</div></sidp-select-option>
        <sidp-select-option value="orange"><div slot="headline">Orange</div></sidp-select-option>
    </sidp-select>
```
![Select rempli](select_filled.png "Select rempli")

## Select désactivé
Champ select désactivé

```html
    <sidp-select label="My label" disabled>
        <sidp-select-option></sidp-select-option>
        <sidp-select-option value="pomme"><div slot="headline">Pomme</div></sidp-select-option>
        <sidp-select-option value="abricot"><div slot="headline">Abricot</div></sidp-select-option>
        <sidp-select-option value="avocat"><div slot="headline">Avocat</div></sidp-select-option>
        <sidp-select-option value="raisin"><div slot="headline">Raisin</div></sidp-select-option>
        <sidp-select-option value="radis"><div slot="headline">Radis</div></sidp-select-option>
        <sidp-select-option value="orange"><div slot="headline">Orange</div></sidp-select-option>
    </sidp-select>
```

![Select désactivé](select-disabled.png "Select désactivé")

## Select en erreur
Champ select en erreur

```html
    <sidp-select filled label="My Label" error errorText="Ce champ est obligatoire">
        <sidp-select-option></sidp-select-option>
        <sidp-select-option value="pomme"><div slot="headline">Pomme</div></sidp-select-option>
        <sidp-select-option value="abricot"><div slot="headline">Abricot</div></sidp-select-option>
        <sidp-select-option value="avocat"><div slot="headline">Avocat</div></sidp-select-option>
        <sidp-select-option value="raisin"><div slot="headline">Raisin</div></sidp-select-option>
        <sidp-select-option value="radis"><div slot="headline">Radis</div></sidp-select-option>
        <sidp-select-option value="orange"><div slot="headline">Orange</div></sidp-select-option>
    </sidp-select>
```

![Select en erreur](select_error.png "Select en erreur")

## API

### SidpSelect `sidp-select`

#### Propriétés

| Nom            | Type    | Description                                                      | Attribut        | Valeur par défaut |
|----------------|---------|------------------------------------------------------------------|-----------------|-------------------|
| outlined       | Boolean | Pour créer un [select avec contour](#select-simple).             | outlined        | `true`            |
| filled         | Boolean | Pour créer un [select rempli](#select-rempli).                   | filled          | `false`           |
| label          | string  | Le label du select.                                              | label           | `''`              |
| required       | Boolean | Pour indiquer au formulaire que le select doit avoir une valeur. | required        | `false`           |
| error          | String  | Message d'erreur affiché à la place du 'supporting text'.        | error           | `''`              |
| disabled       | Boolean | Pour désactiver le select.                                       | disabled        | `false`           |
| supportingText | String  | Ajoute une description au select.                                | supporting-text | `''`              |

#### Méthodes

Aucun.

#### Évènements

Aucun.

#### Slots

Aucun.

#### Sections

Aucune.

#### Propriétés CSS

| Nom                 | Description                   | Valeur par défaut |
|---------------------|-------------------------------|-------------------|
| --sidp-select-width | Définit la largeur du select. |                   |

### SidpSelectOption `sidp-select-option`

#### Propriétés


| Nom      | Type    | Description                                                              | Attribut | Valeur par défaut |
|----------|---------|--------------------------------------------------------------------------|----------|-------------------|
| disabled | Boolean | Désactive l'option et l'empêche d'être sélectionnée ou d'intéragir avec. | disabled | `false`           |
| selected | Boolean | Rend visuelle la sélection de l'option quand le menu est ouvert.         | selected | `false`           |
| value    | String  | Valeur de l'option pour le formulaire.                                   | value    | `''`              |

#### Méthodes

Aucun.

#### Évènements

Aucun.

#### Slots

| Nom      | Description           |
|----------|-----------------------|
| headline | Le texte de l'option. |


#### Sections

Aucune.

#### Propriétés CSS

| Nom                  | Description                         | Valeur par défaut |
|----------------------|-------------------------------------|-------------------|
| --sidp-select-width  | Modifie la largeur du champ select. |                   |
| --sidp-select-height | Modifie la hauteur du champ select. | 1.5rem            |
