# Top App Bar [ sidp-top-app-bar ]

Ce composant encapsule le composant Material
2 [mwc-top-app-bar-fixed](https://github.com/material-components/material-web/tree/mwc/packages/top-app-bar-fixed)

Top App Bar est un conteneur pour des éléments tels que le titre de l'application, l'icône de navigation et les éléments
d'action.

sidp-top-app-bar est fixe, c'est à dire qu'il restera visible en haut de la page, même si on scroll down.

## Utilisation

### Standard

```html

<sidp-top-app-bar>
    <sidp-icon-button slot="navigationIcon">
        <sidp-icon filled style="color: #ffffff">menu</sidp-icon>
    </sidp-icon-button>
    <span slot="title">My title</span>
    <sidp-icon-button style="color: #ffffff" slot="actionItems">
        <sidp-icon filled style="color: #ffffff">account_circle</sidp-icon>
    </sidp-icon-button>
</sidp-top-app-bar>
```

![Top App Bar standard](sidp-top-app-bar.png "Top App Bar standard")

### Évènement sur le clic de l'icône de navigation

Il est possible d'indiquer un callback à exécuter quand l'utilisateur clique sur l'icône de navigation. Pour ce faire,
appeler la méthode `onNavigationIconClick` du composant sidp-top-app-bar.

```js
document.querySelector('sidp-top-app-bar').onNavigationIconClick(() => {
    console.log('Navigation icon clicked!');
});
```

Pour un exemple plus concret, voir la documentation de [sidp-drawer](/docs/sidp-drawer/sidp-drawer.md).

## API

### Propriétés

Aucune.

### Méthodes

| Nom                   | Paramètres | Retourne | Description                                                                 |
|-----------------------|------------|----------|-----------------------------------------------------------------------------|
| onNavigationIconClick | callback   | `void`   | Exécute le `callback` passé en paramètre au clic sur l'icône de navigation. |

### Évènements

Aucun.

### Slots

| Nom            | Description                                 |
|----------------|---------------------------------------------|
| default        | Le contenu de l'application.                |
| navigationIcon | Contient l'ventuelle icône de navigation.   |
| title          | Contient l'éventuel titre de l'application. |
| actionItems    | Contient d'éventuels boutons d'action.      |


### Sections

Aucune.

### Propriétés CSS

Aucune.
