# Liste [ sidp-list ]

Ce composant encapsule le composant Material
3 [md-list](https://github.com/material-components/material-web/tree/main/list)

Les listes sont des index continus et verticaux de texte ou d'images.

## Utilisation

### Basique

```html

<sidp-list>
    <sidp-list-item text="Item 1"></sidp-list-item>
    <sidp-list-item text="Item 2"></sidp-list-item>
</sidp-list>
```

![Une liste basique](sidp-list.png "Une liste basique")

### Icône avant le texte

```html

<sidp-list>
    <sidp-list-item text="Item 1">
        <sidp-icon slot="start">mouse</sidp-icon>
    </sidp-list-item>
    <sidp-list-item text="Item 2">
        <sidp-icon slot="start">keyboard</sidp-icon>
    </sidp-list-item>
</sidp-list>
```

![Une liste avec des icônes avant le texte](sidp-list-icon-before-text.png "Une liste avec des icônes avant le texte")

### Icône après le texte

```html

<sidp-list>
    <sidp-list-item text="Item 1">
        <sidp-icon slot="end">mouse</sidp-icon>
    </sidp-list-item>
    <sidp-list-item text="Item 2">
        <sidp-icon slot="end">keyboard</sidp-icon>
    </sidp-list-item>
</sidp-list>
```

![Une liste avec des icônes after le texte](sidp-list-icon-after-text.png "Une liste avec des icônes after le texte")

### Élément sélectionné

Il est possible d'indiquer l'élément sélectionné en ajoutant un attribut `selectable` sur `sidp-list`, ce qui affichera
l'élément sélectionné quand l'utilisateur cliquera dessus.

Ceci est utile quand la liste est utilisée comme menu.

## API

### SidpList `sidp-list`

#### Propriétés

| Nom        | Type    | Description                                                               | Attribut   | Valeur par défaut |
|------------|---------|---------------------------------------------------------------------------|------------|-------------------|
| selectable | Boolean | Permet d'indiquer que les éléments de la liste peuvent être sélectionnés. | selectable | `false`           |
| value      | String  | Valeur de l'item sélectionné (si précisé)                                 | value      | `undefined`       |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom     | Description            |
|---------|------------------------|
| default | Les items de la liste. |

### Sections

Aucune.

#### Propriétés CSS

| Nom                         | Description                                  | Valeur par défaut |
|-----------------------------|----------------------------------------------|-------------------|
| --sidp-list-container-color | Définit la couleur du conteneur de la liste. | `#fff`            |

### SidpListItem `sidp-list-item`

#### Propriétés

| Nom           | Type    | Description                                                                                          | Attribut       | Valeur par défaut |
|---------------|---------|------------------------------------------------------------------------------------------------------|----------------|-------------------|
| text          | String  | Le texte de l'item.                                                                                  | text           | `''`              |
| value         | String  | Valeur associé à l'item.                                                                             | text           | `undefined`       |
| description   | String  | Ajoute une description sous le texte.                                                                | description    | `undefined`       |
| type          | String  | Définit le comportement de l'élément de liste. Valeurs possibles : "button" (défaut), "link", "text" | type           | `button`          |
| href          | String  | Lien HTML quand le type est "link".                                                                  | href           |                   |
| target        | String  | Target pour indiquer où ouvrir le lien.                                                              | target         |                   |
| notSelectable | Boolean | Permet d'indiquer que l'élément n'aura pas d'indicateur de sélection.                                | not-selectable |                   |
| _selected     | Boolean | Permet de sélectionner l'item.                                                                       | selected       | `false`           |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom   | Description                           |
|-------|---------------------------------------|
| start | Pour placer une icône avant le texte. |
| end   | Pour placer une icône après le texte. |

### Sections

Aucune.

#### Propriétés CSS

| Nom                       | Description                              | Valeur par défaut         |
|---------------------------|------------------------------------------|---------------------------|
| --sidp-list-item-selected | Définit la couleur de l'item sélectionné | `rgba(51, 122, 183, .12)` |
