# Fil d'Ariane [ sidp-breadcrumb ]

Le fil d'Ariane permet de visualiser le contexte d'une page.

## Conventions

* Le composant `sidp-breadcrumb` contient un ou plusieurs éléments `sidp-breadcrumb-item`.

### Exemple

```html

<sidp-breadcrumb>
    <sidp-breadcrumb-item>Opérations</sidp-breadcrumb-item>
    <sidp-breadcrumb-item>202510VP</sidp-breadcrumb-item>
    <sidp-breadcrumb-item>Scrutins</sidp-breadcrumb-item>
    <sidp-breadcrumb-item>FED</sidp-breadcrumb-item>
</sidp-breadcrumb>
```

![Fil Ariane](sidp-breadcrumb.png "Fil d'Ariane")

## API

### SidpBreadcrumb `sidp-breadcrumb`

#### Propriétés

Aucune.

#### Méthodes

Aucune.

#### Évènements

Aucun.

#### Slots

| Nom       | Description                                                                 |
|-----------|-----------------------------------------------------------------------------|
| default   | Contient les tabs ajoutés dans le DOM.                                      |
| separator | Permet de customiser le séparateur des éléments, fonctionne avec sidp-icon. |

#### Sections

Aucune.

#### Propriétés CSS

Aucune.

### SidpBreadCrumbItem `sidp-breadcrumb-item`

#### Propriétés

| Nom  | Type   | Description                           | Attribut | Valeur par défaut |
|------|--------|---------------------------------------|----------|-------------------|
| href | String | (optionel) permet de préciser un lien | href     |                   |

#### Méthodes

Aucune.

#### Évènements

Aucun.

#### Slots

| Nom    | Description                             |
|--------|-----------------------------------------|
| prefix | Permet d'ajouter un préfix à l'élément. |
| suffix | Permet d'ajouter un suffix à l'élément. |

#### Sections

Aucune.

#### Propriétés CSS

Aucune.