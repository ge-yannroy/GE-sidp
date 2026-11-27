# Progression Circulaire [ sidp-circular-progress ]

Ce composant englobe le composant Material 3 [md-circular-progress](https://github.com/material-components/material-web/blob/main/docs/components/circular-progress.md)

Les indicateurs de progression informent les utilisateurs de l'état des processus en cours, tels que le chargement d'une application ou la soumission d'un formulaire.

Il existe deux types d'indicateurs de progresssion : linéaires et circulaires.

Les indicateurs de progression circulaires affichent la progression en s'animant le long d'une piste circulaire invisible dans le sens des aiguilles d'une montre.


## Utilisation

Deux indicateurs de progression circulaires, l'un avec une partie de la piste pleine et l'autre montrant une progression en cours.

```html
<sidp-circular-progress value="0.75"></sidp-circular-progress>

<sidp-circular-progress indeterminate></sidp-circular-progress>
```
![Indicateurs de progression circulaires déterminés et indéterminés..](sidp-circular-progress.gif "Indicateurs de progression linéaires déterminés et indéterminés.")


## Accessibilité
Ajoutez un attribut aria-label aux indicateurs de progression pour leur donner un nom descriptif.

```html
<sidp-circular-progress value="0.5" aria-label="Page refresh progress"></sidp-circular-progress>
```

## API

### Propriétés

| Nom           | type    | Description                                 | Attribut      | Valeur par défaut |
|---------------|---------|---------------------------------------------|---------------|-------------------|
| indeterminate | Boolean | Indique que la progression est indéterminée | indeterminate | false             |
| value         | Number  | La valeur de progression, entre 0 et 1      | value         | 0                 |
| ariaLabel     | String  | Libellé ARIA                                | aria-label    | ''                |

### Méthodes

Aucune.

### Évènements

Aucun.

### Slots

Aucun.

### Sections

Aucune.

### Propriétés CSS

| Nom                           | Description             | Valeur par défaut |
|-------------------------------|-------------------------|-------------------|
| --sidp-circular-progess-size  | Taille de l'indicateur  | 3em               |
| --sidp-circular-progess-color | Couleur de l'indicateur | --sidp-primary    |
