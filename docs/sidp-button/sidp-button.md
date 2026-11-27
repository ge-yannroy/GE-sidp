# Bouton [ sidp-button ]

Ce composant encapsule le composant Material
3 [md-button](https://github.com/material-components/material-web/blob/main/docs/components/button.md)

Les boutons permettent aux utilisateurs d'effectuer des actions (envoyer un email, soumettre un formulaire, se
connecter, déconnecter...)

Nous avons implémenté trois boutons : texte (text), rempli (filled), contour (outlined)

## Types

![Types de boutons](sidp-button-types.png "Types de boutons")

1. [Texte](#bouton-texte)
2. [Rempli](#bouton-rempli)
3. [Contour](#bouton-contour)

## Utilisation

### Bouton texte

Les boutons "texte" sont utilisés pour les actions avec la priorité la plus basse, surtout quand il y a plusieurs
options.

```html

<sidp-button>Texte</sidp-button>
```

![Bouton texte](sidp-button-text.png "Bouton texte")

### Bouton rempli

Les boutons "rempli" ont le plus fort impact visuel et sont utilisés pour les actions importantes/finales, comme
sauvegarder ou confirmer.

```html

<sidp-button filled>Rempli</sidp-button>
```

![Bouton rempli](sidp-button-filled.png "Bouton rempli")

### Bouton "contour"

Les boutons "contour" sont des boutons moyennement accentués. Ils contiennent des actions qui sont importantes mais qui
ne sont pas l'action principale dans une application.

![Bouton contour](sidp-button-outlined.png "Bouton contour")

### Icône

Une icône peut éventuellement être ajoutée à un bouton pour aider à communiquer l'action du bouton et attirer l'
attention.

```html

<sidp-button filled icon="send">Envoyer</sidp-button>
<sidp-button outlined icon="open_in_new">Ouvrir</sidp-button>
```

![Boutons avec icônes](sidp-button-icons.png "Boutons avec icônes")

On peut également placer l'icône après le texte du bouton en ajoutant l'attribut `trailing-icon` sur le bouton.

```html

<sidp-button filled icon="send" trailing-icon>Envoyer</sidp-button>
<sidp-button outlined icon="open_in_new" trailing-icon>Ouvrir</sidp-button>
```

![Boutons avec icônes après le texte.](sidp-button-icons-trailing.png (Boutons avec icônes après le texte.))

## API

### Propriétés

| Nom          | Type    | Description                                          | Attribut      | Valeur par défaut |
|--------------|---------|------------------------------------------------------|---------------|-------------------|
| text         | Boolean | Pour créer un [bouton texte](#bouton-texte).         | text          | true              |
| filled       | Boolean | Pour créer un [bouton rempli](#bouton-rempli).       | filled        | false             |
| outlined     | Boolean | Pour créer un [bouton contour](#bouton-contour).     | outlined      | false             |
| disabled     | Boolean | Pour désactiver le bouton.                           | disabled      | false             |
| type         | String  | Le type du bouton.                                   | type          | 'submit'          |
| icon         | String  | Un Material Icon à mettre avant le texte.            | icon          | ''                |
| trailingIcon | Boolean | Pour que le Material Icon apparaisse après le texte. | trailing-icon | false             |
| href         | String  | Lien HTML vers lequel le bouton redirigera.          | href          | ''                |
| target       | String  | Target pour indiquer où sera ouvert le lien.         | target        | ''                |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                              | Description                                                   | Valeur par défaut |
|----------------------------------|---------------------------------------------------------------|-------------------|
| --sidp-button-color              | Définit la couleur du bouton.                                 | --sidp-primary    |
| --sidp-filled-button-label-color | Définit la couleur du label pour les bouton de type 'filled'. | --sidp-on-primary |
| --sidp-button-height             | Définit la hauteur (en pixel) du bouton.                      | 40px              |