# App Shell [ sidp-app-shell ]

Ce composant encapsule les composants [sidp-top-app-bar](../sidp-top-app-bar/sidp-top-app-bar.md) et [sidp-drawer](../sidp-drawer/sidp-drawer.md).


## Utilisation

Ce composant fourni une base d'application comportant une top app bar avec un titre, un menu latéral coulissant et des boutons d'action.

## Exemple

```html
<sidp-app-shell app-title="Mon application">
    <sidp-icon-button slot="app-bar-actions">
        <sidp-icon filled>person</sidp-icon>
    </sidp-icon-button>
    <sidp-list slot="app-nav-drawer" id="nav-menu" selectable>
        <sidp-list-item text="Accueil"></sidp-list-item>
    </sidp-list>
    <main></main>
</sidp-app-shell>
```

## API

### Propriétés

| Nom         | Type    | Description                                                                                   | Attribut     | Valeur par défaut |
|-------------|---------|-----------------------------------------------------------------------------------------------|--------------|-------------------|
| appTitle    | String  | Titre de l'application. Utilisez le slot 'app-title' si vous souhaitez y mettre de l'HTML.    | app-title    | `''`              |
| closeDrawer | Boolean | Indique si le menu est fermé par défaut. Utilisez le slot 'close-drawer' pour fermer le menu. | close-drawer | `false`           |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

| Nom              | Description                                                                           |
|------------------|---------------------------------------------------------------------------------------|
| default          | Le contenu principal de l'application.                                                |
| app-title        | Le titre de l'application (prioritaire sur l'attribut 'app-title').                   |
| app-bar-actions  | Contient les boutons d'action (en haut à droite).                                     |
| app-nav-drawer   | Contient le menu de navigation.                                                       |

### Sections

Aucune.

### Propriétés CSS

Voir les propriétés CSS des composants [sidp-top-app-bar](../sidp-top-app-bar/sidp-top-app-bar.md#propriétés-css) et [sidp-drawer](../sidp-drawer/sidp-drawer.md#propriétés-css).