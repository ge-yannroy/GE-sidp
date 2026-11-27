# Sélecteur de date [ sidp-date-picker ]

Permet de saisir une date ou de naviguer dans un calendrier pour sélectionner une date.

Ce composant encapsule le composant Material
3 [app-datepicker](https://github.com/motss/app-datepicker/blob/main/docs/app-date-picker.md) et
le composant Material 3 [md-text-field](https://github.com/material-components/material-web/tree/main/textfield)

## Exemples

```html

<sidp-date-picker></sidp-date-picker>
```

![datepicker-default.png](datepicker-default.png)

## Customisé

```html

<sidp-date-picker min="2023-08-08"
                  max="2023-08-22"
                  value="2023-08-10"
                  first-day-of-week=1
                  disabled-days="0,6">
</sidp-date-picker>
```

![datepicker-custom.png](datepicker-custom.png)

## Disabled

```html

<sidp-date-picker disabled></sidp-date-picker>
```

![datepicker-disabled.png](datepicker-disabled.png)

## API

### Propriétés

| Nom            | Type    | Description                                                     | Attribut          | Valeur par défaut |
|----------------|---------|-----------------------------------------------------------------|-------------------|-------------------|
| value          | String  | Valeur initiale (format yyyy-MM-dd)                             | value             | ''                |
| min            | String  | Date minimum acceptée (format yyyy-MM-dd)                       | min               | 1970-01-01        |
| max            | String  | Date maximum acceptée (format yyyy-MM-dd)                       | max               | 2100-12-31        |
| firstDayOfWeek | Number  | Premier jour de la semaine (chiffre entre 0 et 6)               | first-day-of-week | 1                 |
| disabledDays   | String  | Liste des jours de la semaine désactivés (chiffre entre 0 et 6) | disabled-days     |                   |
| disabled       | Boolean | Pour désactiver le champ.                                       | disabled          | false             |
| required       | Boolean | Pour indiquer au formulaire que le champ est obligatoire.       | required          | false             |
| label          | String  | Le libellé du champ.                                            | label             | ''                |
| error          | String  | Message d'erreur affiché à la place du 'supporting text'.       | error             | `''`              |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                      | Description                        | Valeur par défaut |
|--------------------------|------------------------------------|-------------------|
| --sidp-date-picker-width | Modifie la largeur du champ texte. | 100%              |
| --sidp-date-picker-scale | Modifie l'échelle du date-picker.  | 1                 |
