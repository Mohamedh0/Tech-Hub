// Rich, self-contained GeeksforGeeks-style tutorial articles for Deep Learning.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "dln-00": `
## What Does an Artificial Neuron Do? — Complete Guide

An **artificial neuron** combines input features using weights, adds a bias and applies an activation. A classical perceptron uses a hard threshold. Modern networks often use continuous functions so gradients can guide learning.

> [!NOTE]
> Think of an artificial neuron as a weighted voting committee: each input casts a vote, each weight decides how much you trust that voter, the bias sets your default skepticism before any votes arrive, and the activation function converts the tally into a final decision or signal.

---

### 1. Anatomy & Mathematical Equations

| Stage | Name | Equation | Role |
| --- | --- | --- | --- |
| **1. Affine combination** | Pre-activation | \`z = wᵀx + b\` | Weighted sum with an offset |
| **2. Nonlinear Mapping** | Activation output | \`a = f(z)\` | Introduces nonlinearity or bounds output (e.g., ReLU, Sigmoid) |

- **Inputs (\`xᵢ\`):** Observed feature values for one example (e.g., hours studied, attendance rate).
- **Weight \`wᵢ\`** — increasing \`xᵢ\` by one unit changes the score by \`wᵢ\` with other inputs fixed. A larger weight may just reflect smaller input units.
- **Bias (\`b\`):** Learned offset that shifts the decision threshold left or right without depending on \`x\`.
- **Pre-activation (\`z\`):** Raw unbounded linear score before applying \`f\`.
- **Activation (\`a\`):** Final scalar output sent to the next layer or used as a prediction.

---

### 2. Core Rules & Geometric Interpretation

| Property | What It Means | Practical Check | What Happens If Violated |
| --- | --- | --- | --- |
| **Linear boundary** | With nonzero weights, thresholding \`z\` at zero gives a hyperplane | Plot \`z = 0\` | A single straight boundary cannot separate XOR on the original inputs |
| **Bias Freedom** | Without \`b\`, the boundary \`wᵀx = 0\` is forced through the origin \`(0, 0)\` | Inspect \`layer.bias\` is not disabled unnecessarily | Model fails whenever all-zero inputs should not sit on the boundary |
| **Feature Scaling** | Inputs on wildly different scales distort weight magnitudes | Normalize features to similar ranges (e.g., mean 0, std 1) | Gradient updates oscillate and converge slowly |
| **Differentiable \`f(z)\`** | Smooth (or piecewise-smooth) activations allow gradient-based learning | Use ReLU, Sigmoid, or Tanh instead of a hard step function | Step functions have zero gradient almost everywhere and cannot train with backprop |

---

### 3. Worked Hand-Calculation Example

Suppose a neuron predicts whether a student passes an exam from two inputs: \`x₁ = 4\` (hours studied) and \`x₂ = 0.8\` (homework score), with weights \`w₁ = 0.5\`, \`w₂ = 2.0\`, and bias \`b = -2.5\`:

| Term | Input \`xᵢ\` | Weight \`wᵢ\` | Contribution \`wᵢ · xᵢ\` | Running Total |
| --- | --- | --- | --- | --- |
| Feature 1 | \`4.0\` | \`0.5\` | \`+2.0\` | \`2.0\` |
| Feature 2 | \`0.8\` | \`2.0\` | \`+1.6\` | \`3.6\` |
| Bias \`b\` | \`1\` (implicit) | \`-2.5\` | \`-2.5\` | **\`z = 1.1\`** |

Applying two common activation functions to \`z = 1.1\`:
- **ReLU:** \`max(0, 1.1) = 1.1\`
- **Sigmoid** gives \`1 / (1 + exp(−1.1)) ≈ 0.7503\`. This is a model estimate. Check against observed outcomes before trusting it as a probability.

---

### 4. Biological Neuron vs. Artificial Neuron

| Dimension | Biological Neuron | Artificial Neuron |
| --- | --- | --- |
| **Inputs** | Chemical signals at dendrites | Floating-point vector \`x\` |
| **Connection Strength** | Synaptic efficacy | Learnable weight vector \`w\` |
| **Firing Mechanism** | Asynchronous electrical spikes | Deterministic function \`f(wᵀx + b)\` |
| **Learning Rule** | Local synaptic plasticity | Global gradient descent via backpropagation |

> [!WARNING]
> An artificial neuron is a **mathematical abstraction**, not a literal simulation of brain tissue. Treating it as a clean linear dot product plus nonlinearity makes debugging shapes and gradients far easier.

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn

# Single artificial neuron: 2 inputs -> 1 output
neuron = nn.Linear(in_features=2, out_features=1)

# Manually set weights and bias to match the hand calculation
with torch.no_grad():
    neuron.weight.copy_(torch.tensor([[0.5, 2.0]]))
    neuron.bias.copy_(torch.tensor([-2.5]))

x = torch.tensor([[4.0, 0.8]])        # shape: (batch=1, features=2)
z = neuron(x)                         # pre-activation: w^T x + b
a_relu = torch.relu(z)
a_sigmoid = torch.sigmoid(z)

print(f"Pre-activation z: {z.item():.4f}")
print(f"ReLU output:      {a_relu.item():.4f}")
print(f"Sigmoid output:   {a_sigmoid.item():.4f}")
# Example Output:
# Pre-activation z: 1.1000
# ReLU output:      1.1000
# Sigmoid output:   0.7503
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

# Identical hidden units with identical outgoing weights can stay symmetric under training.
w_bad = torch.zeros(4, 2)

# nn.Linear uses random initialization to help break symmetry.
layer = torch.nn.Linear(2, 4)
print("Weight shape:", layer.weight.shape)  # torch.Size([4, 2])
\`\`\`

> [!TIP]
> Notice that \`nn.Linear(in_features=2, out_features=4)\` stores \`weight\` with shape \`(out_features, in_features)\` = \`(4, 2)\` and computes \`x @ W.T + b\`.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| A single score is inexpensive to compute | A single threshold on this score only gives a linear boundary |
| Common activations support gradient training | ReLU has a corner at zero and input scale can affect optimization |
| Composes effortlessly into deep, parallel GPU layers | Weights of individual hidden neurons are rarely human-interpretable |

**Real-world uses:** Binary logistic classifiers, linear regression heads, attention projection units, and the foundational unit inside every MLP, CNN, and Transformer.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can a single artificial neuron not solve the XOR problem?
XOR labels \`(0,1)\` and \`(1,0)\` positive and the opposite corners negative. No single straight line separates them. A nonlinear hidden layer or additional features such as \`x₁x₂\` can make this possible.
:::

:::qa What role does the bias term \`b\` play in a neuron?
The bias shifts the activation threshold independently of the inputs. Without a bias, \`wᵀx = 0\` must always pass through the origin, severely restricting which decision boundaries the neuron can represent.
:::

:::qa How does a single neuron with sigmoid activation relate to Logistic Regression?
They are mathematically identical: \`p = σ(wᵀx + b)\` trained with binary cross-entropy loss is Logistic Regression.
:::
`,

  "dln-01": `
## Batches, Features and Weights — Complete Guide

A batch is a group of examples processed together. For a dense layer, stack \`B\` feature vectors of length \`D\` as rows of \`X\`. Multiplication by a \`(D, H)\` matrix produces \`H\` scores per example. The same calculation works for one row.

> [!NOTE]
> \`Z = XW + b\` expresses all \`B × H\` dot products plus offsets at once. This lets optimized matrix multiplication routines exploit parallel hardware. For small inputs, overhead can dominate.

---

### 1. Tensor Shapes & Dimension Contracts

| Tensor | Symbol | Shape | Meaning |
| --- | --- | --- | --- |
| **Input Batch** | \`X\` | \`(B, D)\` | \`B\` samples (rows), each with \`D\` features (columns) |
| **Weight Matrix** | \`W\` | \`(D, H)\` | Connects \`D\` input features to \`H\` output units |
| **Bias Vector** | \`b\` | \`(H,)\` | One offset per output unit (broadcast across all \`B\` rows) |
| **Output Batch** | \`Z\` | \`(B, H)\` | \`B\` samples, each now represented by \`H\` new features |

- **Inner Dimension Rule:** For \`X @ W\` to be valid, the **columns of \`X\` (\`D\`) must equal the rows of \`W\` (\`D\`)**.
- **Output Shape Rule:** The inner \`D\` cancels out, leaving \`(B, D) @ (D, H) -> (B, H)\`.
- With bias, a dense layer has \`D × H + H\` parameters. Without bias it has \`D × H\`. Both counts are independent of batch size.

---

### 2. Core Rules for Matrix Batching

| Rule | What It Means | How to Verify | What Happens If Violated |
| --- | --- | --- | --- |
| **Batch-First Convention** | Axis \`0\` is the batch axis in this example. Sequence-first layers may place time first. Check the layer contract for \`B\` | Print \`X.shape\` before passing to a layer | Mixing \`(D, B)\` and \`(B, D)\` causes shape errors or silent corruption when \`B == D\` |
| **Row Independence** | Row \`i\` of \`Z\` depends only on row \`i\` of \`X\` (in standard dense layers) | Shuffling rows of \`X\` permutes rows of \`Z\` identically | Cross-sample leakage if you accidentally transpose or reshape across batch boundaries |
| **Bias Broadcasting** | \`b\` of shape \`(H,)\` is added identically to every row of \`(B, H)\` | Check \`(X @ W + b).shape == (B, H)\` | Adding a \`(B,)\` vector instead fails or broadcasts along the wrong axis |
| **Parameter Invariance** | Changing \`B\` changes activation memory, not weight count | Inspect \`sum(p.numel() for p in layer.parameters())\` | Expecting model size to shrink when you reduce batch size |

---

### 3. Worked Hand-Calculation Example

Let batch size \`B = 2\`, input features \`D = 3\`, output units \`H = 2\`:
- \`X = [[1, 2, 0], [3, -1, 2]]\` — shape \`(2, 3)\`
- \`W = [[1, 0], [0, 2], [-1, 1]]\` — shape \`(3, 2)\`
- \`b = [0.5, -1.0]\` — shape \`(2,)\`

| Sample \`i\` | Output Unit \`0\` (\`x · w₀ + b₀\`) | Output Unit \`1\` (\`x · w₁ + b₁\`) | Result Row \`Z[i]\` |
| --- | --- | --- | --- |
| Sample \`0\`: \`[1, 2, 0]\` | \`1(1) + 2(0) + 0(-1) + 0.5 = 1.5\` | \`1(0) + 2(2) + 0(1) - 1.0 = 3.0\` | \`[1.5, 3.0]\` |
| Sample \`1\`: \`[3, -1, 2]\` | \`3(1) + (-1)(0) + 2(-1) + 0.5 = 1.5\` | \`3(0) + (-1)(2) + 2(1) - 1.0 = -1.0\` | \`[1.5, -1.0]\` |

Parameter count: \`3 × 2 + 2 = 8\` parameters. Output shape: \`(2, 2)\`.

---

### 4. PyTorch vs. TensorFlow Weight Storage Convention

| Framework | Layer API | Stored Weight Shape | Internal Computation |
| --- | --- | --- | --- |
| **PyTorch** | \`nn.Linear(D, H)\` | \`(H, D)\` | \`X @ W.T + b\` |
| **TensorFlow / Keras** | \`layers.Dense(H)\` | \`(D, H)\` | \`X @ W + b\` |
| **NumPy (manual)** | \`X @ W + b\` | \`(D, H)\` | \`X @ W + b\` |

> [!WARNING]
> To transfer a standard Keras Dense kernel into a PyTorch Linear weight, transpose the kernel. Even a square matrix can pass the shape check with its values in the wrong order. Compare outputs on a known example.

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch

X = torch.tensor([[1.0, 2.0, 0.0],
                  [3.0, -1.0, 2.0]])          # (B=2, D=3)
W = torch.tensor([[1.0, 0.0],
                  [0.0, 2.0],
                  [-1.0, 1.0]])               # (D=3, H=2)
b = torch.tensor([0.5, -1.0])                 # (H=2,)

Z = X @ W + b
print("Input shape:", tuple(X.shape))
print("Weight shape:", tuple(W.shape))
print("Output shape:", tuple(Z.shape))
print("Output Z:\\n", Z)
# Example Output:
# Input shape: (2, 3)
# Weight shape: (3, 2)
# Output shape: (2, 2)
# Output Z:
#  tensor([[ 1.5000,  3.0000],
#          [ 1.5000, -1.0000]])
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn as nn

layer = nn.Linear(3, 2)

# nn.Linear accepts one feature vector or a batch.
single_1d = torch.tensor([1.0, 2.0, 0.0])  # (3,) gives a (2,) output here

# Add a batch axis when downstream code expects (B, H).
single_2d = single_1d.unsqueeze(0)
out = layer(single_2d)
print("Safe batched shape:", tuple(out.shape)) # (1, 2)
\`\`\`

> [!TIP]
> Annotate tensor shapes in comments like \`# (B, D)\` and \`# (B, H)\` at every layer boundary—it is the fastest way to catch dimension mismatches before running training.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Matrix multiplication supports parallel execution | For fixed H the output stores B × H values. Peak memory depends on other operations too. |
| Clean, loop-free mathematical notation | Very large dense layers (\`D × H\`) can dominate parameter counts |
| Consistent API across tabular, image, and sequence models | Requires padding or bucketing when samples have variable lengths |

**Real-world uses:** Mini-batch MLP training, Transformer feed-forward blocks (\`(B, T, D) @ (D, H)\`), and batched embedding projections in recommender systems.

---

### 8. Quick Interview & Revision Q&A

:::qa If you double the batch size \`B\` from 32 to 64, how does the number of weights in \`nn.Linear(128, 64)\` change?
The layer has \`128 × 64 = 8,192\` weights and 64 biases, or 8,256 parameters in both cases. The output grows from 32 to 64 rows.
:::

:::qa Why does \`X @ W + b\` work when \`X @ W\` is \`(32, 64)\` and \`b\` is \`(64,)\`?
Through **broadcasting**: the framework virtually stretches \`b\` across axis 0 so the same 64 bias values are added to every one of the 32 rows without copying memory.
:::

:::qa What is the parameter count of a 2-layer MLP with dimensions \`10 -> 32 -> 3\`?
Layer 1 has \`10 × 32 + 32 = 352\` parameters; Layer 2 has \`32 × 3 + 3 = 99\` parameters; total = **451** learnable parameters.
:::
`,

  "dln-02": `
## Activations and Hidden Layers — Complete Guide

A **hidden layer** sits between the input layer and the output layer, transforming raw features into progressively more abstract internal representations. An **activation function** is the nonlinear function applied element-wise to each hidden layer’s output so the network can bend, curve, and compose decision boundaries instead of collapsing into a single straight line.

> [!NOTE]
> Without nonlinear activation functions, stacking 100 linear layers \`W₁₀₀(...W₂(W₁x))\` algebraically collapses into a **single** linear layer \`W_combined · x\`. Nonlinearity is what gives deep networks their expressive power.

---

### 1. Major Activation Functions & Equations

| Activation | Formula \`f(z)\` | Output Range | Derivative \`f'(z)\` | Best Used For |
| --- | --- | --- | --- | --- |
| **ReLU** | \`max(0,z)\` | \`[0,∞)\` | 0 below zero, 1 above. At zero the derivative is undefined and PyTorch uses 0. | Hidden layers |
| **Leaky ReLU** | \`max(z, αz)\` for \`0 < α < 1\` | All real values | Slope α below zero, 1 above, undefined at zero | Keeps a gradient for negative inputs |
| **GELU** | \`z · Φ(z)\` (Gaussian CDF) | \`[-0.17, ∞)\` | Smooth everywhere | Modern Transformers & LLMs (BERT, GPT) |
| **Sigmoid (\`σ\`)** | \`1 / (1 + e^(-z))\` | \`(0, 1)\` | \`σ(z)(1 - σ(z))\` | Binary classification **output** layer, gates |
| **Tanh** | \`(e^z - e^(-z)) / (e^z + e^(-z))\` | \`(-1, 1)\` | \`1 - tanh²(z)\` | Zero-centered hidden states, RNNs/LSTMs |

---

### 2. Core Rules & Failure Modes

| Phenomenon | What It Means | Symptom | How to Fix |
| --- | --- | --- | --- |
| **Vanishing gradients** | Sigmoid and tanh flatten at large positive and negative inputs | Early layers may change slowly | Check activation scales and gradient norms |
| **Inactive ReLU** | Nonpositive inputs give zero gradient through this unit in PyTorch | Output stays zero across many batches | Inspect initialization, inputs and learning rate. Earlier layers can still change those inputs. |
| **Linear Collapse** | Omitting activations between \`Linear\` layers | The stack represents a single affine map | Insert an activation after every hidden linear layer (not after final logits!) |
| **Output Mismatch** | Putting ReLU on the final regression/logit layer | Predictions are clipped at \`0\` and cannot be negative | Keep the final layer linear for regression or cross-entropy logits |

---

### 3. Activation outputs and slopes by hand

Take input \`z = [-2.0, -0.5, 0.0, 1.0, 3.0]\` and compare activation outputs and slopes:

| Input \`z\` | ReLU \`max(0, z)\` | Leaky ReLU (\`α=0.1\`) | Sigmoid \`σ(z)\` | Sigmoid Slope \`σ'(z)\` | Tanh \`tanh(z)\` |
| --- | --- | --- | --- | --- | --- |
| \`-2.0\` | \`0.00\` | \`-0.20\` | \`0.119\` | \`0.105\` | \`-0.964\` |
| \`-0.5\` | \`0.00\` | \`-0.05\` | \`0.378\` | \`0.235\` | \`-0.462\` |
| \`0.0\` | \`0.00\` | \`0.00\` | \`0.500\` | \`0.250\` (max!) | \`0.000\` |
| \`1.0\` | \`1.00\` | \`1.00\` | \`0.731\` | \`0.197\` | \`0.762\` |
| \`3.0\` | \`3.00\` | \`3.00\` | \`0.953\` | \`0.045\` (saturated) | \`0.995\` |

Along a path through ten sigmoid activations, their derivatives alone multiply to at most \`0.25¹⁰ ≈ 0.000000954\`. Weight factors and additional paths also affect the full gradient, so this bound applies only to the activation factors.

---

### 4. Width vs. Depth in Hidden Layers

| Design Choice | What It Increases | Trade-off |
| --- | --- | --- |
| **More Width** (more units per layer) | Capacity to memorize local patterns in one step | Parameter count grows quadratically \`O(H²)\` between hidden layers |
| **More Depth** (more stacked layers) | Compositional hierarchy (edges -> shapes -> objects) | Harder optimization without ReLU/GELU, normalization, and skip connections |

> [!TIP]
> Start with **1–2 hidden layers** using **ReLU** (tabular/vision) or **GELU** (text/Transformers), verify the model can overfit a tiny batch, and only then scale depth or width.

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn

# Learn XOR from its two raw inputs with a nonlinear hidden layer.
X = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y = torch.tensor([[0.], [1.], [1.], [0.]])

torch.manual_seed(0)
model = nn.Sequential(
    nn.Linear(2, 8),
    nn.ReLU(),          # Hidden activation enables nonlinear boundary
    nn.Linear(8, 1)     # Raw logits (no activation here; BCEWithLogitsLoss applies sigmoid)
)

opt = torch.optim.Adam(model.parameters(), lr=0.05)
loss_fn = nn.BCEWithLogitsLoss()

for _ in range(300):
    opt.zero_grad()
    loss = loss_fn(model(X), y)
    loss.backward()
    opt.step()

probs = torch.sigmoid(model(X)).detach().squeeze()
print("XOR probabilities:", [round(p.item(), 3) for p in probs])
# PyTorch 2.6 CPU example, rounded to three decimals
# XOR probabilities: [0.0, 0.999, 1.0, 0.001]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch.nn as nn

# WRONG: applying ReLU after the final classification layer destroys negative logits!
bad_net = nn.Sequential(
    nn.Linear(10, 32),
    nn.ReLU(),
    nn.Linear(32, 3),
    nn.ReLU()  # BUG: negative logits get clamped to 0!
)

# RIGHT: keep the final layer raw (linear) for CrossEntropyLoss or regression
good_net = nn.Sequential(
    nn.Linear(10, 32),
    nn.ReLU(),
    nn.Linear(32, 3)
)
\`\`\`

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| With enough units a ReLU network can approximate continuous functions on a compact domain | The approximation result gives no guarantee that training finds those weights |
| ReLU is computationally cheap (just a threshold at 0) | Hidden representations act as a black box without probing tools |
| Smooth variants (GELU, SiLU/Swish) improve gradient flow in deep nets | Adding layers increases latency and activation memory |

**Real-world uses:** Tabular fraud detection MLPs, ResNet convolutional blocks (ReLU), Vision Transformers and LLMs (GELU / SwiGLU), and gating mechanisms in LSTMs (Sigmoid + Tanh).

---

### 8. Quick Interview & Revision Q&A

:::qa Why does stacking two \`nn.Linear\` layers with no activation between them not add expressiveness?
Because \`W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂)\`, which is algebraically equivalent to a single linear layer \`W'x + b'\`.
:::

:::qa Why is ReLU preferred over Sigmoid in hidden layers?
For positive inputs ReLU has derivative one. Sigmoid has derivative at most one quarter. The full gradient also depends on weights and other layers. ReLU can give zero gradient for negative inputs and cannot guarantee stable training.
:::

:::qa When should you still use Sigmoid?
Use sigmoid to convert individual logits into probabilities at inference or to gate information inside a network. For training with \`BCEWithLogitsLoss\`, supply raw logits.
:::
`,

  "dln-03": `
## Softmax and Logits — Complete Guide

For a choice among \`K ≥ 2\` classes, a network can output one score per class. These scores are **logits**. Softmax converts finite logits into positive probabilities that sum to one in exact arithmetic. Floating-point rounding may yield zeros, ones or a sum slightly different from one.

> [!NOTE]
> Logits are raw, unnormalized preference scores (e.g., \`[2.0, 1.0, 0.1]\`). Softmax exponentiates each score so larger logits dominate, then divides by the sum so the outputs can be interpreted as class probabilities.

---

### 1. Softmax Equations & Variants

| Concept | Equation | Purpose |
| --- | --- | --- |
| **Standard Softmax** | \`pᵢ = e^(zᵢ) / Σⱼ e^(zⱼ)\` | Converts \`K\` logits into probabilities summing to \`1\` |
| **Numerically Stable Softmax** | \`pᵢ = e^(zᵢ - m) / Σⱼ e^(zⱼ - m)\`, where \`m = max(z)\` | Prevents \`e^(zᵢ)\` from overflowing to \`inf\` / \`NaN\` |
| **Temperature** | Apply softmax to \`z / T\` with \`T > 0\` | For unequal scores, \`0 < T < 1\` sharpens and \`T > 1\` softens |
| **Log-Softmax** | \`log(pᵢ) = (zᵢ - m) - log(Σⱼ e^(zⱼ - m))\` | Numerically stable input for Negative Log-Likelihood loss |

---

### 2. Core Properties & Invariants

| Property | What It Means | Practical Implication |
| --- | --- | --- |
| **Shift Invariance** | Adding any constant \`c\` to all logits leaves probabilities unchanged | Subtracting \`max(z)\` guarantees the largest exponent is \`e⁰ = 1\` (zero overflow!) |
| **Scale sensitivity** | Multiplying by 2 doubles the gaps between logits | The largest entries gain probability unless all logits tie |
| **Order Preservation** | \`argmax(z) == argmax(softmax(z))\` | For top-1 class prediction at inference, you don’t even need to run Softmax |
| **Mutually Exclusive** | Increasing one class’s probability forces others down | Do **not** use Softmax for multi-label tasks (where multiple tags can be true); use Sigmoid |

---

### 3. Worked Hand-Calculation Example

Given 3 class logits \`z = [2.0, 1.0, 0.0]\` (with \`max(z) = 2.0\`):

| Class | Raw Logit \`zᵢ\` | Shifted \`zᵢ - 2.0\` | \`e^(zᵢ - 2.0)\` | Probability \`pᵢ = exp / 1.5032\` |
| --- | --- | --- | --- | --- |
| Cat (\`0\`) | \`2.0\` | \`0.0\` | \`1.0000\` | **\`0.6652\`** (66.5%) |
| Dog (\`1\`) | \`1.0\` | \`-1.0\` | \`0.3679\` | **\`0.2447\`** (24.5%) |
| Fox (\`2\`) | \`0.0\` | \`-2.0\` | \`0.1353\` | **\`0.0900\`** (9.0%) |
| **Sum** | — | — | **\`1.5032\`** | **\`1\` before rounding** |

Direct exponentiation of 1000 can overflow. Subtracting the maximum turns \`[1000, 999, 998]\` into \`[0, −1, −2]\`. This gives the same distribution as the worked example. The four-decimal outputs sum to 0.9999 because each was rounded separately.

---

### 4. Softmax vs. Sigmoid Decision Guide

| Task Type | Output Activation (Inference) | Training Loss (PyTorch) | Probabilities Sum to 1? |
| --- | --- | --- | --- |
| **Multi-class** (1 of \`K\`, e.g., digit 0–9) | \`softmax(logits, dim=-1)\` | \`nn.CrossEntropyLoss()\` (takes raw logits) | Yes |
| **Binary** | \`sigmoid(logit)\` | \`nn.BCEWithLogitsLoss()\` | The positive probability \`p\` and its complement \`1−p\` sum to one |
| **Multi-label** (tags: "action", "sci-fi") | \`sigmoid(logits)\` per class | \`nn.BCEWithLogitsLoss()\` | No (each label independent) |

> [!WARNING]
> Never apply \`softmax\` inside your model’s \`forward()\` if you train with \`nn.CrossEntropyLoss()\` (PyTorch) or \`SparseCategoricalCrossentropy(from_logits=True)\` (TensorFlow). Applying Softmax twice silently flattens probabilities and cripples training!

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn.functional as F

logits = torch.tensor([[2.0, 1.0, 0.0],
                       [1000.0, 999.0, 998.0]])

# Stable softmax along the class dimension (dim=-1)
probs = F.softmax(logits, dim=-1)
preds = logits.argmax(dim=-1)

print("Probabilities:\\n", torch.round(probs, decimals=4))
print("Row sums:", probs.sum(dim=-1).tolist())
print("Predicted classes:", preds.tolist())
# Example Output:
# Probabilities:
#  tensor([[0.6652, 0.2447, 0.0900],
#          [0.6652, 0.2447, 0.0900]])
# Row sums: [1.0, 1.0]
# Predicted classes: [0, 0]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn.functional as F

logits = torch.tensor([[2.0, 1.0, 0.0],
                       [0.5, 3.0, -1.0]])   # shape (B=2, K=3)

# WRONG: dim=0 normalizes across the BATCH instead of across classes!
bad_probs = F.softmax(logits, dim=0)

# RIGHT: dim=-1 (or dim=1) normalizes across the K classes for each sample
good_probs = F.softmax(logits, dim=-1)
print("Each sample sums to 1:", good_probs.sum(dim=-1).tolist())  # [1.0, 1.0]
\`\`\`

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Differentiable approximation of \`argmax\` for gradient descent | Can produce overconfident probabilities on out-of-distribution inputs |
| Scores become comparable probabilities within a row | Check calibration on held-out predictions before using them for decisions |
| Subtracting the maximum avoids exponential overflow for finite scores | Very small probabilities can still round to zero |

**Real-world uses:** ImageNet/CIFAR classification heads, next-token sampling in LLMs (with temperature \`T\`), and scaled dot-product attention weights (\`softmax(QKᵀ / √d)\`).

---

### 8. Quick Interview & Revision Q&A

:::qa Why do deep learning loss functions ask for raw logits instead of Softmax probabilities?
Combining \`log(softmax(z))\` into a single fused operation uses the log-sum-exp trick, avoiding both overflow (\`exp(1000)\`) and underflow (\`log(0) = -inf\`) while producing cleaner, more accurate gradients.
:::

:::qa What happens as Softmax temperature \`T\` approaches \`0\` vs. \`∞\`?
As \`T\` approaches zero from above, probability concentrates on the largest score. Tied maxima share that mass equally. As \`T\` grows without bound, finite scores yield uniform probabilities \`1/K\`.
:::

:::qa Why is Softmax wrong for a movie-genre tagger where one movie can be both Comedy and Drama?
Softmax forces all class probabilities to sum to 1, so predicting high probability for Comedy actively suppresses Drama. Use independent Sigmoid outputs per genre instead.
:::
`,

  "dln-04": `
## Loss and Confidence — Complete Guide

A **loss function** (also called an **objective** or **cost function**) converts a model’s prediction and the ground-truth label into a single scalar number measuring **how wrong** the prediction is. For classifiers, **Cross-Entropy Loss** does more than check right vs. wrong: it rewards confident correct answers and **heavily penalizes confident mistakes**.

> [!NOTE]
> Accuracy is a flat staircase (0 or 1 per sample) with zero useful gradient. Cross-entropy loss is a smooth curve \`-log(p_true)\` that tells backpropagation both *which way* to push the weights and *how urgently* to move them.

---

### 1. Core Loss Functions & Equations

| Loss Function | Equation | Task | Key Behavior |
| --- | --- | --- | --- |
| **Binary Cross-Entropy (BCE)** | \`-[y log(p) + (1 - y) log(1 - p)]\` | Binary / Multi-label | Penalizes confident wrong predictions logarithmically |
| **Categorical Cross-Entropy (CE)** | \`-log(p_y)\` where \`p_y\` is prob of true class \`y\` | Multi-class (1 of \`K\`) | Equivalent to Negative Log-Likelihood of the true class |
| **Mean Squared Error (MSE)** | \`(1/n) Σ (yᵢ - ŷᵢ)²\` | Regression | Quadratic penalty; sensitive to outliers |
| **Huber and Smooth L1** | Quadratic near zero, linear for large absolute errors | Regression and detection | PyTorch Smooth L1 with positive beta equals Huber with delta equal to beta, divided by beta |

---

### 2. Why Confidence Matters: The \`-log(p)\` Penalty Curve

| True-class probability | Interpretation | Loss \`−ln(p)\` | True-class logit gradient \`p − 1\` |
| --- | --- | --- | --- |
| \`0.99\` | Confident and right | \`0.010\` | \`−0.01\` |
| \`0.90\` | Mostly right | \`0.105\` | \`−0.10\` |
| \`0.50\` | Binary tie | \`0.693\` | \`−0.50\` |
| \`0.10\` | Confident mistake | \`2.303\` | \`−0.90\` |
| \`0.01\` | Very confident mistake | \`4.605\` | \`−0.99\` |
| Approaching zero | Limiting case | Grows without bound | Approaches \`−1\` |

> [!TIP]
> Uniform probabilities give loss \`ln(K)\` for any true class. Random initialization need not produce uniform probabilities. A high initial loss is a reason to inspect logit scale and labels. The table uses one unweighted example. A batch mean divides the gradient by batch size.

---

### 3. Worked Hand-Calculation Example (Batch of 3 Samples)

Suppose a 3-class classifier produces Softmax probabilities for 3 examples:

| Sample | Predicted Probs \`[p₀, p₁, p₂]\` | True Class \`y\` | \`p_true\` | Correct? | Loss \`-ln(p_true)\` |
| --- | --- | --- | --- | --- | --- |
| \`1\` | \`[0.80, 0.15, 0.05]\` | \`0\` | \`0.80\` | Yes | \`0.2231\` |
| \`2\` | \`[0.30, 0.55, 0.15]\` | \`1\` | \`0.55\` | Yes | \`0.5978\` |
| \`3\` | \`[0.85, 0.10, 0.05]\` | \`2\` | \`0.05\` | No | \`2.9957\` |
| **Mean** | — | — | — | **66.7% Acc** | **\`1.2722\`** |

Notice Sample 3 alone contributes **78% of the total batch loss** because the model was 85% confident in the wrong class and gave only 5% probability to the true class.

---

### 4. Loss vs. Accuracy: Why They Can Diverge

| Observation on Validation Set | What Is Happening? | Action |
| --- | --- | --- |
| **Loss ↓, Accuracy ↑** | Healthy learning | Continue training |
| **Loss rises with steady accuracy** | Some true classes may be losing probability without changing the winning class | Inspect individual losses and calibration |
| **Loss near \`ln(K)\` and accuracy near \`1/K\`** | Predictions may be close to uniform | Inspect score distributions, labels and gradient flow |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn

# A second batch with different scores from the hand calculation.
logits = torch.tensor([[2.1, 0.4, -0.7],
                       [0.2, 0.8, -0.5],
                       [2.5, 0.4, -0.3]])
targets = torch.tensor([0, 1, 2])

loss_fn = nn.CrossEntropyLoss(reduction="none")
per_sample_loss = loss_fn(logits, targets)

print("Per-sample loss:", [round(v, 4) for v in per_sample_loss.tolist()])
print("Mean batch loss:", round(per_sample_loss.mean().item(), 4))
# Example Output:
# Per-sample loss: [0.2179, 0.5996, 2.9683]
# Mean batch loss: 1.2619
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn as nn

logits = torch.tensor([[2.0, -1.0], [-0.5, 1.5]])
targets = torch.tensor([0, 1])

# WRONG: passing probabilities (after softmax) into nn.CrossEntropyLoss
probs = torch.softmax(logits, dim=-1)
bad_loss = nn.CrossEntropyLoss()(probs, targets)

# RIGHT: pass raw logits directly to nn.CrossEntropyLoss
good_loss = nn.CrossEntropyLoss()(logits, targets)
print(f"Wrong (double softmax): {bad_loss.item():.4f} | Right: {good_loss.item():.4f}")
# Wrong (double softmax): 0.3614 | Right: 0.0878
\`\`\`

**Check the arithmetic.** The correct classes lead by 3 and 2 logits. For two classes with a correct-class lead of \`d\`, the loss is \`log(1 + exp(-d))\`. The losses are about 0.04859 and 0.12693. Their mean is 0.08776. Applying softmax first shrinks both leads and changes the loss.

> [!WARNING]
> With logits shaped \`(B,K)\`, use \`torch.long\` class indices shaped \`(B,)\` or floating-point target distributions shaped \`(B,K)\`. For soft targets check that values are nonnegative and each row sums to one.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Smooth, convex in logits, with clean gradient \`p - y\` | Sensitive to noisy or mislabeled training examples |
| Rewards probability assigned to observed labels | Calibration and F1 must be evaluated separately |
| Naturally generalizes from binary to 100k-class LLMs | Unbounded penalty can destabilize training on corrupted labels (use label smoothing) |

**Real-world uses:** Image classification, next-token language modeling (perplexity = \`e^(CE loss)\`), medical triage calibration, and click-through-rate prediction.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the gradient of Cross-Entropy + Softmax with respect to the logits \`z\`?
For one unweighted example with a one-hot target \`y\`, the derivative with respect to logits is \`p − y\`. Each component is bounded by 1 in magnitude. Earlier gradients can still grow when multiplied by large weights.
:::

:::qa Why can validation loss rise while validation accuracy stays unchanged?
Accuracy only checks whether the top-1 class is right. If the model keeps predicting the same wrong class on a few hard examples but with 99% confidence instead of 60%, accuracy stays flat while \`-log(p_true)\` spikes.
:::

:::qa What is label smoothing and when does it help?
PyTorch mixes a one-hot label with a uniform distribution. With three classes and smoothing 0.15, \`[0,1,0]\` becomes \`[0.05,0.90,0.05]\`. Evaluate whether this improves held-out performance.
:::
`,

  "dln-05": `
## Backpropagation — Complete Guide

**Backpropagation** applies the chain rule in reverse to compute gradients of a scalar loss with respect to participating trainable parameters. It reuses intermediate results across parameters. Floating-point rounding and conventions at nondifferentiable points affect the result.

> [!NOTE]
> Think of backpropagation as credit assignment in a relay race: the final loss measures how late the team finished, and each runner passes back a sensitivity signal (\`∂L/∂output\`) telling the previous runner how much changing their handoff would have reduced the final error.

---

### 1. The Forward Pass vs. Backward Pass

| Phase | Direction | What Is Computed | What Is Stored |
| --- | --- | --- | --- |
| **Forward Pass** | Input \`x -> ... -> L\` | Layer outputs and scalar loss \`L\` | Intermediate activations needed for local derivatives |
| **Backward Pass** | Loss \`L -> ... -> x\` | Upstream gradient \`∂L/∂z\`, weight grad \`∂L/∂W\`, input grad \`∂L/∂x\` | Parameter gradients accumulated in \`.grad\` |
| **Plain SGD step** | Update parameters | \`W ← W − η ∂L/∂W\` | Other optimizers may also maintain state |

#### Chain Rule for a 1D Composition \`L = f(g(h(w)))\`
\`\`\`text
dL/dw = f′(g(h(w))) × g′(h(w)) × h′(w)
\`\`\`
In this scalar chain multiply the arriving gradient by the local derivative. If one value feeds two branches, add the gradient contributions returning along those branches.

---

### 2. Local Gradient Rules for Common Operations

| Operation | Forward | Local Derivatives | Backward Intuition |
| --- | --- | --- | --- |
| **Addition** | \`c = a + b\` | \`∂c/∂a = 1\`, \`∂c/∂b = 1\` | **Distributor:** passes upstream gradient equally to both branches |
| **Multiplication** | \`c = a · b\` | \`∂c/∂a = b\`, \`∂c/∂b = a\` | **Switcher:** multiplies upstream grad by the *other* input |
| **ReLU** | \`max(0,z)\` | PyTorch uses 1 for \`z > 0\` and 0 otherwise | The derivative at exactly zero is a framework convention |
| **Linear Layer** | \`Z = XW + b\` | \`∂L/∂W = Xᵀ(∂L/∂Z)\`, \`∂L/∂X = (∂L/∂Z)Wᵀ\` | Reuses saved input \`X\` to compute weight gradients |

---

### 3. Worked Hand-Calculation Example

Consider a tiny network: \`z = w · x + b\`, \`ŷ = z\`, \`L = 0.5 · (ŷ - y)²\` with \`x = 2\`, \`y = 10\`, \`w = 3\`, \`b = 1\`:

| Step | Expression | Formula | Value |
| --- | --- | --- | --- |
| **Forward 1** | \`z = w·x + b\` | \`3(2) + 1\` | \`7\` |
| **Forward 2** | \`L = 0.5(z - y)²\` | \`0.5(7 - 10)²\` | \`4.5\` |
| **Backward 1** | \`∂L/∂z\` | \`z - y = 7 - 10\` | **\`-3\`** |
| **Backward 2** | \`∂L/∂w = (∂L/∂z)(∂z/∂w)\` | \`(-3) · x = (-3)(2)\` | **\`-6\`** |
| **Backward 3** | \`∂L/∂b = (∂L/∂z)(∂z/∂b)\` | \`(-3) · 1\` | **\`-3\`** |

With learning rate \`η = 0.1\`:
- \`w_new = 3 - 0.1(-6) = 3.6\` (moves UP toward the right answer!)
- \`b_new = 1 - 0.1(-3) = 1.3\`
- New prediction: \`3.6(2) + 1.3 = 8.5\` -> Loss drops from \`4.5\` to \`1.125\`!

---

### 4. Reverse-Mode (Backprop) vs. Numerical Finite Differences

| Method | Cost for \`P\` Parameters | Exactness | Primary Use |
| --- | --- | --- | --- |
| **Backpropagation** | One forward and one backward pass for a scalar loss. Work grows with the graph. | Exact (to floating-point precision) | Training all neural networks |
| **Finite Differences** (\`(L(w+ε)-L(w-ε))/2ε\`) | \`O(P)\` forward passes (millions!) | Approximate (truncation/rounding error) | Unit-testing custom backward kernels (\`gradcheck\`) |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch

x = torch.tensor(2.0)
y = torch.tensor(10.0)
w = torch.tensor(3.0, requires_grad=True)
b = torch.tensor(1.0, requires_grad=True)

# Forward pass
z = w * x + b
loss = 0.5 * (z - y) ** 2

# Backward pass
loss.backward()

print(f"Loss:  {loss.item():.2f}")
print(f"dL/dw: {w.grad.item():.2f}  (expected -6.00)")
print(f"dL/db: {b.grad.item():.2f}  (expected -3.00)")
# Example Output:
# Loss:  4.50
# dL/dw: -6.00  (expected -6.00)
# dL/db: -3.00  (expected -3.00)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

w = torch.tensor(3.0, requires_grad=True)

# WRONG: calling backward() twice without zeroing .grad accumulates old gradients!
for step in range(2):
    loss = (w - 1.0) ** 2
    loss.backward()
print("Accumulated grad (wrong for normal steps):", w.grad.item())  # 8.0 instead of 4.0!

# RIGHT: zero gradients before each new training step
w.grad = None
for step in range(2):
    if w.grad is not None:
        w.grad.zero_()
    loss = (w - 1.0) ** 2
    loss.backward()
print("Fresh grad:", w.grad.item())  # 4.0
\`\`\`

> [!WARNING]
> **In-place operations** (like \`x += 1\` or \`relu_(x)\`) can overwrite saved activations needed by the backward pass, raising \`RuntimeError: one of the variables needed for gradient computation has been modified by an inplace operation\`.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| One reverse pass computes gradients for connected parameters | Saved intermediates use memory. Checkpointing can trade computation for storage. |
| Works automatically on arbitrary DAGs, branches, and skip connections | Susceptible to vanishing or exploding gradients in very deep chains |
| Decouples model architecture from derivative math | Non-differentiable ops (like \`argmax\` or discrete sampling) block gradient flow |

**Real-world uses:** Training every modern neural network—CNNs, RNNs, Transformers, diffusion models, and differentiable physics/graphics engines.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does backpropagation require storing intermediate activations from the forward pass?
For \`Z = XW\`, computing the weight gradient requires \`X\` because \`∂L/∂W = Xᵀ(∂L/∂Z)\`. The framework can store X or recompute it during backward. Saved tensors can be released as soon as the backward calculation no longer needs them.
:::

:::qa What is gradient clipping and when do you use it?
Norm clipping rescales finite gradients whose combined norm exceeds a threshold. Use it before the optimizer step to limit large gradients. It cannot repair gradients already containing infinity or NaN.
:::

:::qa Why does \`loss.backward()\` only work cleanly on a scalar loss?
A scalar loss implicitly starts with derivative 1. For multiple outputs supply an upstream vector \`v\` to \`losses.backward(v)\` to compute the vector–Jacobian product \`vᵀJ\`. For example, \`losses.sum().backward()\` is equivalent to choosing all ones.
:::
`,

  "dln-06": `
## Mini-Batches and Learning Rates — Complete Guide

Once backpropagation gives you gradients, **optimization** decides how to update the weights. Two hyperparameters govern almost everything about training speed and stability: the **mini-batch size (\`B\`)**, which controls gradient noise and hardware utilization, and the **learning rate (\`η\`)**, which controls the step size along the downhill direction.

> [!NOTE]
> Think of training as hiking down a foggy mountain: the **mini-batch size** controls how accurate your compass reading is at each step, while the **learning rate** controls how big a stride you take. Too small a stride takes forever; too huge a stride leaps right over the valley!

---

### 1. Gradient Descent Variants

| Variant | Samples per Step | Gradient Noise | Memory Usage | Convergence Character |
| --- | --- | --- | --- | --- |
| **Batch GD** | Full dataset (\`N\`) | Zero (exact) | Very high | Smooth, slow per update; can stall in sharp minima |
| **Stochastic GD (SGD)** | \`1\` sample | Very high | Minimal | Fast updates, very noisy loss curve, poor GPU utilization |
| **Mini-Batch GD** | \`B\` samples (e.g., 32–512) | Balanced | Moderate | Fast vectorized GPU math + healthy regularization noise |

#### Core Update Rules
- **SGD:** \`w_{t+1} = w_t - η · g_t\`
- **SGD + Momentum:** \`v_{t+1} = βv_t + g_t\`, \`w_{t+1} = w_t - η · v_{t+1}\`
- **Adam / AdamW:** Adapts the effective learning rate per parameter using running averages of both the gradient (\`m_t\`) and squared gradient (\`v_t\`), with decoupled weight decay in AdamW.

---

### 2. Diagnosing Learning Rate Behavior

| Learning Rate Regime | Loss Curve Symptom | What Is Happening? | Fix |
| --- | --- | --- | --- |
| **Possibly too small** | Very little progress | Updates may be tiny | Check gradients, then try a larger rate |
| **Promising** | Sustained improvement | Updates suit the current scale | Check validation performance |
| **Possibly too large** | Oscillation or divergence | Steps may overshoot | Check for invalid inputs and try a smaller rate |

---

### 3. Worked Hand-Calculation Example (\`L(w) = (w - 4)²\`)

Starting at \`w₀ = 0\`, gradient is \`g = 2(w - 4)\`. Compare three learning rates over 3 steps:

| Step | \`η = 0.1\` (Safe) | \`η = 0.5\` (Exact 1-Step) | \`η = 1.1\` (Diverging!) |
| --- | --- | --- | --- |
| Start \`w₀\` | \`0.00\` (loss \`16.0\`) | \`0.00\` (loss \`16.0\`) | \`0.00\` (loss \`16.0\`) |
| After Step 1 | \`0.80\` (loss \`10.24\`) | \`4.00\` (loss \`0.00\`) | \`8.80\` (loss \`23.04\`) |
| After Step 2 | \`1.44\` (loss \`6.55\`) | \`4.00\` (loss \`0.00\`) | \`-1.76\` (loss \`33.18\`) |
| After Step 3 | \`1.95\` (loss \`4.19\`) | \`4.00\` (loss \`0.00\`) | \`10.91\` (loss \`47.78\`) |

Here the curvature is 2. Each update multiplies the signed error by 1 − 2η. Convergence from any start requires 0 < η < 1. At η = 0.5 one step reaches the optimum. At η = 1 a nonzero error alternates sign without shrinking. Above 1 its magnitude grows.

---

### 4. Epochs, Batches, and Steps Formula

| Term | Definition | Example (\`N = 1,000\`, \`B = 50\`) |
| --- | --- | --- |
| **Dataset size (\`N\`)** | Total training examples | \`1,000\` |
| **Batch size (\`B\`)** | Examples per weight update | \`50\` |
| **Batches per epoch** | \`ceil(N/B)\` for a single pass retaining the short final batch | \`20\` updates if stepping once per batch |
| **Epoch** | One full pass through all \`N\` examples | \`20\` steps |

> [!TIP]
> Shuffling independent training examples can reduce class clustering in a mini-batch. Preserve order inside sequences and respect chronological splits. Stateful training can require a specific batch order.

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset

torch.manual_seed(42)
X = torch.randn(200, 4)
y = (X[:, 0] * 2.0 - X[:, 1] + 0.5).unsqueeze(1)

loader = DataLoader(TensorDataset(X, y), batch_size=32, shuffle=True)
model = nn.Linear(4, 1)
optimizer = torch.optim.AdamW(model.parameters(), lr=0.05)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=10)
loss_fn = nn.MSELoss()

for epoch in range(1, 11):
    total_loss = 0.0
    for xb, yb in loader:
        optimizer.zero_grad()
        loss = loss_fn(model(xb), yb)
        loss.backward()
        optimizer.step()
        total_loss += loss.item() * len(xb)
    scheduler.step()
    if epoch in (1, 5, 10):
        print(f"Epoch {epoch:2d} | MSE: {total_loss / len(X):.4f} | LR: {scheduler.get_last_lr()[0]:.4f}")
# Illustrative CPU run with seed 42. Values can differ across PyTorch builds.
# Epoch  1 | MSE: 5.4385 | LR: 0.0488
# Epoch  5 | MSE: 0.7609 | LR: 0.0250
# Epoch 10 | MSE: 0.2799 | LR: 0.0000
\`\`\`

The loop reports a sample-weighted mean of losses observed during training. The printed learning rate is for the next epoch because the scheduler has already stepped. Epoch 10 used a positive rate. The zero appears after that epoch.

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# Averaging batch means directly gives a small last batch too much weight.
# epoch_loss = sum(batch_losses) / len(loader)

# RIGHT: weight each batch mean loss by its actual batch size len(xb)
total_loss = 0.0
total_samples = 0
for xb, yb in loader:
    loss = loss_fn(model(xb), yb)
    total_loss += loss.item() * len(xb)
    total_samples += len(xb)
exact_epoch_loss = total_loss / total_samples
\`\`\`

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Mini-batches unlock GPU parallelism while keeping memory bounded | Batch size and learning rate are coupled (changing \`B\` often requires retuning \`η\`) |
| Adaptive optimizers (AdamW) work well out of the box | Very large batch sizes can hurt generalization without warmup & tuning |
| Schedules can reduce the step size as training progresses | Compare with a constant rate on validation data |

**Real-world uses:** Training vision backbones (SGD + Momentum + Cosine LR), fine-tuning LLMs (AdamW + linear warmup), and distributed multi-GPU training with global batch scaling.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between an epoch and an iteration (step)?
In this loop one batch triggers one optimizer step, and an epoch processes every training example. Keeping the short last batch gives \`ceil(N/B)\` batches. With gradient accumulation, several batches can contribute to one optimizer step.
:::

:::qa Why do we use learning rate warmup at the start of training?
Warmup starts with smaller updates while parameters and optimizer statistics adjust. Try gradually increasing the rate, then compare with training at the target rate from the start.
:::

:::qa Why can larger batch sizes sometimes generalize worse than smaller batch sizes?
Keeping the epoch count fixed while increasing batch size usually reduces the number of updates and the noise in each gradient estimate. Compare matched training budgets and retune the learning rate before attributing a difference to batch size.
:::
`,

  "dln-07": `
## Convolution and Shared Weights — Complete Guide

A **convolutional layer** slides small, learnable filter matrices (**kernels**) across spatial inputs such as images or 1D signals, computing a dot product at every location to produce a **feature map**. Instead of assigning a separate weight to every pixel like a dense layer, a convolution **shares the same kernel weights** across all spatial positions.

> [!NOTE]
> A 3 × 3 filter is like a stencil applied repeatedly. In PyTorch, \`Conv2d\` computes cross-correlation, multiplying the patch by the kernel as written without flipping it. Padding can change responses near the image boundary.

---

### 1. Output Size & Parameter Count Formulas

Assume a PyTorch 2D convolution with square kernel \`K\`, symmetric zero padding \`P\`, stride \`S\`, dilation 1, one group and one bias per output channel. The input has height \`H\`, width \`W\` and \`C_in\` channels. Each of the \`C_out\` filters produces one output channel.

| Quantity | Formula | Example (\`32×32\`, \`K=3, P=1, S=1, C_in=3, C_out=16\`) |
| --- | --- | --- |
| **Output Height** | \`H_out = floor((H + 2P - K) / S) + 1\` | \`floor((32 + 2 - 3)/1) + 1 = 32\` |
| **Output Width** | \`W_out = floor((W + 2P - K) / S) + 1\` | \`32\` |
| **Kernel Shape** | \`(C_out, C_in, K, K)\` | \`(16, 3, 3, 3)\` |
| **Total Parameters** | \`C_out × (C_in × K × K + 1)\` | \`16 × (3 × 9 + 1) = 448\` params! |

A dense layer connecting all 3,072 input values to 16 outputs uses \`3,072 × 16 + 16 = 49,168\` parameters. The convolution uses only 448 but produces 16 entire maps. These are different output shapes, so the parameter ratio alone cannot predict runtime.

---

### 2. Core Inductive Biases of Convolutions

| Property | What It Means | Why It Matters |
| --- | --- | --- |
| **Local Connectivity** | Each output unit only inspects a local \`K × K\` receptive field | Exploits the fact that nearby pixels form edges and textures |
| **Weight sharing** | Apply the same filter at many locations | Reduces parameter count compared with separate filters at each location. The model can still overfit. |
| **Translation equivariance** | With stride one, shifting an input pattern shifts its response away from boundaries | Padding at image edges or downsampling can break exact alignment |
| **Channel Mixing** | Each filter spans **all** \`C_in\` input channels | Combines RGB colors (or earlier feature maps) into richer detectors |

---

### 3. A two-dimensional patch by hand

Given a \`4 × 4\` grayscale input and a \`3 × 3\` vertical-edge kernel (\`P = 0, S = 1 -> 2 × 2\` output):
- Each of the four input rows is \`[1, 1, 0, 0]\`. Both output rows are \`[3, 3]\`. The uniform patch below is a separate comparison.
- Kernel \`K\`: \`[[1, 0, -1], [1, 0, -1], [1, 0, -1]]\`

| Patch Position | Element-Wise Sum \`Σ Patch * K\` | Interpretation |
| --- | --- | --- |
| Top-left \`(0, 0)\` | \`(1+1+1) - (0+0+0) = +3\` | Strong bright-to-dark vertical edge! |
| Top-right \`(0, 1)\` | \`[[1,0,0],[1,0,0],[1,0,0]] · K = +3\` | Vertical edge detected one pixel right |
| Uniform patch \`[[1,1,1],...]\` | \`(1+1+1) - (1+1+1) = 0\` | Flat region produces zero response |

---

### 4. Padding & Stride Cheat Sheet

| Configuration | Effect on Spatial Size | Common Use |
| --- | --- | --- |
| \`K=3, P=1, S=1\` ("same") | Preserves \`H × W\` exactly | Standard feature extraction blocks (VGG, ResNet) |
| \`K=3, P=0, S=1\` ("valid") | Shrinks by \`K - 1 = 2\` pixels | Avoiding border padding artifacts |
| \`K=3, P=1, S=2\` | \`ceil(H/2) × ceil(W/2)\` so 31 and 32 both become 16 | Learned downsampling |
| \`K=1, P=0, S=1\` (1×1 conv) | Keeps \`H × W\`, changes \`C_in -> C_out\` | Bottleneck channel projection (ResNet, MobileNet) |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn

# Batch of 4 RGB images of size 32x32 -> PyTorch uses NCHW: (B, C, H, W)
images = torch.randn(4, 3, 32, 32)

conv = nn.Conv2d(in_channels=3, out_channels=16, kernel_size=3, stride=1, padding=1)
features = conv(images)

num_params = sum(p.numel() for p in conv.parameters())
print("Input shape: ", tuple(images.shape))
print("Output shape:", tuple(features.shape))
print("Weight shape:", tuple(conv.weight.shape))
print("Parameters:  ", num_params)
# Example Output:
# Input shape:  (4, 3, 32, 32)
# Output shape: (4, 16, 32, 32)
# Weight shape: (16, 3, 3, 3)
# Parameters:   448
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn as nn

conv = nn.Conv2d(3, 16, kernel_size=3, padding=1)

# WRONG: passing NHWC (height, width, channels) from PIL/NumPy/TF directly into PyTorch Conv2d
img_nhwc = torch.randn(4, 32, 32, 3)
# conv(img_nhwc) -> RuntimeError: expected 3 channels, got 32!

# RIGHT: permute to NCHW (batch, channels, height, width) for PyTorch
img_nchw = img_nhwc.permute(0, 3, 1, 2)
out = conv(img_nchw)
print("Correct NCHW output:", tuple(out.shape))  # (4, 16, 32, 32)
\`\`\`

> [!WARNING]
> **Channel layout trap:** PyTorch uses **NCHW** \`(B, C, H, W)\`, while TensorFlow/Keras defaults to **NHWC** \`(B, H, W, C)\`. Always verify axis ordering when loading images with OpenCV or Pillow!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Huge parameter reduction via weight sharing | Small kernels only see local context (need depth for global receptive field) |
| Built-in translation equivariance for images & audio | Not naturally equivariant to rotation or large scale changes |
| Works on variable spatial input sizes (fully convolutional nets) | Still compute-intensive at high resolutions (e.g., 4K video) |

**Real-world uses:** Image classification (ResNet, ConvNeXt), object detection (YOLO), medical segmentation (U-Net), and 1D audio/time-series processing.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does a \`3×3\` Conv2d layer with \`C_in=3\` and \`C_out=16\` have 448 parameters regardless of whether the image is 32×32 or 512×512?
Because the kernel weights \`(16, 3, 3, 3)\` plus 16 biases are shared across every spatial pixel. Larger images require more compute and larger output feature maps, but **zero** extra parameters.
:::

:::qa What is the purpose of a \`1×1\` convolution?
A \`1×1\` convolution mixes information across channels at each pixel independently—acting like a tiny shared MLP per pixel to reduce or expand channel count cheaply.
:::

:::qa How does stacking two \`3×3\` convolutions compare to one \`5×5\` convolution?
At unit stride and dilation, two 3×3 layers give a theoretical 5×5 receptive field. With C channels throughout and no biases they use \`18C²\` weights compared with \`25C²\` for one 5×5 layer. Adding a nonlinear activation between them changes the function they can learn.
:::
`,

  "dln-08": `
## Overfitting and Checkpoints — Complete Guide

**Overfitting** means performance on the training examples stops translating into comparable performance on unseen data. Falling training loss alongside rising validation loss is one warning. **Checkpointing** can preserve the best observed validation score. Evaluate the selected checkpoint on a separate test set because repeated selection can overfit validation data.

> [!NOTE]
> Decide which validation metric matters before training. Save the best observed state separately from the most recent state used for crash recovery.

---

### 1. Diagnosing Underfitting vs. Good Fit vs. Overfitting

| Regime | Training Loss | Validation Loss | Gap (Val − Train) | Primary Remedy |
| --- | --- | --- | --- | --- |
| **Underfitting** (High Bias) | High | High | Small | Bigger model, train longer, better features, fix LR |
| **Good Fit** | Low | Low | Small | Save checkpoint and evaluate once on Test set |
| **Overfitting** (High Variance) | Very low | Rising / High | Large | More data, augmentation, Dropout, Weight Decay, Early Stopping |

---

### 2. Core Regularization & Guardrail Techniques

| Technique | How It Works | Typical Setting |
| --- | --- | --- |
| **Early Stopping** | Stop training if validation loss fails to improve for \`patience\` epochs | \`patience = 5–10\` epochs |
| **Best-model checkpoint** | Save a copy when validation loss improves | Compare with the best prior loss |
| **AdamW weight decay** | Shrinks parameters separately from the adaptive gradient update | Tune separately from the learning rate. An L2 loss penalty behaves differently with Adam. |
| **Dropout** | Independently zero each element with probability \`p\` during training | At \`p=0.3\` about 30% are dropped on average. Standard dropout is disabled in evaluation mode. |
| **Data augmentation** | Generate variants that preserve the intended target | A flip can change the meaning of a directional sign. Check labels. |

---

### 3. Worked Epoch Log Example

| Epoch | Train Loss | Val Loss | Status | Checkpoint Action |
| --- | --- | --- | --- | --- |
| \`1\` | \`1.42\` | \`1.28\` | New best | **Save** \`best.pt\` (\`best = 1.28\`) |
| \`2\` | \`0.85\` | \`0.91\` | New best | **Save** \`best.pt\` (\`best = 0.91\`) |
| \`3\` | \`0.49\` | \`0.74\` | New best | **Save** \`best.pt\` (\`best = 0.74\`) |
| \`4\` | \`0.24\` | \`0.79\` | Worse (patience \`1/2\`) | Keep Epoch 3 checkpoint |
| \`5\` | \`0.11\` | \`0.93\` | Worse (patience \`2/2\`) | **Early stop** & reload Epoch 3! |

Without checkpointing, you would have shipped Epoch 5 (\`val_loss = 0.93\`) instead of Epoch 3 (\`val_loss = 0.74\`).

---

### 4. What to Save in a Production Checkpoint

| Checkpoint Type | Contents | Use Case |
| --- | --- | --- |
| **Inference Weights** | \`model.state_dict()\` + architecture config | Serving predictions in production |
| **Resumable Training Checkpoint** | \`model\`, \`optimizer\`, \`scheduler\`, \`epoch\`, \`best_val_loss\` | Resuming cleanly after a crash or spot-instance preemption |

> [!WARNING]
> **Never tune hyperparameters or early-stopping on the Test set!** If you pick the checkpoint with the lowest Test loss, your Test set has leaked into training and its score is no longer an unbiased estimate of real-world performance.

---

### 5. Simulating checkpoint selection in PyTorch

These validation losses are supplied by hand. This example exercises patience and snapshot handling. It does not train the model, so every snapshot has identical parameter values. In training, update the model before measuring each validation loss.

\`\`\`python
import torch
import torch.nn as nn

model = nn.Sequential(nn.Linear(8, 32), nn.ReLU(), nn.Dropout(0.3), nn.Linear(32, 2))
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-2)

val_losses = [1.28, 0.91, 0.74, 0.79, 0.93]
best_val = float("inf")
patience, wait = 2, 0

for epoch, val_loss in enumerate(val_losses, start=1):
    if val_loss < best_val:
        best_val = val_loss
        wait = 0
        # Save best checkpoint (in practice write to disk: torch.save(..., "best.pt"))
        best_state = {k: v.clone() for k, v in model.state_dict().items()}
        print(f"Epoch {epoch}: val_loss={val_loss:.2f} -> Saved new best!")
    else:
        wait += 1
        print(f"Epoch {epoch}: val_loss={val_loss:.2f} -> No improvement ({wait}/{patience})")
        if wait >= patience:
            print("Early stopping triggered. Restoring best weights.")
            # Restore after the loop so a normal finish also reloads the best state.
            break
model.load_state_dict(best_state)
# Example Output:
# Epoch 1: val_loss=1.28 -> Saved new best!
# Epoch 2: val_loss=0.91 -> Saved new best!
# Epoch 3: val_loss=0.74 -> Saved new best!
# Epoch 4: val_loss=0.79 -> No improvement (1/2)
# Epoch 5: val_loss=0.93 -> No improvement (2/2)
# Early stopping triggered. Restoring best weights.
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: saving only a reference to state_dict() in RAM (mutates on later epochs!)
# best_state = model.state_dict()  # points to live parameter tensors!

# RIGHT: clone tensors in RAM or serialize cleanly to disk with torch.save
best_state = {k: v.detach().cpu().clone() for k, v in model.state_dict().items()}
\`\`\`

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Checkpointing protects hours/days of GPU compute from crashes | Large models require significant disk storage if keeping every epoch |
| Early stopping can reduce unnecessary training | Noisy validation losses can trigger it prematurely |
| Regularization can improve performance on unseen data | Excessive regularization can lead to underfitting |

**Real-world uses:** Long cloud GPU training runs (spot/preemptible instances), Kaggle competitions, and automated CI/CD model registries.

---

### 8. Quick Interview & Revision Q&A

:::qa Why must you call \`model.eval()\` before computing validation loss?
\`model.eval()\` disables standard dropout. BatchNorm normally uses stored running statistics unless tracking was disabled. Use \`torch.no_grad()\` separately to avoid recording gradients. Evaluation mode alone cannot guarantee deterministic results.
:::

:::qa What is the difference between a validation set and a test set?
The **validation set** is used repeatedly during development to pick hyperparameters, architectures, and the best checkpoint. The **test set** is held untouched until the very end to report an unbiased final score.
:::

:::qa Why should a resumable training checkpoint save \`optimizer.state_dict()\` in addition to \`model.state_dict()\`?
AdamW stores moment estimates and step counts that affect subsequent updates. Leaving them out changes the training trajectory. Exact continuation may also require scheduler, precision scaler, random generator and data sampler states.
:::
`,

  "dln-90": `
## Plan Memory for a Training Batch — Complete Guide

A memory estimate helps choose a starting batch size. Count parameters, gradients, optimizer state and activations, then measure actual peak usage. Temporary workspaces, allocator behavior and other processes can change what fits.

> [!NOTE]
> For dense trainable FP32 weights with FP32 gradients and two FP32 Adam moments, budget about 16 bytes per parameter once all four tensors exist. Gradients may be absent between steps, and optimizer state may be created on the first update.

---

### 1. The Four Buckets of Training VRAM

| Memory Bucket | Scales With Batch Size \`B\`? | Bytes per Element (FP32) | Notes |
| --- | --- | --- | --- |
| **1. Model Parameters** | No | \`4\` bytes | Weights and biases stored on GPU |
| **2. Gradients** | No | \`4\` bytes | Same size as trainable parameters |
| **3. Optimizer States** | No | \`0\` (SGD), \`4\` (SGD+Mom), \`8\` (Adam/AdamW) | Adam stores both \`m\` (1st moment) and \`v\` (2nd moment) |
| **4. Activations & Batch Data** | **Yes (linearly with \`B\`)** | \`4\` (FP32) or \`2\` (FP16/BF16) | Saved forward tensors needed by backprop |

\`\`\`text
Total VRAM ≈ Static_Model_Memory + B × (Per_Sample_Activation_Memory) + Framework_Overhead
\`\`\`

---

### 2. Precision & Dtype Byte Sizes

| Dtype | Bytes / Value | Range / Stability | Typical Use |
| --- | --- | --- | --- |
| **\`float32\` (FP32)** | \`4\` | High precision, wide range | Master weights, optimizer states, baselines |
| **\`float16\`** | \`2\` | Limited range. Gradient scaling can help small gradients survive. | Mixed precision on supported devices |
| **\`bfloat16\` (BF16)** | \`2\` | Same exponent range as FP32 | Modern GPUs (A100/H100/RTX 40xx), LLMs |
| **\`int8\` / \`uint8\`** | \`1\` | Quantized integers | Inference quantization & raw image pixels |

---

### 3. Worked Memory Budget Calculation

Plan VRAM for a **25M-parameter** model trained with **FP32 + AdamW** on a **batch of 32** samples, where each sample stores **2.5M activation floats** across all layers:

| Component | Formula | Bytes | Size (MiB) |
| --- | --- | --- | --- |
| **Parameters (FP32)** | \`25M × 4 B\` | \`100,000,000 B\` | \`95.4 MiB\` |
| **Gradients (FP32)** | \`25M × 4 B\` | \`100,000,000 B\` | \`95.4 MiB\` |
| **AdamW States (\`m, v\`)** | \`25M × 8 B\` | \`200,000,000 B\` | \`190.7 MiB\` |
| **Activations (\`B=32\`, FP32)** | \`32 × 2.5M × 4 B\` | \`320,000,000 B\` | \`305.2 MiB\` |
| **Subtotal** | — | 720,000,000 B | **686.6 MiB** |
| **+20% Allocator Headroom** | \`× 1.2\` | — | **\`~824 MiB\`** |

At batch size 64 the static allocation still occupies 381.5 MiB while activations grow from 305.2 MiB to 610.4 MiB. Divide bytes by 1,048,576 and round only after summing.

---

### 4. Memory-Saving Levers When You Hit OOM

| Lever | What It Reduces | Speed Trade-off |
| --- | --- | --- |
| **Mixed precision** | Can halve the bytes for activations stored in FP16 or BF16 | Depends on hardware, shapes and which operations stay in FP32 |
| **Gradient accumulation** | Fewer examples per forward pass while maintaining the number per optimizer update | More passes can reduce throughput. Batch-dependent layers may change behavior. |
| **Activation checkpointing** | Recompute selected intermediate values during backward | Trades additional work for lower peak storage |
| **Replace AdamW with SGD** | In this model plain SGD has no optimizer buffers. Momentum uses one instead of two. | Revisit convergence and learning rate |

> [!TIP]
> The estimator below adds a 20% planning allowance. Measure the real peak including temporary buffers, runtime allocations and fragmentation before committing to a batch size.

---

### 5. Complete End-to-End Memory Estimator (Python)

\`\`\`python
def estimate_training_vram_mib(
    num_params: int,
    batch_size: int,
    activations_per_sample: int,
    optimizer: str = "adamw",
    amp_activations: bool = False,
) -> dict:
    mib = 1024 ** 2
    param_bytes = num_params * 4
    grad_bytes = num_params * 4
    opt_mult = {"sgd": 0, "sgd_momentum": 4, "adamw": 8}[optimizer]
    opt_bytes = num_params * opt_mult
    act_dtype_bytes = 2 if amp_activations else 4
    act_bytes = batch_size * activations_per_sample * act_dtype_bytes

    total_mib = (param_bytes + grad_bytes + opt_bytes + act_bytes) / mib
    return {
        "static_mib": round((param_bytes + grad_bytes + opt_bytes) / mib, 1),
        "activations_mib": round(act_bytes / mib, 1),
        "recommended_vram_mib": round(total_mib * 1.2, 1),
    }

print("FP32:", estimate_training_vram_mib(25_000_000, 32, 2_500_000, "adamw", False))
print("AMP: ", estimate_training_vram_mib(25_000_000, 32, 2_500_000, "adamw", True))
# Example Output:
# FP32: {'static_mib': 381.5, 'activations_mib': 305.2, 'recommended_vram_mib': 824.0}
# AMP:  {'static_mib': 381.5, 'activations_mib': 152.6, 'recommended_vram_mib': 640.9}
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

# Storing loss tensors can retain graph references. Normal backward frees many saved intermediates.
history = []
# history.append(loss)  # keeps a tensor and graph references for each entry

# RIGHT: detach to a plain Python float with .item() before logging
loss = torch.tensor(0.42, requires_grad=True)
history.append(loss.item())
print("Logged safely:", history)  # [0.41999998688697815]
\`\`\`

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Helps choose a starting batch size | Peak workspace size can vary substantially between kernels |
| Guides rational choice of micro-batch size and precision | Dynamic sequence lengths cause variable peak memory per batch |
| Gives a baseline for comparing measured allocations | Investigate unexplained growth using a memory profile |

**Real-world uses:** Selecting GPU tiers (T4 16GB vs. A100 80GB), sizing LLM fine-tuning batches (LoRA/QLoRA), and capacity planning for distributed training clusters.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does a 7B-parameter model take ~14 GB in FP16 for inference, yet over 112 GB for full FP32 Adam training?
FP16 weights alone occupy roughly 14 decimal GB. Inference can also require substantial cache and workspace memory. Full FP32 Adam training uses about 28 GB of weights, 28 GB of gradients and 56 GB for two moment estimates before counting activations.
:::

:::qa Why does inference use far less activation memory than training?
Under \`torch.no_grad()\` ordinary operations need no saved tensors for backward. Buffers can be reused once references are gone. Skip connections, cached states and returned outputs can still keep tensors alive.
:::

:::qa If reducing batch size from 64 to 1 still gives OOM, what does that tell you?
A single example may still be too large. Measure memory after loading weights, after the forward pass, during backward and after the first optimizer update. Check long inputs, workspaces and competing users before deciding whether to shorten inputs, checkpoint activations or shard parameters.
:::
`
});
