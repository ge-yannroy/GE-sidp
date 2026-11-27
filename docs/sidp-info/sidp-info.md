# Champ informatif [ sidp-info ]

Ce composant permet d'afficher un champ d'information en lecture seule.

## Utilisation

```html

<sidp-info label="libellé">Information</sidp-info>
```

## API

### Propriétés

| Nom     | Type    | Description                                                                                                                             | Attribut | Valeur par défaut |
|---------|---------|-----------------------------------------------------------------------------------------------------------------------------------------|---------|-------------------|
| label   | String  | Libellé associé ä l'information                                                                                                         | label   | null              |
| large   | boolean | Affiche l'information dans une version plus grande                                                                                      | large   | false             |
| right   | boolean | Aligne les éléments à droite par rapport à leur conteneur                                                                               | right   | false             |
| type    | String  | Permet de typé le contenu en lui associant une couleur, les valeurs autorisées sont : info, alert, warning et success                   | type    | null              |
| discreet | boolean | Affiche une version "discrète" de l'information, en grisant la valeur                                                                   | discreet | false             |
| markdown | String  | Permet d'activer l'interprétation du markdown sur le texte                                                                              | markdown | null              |
| icon    | String  | Prend en valeur le nom de l'icône à afficher. Quand la propriété est présente, elle remplace le contenu existant par l'icône spécifiée. | icon    | null              |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom     | Description                                         |
|---------|-----------------------------------------------------|
| default | Contient l'information en lecture seule à afficher. |

### Sections

Aucune.

### Propriétés CSS

Aucune.
