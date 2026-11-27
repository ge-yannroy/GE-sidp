# Alert [ sidp-alert ]

Ce composant, qui encapsule le composant Shoelace [sl-alert](https://shoelace.style/components/alert), permet
d'afficher un message d'erreur, d'alerte, de succès ou d'information.

## Utilisation

```html
<sidp-alert closable type="success">Message de succès</sidp-alert>
```

![Message succès](sidp-alert-succes.png "Message succès")

```html
<sidp-message>Message d'erreur</sidp-message>
```

![Message erreur](sidp-alert-erreur.png "Message erreur")

## API

### Propriétés

| Nom      | Type    | Description                                                                            | Attribut | Valeur par défaut |
|----------|---------|----------------------------------------------------------------------------------------|----------|-------------------|
| type     | String  | Type de message : error \| warning \| success \| info                                  | type     | 'error'           |
| hidden   | boolean | Flag indiquant si le message est masqué                                                | hidden   | false             |
| duration | Number  | Durée, en milliseconds, d'affichage du message. Passée ce délais, le message disparaît | duration | Infinie           |
| closable | Number  | Flag indiquant si message peut être fermé                                              | closable | false             |

### Méthodes

| Nom   | Paramètres | Retourne  | Description                                                                                                                                                       |
|-------|------------|-----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| toast | Aucun      | `void`    | Fait apparaitre le message en haut à droite de l'écran. Si plusieurs messages sont affichés de cette manière, ces derniers sont accumulés les uns sous les autres |
| show  | Aucun      | `Promise` | Affiche l'alerte. La promesse retournée est résolue une fois que l'alerte est affichée.                                                                           |
| hide  | Aucun      | `Promise` | Cache l'alerte. La promesse retournée est résolue une fois que l'alerte est cachée. Ne supprime pas l'élément du DOM.                                             |

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

Aucune.
