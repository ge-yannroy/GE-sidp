# Icônes [ sidp-icon ]

Ce composant encapsule le composant Material 3 [md-icon](https://github.com/material-components/material-web/blob/main/docs/components/icon.md)

Les icônes peuvent être utilisées pour représenter des actions courantes.

## Utilisation

#### Par défaut

```html
<sidp-icon>setting</sidp-icon>
<sidp-icon>mouse</sidp-icon>
<sidp-icon>error</sidp-icon>
```

![Icône par défaut.](sidp-icon.png "Icône par défaut.")

#### Remplies

```html
<sidp-icon filled>setting</sidp-icon>
<sidp-icon filled>mouse</sidp-icon>
<sidp-icon filled>error</sidp-icon>
```

![Icône remplie.](sidp-icon-filled.png "Icône remplie.")

## API

### Propriétés

| Nom    | Type    | Description                   | Attribut | Valeur par défaut |
|--------|---------|-------------------------------|----------|-------------------|
| filled | Boolean | Pour avoir une icône remplie. | filled   | false             |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom              | Description                                      | Valeur par défaut |
|------------------|--------------------------------------------------|-------------------|
| --sidp-icon-size | Ajoute la font-size, width et height de l'icône. | `24px`            |
