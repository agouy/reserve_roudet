# Réserve du Roudet

Réserve bioculturelle située sur la commune de **Razès** (Haute-Vienne, INSEE 87122), section cadastrale **B**.

## Carte

Une carte interactive (MapLibre GL JS) est disponible dans [index.html](index.html). Ouvrir le fichier dans un navigateur (double-clic) ; les polygones sont chargés depuis [data/parcelles.js](data/parcelles.js), les fonds de carte depuis la Géoplateforme IGN (Plan IGN, Orthophoto) et CARTO.

## Parcelles

| Section | Numéro | Propriétaire | Habitat            | Surface (ha) |
| ------- | ------ | ------------ | ------------------ | -----------: |
| B       | 815    | Gouy A       | Bois          |       1.8000 |
| B       | 818    | Gouy A       | Lande à bruyères / Bois   |       1.3280 |
| B       | 819    | Gouy A       | Pré (ruisseau)     |       1.4200 |
| B       | 820    | Gouy A       | Bois          |       0.3280 |
| B       | 1014   | Gouy A       | Bois          |       1.3080 |
| B       | 855    | Gouy A     | Bois          |       0.2350 |
| B       | 859    | Gouy A      | Bois            |       1.5855 |
| B       | 861    | Gouy A      | Bois          |       0.1630 |
| B       | 697    | Gouy A      | Bois          |       0.1100 |
| B       | 595    | Gouy A      | Bois          |       0.1570 |
|         |        |              | **Total**          |  **8.4345**  |

Toutes les parcelles ont le statut **Réserve Bioculturelle**. Pour mettre à jour les habitats, éditer le tableau `PARCELLES` dans [scripts/fetch_parcelles.mjs](scripts/fetch_parcelles.mjs) puis relancer le script.

Surfaces issues du champ `contenance` retourné par l'API Carto cadastre (IGN).

## Données

- [data/parcelles.geojson](data/parcelles.geojson) — FeatureCollection (EPSG:4326) avec, pour chaque parcelle, les attributs cadastraux (`idu`, `section`, `numero`, `contenance`…) enrichis de `proprietaire` et `statut`.
- [data/parcelles.js](data/parcelles.js) — même contenu exposé en `window.PARCELLES_GEOJSON` pour l'usage en `file://`.

Pour régénérer les données depuis l'[API Carto IGN](https://apicarto.ign.fr/api/doc/cadastre) :

```sh
npm run fetch
```

## Rapport PDF

Un rapport imprimable ([report.html](report.html)) combine une page de carte (parcelles sur fond Plan IGN, légende) et une page de tableau récapitulatif. Génération via Puppeteer :

```sh
npm install
npm run report
```

Le PDF est écrit dans `data/rapport.pdf` (ignoré par git).
