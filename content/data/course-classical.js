window.DataCourses = window.DataCourses || [];
window.DataCourses.push({
  "key": "classical",
  "name": "Classical machine learning",
  "icon": "◈",
  "title": "Classical machine learning",
  "summary": "Learn how to split data, build baselines, train models and evaluate unseen examples using scikit-learn.",
  "units": [
    {
      "title": "Prediction and validation",
      "level": "Beginner",
      "size": 4
    },
    {
      "title": "Trees, evaluation and clustering",
      "level": "Applied",
      "size": 4
    }
  ],
  "library": "scikit-learn",
  "docs": "https://scikit-learn.org/stable/getting_started.html",
  "lessons": [
    {
      "id": "mlc-01",
      "title": "Features, targets and baselines",
      "goal": "Set a score that a learned model must beat.",
      "intro": "A feature is information available when making a prediction. A target is what you want to predict. Regression predicts a number. Classification predicts a category.",
      "mechanism": "Represent rows as samples and columns as features. Before training a complex regressor, predict the training mean for every example. This constant minimizes training squared error.",
      "example": "train=[10,12,14]\nguess=sum(train)/len(train)\nprint(guess,[guess for _ in range(2)])",
      "trace": "Every new sample gets 12. A useful model should improve on that rule on unseen data.",
      "task": "Return the training mean repeated n times. Training values are nonempty.",
      "starter": "def baseline(y,n):\n    pass",
      "hint": "Compute the mean once.",
      "answer": "def baseline(y,n):\n    return [sum(y)/len(y)]*n",
      "tests": "baseline([2],0) == []\nbaseline([1,3],2) == [2,2]\nbaseline([2,3],1) == [2.5]",
      "question": "Which task is regression?",
      "options": [
        "Predict delivery minutes",
        "Identify a category",
        "Assign a spam label"
      ],
      "why": "Minutes are a numerical target.",
      "native": "from sklearn.dummy import DummyRegressor\nm=DummyRegressor().fit([[1],[2],[3]],[10,12,14])\nprint(m.predict([[4],[5]]))",
      "stretch": "Compare mean and median baselines after adding a very large target."
    },
    {
      "id": "mlc-02",
      "title": "Holdout sets and leakage",
      "goal": "Keep future information out of training.",
      "intro": "A model can memorize examples. Hold out some samples before fitting. Use validation to choose settings and a final untouched test set to estimate performance.",
      "mechanism": "For a forecast, train on earlier dates and evaluate later ones. Learn preprocessing parameters only from training rows. For repeated users, consider keeping each user in one partition.",
      "example": "train=[1,2,3]\nfuture=[20]\nprint(sum(train)/3,sum(train+future)/4)",
      "trace": "The training mean is 2. Using the future value shifts it to 6.5 and contaminates the experiment.",
      "task": "Return (train,test) with the last k rows reserved. Allow k from zero to the length.",
      "starter": "def split(rows,k):\n    pass",
      "hint": "Compute the cut as length minus k.",
      "answer": "def split(rows,k):\n    cut=len(rows)-k\n    return rows[:cut],rows[cut:]",
      "tests": "split([1,2,3],1) == ([1,2],[3])\nsplit([1],0) == ([1],[])\nsplit([1],1) == ([],[1])",
      "question": "Where should a scaler learn the mean?",
      "options": [
        "Training data only",
        "The final test set",
        "The entire table"
      ],
      "why": "A fitted transform can reveal held-out information.",
      "native": "from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\na,b=train_test_split([[1],[2],[3],[20]],test_size=1,shuffle=False)\ns=StandardScaler().fit(a)\nprint(s.mean_,s.transform(b))",
      "stretch": "Name one field created after delivery that would leak the target."
    },
    {
      "id": "mlc-03",
      "title": "Linear regression and residuals",
      "goal": "Fit a straight line and measure its errors.",
      "intro": "A single-feature line predicts slope times input plus intercept. The slope gives the predicted change per unit. A residual is observed minus predicted.",
      "mechanism": "Least squares chooses coefficients to minimize squared residuals. Mean absolute error reports average error magnitude in target units. Plot residuals against input to spot curvature.",
      "example": "x=[1,2,3]\ny=[3,6,7]\nprint([v-(2*t+1) for t,v in zip(x,y)])",
      "trace": "The errors are 0,1,0. The second prediction is one unit too low.",
      "task": "Return mean absolute error for equal-length nonempty actual and predicted lists.",
      "starter": "def mae(y,p):\n    pass",
      "hint": "Take absolute values before averaging.",
      "answer": "def mae(y,p):\n    return sum(abs(a-b) for a,b in zip(y,p))/len(y)",
      "tests": "mae([1],[1]) == 0\nmae([2,4],[1,5]) == 1\nabs(mae([0,1],[0,2]) - (0.5)) < 1e-6",
      "question": "Why use absolute errors?",
      "options": [
        "Opposite errors cannot cancel",
        "They retain direction",
        "They remove all outliers"
      ],
      "why": "Both underprediction and overprediction contribute positive magnitudes.",
      "native": "from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nx=[[1],[2],[3]]\ny=[3,6,7]\nm=LinearRegression().fit(x,y)\nprint(m.coef_,m.intercept_,mean_absolute_error(y,m.predict(x)))",
      "stretch": "Explain the risk of extrapolating far outside the observed range."
    },
    {
      "id": "mlc-04",
      "title": "Logistic regression and thresholds",
      "goal": "Separate probability estimates from decisions.",
      "intro": "A binary classifier produces a score for a positive class. Logistic regression maps a linear score through the sigmoid into the interval from zero to one.",
      "mechanism": "Choose a threshold using validation data and the costs of each error. Lowering it flags more examples. A number between zero and one still needs calibration checks.",
      "example": "from math import exp\nfor z in [-2,0,2]:\n    print(round(1/(1+exp(-z)),3))",
      "trace": "Zero maps to 0.5. Positive scores map above 0.5.",
      "task": "Return integer class labels using a positive decision at or above threshold t.",
      "starter": "def classify(scores,t):\n    pass",
      "hint": "Use int on a comparison.",
      "answer": "def classify(scores,t):\n    return [int(s>=t) for s in scores]",
      "tests": "classify([],0.5) == []\nclassify([0.4,0.5],0.5) == [0,1]\nclassify([0.8],0.9) == [0]",
      "question": "What changes when only the threshold moves?",
      "options": [
        "Predicted labels can change",
        "Fitted weights change",
        "Features disappear"
      ],
      "why": "Thresholding happens after scoring.",
      "native": "from sklearn.linear_model import LogisticRegression\nm=LogisticRegression().fit([[-2],[-1],[1],[2]],[0,0,1,1])\nprint(m.classes_,m.predict_proba([[0],[1]]))",
      "stretch": "Compare thresholds 0.4 and 0.8 for the same outputs."
    },
    {
      "id": "mlc-05",
      "title": "Nearest neighbors and scaling",
      "goal": "Predict by comparing nearby samples.",
      "intro": "Nearest neighbors keeps labeled examples. A new point receives votes from nearby training points. A feature measured in thousands can overwhelm another measured between zero and one.",
      "mechanism": "Standardization subtracts a training mean and divides by a training standard deviation. Put the scaler and estimator in a pipeline so each fold fits its own transform.",
      "example": "from math import dist\nq=(0,0)\nprint(dist(q,(1,100)),dist(q,(4,0)))\nprint(dist(q,(1,1)),dist(q,(4,0)))",
      "trace": "Dividing the second coordinate by 100 reverses which point is nearest.",
      "task": "Return the label of the closest one-dimensional (position,label) pair. Break ties by input order. Rows are nonempty.",
      "starter": "def nearest(rows,x):\n    pass",
      "hint": "Use min with an absolute-distance key.",
      "answer": "def nearest(rows,x):\n    return min(rows,key=lambda r:abs(r[0]-x))[1]",
      "tests": "nearest([(1,'a')],9) == 'a'\nnearest([(0,'a'),(4,'b')],3) == 'b'\nnearest([(0,'a'),(4,'b')],2) == 'a'",
      "question": "Why can changing one feature from meters to centimeters change the nearest neighbor?",
      "options": [
        "Distances combine feature magnitudes",
        "Labels are strings",
        "There are two examples"
      ],
      "why": "Large numerical differences can dominate distance.",
      "native": "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nm=make_pipeline(StandardScaler(),KNeighborsClassifier(n_neighbors=1))\nm.fit([[1,100],[4,0],[2,80]],[0,1,0])\nprint(m.predict([[2,90]]))",
      "stretch": "Increase k to three and compare the prediction near the minority example."
    },
    {
      "id": "mlc-06",
      "title": "Trees and random forests",
      "goal": "Understand a split and a vote.",
      "intro": "A decision tree repeatedly asks questions about features. Each leaf stores a prediction. A deep tree can isolate noisy training rows and generalize poorly.",
      "mechanism": "A random forest averages predictions across trees trained with randomness in data and features. For classification scikit-learn averages class probabilities. Diverse errors can partially cancel.",
      "example": "probs=[0.51,0.51,0.01]\nprint(sum(probs)/3,sum(p>=0.5 for p in probs))",
      "trace": "Two trees weakly favor class one, yet the average probability favors zero.",
      "task": "Return class one if the average positive probability is at least 0.5, else zero. Input is nonempty.",
      "starter": "def forest(probs):\n    pass",
      "hint": "Average probabilities before thresholding.",
      "answer": "def forest(probs):\n    return int(sum(probs)/len(probs)>=0.5)",
      "tests": "forest([0.51,0.51,0.01]) == 0\nforest([0.5]) == 1\nforest([0.8,0.6]) == 1",
      "question": "What tends to limit memorization in a tree?",
      "options": [
        "A maximum depth",
        "Unique row IDs",
        "Unlimited splitting"
      ],
      "why": "A depth bound limits the number of successive partitions.",
      "native": "from sklearn.ensemble import RandomForestClassifier\nm=RandomForestClassifier(n_estimators=20,max_depth=2,random_state=7)\nm.fit([[0],[1],[2],[3]],[0,0,1,1])\nprint(m.predict_proba([[1],[2]]))",
      "stretch": "Compare shallow and unrestricted trees on a larger validation set."
    },
    {
      "id": "mlc-07",
      "title": "Confusion matrices and cross-validation",
      "goal": "Measure rare positive cases honestly.",
      "intro": "Accuracy can hide a model that misses every rare case. Precision asks what fraction of positive predictions were right. Recall asks what fraction of real positives were found.",
      "mechanism": "A confusion matrix counts actual versus predicted classes. Cross-validation rotates held-out folds within training data. Use stratified folds for suitable independent classification samples and preserve time order for forecasts.",
      "example": "tp,fp,fn=3,1,2\nprint(tp/(tp+fp),tp/(tp+fn))",
      "trace": "Precision is 0.75 and recall is 0.6. Two positives went undetected.",
      "task": "Return recall for true positives and false negatives, using zero when no actual positives exist.",
      "starter": "def recall(tp,fn):\n    pass",
      "hint": "The denominator counts actual positives.",
      "answer": "def recall(tp,fn):\n    return tp/(tp+fn) if tp+fn else 0",
      "tests": "abs(recall(3,2) - (0.6)) < 1e-6\nrecall(0,0) == 0\nrecall(2,0) == 1",
      "question": "Which error lowers recall for fixed true positives?",
      "options": [
        "More false negatives",
        "More true negatives",
        "More false positives alone"
      ],
      "why": "False negatives are missed positives.",
      "native": "from sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nx=[[i] for i in range(12)]\ny=[0]*6+[1]*6\nprint(cross_val_score(DecisionTreeClassifier(max_depth=1,random_state=0),x,y,cv=3,scoring='recall'))",
      "stretch": "Explain why a single average can hide a weak fold."
    },
    {
      "id": "mlc-08",
      "title": "K-means clustering",
      "goal": "Find groups without target labels.",
      "intro": "Clustering looks for structure without labeled targets. K-means alternates assigning points to their nearest center and recomputing each center from assigned points.",
      "mechanism": "The objective sums squared distances to assigned centers. Try several initializations and inspect the groups in domain terms. Numeric cluster IDs have no natural order.",
      "example": "groups=[[1,2,3],[8,10]]\nprint([sum(g)/len(g) for g in groups])",
      "trace": "The updated centers are 2 and 9. A point at 6 is closer to 9.",
      "task": "Return the index of the nearest center for each scalar input. Centers are nonempty. Prefer the first on a tie.",
      "starter": "def assign(xs,centers):\n    pass",
      "hint": "Minimize distance over indices.",
      "answer": "def assign(xs,centers):\n    return [min(range(len(centers)),key=lambda i:abs(x-centers[i])) for x in xs]",
      "tests": "assign([],[1]) == []\nassign([1,8],[2,9]) == [0,1]\nassign([5],[2,8]) == [0]",
      "question": "Why can two valid runs swap cluster numbers?",
      "options": [
        "Labels are arbitrary identifiers",
        "All centers are identical",
        "Clustering needs class targets"
      ],
      "why": "Swapping names leaves the same partition.",
      "native": "from sklearn.cluster import KMeans\nm=KMeans(n_clusters=2,n_init=10,random_state=7).fit([[1],[2],[3],[8],[10]])\nprint(sorted(m.cluster_centers_.ravel()),m.inertia_)",
      "stretch": "Try three clusters and explain why lower training inertia alone cannot choose k."
    }
  ],
  "packages": "scikit-learn",
  "nextCourse": "deep"
});
