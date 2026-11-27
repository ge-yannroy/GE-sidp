# Tableau de données (CSS)

Ceci n'est pas un composant, mais uniquement des styles CSS à charger dans les applications qui seront appliqués sur tous les éléments `<table>`.

## Utilisation

Charger le fichier `src/css/sidp-base.css` dans l'application et utiliser un tableau classique pour afficher des données.

### Défaut

```html
<table>
    <thead>
    <tr>
        <th>Ville</th>
        <th>Population</th>
        <th>Gentilé</th>
        <th>Superficie</th>
        <th>Densité</th>
    </tr>
    </thead>
    <tbody>
    <tr>
        <td>Aire-la-Ville</td>
        <td>1'145</td>
        <td>Aérien</td>
        <td>2.93 km2</td>
        <td>391/km2</td>
    </tr>
    <tr>
        <td>Anières</td>
        <td>2'417</td>
        <td>Aniérois</td>
        <td>3.86 km2</td>
        <td>626/km2</td>
    </tr>
    <tr>
        <td>Anières</td>
        <td>1'708</td>
        <td>Aniérois</td>
        <td>4.61 km2</td>
        <td>370/km2</td>
    </tr>
    <tr>
        <td>Genthod</td>
        <td>2'884</td>
        <td>Gentousien</td>
        <td>2.87 km2</td>
        <td>1005/km2</td>
    </tr>
    </tbody>
</table>
```

![Tableau de données](sidp-table.png "Tableau de données")

### Dense

Avec le même code HTML que dans l'exemple ci-dessus, ajouter la classe `dense` sur l'élément `<table>` pour avoir des lignes plus fines.

```html
<table class="dense">
    ...
</table>
```

![Tableau de données dense](sidp-table-dense.png "Tableau de données dense")