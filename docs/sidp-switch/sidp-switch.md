# Switch [ sidp-switch ]

Ce composant englobe le composant Material
3 [md-switch](https://github.com/material-components/material-web/blob/main/docs/components/switch.md)

Les switch activent ou désactivent l'état d'un élément.

## Utilisation

Les switch peuvent être sélectionnés ou non sélectionnés.

```html

<sidp-switch></sidp-switch>
<sidp-switch selected></sidp-switch>
```

![switch.png](switch.png)

## Désactivée

Le switch peut être désactivé.

```html

<sidp-switch disabled></sidp-switch>
```

![switch_disabled.png](switch_disabled.png)

## Label

Un label peut être associé au switch, placé devant, derrière ou les deux.

```html

<sidp-switch label-before="Libellé devant"></sidp-switch>
<sidp-switch label-after="Libellé derrière"></sidp-switch>
<sidp-switch label-before="Libellé devant" label-after="Libellé derrière"></sidp-switch>
```

![switch_label.png](switch_label.png)

## API

## Propriétés

| Nom         | Type    | Description                                                                         | Attribut     | Valeur par défaut |
|-------------|---------|-------------------------------------------------------------------------------------|--------------|-------------------|
| labelBefore | String  | Libellé associé au switch, placé devant.                                            | label-before | ''                |
| labelAfter  | String  | Libellé associé au switch, placé derrière.                                          | label-after  | ''                |
| value       | String  | La valeur du switch.                                                                | value        | 'on'              |
| selected    | Boolean | Pour sélectionner le switch au rendering.                                           | selected     | false             |
| disabled    | Boolean | Pour désactiver le switch.                                                          | disabled     | false             |
| required    | Boolean | Pour indiquer au formulaire que le switch doit être sélectionné pour la soumission. | required     | false             |

## Méthodes

Aucune.

### Évènements

| Nom    | Description                              |
|--------|------------------------------------------|
| change | Déclenché quand le switch change d'état. |

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                                  | Description                                            | Valeur par défaut |
|--------------------------------------|--------------------------------------------------------|-------------------|
| --sidp-switch-track-height           | Modifie la hauteur du composant                        | 32px              |
| --sidp-switch-track-width            | Modifie la largeur du composant                        | 52px              |
| --sidp-switch-handle-height          | Modifie la hauteur du "handle" lorsque non sélectionné | 16px              |
| --sidp-switch-handle-width           | Modifie la largeur du "handle" lorsque non sélectionné | 16px              |
| --sidp-switch-selected-handle-height | Modifie la hauteur du "handle" lorsque sélectionné     | 24px              |
| --sidp-switch-selected-handle-width  | Modifie la largeur du "handle" lorsque sélectionné     | 24px              |

