// Spectral indices on a Landsat 5 TM composite (Google Earth Engine, JavaScript API)
// Excerpt from the Mornag land-cover project. Full scripts available on request.

var image = ee.Algorithms.Landsat.simpleComposite({
  collection: ee.ImageCollection('LANDSAT/LT05/C02/T1').filterDate('1985-06-10', '1985-06-15'),
  percentile: 75,
  cloudScoreRange: 5
});

var f = image.toFloat();
var indices = ee.Image.cat(
  f.normalizedDifference(['B4', 'B3']).rename('ndvi'),    // vegetation
  f.normalizedDifference(['B2', 'B5']).rename('mndwi'),   // open water (Xu, 2006)
  f.expression('3 * G - R - 100',                         // built-up (IC)
    {G: f.select('B2'), R: f.select('B3')}).rename('ic'),
  f.expression('(SWIR - NIR) / (10 * sqrt(SWIR + TIR))',  // built-up & bare land (As-syakur et al., 2012)
    {SWIR: f.select('B5'), NIR: f.select('B4'), TIR: f.select('B6')}).rename('ebbi')
);
