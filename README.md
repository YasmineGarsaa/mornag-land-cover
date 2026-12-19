# Mornag Plain · Land Cover Change 1985–2023

**Satellite imagery + machine learning in Google Earth Engine**

Land-cover mapping of the Mornag plain (south-east of Tunis, Tunisia) over 38 years, using Landsat 5 and Sentinel-2 imagery and three supervised classifiers: **Random Forest**, **CART** and **Support Vector Machine**.

🌍 **Live app:** https://ee-garsaayasmine.projects.earthengine.app/view/mornag-land-cover
📄 **Project page:** https://yasminegarsaa.github.io/mornag-land-cover/

![Swipe comparison 1985 vs 2023](assets/img/app-swipe.jpg)

## What the app does

- Land-cover maps for **1985, 1995, 2005, 2010 and 2023**, from each of the 3 classifiers
- Spectral index layers: **NDVI, MNDWI, IC, EBBI**
- **Swipe comparison** between two dates or two classifiers
- **Click any point** to compare the RF / CART / SVM classes there
- **Accuracy** for each map (overall accuracy, Kappa, accuracy per class)
- **Area trend charts** per land-cover group

## Key findings

| | |
|---|---|
| **2005: agricultural peak** | The El Hma dam and hill lakes (from 2002) expanded irrigated farmland; bare soil reached its minimum. |
| **Urban growth** | Built-up areas spread from the Tunis suburbs and the coast, with the strongest rise after 2010. |
| **2023: drought** | After the dry 2022/23 season and irrigation restrictions, many plots were left uncultivated and appear as bare soil. |

## Accuracy (independent 70 / 30 validation)

| Year | Sensor | Random Forest | CART | SVM |
|---|---|---|---|---|
| 1985 | Landsat 5 (30 m) | **85.5 %** | 81.8 % | 80.0 % |
| 1995 | Landsat 5 (30 m) | **80.6 %** | 75.0 % | 76.4 % |
| 2005 | Landsat 5 (30 m) | 84.9 % | **87.7 %** | 86.3 % |
| 2010 | Landsat 5 (30 m) | **80.5 %** | 74.7 % | 78.2 % |
| 2023 | Sentinel-2 (10 m) | 76.6 % | 71.4 % | **83.1 %** |

Random Forest is the most reliable classifier on the 30 m Landsat archive; SVM performs best on the 10 m Sentinel-2 image.

## Method

1. **Imagery**: Landsat 5 TM composites (1985–2010) and a Sentinel-2 SR median (2023), late spring
2. **Spectral indices**: NDVI, MNDWI, IC, EBBI, used to guide sampling
3. **Reference data**: photo-interpreted points checked against DGFT / CRDA maps and a GPS field survey (May 2023)
4. **Classification**: RF (50 trees), CART, linear SVM, all trained on the same samples
5. **Validation**: 70/30 split, confusion matrix, overall accuracy, Kappa
6. **Change analysis**: area per class and date, interpretation with climate and population data

## Tech stack

`Google Earth Engine (JavaScript API)` · `Earth Engine Apps` · `Landsat 5 TM` · `Sentinel-2 MSI` · `Random Forest` · `CART` · `SVM` · `ArcGIS` · `Trimble Juno GPS`

## Code

The full processing chain was written in the Google Earth Engine JavaScript API. Short excerpts are in [`snippets/`](snippets/). The complete scripts are kept private and are available on request for academic or professional review.

## Context

Engineering final-year project (PFE), Topography & Geomatics, École Supérieure d'Ingénieurs de Medjez El Bab (ESIM), carried out at CERTE, 2023.

---
© 2023–2026 Yasmine Garsaa
