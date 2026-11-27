# Snackbar [ sidp-snackbar ]

Ce composant encapsule le composant [mwc-snackbar](https://github.com/material-components/material-web/tree/mwc/packages/snackbar)

Les snackbars fournissent de brefs messages sur les processus d'application au bas de l'écran. Par exemple, après avoir enregistré son travail : "Sauvegarde correctement effectuée !"

## Utilisation

La snackbar peut être ouverte/fermée en accédant à l'élément dans le DOM et en modifiant la valeur de la propriété `open`.

### Standard

```html
<sidp-snackbar open text="This is a default snackbar."></sidp-snackbar>
```

![Snackbar standard](sidp-snackbar-standard.png "Snackbar standard")

### Action optionnelle et bouton fermer

```html
<sidp-snackbar open text="Optional action and dismiss button">
    <sidp-button slot="action">ACTION</sidp-button>
    <sidp-icon-button slot="dismiss">
        <sidp-icon>close</sidp-icon>
    </sidp-icon-button>
</sidp-snackbar>
```

![Snackbar avec action et bouton fermer](sidp-snackbar-action-dismiss.png "Snackbar avec action et bouton fermer")

## API

### Propriétés

| Nom     | Type    | Description                                                                                     | Attribut | Valeur par défaut |
|---------|---------|-------------------------------------------------------------------------------------------------|----------|-------------------|
| text    | String  | Le texte à afficher dans la snackbar.                                                           | text     | `''`              |
| timeout | Number  | Le timeout (en millisecondes) d'affichage de la snackbar. `-1` permet de désactiver le timeout. | timeout  | `5000`            |
| open    | Boolean | Indique si la snackbar est ouverte ou non.                                                      | open     | `false`           |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom     | Description                                     |
|---------|-------------------------------------------------|
| dismiss | Permet d'ajouter un bouton fermant la snackbar. |
| action  | Permet d'ajouter un bouton d'action.            |

### Sections

Aucune.

### Propriétés CSS

Aucune.