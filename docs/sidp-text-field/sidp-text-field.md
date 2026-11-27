# Champ texte [ sidp-texte-field ]

Ce composant englobe le composant Material
3 [md-text-field](https://github.com/material-components/material-web/tree/main/textfield)

Les champs textes permettent à l'utilisateur de renseigner du texte.

Il existe deux types de champs texte : texte simple et zone de texte.

## Utilisation

Ils peuvent être utilisées de différentes manières :

Le type de champ par défaut est un champ de type texte simple (Outlined). Voici ses propriétés par défaut :

    - 'placeholder' = 'Default placeholder';
    - 'label' = 'Default label';

## Texte simple

Champ texte simple.

```html

<sidp-text-field id="textField" placeholder="Type something"></sidp-text-field>
```

![Champ Texte simple](default_text.png "Champ Texte simple")

## Texte simple rempli

Champ texte simple rempli (filled).

    - Propriété 'placeholder' modifiée en "Type something"

```html

<sidp-text-field id="textFieldFilled" placeholder="Type something" filled></sidp-text-field>
```

![Champ Texte simple rempli](filled_text.png "Champ Texte simple rempli")

## Zone de texte

Champ zone de texte (textarea).

    - Propriété 'placeholder' modifiée en "Type something"
    - Propriété 'label' modifiée en "My Label"

```html

<sidp-text-field id="textAreaField" placeholder="Type something" label="My Label" textarea></sidp-text-field>
```

![Champ zone de texte](text_area.png "Champ zone de texte")

## API

### Propriétés

| Nom            | Type    | Description                                                                                  | Attribut        | Valeur par défaut |
|----------------|---------|----------------------------------------------------------------------------------------------|-----------------|-------------------|
| outlined       | Boolean | Pour créer un [champ texte simple](#texte-simple).                                           | outlined        | `false`           |
| filled         | Boolean | Pour créer un [champ texte simple rempli](#texte-simple-rempli).                             | filled          | `false`           |
| type           | String  | Le type de champ.                                                                            | type            | `text`            |
| label          | String  | Le libellé associé au champ.                                                                 | label           | `''`              |
| value          | String  | La valeur du champ pour le formulaire.                                                       | value           | `''`              |
| showSteppers   | Boolean | Pour les champs de type "number", contrôle l'affichage des "steppers" (flèches d'incrément). | show-steppers   | `false`           |
| step           | Boolean | Pour les champs de type "number" décimaux, précision décimale (par ex. ".01")                | step            | `1`               |
| autocomplete   | String  | https://developer.mozilla.org/fr/docs/Web/HTML/Attributes/autocomplete                       | autocomplete    | `'off'`           |
| placeholder    | String  | La placeholder affiché dans le champ.                                                        | placeholder     | `''`              |
| supportingText | String  | Ajoute une description au champ.                                                             | supporting-text | `''`              |
| prefixText     | String  | Un texte optionnel à afficher devant la valeur.                                              | prefix-text     | `''`              |
| suffixText     | String  | Un texte optionnel à afficher derrière la valeur.                                            | suffix-text     | `''`              |
| leadingIcon    | String  | Nom du Material Icon qui apparaîtra à l'avant du champ texte.                                | leading-icon    | `''`              |
| trailingIcon   | String  | Nom du Material Icon qui apparaîtra à l'arrière du champ texte.                              | trailing-icon   | `''`              |
| required       | Boolean | Pour indiquer au formulaire que le champ texte est obligatoire.                              | required        | `false`           |
| disabled       | Boolean | Pour désactiver le champ texte.                                                              | disabled        | `false`           |
| readonly       | Boolean | Pour mettre le champ texte en lecture seule.                                                 | readonly        | `false`           |
| min            | Number  | Quand le `type` est `number`, indique la valeur minimale à saisir.                           | min             | `null`            |
| max            | Number  | Quand le `type` est `number`, indique la valeur maximale à saisir.                           | max             | `null`            |
| minLength      | Number  | Quand le `type` est `text`, indique le nombre minimum de caractères à saisir.                | minlength       | `null`            |
| maxLength      | Number  | Quand le `type` est `text`, indique le nombre maximum de caractères à saisir.                | maxlength       | `null`            |
| pattern        | String  | Une expression régulière à laquelle la valeur du champ doit correspondre.                    | pattern         | `null`            |
| error          | String  | Message d'erreur affiché à la place du 'supporting text'.                                    | error           | `''`              |
| rows           | Number  | Quand le `type` est `textarea`, indique le nombre de lignes.                                 | rows            | `2`               |

#### Types supportés

| Nom      | Description                  | Ex: valeur saisie   | Valeur affichée            | Valeur interne        |
|----------|------------------------------|---------------------|----------------------------|-----------------------|
| text     | Texte simple (par défaut)    | John Doe            | John Doe                   | John Doe              |
| textarea | Zone de texte                | John Doe            | John Doe                   | John Doe              |
| email    | Format adresse mail          | j.doe@anonymous     | j.doe@anonymous            | j.doe@anonymous       |
| integer  | Nombre entier positif        | 12345               | 12345                      | 12345                 |
| password | Mot de passe                 | secret              | ******                     | secret                |
| search   | Champ de recherche           | searching           | searching                  | searching             |
| url      | Adresse URL                  | http://url.com      | http://url.com             | http://url.com        |
| avs      | Numéro AVS Suisse            | 1234567890          | 756.1234.5678.90           | 7561234567890         |
| tel_ch   | Numéro de téléphone Suisse   | 123456789           | +41 (0) 12.345.67.89       | +41123456789          |
| tel_fr   | Numéro de téléphone Français | 123456789           | +33 (0) 1.23.45.67.89      | +33123456789          |
| iban_fr  | IBAN Suisse                  | 1234567890123456789 | CH12 3456 7890 1234 5678 9 | CH1234567890123456789 |
| time     | Heure                        | 1234                | 12:34                      | 12:34                 |

### Méthodes

Aucune.

### Évènements

| Nom   | Description                                        |
|-------|----------------------------------------------------|
| input | Déclenché quand l'utilisateur écrit dans le champ. |

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                            | Description                                            | Valeur par défaut |
|--------------------------------|--------------------------------------------------------|-------------------|
| --sidp-background              | Modifie la couleur de fond du champ texte.             | --sidp-background |
| --sidp-text-field-width        | Modifie la largeur du champ texte.                     |                   |
| --sidp-text-field-height       | Modifie la hauteur du champ texte.                     |                   |
| --sidp-text-field-top-space    | Modifie l'espace entre la bordure du haut et le texte. | 16px              |
| --sidp-text-field-bottom-space | Modifie l'espace entre la bordure du bas et le texte.  | 16px              |
