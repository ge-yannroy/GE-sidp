# Tooltip [ sidp-tooltip ]

Permet d'afficher une info-bulle lors du survol d'un élément.

Ce composant encapsule le composant Shoelace [`<sl-tooltip>`](https://shoelace.style/components/tooltip).

## Conventions

L'élément `<sidp-tooltip>` ne doit envelopper qu’un seul élément, l'élement cible pour l'affichage de l'info-bulle.

## Exemple
```html
<sidp-tooltip text="Ceci est un tooltip">
    <span>Survolez moi</span>
</sidp-tooltip>
```
![Tooltip par défaut](sidp-tooltip.png "Tooltip par défaut")

## API

### Propriétés

| Nom       | Type    | Description                                                                                                                             | Attribut | Valeur par défaut |
|-----------|---------|-----------------------------------------------------------------------------------------------------------------------------------------|----------|-------------------|
| text      | String  | Texte du tootip                                                                                                                         | text     | ''                |
| placement | String  | Position du tooltip ('top', 'right', 'bottom' ou 'left')                                                                                | position | 'top'             |
| hoist     | Boolean | Permet à l'info-bulle de ne pas être tronqué lorsque l'élement cible est dans un conteneur avec `overflow` `auto`, `hidden` ou `scroll` | hoist    | false             |

Attention : le "hoisting" utilise une stratégie de positionnement fixe et peut poser problème dans certains cas, à utiliser avec précaution.

#### Méthodes

Aucun.

#### Évènements

Aucun.

#### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                       | Description             | Valeur par défaut |
|---------------------------|-------------------------|-------------------|
| --sidp-tooltip-show-delay | Délai avant affichage   | 250ms             |
| --sidp-tooltip-hide-delay | Délai avant occultation | 50ms              |
| --sidp-tooltip-max-width  | Largeur maximale        |                   |