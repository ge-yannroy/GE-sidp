# Panneau repliable [ sidp-panel ]

Ce composant permet d'afficher un panneau dont le contenu est repliable. Il est possible d'afficher un résumé lorsque le
panneau est replié.

## Utilisation

```html

<sidp-panel id="#panel">
    <div slot="summary">Résumé affiché lorsque le panel est fermé</div>
    <div slot="content">
        <p>
            Contenu du panel affiché lorsqu'il est ouvert.
        </p>
        <sidp-button id="panel-button" filled>Fermer le panel</sidp-button>
    </div>
</sidp-panel>
```

![Panneau ouvert](sidp-panel-opened.png "Panneau ouvert")
![Panneau replié](sidp-panel-collapsed.png "Panneau replié")

## API

### Propriétés

| Nom                  | Type    | Description                                            | Attribut               | Valeur par défaut |
|----------------------|---------|--------------------------------------------------------|------------------------|-------------------|
| opened               | Boolean | flag indiquant si le panneau est ouvert                | opened                 | `false`           |
| summaryAlwaysVisible | Boolean | flag indiquant si le résumé doit toujours être affiché | summary-always-visible | `false`           |

### Méthodes

| Nom    | Paramètres | Retourne | Description                                        |
|--------|------------|----------|----------------------------------------------------|
| toggle | Aucun      | `void`   | permet de basculer entre mode "ouvert" et "replié" |

### Évènements

Aucun.

### Slots

| Nom     | Description                                                            |
|---------|------------------------------------------------------------------------|
| summary | partie "résumé" du panneau, affichée lorsque le panneau est replié     |
| content | partie "principale" du panneau, affichée lorsque le panneau est ouvert |

### Sections

Aucune.

### Propriétés CSS

Aucune.
