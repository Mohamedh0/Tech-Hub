window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "ml-dl-cv-nlp",
  order: 12,
  name: "AI, ML, CV & NLP Engineering",
  icon: "🧬",
  category: "AI & ML",
  roleTags: ["all", "ai", "interview"],
  sourceLabel: "PyTorch, Scikit-learn, Hugging Face & Made With ML",
  sourceUrl: "https://pytorch.org/docs/stable/index.html",
  description: "Production Machine Learning, Deep Learning internals, Modern Computer Vision (YOLO, ViT, SAM, Tracking), and NLP (Embeddings, BERT, Information Retrieval).",
  articles: [
    {
      id: "ml-01-classical-ml-eval-shap",
      order: 1,
      short: "Production ML, Bias-Variance & SHAP",
      title: "Production Machine Learning: Bias-Variance, Feature Engineering, XGBoost & Imbalanced Data",
      level: "Intermediate",
      readMin: 15,
      sources: [
        { label: "Scikit-learn Docs", url: "https://scikit-learn.org/stable/user_guide.html" },
        { label: "Made With ML", url: "https://madewithml.com/" }
      ],
      summary: "Why Gradient Boosted Trees still beat Deep Learning on tabular data, Bias-Variance decomposition, preventing data leakage in Pipelines, handling 99:1 imbalanced classes (PR-AUC), and SHAP explainability.",
      markdown: `# Production Machine Learning: Bias-Variance, Feature Engineering & Evaluation

> [!NOTE]
> For tabular prediction, compare boosted trees with a simple baseline and any neural candidates using the same splits. Check cost, latency, ranking quality and calibration separately.

---

## 1. Bias-Variance Trade-Off & Regularization

For **squared-error regression** (\`L(y, ŷ) = (y - ŷ)²\`), expected out-of-sample prediction error at a point \`x\` decomposes cleanly into three terms:

\`\`\`text
E[(y - ŷ(x))²] = Bias[ŷ(x)]²  +  Var[ŷ(x)]  +  σ² (Irreducible Noise)
\`\`\`

> [!TIP]
> At fixed x, average over training samples and independent new outcomes. Bias compares the mean prediction with the conditional mean. Noise here is the conditional variance at x. A train-validation gap is a clue, and distribution shift can also produce it.

| Regime | Train Error | Validation Error | Root Cause | Production Fix |
| --- | --- | --- | --- | --- |
| **High Bias (Underfitting)** | High | High (close to train) | Model too simple or missing signal | Richer features, deeper trees/nets, reduce regularization |
| **High Variance (Overfitting)** | Very low (~0) | Much higher than train | Memorizing noise in training fold | More data, L1 (Lasso) / L2 (Ridge), \`min_child_samples\`, early stopping |
| **Well-Generalized** | Low | Slightly above train | Captures true signal without noise | Calibrate probabilities & monitor drift in production |

---

## 2. Feature Engineering for Tabular Data

A feature can expose a useful relationship such as spending relative to past behavior. Check that its inputs were available at prediction time.

| Feature Type | Transformation | When to Use | Watch-Out |
| --- | --- | --- | --- |
| **Low-Cardinality Categoricals** | \`OneHotEncoder(handle_unknown="ignore")\` | \`< 20\` categories (country tier, plan) | Sparse explosion on high-cardinality IDs |
| **High-Cardinality Categoricals** | Out-of-fold **Target Encoding** or Frequency Encoding | Merchant IDs, ZIP codes (\`1,000+\` values) | Must be smoothed & fit strictly inside each CV fold |
| **Skewed values** | \`log1p(x)\` for nonnegative amounts | Long-tailed measurements | Tree split candidates often depend on order. Ties, binning and interpolation can still change predictions |
| **Cyclical Time** | \`sin(2π·h/24)\`, \`cos(2π·h/24)\` | Hour-of-day, day-of-week | Keeps \`23:00\` close to \`00:00\` |
| **Missing Values** | Median/mode impute + **binary \`is_missing\` indicator** | Sensor dropouts, optional form fields | Missingness itself is often a strong fraud/risk signal |
| **Domain Ratios & Rolling Stats** | \`amount / user_30d_avg\`, \`tx_count_last_1h\` | Fraud, churn, demand forecasting | Compute strictly with past timestamps (point-in-time joins) |

---

## 3. How gradient boosting models tabular data

**Gradient Boosted Decision Trees (XGBoost, LightGBM, CatBoost)** build an additive ensemble of \`M\` shallow trees sequentially, where each new tree \`f_m(x)\` fits the negative gradient (pseudo-residuals) of the loss:

\`\`\`text
ŷᵢ⁽ᵐ⁾ = ŷᵢ⁽ᵐ⁻¹⁾ + η · fₘ(xᵢ)

XGBoost 2nd-Order Split Objective (Regularized Taylor Expansion):
Obj⁽ᵐ⁾ ≈ Σ [ gᵢ · fₘ(xᵢ) + (1/2) · hᵢ · fₘ(xᵢ)² ] + γ·T + (1/2)·λ·Σ wⱼ²
\`\`\`

- **\`gᵢ\` and \`hᵢ\`:** First (gradient) and second (Hessian) derivatives of the loss with respect to the previous prediction.
- **\`γ·T + (1/2)·λ·Σ wⱼ²\`:** Structural regularization penalizing the number of leaves \`T\` and large leaf weights \`wⱼ\`.
- Axis-aligned splits represent sharp thresholds easily. Several libraries learn missing-value routing. Noise, outliers and missingness can still affect results. The expression above omits constants and shows the tree objective before learning-rate shrinkage.

---

## 4. The #1 Silent ML Bug: Data Leakage (Complete Runnable Pipeline)

Fitting preprocessing before splitting can transfer information into the training set. Fit inside each training fold and restrict any resampling to that fold.

> [!NOTE]
> This classifier usually needs no standardization. The example assumes independent rows and requires scikit-learn 1.2 or newer for these options.

\`\`\`python
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.datasets import make_classification
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.impute import SimpleImputer
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

# Start with 2% positive weight before random label changes. This run yields 2.4% positives.
X_num, y = make_classification(
    n_samples=2000, n_features=2, n_informative=2, n_redundant=0,
    weights=[0.98, 0.02], flip_y=0.01, random_state=42,
)
rng = np.random.default_rng(42)
df = pd.DataFrame({
    "amount": np.exp(X_num[:, 0]) * 50,
    "account_age_days": np.clip(X_num[:, 1] * 100 + 300, 1, None),
    "country": rng.choice(["DE", "NL", "FR", "UK"], size=len(y)),
    "merchant_cat": rng.choice(["saas", "travel", "gaming"], size=len(y)),
})
df.loc[rng.random(len(df)) < 0.05, "amount"] = np.nan  # Inject 5% missing values

# 2. Production-safe Pipeline: every fit() happens STRICTLY inside each CV fold!
pre = ColumnTransformer([
    ("num", SimpleImputer(strategy="median", add_indicator=True), ["amount", "account_age_days"]),
    ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), ["country", "merchant_cat"]),
])
pipe = Pipeline([
    ("pre", pre),
    ("clf", HistGradientBoostingClassifier(
        max_depth=5, learning_rate=0.05, l2_regularization=1.0,
        class_weight="balanced", random_state=42,
    )),
])

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(pipe, df, y, cv=cv, scoring="average_precision")
print(f"5-Fold average precision: {scores.mean():.4f} +/- {scores.std():.4f}")
# Mean and population standard deviation across folds, scikit-learn 1.7.1
# 5-Fold average precision: 0.3632 +/- 0.1672
\`\`\`

---

## 5. Imbalanced Data, Probability Calibration & SHAP Explainability

When fraud is **0.5%** of transactions, a constant *"Not Fraud"* classifier scores **99.5% Accuracy**!
- Average precision weights precision by the increases in recall. Trapezoidal area under the precision-recall curve uses interpolation and can differ. Choose a threshold on validation data using error costs.
- **Time-Series Validation:** Never use random k-fold on time-ordered events! Use \`TimeSeriesSplit\` (walk-forward validation) so you never train on future timestamps to predict the past.

### Probability Calibration (Platt Scaling, Isotonic Regression & Brier Score)

Class weighting changes the fitted objective. Ranking may improve or worsen. Check predicted probabilities on representative out-of-sample data and fit a calibrator if needed. Reserve independent data for final evaluation.

| Method | How It Works | Best Sample Size | Risk |
| --- | --- | --- | --- |
| **Platt Scaling (Sigmoid)** | Fits a 2-parameter logistic curve \`1 / (1 + exp(A·s + B))\` to raw scores | Small (\`< 1,000\` samples) | Underfits if distortion is non-sigmoidal |
| **Isotonic Regression** | Fits a non-parametric monotonic step function | Larger (\`>= 1,000\` samples) | Overfits small calibration sets |
| **Brier Score (Metric)** | \`(1/n) Σ (pᵢ - yᵢ)²\` — lower is better (0.0 = perfect) | Any size | Combines calibration + sharpness |

### SHAP (Shapley Additive Explanations)

SHAP attributes a model output to features relative to a baseline. The value assigned to a subset depends on how missing features are modeled and on the background data. Some implementations approximate these contributions. No particular explanation method establishes compliance.

\`\`\`text
φᵢ = Σ_{S ⊆ F \\ {i}}  [ |S|!(|F| - |S| - 1)! / |F|! ] · [ f(S ∪ {i}) - f(S) ]

Additive Property:  f(x) = E[f(X)] + φ₁ + φ₂ + ... + φₚ
\`\`\`

#### Worked SHAP Attribution Example (Single Fraud Prediction, Log-Odds Space)

| Component | Feature Value | SHAP Contribution (\`φᵢ\`) | Cumulative Log-Odds | Implied Probability |
| --- | --- | --- | --- | --- |
| **Base Value \`E[f(X)]\`** | Dataset average | \`-3.50\` | \`-3.50\` | \`2.9%\` |
| \`amount\` | \`\$4,200\` (high) | \`+2.40\` | \`-1.10\` | \`25.0%\` |
| \`tx_count_last_1h\` | \`7\` (burst) | \`+1.80\` | \`+0.70\` | \`66.8%\` |
| \`account_age_days\` | \`920\` (trusted) | \`-0.50\` | \`+0.20\` | \`55.0%\` |
| **Final score** | — | Contributions sum to \`+3.70\` | \`−3.50 + 3.70 = +0.20\` | \`55.0%\` using the sigmoid, flagged at a 50% cutoff |

> [!WARNING]
> TreeSHAP runs in polynomial time \`O(TLD²)\` for tree ensembles (fast!), but SHAP values explain **correlations in the model**, not causal effects in the real world.

---

## 6. Advantages & Limitations: GBDTs vs. Deep Learning on Tabular Data

| Advantages of GBDTs (XGBoost / LightGBM) | Limitations of GBDTs |
| --- | --- |
| Learns nonlinear thresholds | Constant leaves do not extend a trend smoothly beyond observed features |
| Native missing-value handling, fast CPU training, exact TreeSHAP | Poor on raw unstructured inputs (images, audio, free text) |
| Usually needs little feature scaling | Irrelevant columns can still yield spurious splits |

---

## 7. Check Your Understanding (Interview Q&A)

:::qa Why is **PR-AUC** preferred over **ROC-AUC** when positive events are rare (e.g. 0.2% fraud)?
With 20 positives and 9,980 negatives, 18 true positives and 100 false positives give 90% recall and about 1% false-positive rate, yet only 18/118 ≈ 15.3% precision. A single threshold cannot determine ROC area.
:::

:::qa Why do we calibrate probabilities on a held-out set instead of the training set?
Tree ensembles can memorize training rows and output overconfident \`0.001\` or \`0.999\` probabilities on training data. Fitting Platt or Isotonic calibration on the same data learns a distorted mapping; using \`CalibratedClassifierCV\` with cross-validation or a separate calibration split yields honest out-of-sample probabilities.
:::

:::qa Why does \`StandardScaler\` inside a \`Pipeline\` not help XGBoost or LightGBM?
A positive affine rescaling preserves order. Standard trees often choose equivalent partitions. Finite precision and approximate algorithms can introduce differences. Fit any learned transforms within each training fold.
:::`,
    },
    {
      id: "dl-02-deep-learning-internals",
      order: 2,
      short: "Deep Learning Internals & PyTorch",
      title: "Deep Learning Internals: Backprop, AdamW, Normalization, Residual Nets & Mixed Precision",
      level: "Intermediate",
      readMin: 15,
      sources: [
        { label: "PyTorch Docs", url: "https://pytorch.org/docs/stable/index.html" },
        { label: "AI Engineering from Scratch", url: "https://aiengineeringfromscratch.com/learning-paths" }
      ],
      summary: "Why deep networks used to fail (vanishing gradients), how He/Xavier init, Residual connections, LayerNorm/RMSNorm, AdamW, Cosine LR schedules, and AMP BF16 training stabilize modern architectures.",
      markdown: `# Deep Learning Internals: Backprop, Optimizers, Norms & Stability

> [!NOTE]
> Deep networks pass gradients through many operations. Initialization, skip paths, normalization, optimization schedules and clipping address different risks. Their usefulness depends on the model and data.

---

## 1. Backpropagation & The Chain Rule

Training a neural network minimizes a scalar loss \`L\` by computing \`∂L/∂w\` for every parameter \`w\` via **reverse-mode automatic differentiation (Backpropagation)**. For a composition \`L(y(z(w)))\`:

\`\`\`text
∂L / ∂w = (∂L / ∂y) · (∂y / ∂z) · (∂z / ∂w)
\`\`\`

#### Worked Scalar Backprop Example

Consider a single neuron \`z = w·x + b\`, activation \`a = ReLU(z)\`, and squared error \`L = (a - y)²\` with \`x = 2.0, w = 1.5, b = -1.0, y = 4.0\`:

| Step | Formula | Forward Value | Local Derivative | Upstream \`∂L/∂node\` |
| --- | --- | --- | --- | --- |
| 1. Linear | \`z = w·x + b\` | \`1.5(2.0) - 1.0 = 2.0\` | \`∂z/∂w = x = 2.0\` | \`∂L/∂w = (-4.0)(2.0) = -8.0\` |
| 2. ReLU | \`a = max(0, z)\` | \`2.0\` | \`∂a/∂z = 1.0\` (since \`z > 0\`) | \`∂L/∂z = (-4.0)(1.0) = -4.0\` |
| 3. Loss | \`L = (a - y)²\` | \`(2.0 - 4.0)² = 4.0\` | \`∂L/∂a = 2(a - y) = -4.0\` | \`∂L/∂a = -4.0\` |

A product of 50 Jacobians with spectral norms 0.8 has norm at most \`0.8^50 ≈ 0.0000143\`. With norms 1.2 the upper bound is about 9,100, attainable with aligned directions. Residual blocks add an identity term to the derivative. Cancellation or amplification can still occur.

---

## 2. Weight Initialization (Xavier / Glorot vs. He / Kaiming)

If initial weights are too small, activations collapse to zero; too large, they explode. Initialization preserves activation variance across layers (\`Var(y) ≈ Var(x)\`):

| Initializer | Weight Variance \`Var(W)\` | Designed For | Why? |
| --- | --- | --- | --- |
| **Xavier / Glorot** | \`2 / (n_in + n_out)\` | \`tanh\`, \`sigmoid\`, linear projections | Assumes symmetric linear region around 0 |
| **He / Kaiming** | \`2 / n_in\` for fan-in ReLU | ReLU | Compensates for the change in second moment under a symmetric input distribution. Other activations can require different gains |

---

## 3. Normalization Compared (BatchNorm vs. LayerNorm vs. RMSNorm)

\`\`\`text
LayerNorm(x) = γ · (x - μ) / √(σ² + ε) + β      where μ = mean(x), σ² = var(x)
RMSNorm(x)   = γ · x / √( (1/d) Σ xᵢ² + ε )     (no mean subtraction, no β bias)
\`\`\`

| Norm | Normalizes Across | Used In | Why? |
| --- | --- | --- | --- |
| **BatchNorm2d** | Per channel over N, H and W during training | CNNs | Very few values yield noisy statistics. Evaluation normally uses running estimates |
| **LayerNorm** | Feature dim \`(D)\` per token | Original Transformer, BERT, GPT-2 | Independent of batch size; identical behavior in train & eval |
| **RMSNorm** | Root mean square over features | Many language models | Omits centering. Speed depends on kernels and device |

> [!TIP]
> **Pre-Norm vs. Post-Norm:** Modern LLMs apply \`x + Attention(RMSNorm(x))\` (**Pre-Norm**) rather than \`LayerNorm(x + Attention(x))\` so the residual stream remains an unobstructed identity highway.

---

## 4. AdamW & Cosine Learning Rate Schedule

In classic Adam with L2 regularization, weight decay is added to the gradient \`g_t\`, so it gets divided by \`√v_t\`—weakening regularization on large-gradient parameters. **AdamW** decouples weight decay directly from the adaptive step:

\`\`\`text
m_t = β₁·m_{t-1} + (1 - β₁)·g_t                  (1st moment / momentum, β₁ = 0.9)
v_t = β₂·v_{t-1} + (1 - β₂)·g_t²                 (uncentered second moment)
m̂_t = m_t / (1 - β₁ᵗ),   v̂_t = v_t / (1 - β₂ᵗ)  (bias correction)
w_t = w_{t-1} - η_t · ( m̂_t / (√v̂_t + ε) + λ·w_{t-1} )   <-- decoupled weight decay λ
\`\`\`

One possible schedule ramps up to a peak learning rate and then follows a half cosine. Here the floor is one tenth of the peak. Both warmup length and floor are tuning choices.

\`\`\`text
η_t = η_min + 0.5 · (η_max - η_min) · (1 + cos(π · (t - T_warmup) / (T_total - T_warmup)))
\`\`\`

---

## 5. Mixed Precision: BF16 vs. FP16 (\`GradScaler\`)

| Format | Sign / Exp / Mantissa | Dynamic Range | Precision | Needs \`GradScaler\`? | Hardware |
| --- | --- | --- | --- | --- | --- |
| **FP32** | 1 / 8 / 23 | \`±3.4 × 10³⁸\` | High (7 digits) | No | All GPUs/CPUs |
| **FP16** | 1 / 5 / 10 | Maximum 65,504 | Medium | Often useful to reduce underflow | Example V100 |
| **BF16** | 1 / 8 / 7 | Maximum about \`3.39 × 10³⁸\` | Coarser than FP16 | Usually unnecessary. Overflow and underflow remain possible | Example A100 |

---

## 6. Production PyTorch Training Loop (AMP + Fixed Gradient Accumulation)

> [!WARNING]
> For ten equal batches and groups of four, update on batches 4, 8 and 10. Both batches 9 and 10 need weight 1/2. \`drop_last\` only drops a short data batch. For unequal batches, divide summed example losses by the total examples in that group.

\`\`\`python
import math
import torch
import torch.nn as nn
from torch.nn.utils import clip_grad_norm_
from torch.utils.data import DataLoader, TensorDataset

torch.manual_seed(42)
device = "cuda" if torch.cuda.is_available() else "cpu"
amp_dtype = torch.bfloat16 if (device == "cuda" and torch.cuda.is_bf16_supported()) else torch.float16
use_scaler = (device == "cuda" and amp_dtype == torch.float16)

# Synthetic dataset: 10 mini-batches (not divisible by accum_steps=4!)
X = torch.randn(160, 16)
y = torch.randint(0, 3, (160,))
loader = DataLoader(TensorDataset(X, y), batch_size=16, shuffle=True)

model = nn.Sequential(nn.Linear(16, 64), nn.GELU(), nn.LayerNorm(64), nn.Linear(64, 3)).to(device)
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-3, weight_decay=0.01)
scaler = torch.amp.GradScaler("cuda", enabled=use_scaler)

accum_steps = 4
total_opt_steps = math.ceil(len(loader) / accum_steps)
warmup_steps = 1

def lr_lambda(opt_step: int) -> float:
    if opt_step < warmup_steps:
        return float(opt_step + 1) / max(1, warmup_steps)
    progress = min(1.0, (opt_step + 1 - warmup_steps) / max(1, total_opt_steps - warmup_steps))
    return 0.1 + 0.9 * 0.5 * (1.0 + math.cos(math.pi * progress))

scheduler = torch.optim.lr_scheduler.LambdaLR(optimizer, lr_lambda)

model.train()
optimizer.zero_grad(set_to_none=True)
opt_updates = 0
for step, (bx, by) in enumerate(loader, start=1):
    bx, by = bx.to(device), by.to(device)
    is_last_batch = (step == len(loader))
    # Normalize loss by the actual number of micro-batches in this accumulation window
    group_start = ((step - 1) // accum_steps) * accum_steps
    window_size = min(accum_steps, len(loader) - group_start)

    with torch.amp.autocast(device_type=device, dtype=amp_dtype, enabled=(device == "cuda")):
        loss = criterion(model(bx), by) / window_size

    scaler.scale(loss).backward()

    if step % accum_steps == 0 or is_last_batch:
        scaler.unscale_(optimizer)
        clip_grad_norm_(model.parameters(), max_norm=1.0)
        old_scale = scaler.get_scale()
        scaler.step(optimizer)
        scaler.update()
        optimizer.zero_grad(set_to_none=True)
        if scaler.get_scale() < old_scale:  # Default scaler skipped a nonfinite update
            continue
        scheduler.step()
        opt_updates += 1

print(f"Processed {len(loader)} batches -> {opt_updates} optimizer updates (final LR={scheduler.get_last_lr()[0]:.5f})")
# Example Output:
# Processed 10 batches -> 3 optimizer updates (final LR=0.00030)
\`\`\`

---

## 7. Advantages & Limitations of Modern Stability Techniques

| Advantages | Limitations |
| --- | --- |
| BF16 reduces the need for gradient scaling | Two FP32 Adam moments cost eight bytes per parameter when stored in that format |
| Gradient accumulation emulates large batches on a single GPU | Does not fix BatchNorm small-batch statistics (use GroupNorm/LayerNorm) |
| Warmup allows smaller early steps | Schedule endpoints depend on the training budget |

---

## 8. Check Your Understanding (Interview Q&A)

:::qa Why does \`Gradient Accumulation\` let you train with an effective batch size of 256 on a GPU that only fits 32 in VRAM?
For an additive mean loss and equal batches, accumulate eight microbatch means weighted by 1/8 before one update. Only one microbatch needs live activations at a time. Batch-dependent operations, random layers and floating-point rounding can change the result.
:::

:::qa Why is gradient scaling more common with FP16 than BF16?
FP16 has only 5 exponent bits (max ~65,504, min normal ~\`6 × 10⁻⁵\`), so small gradients underflow to \`0.0\`; \`GradScaler\` multiplies loss by a large factor before \`.backward()\` and unscales before \`.step()\`. BF16 keeps all 8 exponent bits of FP32, giving the same huge dynamic range without scaling.
:::

:::qa How does AdamW differ from Adam with coupled L2 regularization?
Coupled L2 changes both gradient moment estimates. AdamW applies a separate decay proportional to each parameter and the learning rate. Which performs better depends on tuning and task.
:::`,
    },
    {
      id: "cv-03-computer-vision-production",
      order: 3,
      short: "Modern Computer Vision & Real-Time CV",
      title: "Modern Computer Vision: Detection (YOLO/RT-DETR), ViT, SAM, Tracking & Edge Deployment",
      level: "Senior",
      readMin: 15,
      sources: [
        { label: "PyTorch Vision", url: "https://pytorch.org/vision/stable/index.html" },
        { label: "Hugging Face CV", url: "https://huggingface.co/tasks" }
      ],
      summary: "CNNs vs Vision Transformers (ViT), 1-stage vs Transformer detectors (YOLO/RT-DETR), IoU/mAP/NMS, SAM/SAM2 zero-shot segmentation, ByteTrack multi-object tracking, and real-time TensorRT/DeepStream pipelines.",
      markdown: `# Modern Computer Vision: Detection, ViT, SAM & Real-Time Pipelines

> [!NOTE]
> A detector proposes bounding boxes. A second model might segment an object or read a label. Measure frame rate, delay and missed objects on the target hardware before deciding which frames can skip work.

---

## 1. Architecture Evolution: CNNs → ViT → Foundation Models

| Task | Classic / Edge-Fast | Modern Transformer / Foundation | Key Metric |
| --- | --- | --- | --- |
| **Classification** | ConvNeXt, EfficientNet, ResNet | **ViT**, Swin Transformer, DINOv2 | Top-1 / Top-5 Acc |
| **Object Detection** | YOLOv8/11, YOLOX | **RT-DETR**, **D-FINE**, RF-DETR (NMS-free!), GroundingDINO | **mAP@0.5:0.95** |
| **Segmentation** | Mask R-CNN, U-Net | **SAM / SAM 2** (promptable zero-shot image & video masks) | mIoU / Dice |
| **Tracking** | DeepSORT | ByteTrack and BoT-SORT are tracking algorithms that can use detector outputs | HOTA, IDF1 |
| **Multimodal VLM** | CLIP (contrastive image-text) | Qwen2.5-VL, Gemini Vision, LLaVA (OCR + VQA + grounding) | DocVQA / ChartQA |

---

## 2. Vision Transformers (ViT) & Segment Anything (SAM / SAM 2)

### How Vision Transformers (ViT) Work
1. **Patchify:** Slice an \`H × W × 3\` image (e.g. \`224 × 224\`) into \`N = (H/P)·(W/P)\` non-overlapping patches of size \`P × P\` (e.g. \`16 × 16\` → \`196\` patches).
2. Flatten each patch and project it to D dimensions. The original ViT classifier adds a class token and learned one-dimensional position embeddings, giving 197 tokens in this example.
3. Global attention lets any patch attend to any other patch in the first block. Its quality relative to a CNN depends on pretraining, dataset size and architecture.

### How SAM & SAM 2 Achieve Zero-Shot Segmentation
- Original SAM encodes the image, encodes prompts such as points, boxes or a mask, and decodes masks. Text grounding typically needs an additional component.
- SAM 2 adds memory for video. Track quality can degrade under occlusion, so inspect difficult frames and refine prompts.

---

## 3. Detection Internals: IoU, NMS & Exact \`mAP@0.5:0.95\`

- **IoU (Intersection over Union):** \`Area(A ∩ B) / Area(A ∪ B)\`. Ranges from \`0.0\` (no overlap) to \`1.0\` (exact match).
- **NMS (Non-Maximum Suppression):** One-stage CNN detectors emit multiple overlapping boxes per object. NMS sorts by confidence, keeps the top box, and suppresses duplicates with \`IoU > threshold\` (e.g. \`0.45\`). *(DETR / RT-DETR / D-FINE use Hungarian bipartite matching during training so they need **zero NMS**!)*

### How \`mAP@0.5:0.95\` (COCO Primary Metric) Is Computed

1. For each class and threshold, match detections within each image in score order against eligible ground truth. Then rank across images. Here we omit crowd regions, ignored labels and detection caps.
2. **AP (Average Precision)** is the area under the monotonically interpolated PR curve (COCO uses 101-point interpolation).
3. **mAP@t** averages AP across all classes. **\`mAP@0.5:0.95\`** averages \`mAP@t\` across **10 strict IoU thresholds**: \`0.50, 0.55, 0.60, ..., 0.95\`.

#### Worked AP Calculation Example (1 Class, 3 Ground-Truth Objects, \`IoU >= 0.50\`)

| Rank | Confidence | Match | Cum. TP | Cum. FP | Precision | Recall | Best precision from this rank onward |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | \`0.95\` | **TP** | \`1\` | \`0\` | \`1.00\` | \`0.33\` | \`1.00\` |
| 2 | \`0.88\` | **FP** | \`1\` | \`1\` | \`0.50\` | \`0.33\` | \`0.67\` |
| 3 | \`0.80\` | **TP** | \`2\` | \`1\` | \`0.67\` | \`0.67\` | \`0.67\` |
| 4 | \`0.72\` | **FP** | \`2\` | \`2\` | \`0.50\` | \`0.67\` | \`0.60\` |
| 5 | \`0.65\` | **TP** | \`3\` | \`2\` | \`0.60\` | \`1.00\` | \`0.60\` |

The all-points integral is \`(1 + 2/3 + 3/5)/3 ≈ 0.75556\`. COCO samples recall at 0.00 through 1.00 in steps of 0.01. The first 34 levels receive 1, the next 33 receive 2/3 and the last 34 receive 3/5. The average is \`76.4/101 ≈ 0.75644\`. Both round to 0.756 here.

### Complete Runnable IoU & NMS Implementation in Python

\`\`\`python
def compute_iou(box_a: list[float], box_b: list[float]) -> float:
    """Compute IoU for [x1, y1, x2, y2] bounding boxes."""
    x1, y1 = max(box_a[0], box_b[0]), max(box_a[1], box_b[1])
    x2, y2 = min(box_a[2], box_b[2]), min(box_a[3], box_b[3])
    inter = max(0.0, x2 - x1) * max(0.0, y2 - y1)
    area_a = max(0.0, box_a[2] - box_a[0]) * max(0.0, box_a[3] - box_a[1])
    area_b = max(0.0, box_b[2] - box_b[0]) * max(0.0, box_b[3] - box_b[1])
    union = area_a + area_b - inter
    return inter / union if union > 0 else 0.0

def nms(boxes: list[list[float]], scores: list[float], iou_thresh: float = 0.45) -> list[int]:
    """Greedy suppression for a single class."""
    if len(scores) != len(boxes) or not 0 <= iou_thresh <= 1:
        raise ValueError("Check score count and IoU threshold")
    order = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)
    kept = []
    while order:
        best = order.pop(0)
        kept.append(best)
        order = [i for i in order if compute_iou(boxes[best], boxes[i]) <= iou_thresh]
    return kept

boxes = [
    [10, 10, 50, 50],   # Box 0: high-conf person
    [12, 12, 52, 48],   # Box 1: duplicate overlapping Box 0
    [100, 100, 140, 140], # Box 2: separate person
]
scores = [0.92, 0.81, 0.87]
print(f"IoU(0, 1) = {compute_iou(boxes[0], boxes[1]):.3f}")
print(f"Kept indices after NMS: {nms(boxes, scores, iou_thresh=0.45)}")
# Example Output:
# IoU(0, 1) = 0.818
# Kept indices after NMS: [0, 2]
\`\`\`

---

## 4. Edge Deployment Pipeline (TensorRT & NVIDIA DeepStream)

A GPU pipeline can reduce frame copies between decode and inference. Capacity depends on resolution, codec, batching, tracking and model size. Profile each stage.

\`\`\`mermaid
flowchart LR
    CAM["RTSP Cameras<br/>(1..N Streams)"] --> DEC["NVDEC Hardware<br/>H.264/H.265 Decode"]
    DEC --> MUX["nvstreammux<br/>Dynamic GPU Batching"]
    MUX --> TRT["TensorRT Engine<br/>(FP16 / INT8 RT-DETR or D-FINE)"]
    TRT --> TRK["Per-Stream ByteTrack<br/>(Isolated Kalman State)"]
    TRK -->|"Person in ROI?"| GATE["Conditional Secondary Model<br/>(Pose / Re-ID / VLM)"]
    GATE --> SINK["Kafka / Webhooks /<br/>Ring-Buffer Clip Store"]
\`\`\`

- **Shared Read-Only \`ModelRegistry\`** in VRAM (load detector weights once) + **isolated per-camera state** (each RTSP stream owns its own ByteTrack tracker & ring buffer).
- ByteTrack first matches higher-confidence detections, then uses lower-confidence detections for remaining tracks. This can recover partially occluded objects. Tune thresholds with held-out video.
- A detector can trigger a more expensive model for selected regions. Errors at the gate can hide objects from the second model.

> [!WARNING]
> Review licenses separately for source, weights and dependencies before deployment. Check [the publisher’s terms](https://www.ultralytics.com/license) for the selected release.

---

## 5. Advantages & Limitations: CNNs vs. Vision Transformers in Production

| Advantages of Transformer Detectors (RT-DETR / D-FINE) | Limitations |
| --- | --- |
| End-to-end NMS-free (predictable latency in dense crowds) | Heavier attention ops on ultra-low-power MCUs / older edge NPUs |
| Global context reduces false positives on ambiguous backgrounds | Higher memory footprint at very high input resolutions (\`> 1280px\`) |
| Can support accelerator deployment with suitable operators | Test export compatibility and measure quantized accuracy |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why must you NEVER share a single ByteTrack tracker instance across 10 concurrent camera streams?
ByteTrack maintains stateful Kalman Filter velocity predictions and track IDs across consecutive frames. Feeding Camera 1 Frame 1 followed by Camera 2 Frame 1 into the same tracker interleaves unrelated bounding boxes and destroys every track ID. Always instantiate **1 tracker per stream** while sharing stateless model weights.
:::

:::qa Why is \`mAP@0.5:0.95\` much stricter than \`mAP@0.50\`?
A loose box that barely overlaps half the object passes \`IoU >= 0.50\`, earning full credit under \`mAP@0.50\`. Averaging across 10 thresholds up to \`0.95\` rewards tight, pixel-accurate localization needed for robotics, counting, and cropping downstream OCR/Re-ID inputs.
:::

:::qa Why can repeated SAM prompts on one image be faster than the first?
Cache the image embedding and rerun only the prompt encoder and mask decoder. Measure first-prompt latency separately from later prompts.
:::`,
    },
    {
      id: "nlp-04-nlp-bert-ir",
      order: 4,
      short: "NLP, BERT & Information Retrieval",
      title: "NLP & Information Retrieval: Word2Vec → BERT/Encoder-Decoder → BM25 & Bi-Encoders",
      level: "Intermediate",
      readMin: 14,
      sources: [
        { label: "Hugging Face NLP Course", url: "https://huggingface.co/learn/nlp-course" }
      ],
      summary: "Evolution from TF-IDF & Word2Vec to contextualized BERT/RoBERTa encoders, Encoder-Decoder (T5/BART) vs Decoder-only (GPT/Llama), BM25 exact math, and modern dense retrieval (MRL / BGE / E5).",
      markdown: `# NLP & Information Retrieval: From TF-IDF, Word2Vec & BM25 to BERT & Modern Embeddings

> [!NOTE]
> Search often uses several models. A lexical retriever can match an exact product code, a dense encoder can find paraphrases and a reranker can score the most promising pairs.

---

## 1. Classical Foundations: TF-IDF & Word2Vec

### TF-IDF (Term Frequency – Inverse Document Frequency)
Weights a word high if it appears often in document \`d\` but rarely across the full corpus of \`N\` documents:

\`\`\`text
TF-IDF(t, d) = TF(t, d) × log( N / df(t) )
\`\`\`

- **Strength:** Exact lexical matching for error codes (\`ERR_554\`), product SKUs, and legal terms.
- A word-level TF-IDF representation cannot directly match synonyms with no shared features. Cosine similarity is zero for disjoint nonzero vectors.

### Word2Vec (Static Dense Embeddings)
Learns dense vectors (e.g. 300-dim) from co-occurrence windows using two architectures:
- **CBOW (Continuous Bag of Words):** Predicts the center word from surrounding context words (faster, smooths rare words).
- **Skip-Gram:** Predicts surrounding context words from the center word (better on rare words & smaller corpora).
- Each vocabulary entry has one static vector. The word bank has the same lookup in both phrases, although their other words differ. Contextual encoders can change the representation of bank itself.

---

## 2. The 3 Transformer Families (Know Which One to Pick!)

| Family | Attention Mask | Pre-Training Objective | Best Production Tasks |
| --- | --- | --- | --- |
| **Encoder-Only** (BERT, RoBERTa, ModernBERT, DeBERTa) | **Bidirectional** (full left + right context) | Masked Language Modeling (MLM) | **Embeddings, Cross-Encoder Rerankers, NER, Guardrail Classifiers** |
| **Decoder-only** (GPT-2, Llama) | Causal | Next-token prediction | Generation and instruction following after appropriate training |
| **Encoder-Decoder** (T5, Flan-T5, Whisper) | Bidirectional Encoder + Causal Decoder | Span corruption / seq2seq | Translation, speech-to-text (Whisper), structured seq2seq |

---

## 3. A BM25 variant and worked calculation

**Okapi BM25** upgrades TF-IDF with **term-frequency saturation** (\`k1 ≈ 1.5\`: repeating a word 50× doesn't score 50× higher) and **document-length normalization** (\`b ≈ 0.75\`: penalizes bloated documents):

\`\`\`text
BM25(q, D) = Σ_{t ∈ q}  IDF(t) · [ f(t, D) · (k₁ + 1) ] / [ f(t, D) + k₁ · (1 - b + b · |D| / avgdl) ]

IDF(t) = ln( (N - df(t) + 0.5) / (df(t) + 0.5) + 1 )
\`\`\`

#### Worked BM25 Calculation (\`N = 1000\`, \`avgdl = 100\`, \`k₁ = 1.5\`, \`b = 0.75\`, Query = \`"kubernetes"\`, \`df = 10\`)

First compute \`IDF("kubernetes") = ln((1000 - 10 + 0.5) / (10 + 0.5) + 1) = ln(95.33) ≈ 4.557\`. Now compare a focused short doc vs. a bloated spammy doc:

| Document | Length | Frequency | Length factor | Saturation ratio | BM25 score |
| --- | --- | --- | --- | --- | --- |
| **A** | 80 | 3 | \`0.25 + 0.75(0.8) = 0.85\` | \`7.5 / 4.275\` | \`7.9954 ≈ 8.00\` |
| **B** | 400 | 6 | \`0.25 + 0.75(4) = 3.25\` | \`15 / 10.875\` | \`6.2860 ≈ 6.29\` |

Document B contains twice as many matches. Length normalization and saturation still give A the higher score. Round only after the final multiplication.

---

## 4. Modern Dense Retrieval: Matryoshka (MRL), Bi-Encoders vs. Cross-Encoders

Matryoshka training encourages useful prefixes at selected dimensions. Cutting a 768-dimensional float32 vector to 256 reduces its raw storage from 3,072 to 1,024 bytes. Index overhead remains. Measure recall at each supported size.

| Model Family | Full Native Dimension | Common MRL Truncated Dims | Notes |
| --- | --- | --- | --- |
| **Nomic (\`nomic-embed-text-v1.5\`)** | **768** | 512, 256, 128, 64 | Open-weights, 8k context, strong MRL |
| **BGE-M3** | 1024 | Use full size unless the model documents shorter prefixes | Supports dense, sparse and multi-vector retrieval |
| **OpenAI \`text-embedding-3-small\`** | **1536** | 512, 256 | API-hosted; \`3-large\` is **3072**-dim |

### Bi-Encoder vs. Cross-Encoder Architecture

| Dimension | Bi-Encoder (Retrieval) | Cross-Encoder (Reranking) |
| --- | --- | --- |
| **Input Encoding** | Encodes \`query\` and \`doc\` **separately** into vectors | Concatenates \`[CLS] query [SEP] doc [SEP]\` together |
| **Cross-Token Attention** | None (only final dot-product/cosine) | **Full token-to-token attention** between query & doc |
| **Offline indexing** | Precompute document vectors | Joint scoring needs the query and each candidate. Pairs can be batched |
| **Example role** | Retrieve 100 candidates | Rerank to select five results |

### Runnable BM25 and simulated embedding comparison

This prints two scores per document. A later reranking stage would need an additional model.

\`\`\`python
import math
import numpy as np

# 1. Exact BM25 scorer
def bm25_score(query_terms: list[str], doc_terms: list[str], corpus: list[list[str]], k1=1.5, b=0.75) -> float:
    if not corpus or not any(corpus):
        raise ValueError("Corpus must contain tokens")
    n = len(corpus)
    avgdl = sum(len(d) for d in corpus) / n
    score = 0.0
    for term in query_terms:
        df = sum(1 for d in corpus if term in d)
        idf = math.log((n - df + 0.5) / (df + 0.5) + 1.0)
        tf = doc_terms.count(term)
        denom = tf + k1 * (1.0 - b + b * (len(doc_terms) / avgdl))
        score += idf * (tf * (k1 + 1.0)) / denom if denom > 0 else 0.0
    return score

corpus = [
    ["kubernetes", "pod", "oom", "killed", "memory", "limit"],
    ["docker", "container", "build", "cache", "layer"],
    ["kubernetes", "ingress", "tls", "certificate", "renewal"],
]
query = ["kubernetes", "memory"]
bm25_scores = [bm25_score(query, doc, corpus) for doc in corpus]

# 2. Compute cosine using the norms of simulated vectors.
q_vec = np.array([0.80, 0.55, 0.10, 0.22])
d_vecs = np.array([
    [0.78, 0.60, 0.08, 0.16],  # Doc 0: K8s OOM memory
    [0.15, 0.20, 0.92, 0.28],  # Doc 1: Docker build
    [0.75, 0.10, 0.20, 0.62],  # Doc 2: K8s TLS
])
cos_scores = (d_vecs @ q_vec) / (np.linalg.norm(d_vecs, axis=1) * np.linalg.norm(q_vec))

for i in range(len(corpus)):
    print(f"Doc {i} | BM25={bm25_scores[i]:.3f} | Bi-Encoder Cos={cos_scores[i]:.3f}")
# Example Output:
# Doc 0 | BM25=1.374 | Bi-Encoder Cos=0.997
# Doc 1 | BM25=0.000 | Bi-Encoder Cos=0.386
# Doc 2 | BM25=0.484 | Bi-Encoder Cos=0.812
\`\`\`

---

## 5. Advantages & Limitations: Lexical (BM25) vs. Dense (Bi-Encoder) Retrieval

| Advantages of Hybrid (BM25 + Dense + Reranker) | Limitations |
| --- | --- |
| Captures both exact identifiers (\`CVE-2026\`) and paraphrases | Requires maintaining both an inverted index and a vector index |
| Reranking can improve precision | Evaluate latency and relevance at the chosen candidate count |
| Shorter supported embeddings reduce storage | Quality can vary by domain and prefix length |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa When might a small encoder be a useful alternative for classification or reranking?
A specialized encoder can score a fixed set of classes or query–document pairs directly. Benchmark quality, latency and cost at the expected input lengths and batch sizes. Check calibration on held-out labels before interpreting a score as a probability. Validate downstream decisions even when a model emits only scores.
:::

:::qa Why did Word2Vec fail on words like "bank" or "apple", and how did BERT fix it?
Word2Vec assigns a single static vector per vocabulary entry regardless of surrounding words. BERT runs bidirectional self-attention across the entire sentence, producing a **contextualized vector** where *"river bank"* and *"central bank"* occupy completely different regions of embedding space.
:::

:::qa When truncating a Matryoshka (MRL) embedding from 1536 dims to 256 dims, what post-processing step must you remember?
For cosine scoring via dot products, normalize each nonzero prefix after slicing and apply the same procedure to queries and documents. Use the model’s recommended preprocessing. Raw inner product models may rely on vector magnitude.
:::`,
    }
  ]
});
