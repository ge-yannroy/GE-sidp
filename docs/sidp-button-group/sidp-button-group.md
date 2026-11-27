# Groupe Boutons [ sidp-button-group ]

Ce composant groupe des élements `sidp-bouton`

Les boutons peuvent être de type texte (text), rempli (filled), contour (outlined), avec ou sans texte, avec ou sans 
icône.

Ces boutons peuvent activer l'ouverture d'un `sidp-menu`.

## Utilisation

### Groupe de boutons sans menu

```html

<sidp-button-group>
    <sidp-button filled>libellé bouton 1</sidp-button>
    <sidp-button filled>libellé bouton 2</sidp-button>
</sidp-button-group>

```

![Groupe de boutons sans menu](sidp-button-group.png "Groupe de boutons sans menu")

### Groupe de boutons avec menu

L'élément `sidp-menu` doit se trouver à l'extérieur de `sidp-buton-group`, 
avec la propriété `anchor` correspondant à l'`id` du bouton ouvrant ce menu. 

```html

<sidp-button-group>
    <sidp-button filled>libellé bouton 1</sidp-button>
    <sidp-button filled>libellé bouton 2</sidp-button>
    <sidp-button id="id-menu" icon="arrow_drop_down" filled></sidp-button>
</sidp-button-group>
<sidp-menu anchor="id-menu">
    <sidp-menu-item headline="libellé menu 1"></sidp-menu-item>
    <sidp-menu-item headline="libellé menu 2"></sidp-menu-item>
</sidp-menu>

```

![Groupe de boutons avec menu](sidp-button-group-menu.png "Groupe de boutons avec menu")

## API

### Propriétés

Aucune. Les propriétés sont à placer sur chacun des `sidp-button`

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

Aucune.