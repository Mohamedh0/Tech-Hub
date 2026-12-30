// Rich, self-contained GeeksforGeeks-style tutorial articles for TensorFlow.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "tf-00": `
## Why Put Numbers Into Tensors? — Complete Guide

A **dense tensor** stores values of one data type in a rectangular arrangement. A scalar has no axes, a vector has one, and a matrix has two. TensorFlow can place supported operations on CPUs, GPUs or TPUs and differentiate suitable operations on floating-point or complex values. [TensorFlow tensor guide](https://www.tensorflow.org/guide/tensor)

> [!NOTE]
> When you add two 1,000-element tensors, you write one operation. A kernel carries out many element additions using instructions or threads appropriate to the device. One Python call can therefore replace a long Python loop. For small arrays the cost of launching a kernel can outweigh the benefit.

---

### 1. Python Lists vs. NumPy Arrays vs. TensorFlow Tensors

| Property | Python \`list\` | NumPy \`ndarray\` | \`tf.Tensor\` |
| --- | --- | --- | --- |
| **Memory layout** | Array of object references | Typed buffer with [strides](https://numpy.org/doc/stable/reference/generated/numpy.ndarray.strides.html). A slice such as \`a[::2]\` can be non-contiguous. | Typed data with a physical layout managed by the runtime and device |
| **Mixed Data Types** | Allowed (\`[1, "a", 3.5]\`) | Uniform dtype | Uniform dtype (e.g., \`tf.float32\`) |
| **Accelerators** | Python list operations use the host | Standard NumPy uses CPU | Supported operations can run on configured GPUs or TPUs |
| **Automatic Differentiation** | No | No | **Yes** (via \`tf.GradientTape\`) |
| **Mutability** | Mutable | Mutable in-place | **Immutable** (use \`tf.Variable\` for mutable weights) |

---

### 2. Core Tensor Dimensions (Rank) & Real-World Shapes

| Rank (\`ndim\`) | Mathematical Name | Typical Shape | Real-World ML Example |
| --- | --- | --- | --- |
| **\`0\`** | Scalar | \`()\` | Single loss value \`0.42\` |
| **\`1\`** | Vector | \`(D,)\` | One row of \`D\` tabular features |
| **\`2\`** | Matrix | \`(B, D)\` | Mini-batch of \`B\` tabular rows |
| **3** | Sequence batch | \`(B,T,D)\` | B sequences of T positions, each position represented by D values |
| **\`4\`** | 4D Tensor | \`(B, H, W, C)\` | Batch of \`B\` RGB images (TensorFlow NHWC default) |

---

### 3. Worked Comparison: Loop vs. Vectorized Tensor Op

Suppose we normalize 4 pixel values \`[0, 64, 128, 255]\` to \`[0.0, 1.0]\`:

| Step | Python Loop | Vectorized \`tf.Tensor\` |
| --- | --- | --- |
| **Code** | \`[p / 255.0 for p in pixels]\` | \`tf.cast(pixels, tf.float32) / 255.0\` |
| **Execution** | Python performs a division for each element | TensorFlow dispatches operations over arrays of values |
| **Rounded to three decimals** | \`[0.000, 0.251, 0.502, 1.000]\` | Same displayed values after rounding, with float32 precision |
| **Timing considerations** | Include construction of the result list | Include conversion and device transfers when required. Time complete operations after warmup. |

---

### 4. TensorFlow Immutability & Graph Compatibility

| Rule | Why TensorFlow Enforces It | Practical Impact |
| --- | --- | --- |
| **Immutable \`tf.Tensor\`** | Safe sharing across parallel ops & \`@tf.function\` graphs | Operations return a new tensor; you cannot write \`t[0] = 5\` |
| **Rectangular Shape** | Enables fixed-stride C++/CUDA memory indexing | Use \`tf.RaggedTensor\` or padding for variable-length text |
| **Uniform dtype** | Each tensor uses one element type | Match operands to a dtype supported by the operation |

---

### 5. Complete End-to-End Implementation (TensorFlow)

\`\`\`python
import tensorflow as tf

# Convert a Python nested list into a float32 tensor
raw = [[10.0, 20.0, 30.0],
       [40.0, 50.0, 60.0]]
x = tf.constant(raw, dtype=tf.float32)

# Vectorized math runs in compiled C++/CUDA kernels
scaled = (x - tf.reduce_mean(x)) / 10.0

print("Shape:", x.shape, "| Rank:", x.ndim, "| Dtype:", x.dtype)
print("Scaled tensor:\\n", scaled.numpy())
# Example Output:
# Shape: (2, 3) | Rank: 2 | Dtype: <dtype: 'float32'>
# Scaled tensor:
#  [[-2.5 -1.5 -0.5]
#   [ 0.5  1.5  2.5]]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import tensorflow as tf

t = tf.constant([1.0, 2.0, 3.0])

# WRONG: tf.Tensor is immutable — item assignment raises TypeError!
# t[0] = 9.0  -> TypeError: 'tensorflow.python.framework.ops.EagerTensor' object does not support item assignment

# RIGHT: use tf.Variable when you need mutable state, or create a new tensor
v = tf.Variable([1.0, 2.0, 3.0])
v[0].assign(9.0)
print("Updated Variable:", v.numpy())  # [9. 2. 3.]
\`\`\`

> [!TIP]
> In eager mode, \`.numpy()\` may wait for accelerator results and copy them to the host. A symbolic tensor inside a traced \`tf.function\` has no eager \`.numpy()\` conversion. Return the tensor and convert it outside the function.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Vectorized kernels can reduce Python loop overhead | Dispatch overhead can dominate very small inputs |
| Many operations support different devices | Supported kernels and dtypes vary by device |
| Built-in automatic differentiation and XLA compilation | Immutability feels unfamiliar to Python list users at first |

**Real-world uses:** Batch image preprocessing, audio spectrogram pipelines, neural network weights and activations, and large-scale recommendation embeddings.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can’t you assign \`t[0] = 5\` on a \`tf.Tensor\`?
\`tf.Tensor\` objects are **immutable** by design so TensorFlow’s execution graph and \`GradientTape\` can safely track values without hidden in-place mutations corrupting gradients. Use \`tf.Variable\` for mutable parameters.
:::

:::qa When is a plain Python list still better than a \`tf.Tensor\`?
For tiny control-flow metadata, string configuration lists, or appending items dynamically one by one before converting the finished collection into a single \`tf.Tensor\`.
:::

:::qa How do you convert between NumPy arrays and TensorFlow tensors?
Use \`tf.convert_to_tensor(array)\` to construct a tensor. For a dense numeric eager tensor, \`.numpy()\` gives a NumPy value on the host. Conversion can require a copy. Avoid relying on shared storage.
:::
`,

  "tf-01": `
## Tensors and Data Types — Complete Guide

A **tf.Tensor** has a shape and a dtype. Shape describes its axes, which may be partly unknown while tracing. The dtype describes the elements, including numbers, booleans or strings. Standard TensorFlow arithmetic on two tensors often requires matching dtypes. Cast deliberately before adding int32 and float32 tensors.

> [!NOTE]
> A dtype specifies representation and precision. An FP16 or BF16 value occupies two bytes, half the bytes of FP32. Mixed precision can leave model variables and optimizer state at higher precision.

---

### 1. Common TensorFlow Data Types & Memory Footprint

| Dtype | Bits / Bytes | Numeric Range / Precision | Primary Use in TensorFlow |
| --- | --- | --- | --- |
| **\`tf.float32\`** | 32-bit (4 B) | ~7 decimal digits | Default for weights, inputs, and losses |
| **\`tf.float64\`** | 64-bit (8 B) | ~15 decimal digits | Scientific computing (rarely needed in DL; slower on GPU) |
| **\`tf.float16\`** | 16-bit (2 B) | Max \`65,504\`, ~3 digits | Mixed-precision GPU training (needs loss scaling) |
| **\`tf.bfloat16\`** | 16-bit (2 B) | Same exponent range as FP32 | TPU & modern GPU (A100/H100) mixed precision |
| **\`tf.int32\` / \`tf.int64\`** | 4 B / 8 B | Exact integers | Class indices, token IDs, tensor shapes |
| **\`tf.uint8\`** | 8-bit (1 B) | \`0\` to \`255\` | Raw decoded image pixels before normalization |
| **\`tf.bool\`** | 1 B | \`True\` / \`False\` | Boolean masks (\`tf.boolean_mask\`, \`tf.where\`) |

---

### 2. Core Dtype Rules in TensorFlow

| Rule | Behavior | Example | What Happens If Violated |
| --- | --- | --- | --- |
| **No Silent Int+Float Mixing** | \`tf.int32 + tf.float32\` is rejected | Cast explicitly via \`tf.cast(a, tf.float32)\` | Raises \`InvalidArgumentError\` / \`TypeError\` |
| **Default Inference** | Python ints -> \`tf.int32\`; Python floats -> \`tf.float32\` | \`tf.constant([1, 2])\` is \`int32\`; \`[1.0, 2.0]\` is \`float32\` | NumPy \`float64\` arrays stay \`float64\` unless cast! |
| **Integer Division** | \`//\` does floor division; \`/\` converts to float64/float32 | Use \`tf.cast\` before \`/\` for predictable \`float32\` | Unexpected \`float64\` slowdown from \`int32 / int32\` |
| **Shape Inspection** | \`.shape\` (static) vs. \`tf.shape(x)\` (dynamic graph tensor) | Use \`tf.shape(x)\` inside \`@tf.function\` for variable batch sizes | Static \`.shape[0]\` can be \`None\` inside compiled graphs |

---

### 3. Worked Memory & Casting Calculation

Consider a batch of **32 RGB images** at **224 × 224**: \`shape = (32, 224, 224, 3)\` -> \`4,816,896\` elements.

| Representation | Dtype | Bytes / Element | Total Batch RAM |
| --- | --- | --- | --- |
| Raw decoded images | \`tf.uint8\` | \`1\` B | \`4.59 MiB\` |
| Mixed-precision activations | \`tf.float16\` / \`tf.bfloat16\` | \`2\` B | \`9.19 MiB\` |
| Standard training input | \`tf.float32\` | \`4\` B | \`18.38 MiB\` |
| Higher precision | \`tf.float64\` | 8 B | 36.75 MiB |

---

### 4. Creating Tensors: Essential Factory Functions

| Function | Output | Typical Use |
| --- | --- | --- |
| \`tf.constant(data, dtype=...)\` | Immutable tensor from list/NumPy | Fixed inputs, test fixtures |
| \`tf.zeros(shape, dtype=tf.float32)\` | All zeros | Bias init, empty buffers |
| \`tf.ones(shape, dtype=tf.float32)\` | All ones | Masks, scaling factors |
| \`tf.random.normal(shape, mean=0., stddev=1.)\` | Gaussian random values | Synthetic batches, noise |
| \`tf.cast(x, tf.float32)\` | Changes representation | Casting 255 yields 255.0. Divide by 255.0 separately to rescale an 8-bit pixel to the unit interval. |

---

### 5. Complete End-to-End Implementation (TensorFlow)

\`\`\`python
import numpy as np
import tensorflow as tf

# Keep decoded pixels as uint8 until the normalization step.
np_pixels = np.array([[0, 128, 255]], dtype=np.uint8)
pixels_u8 = tf.convert_to_tensor(np_pixels)
pixels_f32 = tf.cast(pixels_u8, tf.float32) / 255.0

mask = pixels_f32 > 0.5

print("Raw dtype:       ", pixels_u8.dtype, "| shape:", pixels_u8.shape)
print("Normalized dtype:", pixels_f32.dtype, "| values:", tf.round(pixels_f32 * 1000) / 1000)
print("Boolean mask:    ", mask.dtype, "| values:", mask.numpy())
# Example Output:
# Raw dtype:        <dtype: 'uint8'> | shape: (1, 3)
# Normalized dtype: <dtype: 'float32'> | values: tf.Tensor([[0.    0.502 1.   ]], shape=(1, 3), dtype=float32)
# Boolean mask:     <dtype: 'bool'> | values: [[False  True  True]]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import tensorflow as tf

a = tf.constant([1, 2, 3])        # tf.int32
b = tf.constant([0.5, 1.5, 2.5])  # tf.float32

# WRONG: mixing int32 and float32 raises InvalidArgumentError!
# c = a + b

# RIGHT: explicitly cast to the target dtype first
c = tf.cast(a, tf.float32) + b
print("Result:", c.numpy(), "| dtype:", c.dtype)
# Result: [1.5 3.5 5.5] | dtype: <dtype: 'float32'>
\`\`\`

> [!WARNING]
> Casting \`tf.float32\` to \`tf.int32\` **truncates toward zero** (\`2.9 -> 2\`), it does **not** round. Call \`tf.round(x)\` before \`tf.cast(x, tf.int32)\` if you want nearest-integer conversion.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Strict typing catches silent precision bugs early | More verbose than NumPy when mixing constants and floats |
| FP16 and BF16 use half the storage of FP32 per element | Total memory also includes higher-precision operations, optimizer state and buffers |
| \`tf.uint8\` keeps image datasets compact on disk and in \`tf.data\` | Remembering to normalize \`uint8\` to \`[0, 1]\` is easy to forget |

**Real-world uses:** Decoding JPEG \`uint8\` streams into \`float32\`, enabling \`tf.keras.mixed_precision.set_global_policy("mixed_float16")\`, and casting integer class labels for \`SparseCategoricalCrossentropy\`.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does TensorFlow reject \`tf.constant(1) + tf.constant(2.0)\` while NumPy allows it?
Ordinary TensorFlow addition expects two tensor operands with matching dtypes. Cast the integer tensor to float32 here. NumPy has its own promotion rules.
:::

:::qa What is the difference between \`x.shape\` and \`tf.shape(x)\`?
\`x.shape\` reports dimensions known when the operation is built. \`tf.shape(x)\` computes the current dimensions as a vector, normally int32. Specify \`out_type=tf.int64\` if needed.
:::

:::qa Why is \`bfloat16\` often preferred over \`float16\` on modern hardware?
BF16 has eight exponent bits like FP32 and fewer significant bits. Its similar dynamic range often makes loss scaling unnecessary, but overflow, underflow and rounding remain possible.
:::
`,

  "tf-02": `
## Broadcasting and Reduction — Complete Guide

**Broadcasting** lets compatible shapes participate in element-wise arithmetic. A bias vector can apply to every row without making an explicit stack of copies. A **reduction** summarizes values along chosen axes. The result of a broadcast can still be very large.

> [!NOTE]
> Think of **broadcasting** as expanding a row or column automatically to match a table (like adding a \`(H,)\` bias vector to every row of a \`(B, H)\` batch), and **reduction** as summarizing that table down to row averages (\`axis=1\`) or column averages (\`axis=0\`).

---

### 1. The Two Rules of Broadcasting

Compare two shapes from **right to left** (trailing dimensions first). Two dimensions are compatible if and only if:
1. They are **equal**, OR
2. One of them is **\`1\`** (or missing, treated as \`1\` on the left).

| Shape A | Shape B | Compatible? | Broadcast Output Shape | Example |
| --- | --- | --- | --- | --- |
| \`(32, 64)\` | \`(64,)\` | **Yes** | \`(32, 64)\` | Adding bias \`b\` to dense output \`XW\` |
| \`(32, 64)\` | \`(32, 1)\` | **Yes** | \`(32, 64)\` | Subtracting each sample’s row mean |
| \`(32, 64)\` | \`(32,)\` | **No!** | Error (\`64 != 32\`) | Forgot \`keepdims=True\` or \`[:, tf.newaxis]\`! |
| \`(4, 1, 8)\` | \`(1, 5, 8)\` | **Yes** | \`(4, 5, 8)\` | Pairwise interactions |

---

### 2. Core Reduction Functions & Axis Semantics

For a 2D tensor \`X\` of shape \`(rows=3, cols=2)\`:

| Axis Argument | Direction Collapsed | Output Shape (\`keepdims=False\`) | Output Shape (\`keepdims=True\`) | Meaning |
| --- | --- | --- | --- | --- |
| \`axis=None\` | All axes | \`()\` (scalar) | \`(1, 1)\` | Global mean/sum of every element |
| \`axis=0\` | Down rows (across batch) | \`(2,)\` | \`(1, 2)\` | **Per-feature** (column) statistic |
| \`axis=1\` / \`axis=-1\` | Across columns (features) | \`(3,)\` | \`(3, 1)\` | **Per-sample** (row) statistic |

Common reductions: \`tf.reduce_sum\`, \`tf.reduce_mean\`, \`tf.reduce_max\`, \`tf.reduce_min\`, \`tf.math.reduce_std\`, \`tf.reduce_all\`, \`tf.reduce_any\`.

---

### 3. Worked Hand-Calculation Example (Row-Wise Centering)

Given \`X = [[2.0, 4.0, 6.0], [10.0, 20.0, 30.0]]\` of shape \`(2, 3)\`:

| Operation | Result | Shape |
| --- | --- | --- |
| \`tf.reduce_mean(X, axis=0)\` | \`[6.0, 12.0, 18.0]\` | \`(3,)\` (column means) |
| \`tf.reduce_mean(X, axis=1, keepdims=True)\` | \`[[4.0], [20.0]]\` | \`(2, 1)\` (row means) |
| \`X - row_means\` (broadcast \`(2,3) - (2,1)\`) | \`[[-2., 0., 2.], [-10., 0., 10.]]\` | \`(2, 3)\` (zero-mean rows!) |

If you omitted \`keepdims=True\`, \`row_means\` would have shape \`(2,)\` and \`X - row_means\` would crash because \`(2, 3)\` and \`(2,)\` disagree on the trailing axis (\`3 != 2\`)!

---

### 4. Keeping a reduced axis for later arithmetic

For \`(B,D)\` input the last-axis reduction normally returns \`(B,)\`. When \`B = D\`, subtracting that vector may succeed but align the means with columns. Keeping \`(B,1)\` makes the intended row alignment explicit.

| Pattern | Without \`keepdims=True\` | With \`keepdims=True\` |
| --- | --- | --- |
| Softmax shift | A vector of maxima may align with the wrong axis | \`z - tf.reduce_max(z, axis=-1, keepdims=True)\` |
| Layer normalization | A missing axis can misalign row statistics | Keep both mean and variance as columns and divide the centered values by \`sqrt(variance + epsilon)\` |
| L2 normalization | Per-row norms may broadcast incorrectly | Keep a column of norms and handle zero vectors explicitly |

---

### 5. Complete End-to-End Implementation (TensorFlow)

\`\`\`python
import tensorflow as tf

X = tf.constant([[2.0, 4.0, 6.0],
                 [10.0, 20.0, 30.0]], dtype=tf.float32)

# Feature-wise (column) standardization: axis=0 -> shape (1, 3)
col_mean = tf.reduce_mean(X, axis=0, keepdims=True)
col_std = tf.math.reduce_std(X, axis=0, keepdims=True)
X_col_norm = tf.math.divide_no_nan(X - col_mean, col_std)  # constant columns become zero

# Sample-wise (row) centering: axis=1 -> shape (2, 1)
row_mean = tf.reduce_mean(X, axis=1, keepdims=True)
X_row_centered = X - row_mean

print("Column means:", col_mean.numpy())
print("Row-centered:\\n", X_row_centered.numpy())
print("Column-standardized:\\n", X_col_norm.numpy())
# Example Output:
# Column means: [[ 6. 12. 18.]]
# Row-centered:
#  [[ -2.   0.   2.]
#   [-10.   0.  10.]]
# Column-standardized:
#  [[-1. -1. -1.]
#   [ 1.  1.  1.]]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import tensorflow as tf

# DANGER: silent outer-product broadcasting when mixing (N,) and (N, 1)!
preds = tf.constant([[1.0], [2.0], [3.0]])   # shape (3, 1)
labels = tf.constant([1.0, 2.0, 3.0])        # shape (3,)

# WRONG: (3, 1) - (3,) broadcasts to a (3, 3) matrix of 9 pairwise diffs!
bad_diff = preds - labels
print("WRONG shape (silent bug!):", bad_diff.shape)  # (3, 3)

# RIGHT: align shapes explicitly before subtracting
good_diff = tf.squeeze(preds, axis=-1) - labels
print("RIGHT shape:", good_diff.shape, "| values:", good_diff.numpy())  # (3,) [0. 0. 0.]
\`\`\`

> [!WARNING]
> When each prediction has exactly one target, align their shapes before subtraction. \`(B,1) − (B,)\` makes a table of pairwise errors. For sparse classification, \`(B,K)\` logits and \`(B,)\` integer labels are intentional.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Implicit expansion can avoid repeating inputs | The result can still be much larger than either input |
| Reductions express summaries without Python loops | Always check which axis the operation removes |
| \`keepdims=True\` makes normalization code concise and general | Reductions on \`int32\` (like \`tf.reduce_mean\`) truncate to integers unless cast to float! |

**Real-world uses:** BatchNorm/LayerNorm statistics, numerically stable Softmax, attention masking, and computing batch-level cross-entropy loss.

---

### 8. Quick Interview & Revision Q&A

:::qa What does \`tf.reduce_mean(tf.constant([1, 2]))\` return in TensorFlow?
It returns **\`1\`** (an \`int32\` tensor!), NOT \`1.5\`, because TensorFlow preserves the input dtype during \`reduce_mean\`. Always cast to \`tf.float32\` first!
:::

:::qa How do you know whether two shapes can broadcast?
Align them on the right. Every paired axis must either be equal or have one side equal to \`1\`. If any axis pair disagrees (like \`3\` vs \`2\`), broadcasting raises an error.
:::

:::qa Why should you prefer \`axis=-1\` over \`axis=1\` for feature/class reductions?
\`axis=-1\` selects the last axis at any rank. Use it only when features or classes are stored there. For images laid out \`(B,C,H,W)\`, use axis 1 for channels.
:::
`,

  "tf-03": `
## Variables and GradientTape — Complete Guide

In TensorFlow, \`tf.Tensor\` is immutable, so learnable model parameters (weights and biases) live inside **\`tf.Variable\`** objects whose values can be updated in place via \`.assign()\` or \`.assign_sub()\`. To compute gradients of a loss with respect to those variables, TensorFlow records forward operations inside a **\`tf.GradientTape\`** context and replays them in reverse.

> [!NOTE]
> Think of \`tf.GradientTape\` as a camcorder: while the \`with tf.GradientTape() as tape:\` block is open, it films every differentiable operation involving watched \`tf.Variable\`s. Calling \`tape.gradient(loss, variables)\` rewinds the tape using the chain rule.

---

### 1. \`tf.Tensor\` vs. \`tf.Variable\`

| Feature | \`tf.Tensor\` | \`tf.Variable\` |
| --- | --- | --- |
| **Mutability** | Immutable | Mutable (\`.assign\`, \`.assign_add\`, \`.assign_sub\`) |
| **Auto-Watched by GradientTape?** | **No** (must call \`tape.watch(x)\`) | **Yes** (when \`trainable=True\`, the default) |
| **Typical Role** | Activations, input batches, losses | Model weights, biases, optimizer states |
| **Lifetime** | A tensor can be retained as long as referenced | Variables can preserve updates across steps. Include them in a tracked checkpoint for persistence across processes. |

---

### 2. Core \`GradientTape\` Rules & Options

| Parameter / Rule | Default | What It Controls | When to Change |
| --- | --- | --- | --- |
| **\`watch_accessed_variables\`** | \`True\` | Automatically tracks all trainable \`tf.Variable\`s used inside the \`with\` block | Set \`False\` for manual fine-grained watching |
| **\`persistent\`** | \`False\` | Releases tape resources immediately after ONE \`tape.gradient()\` call | Set \`True\` if you need multiple \`.gradient()\` calls (and \`del tape\` afterward) |
| **\`tape.watch(tensor)\`** | — | Explicitly records gradients for a plain \`tf.Tensor\` (e.g., input image) | Adversarial examples, saliency maps, physics-informed nets |
| **Disconnected path** | Often \`None\` | Leaving TensorFlow for NumPy can sever the path. Unsupported gradients can also raise errors. | Keep differentiable work in TensorFlow |

---

### 3. Worked Hand-Calculation Example (\`y = w·x + b\`)

With \`x = 3.0\`, \`y_true = 10.0\`, \`w = tf.Variable(2.0)\`, \`b = tf.Variable(1.0)\`, loss \`L = (w·x + b - y_true)²\`:

| Step | Expression | Value |
| --- | --- | --- |
| **Forward** | \`y_pred = 2.0(3.0) + 1.0\` | \`7.0\` |
| **Loss** | \`L = (7.0 - 10.0)²\` | \`9.0\` |
| **\`∂L/∂w\`** | \`2(y_pred - y_true) · x = 2(-3.0)(3.0)\` | **\`-18.0\`** |
| **\`∂L/∂b\`** | \`2(y_pred - y_true) · 1 = 2(-3.0)\` | **\`-6.0\`** |
| **SGD Update (\`lr=0.05\`)** | \`w.assign_sub(0.05 * -18.0)\` -> \`2.9\`, \`b -> 1.3\` | New \`y_pred = 10.0\`, Loss = \`0.0\`! |

---

### 4. Why \`tape.gradient()\` Returns \`None\` (Troubleshooting Table)

| Symptom (\`grad is None\`) | Root Cause | Fix |
| --- | --- | --- |
| Replaced \`tf.Variable\` with \`tf.Tensor\` | Wrote \`w = w - lr * grad\` (overwrites Variable with Tensor!) | Use \`w.assign_sub(lr * grad)\` or \`optimizer.apply_gradients\` |
| Unwatched input tensor | Automatic watching applies to trainable variables | Call \`tape.watch(x)\` before calculating the output |
| Used NumPy or Python math inside tape | \`np.sum(w)\` leaves TensorFlow’s graph | Use \`tf.reduce_sum(w)\` instead |
| Integer dtype | Gradients are undefined for \`int32\`/\`int64\` | Use \`tf.float32\` |

---

### 5. Complete End-to-End Implementation (TensorFlow)

\`\`\`python
import tensorflow as tf

x = tf.constant(3.0)
y_true = tf.constant(10.0)
w = tf.Variable(2.0)
b = tf.Variable(1.0)
lr = 0.05

for step in range(1, 4):
    with tf.GradientTape() as tape:
        y_pred = w * x + b
        loss = tf.square(y_pred - y_true)

    dw, db = tape.gradient(loss, [w, b])
    w.assign_sub(lr * dw)
    b.assign_sub(lr * db)
    print(f"Step {step} | loss={loss.numpy():.4f} | dw={dw.numpy():.2f}, db={db.numpy():.2f} | w={w.numpy():.2f}, b={b.numpy():.2f}")
# Example Output:
# Step 1 | loss=9.0000 | dw=-18.00, db=-6.00 | w=2.90, b=1.30
# Step 2 | loss=0.0000 | dw=0.00, db=0.00 | w=2.90, b=1.30
# Step 3 | loss=0.0000 | dw=0.00, db=0.00 | w=2.90, b=1.30
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import tensorflow as tf

w = tf.Variable(2.0)

# WRONG: w = w - 0.1 replaces the tf.Variable with an immutable tf.Tensor!
# On the next step, GradientTape stops watching w and returns None!

# RIGHT: mutate the tf.Variable in place with assign_sub()
w.assign_sub(0.1)
print(type(w).__name__, w.numpy())  # ResourceVariable 1.9
\`\`\`

> [!WARNING]
> Compute the **loss** *inside* the \`with tf.GradientTape() as tape:\` block, and call \`tape.gradient()\` and \`optimizer.apply_gradients()\` **outside** the block so optimizer updates are not recorded on the tape!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Explicit, Pythonic control over any custom training loop | Slightly more boilerplate than \`model.fit()\` |
| Nested tapes support higher derivatives | A persistent tape can retain resources until released |
| Works seamlessly with \`@tf.function\` for compiled speed | Mixing in NumPy calls breaks gradient tracking silently |

**Real-world uses:** Custom GANs, reinforcement learning policy gradients, physics-informed neural networks (PINNs), and input-gradient saliency explanations.

---

### 8. Quick Interview & Revision Q&A

:::qa What happens if you call \`tape.gradient()\` twice on a default \`tf.GradientTape\`?
TensorFlow raises a \`RuntimeError\` because a non-persistent tape frees its stored intermediate tensors immediately after the first \`.gradient()\` call. Pass \`persistent=True\` if you need multiple calls, and delete the tape when done.
:::

:::qa Why does \`w = w - lr * dw\` break a TensorFlow training loop?
Because \`w - lr * dw\` returns a plain \`tf.Tensor\`, reassigning the Python name \`w\` away from the \`tf.Variable\`. On the next iteration, \`GradientTape\` no longer auto-watches \`w\`. Always use \`w.assign_sub(lr * dw)\` or a Keras optimizer.
:::

:::qa How do you differentiate a prediction with respect to an input image for a saliency map?
Use a floating-point image and call \`tape.watch(image_tensor)\` before the model call. Select a scalar class score inside the tape and use \`tape.gradient(score, image_tensor)\` afterward. Grad-CAM instead differentiates a score with respect to intermediate feature maps.
:::
`,

  "tf-04": `
## Input Pipelines with \`tf.data\` — Complete Guide

A training step needs a batch before it can compute an update. A \`tf.data.Dataset\` describes how to read, transform and batch samples. Streaming from files can limit memory use. In the example we start with arrays that already fit in memory.

> [!NOTE]
> Think of \`tf.data\` as a restaurant kitchen assembly line: while the GPU (chef) cooks Batch \`N\`, the CPU workers (prep cooks) are already chopping and plating Batch \`N+1\` via \`.prefetch(tf.data.AUTOTUNE)\`.

---

### 1. The Core \`tf.data\` Pipeline Stages

| Transformation | What It Does | Key Parameter |
| --- | --- | --- |
| **\`from_tensor_slices((X, y))\`** | Creates a dataset yielding one \`(xᵢ, yᵢ)\` pair at a time | In-memory arrays or file path lists |
| \`.cache()\` | Reuses upstream elements after a complete pass | Ensure the cache fits. Place it before transformations that should vary each epoch. |
| **\`.shuffle(buffer_size)\`** | Draws randomly from a rolling buffer of \`buffer_size\` items | Use \`buffer_size >= dataset_size\` for small datasets, or \`1000–10000\` for large ones |
| map(fn, num_parallel_calls=AUTOTUNE) | Can run independent transformations concurrently | Prefer TensorFlow operations. Python callbacks have tracing, portability and performance constraints. |
| **\`.batch(B, drop_remainder=False)\`** | Packs \`B\` consecutive samples into a single \`(B, ...)\` batch | Set \`drop_remainder=True\` on TPUs or fixed-shape graphs |
| \`.prefetch(tf.data.AUTOTUNE)\` | Buffers upcoming elements to overlap preparation and consumption | After batching each element is a batch |

---

### 2. How operation order changes the examples

| Order | Behavior | Verdict |
| --- | --- | --- |
| \`shuffle → map → batch → prefetch\` | Shuffle individual samples then transform them | A starting point for independent samples |
| \`batch → shuffle\` | Shuffles batches as units | Preserves membership for fixed input order |
| \`map(augment) → cache\` | Replays the first cached variations | Avoid when fresh variation is required |
| \`cache → shuffle → map(augment) → batch → prefetch\` | Reuses cached values and reruns downstream operations | Useful when the cache fits and augmentation should vary |

---

### 3. Worked Batch-Count Example

Suppose you have **\`N = 10\`** examples and **\`batch_size = 4\`**:

| Setting | Batch Sizes Yielded | Total Batches / Epoch | Samples Seen |
| --- | --- | --- | --- |
| \`drop_remainder=False\` (default) | \`4, 4, 2\` | \`3\` | \`10\` (100%) |
| \`drop_remainder=True\` | 4, 4 | 2 | 8 examples. Which two are skipped depends on the input order. |

---

### 4. Training Pipeline vs. Validation Pipeline

| Transformation | Training \`tf.data\` | Validation / Test \`tf.data\` |
| --- | --- | --- |
| Shuffle | Often useful for independent examples | Preserve order for ID alignment |
| Random augmentation | Use when it preserves labels | Usually disable for comparable metrics |
| Cache | Optional | Optional if repeated processing is costly |
| **\`.prefetch(AUTOTUNE)\`** | **Yes** | **Yes** |

---

### 5. Complete End-to-End Implementation (TensorFlow)

\`\`\`python
import tensorflow as tf

# Synthetic dataset: 100 samples of 4 features + binary labels
X = tf.random.normal((100, 4))
y = tf.cast(tf.reduce_sum(X, axis=1) > 0, tf.int32)

AUTOTUNE = tf.data.AUTOTUNE

def preprocess(features, label):
    # Clip extreme values to the interval [-3, 3].
    features = tf.clip_by_value(features, -3.0, 3.0)
    return features, label

train_ds = (
    tf.data.Dataset.from_tensor_slices((X, y))
    .cache()
    .shuffle(buffer_size=100, seed=42, reshuffle_each_iteration=True)
    .map(preprocess, num_parallel_calls=AUTOTUNE)
    .batch(32)
    .prefetch(AUTOTUNE)
)

for step, (xb, yb) in enumerate(train_ds, start=1):
    print(f"Batch {step}: X={xb.shape}, y={yb.shape}")
# Example Output:
# Batch 1: X=(32, 4), y=(32,)
# Batch 2: X=(32, 4), y=(32,)
# Batch 3: X=(32, 4), y=(32,)
# Batch 4: X=(4, 4), y=(4,)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import tensorflow as tf

ds = tf.data.Dataset.range(10)

# WRONG: batching BEFORE shuffling keeps [0,1,2,3] glued together forever!
bad_ds = ds.batch(4).shuffle(10)

# RIGHT: shuffle individual items first, then batch, then prefetch
good_ds = ds.shuffle(10, seed=42).batch(4).prefetch(tf.data.AUTOTUNE)
print("Shuffled batches:", [b.numpy().tolist() for b in good_ds])
# Example shuffled batches: [[5, 9, 6, 4], [7, 1, 2, 8], [3, 0]]
\`\`\`

> [!TIP]
> For large datasets stored as files (TFRecords, Parquet, images), use \`tf.data.Dataset.list_files\` + \`.interleave(..., num_parallel_calls=AUTOTUNE)\` to read multiple files concurrently from disk.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Can stream from files | RAM use depends on buffered elements, caching and parallelism |
| Automatic parallelism & prefetching via \`AUTOTUNE\` | Subtle bugs if \`cache()\`, \`shuffle()\`, and \`batch()\` are ordered poorly |
| Integrates with \`model.fit\` | Inspect sample elements and shapes before training |

**Real-world uses:** ImageNet/COCO disk-streaming pipelines, audio spectrogram extraction, TFRecord sharded training on multi-GPU/TPU pods.

---

### 8. Quick Interview & Revision Q&A

:::qa What does \`.prefetch(tf.data.AUTOTUNE)\` actually do?
It decouples data production from consumption using a background buffer: while the GPU executes the current training step, the CPU prepares the next batch in parallel, hiding I/O and preprocessing latency.
:::

:::qa Why should \`.cache()\` come BEFORE random data augmentation?
If \`.cache()\` comes *after* random flips/crops, the dataset saves one random realization during epoch 1 and replays the exact same static images for every remaining epoch, eliminating the benefit of augmentation.
:::

:::qa What happens if \`shuffle(buffer_size=10)\` is used on a sorted 10,000-row dataset?
After the first ten examples fill the buffer, each draw removes a random element and replaces it with the next input. Later classes cannot appear before they enter the buffer, but an early example can remain for many draws. Use a larger buffer or shuffle the source shards when order is a problem.
:::
`,

  "tf-05": `
## Keras Sequential and Dense — Complete Guide

**Keras** (\`tf.keras\`) is TensorFlow’s high-level neural network API. A **\`Dense\`** layer implements the core fully connected transformation \`output = activation(input @ kernel + bias)\`, and **\`keras.Sequential\`** stacks layers cleanly in a straight line from input to output—handling weight initialization, shape inference, and parameter tracking automatically.

> [!NOTE]
> Use \`keras.Sequential\` whenever data flows through a single straight pipeline (layer 1 -> layer 2 -> output). When you need skip connections, multiple inputs, or multiple outputs, step up to the **Keras Functional API** or **Model subclassing**.

---

### 1. Keras Model-Building APIs Compared

| API | Best For | Supports Branches / Skip Connections? | Flexibility |
| --- | --- | --- | --- |
| **\`keras.Sequential\`** | Straight-line MLPs & simple CNNs | No | Low (cleanest syntax) |
| **Functional API** (\`keras.Model(inputs, outputs)\`) | ResNets, multi-input/output DAGs | **Yes** | High (serializable graph) |
| **Subclassing** (\`class MyNet(keras.Model)\`) | Dynamic control flow, custom research nets | **Yes** | Maximum (imperative Python) |

---

### 2. Anatomy of \`keras.layers.Dense\`

| Argument | Meaning | Typical Value |
| --- | --- | --- |
| **\`units\`** | Number of output neurons \`H\` | \`64\`, \`128\`, or \`num_classes\` |
| **\`activation\`** | Element-wise nonlinearity | \`"relu"\`, \`"gelu"\`, or \`None\` (linear logits) |
| \`use_bias\` | Add a bias vector | Default \`True\`. Often redundant immediately before a normalization layer that centers each output feature and learns a shift. |
| **\`kernel_initializer\`** | Weight init distribution | \`"glorot_uniform"\` (default) or \`"he_normal"\` for ReLU |
| **\`kernel_regularizer\`** | Optional L1/L2 weight penalty | \`keras.regularizers.l2(1e-4)\` |

---

### 3. Worked Parameter Count Table (\`model.summary()\`)

For three dense layers with dimensions \`10 → 32 → 16 → 3\`, multiply each input width by its output width and add one bias per output. The Dropout layer in the code has no learned parameters.

| Layer | Output Shape | Weight Matrix \`kernel\` | Bias \`bias\` | Total Params |
| --- | --- | --- | --- | --- |
| \`Input(shape=(10,))\` | \`(None, 10)\` | — | — | \`0\` |
| \`Dense(32, activation="relu")\` | \`(None, 32)\` | \`10 × 32 = 320\` | \`32\` | \`352\` |
| \`Dense(16, activation="relu")\` | \`(None, 16)\` | \`32 × 16 = 512\` | \`16\` | \`528\` |
| \`Dense(3)\` (raw logits) | \`(None, 3)\` | \`16 × 3 = 48\` | \`3\` | \`51\` |
| **Total Trainable** | — | — | — | **\`931\`** |

Notice the \`None\` in \`(None, 32)\`: it represents the **flexible batch size \`B\`**, so the same model accepts 1 sample at inference or 128 samples during training!

---

### 4. Deferred Building vs. Explicit \`keras.Input\`

| Style | When Weights Are Created | \`model.summary()\` Ready Immediately? |
| --- | --- | --- |
| \`Sequential([keras.Input((10,)), Dense(32), ...])\` | Immediately on construction | **Yes** (recommended!) |
| \`Sequential([Dense(32), ...])\` without a specified input | On first call or explicit build | Shapes and counts may remain unknown until built |

---

### 5. Complete End-to-End Implementation (TensorFlow / Keras)

\`\`\`python
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

model = keras.Sequential([
    keras.Input(shape=(10,), name="features"),
    layers.Dense(32, activation="relu", name="hidden_1"),
    layers.Dropout(0.2, name="dropout"),
    layers.Dense(16, activation="relu", name="hidden_2"),
    layers.Dense(3, name="logits")  # No softmax here when using from_logits=True
], name="tabular_mlp")

model.summary()

sample_batch = tf.random.normal((4, 10))
logits = model(sample_batch, training=False)
print("Output logits shape:", logits.shape)
# Example Output:
# Total params: 931 (3.64 KB)
# Output logits shape: (4, 3)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from tensorflow import keras
from tensorflow.keras import layers

# WRONG: passing input_shape=(32, 10) includes batch size 32 as a feature dimension!
# bad = keras.Sequential([keras.Input(shape=(32, 10)), layers.Dense(16)])

# RIGHT: Input(shape=...) specifies the shape of ONE sample (excluding batch axis)
good = keras.Sequential([
    keras.Input(shape=(10,)),
    layers.Dense(16, activation="relu"),
    layers.Dense(1)
])
print("Expected input shape:", good.input_shape)  # (None, 10)
\`\`\`

> [!TIP]
> A Dense layer transforms the last axis. On \`(B,28,28)\` it returns \`(B,28,units)\` by applying the same projection to each row. For a single vector per image, use \`Flatten()\` first to obtain \`(B,784)\`.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Minimal boilerplate with instant \`model.summary()\` shape checks | \`Sequential\` cannot express skip connections or multiple branches |
| Dense layers share a projection across preceding positions | A last-axis projection alone cannot combine different rows or time steps |
| Clean separation between architecture and training (\`compile\`/\`fit\`) | Large hidden layers can overfit small tabular datasets without regularization |

**Real-world uses:** Tabular classification/regression baselines, embedding projection heads on top of pretrained vision/NLP backbones, and rapid prototyping.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does \`keras.Input(shape=(10,))\` show \`(None, 10)\` in \`model.summary()\`?
Keras omits the batch dimension from \`shape=\` because models should accept any batch size at runtime. \`None\` is the placeholder for that variable batch size \`B\`.
:::

:::qa What does \`training=False\` do when calling \`model(x, training=False)\`?
It requests inference behavior. Standard dropout is disabled and BatchNormalization uses stored statistics. Other operations may still be nondeterministic.
:::

:::qa Why set \`use_bias=False\` on a \`Dense\` or \`Conv2D\` layer immediately followed by \`BatchNormalization\`?
\`BatchNormalization\` subtracts the batch mean (canceling out any additive bias) and adds its own learnable shift \`β\`, making the preceding layer’s bias redundant.
:::
`,

  "tf-06": `
## Compile and Fit — Complete Guide

In Keras, training a model is split into two clean steps: **\`model.compile()\`** configures *how* the model learns (optimizer, loss function, and evaluation metrics), and **\`model.fit()\`** executes the entire training and validation loop—handling epochs, mini-batches, shuffling, progress logging, and callbacks automatically.

> [!NOTE]
> Think of \`compile()\` as setting up the rules of the game (scoring rule = loss, strategy = optimizer, scoreboard = metrics) and \`fit()\` as playing the match for \`N\` epochs while tracking validation scores.

---

### 1. The Three Pillars of \`model.compile()\`

| Argument | Role | Common Choices |
| --- | --- | --- |
| **\`optimizer\`** | Updates weights using gradients | \`keras.optimizers.Adam(1e-3)\`, \`AdamW\`, \`SGD(0.01, momentum=0.9)\` |
| \`loss\` | Objective whose gradients guide optimizer updates | Sparse categorical cross-entropy, binary cross-entropy or mean squared error |
| **\`metrics\`** | Human-readable scores logged each epoch (not differentiated) | \`["accuracy"]\`, \`keras.metrics.AUC()\`, \`"mae"\` |

---

### 2. Matching Loss Functions to Label Formats (Critical!)

| Task | Label Format \`y\` | Output Layer | Correct Keras Loss |
| --- | --- | --- | --- |
| **Multi-class (integer labels)** | \`[0, 2, 1]\` (\`int\`) | \`Dense(K)\` (logits) | \`SparseCategoricalCrossentropy(from_logits=True)\` |
| **Multi-class (one-hot labels)** | \`[[1,0,0], [0,0,1]]\` | \`Dense(K)\` (logits) | \`CategoricalCrossentropy(from_logits=True)\` |
| **Binary classification** | \`[0, 1, 0]\` | \`Dense(1)\` (logit) | \`BinaryCrossentropy(from_logits=True)\` |
| **Regression** | \`[12.4, 8.9]\` (\`float\`) | \`Dense(1)\` (linear) | \`"mse"\` or \`keras.losses.Huber()\` |

---

### 3. Essential \`model.fit()\` Callbacks

| Callback | What It Does | Recommended Config |
| --- | --- | --- |
| **\`EarlyStopping\`** | Stops when \`val_loss\` stops improving | \`monitor="val_loss", patience=5, restore_best_weights=True\` |
| \`ModelCheckpoint\` | Saves the full model by default | \`filepath="best.keras", save_best_only=True\` monitors validation loss by default |
| **\`ReduceLROnPlateau\`** | Cuts learning rate when validation plateaus | \`factor=0.5, patience=3\` |
| **\`TensorBoard\`** | Logs loss/metric curves & profiler traces | \`log_dir="logs/run1"\` |

---

### 4. Reading the \`History\` Object Returned by \`fit()\`

\`history = model.fit(...)\` returns a \`History\` object whose \`history.history\` dictionary maps metric names to per-epoch lists:

| Key in \`history.history\` | Meaning | Healthy Pattern |
| --- | --- | --- |
| \`"loss"\` | Mean training loss per epoch | Steady decrease |
| \`"val_loss"\` | Validation loss at end of each epoch | Decreases alongside \`loss\`; stop if it climbs |
| \`"acc"\` and \`"val_acc"\` | Training and validation accuracy for the metric named \`acc\` below | Compare the two curves alongside loss |

---

### 5. Complete End-to-End Implementation (TensorFlow / Keras)

\`\`\`python
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

keras.utils.set_random_seed(42)
X = tf.random.normal((300, 6))
y = tf.cast(X[:, 0] + X[:, 1] > 0, tf.int32)

X_train, y_train = X[:240], y[:240]
X_val, y_val = X[240:], y[240:]

model = keras.Sequential([
    keras.Input(shape=(6,)),
    layers.Dense(16, activation="relu"),
    layers.Dense(1)  # raw logit for binary classification
])

model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=0.02),
    loss=keras.losses.BinaryCrossentropy(from_logits=True),
    metrics=[keras.metrics.BinaryAccuracy(threshold=0.0, name="acc")]
)

callbacks = [
    keras.callbacks.EarlyStopping(monitor="val_loss", patience=3, restore_best_weights=True)
]

history = model.fit(
    X_train, y_train,
    validation_data=(X_val, y_val),
    batch_size=32,
    epochs=15,
    callbacks=callbacks,
    verbose=0
)

print(f"Epochs run: {len(history.history['loss'])}")
print(f"Last logged val_loss: {history.history['val_loss'][-1]:.4f} | val_acc: {history.history['val_acc'][-1]:.3f}")
restored = model.evaluate(X_val, y_val, verbose=0, return_dict=True)
print(f"Restored val_loss: {restored['loss']:.4f} | val_acc: {restored['acc']:.3f}")
# The last logged epoch and the restored best epoch can differ.
# EarlyStopping tracks validation loss. History retains every completed epoch.
# Compare the restored loss with min(history.history["val_loss"]).
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from tensorflow import keras

# WRONG: using CategoricalCrossentropy with integer labels [0, 1, 2] crashes with shape mismatch!
# model.compile(optimizer="adam", loss="categorical_crossentropy")

# RIGHT: use SparseCategoricalCrossentropy for integer class indices
loss_fn = keras.losses.SparseCategoricalCrossentropy(from_logits=True)
\`\`\`

> [!WARNING]
> For a 50% probability boundary, use \`BinaryAccuracy(threshold=0.0)\` on logits. A different probability threshold \`p\` between zero and one corresponds to logit \`ln(p/(1−p))\`. Keras BinaryAccuracy uses a strict greater-than comparison.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Manages the standard training and validation steps | For dataset inputs configure shuffling in the dataset itself |
| Built-in distributed strategy support (\`MirroredStrategy\`, TPUs) | Easy to misconfigure \`from_logits\` vs. output activation if not careful |
| Callbacks support checkpointing and scheduling | The default validation split is zero. When requested for arrays, the split takes the final rows before shuffling. |

**Real-world uses:** Rapid baseline iteration, production tabular/vision/NLP training pipelines, and automated hyperparameter sweeps.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between \`SparseCategoricalCrossentropy\` and \`CategoricalCrossentropy\`?
For equivalent hard labels, sparse loss with class IDs gives the same result as categorical loss with one-hot targets. Categorical cross-entropy also accepts distributions such as \`[0.7,0.2,0.1]\`.
:::

:::qa Why is \`validation_split=0.2\` dangerous on a dataset sorted by class or timestamp?
With array inputs Keras reserves the last 20% before training shuffles. Class-sorted data can produce an unrepresentative holdout. For independent examples, consider a stratified split. For forecasting, keep later observations for validation and fit transforms only on earlier data. Supply explicit validation_data when the split needs special handling.
:::

:::qa How do you customize a single training step while still keeping \`model.fit()\` callbacks and progress bars?
Subclass \`keras.Model\` and override only \`def train_step(self, data):\`—you get full \`GradientTape\` control while keeping \`fit()\`, \`EarlyStopping\`, and \`ModelCheckpoint\`.
:::
`,

  "tf-07": `
## From Logits to Decisions — Complete Guide

A classifier often returns scores called logits or estimated probabilities. Decide how to use those scores. For example, a fraud detector might flag transactions for review, while a multiclass classifier can choose the highest logit directly.

> [!NOTE]
> When calibrated probabilities describe the deployment population and every error costs the same, choosing the most probable class minimizes expected classification error. If costs differ, compare candidate decisions on validation data.

---

### 1. Converting Raw Logits to Predictions

| Task | Model Output | Probabilities | Default Decision | Tunable Decision |
| --- | --- | --- | --- | --- |
| **Binary** | 1 logit \`z\` | \`p = tf.sigmoid(z)\` | \`p >= 0.5\` (or \`z >= 0.0\`) | \`p >= τ\` (e.g., \`τ = 0.25\` for high recall) |
| **Multi-class** | \`K\` logits \`z\` | \`p = tf.nn.softmax(z, axis=-1)\` | \`tf.argmax(z, axis=-1)\` | Abstain / flag for human if \`max(p) < τ\` |
| **Multi-label** | \`K\` logits \`z\` | \`p = tf.sigmoid(z)\` | \`p >= 0.5\` per tag | Independent threshold \`τₖ\` per tag |

---

### 2. Confusion Matrix & Threshold Trade-offs

For a binary classifier predicting positive (\`1\`) vs. negative (\`0\`):

| Metric | Formula | Interpretation | Threshold behavior |
| --- | --- | --- | --- |
| Precision | \`TP / (TP + FP)\` | Share of positive predictions that are correct | May rise or fall as the cutoff drops. Undefined with no positive predictions. |
| Recall | \`TP / (TP + FN)\` | Fraction of actual positives detected | Cannot decrease as the cutoff drops on fixed scores, provided positives exist |
| F1 | \`2TP / (2TP + FP + FN)\` | Combines precision and recall | The best threshold may occur at an endpoint or across several tied cutoffs |
| **Abstention Rate** | Fraction with \`max(p) < τ_conf\` | Cases escalated to human review | Increases as \`τ_conf\` rises |

---

### 3. Worked Threshold Sweep Example

Suppose 4 fraud-detection cases have probabilities \`p = [0.92, 0.65, 0.35, 0.10]\` and true labels \`y = [1, 0, 1, 0]\`:

| Threshold \`τ\` | Predictions \`(p >= τ)\` | TP / FP / FN | Precision | Recall |
| --- | --- | --- | --- | --- |
| \`0.80\` (Strict) | \`[1, 0, 0, 0]\` | \`1 / 0 / 1\` | **\`1.00\`** | \`0.50\` |
| \`0.50\` (Default) | \`[1, 1, 0, 0]\` | \`1 / 1 / 1\` | \`0.50\` | \`0.50\` |
| \`0.30\` (Sensitive) | \`[1, 1, 1, 0]\` | \`2 / 1 / 0\` | \`0.67\` | **\`1.00\`** |

Lowering \`τ\` from \`0.50\` to \`0.30\` caught 100% of fraud cases and *even improved* Precision here!

---

### 4. \`model(x, training=False)\` vs. \`model.predict(x)\`

| Call | Best For | Behavior |
| --- | --- | --- |
| **\`model.predict(ds)\`** | Large datasets / evaluation batches | Loops over batches, concatenates into NumPy array |
| **\`model(x, training=False)\`** | Single-batch live inference / low latency | Runs one fast eager/graph forward pass, returns \`tf.Tensor\` |

> [!WARNING]
> For inputs that fit in one batch, try \`model(x, training=False)\` to avoid prediction-loop setup. Measure latency with realistic batches and include any required conversion to host values.

---

### 5. Complete End-to-End Implementation (TensorFlow)

\`\`\`python
import tensorflow as tf

# Raw multi-class logits for 3 samples across 3 classes: [Low, Medium, High]
logits = tf.constant([
    [2.4, 0.5, -1.0],
    [0.3, 0.4, 0.2],   # Low confidence / uncertain!
    [-1.2, 0.1, 3.1],
])

probs = tf.nn.softmax(logits, axis=-1)
top_prob = tf.reduce_max(probs, axis=-1)
top_class = tf.argmax(probs, axis=-1)

# Confidence-gated decision: abstain (-1) when top probability < 0.60
decisions = tf.where(top_prob >= 0.60, top_class, tf.constant(-1, dtype=tf.int64))

for i in range(len(logits)):
    print(f"Sample {i}: probs={tf.round(probs[i]*100)/100} | max_p={top_prob[i]:.2f} -> decision={decisions[i].numpy()}")
# Example Output:
# Sample 0: probs=[0.85 0.13 0.03] | max_p=0.85 -> decision=0
# Sample 1: probs=[0.33 0.37 0.3 ] | max_p=0.37 -> decision=-1
# Sample 2: probs=[0.01 0.05 0.94] | max_p=0.94 -> decision=2
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import tensorflow as tf

binary_logits = tf.constant([-1.2, 0.2, 1.8])

# WRONG: comparing raw logits directly to 0.5! (logit 0.2 has sigmoid prob 0.55 > 0.5!)
bad_preds = tf.cast(binary_logits >= 0.5, tf.int32)   # [0, 0, 1] -> missed sample 1!

# RIGHT: convert logits to probabilities with sigmoid before applying probability threshold 0.5
probs = tf.sigmoid(binary_logits)
good_preds = tf.cast(probs >= 0.5, tf.int32)          # [0, 1, 1]
print("Probs:", [round(p, 3) for p in probs.numpy().tolist()], "| Preds:", good_preds.numpy().tolist())
# Probs: [0.231, 0.55, 0.858] | Preds: [0, 1, 1]
\`\`\`

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Tuning thresholds requires **zero retraining** | Uncalibrated neural networks can be overconfident even when wrong |
| Abstention can route some cases to reviewers | Confident mistakes can still pass the threshold. Measure error rates among accepted cases. |
| Separating logits from decisions keeps models reusable across policies | Must re-verify thresholds whenever class prevalence shifts in production |

**Real-world uses:** Fraud blocking vs. step-up verification, medical triage alerts, spam filtering, and top-\`k\` product recommendation.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can you take the argmax directly on finite logits?
In exact arithmetic exponentiation preserves order and every entry shares one positive denominator. In finite precision very close probabilities can round to a tie. Use logits directly when only the winning index is needed.
:::

:::qa When is Softmax probability **not** trustworthy as a true likelihood?
Deep neural networks are frequently **overconfident** (predicting 95% when they are only right 80% of the time). Apply **temperature scaling** on a held-out calibration set to align predicted probabilities with true accuracy.
:::

:::qa How should you choose a binary decision threshold in practice?
Sweep thresholds across the **validation** set’s Precision-Recall curve (or compute expected business cost \`C_FP · FP + C_FN · FN\`), pick the threshold that meets your target recall/precision, and lock it before evaluating on the test set.
:::
`,

  "tf-08": `
## Saving and Restoring Keras Models — Complete Guide

Training a model is only half the job—you must be able to **save** it reliably, **reload** it in another process or server, and verify that reloaded predictions match the original. Modern Keras 3 / TensorFlow 2.16+ standardizes on the single-file **\`.keras\`** format for full models, alongside **\`.weights.h5\`** for weights-only checkpoints and **SavedModel** (\`model.export()\`) for serving runtimes.

> [!NOTE]
> A \`.keras\` file stores model configuration and weights, plus optimizer state when available. A weights checkpoint requires compatible model code. A TensorFlow export provides callable inference endpoints. Load only artifacts you trust.

---

### 1. TensorFlow / Keras Serialization Formats Compared

| Format | API | What It Saves | Best Use Case |
| --- | --- | --- | --- |
| **Native Keras (\`.keras\`)** | \`model.save("m.keras")\` / \`keras.models.load_model("m.keras")\` | Architecture + Weights + Optimizer state | **Default** for saving, resuming, and sharing Keras models |
| **Weights-Only (\`.weights.h5\`)** | \`model.save_weights("m.weights.h5")\` / \`load_weights()\` | Numeric weights only | Lightweight training checkpoints when code constructs the model |
| SavedModel export | \`model.export("saved_dir")\` and \`tf.saved_model.load()\` | Inference endpoints and tracked state | TensorFlow Serving. Other runtimes may require conversion. |
| **Legacy HDF5 (\`.h5\`)** | \`model.save("m.h5")\` | Older single-file format | Legacy compatibility only (replaced by \`.keras\`) |

---

### 2. Core Rules for Reliable Reloading

| Rule | Why It Matters | How to Verify |
| --- | --- | --- |
| **Probe outputs** | Detects some behavior changes on the supplied inputs | Compare shapes and use explicit absolute and relative tolerances |
| **Custom objects** | Register the class and import its defining module before loading, or provide \`custom_objects\` | Test reloading in a fresh process |
| **Bundle Preprocessing Layers** | Putting \`Normalization\` or \`Rescaling\` inside the model prevents train/serve skew | Inspect \`model.summary()\` for preprocessing layers |
| **Separate Checkpoint & Export** | Training checkpoints keep optimizer state; production exports strip training overhead | Use \`ModelCheckpoint\` for training, \`model.export()\` for serving |

---

### 3. Worked Equivalence Check Table

After training and saving \`model.save("classifier.keras")\`, run a deterministic batch \`x_test\` through both models:

| Check | Original Model | Reloaded Model | Pass Condition |
| --- | --- | --- | --- |
| **Input/Output Shapes** | \`(4, 6) -> (4, 3)\` | \`(4, 6) -> (4, 3)\` | Exact match |
| **Maximum absolute difference** | \`orig_logits\` | \`loaded_logits\` | Compare \`max(abs(orig − loaded))\` with your tolerance |
| **Optimizer State** | \`iterations = 150\` | \`iterations = 150\` | Matches when resuming training |

---

### 4. Handling Custom Layers Cleanly

If you write a custom \`keras.layers.Layer\` or \`keras.Model\`:
1. With \`from tensorflow import keras\`, decorate the class with \`@keras.utils.register_keras_serializable(package="MyPkg")\`. Import its definition before reloading.
2. Merge serializable constructor arguments into \`super().get_config()\`. Provide \`from_config()\` if reconstructing nested objects needs extra steps.

---

### 5. Check predictions and optimizer state with Keras 3 and Python 3.10+

This smaller example trains once on three rows. It checks the optimizer step and all optimizer variables in addition to comparing predictions.

\`\`\`python
import tempfile, os
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

model = keras.Sequential([
    keras.Input(shape=(4,)),
    layers.Normalization(mean=[0., 0., 0., 0.], variance=[1., 1., 1., 1.]),
    layers.Dense(8, activation="relu"),
    layers.Dense(2)
])
model.compile(optimizer="adam", loss=keras.losses.SparseCategoricalCrossentropy(from_logits=True))

x_check = tf.random.normal((3, 4))
# One update creates Adam moment buffers before the save.
model.train_on_batch(x_check, tf.constant([0, 1, 0]))
orig_out = model(x_check, training=False).numpy()

with tempfile.TemporaryDirectory() as tmpdir:
    path = os.path.join(tmpdir, "demo_model.keras")
    model.save(path)
    reloaded = keras.models.load_model(path)
    new_out = reloaded(x_check, training=False).numpy()

assert orig_out.shape == new_out.shape
np.testing.assert_allclose(orig_out, new_out, atol=1e-6, rtol=0)
assert int(reloaded.optimizer.iterations.numpy()) == 1
for old, new in zip(model.optimizer.variables, reloaded.optimizer.variables, strict=True):
    np.testing.assert_allclose(old.numpy(), new.numpy(), atol=1e-6, rtol=0)
max_diff = float(np.max(np.abs(orig_out - new_out)))
print(f"Reloaded successfully! Max prediction diff: {max_diff:.2e}")
# Example Output:
# Reloaded successfully! Max prediction diff: 0.00e+00
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: forgetting to pass training=False during equivalence check on a model with Dropout!
# orig = model(x, training=True)      # random dropout mask A
# reloaded = loaded(x, training=True) # random dropout mask B -> np.allclose FAILS!

# RIGHT: always evaluate in inference mode (training=False) when comparing saved vs reloaded
# orig = model(x, training=False)
# reloaded = loaded(x, training=False)
\`\`\`

> [!WARNING]
> **Security note:** Loading untrusted model files that contain Python \`Lambda\` layers can execute arbitrary code. Avoid \`layers.Lambda\` in shared/production models—use built-in Keras ops or explicit serializable layers instead.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| \`.keras\` bundles architecture, weights, and optimizer in one clean archive | Custom Python classes still require registration or \`custom_objects\` |
| TensorFlow export supplies inference endpoints | Keep a separate Keras model for resuming training. Mobile deployment may require conversion. |
| Packaging preprocessing reduces discrepancies between training and serving | Also check external decoding, field order and units |

**Real-world uses:** Deploying models to TensorFlow Serving / Vertex AI, converting to TFLite for mobile devices, and versioning artifacts in MLflow / Weights & Biases.

---

### 8. Quick Interview & Revision Q&A

:::qa When should you use \`model.save("m.keras")\` vs. \`model.export("dir")\`?
Use \`model.save("m.keras")\` for a Keras model you want to reload in Python. Use \`model.export("dir")\` for a TensorFlow inference artifact. A mobile runtime may require a further conversion step.
:::

:::qa Why does \`load_weights()\` require you to build the model first?
Weights-only files store parameter arrays without architecture code. Your script must instantiate the exact same layer structure (with \`keras.Input\` or a dummy forward pass) so the weight shapes exist before loading.
:::

:::qa How do you prevent train/serve preprocessing skew when saving a Keras model?
Include Keras preprocessing layers (such as \`layers.Normalization\`, \`layers.Rescaling\`, or \`layers.TextVectorization\`) directly inside the saved model so raw inputs are transformed identically in training and production.
:::
`,

  "tf-90": `
## Detect Input Pipeline Stalls — Complete Guide

An **input stall** is time spent waiting for the next batch when training could otherwise proceed. Reading, decoding or transforming input may be the cause. Measure how often this happens before changing the pipeline.

> [!NOTE]
> Compare a normal training run with one that consumes prebuilt batches of the same shape and dtype. A throughput change suggests a bottleneck. Inspect a profiler trace to see where the time goes.

---

### 1. Input-Bound vs. Compute-Bound Diagnosis

| Measurement | Possible input bottleneck | Possible compute bottleneck |
| --- | --- | --- |
| Accelerator utilization | Idle gaps while waiting for data | Sustained activity during kernels |
| Time waiting for input | Fetches often block the next step | Much of the preparation overlaps computation |
| **Throughput when replacing model with no-op** | Barely changes! | Jumps dramatically |
| **Primary Fix** | \`prefetch\`, parallel \`map\`, \`cache\`, \`interleave\`, TFRecords | Mixed precision (AMP), larger batch, XLA (\`jit_compile=True\`) |

---

### 2. Core Diagnostic Tests

| Test | How to Run It | What It Reveals |
| --- | --- | --- |
| **Dataset iteration** | Time a warmed dataset alone | Estimates throughput in isolation. Resource contention changes during training. |
| **Step timing** | Compare time in \`next()\` with the training call | Host timings may hide asynchronous work or overlap |
| **Profiler** | Capture a short run and inspect the Input Pipeline Analyzer | Relate iterator waits to device activity and input operations |

---

### 3. Worked Timing Breakdown Example

Suppose 100 measured batches average 50 ms each. The numbers below are per batch and assume a fixed 12 ms of compute.

| Stage | Before Optimization | After \`cache + parallel map + prefetch\` |
| --- | --- | --- |
| **CPU Data Wait (\`t_data\`)** | \`38 ms\` (**76%** — Stalled!) | \`1 ms\` (overlapped in background!) |
| **GPU Compute (\`t_compute\`)** | \`12 ms\` (24%) | \`12 ms\` (92%) |
| **Total Step Time** | **\`50 ms\`** (20 steps/sec) | **\`13 ms\`** (77 steps/sec — **3.8× faster!**) |

If preparation still takes 38 ms, ideal overlap with 12 ms of compute can only approach 38 ms per step. The illustrated 13 ms requires faster preparation as well. The 1 ms in the table is the remaining visible wait after overlap.

---

### 4. High-Impact Fixes for \`tf.data\` Stalls

| Bottleneck Symptom | Root Cause | Concrete Fix |
| --- | --- | --- |
| High disk read time on thousands of small JPEGs | Random small-file I/O overhead | Pack shards into **TFRecords** and read with \`.interleave(..., num_parallel_calls=AUTOTUNE)\` |
| Single CPU core pegged at 100% | Sequential \`.map(fn)\` or Python \`tf.py_function\` | Rewrite \`fn\` in TF ops and pass \`num_parallel_calls=tf.data.AUTOTUNE\` |
| Slow epoch 2, 3, 4 repeating same decode | Decoding unchanged raw files every epoch | Add \`.cache()\` (in RAM or local SSD file) before augmentation |
| GPU waits at start of every step | Missing prefetch buffer | Append \`.prefetch(tf.data.AUTOTUNE)\` at the end |
| Slow records delay ordered output | Parallel results must wait for earlier records | Test \`deterministic=False\` on a parallel map only when reordering is acceptable |

---

### 5. Measuring host wait time in TensorFlow

This small experiment measures time inside \`next()\` on the host. It cannot diagnose an accelerator bottleneck by itself. Both pipelines use the same inputs. The tiny workload may make parallel execution slower.

\`\`\`python
import time
import tensorflow as tf

# Compare sequential and parallel map settings under the same consumer.
raw = tf.data.Dataset.from_tensor_slices(tf.random.normal((256, 64)))

def heavy_preprocess(x):
    # Simulate non-trivial preprocessing math
    for _ in range(5):
        x = tf.math.sin(x) + tf.math.cos(x)
    return x

stalled_ds = raw.map(heavy_preprocess).batch(32)
fast_ds = (
    raw.map(heavy_preprocess, num_parallel_calls=tf.data.AUTOTUNE)
    .batch(32)
    .prefetch(tf.data.AUTOTUNE)
)

def measure_pipeline(ds, name):
    t_wait_total = 0.0
    it = iter(ds.repeat())
    for _ in range(8):
        tf.reduce_sum(next(it)).numpy()  # warm up
    for _ in range(80):
        t0 = time.perf_counter()
        batch = next(it)



        t_wait_total += time.perf_counter() - t0
        _ = tf.reduce_sum(batch).numpy()  # wait for this lightweight consumer
    print(f"{name:12s} | mean wait per batch: {t_wait_total * 1000 / 80:.3f} ms")

measure_pipeline(stalled_ds, "Sequential")
measure_pipeline(fast_ds, "Parallel")
# Repeat and reverse the order to check for warmup or scheduling effects.
# Compare actual training throughput before choosing a pipeline.
# A shorter host wait alone does not prove faster training.
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import tensorflow as tf

ds = tf.data.Dataset.from_tensor_slices(tf.ones((100, 16)))

# WRONG: benchmarking epoch 1 without warmup includes one-time graph tracing / cache fill
# WRONG: forgetting .prefetch() after .batch()

# RIGHT: apply vectorized map AFTER batching when possible (fewer kernel launches!)
ds_fast = (
    ds.batch(32)
    .map(lambda b: b * 2.0, num_parallel_calls=tf.data.AUTOTUNE)
    .prefetch(tf.data.AUTOTUNE)
)
\`\`\`

> [!TIP]
> For an element-wise transform, batching first can reduce the number of function calls. Verify that grouped processing preserves the per-example results, especially for random transformations.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Profiling can reveal idle time | Caching a large dataset in memory can exhaust RAM |
| Parallel map can overlap independent work | Allowing reordered results can affect reproducibility |
| Fewer stalls can reduce training time | Extra workers and buffers also consume resources |

**Real-world uses:** Scaling ImageNet/video training on multi-GPU servers, optimizing TPU pods (where input stalls waste expensive TPU cores), and diagnosing slow ML CI benchmarks.

---

### 8. Quick Interview & Revision Q&A

:::qa How do you investigate a possible input bottleneck?
Measure steady-state dataset throughput, then compare training with real and synthetic inputs of the same shape. Inspect iterator waits and device idle time in the profiler. Similar epoch timings alone cannot identify a cause.
:::

:::qa Why does \`tf.py_function\` inside \`dataset.map()\` often cause stalls?
\`tf.py_function\` executes arbitrary Python code under Python’s Global Interpreter Lock (GIL), preventing true multi-core parallelism and forcing TensorFlow to copy tensors back and forth to Python objects.
:::

:::qa What is the difference between \`.cache()\` with no arguments and \`.cache("/tmp/ds.cache")\`?
\`.cache()\` stores elements in memory. A file path puts the cache on the filesystem backing that path. It may be a local drive or a network mount. Finish one complete pass and change the cache path when upstream transformations change.
:::
`
});
