// Rich, GeeksforGeeks-style Markdown tutorial articles for Classical ML lessons.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "mlc-00": `
## How Can a Machine Learn from Examples? — Complete Guide

**Machine Learning (ML)** is a paradigm where a computer discovers decision rules automatically from historical **examples** rather than executing hand-written \`if / else\` rules programmed by a human.

> [!NOTE]
> In rule-based programming you specify how to map inputs to answers. In **supervised learning**, you give the algorithm example inputs and answers. It learns a mapping that you can test on unseen inputs.

---

### 1. The Three Main Paradigms of Machine Learning

| Paradigm | Training Data | Goal | Classic Examples |
| --- | --- | --- | --- |
| **Supervised Learning** | Labeled pairs \`(X, y)\` | Predict target \`y\` for new \`X\` | Spam detection (classification), rent prediction (regression) |
| **Unsupervised Learning** | Unlabeled \`X\` only | Discover hidden structure or groups | Customer segmentation (K-means), dimensionality reduction (PCA) |
| **Reinforcement Learning** | Environment states & rewards | Learn a policy maximizing cumulative reward | Game playing, robotics control, dynamic routing |

- **Training:** Adjusting internal parameters (weights, thresholds, split points) to minimize prediction error on training examples.
- **Generalization:** Performing accurately on **unseen** data—not merely memorizing the training table.
- **Hypothesis Space:** The family of functions a model can express (e.g., straight lines for linear regression, axis-aligned boxes for decision trees).

---

### 2. Core Assumptions of Machine Learning

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Signal Exists in \`X\`** | Features genuinely carry information about \`y\` | Exploratory plots, correlation, mutual information | Even the best model cannot beat a constant baseline |
| **2. IID sampling** | Independent observations drawn from the same distribution | Check for shared users or time dependence as well as changes in distributions | Random splits may overestimate performance on new users or future data |
| **3. Consistent Labeling** | Historical \`y\` values are accurate and consistent | Audit a random sample of 50–100 labels | "Garbage in, garbage out": model learns noisy/contradictory rules |
| **4. Sufficient Examples** | Enough rows relative to feature complexity | Plot a **learning curve** (error vs. training size) | High variance / overfitting on tiny datasets |

---

### 3. Learning as Optimization: Worked Hand-Calculation Example

Suppose we want to learn a single threshold \`t\` to classify emails as spam (\`1\`) if \`link_count >= t\`, using 4 labeled examples:

| Email | \`link_count\` (\`x\`) | True Label (\`y\`) | Candidate \`t = 2\` (\`ŷ\`) | Candidate \`t = 3\` (\`ŷ\`) | Candidate \`t = 5\` (\`ŷ\`) |
| --- | --- | --- | --- | --- | --- |
| 1 | \`0\` | \`0\` (ham) | \`0\` (ok) | \`0\` (ok) | \`0\` (ok) |
| 2 | \`2\` | \`0\` (ham) | \`1\` (**err**) | \`0\` (ok) | \`0\` (ok) |
| 3 | \`3\` | \`1\` (spam) | \`1\` (ok) | \`1\` (ok) | \`0\` (**err**) |
| 4 | \`6\` | \`1\` (spam) | \`1\` (ok) | \`1\` (ok) | \`1\` (ok) |
| **Error Rate** | — | — | **\`1 / 4 = 25%\`** | **\`0 / 4 = 0%\`** | **\`1 / 4 = 25%\`** |

For the rules in this table, \`t = 3\` minimizes the observed error rate. A decision tree may use a different criterion, such as Gini impurity. On integer inputs a split at \`x > 2.5\` makes the same decisions as \`x >= 3\`.

---

### 4. Rule-Based Code vs. Machine Learning

| Dimension | Hand-Written Rules | Machine Learning |
| --- | --- | --- |
| **Best When** | Exact deterministic laws exist (tax brackets, physics formulas) | Patterns are fuzzy, high-dimensional, or evolve over time |
| **Maintenance** | Brittle as edge cases multiply | Retrain on fresh labeled data |
| **Data Needed** | Zero historical data | Representative labeled/unlabeled dataset |
| **Failure Mode** | Unhandled edge case | Overfitting, bias in training data, or distribution shift |

> [!WARNING]
> **Check generalization.** A lookup table can fit training examples perfectly when identical inputs have consistent labels. That says little about unseen inputs. Test on representative held-out examples.

---

### 5. Complete End-to-End Python Implementation (Scikit-Learn)

\`\`\`python
import numpy as np
from sklearn.tree import DecisionTreeClassifier

# Features: [link_count], Labels: 0 = ham, 1 = spam
X_train = np.array([[0], [2], [3], [6]])
y_train = np.array([0, 0, 1, 1])

# Learn a 1-split rule automatically from examples
model = DecisionTreeClassifier(max_depth=1, random_state=42)
model.fit(X_train, y_train)

learned_threshold = model.tree_.threshold[0]
new_emails = np.array([[1], [4]])
preds = model.predict(new_emails)

print(f"Learned split threshold: link_count > {learned_threshold:.2f}")
print("Predictions for [1, 4] links:", preds.tolist())
# Output:
# Learned split threshold: link_count > 2.50
# Predictions for [1, 4] links: [0, 1]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: jumping straight to a complex ML model for a deterministic rule
# e.g., training a neural network to check if age >= 18

# RIGHT: use deterministic code for exact rules, and ML only where patterns must be learned from data
def is_adult(age):
    return age >= 18
\`\`\`

> [!TIP]
> Ask three questions before starting any ML project: **(1)** Can a simple 5-line rule solve this? **(2)** Do we have clean historical outcomes \`y\`? **(3)** Will the features in \`X\` actually be available at prediction time?

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Machine Learning | Limitations |
| --- | --- |
| Discovers subtle interactions across dozens or thousands of features | Requires representative, accurately labeled data |
| Adapts to new trends by retraining on fresh data | May make errors on unseen inputs |
| Scales to tasks impossible to hand-code (vision, speech, fraud) | Can amplify historical biases present in training records |

**Real-world uses:** Email spam filtering, credit-card fraud scoring, demand forecasting, medical triage, product recommendations, and predictive maintenance.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between training error and generalization error?
**Training error** measures loss on the examples used for fitting. **Generalization error** is the expected loss on new examples from the intended population. An independent, representative test set gives a noisy estimate of that expectation.
:::

:::qa When should you NOT use machine learning?
When an exact formula or business rule already exists, when you have no reliable ground-truth data, or when the cost of building and monitoring an ML pipeline outweighs a simple heuristic.
:::

:::qa What is the bias-variance trade-off in one sentence?
Too-simple models **underfit** (high bias: miss real patterns), while overly flexible models **overfit** (high variance: memorize training noise); good ML balances both.
:::
`,

  "mlc-01": `
## Features, Targets and Baselines — Complete Guide

Before tuning a single hyperparameter, every disciplined ML engineer defines three things: the **feature matrix \`X\`** (inputs available at prediction time), the **target vector \`y\`** (the outcome to predict), and a **dummy baseline** (the simplest possible predictor) to prove the real model is actually learning something useful.

> [!NOTE]
> A model with **88% accuracy** sounds impressive—until a **majority-class baseline** that predicts \`0\` for every single row gets **90% accuracy**! Baselines turn raw scores into honest evidence.

---

### 1. Problem Framing: Regression vs. Classification Baselines

| Task Type | Target \`y\` | Standard Baseline | Baseline Metric | Interpretation on the evaluation sample |
| --- | --- | --- | --- | --- |
| **Regression** | Price or ETA | Training mean for RMSE or training median for MAE | MAE or RMSE | Lower error than a constant learned from training data |
| **Binary classification** | Churn or retention | Majority class for accuracy or training class frequencies for log loss | Accuracy or log loss | Higher accuracy means more correct decisions. Lower log loss rewards better probability assignments. |
| **Time-Series Forecasting** | Future numeric value | **Persistence baseline** (\`ŷ_t = y_{t-1}\`, "same as yesterday") | MAE / RMSE | Model beats simply carrying forward the last observation |

---

### 2. Core Framing Assumptions & Verification

| Check | What It Means | How to Verify | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Prediction-time availability** | Each input is available at the decision time | Check when each value became accessible | Later information can inflate offline performance |
| **2. Clean Target Definition** | \`y\` has no nulls and matches the business decision | \`y.isna().sum() == 0\`; check \`y.value_counts(normalize=True)\` | Training crashes or optimizes the wrong objective |
| **3. Non-Identifier Features** | Drop raw \`user_id\`, \`row_id\`, or random UUIDs from \`X\` | Inspect \`X.nunique()\` vs. \`len(X)\` | Trees memorize IDs instead of generalizable patterns |
| **4. Baseline Computed on Same Split** | Baseline fits on \`y_train\` and scores on \`y_test\` | Use \`DummyRegressor\` / \`DummyClassifier\` on exact same split | Unfair comparison if baseline peeks at \`y_test\` |

---

### 3. Worked Hand-Calculation Example (Mean Baseline vs. Model)

Given test targets \`y_test = [10, 14, 18, 22]\`, suppose the **training mean** is \`ȳ_train = 15\`, and a linear model predicts \`ŷ = [11, 13, 19, 21]\`:

| Sample | True \`y\` | Baseline \`ȳ = 15\` | Baseline \`|y - ȳ|\` | Model \`ŷ\` | Model \`|y - ŷ|\` |
| --- | --- | --- | --- | --- | --- |
| 1 | \`10\` | \`15\` | \`5\` | \`11\` | \`1\` |
| 2 | \`14\` | \`15\` | \`1\` | \`13\` | \`1\` |
| 3 | \`18\` | \`15\` | \`3\` | \`19\` | \`1\` |
| 4 | \`22\` | \`15\` | \`7\` | \`21\` | \`1\` |
| **MAE** | — | — | **\`4.00\`** | — | **\`1.00\`** (75% reduction!) |

MAE falls from \`4.00\` to \`1.00\`, a 75% reduction on just four examples. Check whether this holds on a larger representative sample before estimating business value.

---

### 4. Feature Types & Encoding Cheat Sheet

| Feature Type | Example | Required Preprocessing (Classical ML) |
| --- | --- | --- |
| **Continuous Numeric** | \`age\`, \`income\`, \`distance_km\` | Impute missing values; scale for linear/KNN/SVM models |
| **Low-Cardinality Nominal** | \`city\` (5 values), \`plan\` | One-hot encoding (\`OneHotEncoder(handle_unknown="ignore")\`) |
| **Ordinal** | \`size\` (\`S < M < L\`) | Ordered integer mapping (\`OrdinalEncoder\`) |
| **Binary / Boolean** | \`is_vip\`, \`has_app\` | Map to \`0\` / \`1\` |
| **Identifiers** | \`order_id\`, \`email\` | Keep keys for joining and splitting. Exclude raw identifiers by default to reduce memorization and privacy risks. |

> [!WARNING]
> **Never evaluate accuracy alone on imbalanced targets!** If 97% of transactions are legitimate, \`DummyClassifier(strategy="most_frequent")\` scores 97% accuracy with **0% recall** on fraud. Always compare against the dummy baseline using task-appropriate metrics (F1, PR-AUC, log-loss).

---

### 5. Complete End-to-End Python Implementation (Scikit-Learn)

\`\`\`python
import numpy as np
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

# Feature: study hours; Target: exam score
X = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])
y = np.array([52, 58, 63, 68, 74, 79, 85, 91])

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# 1. Mandatory dummy baseline (predicts training median for MAE)
baseline = DummyRegressor(strategy="median").fit(X_train, y_train)
base_mae = mean_absolute_error(y_test, baseline.predict(X_test))

# 2. Candidate model
model = LinearRegression().fit(X_train, y_train)
model_mae = mean_absolute_error(y_test, model.predict(X_test))

improvement = 100 * (base_mae - model_mae) / base_mae if base_mae else float("nan")  # percentage undefined at zero
print(f"Baseline MAE: {base_mae:.2f}")
print(f"Model MAE:    {model_mae:.2f} ({improvement:.1f}% error reduction)")
# Output:
# Baseline MAE: 10.50
# Model MAE:    0.62 (94.1% error reduction)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "order_id": [101, 102, 103],
    "items":    [2, 5, 1],
    "total":    [40.0, 95.0, 20.0],
    "returned": [0, 1, 0],
})

# WRONG: leaving the target or unique ID inside X
# X_bad = df.drop(columns=[])  # leaks 'returned' and includes 'order_id'!

# RIGHT: explicitly select only legitimate prediction-time features
feature_cols = ["items", "total"]
X = df[feature_cols]
y = df["returned"]
\`\`\`

> [!TIP]
> Build a **two-step baseline ladder**: (1) \`DummyClassifier\` / \`DummyRegressor\` to set the floor, and (2) a simple \`LogisticRegression\` or \`LinearRegression\` to set the linear benchmark before trying random forests or gradient boosting.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Starting with Baselines | Limitations |
| --- | --- |
| Can flag weak features or an unexpected score for investigation | A baseline alone cannot diagnose leakage |
| Quantifies gains over a simple rule | Compare costs, uncertainty and a realistic alternative before deploying |
| Fast to implement (<5 lines of scikit-learn) | Still requires a clean train/test split to be meaningful |

**Real-world uses:** Benchmarking churn models against historical churn rates, evaluating ETA models against static distance/speed heuristics, and verifying that new features genuinely improve lift.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does \`DummyRegressor(strategy="median")\` minimize MAE while \`strategy="mean"\` minimizes MSE?
Mathematically, the constant \`c\` that minimizes \`Σ |yᵢ - c|\` (MAE) is the **median**, whereas the constant minimizing \`Σ (yᵢ - c)²\` (MSE) is the **mean**.
:::

:::qa What does a negative test \`R²\` tell you?
For a nonconstant evaluation target, \`R² = 1 − MSE_model / MSE_eval_mean\`. A negative score means the model did worse than predicting the **evaluation mean**. A deployable baseline uses the **training mean**, which may differ and can itself score below zero.
:::

:::qa Why should you drop raw ID columns like \`customer_id\` from \`X\`?
IDs have no generalizable meaning for unseen customers, and flexible models like decision trees can split on ID ranges to memorize training rows.
:::
`,

  "mlc-02": `
## Holdout Sets and Leakage — Complete Guide

Evaluating a model on the exact data it trained on is like grading a student using the exact practice sheet they memorized the night before. **Holdout splits** reserve unseen data for honest evaluation, while preventing **data leakage** ensures no information from the test set—or from the future—ever sneaks into training.

> [!NOTE]
> Split first. Fit learned preprocessing on each training fold, using the training labels too if required. Apply the fitted transformations to validation or test rows without refitting.

---

### 1. Standard Data Splits & When to Use Each

| Split Strategy | Partitions | Typical Ratio | Best For |
| --- | --- | --- | --- |
| **Train / Test** | 2 splits | \`80% / 20%\` | Quick baseline evaluation with no hyperparameter tuning |
| **Train / Val / Test** | 3 splits | \`60% / 20% / 20%\` (or \`70/15/15\`) | Tuning models on \`val\`, then touching \`test\` **once** at the end |
| **Stratified Split** | Preserves class ratios | \`stratify=y\` | Imbalanced classification (e.g., 2% fraud) |
| **Time-Based Split** | Past -> Train, Future -> Test | e.g., Jan–Oct / Nov–Dec | Time series, sales, churn, or anything evolving over time |
| **Group Split** | All rows of a user/patient stay together | \`GroupShuffleSplit\` | Repeated measurements per user, hospital, or store |

---

### 2. The Four Most Dangerous Forms of Data Leakage

| Leakage Type | How It Happens | How to Detect | How to Prevent |
| --- | --- | --- | --- |
| **1. Preprocessing Leakage** | Scaling or imputing on the full dataset before splitting | Inspect code order: any \`.fit()\` before \`train_test_split\`? | Wrap preprocessing + model inside \`sklearn.pipeline.Pipeline\` |
| **2. Target leakage** | An input reveals an outcome unavailable at decision time | Investigate sudden score jumps and the origin of predictive fields | Reconstruct inputs as they were known at prediction time |
| **3. Temporal leakage** | A forecasting model learns from observations after the forecast date | Compare feature and label availability with the cutoff | Train on earlier available data and test on later periods |
| **4. Group / Duplicate Leakage** | Same customer or near-duplicate row appears in train & test | Check \`set(train_ids) & set(test_ids)\` | Deduplicate first; use \`GroupKFold\` / \`GroupShuffleSplit\` |

---

### 3. Worked Hand-Calculation Example (Scaler Leakage)

Suppose a feature \`x\` has 4 values: \`[10, 20, 30, 100]\`, where \`[10, 20, 30]\` is **train** and \`[100]\` is **test**:

| Approach | Fit On | Mean Used | Std Used | Transformed Train \`[10, 20, 30]\` | Transformed Test \`[100]\` |
| --- | --- | --- | --- | --- | --- |
| **Leaky** | All 4 rows | \`40.0\` | \`35.36\` | \`[-0.85, -0.57, -0.28]\` | \`+1.70\` |
| **Clean (Right)** | Train only | \`20.0\` | \`8.16\` | \`[-1.22, 0.00, +1.22]\` | \`+9.80\` (honestly reflects unseen outlier) |

In the leaky version, the test outlier \`100\` shifted the training mean from \`20\` to \`40\`, secretly informing the model about the test distribution.

---

### 4. Validation Set vs. Test Set Roles

| Set | Used For | How Many Times Touched? |
| --- | --- | --- |
| **Training Set** | Fitting model weights and preprocessing parameters | Repeatedly during training |
| **Validation Set** | Choosing model family, hyperparameters, and decision threshold | Multiple iterations (can still overfit if abused!) |
| **Test Set** | Final estimate for the population represented by the test split | **Once** at the very end—never tune on it! |

> [!WARNING]
> **Forecasting next week?** A random split can put later observations in training. Evaluate successive forecast dates using only information available at each date. Leave a gap if labels take time to arrive.

---

### 5. Complete End-to-End Python Implementation (Leak-Free Pipeline)

\`\`\`python
import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

X = np.array([[10, 1], [20, 0], [30, 1], [np.nan, 0], [50, 1], [60, 0], [70, 1], [80, 0]])
y = np.array([0, 0, 0, 0, 1, 1, 1, 1])

# 1. Split FIRST (stratified to preserve class balance)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

# 2. Bundle imputer + scaler + model in a Pipeline so fit() runs ONLY on X_train
pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("clf", LogisticRegression()),
])

pipe.fit(X_train, y_train)
preds = pipe.predict(X_test)
print(f"Leak-free Test Accuracy: {accuracy_score(y_test, preds):.2f}")
# Output: Leak-free Test Accuracy: 1.00
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split

# WRONG: fitting StandardScaler before splitting leaks test mean/std into training!
# X_scaled = StandardScaler().fit_transform(X)
# X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2)

# RIGHT: split first, then fit on train only (or use Pipeline)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
scaler = StandardScaler().fit(X_train)
X_train_s = scaler.transform(X_train)
X_test_s = scaler.transform(X_test)
\`\`\`

> [!TIP]
> Whenever a model's validation score jumps suspiciously high (e.g., from 0.72 AUC to 0.99 AUC after adding one feature), **celebrate last and investigate for leakage first**!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Strict Holdouts & Pipelines | Limitations |
| --- | --- |
| Estimates performance on the population represented by the holdout | A single small holdout can be noisy |
| A pipeline fitted within each fold isolates its preprocessing | It cannot undo leakage introduced upstream |
| Same pipeline object serializes cleanly for deployment | Cannot detect future distribution shift that hasn't happened yet |

**Real-world uses:** Backtesting financial and demand-forecasting models with rolling time splits, validating medical diagnostics with patient-grouped splits, and auditing fraud pipelines for post-event leakage.

---

### 8. Quick Interview & Revision Q&A

:::qa Why is \`sklearn.pipeline.Pipeline\` the gold standard against preprocessing leakage?
Because calling \`pipe.fit(X_train, y_train)\` fits every transformer strictly on \`X_train\`, and \`pipe.predict(X_test)\` applies those exact saved training parameters to \`X_test\`—both in holdout splits and inside every fold of cross-validation.
:::

:::qa What is the difference between a validation set and a test set?
Use validation data for model selection. Repeated decisions can adapt to those examples, so estimate final performance on an independent test set representative of the intended use.
:::

:::qa Why do we need \`GroupKFold\` when a dataset has multiple rows per user?
If a user appears in both train and test, the model can memorize that specific user's baseline behavior instead of learning patterns that generalize to brand-new users.
:::
`,

  "mlc-04": `
## Logistic Regression and Thresholds — Complete Guide

**Binary logistic regression** estimates the probability of class 1 by applying a sigmoid to a linear score \`z\`. A separate threshold converts that probability into an action. Calibration asks whether, for example, about 20% of cases assigned probability 0.2 are actually positive.

> [!NOTE]
> Logistic Regression separates two distinct jobs: **(1) estimating probability \`P(y=1 | x)\`** using the model, and **(2) making a binary decision (\`p >= τ\`)** using your business threshold.

---

### 1. Equations & Intuition (Linear Score -> Sigmoid -> Decision)

| Step | Formula | Range | Meaning |
| --- | --- | --- | --- |
| **1. Linear Logit (\`z\`)** | \`z = β₀ + β₁x₁ + ... + βₚxₚ\` | \`(-∞, +∞)\` | Log-odds of the positive class: \`ln(p / (1 - p))\` |
| **2. Sigmoid** | \`p = 1 / (1 + exp(-z))\` | \`(0, 1)\` | Estimated probability of class 1 given the features |
| **3. Our decision rule** | \`ŷ = 1 if p >= τ else 0\` | \`{0, 1}\` | This example assigns ties to class 1. Check library defaults. |

- **Odds Ratio:** Increasing \`xᵢ\` by 1 unit multiplies the odds \`p / (1 - p)\` by \`e^(βᵢ)\`.
- **Linear decision boundary** — at \`τ = 0.5\`, the boundary is \`z = 0\`. Our rule predicts positive throughout the region \`z >= 0\`.

---

### 2. Core Assumptions & How to Verify Them

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Linear Log-Odds** | Features relate linearly to \`ln(p / (1 - p))\` | Plot binned feature values vs. empirical log-odds | Underfits curved boundaries (add polynomial/interaction features or use trees) |
| **2. Independence of Observations** | Rows are independent events | Check for repeated users or time-series autocorrelation | Standard errors and confidence intervals are distorted |
| **3. No Severe Multicollinearity** | Features aren't near-duplicates | Correlation matrix or VIF | Unstable coefficients (mitigated by L2 regularization \`C\`) |
| **4. Scaled Features (with Regularization)** | Features share comparable scale | Use \`StandardScaler\` in a \`Pipeline\` | L2 penalty unfairly shrinks coefficients of small-scale features |

---

### 3. Cost Function (Log-Loss) & Worked Hand-Calculation Example

Binary logistic regression uses log loss, the negative log likelihood of the observed binary labels. Regularized versions add a penalty on the coefficients.

\`\`\`text
LogLoss = -(1 / n) * Σ [ yᵢ * ln(pᵢ) + (1 - yᵢ) * ln(1 - pᵢ) ]
\`\`\`

Compare thresholds on these four validation examples. The probabilities and their log loss stay fixed.

| Sample | True \`y\` | Predicted \`p\` | Log-Loss (\`-ln(p)\` or \`-ln(1-p)\`) | Pred at \`τ = 0.50\` | Pred at \`τ = 0.30\` |
| --- | --- | --- | --- | --- | --- |
| 1 | \`1\` | \`0.85\` | \`0.163\` | \`1\` (TP) | \`1\` (TP) |
| 2 | \`1\` | \`0.40\` | \`0.916\` | \`0\` (**FN**) | \`1\` (**TP**) |
| 3 | \`0\` | \`0.35\` | \`0.431\` | \`0\` (TN) | \`1\` (**FP**) |
| 4 | \`0\` | \`0.10\` | \`0.105\` | \`0\` (TN) | \`0\` (TN) |
| **Summary** | — | — | **Mean = \`0.404\`** | **Rec = 50%, Prec = 100%** | **Rec = 100%, Prec = 67%** |

Lowering \`τ\` from \`0.50\` to \`0.30\` caught the missed positive (Recall jumped 50% -> 100%), at the cost of one extra false alarm (Precision dropped 100% -> 67%).

---

### 4. Threshold Trade-Offs & Regularization (\`C\`)

| Lever | Effect of Moving It | When to Use |
| --- | --- | --- |
| **Lower \`τ\`** | On fixed scores, recall cannot fall. Precision may rise or fall. | Missing a positive is costly |
| **Raise \`τ\`** | Fewer or equal positive predictions. Recall cannot rise. | Review capacity is limited |
| **Smaller \`C\`** (stronger L2 penalty) | Shrinks weights \`β\`, reduces overfitting | Many correlated features or small datasets |
| **Larger \`C\`** (weaker penalty) | Allows larger weights, fits training closer | Large, clean datasets with strong signal |

> [!WARNING]
> **Check the decision rule.** For binary scikit-learn logistic regression, a probability above 0.5 selects classes_[1]. At exactly 0.5 it selects classes_[0]. Confirm the positive class and compare thresholds on validation data using your actual error costs. Keep the test set separate.

---

### 5. Complete End-to-End Python Implementation (Scikit-Learn)

\`\`\`python
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import log_loss, precision_score, recall_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# Features: [days_inactive, support_tickets]; Target: 1 = churned
X_train = np.array([[2, 0], [5, 1], [10, 1], [18, 2], [25, 3], [30, 4]])
y_train = np.array([0, 0, 0, 1, 1, 1])

X_val = np.array([[4, 0], [14, 2], [16, 1], [28, 3]])
y_val = np.array([0, 1, 0, 1])

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", LogisticRegression(C=1.0, random_state=42)),
])
pipe.fit(X_train, y_train)

probs = pipe.predict_proba(X_val)[:, 1]
print(f"Val Log-Loss: {log_loss(y_val, probs):.3f}")

for tau in [0.50, 0.35]:
    preds = (probs >= tau).astype(int)
    p = precision_score(y_val, preds, zero_division=0)
    r = recall_score(y_val, preds, zero_division=0)
    print(f"Threshold {tau:.2f} -> Precision: {p:.2f}, Recall: {r:.2f}, Preds: {preds.tolist()}")
# Output:
# Val Log-Loss: 0.369
# Threshold 0.50 -> Precision: 1.00, Recall: 1.00, Preds: [0, 1, 0, 1]
# Threshold 0.35 -> Precision: 0.67, Recall: 1.00, Preds: [0, 1, 1, 1]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: using MSE / LinearRegression for binary classification
# LinearRegression outputs values like -0.4 or 1.7 (not valid probabilities!)

# RIGHT: use LogisticRegression and extract class-1 probabilities
probs = pipe.predict_proba(X_val)[:, 1]   # Class 1 for these labels. Finite precision can round to 0 or 1.
\`\`\`

> [!TIP]
> Group held-out predictions into bins and use \`CalibrationDisplay\` to compare the average prediction in each bin with the observed fraction of positives. Small bins give noisy estimates.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Gives probability estimates you can evaluate for calibration | Nonlinear interactions may require engineered features |
| Fast to train, lightweight to deploy, interpretable weights | Sensitive to unscaled features when regularized |
| Convex log-loss has no suboptimal local minimum. Uniqueness needs more conditions. Duplicate features can trade coefficients without changing predictions. | Can struggle when classes are completely linearly separable without regularization |

**Real-world uses:** Credit default probability scoring, email spam classification, click-through rate (CTR) prediction, customer churn risk, and medical risk calculators.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does Logistic Regression minimize Log-Loss instead of Mean Squared Error (MSE)?
Log loss penalizes confident mistakes heavily. For a true positive predicted at 0.01, the loss is \`−ln(0.01) ≈ 4.61\`. It is convex in linear coefficients, although different coefficients can give identical predictions. Squared loss after a sigmoid need not be convex.
:::

:::qa Does changing the decision threshold \`τ\` change ROC-AUC?
No, provided the underlying scores stay fixed. The ROC curve plots true-positive rate against false-positive rate. Moving the cutoff selects an operating point. Passing hard labels to the AUC calculation discards ranking information.
:::

:::qa What does \`class_weight="balanced"\` do in scikit-learn's \`LogisticRegression\`?
It weights each class inversely to its frequency. The fitted probabilities may then poorly reflect the original prevalence. Evaluate both recall and calibration on a representative holdout.
:::
`,

  "mlc-05": `
## Nearest Neighbors and Scaling — Complete Guide

**K-nearest neighbors (KNN)** finds the \`k\` training examples closest to a query. With uniform weights it predicts the most frequent class or the average numerical target. Units matter because they affect which points count as close.

> [!NOTE]
> KNN retains the training examples. Fitting may also build a KD tree or ball tree. A brute-force query compares against all training points, while an index can sometimes skip many candidates.

---

### 1. Distance Metrics & Variants

| Variant / Metric | Formula (for 2 points \`a, b\`) | Best For |
| --- | --- | --- |
| **Euclidean (\`L2\`, default)** | \`√( Σ (aᵢ - bᵢ)² )\` | Continuous, scaled dense features |
| **Manhattan (\`L1\`)** | Sum of absolute coordinate differences | Grid-like paths |
| **Uniform Weighting** | All \`k\` neighbors vote equally | Noisy labels where you want smooth averaging |
| **Distance weighting** | Inverse distance. For exact matches scikit-learn gives weight only to those matches. | More influence for closer examples |

- **Small \`k\` (e.g., \`k = 1\`):** Jagged, complex boundary -> **low bias, high variance (overfits noise)**.
- **Large \`k\` (e.g., \`k = 50\`):** Very smooth boundary -> **high bias, low variance (underfits local structure)**.

---

### 2. Core Assumptions & Why Scaling Matters

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Comparable Feature Scales** | Every feature contributes fairly to distance | Inspect min/max and std of all columns | Salary (\`0–100,000\`) completely drowns out Age (\`20–70\`)! |
| **2. Low-to-Moderate Dimensionality** | Features are mostly relevant (not 500 noisy cols) | Check feature count; test feature selection / PCA | **Curse of dimensionality**: all distances look nearly equal |
| **3. Local Smoothness** | Nearby points share similar labels | Inspect validation accuracy across \`k = 1, 3, 5, 11, 21\` | Random/discontinuous targets defeat neighbor voting |
| **4. Clean Missing Values** | Distance formulas cannot handle \`NaN\` | Impute missing values inside a \`Pipeline\` | \`ValueError: Input X contains NaN\` |

---

### 3. Worked Hand-Calculation Example (Why Unscaled KNN Fails!)

Classify a query customer \`Q = (age=30, income=50,000)\` against two neighbors:
- **A (Class 0):** \`(age=60, income=50,005)\` — 30 years older, 5 USD richer
- **B (Class 1):** \`(age=31, income=52,000)\` — 1 year older, 2,000 USD richer

| Scaling | \`dist(Q, A)\` | \`dist(Q, B)\` | Nearest Neighbor (\`k = 1\`) |
| --- | --- | --- | --- |
| **Raw units** | \`√(30² + 5²) = 30.4\` | \`√(1² + 2000²) = 2000.0\` | **A** |
| **Standardized** (\`σ_age=15, σ_inc=20000\`) | \`√(2² + 0.00025²) ≈ 2.00\` | \`√(0.067² + 0.10²) ≈ 0.12\` | **B** |

The 2,000-dollar gap makes B look distant in raw units even though B is only one year older. With the assumed training scales, that income gap is only 0.1 standard deviations. Validate whether this weighting suits the task.

---

### 4. Scaling Methods Compared

| Scaler | Formula | Output Range | Best For |
| --- | --- | --- | --- |
| **\`StandardScaler\`** | \`(x − μ) / σ\` | Training mean 0 and standard deviation 1 for nonconstant columns | A starting point for distance models |
| **\`MinMaxScaler\`** | \`(x − min) / (max − min)\` for nonconstant columns | Training range \`[0,1]\`. Unseen values can fall outside it. | When training extremes are meaningful |
| **\`RobustScaler\`** | \`(x - median) / IQR\` | Centered at \`0\` | Skewed features containing heavy outliers |

> [!WARNING]
> **Always put the scaler inside a \`Pipeline\`** so it fits only on \`X_train\`! And never use an **even \`k\`** (like \`k = 2\` or \`k = 4\`) for binary classification without checking tie-breaking behavior—prefer **odd \`k\`** (\`3, 5, 7, 11\`).

---

### 5. Complete End-to-End Python Implementation (Scikit-Learn)

\`\`\`python
import numpy as np
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# Features: [age (years), annual_income (USD)] — vastly different scales!
X = np.array([
    [22, 48000], [25, 51000], [28, 49000], [31, 52000],
    [55, 49500], [58, 50500], [60, 50005], [63, 51000],
])
y = np.array([1, 1, 1, 1, 0, 0, 0, 0])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

raw_knn = KNeighborsClassifier(n_neighbors=3).fit(X_train, y_train)
scaled_knn = Pipeline([
    ("scaler", StandardScaler()),
    ("knn", KNeighborsClassifier(n_neighbors=3)),
]).fit(X_train, y_train)

print(f"Unscaled KNN Test Accuracy: {accuracy_score(y_test, raw_knn.predict(X_test)):.2f}")
print(f"Scaled   KNN Test Accuracy: {accuracy_score(y_test, scaled_knn.predict(X_test)):.2f}")
# Output:
# Unscaled KNN Test Accuracy: 0.50
# Scaled   KNN Test Accuracy: 1.00
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# Training accuracy at k=1 can be misleadingly high. Identical inputs with conflicting labels cannot both be classified correctly.
# knn = KNeighborsClassifier(n_neighbors=1).fit(X_train, y_train)
# knn.score(X_train, y_train)  # Can reach 1.0 through self-matches.

# Compare candidates on training folds only. In a real study do this before any test evaluation.
from sklearn.model_selection import StratifiedKFold, cross_val_score
cv = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)
for k in [1, 3]:  # each training fold has only four rows
    model = Pipeline([("s", StandardScaler()), ("knn", KNeighborsClassifier(n_neighbors=k))])
    scores = cross_val_score(model, X_train, y_train, cv=cv)
    print(f"k={k} -> mean validation accuracy: {scores.mean():.2f}")
\`\`\`

> [!TIP]
> Benchmark query latency and memory on representative inputs. If exact search is too slow, compare approximate search with exact results to measure how many true neighbors it misses.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Naturally captures arbitrary nonlinear decision boundaries | Slow prediction (\`O(n * p)\`) and high memory on large datasets |
| Zero training assumptions about linear relationships | Breaks down in high dimensions (**curse of dimensionality**) |
| Intuitive, easy to explain ("similar to these 5 past cases") | Extremely sensitive to unscaled and irrelevant noisy features |

**Real-world uses:** Content/product similarity search, imputation of missing tabular values (\`KNNImputer\`), geospatial lookup, anomaly detection, and low-dimensional baseline benchmarks.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can a one-neighbor classifier score perfectly on its training data?
When the training rows are passed back as queries, each row can match itself at distance zero. With no conflicting zero-distance labels and ordinary Euclidean distance, this can give perfect training predictions. A held-out query lacks that guarantee. A leave-one-out evaluation also excludes the query itself.
:::

:::qa What is the "curse of dimensionality" for KNN?
With many independent, noisy features, distances can concentrate around similar values and nearby points may be sparse. Check whether removing irrelevant features improves held-out predictions.
:::

:::qa Which algorithms require feature scaling, and which do not?
Scaling changes distances, optimization and regularization. Try it when units differ. Ordinary axis-aligned trees usually need no standardization because positive affine transformations preserve the order of values.
:::
`,

  "mlc-06": `
## Trees and Random Forests — Complete Guide

A **decision tree** uses a sequence of feature tests to route each example into a leaf. A leaf can still contain multiple classes. A **random forest** combines many trees. By default scikit-learn classification forests resample rows with replacement and consider a random subset of features at each split.

> [!NOTE]
> Think of averaging many estimates. Independent fluctuations can cancel out. Shared mistakes, such as those caused by missing information, can persist.

---

### 1. Splitting Criteria & Ensemble Mechanics

| Concept | Formula / Mechanism | Used For |
| --- | --- | --- |
| **Gini Impurity** | \`G = 1 - Σ pₖ²\` (0 = pure, 0.5 = 50/50 split) | Default classification split criterion (fast) |
| **Entropy / Info Gain** | \`H = -Σ pₖ log₂(pₖ)\` | Alternative classification split criterion |
| **Variance / MSE Reduction** | Minimize weighted child MSE | Regression trees |
| **Bagging (Bootstrap)** | Each tree trains on \`n\` rows sampled **with replacement** | Reduces variance across trees |
| **Feature Subsampling** | At each split, consider only \`max_features\` (e.g., \`√p\`) | **Decorrelates** trees so one strong feature doesn't dominate every tree |

---

### 2. Single Decision Tree vs. Random Forest

| Property | Single Decision Tree | Random Forest |
| --- | --- | --- |
| **Bias and variance** | Deep trees can be sensitive to the training sample | Averaging can reduce variance, especially when trees make different errors |
| **Interpretability** | Very high (can draw the exact rules) | Moderate (use feature importance / SHAP) |
| **Feature Scaling Needed?** | **No** | **No** |
| **Nonlinear & Interactions** | Yes (axis-aligned splits) | Yes (smooth staircase approximations) |
| **Out-of-Bag (OOB) Validation** | No | **Yes** (\`oob_score=True\` uses ~37% unsampled rows per tree) |

---

### 3. Worked Hand-Calculation Example (Gini Impurity Split)

Suppose a parent node has **6 samples**: \`3\` Class 0 and \`3\` Class 1 -> \`G_parent = 1 - (0.5² + 0.5²) = 0.50\`.
Test a candidate split \`x <= 5\` that produces:
- **Left child (3 rows):** \`3\` Class 0, \`0\` Class 1 -> \`G_left = 1 - (1² + 0²) = 0.00\` (pure!)
- **Right child (3 rows):** \`0\` Class 0, \`3\` Class 1 -> \`G_right = 1 - (0² + 1²) = 0.00\` (pure!)

| Node | Class 0 | Class 1 | Total | Gini Impurity | Weighted Contribution |
| --- | --- | --- | --- | --- | --- |
| **Parent** | \`3\` | \`3\` | \`6\` | \`0.500\` | — |
| **Left Child** | \`3\` | \`0\` | \`3\` | \`0.000\` | \`(3/6) * 0.000 = 0.000\` |
| **Right Child** | \`0\` | \`3\` | \`3\` | \`0.000\` | \`(3/6) * 0.000 = 0.000\` |
| **Impurity Gain** | — | — | — | **\`0.500 - 0.000 = 0.500\`** | Maximum possible gain! |

---

### 4. Key Hyperparameters to Control Overfitting

| Hyperparameter | Effect of Increasing It | Tuning Tip |
| --- | --- | --- |
| **\`max_depth\`** | Deeper trees (more complex, higher variance) | Crucial for single trees (try \`3–8\`); RF can use deeper trees |
| **\`min_samples_leaf\`** | Larger leaves (smoother, less overfitting) | Try \`2, 5, 10\` on noisy tabular data |
| **\`n_estimators\`** | More trees in the forest (lower variance, slower) | \`100–300\` is a solid default; more trees rarely overfit |
| **\`max_features\`** | More features checked per split (less diversity) | \`"sqrt"\` for classification, \`"sqrt"\` or \`1.0\` for regression |

> [!WARNING]
> **Range limitation of averaging trees.** A standard squared-error random forest with nonnegative training weights averages leaf means. If observed targets span 100 to 500, that forest cannot predict 600. Other methods, including additive boosted trees, need not obey this bound.

---

### 5. Complete End-to-End Python Implementation (Scikit-Learn)

\`\`\`python
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(
    n_samples=400, n_features=8, n_informative=4, random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

# Compare a deep tree, a depth-limited tree and a forest. The second tree stops growing early.
deep_tree = DecisionTreeClassifier(random_state=42).fit(X_train, y_train)
pruned_tree = DecisionTreeClassifier(max_depth=4, min_samples_leaf=5, random_state=42).fit(X_train, y_train)
rf = RandomForestClassifier(n_estimators=200, oob_score=True, random_state=42).fit(X_train, y_train)

for name, m in [("Deep Tree", deep_tree), ("Limited Tree", pruned_tree), ("Random Forest", rf)]:
    tr = accuracy_score(y_train, m.predict(X_train))
    te = accuracy_score(y_test, m.predict(X_test))
    print(f"{name:14s} | Train: {tr:.3f} | Test: {te:.3f}")
print(f"Random Forest OOB Score: {rf.oob_score_:.3f}")
# Example run with scikit-learn 1.7.1. Scores may vary by version.
# Deep Tree      | Train: 1.000 | Test: 0.890
# Limited Tree   | Train: 0.867 | Test: 0.830
# Random Forest  | Train: 1.000 | Test: 0.910
# Random Forest OOB Score: 0.900
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from sklearn.inspection import permutation_importance

# WRONG: trusting default impurity feature_importances_ blindly
# It is biased toward high-cardinality continuous features and IDs!

# RIGHT: compute permutation importance on the held-out validation/test set
perm = permutation_importance(rf, X_test, y_test, n_repeats=10, random_state=42)
print("Top feature index:", perm.importances_mean.argmax())
\`\`\`

> [!TIP]
> With bootstrap sampling, \`oob_score=True\` evaluates each training row using trees that omitted it. Default metrics are accuracy for classification and R² for regression. This procedure does not enforce group or time boundaries.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Random Forests | Limitations |
| --- | --- |
| Strong out-of-the-box accuracy on tabular data with minimal preprocessing | Larger memory footprint and slower inference than linear models |
| Handles nonlinearities, feature interactions, and unscaled features | Cannot extrapolate outside the training target range |
| Resistant to outliers in input features \`X\` | Default Gini importance can mislead on correlated/high-cardinality features |

**Real-world uses:** Fraud detection, credit underwriting, customer churn prediction, tabular Kaggle/enterprise benchmarks, and bioinformatics gene-expression classification.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does a Random Forest randomly subsample features at every split (\`max_features="sqrt"\`) instead of only bagging rows?
A strong predictor can repeatedly produce the same root split. Random feature subsets encourage different trees. Scikit-learn averages class probabilities across the trees and picks the class with the highest mean probability.
:::

:::qa What is the difference between Bagging (Random Forest) and Boosting (XGBoost / Gradient Boosting)?
**Bagging** trains independent trees **in parallel** to reduce **variance**. **Boosting** trains shallow trees **sequentially**, where each new tree corrects the errors of the previous ensemble to reduce **bias**.
:::

:::qa Why don't Decision Trees or Random Forests require \`StandardScaler\`?
Adding a constant or multiplying by a positive factor preserves feature order. Equivalent thresholds then partition the training rows in the same way, up to rounding.
:::
`,

  "mlc-07": `
## Confusion Matrices and Cross-Validation — Complete Guide

A single accuracy number hides **which kinds of mistakes** a classifier makes, and a single train/test split can get lucky or unlucky by chance. **Confusion matrices** dissect exact error types (FP vs. FN), while **k-fold cross-validation** measures performance reliably across multiple rotations of the data.

> [!NOTE]
> Think of the **confusion matrix** as an X-ray of *what* went wrong, and **cross-validation** as repeating the exam \`k\` times so one lucky split cannot fool you.

---

### 1. Anatomy of a Confusion Matrix & Derived Metrics

|  | **Predicted Negative (\`0\`)** | **Predicted Positive (\`1\`)** |
| --- | --- | --- |
| **Actual Negative (\`0\`)** | **TN** (True Negative) | **FP** (False Positive / Type I error) |
| **Actual Positive (\`1\`)** | **FN** (False Negative / Type II error) | **TP** (True Positive) |

| Metric | Formula | Plain-English Question | Prioritize When |
| --- | --- | --- | --- |
| **Accuracy** | \`(TP + TN) / Total\` | Overall, how often was the model right? | Balanced classes, equal error costs |
| **Precision** | \`TP / (TP + FP)\` | When we predict positive, how often is it true? | False alarms are expensive (spam blocking, legal flags) |
| **Recall (Sensitivity)** | \`TP / (TP + FN)\` | Of all actual positives, how many did we catch? | Missing a positive is dangerous (cancer, fraud, safety) |
| **F1 Score** | \`2 * (Prec * Rec) / (Prec + Rec)\` | Harmonic mean balancing Precision & Recall | Imbalanced classes needing both metrics strong |

---

### 2. Cross-Validation Strategies & When to Use Each

| CV strategy | Fold construction | Typical use | Caution |
| --- | --- | --- | --- |
| \`KFold(n_splits=5)\` | Five nearly equal folds, each held out once | Independent regression rows | Default order is unshuffled |
| \`StratifiedKFold(n_splits=5)\` | Approximately preserves class ratios | Independent classification rows | Rare classes may be absent in some folds |
| \`GroupKFold(n_splits=5)\` | Each group belongs to one validation fold | Generalization to unseen users | Needs at least five distinct groups |
| **\`TimeSeriesSplit\`** | Expanding past -> future folds | Forecasting & chronological data | Static non-temporal datasets |

---

### 3. Worked Hand-Calculation Example (Confusion Matrix on 100 Patients)

Suppose 10 patients have a disease (\`y = 1\`) and 90 are healthy (\`y = 0\`). A model predicts:
- \`TP = 8\`, \`FN = 2\`, \`FP = 6\`, \`TN = 84\`

| Metric | Calculation | Result | Interpretation |
| --- | --- | --- | --- |
| **Accuracy** | \`(8 + 84) / 100\` | \`92.0%\` | Looks high, but dummy baseline gets \`90.0%\`! |
| **Precision** | \`8 / (8 + 6)\` | \`57.1%\` | 8 of 14 flagged patients truly have the disease |
| **Recall** | \`8 / (8 + 2)\` | \`80.0%\` | Caught 8 of 10 sick patients; missed 2 |
| **F1 Score** | \`2 * (0.571 * 0.800) / (0.571 + 0.800)\` | \`66.7%\` | Honest balanced summary for imbalanced data |

---

### 4. Single Holdout vs. K-Fold Cross-Validation

| Dimension | Single Holdout Split | 5-Fold Cross-Validation |
| --- | --- | --- |
| **Compute Cost** | 1× training | 5× training |
| **Variation** | One estimate | Summarize fold scores by their mean and standard deviation |
| **Leakage risk** | Fit preprocessing on training data | A pipeline fits preprocessing per fold. Future features or shared users can still leak information. |
| **Choosing a strategy** | Enough representative evaluation cases for a useful estimate | Useful if refitting is affordable and each fold contains enough examples |

> [!WARNING]
> Fit data-dependent preprocessing inside each training fold. Fitting \`StandardScaler\` on the entire dataset first lets validation values influence the means and scales. Pass a pipeline to \`cross_val_score\` so each fold learns its own parameters. Fixed conversions such as centimeters to meters do not learn from the data.

---

### 5. Complete End-to-End Python Implementation (Scikit-Learn)

\`\`\`python
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=300, weights=[0.85, 0.15], n_informative=4, random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", LogisticRegression(random_state=42)),
])

# 1. Leak-free 5-fold Stratified Cross-Validation on training set
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
f1_scores = cross_val_score(pipe, X_train, y_train, cv=cv, scoring="f1")
print(f"5-Fold CV F1: {f1_scores.mean():.3f} +/- {f1_scores.std():.3f}")

# 2. Final fit on train and confusion matrix on untouched test set
pipe.fit(X_train, y_train)
preds = pipe.predict(X_test)
print("Confusion Matrix [[TN, FP], [FN, TP]]:\\n", confusion_matrix(y_test, preds))
print(classification_report(y_test, preds, digits=3))
# Example run with scikit-learn 1.7.1. Compare minority recall across versions.
# 5-Fold CV F1: 0.184 +/- 0.184
# Confusion Matrix [[TN, FP], [FN, TP]]:
#  [[62  2]
#   [ 9  2]]
# Minority recall is 2/11. High overall accuracy hides nine missed positives.
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from sklearn.metrics import confusion_matrix

# WRONG: mixing up argument order confusion_matrix(preds, y_test) transposes FP and FN!
# cm_bad = confusion_matrix(preds, y_test)

# confusion_matrix takes the actual labels first. Fix label order for a 2 × 2 result.
tn, fp, fn, tp = confusion_matrix(y_test, preds, labels=[0, 1]).ravel()
print(f"TN={tn}, FP={fp}, FN={fn}, TP={tp}")
\`\`\`

> [!TIP]
> A fold standard deviation measures spread across folds. It is not a confidence interval because training folds overlap. Compare models on the same splits and examine the paired differences before interpreting small gains.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Confusion matrix aligns technical errors with real business costs | F1 treats FP and FN equally; use custom cost matrices when costs differ |
| CV uses every training example for both training and validation | \`k\`-fold CV multiplies training time by \`k\` |
| Variation between folds can reveal sensitivity to sampling | Check time and group boundaries explicitly |

**Examples** include examining false alarms, tuning with \`GridSearchCV\`, and documenting per-fold results in a model card.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does F1 use the **harmonic** mean of Precision and Recall instead of the arithmetic mean?
The harmonic mean punishes extreme imbalance between the two: if Precision is \`1.0\` and Recall is \`0.02\`, the arithmetic mean is a flattering \`0.51\`, while the harmonic mean (F1) exposes the failure at \`0.039\`.
:::

:::qa When should you use \`StratifiedKFold\` instead of plain \`KFold\`?
For independent classification examples, stratification helps preserve class proportions. If a class has fewer examples than folds, some validation folds must omit it. Preserve group or time boundaries when the task requires them.
:::

:::qa After choosing the best hyperparameters with 5-fold CV on \`X_train\`, what do you do next?
Refit the winning pipeline on **100% of \`X_train\`** and evaluate it **once** on the untouched \`X_test\` holdout set.
:::
`,

  "mlc-08": `
## K-Means Clustering — Complete Guide

**K-Means** is an **unsupervised learning** algorithm that partitions unlabeled data into \`K\` compact, non-overlapping clusters. Each cluster is represented by its **centroid** (the mean vector of all points assigned to it), and K-Means iteratively moves centroids to minimize within-cluster squared distance (**inertia / WCSS**).

> [!NOTE]
> Unlike supervised models, K-Means has **no target column \`y\`**. It groups points purely by geometric proximity—so **feature scaling** and **domain interpretation** of the resulting clusters are essential.

---

### 1. The K-Means Algorithm (Lloyd's Iterative Loop)

| Step | Action | Mathematical Rule |
| --- | --- | --- |
| **1. Initialize** | Choose \`K\` starting centers | \`k-means++\` favors spread-out seeds but still permits poor local solutions |
| **2. Assign** | Choose the closest center | Minimize squared Euclidean distance for each row |
| **3. Update** | Recompute each nonempty cluster center | Sum its point vectors and divide by the number of points |
| **4. Repeat** | Alternate assignment and centroid updates until convergence, tolerance or the iteration limit | Different initial centers can lead to different solutions |

**Objective Function (Inertia / WCSS):**
\`\`\`text
Inertia = Σ_{k=1..K} Σ_{xᵢ ∈ Cₖ} ||xᵢ - μₖ||²
\`\`\`

---

### 2. Core Assumptions & When K-Means Struggles

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Scaled Features** | All features have comparable variance | Apply \`StandardScaler\` before fitting | Large-scale column (e.g., revenue) dominates every cluster |
| **2. Spherical, Equal-Size Clusters** | Clusters are roughly round blobs of similar density | 2D scatter / PCA projection of clusters | Fails on crescents, rings, or elongated strips (use DBSCAN or GMM) |
| **3. Known \`K\`** | You must specify \`K\` upfront | Elbow plot (inertia) + **Silhouette score** | Wrong \`K\` merges distinct segments or splits one group artificially |
| **4. Few Extreme Outliers** | Means are pulled strongly by outliers | Inspect box plots / Z-scores before clustering | A single extreme point can hijack an entire centroid to itself |

---

### 3. Worked Hand-Calculation Example (1D K-Means, \`K = 2\`)

Cluster 4 points \`[2, 4, 10, 12]\` with initial centroids \`μ₁ = 3\`, \`μ₂ = 9\`:

| Iteration | Point | Dist to \`μ₁\` | Dist to \`μ₂\` | Assigned Cluster | Updated Centroids |
| --- | --- | --- | --- | --- | --- |
| **Iter 1** | \`2, 4\` | \`1, 1\` | \`7, 5\` | **Cluster 1** | \`μ₁ = (2 + 4) / 2 = 3.0\` |
| **Iter 1** | \`10, 12\` | \`7, 9\` | \`1, 3\` | **Cluster 2** | \`μ₂ = (10 + 12) / 2 = 11.0\` |
| **Inertia** | — | — | — | \`(2-3)² + (4-3)² + (10-11)² + (12-11)²\` | **\`4.0\`** (converged!) |

In iteration 2, no point changes cluster, so K-Means stops immediately with centroids \`3.0\` and \`11.0\`.

---

### 4. Choosing \`K\`: Elbow Method vs. Silhouette Score

| Evaluation Tool | Formula / Idea | Range | How to Read It |
| --- | --- | --- | --- |
| **Elbow plot (inertia)** | Plot within-cluster squared distances summed over all points against \`K\` | The best attainable value cannot increase as \`K\` grows. Individual fits can vary. | Look for diminishing returns |
| **Silhouette score** | Average \`(b − a) / max(a,b)\` over points. \`a\` is mean distance to peers in the same cluster. \`b\` is the smallest mean distance to another cluster. | \`[-1,1]\` | Higher values indicate better separation. Use 2 through \`n − 1\` distinct labels. |
| **Business Utility** | Can stakeholders name & act on each cluster? | Qualitative | 3–6 actionable segments beat 17 uninterpretable micro-clusters |

> [!WARNING]
> **Why inertia alone cannot pick K.** For [0, 0, 1, 1], two centers at 0 and 1 already give zero error. A third cannot reduce it further. Duplicated points can even leave fewer distinct clusters than requested. Compare several [initializations](https://scikit-learn.org/stable/modules/generated/sklearn.cluster.KMeans.html), the silhouette score when defined, and whether the resulting groups are useful.

---

### 5. Customer segmentation with scikit-learn 1.2 or newer

\`\`\`python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# Customer features: [annual_orders, avg_basket_usd]
X = np.array([
    [2, 20], [3, 25], [2, 30], [4, 22],      # Low-frequency, small basket
    [20, 95], [22, 110], [18, 105], [25, 98], # Loyal, high-value
    [15, 25], [17, 28], [14, 22], [16, 30],   # Frequent, small basket
])

X_scaled = StandardScaler().fit_transform(X)

for k in [2, 3, 4]:
    km = KMeans(n_clusters=k, init="k-means++", n_init="auto", random_state=42)
    labels = km.fit_predict(X_scaled)
    sil = silhouette_score(X_scaled, labels)
    print(f"K={k} | Inertia: {km.inertia_:6.2f} | Silhouette: {sil:.3f}")
# Output:
# K=2 | Inertia:   5.92 | Silhouette: 0.667
# K=3 | Inertia:   0.72 | Silhouette: 0.815
# K=4 | Inertia:   0.41 | Silhouette: 0.636
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from sklearn.cluster import KMeans
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# WRONG: running KMeans on unscaled features with different units (orders vs. USD)
# km_bad = KMeans(n_clusters=3, random_state=42).fit(X)

# RIGHT: scale inside a Pipeline and set random_state for reproducible centroids
cluster_pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("kmeans", KMeans(n_clusters=3, init="k-means++", n_init="auto", random_state=42)),
]).fit(X)
print("Cluster labels:", cluster_pipe.named_steps["kmeans"].labels_.tolist())
\`\`\`

> [!TIP]
> After clustering, always **profile each cluster in the original unscaled units** (\`df.groupby("cluster").mean()\`) and give each cluster a human name (e.g., *"VIP Frequent Buyers"*, *"Occasional Bargain Hunters"*).

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of K-Means | Limitations |
| --- | --- |
| Very fast and scalable (\`O(n * K * p * iters)\`) | Must choose \`K\` in advance |
| Simple, interpretable centroids | Assumes spherical, similar-sized clusters |
| Works well as a preprocessing / feature-engineering step | Sensitive to outliers and unscaled features |

**Real-world uses:** Customer segmentation (RFM), image color quantization, document/embedding clustering, warehouse location planning, and anomaly pre-grouping.

---

### 8. Quick Interview & Revision Q&A

:::qa What does \`init="k-means++"\` improve over purely random initialization?
\`k-means++\` favors candidates far from existing seeds. It can improve initialization without guaranteeing the best solution. With this initializer, \`n_init="auto"\` runs once. Set an integer such as \`10\` to compare multiple starts.
:::

:::qa What does a negative Silhouette score for a point mean?
Its average distance to another cluster is smaller than to its own peers. Inspect the point and its neighbors before concluding that the cluster count is wrong.
:::

:::qa When should you use DBSCAN instead of K-Means?
DBSCAN can identify irregularly shaped groups of similar density and mark noise with label \`-1\`. It requires a neighborhood radius and minimum sample count. A single radius may work poorly when densities differ widely.
:::
`,

  "mlc-90": `
## Choosing a Decision Threshold by Cost — Complete Guide

A classifier may estimate the probability \`p\` of a positive outcome. To choose an action, compare the expected costs of false positives (FP) and false negatives (FN). A fixed cutoff of 0.50 can be expensive when these costs differ.

> [!NOTE]
> **Bayesian Decision Rule:** If a False Positive costs \`C_FP\` and a False Negative costs \`C_FN\` (with \`C_TP = C_TN = 0\`), the cost-minimizing probability threshold is:
> \`τ* = C_FP / (C_FP + C_FN)\`

---

### 1. Cost Matrix & Optimal Threshold Formula

| Outcome | Symbol | Fraud Example Cost | Medical Screening Example Cost |
| --- | --- | --- | --- |
| **True Negative** | \`C_TN\` | \`0 USD\` (legit approved) | \`0\` (healthy cleared) |
| **True Positive** | \`C_TP\` | \`0 USD\` (fraud blocked) | \`0\` (disease caught early) |
| **False Positive** | \`C_FP\` | \`5 USD\` (review / friction cost) | Low (cheap follow-up blood test) |
| **False Negative** | \`C_FN\` | \`95 USD\` (chargeback loss) | Very high (missed diagnosis) |

**Expected Cost Check:**
- Predict \`1\` (flag) when expected cost of flagging is less than expected cost of ignoring:
  \`(1 - p) * C_FP < p * C_FN\`  ->  \`p > C_FP / (C_FP + C_FN)\`
- In the fraud example above: \`τ* = 5 / (5 + 95) = 0.05\`—flag any transaction with **>= 5% fraud probability**, NOT 50%!

---

### 2. Core Assumptions & When to Verify Empirically

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Calibrated probabilities** | About 20% of cases scored near 0.20 are positive | Inspect a held-out calibration curve | Unreliable probabilities can distort cost comparisons |
| **2. Honest Cost Estimates** | \`C_FP\` and \`C_FN\` reflect full direct + indirect costs | Validate with domain/finance stakeholders | Ignoring customer churn from false declines underestimates \`C_FP\` |
| **3. Tuned on Validation, Not Test** | Threshold sweep runs on \`val\` only | Lock \`τ*\` before scoring \`test\` | Overfits threshold to test-set noise |
| **4. Capacity Constraints Considered** | Team can actually review all flagged items | Check \`(probs >= τ*).sum()\` vs. daily review capacity | Queue overflows if \`τ*\` flags 10× more cases than staff can handle |

---

### 3. Worked Hand-Calculation Example (Sweeping \`τ\` with \`C_FP = 10\`, \`C_FN = 90\`)

Suppose 5 validation transactions have true labels and predicted probabilities:
- \`(y=1, p=0.80)\`, \`(y=1, p=0.25)\`, \`(y=0, p=0.30)\`, \`(y=0, p=0.15)\`, \`(y=0, p=0.05)\`

| Threshold \`τ\` | Flagged (\`p >= τ\`) | TP | FP | FN | TN | Total Cost (\`10*FP + 90*FN\`) |
| --- | --- | --- | --- | --- | --- | --- |
| \`0.50\` (default) | 1 | \`1\` | \`0\` | \`1\` | \`3\` | \`10(0) + 90(1) = 90 USD\` |
| \`0.20\` (cost-tuned) | 3 | \`2\` | \`1\` | \`0\` | \`2\` | **\`10(1) + 90(0) = 10 USD\`** (best!) |
| \`0.10\` (too low) | 4 | \`2\` | \`2\` | \`0\` | \`1\` | \`10(2) + 90(0) = 20 USD\` |

On these five observations, 0.20 has the lowest cost among the three candidates. The theoretical cutoff is 0.10 for calibrated probabilities with these costs. A small sample can favor a different cutoff by chance.

---

### 4. Closed-Form Formula vs. Empirical Grid Sweep

| Method | How It Works | Pros | Cons |
| --- | --- | --- | --- |
| **Closed-Form \`C_FP / (C_FP + C_FN)\`** | Plug costs directly into formula | Instant, zero tuning variance | Requires well-calibrated probabilities |
| **Empirical Validation Sweep** | Evaluate \`total_cost(τ)\` across candidate \`τ ∈ [0.01, 0.99]\` | Works even if probabilities are uncalibrated (e.g., RF/XGBoost) | Needs a representative validation set |
| **Top-K Capacity Rule** | Flag the highest-\`K\` risk scores each day | Matches fixed human review bandwidth | Effective threshold drifts if base rate changes |

> [!WARNING]
> If the entire amount would be lost on a missed fraud, compare \`p × amount\` with \`(1 − p) × false_alarm_cost\`. Include costs for correct decisions too if, for example, every flagged transaction needs a paid review.

---

### 5. Complete End-to-End Python Implementation (Scikit-Learn)

\`\`\`python
import numpy as np
from sklearn.metrics import confusion_matrix

# Validation set true labels and predicted probabilities from any classifier
y_val = np.array([1, 1, 0, 0, 0, 1, 0, 0, 0, 0])
probs = np.array([0.85, 0.25, 0.30, 0.15, 0.05, 0.60, 0.45, 0.12, 0.08, 0.03])

C_FP = 10.0   # Cost of a false alarm (manual review)
C_FN = 90.0   # Cost of missing a positive (fraud loss)

def expected_cost(y_true, p, tau):
    preds = (p >= tau).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_true, preds, labels=[0, 1]).ravel()
    return fp * C_FP + fn * C_FN, fp, fn

thresholds = np.arange(5, 100, 5) / 100  # avoid grid drift at decimal ties
results = [(tau, *expected_cost(y_val, probs, tau)) for tau in thresholds]
best_tau, best_cost, best_fp, best_fn = min(results, key=lambda r: r[1])
default_cost, def_fp, def_fn = expected_cost(y_val, probs, 0.50)

print(f"Theoretical Bayes tau*: {C_FP / (C_FP + C_FN):.2f}")
print(f"Default (tau=0.50) -> Cost: {default_cost:.0f} USD (FP={def_fp}, FN={def_fn})")
print(f"Optimal (tau={best_tau:.2f}) -> Cost: {best_cost:.0f} USD (FP={best_fp}, FN={best_fn})")
# Output:
# Theoretical Bayes tau*: 0.10
# Default (tau=0.50) -> Cost: 90 USD (FP=0, FN=1)
# Optimal (tau=0.20) -> Cost: 20 USD (FP=2, FN=0)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: tuning the threshold on the final test set leaks test labels into your decision rule!
# best_tau = find_best_tau(y_test, test_probs)

# RIGHT: tune threshold on validation set (or out-of-fold CV predictions), then freeze it for test
# Both 0.20 and 0.25 cost 20 USD here. min returns the first tied candidate.
# test_preds = (test_probs >= best_tau).astype(int)
\`\`\`

> [!TIP]
> Recheck calibration, review volume and error costs when event rates or staffing change. A new threshold can adjust workload, but changes in the data may require a new model.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Cost-Based Thresholding | Limitations & Trade-offs |
| --- | --- |
| Targets the costs represented in the decision rule | Missing costs can change the preferred action |
| Requires zero model retraining when business priorities change | Assumes constant costs across all rows unless generalized to per-row expected value |
| Makes trade-offs transparent to product and finance stakeholders | Uncalibrated models require empirical sweeping or Platt/isotonic calibration |

**Real-world uses:** Payment fraud blocking, churn retention coupon targeting, loan underwriting cutoffs, predictive maintenance dispatch, and medical triage escalation.

---

### 8. Quick Interview & Revision Q&A

:::qa If a False Negative costs 9× more than a False Positive (\`C_FN = 90\`, \`C_FP = 10\`), what is the optimal probability threshold for a calibrated classifier?
\`τ* = C_FP / (C_FP + C_FN) = 10 / (10 + 90) = 0.10\`. Flag any case with at least a 10% chance of being positive.
:::

:::qa Why should you sweep thresholds on validation data (or out-of-fold CV probabilities) rather than training data?
The model has already used its training labels. Tuning on those predictions can be optimistic. Use representative validation predictions, then check the frozen policy on a separate test set.
:::

:::qa What if you have **three** actions instead of two (e.g., auto-approve, manual review, auto-block)?
Compare the expected cost of each action at each risk level. If review is cheapest only in the middle, two thresholds can describe the policy. Account for review capacity and verify whether review is ever cost-effective.
:::
`
});
