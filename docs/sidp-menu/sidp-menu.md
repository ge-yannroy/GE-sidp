# Menu [ sidp-menu ]

Ce composant encapsule le composant [md-menu](https://github.com/material-components/material-web/tree/main/menu)

Les menus affichent une liste de choix sur une surface temporaire.

## Utilisation

Le menu peut être ouvert en accédant à l'élément dans le DOM et appeler la méthode `show()`.

L'attribut `anchor` de `sidp-menu` doit bien être défini pour indiquer l'id de l'élément HTML auquel attacher le menu.

```html
<sidp-button id="bt-open-menu" filled>Open menu</sidp-button>
<sidp-menu anchor="bt-open-menu">
    <sidp-menu-item headline="Menu 1"></sidp-menu-item>
    <sidp-menu-item headline="Menu 2"></sidp-menu-item>
</sidp-menu>
<script>
    document.querySelector('sidp-button').addEventListener('click', e => {
        document.querySelector('sidp-menu').open();
    });
</script>
```

![Menu](sidp-menu.png "Menu")

## API

### SidpMenu `sidp-menu`

#### Propriétés

| Nom    | Type   | Description                                         | Attribut | Valeur par défaut |
|--------|--------|-----------------------------------------------------|----------|-------------------|
| anchor | String | id de l'élément HTML auquel rattacher ce composant. | anchor   | `null`            |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom     | Description                 |
|---------|-----------------------------|
| default | Contient les items du menu. |

#### Propriétés CSS

Aucune.

### SidpMenuItem `sidp-menu-item`

#### Propriétés

| Nom      | Type   | Description                              | Attribut | Valeur par défaut |
|----------|--------|------------------------------------------|----------|-------------------|
| healdine | String | Le texte principal de l'élément du menu. | healdine | `''`              |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

Aucune.