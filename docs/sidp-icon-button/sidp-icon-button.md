# Boutons Icônes [ sidp-icon-button ]

Les boutons icônes aident les utilisateurs à effectuer des actions supplémentaires en un seul clic.

Nous avons implémenté trois boutons icônes : standard, rempli (filled), contour (outlined)

## Types

![Types de boutons icônes](sidp-icon-button-types.png "Types de boutons icônes")

1. [Standard](#bouton-icône-standard)
2. [Rempli](#bouton-icône-rempli)
3. [Contour](#bouton-icône-contour)

## Utilisation

### Bouton icône standard

Utilisez les boutons icônes pour afficher les actions dans une mise en page compacte. Les boutons icônes peuvent
représenter des actions d'ouverture telles que l'ouverture d'un menu de débordement ou de recherche, ou représenter des
actions binaires qui peuvent être activées et désactivées, telles que favori ou signet.

Les boutons icônes peuvent être regroupés ou autonomes.

```html

<sidp-icon-button>
    <sidp-icon>house</sidp-icon>
</sidp-icon-button>
```

![Bouton icône standard](sidp-icon-button-standard.png "Bouton icône standard")

### Bouton icône rempli

Les boutons icônes pleines ont un impact visuel plus élevé et sont idéaux pour les actions importantes.

```html

<sidp-icon-button filled>
    <sidp-icon>settings</sidp-icon>
</sidp-icon-button>
```

![Bouton icône rempli](sidp-icon-button-filled.png "Bouton icône rempli")

### Bouton icône contour

Les boutons icônes contour sont des boutons d'accentuation moyenne. Ils sont utiles lorsqu'un bouton d'icône nécessite
plus d'emphase qu'un bouton d'icône standard, mais moins qu'un bouton d'icône plein.

```html

<sidp-icon-button outlined>
    <sidp-icon>send</sidp-icon>
</sidp-icon-button>
```

![Bouton icône contour](sidp-icon-button-outlined.png "Bouton icône contour")

## API

### Propriétés

| Nom      | Type    | Description                                                    | Attribut | Valeur par défaut |
|----------|---------|----------------------------------------------------------------|----------|-------------------|
| standard | Boolean | Pour créer un [bouton icône standard](#bouton-icône-standard). | standard | true              |
| filled   | Boolean | Pour créer un [bouton icône rempli](#bouton-icône-rempli).     | filled   | false             |
| outlined | Boolean | Pour créer un [bouton icône contour](#bouton-icône-contour).   | outlined | false             |
| disabled | Boolean | Pour désactiver le bouton.                                     | disabled | false             |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                     | Description                             | Valeur par défaut |
|-------------------------|-----------------------------------------|-------------------|
| --sidp-icon-button-size | Modifie les width et height de l'icône. | `40px`            |
