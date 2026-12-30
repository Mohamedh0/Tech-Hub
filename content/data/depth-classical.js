window.LessonDepth = window.LessonDepth || {};
Object.assign(window.LessonDepth, {
  "mlc-01": {
    "terms": [["Sample","One example a model learns from or predicts for, such as a single apartment."],["Baseline","A simple prediction rule used as a reference when judging a more complex model."]],
    "guide": "Imagine estimating rent before a lease is signed. Each past apartment is one sample. Floor area and location are features. The rent actually agreed is the target. Cover the target column with your hand. Could you make a prediction from what remains? If a field would only exist after signing, remove it before fitting. Keep a simple prediction as your point of comparison.",
    "title": "Choose a baseline that matches the loss",
    "theory": "A mean minimizes squared error because moving away from it adds the square of that displacement to the average squared error. Absolute error instead counts distance without squaring. Moving toward the median reduces distance for at least half the observations. When rare expensive cases pull the mean up, the two objectives can recommend very different constants. Fit both using training data and compare on a held-out set.",
    "question": "Training targets are 1, 1 and 10. On these three examples, how much lower is the median predictor’s mean absolute error than the mean predictor’s?",
    "result": 1,
    "reason": "The mean is 4, giving errors of 3, 3 and 6, averaging 4. The median is 1, giving 0, 0 and 9, averaging 3. This training comparison illustrates the objective. It does not tell us which rule will generalize better.",
    "program": "from statistics import mean,median\ny=[1,1,10]\ndef error(c):\n    return mean(abs(v-c) for v in y)\nanswer=error(mean(y))-error(median(y))\nprint(answer)"
  },
  "mlc-02": {
    "terms": [["Leakage","Using information during training or evaluation that would be unavailable at the intended prediction time."],["Fold","One partition of the data that takes a turn as the held-out group in cross-validation."]],
    "guide": "Divide the examples into three piles. Learn weights on training rows. Use validation rows to choose model settings such as tree depth. Put the test rows aside until the design is fixed. If you keep revising the model after seeing the test score, that pile has become another validation set.",
    "title": "Evaluate unseen people as well as unseen rows",
    "ref": "https://scikit-learn.org/stable/modules/cross_validation.html",
    "theory": "Imagine recognizing handwriting from several samples per writer. A random row split can put a writer’s distinctive strokes in training and testing. To estimate performance on new writers, hold out entire writer IDs. In grouped cross-validation, create the split before fitting preprocessing. For tuning and evaluation on limited data, an inner loop can select settings while an outer group split evaluates that selection process.",
    "question": "Training writer IDs are A, A, B and C. Validation IDs are B, B, C and D. How many validation rows come from writers already seen?",
    "result": 3,
    "reason": "There are two overlapping identities but three contaminated rows. Only the example from D simulates a new writer. Compare this count with the number of distinct overlapping IDs to avoid confusing rows and people.",
    "program": "train=set('AABC')\nvalidation=list('BBCD')\nprint('Shared IDs',sorted(train.intersection(validation)))\nanswer=sum(w in train for w in validation)\nprint(answer)"
  },
  "mlc-03": {
    "terms": [["Residual","Observed target minus prediction. A positive value means the prediction was too low."],["Intercept","The predicted value when all input features in the linear model are zero."]],
    "guide": "Draw area on the horizontal axis and rent on the vertical axis. A fitted line predicts rent at every chosen area. A slope of 8 means each extra square meter adds 8 predicted currency units. The intercept gives the prediction at area zero. That point may lie far outside your data, so avoid interpreting it as a real apartment.",
    "title": "Derive the least-squares slope",
    "theory": "Center each x and y by subtracting their means. The numerator sums products of centered values. It grows when above-average inputs pair with above-average targets. Divide by the sum of squared centered inputs to convert that co-movement into target units per input unit. The intercept then forces the line through the two means. If all inputs coincide, the denominator vanishes and the data cannot identify a unique slope.",
    "question": "For points (1,2), (2,3) and (3,7), what is the slope of the least-squares line with an intercept?",
    "result": 2.5,
    "reason": "The means are 2 and 4. Centered inputs are −1, 0 and 1. Centered targets are −2, −1 and 3. Their products sum to 5 and the squared inputs sum to 2. The resulting intercept is −1.",
    "program": "from statistics import mean\nx,y=[1,2,3],[2,3,7]\ndx=[v-mean(x) for v in x]\ndy=[v-mean(y) for v in y]\nanswer=sum(a*b for a,b in zip(dx,dy))/sum(a*a for a in dx)\nprint('Intercept',mean(y)-answer*mean(x))\nprint(answer)"
  },
  "mlc-04": {
    "terms": [["Calibration","Agreement between predicted probabilities and observed frequencies for similar predictions."],["Prevalence","The fraction of examples in a population belonging to the positive class."]],
    "guide": "A spam filter can give a message a score of 0.7. A decision rule still has to choose whether to flag it. Start with a cutoff, count the legitimate messages sent to spam and the spam messages left in the inbox, then try another cutoff. The same trained model can support different operating decisions.",
    "title": "Derive a cost-sensitive threshold",
    "ref": "https://scikit-learn.org/stable/modules/calibration.html",
    "theory": "Assume the probability p is calibrated, so cases assigned about 0.7 are positive about 70% of the time. If a false positive costs A, predicting positive has expected cost A(1−p). If a false negative costs B, predicting negative costs Bp. Equating them gives the decision boundary A/(A+B). This rule assumes correct decisions are free, costs are constant and there is no capacity constraint.",
    "question": "A false alarm costs 2 units and a missed positive costs 8. At what probability are both choices equally costly? Give a decimal.",
    "result": 0.2,
    "reason": "At 0.2, the false-alarm risk costs 2 × 0.8 = 1.6, and missing the positive costs 8 × 0.2 = 1.6. Above this point the positive decision has lower expected cost. Check calibration on held-out examples before applying this policy.",
    "program": "a,b=2,8\np=a/(a+b)\nprint('Expected costs',a*(1-p),b*p)\nanswer=p\nprint(answer)"
  },
  "mlc-05": {
    "terms": [["Standard deviation","A measure of spread obtained from the square root of variance."],["Euclidean distance","Straight-line distance computed by taking the square root of the sum of squared coordinate differences."]],
    "guide": "Place a new customer on a chart of visits and spending. Measure the distance to each labeled customer. Sort by distance and read the first k labels. With k = 1 a single unusual neighbor can decide the result. With a very large k the majority class can dominate even in a neighborhood that looks different.",
    "title": "Compare uniform and distance-weighted voting",
    "theory": "Uniform voting treats the first and last selected neighbors equally. Inverse-distance weighting gives a point at distance 1 twice the weight of a point at distance 2. Divide the positive weight by the sum of all weights to obtain a local vote share. If any selected examples lie exactly on the query, handle those exact matches explicitly to avoid division by zero. Conflicting labels at identical coordinates reveal ambiguity.",
    "question": "Three neighbors at distances 1, 3 and 6 have labels 1, 0 and 0. What fraction of inverse-distance weight supports label 1? Round to three decimals.",
    "result": 0.667,
    "reason": "The positive example contributes 1 and the two negatives contribute 1/3 + 1/6 = 1/2. The positive share is 1/1.5. Uniform voting would have selected the opposite class. This share is not automatically a calibrated probability.",
    "program": "d=[1,3,6]\ny=[1,0,0]\nw=[1/x for x in d]\nanswer=round(sum(a*b for a,b in zip(w,y))/sum(w),3)\nprint(answer)"
  },
  "mlc-06": {
    "terms": [["Leaf","A terminal node that supplies a tree’s prediction after all relevant splits."],["Impurity","A measure of how mixed the class labels are in a group."]],
    "guide": "A tree separates examples with yes-or-no questions. To evaluate a possible split, scatter each class into two child groups and count the labels. A useful split creates groups with clearer class preferences. At prediction time, follow one route from the root to a leaf. A forest repeats this with many trees and combines their outputs.",
    "title": "Calculate weighted impurity reduction",
    "theory": "For two classes with positive fraction p, Gini impurity is 2p(1−p). A pure group has zero impurity. A balanced one has 0.5. Weight each child’s impurity by its fraction of parent examples and subtract the total from the parent impurity. Without those weights a tiny pure leaf could seem as important as the rest of the dataset. Compare candidate splits on the same parent.",
    "question": "A node has four positives and four negatives. One child gets three positives and one negative. The other gets one positive and three negatives. What is the Gini reduction?",
    "result": 0.125,
    "reason": "Both children have impurity 0.375 and each receives half the rows. Subtracting their weighted average from 0.5 gives 0.125. Positive training gain alone does not justify unlimited growth. Validate depth and minimum leaf size.",
    "program": "def gini(p):\n    return 2*p*(1-p)\nchildren=[(4,3/4),(4,1/4)]\nafter=sum(n*gini(p) for n,p in children)/8\nanswer=gini(.5)-after\nprint(answer)"
  },
  "mlc-07": {
    "terms": [["False positive","An example incorrectly flagged as belonging to the positive class."],["False negative","An actual positive example that the classifier fails to flag."]],
    "guide": "Start with the positive predictions and check which are right. That gives precision. Now start with all actual positive cases and check how many were caught. That gives recall. These questions use different denominators. A model that flags just one obvious case could have perfect precision and very poor recall.",
    "title": "Pool counts or average fold scores?",
    "ref": "https://scikit-learn.org/stable/modules/cross_validation.html",
    "theory": "Suppose each validation fold represents a separate customer group. Averaging fold recall gives every group one vote, regardless of how many positives it contains. Pooling out-of-fold counts gives every actual positive one vote. The pooled score is a weighted average of fold recall with weights proportional to the number of positives. Report the group sizes and specify what you do when a fold has no positives.",
    "question": "One fold finds 1 of 2 positives and another finds 18 of 18. What is pooled recall as a percentage?",
    "result": 95,
    "reason": "The model finds 19 of 20 positives overall, producing 95%. The unweighted fold mean is (50% + 100%) / 2 = 75%. The weaker small group deserves investigation even when the pooled result looks strong.",
    "program": "folds=[(1,2),(18,18)]\nprint('Fold mean %',100*sum(t/n for t,n in folds)/len(folds))\nanswer=100*sum(t for t,n in folds)/sum(n for t,n in folds)\nprint(answer)"
  },
  "mlc-08": {
    "terms": [["Centroid","The coordinate-wise mean of a group of points."],["Inertia","The sum of squared distances from observations to their assigned centers."]],
    "guide": "Place two markers on a number line of purchase amounts. Give each observation the color of its closest marker. Move each marker to the average of its assigned observations and repeat. When assignments stop changing, inspect the resulting groups. A cluster groups nearby measurements and still needs a meaningful interpretation.",
    "title": "Evaluate a clustering with silhouettes",
    "ref": "https://scikit-learn.org/stable/modules/clustering.html",
    "theory": "For a point, let a be the mean distance to other points in its own cluster. For every other cluster, measure the mean distance from this point to that cluster’s members. Let b be the smallest such mean. The silhouette (b−a)/max(a,b) compares cohesion with separation. Negative values suggest a closer alternative. Examine the distribution within each cluster because a strong average can hide a poorly separated minority.",
    "question": "For point 2 in the cluster [1,2,3], the other cluster is [6,8]. Using absolute distances, what is its silhouette?",
    "result": 0.8,
    "reason": "Exclude the point itself from its own group. Distances to 1 and 3 are both 1. Distances to the other group are 4 and 6, averaging 5. The score is (5−1)/5. Scaling features or changing the distance measure changes this interpretation.",
    "program": "from statistics import mean\nx=2\na=mean(abs(x-y) for y in [1,3])\nb=mean(abs(x-y) for y in [6,8])\nanswer=(b-a)/max(a,b)\nprint(answer)"
  }
});
