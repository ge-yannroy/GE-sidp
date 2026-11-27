# Volet de navigation [ sidp-drawer ]

Ce composant encapsule le composant Material 2 [mwc-drawer](https://github.com/material-components/material-web/tree/mwc/packages/drawer)

Le volet de navigation est utilisé pour organiser l'accès aux destinations et à d'autres fonctionnalités sur une application.

## Utilisation

### Standard

```html
<sidp-drawer>
    Drawer content...
    <div slot="appContent">
        Main content...
    </div>
</sidp-drawer>
```

### Dismissible

En spécifiant le type "dismissible", permet d'afficher le drawer à côté du contenu principal. Cela causera ce dernier d'être décalé.

Dans l'exemple ci-dessous, le drawer est ouvert de base.

```html
<sidp-top-app-bar>
    <sidp-icon-button slot="navigationIcon">
        <sidp-icon filled style="color: #ffffff">menu</sidp-icon>
    </sidp-icon-button>
    <span slot="title">SIDP Web Components</span>
    <sidp-icon-button slot="actionItems">
        <sidp-icon filled style="color: #ffffff">account_circle</sidp-icon>
    </sidp-icon-button>
    <sidp-drawer type="dismissible" open>
        Drawer content...
        <div slot="appContent">
            Main content...
        </div>
    </sidp-drawer>
</sidp-top-app-bar>
<script>
    document.querySelector('sidp-top-app-bar').onNavigationIconClick(() => {
        document.querySelector('sidp-drawer').toggle();
    });
</script>
```

![Drawer dismissible](sidp-drawer-dissmissible.gif "Drawer dismissible")

### Modal

En spécifiant le type "modal", permet d'afficher le drawer par-dessus le contenu principal, sans décaler ce dernier.

```html
<sidp-top-app-bar>
    <sidp-icon-button slot="navigationIcon">
        <sidp-icon filled style="color: #ffffff">menu</sidp-icon>
    </sidp-icon-button>
    <span slot="title">SIDP Web Components</span>
    <sidp-icon-button slot="actionItems">
        <sidp-icon filled style="color: #ffffff">account_circle</sidp-icon>
    </sidp-icon-button>
    <sidp-drawer type="modal">
        Drawer content...
        <div slot="appContent">
            Main content...
        </div>
    </sidp-drawer>
</sidp-top-app-bar>
<script>
    document.querySelector('sidp-top-app-bar').onNavigationIconClick(() => {
        document.querySelector('sidp-drawer').toggle();
    });
</script>
```

![Drawer modal](sidp-drawer-modal.gif "Drawer modal")

## API

### Propriétés

| Nom  | Type    | Description                                                                                                                                                                                                                            | Attribut | Valeur par défaut |
|------|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------|-------------------|
| type | String  | Le type de drawer : peut être vide (aligne le drawer avec la page et déplace le contenu de l'application), 'dismissible' (déplace le contenu pour afficher le drawer sur le côté) ou 'modal' (affiche le drawer par-dessus le contenu) | type     | ''                |
| open | Boolean | Permet d'ouvrir/fermer le drawer.                                                                                                                                                                                                      | open     | false             |

### Méthodes

| Nom    | Paramètres | Retourne | Description                                                 |
|--------|------------|----------|-------------------------------------------------------------|
| toggle | Aucun      | `void`   | Bascule le drawer en ouvert ou fermé selon son état actuel. |

### Évènements

Aucun.

### Slots

| Nom            | Description                     |
|----------------|---------------------------------|
| default        | Le contenu du drawer.           |
| appContent     | Le contenu de l'application.    |

### Sections

Aucune.

### Propriétés CSS

| Nom                  | Description        | Valeur par défaut |
|----------------------|--------------------|-------------------|
| --sidp-drawer-width  | Largeur du drawer. | 18rem             |
| --sidp-drawer-height | Hauteur du drawer. | 100%              |
