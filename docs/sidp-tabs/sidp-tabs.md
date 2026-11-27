# Onglets [ sidp-tabs ]

Ce composant encapsule le composant Material
3 [md-tabs](https://github.com/material-components/material-web/tree/main/tabs)

Les onglets permettent d'avoir accès à différentes vues d'un écran sur un simple clique.

## Conventions

* Le composant `sidp-tabs` contient un ou plusieurs éléments `sidp-primary-tab` ou `sidp-secondary-tab`.
* Les panels associés doivent se trouver au sein d'une balise `div` dont l'identifiant est `<id du tabs>-panels`
* Le contenu de chaque panel doit être dans une balise `<div>`; l'identifiant de cette balise est utilisé dans l'
  attribut `aria-controls` de l'objet `sidp-xxx-tab` pour associer la tab à un contenu.
* Chaque panel doit également définir l'attribut `role="tabpanel"`

### Exemple

```html

<sidp-tabs id="main">
    <sidp-primary-tab aria-controls="main-panel1">Tab 1</sidp-primary-tab>
    <sidp-primary-tab active aria-controls="main-panel2">Tab 2</sidp-primary-tab>
    <sidp-primary-tab aria-controls="main-panel3">Tab 3</sidp-primary-tab>
</sidp-tabs>

<div id="main-panels">
    <div id="main-panel1" role="tabpanel">Contenu Tab 1</div>
    <div id="main-panel2" role="tabpanel">Contenu Tab 2</div>
    <div id="main-panel3" role="tabpanel">Contenu Tab 3</div>
</div>
```

![Onglets](sidp-tabs.png "Onglets")

## API

### SidpTabs `sidp-tabs`

#### Propriétés

| Nom         | Type        | Description                  | Attribut | Valeur par défaut                                                              |
|-------------|-------------|------------------------------|----------|--------------------------------------------------------------------------------|
| activeTab   | HTMLElement | Onglet actif. Lecture seule. | N/A      | Onglet ayant l'attribut `active` ou le premier si aucun onglet n'a l'attribut. |
| activePanel | HTMLElement | Panel actif. Lecture seule.  | N/A      | Panel correspondant à l'onglet actif.                                          |

#### Méthodes

Aucune.

#### Évènements

| Nom    | Description                                              |
|--------|----------------------------------------------------------|
| change | Déclenché à chaque modification de l'onglet sélectionné. |

#### Slots

| Nom     | Description                            |
|---------|----------------------------------------|
| default | Contient les tabs ajoutés dans le DOM. |

#### Sections

Aucune.

#### Propriétés CSS

Aucune.

### SidpPrimaryTab `sidp-primary-tab` et SidpSecondaryTab `sidp-secondary-tab`

#### Propriétés

| Nom        | Type    | Description                                                                                                           | Attribut    | Valeur par défaut |
|------------|---------|-----------------------------------------------------------------------------------------------------------------------|-------------|-------------------|
| inlineIcon | Boolean | Permet d'indiquer si l'icône s'affiche ou non en ligne avec le texte ou empilée verticalement.                        | inline-icon | `false`           |
| active     | Boolean | Permet d'indiquer si l'onglet est sélectionné. Si aucun onglet ne porte l'attribut, le premier sera activé par défaut | active      | `false`           |

#### Méthodes

Aucune.

#### Évènements

Aucun.

#### Slots

| Nom     | Description                            |
|---------|----------------------------------------|
| default | Contient le libellé de l'onglet.       |
| icon    | Permet d'ajouter une icône à l'onglet. |

#### Sections

Aucune.

#### Propriétés CSS

Aucune.