# Boîte de dialogue [ sidp-dialog ]

Ce composant encapsule le composant Material 3 [md-dialog](https://github.com/material-components/material-web/tree/main/dialog)

Une Boîte de dialogue est une fenêtre modale qui apparaît au-devant de l'application pour donner des informations critiques ou demander à l'utilisateur de prendre une décision sur une action spécifique.

![Exemple de boîte de dialogue.](sidp-dialog-example.png "Exemple de boîte de dialogue.")

## Utilisation

La Boîte de dialogue se comporte comme les éléments
[`<dialog>`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement), et peut être fermé avec un élément `<form method="dialog">`.

Les boîtes de dialogue comportent trois sections facultatives : le titre `headline`, le contenu principal `content` et boutons d'actions `actions`.

```html
<sidp-dialog>
    <div slot="headline">Titre du dialog</div>
    <form slot="content" id="dialog-form" method="dialog">
        Contenu du dialog !
    </form>
    <div slot="actions">
        <sidp-button form="dialog-form">Fermer</sidp-button>
    </div>
</sidp-dialog>
```

### Ouvrir et fermer la boîte de dialogue

La boîte de dialogue s'ouvre en appelant `dialog.show()`.

```html
<sidp-button filled id="bt-open-dialog">Open dialog</sidp-button>
<sidp-dialog>
    <div slot="headline">Titre du dialog</div>
    <form slot="content">Contenu du dialog !</form>
</sidp-dialog>
```

```javascript
document.getElementById('bt-open-dialog').addEventListener('click', () => {
    document.querySelector('sidp-dialog').show();
});
```

Pour fermer la boîte de dialogue, il suffit de cliquer n'importe où sur la page en dehors du dialog.

Également, on peut ajouter un formulaire et des boutons d'actions afin de fermer la boîte de dialogue (comme pour l'élément natif `<dialog>`).

```html
<sidp-dialog>
    <div slot="headline">Titre du dialog</div>
    <form slot="content" id="dialog-form" method="dialog">
        Contenu du dialog !
    </form>
    <div slot="actions">
        <sidp-button outlined form="dialog-form">Fermer</sidp-button>
    </div>
</sidp-dialog>
```

### Valeur retournée

L'attribut value d'un bouton définira la propriété `returnValue` de la boîte de dialogue pour identifier le bouton qui l'a fermée.

```html
<sidp-dialog>
    <div slot="headline">Titre du dialog</div>
    <form slot="content" id="dialog-form" method="dialog">
        Contenu du dialog !
    </form>
    <div slot="actions">
        <sidp-button outlined form="dialog-form" value="Annuler">Annuler</sidp-button>
        <sidp-button filled form="dialog-form" value="OK">OK</sidp-button>
    </div>
</sidp-dialog>
```

```javascript
dialog.addEventListener('closed', () => {
    const cancelClicked = dialog.returnValue === 'Annuler';
    const okClicked = dialog.returnValue === 'OK';
});
```

## Accessibilité

### Alertes

Ajoutez un attribut `type="alert"` aux boîtes de dialogue qui doivent communiquer un message important et nécessitent une réponse de l'utilisateur.

Les exemples courants incluent les messages d'erreur qui nécessitent une confirmation et d'autres invites de confirmation d'action.

```html
<sidp-dialog type="alert">
  <div slot="headline">Confirmation de suppression</div>
  <form slot="content" id="form-id" method="dialog">
    Êtes-vous sûr de vouloir supprimer cet élément ?
  </form>
  <div slot="actions">
    <md-text-button form="form-id" value="cancel">Annuler</md-text-button>
    <md-text-button form="form-id" value="delete">Supprimer</md-text-button>
  </div>
</sidp-dialog>
```

## API

### Propriétés

| Nom         | Type    | Description                                                                       | Attribut | Valeur par défaut |
|-------------|---------|-----------------------------------------------------------------------------------|----------|-------------------|
| type        | String  | Le type de dialog (pour l'accessibilité).                                         | type     | ''                |
| modal       | boolean | Flag indiquant si le dialog doit être modal.                                      | modal    | false             |
| returnValue | String  | Retourne la valeur du choix sélectionné par l'utilisateur (si plusieurs boutons). |          | ''                |

### Méthodes

| Nom   | Paramètres | Retourne | Description      |
|-------|------------|----------|------------------|
| show  | Aucun      | `void`   | Ouvre le dialog. |
| close | Aucun      | `void`   | Ferme le dialog. |

### Évènements

| Nom    | Description                                                   |
|--------|---------------------------------------------------------------|
| opened | Déclenché quand le dialog s'est ouvert, après les animations. |
| closed | Déclenché quand le dialog s'est fermé, après les animations.  |

### Slots

| Nom      | Description                            |
|----------|----------------------------------------|
| icon     | Contient une éventuelle icône.         |
| headline | Contient le titre du dialog.           |
| content  | Le contenu du dialog.                  |
| actions  | Contient d'éventuels boutons d'action. |


### Sections

Aucune.

### Propriétés CSS

| Nom                      | Description                | Valeur par défaut |
|--------------------------|----------------------------|-------------------|
| --sidp-dialog-max-width  | Largeur maximum du dialog. | 95%               |
| --sidp-dialog-max-height | Hauteur maximum du dialog. | 95%               |
