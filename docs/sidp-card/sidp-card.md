# Carte [ sidp-card ]

Ce composant permet d'afficher des informations sous forme de carte.


## Utilisation

Les cartes comportent trois sections dont deux sont facultatives :
- le titre `title` (facultatif),
- le contenu principal (section par défaut),
- les actions `actions` (facultatif).

## Exemples

### Carte avec titre et actions
```html
<sidp-card>
    <span slot="title">Title</span>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
    <sidp-button outlined slot="actions">OK</sidp-button>
</sidp-card>
```
![sidp-card-with-title-and-actions](sidp-card-with-title-and-actions.png "Carte avec titre et actions")

### Carte sans titre et actions
```html
<sidp-card>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
</sidp-card>
```
![sidp-card-without-title-and-actions](sidp-card-without-title-and-actions.png "Carte avec titre et actions")

## API

### Propriétés

Aucune.

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom     | Description                            |
|---------|----------------------------------------|
| default | Le contenu de la carte.                |
| title   | Contient le titre de la carte.         |
| actions | Contient d'éventuels boutons d'action. |

### Sections

| Nom     | Description                                         |
|---------|-----------------------------------------------------|
| base    | Le conteneur qui enveloppe la carte.                |
| title   | Le conteneur qui enveloppe le titre de la carte.    |
| body    | Le conteneur qui enveloppe le contenu de la carte.  |
| actions | Le conteneur qui enveloppe les actions de la carte. |

### Propriétés CSS

Aucune.