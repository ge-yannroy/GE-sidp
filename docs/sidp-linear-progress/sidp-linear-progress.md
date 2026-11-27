# Progression Lineaire [ sidp-linear-progress ]

Ce composant englobe le composant Material 3 [md-linear-progress](https://github.com/material-components/material-web/blob/main/docs/components/linear-progress.md)

Les indicateurs de progression informent les utilisateurs de l'état des processus en cours, tels que le chargement d'une application ou la soumission d'un formulaire.

Il existe deux types d'indicateurs de progresssion : linéaires et circulaires.

Les indicateurs de progression linéaires affichent la progression en s'animant le long d'une piste fixe et visible.


## Utilisation

Deux indicateurs de progression linéaires, l'un avec une partie de la piste pleine et l'autre montrant une progression en cours.

```html
<sidp-linear-progress value="0.5"></sidp-linear-progress>

<sidp-linear-progress indeterminate></sidp-linear-progress>
```

![Indicateurs de progression linéaires déterminés et indéterminés.](sidp-linear-progres.gif "Indicateurs de progression linéaires déterminés et indéterminés.")


## Accessibilité
Ajoutez un attribut aria-label aux indicateurs de progression pour leur donner un nom descriptif.

```html
<sidp-linear-progress value="0.5" aria-label="Download progress"></sidp-linear-progress>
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

Aucune.
