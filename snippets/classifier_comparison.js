// Train Random Forest, CART and SVM on the same samples and test them
// on points they never saw (Google Earth Engine, JavaScript API).
// Excerpt from the Mornag land-cover project. Full scripts available on request.

var split = samples.randomColumn('rand', 42);
var train = split.filter(ee.Filter.lt('rand', 0.7));
var test  = split.filter(ee.Filter.gte('rand', 0.7));

var models = {
  RF:   ee.Classifier.smileRandomForest(50),
  CART: ee.Classifier.smileCart(),
  SVM:  ee.Classifier.libsvm({kernelType: 'LINEAR', cost: 10})
};

Object.keys(models).forEach(function (name) {
  var clf = models[name].train(train, 'LC', bands);
  var cm = test.classify(clf).errorMatrix('LC', 'classification');
  print(name, 'overall accuracy', cm.accuracy(), 'kappa', cm.kappa());
});
