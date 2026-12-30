// Rich, self-contained tutorial articles keyed by permanent lesson ID.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "py-05": `
## Python Lists, Indexing and Slicing — Complete Guide

A **Python list** is an ordered, mutable sequence that can hold items of any type. Unlike fixed-size arrays in C, Python lists grow and shrink dynamically and support both positive (left-to-right) and negative (right-to-left) indexing.

> [!NOTE]
> Think of a list as a row of numbered lockers starting at \`0\`. Indexing (\`a[i]\`) opens **one** locker and hands you its contents. Slicing (\`a[start:stop:step]\`) copies a **range** of lockers into a brand-new list.

### Index Layout for \`["SQL", "Git", "Python", "Linux"]\`

| Element | \`"SQL"\` | \`"Git"\` | \`"Python"\` | \`"Linux"\` |
| --- | --- | --- | --- | --- |
| Positive index | \`0\` | \`1\` | \`2\` | \`3\` |
| Negative index | \`-4\` | \`-3\` | \`-2\` | \`-1\` |

### Slicing Syntax & Cheat Sheet

\`\`\`python
items = ["SQL", "Git", "Python", "Linux"]
items[1:3]    # ['Git', 'Python']  — start=1 included, stop=3 excluded
items[:2]     # ['SQL', 'Git']     — from beginning up to index 2
items[-2:]    # ['Python', 'Linux']— last two items
items[::2]    # ['SQL', 'Python']  — every 2nd item
items[::-1]   # ['Linux', 'Python', 'Git', 'SQL'] — reversed copy
\`\`\`

| Operation | Return Value | Mutates Original? | Time Complexity |
| --- | --- | --- | --- |
| \`a[i]\` | Single element | No | \`O(1)\` |
| \`a[i:j]\` | New list of the selected items | No (shallow copy) | \`O(k)\` for \`k\` copied items, plus fixed overhead |
| \`a.append(x)\` | \`None\` | Yes (adds to end) | \`O(1)\` amortized |
| \`len(a)\` | Integer count | No | \`O(1)\` |

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# Reassignment loses this name for the list. Other references still see the appended item.
scores = [10, 20]
scores = scores.append(30)   # scores is now None!

# RIGHT: call append() for its in-place effect
scores = [10, 20]
scores.append(30)            # [10, 20, 30]
\`\`\`

> [!WARNING]
> For \`a = [4, 7, 9]\`, \`a[99]\` raises \`IndexError\`. But \`a[1:99]\` stops at the end and returns \`[7, 9]\`. That slice copies two items, even though \`99 - 1\` is 98. Check the length if you need exactly three items.

### Quick Interview & Revision Q&A

:::qa What is the difference between \`a[1]\` and \`a[1:2]\`?
On \`[4, 7, 9]\`, indexing with \`[1]\` gives the integer \`7\` and slicing with \`[1:2]\` gives the list \`[7]\`. On \`[4]\`, the index raises \`IndexError\` and the slice gives \`[]\`.
:::

:::qa Why does \`a[-3:]\` work even when \`len(a) < 3\`?
Python clamps out-of-range slice boundaries to \`0\` and \`len(a)\` instead of raising \`IndexError\`, returning all available elements.
:::
`,

  "py-11": `
## Identity, References and Mutation — Complete Guide

In Python, variables are **names bound to objects in memory**, not boxes that copy values on assignment. Understanding the difference between **value equality (\`==\`)** and **object identity (\`is\`)** prevents some of the hardest-to-spot bugs in data pipelines.

> [!NOTE]
> Assigning \`b = a\` attaches a second nametag to the **same** object. If the object is mutable (like a \`list\` or \`dict\`), modifying it through \`b\` immediately changes what \`a\` sees.

### Shallow Copy vs. Deep Copy vs. Alias

| Pattern | Outer List New? | Inner Lists New? | Safe for 2D Tables? |
| --- | --- | --- | --- |
| \`b = a\` (alias) | No (\`b is a\`) | No | No |
| \`b = a[:]\` / \`a.copy()\` (shallow) | Yes | No (\`b[0] is a[0]\`) | No |
| \`[row[:] for row in a]\` | Yes | Yes (1 level) | Yes for 2D lists of immutables |
| \`copy.deepcopy(a)\` | Yes | Yes (recursive) | Copies nested lists but preserves repeated references within the copy |

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# Deep copying separates a new structure from the original.
# It preserves sharing between two references to the same row.
import copy
row = [0]
original = [row, row]
duplicate = copy.deepcopy(original)
duplicate[0][0] = 7
print(original, duplicate)  # [[0], [0]] [[7], [7]]

# WRONG: multiplying a list of lists repeats the SAME inner list reference
grid = [[0] * 3] * 2
grid[0][0] = 9
print(grid)  # [[9, 0, 0], [9, 0, 0]]  — both rows changed!

# RIGHT: create a fresh inner list per row
grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 9
print(grid)  # [[9, 0, 0], [0, 0, 0]]
\`\`\`

> [!TIP]
> Use \`==\` to compare values and reserve \`is\` / \`is not\` for singletons like \`None\`, \`True\`, and \`False\`. Never use \`is\` to compare strings or numbers.

### Quick Interview & Revision Q&A

:::qa When can \`a == b\` be True while \`a is b\` is False?
Two separate lists such as \`a = [1, 2]\` and \`b = [1, 2]\` compare equal because lists compare their elements. They have different identities. For user-defined objects, equality depends on how the type defines comparison.
:::

:::qa Why should a function avoid mutating a caller’s list unless documented?
Silent in-place mutation creates hidden coupling: callers reusing the original list later see corrupted data without an obvious cause.
:::
`,

  "da-10": `
## Questions and Measurable Variables — Complete Guide

Before asking whether deliveries are slow, agree on what to measure. The unit of analysis is what one row represents. The measurement unit tells you how to interpret its value. A trip is an observation, while minutes measure the delay.

> [!NOTE]
> An **operational definition** turns a fuzzy business phrase ("late bus") into an unambiguous test (\`delay_min > 5\`) that two analysts will compute identically on the same file.

### Anatomy of a Measurable Question

| Component | Vague Version | Measurable Version |
| --- | --- | --- |
| Unit of analysis | "The bus system" | One scheduled trip at Stop A |
| Variable & unit | "Lateness" | \`delay_min\` (minutes past schedule) |
| Boundary rule | "Too late" | Strictly greater than \`5\` (\`>\` vs \`>=\`) |
| Summary metric | "Bad?" | Percentage of trips with \`delay_min > 5\` |

### Worked Example Table (\`delays = [0, 3, 7, 12]\`, \`cutoff = 5\`)

| Trip | Delay (min) | \`delay > 5\` (strict) | \`delay >= 5\` (inclusive) |
| --- | --- | --- | --- |
| 1 | \`0\` | False | False |
| 2 | \`3\` | False | False |
| 3 | \`7\` | True | True |
| 4 | \`12\` | True | True |
| **Total late** | — | **2 / 4 = 50.0%** | **2 / 4 = 50.0%** |

Now imagine Trip 2 had delay \`5\` minutes: strict \`>\` still gives **50%**, while inclusive \`>=\` jumps to **75%**. Always document boundary behavior!

### Calculating the rate in Python and pandas

\`\`\`python
import pandas as pd

raw = [0, 3, 7, 12]
print(sum(d > 5 for d in raw) / len(raw))  # 0.5 for these four observed trips
delays = pd.Series(raw, name="delay_min")
late_count = (delays > 5).sum()        # 2
late_pct = (delays > 5).mean() * 100   # 50.0
print(f"{late_count} late trips ({late_pct:.1f}%)")
# Output: 2 late trips (50.0%)
\`\`\`

> [!WARNING]
> Decide how to handle missing delays before comparing them. If the rate covers observed trips only, use \`observed = delays.dropna()\`. Report how many trips were excluded. If \`observed.empty\` is true, the rate is undefined. A missing observation and an on-time arrival are different outcomes.

### Quick Interview & Revision Q&A

:::qa Why does \`(delays > 5).mean()\` give the fraction of late trips in pandas?
\`delays > 5\` produces a Boolean Series where \`True\` counts as \`1\` and \`False\` counts as \`0\`. The mean of 1s and 0s equals the proportion of \`True\` entries.
:::

:::qa What should you check before reporting a percentage?
Report the denominator (sample size \`n\`), the exact cutoff rule (\`>\` vs \`>=\`), and how missing or cancelled trips were handled.
:::
`,

  "mlc-03": `
## Linear Regression in Machine Learning — Complete Guide

**Linear Regression** is a foundational supervised machine learning algorithm used to predict a **continuous numerical value** (such as house price, delivery time, or energy demand) by modeling a linear relationship between input features (**independent variables**, \`X\`) and a target (**dependent variable**, \`y\`).

> [!NOTE]
> Ordinary least squares (OLS) chooses the line or hyperplane that minimizes the sum of **squared vertical residuals**, the squared differences between observed and predicted targets.

---

### 1. Types of Linear Regression

| Type | Inputs (\`X\`) | Geometry | Equation |
| --- | --- | --- | --- |
| **Simple Linear Regression** | 1 feature (\`x\`) | 2D straight line | \`ŷ = β₀ + β₁x\` |
| **Multiple Linear Regression** | \`p\` features (\`x₁, ..., xₚ\`) | \`p\`-dimensional hyperplane | \`ŷ = β₀ + β₁x₁ + β₂x₂ + ... + βₚxₚ\` |

- **\`ŷ\` (y-hat):** Predicted target value.
- **\`β₀\` (Intercept / Bias):** Predicted value when all input features equal \`0\`.
- **\`β₁ ... βₚ\` (Slopes / Weights):** Expected change in \`ŷ\` for a one-unit increase in feature \`xᵢ\`, holding all other features constant.
- **Residual (\`eᵢ = yᵢ - ŷᵢ\`):** Observed value minus predicted value. Positive means under-prediction; negative means over-prediction.

---

### 2. Core Assumptions of Linear Regression

For ordinary least squares, a correctly specified linear conditional mean, zero conditional mean errors and full column rank give unbiased coefficients. The assumptions below play different roles. Error normality and constant variance are not required for unbiasedness.

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Linearity** | True relationship between \`X\` and \`y\` is linear | Scatter plot & residuals vs. fitted plot | Systematic curves in residuals; underfitting |
| **2. Independence** | Model errors are independent across observations | Check time ordering / Durbin-Watson test | Misleading confidence intervals on time-series data |
| **3. Homoscedasticity** | Residual spread is roughly constant across all \`X\` | Residuals vs. predicted values plot (look for fan/funnel shape) | Unreliable standard errors and poor prediction intervals |
| **4. Normality of errors** | Errors follow an approximate normal distribution | Histogram or Q-Q plot of residuals | Hypothesis tests and intervals on small samples lose validity |
| **5. Full column rank** | No design column is an exact linear combination of the others | Check matrix rank, including the intercept | Exact dependence makes coefficients nonunique. Near dependence can make them unstable. |

---

### 3. Cost Function & How the Best-Fit Line Is Found

To choose \`β₀\` and \`β₁\`, Linear Regression minimizes a **cost function**—most commonly **Mean Squared Error (MSE)**:

\`\`\`text
MSE(β₀, β₁) = (1 / n) * Σ (yᵢ - ŷᵢ)²
\`\`\`

Why square the residuals?
1. Positive and negative errors do not cancel out.
2. Large misses are penalized much more heavily than small misses.
3. MSE is convex in the coefficients. The minimizing coefficients are unique when the design matrix has full column rank.

#### Two Ways to Minimize MSE

| Method | How It Works | Best For |
| --- | --- | --- |
| **Direct least squares** | For full column rank, \`β = (XᵀX)⁻¹Xᵀy\` with an intercept column in \`X\`. Use a least-squares solver to avoid explicitly inverting the matrix. | Small to medium dense tables |
| **Gradient Descent** | Starts with initial weights and iteratively steps downhill along the negative gradient | Very large datasets or streaming updates (\`SGDRegressor\`) |

#### Worked Hand-Calculation Example

Given three points \`(1, 3)\`, \`(2, 6)\`, \`(3, 7)\` and candidate line \`ŷ = 2x + 1\`:

| \`x\` | Observed \`y\` | Predicted \`ŷ = 2x + 1\` | Residual \`y - ŷ\` | Absolute error | \`(y - ŷ)²\` |
| --- | --- | --- | --- | --- | --- |
| \`1\` | \`3\` | \`3\` | \`0\` | \`0\` | \`0\` |
| \`2\` | \`6\` | \`5\` | \`+1\` | \`1\` | \`1\` |
| \`3\` | \`7\` | \`7\` | \`0\` | \`0\` | \`0\` |
| **Mean** | — | — | **\`+0.333\`** | **MAE = \`0.333\`** | **MSE = \`0.333\`** |

---

### 4. Evaluation Metrics for Linear Regression

| Metric | Formula | Units | Outlier Sensitivity | When to Prefer |
| --- | --- | --- | --- | --- |
| **MAE** | Mean absolute residual | Same as \`y\` | Linear penalty | When every unit of error costs the same |
| **MSE** | \`(1/n) Σ (yᵢ - ŷᵢ)²\` | Squared units of \`y\` | High (quadratic penalty) | Optimization objective; penalizing large misses |
| **RMSE** | \`√MSE\` | Same as \`y\` | High | Reporting MSE-style error in interpretable target units |
| **R² (Coeff. of Determination)** | \`1 - (Σ(yᵢ - ŷᵢ)² / Σ(yᵢ - ȳ)²)\` | Unitless (≤ 1) | High | Comparing how much variance your model explains vs. predicting the mean |

> [!WARNING]
> **R² can be negative** on a test set if your model performs worse than simply predicting the average value \`ȳ\`! Choose metrics that match the decision. Use validation data to compare models and reserve the test set for a final independent evaluation.

---

### 5. Apartment rents with scikit-learn 1.4 or newer

\`\`\`python
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score
from sklearn.model_selection import train_test_split

# Sample data: apartment area (sq m) -> monthly rent ($)
X = np.array([[30], [45], [50], [65], [80], [95], [110], [125]])
y = np.array([620, 890, 960, 1210, 1480, 1720, 1990, 2240])

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

model = LinearRegression()
model.fit(X_train, y_train)
preds = model.predict(X_test)

print(f"Slope (coef):     {model.coef_[0]:.2f} $/sq m")
print(f"Intercept:        {model.intercept_:.2f} $")
print(f"Test MAE:         {mean_absolute_error(y_test, preds):.2f} $")
print(f"Test RMSE:        {root_mean_squared_error(y_test, preds):.2f} $")
print(f"Test R^2:         {r2_score(y_test, preds):.4f}")
# Example Output:
# Slope (coef):     17.10 $/sq m
# Intercept:        105.45 $
# Test MAE:         12.57 $
# Test RMSE:        12.79 $
# Test R^2:         0.9991
\`\`\`

---

### 6. Common Mistakes & Overfitting Fixes

\`\`\`python
# WRONG: passing a 1D array for X raises ValueError in scikit-learn
# model.fit([30, 45, 50], [620, 890, 960])

# RIGHT: reshape single-feature input to 2D (n_samples, 1)
X_2d = np.array([30, 45, 50]).reshape(-1, 1)
\`\`\`

> [!TIP]
> Choose regularization strength on validation data. Ridge penalizes squared coefficients and can stabilize correlated estimates. Lasso penalizes absolute coefficients and can set some to zero, even when those features are useful but redundant.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Fast to train and predict (\`O(p)\` per prediction) | Cannot capture curved/nonlinear patterns without feature engineering |
| Highly interpretable weights (\`βᵢ\`) | Sensitive to extreme outliers (MSE squares large residuals) |
| Strong, low-variance baseline on small datasets | Extrapolating far beyond the training range of \`X\` is unreliable |

**Examples** include rent prediction and energy demand estimation. Compare against a simple constant baseline and check residuals for patterns the model missed.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between Linear Regression and Logistic Regression?
Linear Regression predicts a **continuous number** (e.g., price or temperature) using MSE loss. Logistic Regression predicts **class probabilities** between 0 and 1 via the sigmoid function using log-loss (binary cross-entropy).
:::

:::qa Why does a single outlier hurt OLS Linear Regression so much?
Because Ordinary Least Squares minimizes **squared** residuals: an error 10× larger produces a 100× larger penalty, pulling the fitted slope strongly toward the outlier.
:::

:::qa Does Linear Regression require feature scaling?
With a fitted intercept and full rank, rescaling features by nonzero constants preserves OLS predictions in exact arithmetic. Scaling can improve numerical conditioning and gradient descent. For Ridge and Lasso it changes the effective penalty per feature. Fit any scaler on training data alone.
:::
`,

  "mlc-10": `
## Examples, Features (\`X\`) and Labels (\`y\`) — Complete Guide

For single-output supervised learning on tables, align two structures. The **feature matrix \`X\`** contains one row of clues per example. The **target vector \`y\`** contains one answer per row, in exactly the same order.

> [!NOTE]
> Picture a stack of study flashcards: \`X\` is the front of every card, \`y\` is the back. Row \`i\` of \`X\` must **always** correspond to entry \`i\` of \`y\`.

### Terminology Cheat Sheet

| ML Term | Shape (Typical) | Email Spam Example |
| --- | --- | --- |
| Example (row / sample) | 1 row of \`X\` + 1 item of \`y\` | One email message |
| Feature (column / attribute) | Column of \`X\` | \`link_count\`, \`has_attachment\` |
| Feature matrix \`X\` | \`(n_samples, n_features)\` | \`[[0], [4], [3]]\` |
| Label / Target \`y\` | \`(n_samples,)\` | \`[0, 1, 1]\` |

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: sorting features independently breaks row alignment!
features = [0, 4, 3]
labels = [0, 1, 0]
X_sorted = sorted(features)   # [0, 3, 4]
# Now 3 links incorrectly gets label 1 and 4 links gets 0. Sort pairs instead.
print(sorted(zip(features, labels)))  # [(0, 0), (3, 0), (4, 1)]

# RIGHT: keep pairs together or use sklearn.model_selection.train_test_split
from sklearn.model_selection import train_test_split
X = [[0], [4], [3], [1]]
y = [0, 1, 1, 0]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.5, random_state=42)
\`\`\`

> [!WARNING]
> **Target leakage** occurs when features reveal information about the answer that would be unavailable at prediction time. Using a later refund decision to predict fraud at checkout can make offline accuracy look better than live performance.

### Quick Interview & Revision Q&A

:::qa Why does scikit-learn expect \`X\` to be 2D (\`(n, 1)\`) even for a single feature?
Estimators treat axis 0 as samples and axis 1 as features uniformly, so a single feature must have shape \`(n_samples, 1)\` rather than 1D \`(n_samples,)\`.
:::

:::qa Why inspect class balance in \`y\` before training?
If 95% of labels are \`0\`, a constant baseline predicting \`0\` achieves 95% accuracy. Checking class balance tells you whether accuracy is misleading and whether you need precision/recall or F1.
:::
`,

  "dln-10": `
## Vectors and Dot Products — Complete Guide

The **dot product** is a central operation in many neural network layers, from a single perceptron to a multi-head Transformer. It takes an input vector **x** and a weight vector **w** of the same length and collapses them into a single scalar score.

> [!NOTE]
> Formula: \`x · w = x_1*w_1 + x_2*w_2 + ... + x_n*w_n\`. Geometrically, the dot product measures how strongly two vectors point in the same direction, scaled by both lengths.

### Step-by-Step Worked Calculation

For \`x = [2, 3]\` and \`w = [4, -1]\`:

| Position \`i\` | Input \`x_i\` | Weight \`w_i\` | Product \`x_i * w_i\` | Effect on Score |
| --- | --- | --- | --- | --- |
| \`0\` | \`2\` | \`4\` | \`8\` | Pushes score up |
| \`1\` | \`3\` | \`-1\` | \`-3\` | Pulls score down |
| **Sum** | — | — | **\`5\`** | Final dot product |

### Calculate the same score three ways

Run these examples with Python 3.10 or newer. The first pairs values by position, multiplies each pair and adds the products. NumPy and PyTorch provide vector operations for the same calculation.

\`\`\`python
import numpy as np
import torch

values, weights = [2.0, 3.0], [4.0, -1.0]
print(sum(a * b for a, b in zip(values, weights, strict=True)))  # 5.0
print(np.dot(values, weights))  # 5.0

x = torch.tensor([2.0, 3.0])
w = torch.tensor([4.0, -1.0])
score = torch.dot(x, w)
print(score.item())
# Output: 5.0
\`\`\`

| Property | Behavior | Takeaway |
| --- | --- | --- |
| Commutative for real vectors | \`x · w = w · x\` | A sequential sum uses linear time and constant auxiliary space |
| Linear scaling | \`(2x) · w == 2(x · w)\` | Predictable gradient (\`∂(x·w)/∂w = x\`) |
| Length mismatch | \`zip\` truncates silently; \`torch.dot\` raises \`RuntimeError\` | Always validate shapes! |

> [!WARNING]
> Python’s \`zip(a, b)\` silently stops at the shorter list if lengths differ. In production Python use \`zip(a, b, strict=True)\`, and in PyTorch/NumPy rely on explicit shape checks.

### Quick Interview & Revision Q&A

:::qa What does a dot product of \`0\` mean for two nonzero vectors?
The vectors are orthogonal (perpendicular at 90 degrees): they share no directional alignment.
:::

:::qa Why isn’t stacking multiple dot-product layers enough to learn nonlinear patterns?
Composing linear maps gives another linear map. Adding biases makes the maps affine, and combining them still gives a single affine map. Nonlinear activations such as ReLU allow a network to learn bends in the relationship.
:::
`,

  "tf-10": `
## Running TensorFlow Locally — Complete Guide

Start by checking three separate things. Can the Python interpreter you selected import TensorFlow? Which devices does TensorFlow detect? Can it compute a known result? Adding two numbers checks the basic runtime. It does not prove that an accelerator handled the operation.

> [!NOTE]
> Use a separate environment for each project. After creating it, run the activation command for your operating system without the comment marker before installing packages. Confirm \`python -m pip --version\` points inside \`.venv\`.

### Standard Local Setup & Verification Workflow

\`\`\`bash
python -m venv .venv
# Windows PowerShell: .\\.venv\\Scripts\\Activate.ps1
# macOS or Linux shell: source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install tensorflow
\`\`\`

\`\`\`python
import tensorflow as tf

print("TensorFlow version:", tf.__version__)
print("Physical devices:", tf.config.list_physical_devices())
print("Smoke test:", tf.add(2, 3).numpy())
# Example Output:
# TensorFlow version: 2.16.1
# Physical devices: [PhysicalDevice(name='/physical_device:CPU:0', device_type='CPU')]
# Smoke test: 5
\`\`\`

### Interpreting the output

The first line identifies the installed package. The second lists devices visible to the runtime. The last line converts the result to a value you can inspect. A CPU and the answer 5 are enough to continue the introductory exercises.

For NVIDIA acceleration, check the [TensorFlow installation guide](https://www.tensorflow.org/install/pip) for supported Python versions and drivers. TensorFlow 2.10 was the last release with native Windows CUDA support. For newer releases on Windows, use a supported WSL2 environment and run the Linux installation commands inside it. A virtual environment created on Windows cannot simply be reused inside Linux.

### Device Selection & Common Pitfalls

| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| \`ModuleNotFoundError: tensorflow\` | Installed in a different Python/venv | Run python -m pip show tensorflow in the same shell and check the selected interpreter |
| Only \`CPU\` listed on GPU machine | CUDA/cuDNN mismatch or CPU-only build | Check operating system support, driver compatibility and package selection first |
| Slow first step, fast later steps | Graph tracing / kernel warmup | Warm up until timings stabilize, synchronize results and compare several runs |

> [!TIP]
> Compare version numbers as integer tuples like \`(2, 16) >= (2, 15)\`, never as strings—because string comparison says \`"2.9" > "2.16"\`!

### Quick Interview & Revision Q&A

:::qa Why does \`tf.add(2, 3).numpy()\` work without a session in TensorFlow 2?
TensorFlow 2 uses **eager execution** by default, evaluating operations immediately just like standard Python and NumPy.
:::

:::qa When can a GPU actually be slower than a CPU?
For small inputs, kernel launch and data transfer can take longer than the CPU calculation. Compare the end-to-end time on your workload, including any transfers needed to use the result.
:::
`,

  "pt-10": `
## Installing PyTorch — Complete Guide

PyTorch packages depend on the operating system and compute platform. Choose a supported build, then check which devices the running process can use. The example below uses the CPU if no supported accelerator is available.

> [!NOTE]
> A wheel is an installable Python package. A CPU build is enough for the tensor example below. Some operations depend on the backend, and floating-point results may differ slightly between devices. Compare approximate results with a tolerance appropriate to the data.

### Install into the interpreter you will use

Create a project environment with \`python -m venv .venv\` and activate it. In the [official PyTorch selector](https://pytorch.org/get-started/locally/), choose your operating system, pip, Python and a supported compute platform. Choose CPU if you are unsure. Run the suggested command inside that environment and use \`python -m pip show torch\` to check the package location.

The script below tests CUDA first, then the Apple Metal backend (MPS), then falls back to CPU. It puts all three numbers on the selected device and adds them there. Predict the result before running it. The sum should be 1 + 2 + 3 = 6 on each supported device.

### Platform & Device Selection Matrix

| Hardware | Device String | Availability Check | Typical Use |
| --- | --- | --- | --- |
| Any laptop / CI | \`"cpu"\` | Always available | Prototyping, debugging, small models |
| NVIDIA GPU | \`"cuda"\` | \`torch.cuda.is_available()\` | Training & high-throughput inference |
| Supported Apple hardware | \`"mps"\` | \`torch.backends.mps.is_available()\` | Local Mac GPU acceleration |

### Device-Agnostic Preflight Script

\`\`\`python
import torch

if torch.cuda.is_available():
    device = torch.device("cuda")
elif getattr(torch.backends, "mps", None) and torch.backends.mps.is_available():
    device = torch.device("mps")
else:
    device = torch.device("cpu")

x = torch.tensor([1.0, 2.0, 3.0], device=device)
print("PyTorch:", torch.__version__, "| Device:", device, "| Sum:", x.sum().item())
# Example Output: PyTorch: 2.5.1 | Device: cpu | Sum: 6.0
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# These two length-three tensors must be on the same device for addition.
a = torch.ones(3, device="cpu")
# On a CUDA machine the following would create a mismatched pair.
# b = torch.ones(3, device="cuda")
# c = a + b  -> RuntimeError: Expected all tensors to be on the same device!

# RIGHT: move both tensors to the shared device variable
a = torch.ones(3, device=device)
b = torch.ones(3, device=device)
c = a + b
\`\`\`

> [!TIP]
> Estimate raw tensor RAM with \`num_elements * dtype_bytes\`: \`float32\` = 4 bytes, \`float16\`/\`bfloat16\` = 2 bytes, \`int8\` = 1 byte.

### Quick Interview & Revision Q&A

:::qa Why call \`.item()\` on a single-element PyTorch tensor when logging?
\`.item()\` converts a single value into a Python number. Logging that number avoids retaining a reference to the computation graph through the log. Extracting a value from a GPU can force synchronization, so frequent logging may slow training.
:::

:::qa Why pin exact PyTorch versions in \`requirements.txt\`?
Minor releases can change default kernels, dtype promotion rules, or CUDA requirements; pinning removes one source of variation. Record the data revision, seeds, device and driver as well.
:::
`,

  "cv-10": `
## Pixels and Resolution — Complete Guide

A digital photograph can be represented as a grid of **pixels**. Width and height count columns and rows. Their product counts pixels. Their ratio describes the shape of the image. A channel is one measurement per pixel, such as red intensity.

For a 4 × 3 RGB image, each of 12 positions stores three values. At one byte per value the raw data occupy 36 bytes. Converting the same values to 32-bit floats takes 144 bytes without adding any pixels. A compressed file on disk can have a very different size.

> [!NOTE]
> Multiply both dimensions by \`k\` and the pixel count scales by \`k²\`. The same factor applies to a packed pixel buffer if the channel count and bytes per value stay fixed. Here 1 kB is 1,000 bytes and 1 MB is 1,000,000 bytes.

### Resolution & Uncompressed Memory Table (8-bit, 1 byte/channel)

| Format | Width × Height | Total Pixels | Grayscale (1 ch) | RGB (3 ch) |
| --- | --- | --- | --- | --- |
| Tiny icon | \`32 × 32\` | \`1,024\` | \`1.0 kB\` | \`3.1 kB\` |
| ImageNet crop | \`224 × 224\` | \`50,176\` | \`50.2 kB\` | \`150.5 kB\` |
| VGA | \`640 × 480\` | \`307,200\` | \`307.2 kB\` | \`921.6 kB\` |
| Full HD (1080p) | \`1920 × 1080\` | \`2,073,600\` | \`2.07 MB\` | \`6.22 MB\` |

### Width × Height vs. Array Shape \`(H, W)\`

\`\`\`python
import numpy as np

# An image 4 pixels wide and 3 pixels tall has NumPy shape (height=3, width=4)
img = np.zeros((3, 4), dtype=np.uint8)
print("Shape (H, W):", img.shape)   # (3, 4)
print("Total pixels:", img.size)    # 12
print("Raw bytes:", img.nbytes)     # 12
\`\`\`

> [!WARNING]
> In the array above, pixel \`(x=2, y=1)\` is \`img[1, 2]\` because row comes first. Common color layouts are \`(height, width, channels)\` for OpenCV and \`(channels, height, width)\` for PyTorch vision models. Inspect the shape before cropping.

### Quick Interview & Revision Q&A

:::qa Can a 200 kB JPEG use more than 6 MB when decoded?
Yes. Compressed file size alone cannot tell you the decoded size. A 1920 × 1080 image decoded as 8-bit RGB needs 6,220,800 bytes for its pixels. A grayscale decode needs one third as much. Changing the same RGB array to float32 multiplies its pixel storage by four.
:::

:::qa What happens if you resize a 16:9 image directly to \`224 × 224\` without preserving aspect ratio?
The width shrinks relative to the height, so circles become tall ellipses. Using the same resize in training and inference keeps preprocessing consistent but leaves the distortion. To preserve shape, resize proportionally and pad or crop.
:::
`,

  "nlp-10": `
## Documents and Sentences — Complete Guide

**Segmentation** divides text into useful units. A document may be an entire support ticket. For search you might split it into paragraphs or sentences. A model that accepts the whole short ticket can tokenize it directly.

> [!NOTE]
> Keep enough context for each unit to make sense. In “The battery failed. It was replaced.” the second sentence depends on the first. Consider keeping the pair together for retrieval.

### Baseline Splitting vs. Real-World Edge Cases

| Input Text | Naive \`text.split('.')\` Result | What Went Wrong? |
| --- | --- | --- |
| \`"Cats sleep. Dogs run. "\` | \`["Cats sleep", " Dogs run", " "]\` | Leading space and a final piece containing one space |
| \`"Dr. Lee arrived."\` | \`["Dr", " Lee arrived", ""]\` | Abbreviation period treated as sentence end |
| \`"Cost is 3.50 USD."\` | \`["Cost is 3", "50 USD", ""]\` | Decimal point splits a number in half |
| \`"Wait... really?!"\` | \`["Wait", "", "", " really?!"]\` | Ellipsis and \`?!\` missed or fragmented |

### Clean Baseline vs. Regex Multi-Punctuation

\`\`\`python
import re

doc = "Cats sleep. Dogs run! Ready?"
# Split on one or more sentence-ending marks, strip whitespace, drop empties
sentences = [s.strip() for s in re.split(r"[.!?]+", doc) if s.strip()]
print(len(sentences), sentences)
# Output: 3 ['Cats sleep', 'Dogs run', 'Ready']
\`\`\`

> [!TIP]
> Compare your baseline with a segmenter on labeled examples from your domain. The [spaCy Sentencizer](https://spacy.io/api/sentencizer) uses punctuation rules. Its dependency parser can predict boundaries using a trained model. Check abbreviations, decimals, quotes and the punctuation of each language you support.

### Complexity & Pipeline Impact

- **Time Complexity:** \`O(n)\` linear scan over the \`n\` characters in the document.
- **Retrieval impact** — broken boundaries can separate a claim from its conditions. Check whether the retrieved passages still contain the evidence needed to answer each question.

### Quick Interview & Revision Q&A

:::qa Why must we filter \`if s.strip()\` after splitting on punctuation?
A sentence ending with \`.\` produces an empty string after the final delimiter; dropping empty/whitespace-only pieces avoids phantom empty documents in downstream counts.
:::

:::qa When is naive regex sentence splitting acceptable?
Only on controlled, normalized text without abbreviations or decimals—or as a fast baseline while measuring segmentation error on a real sample.
:::
`
});
