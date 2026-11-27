# Arbre [ sidp-tree ]

Ce composant représente un arbre hérarchique dont chaque noeud est sélectionnable et dépliable

## Utilisation

```html

<sidp-tree>
    <sidp-tree-item expanded selected>
        <span slot="label">Electronique</span>
        <sidp-tree-item expanded>
            <span slot="label">Ordinateurs</span>
            <sidp-tree-item>
                <span slot="label">Portables</span>
            </sidp-tree-item>
            <sidp-tree-item>
                <span slot="label">Desktops</span>
            </sidp-tree-item>
            <sidp-tree-item>
                <span slot="label">Tablettes</span>
            </sidp-tree-item>
        </sidp-tree-item>
    </sidp-tree-item>

    <sidp-tree-item>
        <span slot="label">Vêtements</span>
        <sidp-tree-item>
            <span slot="label">T-Shirts</span>
        </sidp-tree-item>
        <sidp-tree-item>
            <span slot="label">Pantalons</span>
        </sidp-tree-item>
    </sidp-tree-item>
</sidp-tree>
```

## API

### SidpTree `sidp-tree`

#### Propriétés

| Nom            | Type    | Description                                                                 | Attribut         | Valeur par défaut |
|----------------|---------|-----------------------------------------------------------------------------|------------------|-------------------|
| name           | Boolean | Nom du champ (pour les formulaires).                                        | name             | undefined         |
| value          | String  | Valeur du noeud sélectionné.                                                | value            | undefined         |
| toggleOnSelect | Booléen | permet de plier/déplier les noeuds de l'arbre sur simple sélection du noeud | toggle-on-select | false             |

#### Méthodes

Aucune.

#### Évènements

Aucun.

#### Slots

| Nom     | Description           |
|---------|-----------------------|
| default | Les items de l'arbre. |

#### Sections

Aucune.

#### Propriétés CSS

Aucune.

### SidpTreeItem `sidp-tree-item`

#### Propriétés

| Nom      | Type    | Description                                                  | Attribut | Valeur par défaut |
|----------|---------|--------------------------------------------------------------|----------|-------------------|
| expanded | Boolean | Flag indiquant si ce noeud est ouvert (affiche ses enfants). | expanded | false             |
| selected | Boolean | Flag indiquant si ce noeud est sélectionné.                  | selected | false             |
| value    | String  | Valeur associée au noeud.                                    | value    | undefined         |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom     | Description        |
|---------|--------------------|
| label   | Le texte du noeud. |
| default | Les items enfants. |

### Sections

Aucune.

#### Propriétés CSS

| Nom                                        | Description                                                     | Valeur par défaut       |
|--------------------------------------------|-----------------------------------------------------------------|-------------------------|
| --sidp-tree-item-selected-background-color | Définit la couleur de fond de l'item sélectionné                | `--sidp-highlight`      |
| --sidp-tree-item-selected-color            | Définit la couleur de l'item sélectionné                        | `inherit`               |
| --sidp-tree-item-hover-background-color    | Définit la couleur de fond au survol de l'item                  | `--sidp-highlight`      |
| --sidp-tree-item-radius                    | Définit le radius de la bordure de l'item                       | `4px`                   |
| --sidp-tree-item-padding                   | Définit le padding de l'item                                    | `4px 8px`               |
| --sidp-tree-item-indent                    | Définit la distance du guide d'indentation par rapport à l'item | `16px`                  |
| --sidp-tree-item-indent-color              | Définit la couleur du guide d'indentatio                        | `--sidp-color-gray-400` |
