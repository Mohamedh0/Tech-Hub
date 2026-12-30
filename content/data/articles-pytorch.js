// Rich, self-contained GeeksforGeeks-style tutorial articles for PyTorch.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "pt-00": `
## From Python Numbers to PyTorch — Complete Guide

A **tensor** holds numerical values with a shape, data type and device. A scalar has shape \`()\`, three numbers form a vector of shape \`(3,)\`, and two such rows make a matrix of shape \`(2,3)\`.

> [!NOTE]
> Tensor operations can use optimized CPU or accelerator routines. In gradient mode, differentiable operations on inputs requiring gradients can also build a computation graph.

---

### 1. Python \`list\` vs. NumPy \`ndarray\` vs. \`torch.Tensor\`

| Feature | Python \`list\` | NumPy \`ndarray\` | \`torch.Tensor\` |
| --- | --- | --- | --- |
| **Element storage** | CPython stores references to Python objects | Typed arrays can have strided views | Dense tensors can also be noncontiguous views |
| **Vectorized Math** | No (requires loops) | Yes (CPU) | **Yes (CPU, CUDA, MPS)** |
| **Autograd (Backprop)** | No | No | **Yes** (\`requires_grad=True\`) |
| **Mutability** | Mutable | Mutable | Mutable (watch out for in-place ops with autograd!) |
| **Shared NumPy storage** | No | Native | Supported CPU arrays can share storage via \`torch.from_numpy\` |

---

### 2. Essential Tensor Constructors & Rules

| Constructor | Example | Default Dtype | Key Note |
| --- | --- | --- | --- |
| \`torch.tensor(data)\` | \`torch.tensor([1.0, 2.0])\` | Inferred (\`float32\` or \`int64\`) | Always **copies** data safely |
| \`torch.from_numpy(arr)\` | \`torch.from_numpy(np_arr)\` | Matches NumPy dtype | **Shares CPU memory** (mutating one changes the other!) |
| \`torch.zeros(shape)\` / \`torch.ones(shape)\` | \`torch.zeros(2, 3)\` | \`torch.float32\` | Fast allocation of constant tensors |
| \`torch.randn(shape)\` | \`torch.randn(4, 8)\` | \`torch.float32\` | Standard normal \`N(0, 1)\` random samples |
| \`torch.arange(start, end, step)\` | \`torch.arange(0, 10, 2)\` | \`torch.int64\` | Integer ranges for indexing |

---

### 3. Worked Comparison: Python Loop vs. PyTorch Vectorization

Computing the weighted sum \`z = Σ xᵢ · wᵢ + b\` for \`x = [2.0, 3.0, -1.0]\`, \`w = [0.5, 2.0, 4.0]\`, \`b = 1.0\`:

| Approach | Expression | Result | Scalability |
| --- | --- | --- | --- |
| **Python** | \`sum(v * weight for v, weight in zip(x, w)) + b\` | \`4.0\` | Linear work in a Python loop |
| **PyTorch** | \`torch.dot(x, w) + b\` | \`tensor(4.)\` | Linear work using tensor operations. Fusion depends on execution mode. |

Step-by-step products: \`2.0(0.5) = 1.0\`, \`3.0(2.0) = 6.0\`, \`(-1.0)(4.0) = -4.0\`; sum = \`3.0\`; plus bias \`1.0\` = **\`4.0\`**.

---

### 4. Extracting Plain Python Numbers Safely

| Method | Input Tensor | Returns | Safe Inside Training Loops? |
| --- | --- | --- | --- |
| \`t.item()\` | One element | Python number | Useful for logging. Can synchronize an accelerator. |
| \`t.tolist()\` | Dense tensor | Nested lists or a number for a scalar | Copies values to CPU if needed |
| \`t.detach().cpu().numpy()\` | Dense tensor with a NumPy-compatible data type and layout | NumPy array | May share CPU storage. Copy before independent mutation. |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch

x = torch.tensor([2.0, 3.0, -1.0])
w = torch.tensor([0.5, 2.0, 4.0])
b = torch.tensor(1.0)

z = torch.dot(x, w) + b

print("Shape:", x.shape, "| Dtype:", x.dtype, "| Device:", x.device)
print("Score tensor:", z)
print("Plain Python float:", z.item())
# Example Output:
# Shape: torch.Size([3]) | Dtype: torch.float32 | Device: cpu
# Score tensor: tensor(4.)
# Plain Python float: 4.0
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np
import torch

# Use torch.tensor with an explicit dtype when type matters.
# With shared storage, changing the NumPy array also changes the tensor.
arr = np.array([1.0, 2.0, 3.0], dtype=np.float32)
t_shared = torch.from_numpy(arr)
arr[0] = 99.0
print("Shared memory mutated t_shared:", t_shared.tolist())  # [99.0, 2.0, 3.0]

# RIGHT: use lowercase torch.tensor(..., dtype=...) when you want an independent copy
arr2 = np.array([1.0, 2.0, 3.0], dtype=np.float32)
t_safe = torch.tensor(arr2, dtype=torch.float32)
arr2[0] = 99.0
print("Independent copy preserved:", t_safe.tolist())        # [1.0, 2.0, 3.0]
\`\`\`

> [!TIP]
> Always use lowercase **\`torch.tensor(...)\`** (factory function), never capitalized \`torch.Tensor(...)\` (legacy class constructor), because \`torch.Tensor(3)\` allocates 3 uninitialized garbage floats instead of a scalar \`3\`!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Clean, Pythonic API that mirrors NumPy | Tiny 1-element ops have slightly more overhead than plain Python floats |
| Zero-copy CPU interop with NumPy and SciPy | \`torch.from_numpy\` shared-memory aliasing can surprise beginners |
| Similar operations across supported devices | Check device and data type compatibility before moving a model |

**Real-world uses:** Feature preprocessing, scientific simulations, computer vision, NLP/LLM research, and production inference with TorchScript / \`torch.compile\`.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between \`torch.tensor([1, 2])\` and \`torch.Tensor([1, 2])\`?
\`torch.tensor([1, 2])\` infers int64. The legacy \`torch.Tensor([1, 2])\` uses the default floating type, typically float32. With one integer argument, \`torch.Tensor(5)\` allocates five uninitialized elements while \`torch.tensor(5)\` makes a scalar.
:::

:::qa Why does \`torch.from_numpy(np_arr)\` fail on a NumPy array with negative strides (like \`arr[::-1]\`)?
Because PyTorch tensors require non-negative memory strides. Call \`torch.from_numpy(arr[::-1].copy())\` to make a contiguous copy first.
:::

:::qa When should you call \`.item()\` on a PyTorch tensor?
Use \`.item()\` when you need a Python number from one element. A list of these numbers keeps no graph references, but \`.item()\` does not free graphs still referenced elsewhere.
:::
`,

  "pt-01": `
## Tensors and Devices — Complete Guide

A PyTorch tensor has a **device** describing where it lives and a **dtype** describing how each value is represented. Keep model inputs and parameters on the same device. Many operations reject mixed-device tensors, although some allow scalar CPU operands.

> [!NOTE]
> Moving data across the PCIe bus between CPU RAM and GPU VRAM is much slower than GPU math. The golden rule of fast PyTorch is: **move the model to \`device\` once, move each batch to \`device\` once, and keep all intermediate math on \`device\`**.

---

### 1. PyTorch Device Types & Portability

| Device | String | Availability Check | Best Used For |
| --- | --- | --- | --- |
| **CPU** | \`"cpu"\` | Always available | Debugging, unit tests, small tabular models |
| **NVIDIA CUDA GPU** | \`"cuda"\` or \`"cuda:0"\` | \`torch.cuda.is_available()\` | Training & high-throughput inference |
| **Apple Silicon GPU** | \`"mps"\` | \`torch.backends.mps.is_available()\` | Local Mac M1/M2/M3/M4 acceleration |

---

### 2. Common PyTorch Data Types & Conventions

| Dtype | Bytes per value | Common use |
| --- | --- | --- |
| **\`torch.float32\`** (\`torch.float\`) | \`4\` B | Model weights, input features, regression targets, BCE targets |
| **\`torch.bfloat16\` / \`torch.float16\`** | \`2\` B | Mixed-precision autocast (\`torch.amp.autocast\`) |
| \`torch.int64\` | 8 | Class indices for \`CrossEntropyLoss\`. Embedding indices can be int32 or int64. Soft class targets use floating point. |
| **\`torch.bool\`** | \`1\` B | Attention masks and boolean indexing (\`x[x > 0]\`) |

---

### 3. Moving Tensors vs. Moving Models (\`.to(device)\` Behavior!)

| Object | Call | Mutates In-Place? | Correct Pattern |
| --- | --- | --- | --- |
| \`torch.Tensor\` | \`x = x.to(device)\` | No. May return the original if no conversion is needed. | Keep the returned value |
| **\`nn.Module\` (Model)** | \`model.to(device)\` | **Yes** (modifies parameters in-place) | \`model.to(device)\` (or \`model = model.to(device)\`) |
| **Factory creation** | \`torch.zeros(4, 4, device=device)\` | Allocates on the selected device | Avoid an explicit transfer |

---

### 4. Worked Transfer Cost Example

Moving a batch of **64 RGB 224×224 \`float32\` images** (\`64 × 3 × 224 × 224 × 4 B ≈ 38.5 MB\`):

| Strategy | Host-to-Device Transfers | GPU Efficiency |
| --- | --- | --- |
| Move each image separately | 64 transfer requests | Repeated submission overhead |
| Transfer one contiguous pinned batch with non_blocking=True | One batch transfer request | Overlap with compute requires compatible hardware, independent work and suitable stream scheduling |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn

def get_device() -> torch.device:
    if torch.cuda.is_available():
        return torch.device("cuda")
    if getattr(torch.backends, "mps", None) and torch.backends.mps.is_available():
        return torch.device("mps")
    return torch.device("cpu")

torch.manual_seed(42)
device = get_device()
model = nn.Linear(4, 2).to(device)

# Both tensors share a device. Features are floating point and class indices are integers.
xb = torch.randn(3, 4, dtype=torch.float32, device=device)
yb = torch.tensor([0, 1, 0], dtype=torch.long, device=device)

logits = model(xb)
loss = nn.CrossEntropyLoss()(logits, yb)

print(f"Device: {device} | logits.device: {logits.device} | loss: {loss.item():.4f}")
# Example Output:
# Device: cpu | logits.device: cpu | loss: 0.8858
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

device = torch.device("cpu")  # imagine this is "cuda" on a GPU machine
x = torch.ones(3)

# If a conversion is needed, ignoring the returned tensor discards that change.
x.to(device)

# RIGHT: always reassign tensors when calling .to()
x = x.to(device=device, dtype=torch.float32)

# ALSO WRONG: passing float64 NumPy inputs into a float32 nn.Linear raises RuntimeError!
# RIGHT: cast inputs with .float() or .to(device, dtype=torch.float32)
\`\`\`

> [!WARNING]
> Inside a custom \`nn.Module\`, if you create a constant mask or tensor in \`forward()\`, never hardcode \`device="cuda"\`—use \`torch.zeros(..., device=x.device, dtype=x.dtype)\` or \`torch.zeros_like(x)\` so it follows the input automatically!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Explicit device placement prevents hidden, costly CPU↔GPU copies | Forgetting \`.to(device)\` on one tensor causes \`RuntimeError\` |
| A shared API covers many CPU, CUDA and MPS operations | Operator and dtype support varies. Synchronize CUDA work when timing with a host clock. |
| Pinned host memory can help CUDA transfers | Measure throughput because pinning also adds overhead |

**Example.** Test tensor shapes on CPU, then compare outputs on supported accelerators. Multi-GPU training requires additional configuration.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does \`x.to("cuda")\` not move \`x\` unless you write \`x = x.to("cuda")\`?
When conversion is required, tensor \`.to()\` returns a converted tensor and leaves the original unchanged. If dtype and device already match, it normally returns the same object. Module \`.to()\` updates the module and its registered parameters and buffers.
:::

:::qa Why do you need \`torch.cuda.synchronize()\` when timing GPU code with \`time.perf_counter()\`?
CUDA work is usually queued asynchronously. Synchronize the device before starting and after finishing a host-clock measurement. Otherwise earlier work may be included or later work may still be running.
:::

:::qa What is the cleanest way to create a temporary tensor on the same device and dtype as an input \`x\`?
Use \`torch.zeros_like(x)\`, \`torch.ones_like(x)\`, or \`x.new_zeros(shape)\`, which automatically inherit \`x.device\` and \`x.dtype\`.
:::
`,

  "pt-02": `
## Reshaping and Matrix Multiplication — Complete Guide

A shape describes how you address the values in a tensor. In this lesson we flatten features while preserving examples, exchange axes, and calculate a table of pairwise scores. The examples use ordinary dense tensors.

> [!NOTE]
> **Rule of thumb:** Reshaping (\`view\`/\`reshape\`) changes *how* you group elements while keeping their flat reading order identical. Transposing/permuting (\`transpose\`/\`permute\`) actually **reorders** axes (rows become columns)—never use \`reshape\` when you meant \`transpose\`!

---

### 1. Shape Manipulation Operations Cheat Sheet

| Operation | Example | Memory Copy? | Primary Purpose |
| --- | --- | --- | --- |
| **\`x.reshape(B, -1)\`** | \`(4, 3, 8, 8) -> (4, 192)\` | Shares storage when possible, otherwise copies | Use when only the shape matters |
| **\`x.view(B, -1)\`** | \`(4, 192)\` | Requires compatible sizes and strides | Use when sharing storage is required |
| **\`x.transpose(1, 2)\`** | \`(B, T, D) -> (B, D, T)\` | Zero-copy (adjusts strides) | Swapping **two** specific axes |
| **\`x.permute(0, 3, 1, 2)\`** | \`(B, H, W, C) -> (B, C, H, W)\` | Zero-copy (adjusts strides) | Reordering **all** axes (e.g., NHWC -> NCHW) |
| **\`x.unsqueeze(dim)\`** | \`(D,) -> (1, D)\` | Zero-copy | Inserting a size-1 axis (e.g., batch dim) |
| **\`x.squeeze(dim)\`** | \`(B, 1) -> (B,)\` | Zero-copy | Removing a **specific** size-1 axis |

---

### 2. Matrix Multiplication Operators in PyTorch

| Operator / Function | Allowed Ranks | Shape Rule | Typical Use |
| --- | --- | --- | --- |
| **\`torch.dot(a, b)\`** | 1D only | \`(n,) · (n,) -> ()\` | Single vector inner product |
| **\`torch.mm(A, B)\`** | 2D only | \`(M, K) @ (K, N) -> (M, N)\` | Strict 2D matrix multiply (no broadcasting) |
| **\`torch.bmm(A, B)\`** | 3D only | \`(B, M, K) @ (B, K, N) -> (B, M, N)\` | Batched 3D matrix multiply |
| \`A @ B\` | Vectors and higher ranks | For matrices, sum over the last axis of A and second-to-last axis of B. Broadcast leading batch axes. Two vectors give a scalar. | Shared projections and batched scores |
| **\`A * B\`** | Any broadcastable | Element-wise (Hadamard) product | Masks, gating, scaling (NOT matrix multiply!) |

---

### 3. Worked Hand-Calculation: \`reshape\` vs. \`transpose\` Trap

Start with \`A = [[1, 2, 3], [4, 5, 6]]\` — shape \`(2, 3)\`:

| Operation | Output Tensor | Shape | Same Mathematical Transpose? |
| --- | --- | --- | --- |
| **\`A.T\` / \`A.transpose(0, 1)\`** | \`[[1, 4], [2, 5], [3, 6]]\` | \`(3, 2)\` | **Yes!** Row 0 \`[1, 2, 3]\` became Column 0 |
| **\`A.reshape(3, 2)\`** | \`[[1, 2], [3, 4], [5, 6]]\` | \`(3, 2)\` | **NO!** Scrambles rows & columns completely! |

Both results have shape \`(3,2)\` but the value at \`[0,1]\` is 4 after transposing and 2 after reshaping. Verify a few entries whenever the meaning of an axis changes.

---

### 4. Batched Matmul in Transformers (Multi-Head Attention Shape Flow)

For batch \`B=2\`, heads \`H=4\`, sequence length \`T=8\`, head dim \`D=16\`:
- \`Q\` shape: \`(2, 4, 8, 16)\`
- \`K.transpose(-2, -1)\` shape: \`(2, 4, 16, 8)\`
- \`Q @ K.transpose(-2, -1)\` gives \`(2,4,8,8)\` raw scores. Scaling, masking and softmax are separate steps.

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch

# Batched 2D linear projection + 3D batched matmul
X = torch.randn(4, 3, 8)     # (B=4, T=3, D_in=8)
W = torch.randn(8, 5)        # (D_in=8, D_out=5)

# Broadcasts W across batch B=4: (4, 3, 8) @ (8, 5) -> (4, 3, 5)
Y = X @ W

# Flatten spatial/sequence dims while preserving batch dim
flat = Y.reshape(Y.shape[0], -1)  # (4, 15)

# Pairwise dot-product similarity per batch item: (4, 3, 5) @ (4, 5, 3) -> (4, 3, 3)
sim = Y @ Y.transpose(-2, -1)

print("Y shape:   ", tuple(Y.shape))
print("Flat shape:", tuple(flat.shape))
print("Sim shape: ", tuple(sim.shape))
# Example Output:
# Y shape:    (4, 3, 5)
# Flat shape: (4, 15)
# Sim shape:  (4, 3, 3)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

# WRONG 1: x.squeeze() with NO dimension argument breaks when batch_size == 1!
preds_b1 = torch.tensor([[0.8]])      # shape (B=1, 1)
bad_sq = preds_b1.squeeze()           # shape () — batch dimension vanished!

# RIGHT 1: always specify the exact axis to squeeze
good_sq = preds_b1.squeeze(-1)        # shape (1,) — batch dimension preserved!

# The next transpose makes these two axes incompatible with flattening by view.
t = torch.randn(2, 3, 4).transpose(1, 2)
# t.view(2, 12) -> RuntimeError: view size is not compatible with input tensor's size and stride

# RIGHT 2: use .reshape() (or .contiguous().view())
safe_flat = t.reshape(2, 12)
print("Good squeeze:", tuple(good_sq.shape), "| Safe flat:", tuple(safe_flat.shape))
# Good squeeze: (1,) | Safe flat: (2, 12)
\`\`\`

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Views can avoid allocating another buffer | Some stride patterns prevent a particular shape change without copying |
| \`@\` handles 2D, 3D, and 4D batched matmuls uniformly | Using \`-1\` in \`reshape\` can hide upstream shape bugs if total elements still divide evenly |
| \`transpose(-2, -1)\` works cleanly regardless of batch rank | Confusing \`*\` (element-wise) with \`@\` (matmul) silently produces wrong results on square matrices |

**Real-world uses:** Flattening CNN feature maps into classifiers (\`torch.flatten(x, 1)\`), splitting/merging Transformer attention heads, and batched cosine similarity search.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between \`x.view()\` and \`x.reshape()\`?
A stride tells you how far to move in storage for one step along an axis. \`view()\` can change shape without copying only when the strides allow it. For example, \`torch.arange(12)[::2]\` is non-contiguous but its six evenly spaced elements can still be viewed as \`(2, 3)\`. Use \`reshape()\` if a copy is acceptable.
:::

:::qa Why should you avoid bare \`x.squeeze()\` in training or inference code?
Bare \`x.squeeze()\` removes **every** dimension of size \`1\`. If your last mini-batch or single-sample inference input has batch size \`B = 1\`, \`x.squeeze()\` accidentally deletes the batch dimension and crashes downstream layers. Always pass an explicit axis like \`x.squeeze(-1)\`.
:::

:::qa What does \`-1\` mean in \`x.reshape(x.size(0), -1)\`?
With a nonempty batch PyTorch infers the missing dimension as \`x.numel() // x.size(0)\`. Only one dimension can be inferred. When the batch size is zero, specify the feature count explicitly.
:::
`,

  "pt-03": `
## Autograd and Accumulated Gradients — Complete Guide

**Autograd** records differentiable operations when gradient tracking is on and an input requires gradients. Calling \`loss.backward()\` propagates derivatives through the recorded graph. By default participating leaf tensors that require gradients accumulate them in \`.grad\`.

> [!NOTE]
> PyTorch **accumulates** (\`+=\`) gradients into \`.grad\` by design instead of overwriting them! That design makes multi-loss models, RNNs, and gradient accumulation effortless—but it also means **you must explicitly clear \`.grad\`** (\`optimizer.zero_grad()\`) before every normal optimization step.

---

### 1. Core Autograd Attributes & Context Managers

| API / Attribute | What It Does | Typical Usage |
| --- | --- | --- |
| \`requires_grad=True\` | Request gradient tracking | Parameters normally start trainable but can be frozen |
| \`t.grad_fn\` | Backward function for a recorded result | A leaf can require gradients even though its \`grad_fn\` is None |
| **\`loss.backward()\`** | Computes \`∂loss/∂p\` for all leaf tensors and **adds** to \`p.grad\` | Once per forward pass in training |
| \`optimizer.zero_grad(set_to_none=True)\` | Clears gradients for the parameters managed by this optimizer | Call before accumulating a new update |
| **\`with torch.no_grad():\`** | Disables graph construction completely | Validation, inference, manual weight updates |
| **\`t.detach()\`** | Returns a new tensor sharing data with \`requires_grad=False\` | Logging, target networks, truncating backprop |

---

### 2. Why Gradients Accumulate: Step-by-Step Table

Let \`L(w) = (w − 5)²\` at fixed \`w = 2\`, giving derivative \`−6\`. Recompute the loss before each backward call. The cleared column resets gradients before each new pass. The later training loop also changes \`w\`, so its gradients differ.

| Call Sequence | \`w.grad\` WITHOUT \`zero_grad()\` | \`w.grad\` WITH \`zero_grad()\` |
| --- | --- | --- |
| Before \`backward()\` | \`None\` | \`None\` |
| After 1st \`loss.backward()\` | \`-6.0\` | \`-6.0\` |
| After 2nd \`loss.backward()\` (same \`w\`) | **\`-12.0\`** (accumulated!) | \`-6.0\` (fresh!) |
| After 3rd \`loss.backward()\` (same \`w\`) | **\`-18.0\`** (3× inflated!) | \`-6.0\` (fresh!) |

---

### 3. Leaf Tensors vs. Non-Leaf Tensors

| Tensor Type | Example | Keeps \`.grad\` After \`backward()\`? |
| --- | --- | --- |
| **Leaf Tensor** (\`is_leaf=True\`) | \`w = torch.tensor(2.0, requires_grad=True)\` or \`nn.Parameter\` | **Yes** (\`w.grad\` is populated) |
| **Non-Leaf Tensor** (\`is_leaf=False\`) | \`z = w * x + b\` (intermediate activation) | **No** (freed to save VRAM; call \`z.retain_grad()\` only when debugging) |

---

### 4. \`torch.no_grad()\` vs. \`torch.inference_mode()\` vs. \`.detach()\`

| Tool | Scope | Overhead / Memory | Best Use |
| --- | --- | --- | --- |
| **\`.detach()\`** | Single tensor | Drops grad history for that tensor | Metric logging, teacher/target nets, GAN generator/discriminator split |
| **\`torch.no_grad()\`** | Code block / decorator | No graph built; tensors can still be used later in grad ops | Validation loops, manual weight updates |
| **\`torch.inference_mode()\`** | Code block / decorator | Can reduce overhead further by disabling view tracking and version counter bumps for inference tensors | Pure inference |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch

w = torch.tensor(2.0, requires_grad=True)
lr = 0.1

for step in range(1, 4):
    # 1. Forward pass
    loss = (w - 5.0) ** 2

    # 2. Backward pass (populates w.grad)
    loss.backward()

    # 3. Manual parameter update inside torch.no_grad()
    with torch.no_grad():
        w -= lr * w.grad

    print(f"Step {step} | loss={loss.item():.4f} | grad={w.grad.item():.2f} | new w={w.item():.2f}")

    # 4. Clear accumulated gradient for next step!
    w.grad.zero_()
# Example Output:
# Step 1 | loss=9.0000 | grad=-6.00 | new w=2.60
# Step 2 | loss=5.7600 | grad=-4.80 | new w=3.08
# Step 3 | loss=3.6864 | grad=-3.84 | new w=3.46
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

w = torch.tensor(2.0, requires_grad=True)
loss = (w - 5.0) ** 2
loss.backward()

# WRONG: updating a requires_grad leaf tensor OUTSIDE torch.no_grad() raises RuntimeError!
# w -= 0.1 * w.grad  -> RuntimeError: a leaf Variable that requires grad is being used in an in-place operation.

# RIGHT: wrap manual updates in torch.no_grad() (or use torch.optim.SGD/AdamW)
with torch.no_grad():
    w -= 0.1 * w.grad
w.grad = None
print("Safely updated w:", round(w.item(), 1))  # 2.6
\`\`\`

> [!WARNING]
> The squared loss above needs saved intermediates. Reusing the same loss after backward normally fails because those values have been released. Recompute the forward pass, or deliberately retain the graph if multiple traversals are required.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Dynamic ("define-by-run") graphs support Python \`if\`/\`for\` control flow natively | Forgetting \`zero_grad()\` causes silent gradient corruption |
| Built-in accumulation makes gradient accumulation trivial | In-place ops (\`+=\`, \`relu_\`) can break version checks during backward |
| Inspect intermediate values with ordinary Python tools | Storing loss tensors can retain references. Store scalar values for logging. |

**Real-world uses:** Every PyTorch training loop, multi-task loss balancing, meta-learning (higher-order gradients via \`create_graph=True\`), and physics-informed neural networks.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does PyTorch accumulate gradients instead of overwriting \`.grad\` on every \`backward()\` call?
Accumulation lets you sum gradients across multiple micro-batches (gradient accumulation under tight VRAM) or across multiple loss heads in multi-task learning without extra boilerplate.
:::

:::qa Why is \`optimizer.zero_grad(set_to_none=True)\` faster than \`optimizer.zero_grad(set_to_none=False)\`?
Setting gradients to None can avoid zeroing buffers. The caching allocator may retain memory for reuse. Optimizers can skip a parameter whose gradient is None while still updating one with an explicit zero gradient.
:::

:::qa What happens if you forget \`with torch.no_grad():\` during validation?
With gradient recording enabled, operations involving trainable parameters can save tensors for backward even during validation. The additional memory depends on the model. Use model.eval() for evaluation behavior and a no_grad or inference_mode context when derivatives are unnecessary.
:::
`,

  "pt-04": `
## Dataset and DataLoader — Complete Guide

PyTorch cleanly separates **data representation** from **batching & parallelism** using two composable classes in \`torch.utils.data\`:
- A **map-style Dataset** provides indexed examples through \`__getitem__\`. Most samplers also use \`__len__\`.
- **DataLoader** groups samples into batches. Shuffling, extra worker processes and pinned memory are optional. The defaults are shuffle disabled, num_workers=0 and pin_memory=False.

> [!NOTE]
> Think of the dataset as a numbered filing cabinet. The loader selects folders and combines their contents into batches. Extra workers can prepare data in advance if loading is the bottleneck.

---

### 1. Two common map-style dataset methods

| Method | Signature | Responsibility |
| --- | --- | --- |
| **\`__len__(self)\`** | \`-> int\` | Returns total number of examples \`N\` in the dataset |
| **\`__getitem__(self, idx)\`** | \`-> (x, y)\` | Loads, transforms, and returns the \`idx\`-th sample as tensors |

For streaming/infinite datasets (e.g., web-scale text shards), PyTorch also offers \`IterableDataset\` implementing \`__iter__\`.

---

### 2. Essential \`DataLoader\` Parameters

| Parameter | Default | Recommended (Training) | Recommended (Val / Test) |
| --- | --- | --- | --- |
| \`batch_size\` | 1 | Start small and measure memory | Fit the evaluation workload |
| \`shuffle\` | No shuffling | Shuffle independent examples | Preserve order when aligning predictions with separate IDs |
| \`drop_last\` | False | Consider dropping an incomplete batch when shapes require it | Keep all samples for evaluation |
| **\`num_workers\`** | \`0\` (main process) | \`2\`–\`8\` (profile on your CPU; \`0\` on tiny in-memory sets) | \`2\`–\`4\` |
| **\`pin_memory\`** | \`False\` | **\`True\`** when training on CUDA GPU | \`True\` on CUDA GPU |
| **\`collate_fn\`** | \`default_collate\` | Custom padding function for variable-length sequences | Same custom padding function |

---

### 3. Worked Batching Example (\`N = 10\`, \`batch_size = 4\`)

| Setting | Batches Yielded | \`len(loader)\` | Samples Covered |
| --- | --- | --- | --- |
| \`drop_last=False\` | Sizes \`4, 4, 2\` | \`3\` | \`10\` (all samples) |
| \`drop_last=True\` | Sizes 4 and 4 | 2 | 8 examples. Shuffling can change which two are omitted but cannot guarantee inclusion next time. |

---

### 4. \`TensorDataset\` vs. Custom \`Dataset\`

| Choice | When to Use |
| --- | --- |
| **\`TensorDataset(X, y)\`** | Entire dataset already fits cleanly in RAM as aligned tensors (tabular, toy, cached features) |
| **Custom \`class MyDataset(Dataset)\`** | Lazy disk loading (images, audio, Parquet), on-the-fly data augmentation, or custom tokenization |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
from torch.utils.data import Dataset, DataLoader

class TabularDataset(Dataset):
    def __init__(self, features, labels):
        self.X = torch.tensor(features, dtype=torch.float32)
        self.y = torch.tensor(labels, dtype=torch.long)

    def __len__(self):
        return len(self.X)

    def __getitem__(self, idx):
        return self.X[idx], self.y[idx]

features = [[i * 0.1, i * -0.2, 1.0] for i in range(10)]
labels = [i % 2 for i in range(10)]

torch.manual_seed(42)
ds = TabularDataset(features, labels)
train_loader = DataLoader(ds, batch_size=4, shuffle=True, drop_last=False)

for batch_idx, (xb, yb) in enumerate(train_loader, start=1):
    print(f"Batch {batch_idx}: X={tuple(xb.shape)}, y={yb.tolist()}")
# Example Output:
# Batch 1: X=(4, 3), y=[0, 0, 1, 1]
# Batch 2: X=(4, 3), y=[0, 1, 0, 1]
# Batch 3: X=(2, 3), y=[0, 1]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
from torch.utils.data import DataLoader, TensorDataset

X = torch.randn(10, 4)
y = torch.randint(0, 2, (10,))

# Shuffling can break alignment with an external ID list. Return IDs with samples if needed.
# Prefer CPU outputs from worker processes to avoid CUDA sharing issues.

# This validation loader keeps the original order and uses the main process.
val_loader = DataLoader(TensorDataset(X, y), batch_size=4, shuffle=False)
print("Validation batches:", len(val_loader))  # 3
\`\`\`

> [!WARNING]
> **Windows / macOS multiprocessing note:** When \`num_workers > 0\`, always guard your top-level training script inside \`if __name__ == "__main__":\`—otherwise Python’s \`spawn\` start method recursively re-imports your script and crashes!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Lazy \`__getitem__\` streams massive image/text datasets with tiny RAM | \`default_collate\` crashes if samples have different shapes (needs \`collate_fn\`) |
| Multi-process workers (\`num_workers > 0\`) bypass Python’s GIL | Spawning workers adds startup overhead on tiny datasets |
| \`pin_memory=True\` enables asynchronous DMA transfers to CUDA GPUs | Shared mutable state inside \`Dataset\` is not synchronized across workers |

**Real-world uses:** ImageNet lazy JPEG loading + TorchVision transforms, dynamic batch padding for NLP Transformers (\`collate_fn\`), and distributed multi-GPU sharding via \`DistributedSampler\`.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can \`drop_last=True\` prevent a crash during training with \`BatchNorm1d\` / \`BatchNorm2d\`?
BatchNorm in training needs more than one value per channel. For \`(1,C)\` that condition fails. For \`(1,C,H,W)\` it can still hold if \`H × W > 1\`. With a larger normal batch size, dropping a singleton tail can help, at the cost of skipping a sample.
:::

:::qa What does a custom \`collate_fn\` do in a \`DataLoader\`?
\`DataLoader\` fetches \`B\` individual items from \`Dataset.__getitem__\` into a Python list and passes that list to \`collate_fn\`. For NLP sequences of different lengths, a custom \`collate_fn\` pads them to the longest sequence in that batch and returns an attention mask.
:::

:::qa Why should you NOT move tensors to CUDA inside \`Dataset.__getitem__\` when using \`num_workers > 0\`?
CUDA tensors in multiprocessing require special handling. Prefer CPU tensors and transfer batches in the main process. Benchmark pinned memory and \`non_blocking=True\` for your workload.
:::
`,

  "pt-05": `
## Building an \`nn.Module\` — Complete Guide

PyTorch models are commonly built by subclassing **\`torch.nn.Module\`**. Subclassing \`nn.Module\` gives you automatic **parameter registration**, recursive **\`.to(device)\`**, **\`.train()\` / \`.eval()\`** mode switching, and **\`state_dict()\`** serialization.

> [!NOTE]
> An \`nn.Module\` has just two core parts: **\`__init__\`** (declare your learnable layers once) and **\`forward\`** (describe how an input tensor \`x\` flows through those layers to produce the output).

---

### 1. Anatomy of an \`nn.Module\` Subclass

| Component | Required? | What Goes Here |
| --- | --- | --- |
| \`super().__init__()\` | Before assigning child modules and parameters | Initializes the base module and its registries |
| Child modules | Only if needed | For example \`self.fc1 = nn.Linear(16,32)\` |
| **\`forward(self, x)\`** | **Mandatory** | Data flow from input \`x\` to output logits/predictions |
| **Calling the model** | Always \`model(x)\` | **Never** call \`model.forward(x)\` directly—\`model(x)\` invokes hooks properly! |

---

### 2. Containers: \`nn.Sequential\` vs. \`nn.ModuleList\` vs. Plain Python \`list\`

| Container | Registers Parameters? | Has Built-In \`forward()\`? | When to Use |
| --- | --- | --- | --- |
| **\`nn.Sequential\`** | **Yes** | **Yes** (chains layers in order) | Straight-line blocks (e.g., Conv -> BN -> ReLU) |
| **\`nn.ModuleList\`** | **Yes** | No (you loop in \`forward\`) | Repeated blocks with skip connections or custom routing |
| **\`nn.ModuleDict\`** | **Yes** | No (key lookup in \`forward\`) | Named branches or multi-task heads |
| Python list | Does not register contents | No | A temporary list can be used to construct a ModuleList |

---

### 3. Parameters vs. Buffers Inside \`nn.Module\`

| Type | Registered Via | Updated by Optimizer? | Moved by \`.to(device)\` & Saved in \`state_dict\`? |
| --- | --- | --- | --- |
| Trainable parameter | Assign an \`nn.Parameter\` or layer | When included in the optimizer and supplied a gradient | Yes |
| Registered buffer | \`register_buffer\` | Normally no | Moves with the module. Saved unless \`persistent=False\`. |
| **Plain Tensor Attribute** | \`self.mask = torch.ones(...)\` | No | **NO!** Gets stuck on CPU when model moves to GPU! |

---

### 4. Worked Parameter Inspection Table

For a residual MLP \`in=16 -> hidden=32 -> out=3\`:

| Submodule | Parameter Name | Shape | Element Count |
| --- | --- | --- | --- |
| \`input_proj\` | \`weight\`, \`bias\` | \`(32,16)\`, \`(32,)\` | \`512 + 32 = 544\` |
| \`block.0\` LayerNorm | \`weight\`, \`bias\` | \`(32,)\`, \`(32,)\` | \`32 + 32 = 64\` |
| \`block.3\` Linear | \`weight\`, \`bias\` | \`(32,32)\`, \`(32,)\` | \`1024 + 32 = 1056\` |
| \`head\` (\`Linear(32, 3)\`) | \`head.weight\`, \`head.bias\` | \`(3, 32)\`, \`(3,)\` | \`96 + 3 = 99\` |
| **Total** | — | — | **\`544 + 64 + 1056 + 99 = 1763\`** |

---

### 5. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn

class ResidualMLP(nn.Module):
    def __init__(self, in_dim: int, hidden_dim: int, num_classes: int, dropout: float = 0.2):
        super().__init__()
        self.input_proj = nn.Linear(in_dim, hidden_dim)
        self.block = nn.Sequential(
            nn.LayerNorm(hidden_dim),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim, hidden_dim),
        )
        self.head = nn.Linear(hidden_dim, num_classes)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        h = self.input_proj(x)
        h = h + self.block(h)    # Add the block input to its output.
        return self.head(h)      # Raw logits

model = ResidualMLP(in_dim=16, hidden_dim=32, num_classes=3)
total_params = sum(p.numel() for p in model.parameters() if p.requires_grad)

x = torch.randn(4, 16)
logits = model(x)
print("Trainable params:", total_params)
print("Output logits shape:", tuple(logits.shape))
# Example Output:
# Trainable params: 1763
# Output logits shape: (4, 3)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch.nn as nn

# WRONG: storing layers in a plain Python list hides their weights from model.parameters()!
class BrokenNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = [nn.Linear(8, 8) for _ in range(3)]  # NOT REGISTERED!

# RIGHT: wrap repeated layers in nn.ModuleList
class FixedNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.ModuleList([nn.Linear(8, 8) for _ in range(3)])

print("Broken params:", sum(p.numel() for p in BrokenNet().parameters()))  # 0!
print("Fixed params: ", sum(p.numel() for p in FixedNet().parameters()))   # 216
\`\`\`

> [!WARNING]
> **Never instantiate new layers inside \`forward()\`!** Creating \`nn.Linear(8, 4)(x)\` inside \`forward()\` re-initializes random weights on every single batch and never trains them.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Full Python expressiveness for skip connections, branching, and loops | Requires remembering \`super().__init__()\` and \`ModuleList\` |
| Seamless parameter discovery (\`model.parameters()\`) for optimizers | No built-in \`model.summary()\` out of the box (use \`print(model)\` or \`torchinfo\`) |
| Composable: any \`nn.Module\` can nest inside another \`nn.Module\` | Dynamic control flow needs care when exporting to ONNX |

**Real-world uses:** ResNet blocks, Multi-Head Self-Attention blocks, U-Net encoders/decoders, and modular multi-modal architectures.

---

### 8. Quick Interview & Revision Q&A

:::qa Why should you call \`model(x)\` instead of \`model.forward(x)\`?
\`model(x)\` runs registered forward pre-hooks, calls \`forward\`, then runs forward hooks. Backward hooks apply when gradients propagate. Calling \`model.forward(x)\` directly bypasses the usual module call machinery.
:::

:::qa What happens if you store a list of \`nn.Linear\` layers in a plain Python \`list\` inside \`__init__\`?
A plain list does not register its contents as child modules. Unless also registered elsewhere, those layers are missing from the parent’s \`parameters()\` and \`state_dict()\`, and moving the parent to a device skips them. Other registered layers still work. Use \`nn.ModuleList\` for a collection the parent should manage.
:::

:::qa When should you use \`self.register_buffer("name", tensor)\`?
Register non-parameter tensors such as fixed masks when they should follow the model to another device. By default they appear in its state dictionary. Use \`persistent=False\` for reconstructible buffers that should be omitted.
:::
`,

  "pt-06": `
## The Explicit Training Loop — Complete Guide

A training loop exposes the order of operations. For each batch we predict labels, calculate a loss, compute gradients and let the optimizer change the model parameters. Validation measures the updated model without taking another training step.

> [!NOTE]
> For a basic loop with one optimizer update per batch, use these five steps.
> 1. \`optimizer.zero_grad(set_to_none=True)\`
> 2. \`logits = model(xb)\`
> 3. \`loss = loss_fn(logits, yb)\`
> 4. \`loss.backward()\`
> 5. \`optimizer.step()\`

---

### 1. Every Line of the Training Loop Explained

| Step | Code | Why It Is Here | What Breaks If Omitted |
| --- | --- | --- | --- |
| **0. Train Mode** | \`model.train()\` | Enables Dropout & BatchNorm batch stats | Model stays stuck in \`eval()\` mode after epoch 1 validation! |
| **1. Move Batch** | \`xb, yb = xb.to(device), yb.to(device)\` | Places data on the model’s device | \`RuntimeError\` (CPU vs. GPU mismatch) |
| **2. Clear gradients** | \`optimizer.zero_grad(set_to_none=True)\` | Starts a new update | Old gradient contributions may affect the next update |
| **3. Forward + Loss** | \`loss = loss_fn(model(xb), yb)\` | Builds autograd graph & scalar loss | No gradients to differentiate |
| **4. Backward** | \`loss.backward()\` | Accumulates gradients for connected trainable parameters | No fresh gradients for this update |
| **5. Optional clipping** | \`nn.utils.clip_grad_norm_(model.parameters(), 1.0)\` | Rescales large finite gradients | Without this bound large gradients may destabilize training |
| **6. Step** | \`optimizer.step()\` | Uses gradients to update parameters | Without this call the optimizer makes no change |

---

### 2. Epoch Metric Aggregation (Sample-Weighted Average)

For one equally weighted loss per example, multiply each batch mean by its sample count before summing. For masked tokens or weighted classes use the denominator actually used by your loss.

| Batch | \`len(xb)\` | Batch Mean Loss | Unweighted Avg (Wrong!) | Sample-Weighted Avg (Exact!) |
| --- | --- | --- | --- | --- |
| \`1\` | \`32\` | \`0.40\` | — | \`32 × 0.40 = 12.80\` |
| \`2\` | \`32\` | \`0.40\` | — | \`32 × 0.40 = 12.80\` |
| \`3\` | \`4\` | \`1.00\` | — | \`4 × 1.00 = 4.00\` |
| **Total** | **\`68\`** | — | \`(0.4+0.4+1.0)/3 = 0.600\` | **\`29.60 / 68 = 0.435\`** |

An unweighted mean of batch means gives each example in the short batch eight times the influence of one in a full batch. Sample weighting gives all 68 examples equal influence.

---

### 3. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset

torch.manual_seed(0)
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

X = torch.randn(256, 6)
y = (X[:, 0] + 0.5 * X[:, 1] > 0).long()

train_loader = DataLoader(TensorDataset(X[:200], y[:200]), batch_size=32, shuffle=True)
val_loader = DataLoader(TensorDataset(X[200:], y[200:]), batch_size=64, shuffle=False)

model = nn.Sequential(nn.Linear(6, 16), nn.ReLU(), nn.Linear(16, 2)).to(device)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-2)
loss_fn = nn.CrossEntropyLoss()

for epoch in range(1, 6):
    # --- Training phase ---
    model.train()
    tr_loss, tr_n = 0.0, 0
    for xb, yb in train_loader:
        xb, yb = xb.to(device), yb.to(device)
        optimizer.zero_grad(set_to_none=True)
        logits = model(xb)
        loss = loss_fn(logits, yb)
        loss.backward()
        nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
        optimizer.step()
        tr_loss += loss.item() * len(xb)
        tr_n += len(xb)

    # --- Validation phase ---
    model.eval()
    val_loss, val_correct, val_n = 0.0, 0, 0
    with torch.no_grad():
        for xb, yb in val_loader:
            xb, yb = xb.to(device), yb.to(device)
            logits = model(xb)
            val_loss += loss_fn(logits, yb).item() * len(xb)
            val_correct += (logits.argmax(dim=-1) == yb).sum().item()
            val_n += len(xb)

    print(f"Epoch {epoch} | train_loss={tr_loss/tr_n:.4f} | val_loss={val_loss/val_n:.4f} | val_acc={val_correct/val_n:.3f}")
# PyTorch 2.6 CPU, seed 0
# Epoch 1 | train_loss=0.7436 | val_loss=0.6249 | val_acc=0.607
# Epoch 2 | train_loss=0.6081 | val_loss=0.5311 | val_acc=0.768
# Epoch 3 | train_loss=0.5140 | val_loss=0.4390 | val_acc=0.839
# Epoch 4 | train_loss=0.4152 | val_loss=0.3491 | val_acc=0.875
# Epoch 5 | train_loss=0.3268 | val_loss=0.2686 | val_acc=0.946
\`\`\`

---

### 4. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG 1: calling model.eval() during validation and forgetting model.train() at next epoch!
# Adding raw losses can keep graph references in the running total.
# WRONG 3: calling optimizer.step() BEFORE loss.backward() (updates with stale/zero grads!)

# RIGHT: always detach scalar logs with .item() and reset model.train() every epoch
# model.train()
# ...
# tr_loss += loss.item() * len(xb)
\`\`\`

> [!TIP]
> Try fitting one fixed, small batch with consistent labels and minimal regularization. If loss barely changes, inspect gradients, data and optimizer settings. Limited capacity or conflicting labels can also prevent memorization.

---

### 5. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Complete transparency and control over every tensor and gradient | More boilerplate means more places to forget \`zero_grad()\` or \`model.train()\` |
| Trivially supports GANs, RL, gradient accumulation, and custom schedules | Distributed multi-GPU / AMP setups require extra scaffolding (or PyTorch Lightning / Accelerate) |
| Easy to insert assertions, gradient norms, or debug breakpoints | — |

**Real-world uses:** Research prototyping, LLM pre-training/fine-tuning loops, reinforcement learning, and custom multi-objective industrial models.

---

### 6. Quick Interview & Revision Q&A

:::qa Why must \`model.train()\` be called at the start of every training epoch even though models start in train mode?
Because at the end of epoch 1 you switch to \`model.eval()\` to run validation. Without calling \`model.train()\` at the top of epoch 2, Dropout stays disabled and BatchNorm stops updating for the rest of training!
:::

:::qa Where should \`scheduler.step()\` be called?
Match the scheduler to its unit. For example, call \`OneCycleLR.step()\` after each optimizer update, or use cosine decay with \`T_max\` expressed in the number of scheduler calls. Pass the monitored metric to \`ReduceLROnPlateau\` after evaluation.
:::

:::qa Why is \`loss.item()\` critical when accumulating \`tr_loss\` across batches?
Adding raw loss tensors can connect the running total to prior computation graphs. \`.item()\` records a Python number instead. On accelerators you can reduce synchronization by accumulating detached values on the device and extracting the total once.
:::
`,

  "pt-07": `
## Evaluation and Inference — Complete Guide

Evaluation involves two independent choices. Choose the behavior of layers such as dropout, then decide whether the task needs gradients. Ordinary prediction can skip gradients. An input sensitivity analysis needs them.

> [!NOTE]
> **\`model.eval()\`** and **\`torch.no_grad()\`** do completely different jobs:
> - \`model.eval()\` switches layers to evaluation behavior. Dropout becomes an identity operation and BatchNorm normally uses its running statistics.
> - \`torch.inference_mode()\` / \`torch.no_grad()\` tells **autograd** not to build a computation graph or save activations.
> For ordinary prediction, call \`model.eval()\` and disable gradient recording. Evaluation mode changes the behavior of layers such as dropout. If you need derivatives, for example to measure input sensitivity, keep gradient recording enabled even in evaluation mode.

---

### 1. Training and evaluation behavior

| Layer or mechanism | \`model.train()\` | \`model.eval()\` |
| --- | --- | --- |
| \`nn.Dropout\` | Drops each element with probability p and scales survivors by \`1/(1−p)\` for \`p < 1\` | Identity |
| BatchNorm | Uses batch statistics and normally updates running estimates | Uses stored estimates unless tracking is disabled, in which case batch statistics are still used |
| **\`nn.Linear\` / \`nn.Conv2d\`** | Unchanged | Unchanged |
| Gradient recording | Controlled separately | Controlled separately |

---

### 2. \`torch.no_grad()\` vs. \`torch.inference_mode()\`

| Context Manager | Memory Saved | Speed | Can Output Tensors Enter Autograd Later? |
| --- | --- | --- | --- |
| **\`torch.no_grad()\`** | Skips recording operations for reverse-mode gradients | Often less overhead | Yes, but the earlier graph was never recorded |
| **\`torch.inference_mode()\`** | Also removes some bookkeeping for inference tensors | Benchmark against no_grad | Clone outside inference mode before using an inference tensor in computations that require autograd to save it |

---

### 3. Worked Example: Turning Logits Into Evaluation Metrics

Suppose a 3-class classifier outputs logits for 4 test samples with true labels \`y = [0, 1, 2, 0]\`:

| Sample | Raw Logits | Softmax Probs | \`argmax\` Pred | Max Confidence | Correct? |
| --- | --- | --- | --- | --- | --- |
| \`0\` | \`[2.2, 0.3, -0.5]\` | \`[0.82, 0.12, 0.06]\` | \`0\` | \`0.82\` | Yes |
| \`1\` | \`[0.1, 1.9, -0.2]\` | \`[0.13, 0.78, 0.10]\` | \`1\` | \`0.78\` | Yes |
| \`2\` | \`[1.1, 0.9, 0.2]\` | \`[0.45, 0.37, 0.18]\` | \`0\` | \`0.45\` | **No** (true=2) |
| \`3\` | \`[1.8, -0.4, -0.8]\` | \`[0.84, 0.09, 0.06]\` | \`0\` | \`0.84\` | Yes |

For sample 3, subtract 1.8 from all three logits. Divide 1 by \`1 + exp(-2.2) + exp(-2.6)\` to obtain about 0.84383. Round each value only for display. The displayed row may sum to 0.99 or 1.01.
- **Accuracy:** \`3 / 4 = 75.0%\`
- **Confidence insight:** The one wrong prediction (Sample 2) had the lowest confidence (\`0.45\`)!

---

### 4. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn
import torch.nn.functional as F

@torch.inference_mode()
def evaluate_classifier(model: nn.Module, loader, device: torch.device) -> dict:
    model.eval()
    loss_fn = nn.CrossEntropyLoss()
    total_loss, correct, total = 0.0, 0, 0
    all_preds, all_confs = [], []

    for xb, yb in loader:
        xb, yb = xb.to(device), yb.to(device)
        logits = model(xb)
        loss = loss_fn(logits, yb)

        probs = F.softmax(logits, dim=-1)
        confs, preds = probs.max(dim=-1)

        total_loss += loss.item() * len(xb)
        correct += (preds == yb).sum().item()
        total += len(xb)
        all_preds.extend(preds.cpu().tolist())
        all_confs.extend([round(c, 3) for c in confs.cpu().tolist()])

    if total == 0:
        raise ValueError("Evaluation requires at least one example")
    return {
        "loss": round(total_loss / total, 4),
        "accuracy": round(correct / total, 4),
        "preds": all_preds,
        "confs": all_confs,
    }

# A separate randomly initialized model, independent of the hand calculation.
torch.manual_seed(1)
net = nn.Sequential(nn.Linear(4, 8), nn.Dropout(0.5), nn.ReLU(), nn.Linear(8, 3))
demo_loader = [(torch.randn(4, 4), torch.tensor([0, 1, 2, 0]))]
print(evaluate_classifier(net, demo_loader, torch.device("cpu")))
# Example Output:
# {'loss': 1.2822, 'accuracy': 0.5, 'preds': [1, 1, 2, 1], 'confs': [0.461, 0.406, 0.357, 0.47]}
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn as nn

net = nn.Sequential(nn.Linear(4, 8), nn.Dropout(0.5), nn.Linear(8, 2))
x = torch.randn(1, 4)

# Training mode samples a dropout mask on each call. Results can differ.
a = net(x)
b = net(x)
print("Train mode identical?", torch.allclose(a, b))  # A match is possible by chance.

# Switch off training behavior and gradient bookkeeping for this example.
net.eval()
with torch.inference_mode():
    c = net(x)
    d = net(x)
print("Eval mode identical? ", torch.allclose(c, d))  # Expected here with dropout disabled
\`\`\`

> [!WARNING]
> **Single-sample inference shape trap:** If your model was trained on batches \`(B, 4)\` or \`(B, 3, 224, 224)\`, add a batch dimension to a single input with \`x.unsqueeze(0)\` before passing it to \`model(...)\`!

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| \`inference_mode()\` can reduce overhead | Measure peak memory and throughput on the same model, inputs and hardware after warm-up. Call \`model.train()\` before resuming training. |
| Evaluation mode makes repeated comparisons easier | Some algorithms remain nondeterministic. Control seeds and check [PyTorch reproducibility guidance](https://docs.pytorch.org/docs/stable/notes/randomness.html). |
| Skipping gradient recording can free space for larger batches | Measure both latency and throughput before choosing a batch size |

**Real-world uses:** REST/gRPC model serving APIs, offline batch scoring pipelines, validation/test evaluation harnesses, and confidence-based human escalation.

---

### 7. Quick Interview & Revision Q&A

:::qa Does calling \`model.eval()\` disable gradient computation?
**No!** \`model.eval()\` only switches layer flags (like Dropout and BatchNorm). Autograd still allocates activation memory unless you wrap the forward pass in \`with torch.no_grad():\` or \`with torch.inference_mode():\`.
:::

:::qa Why does a model with Dropout sometimes get HIGHER validation accuracy than training accuracy?
During training, Dropout randomly turns off neurons (handicapping the network) and training loss is averaged across earlier weaker batches in the epoch. During validation (\`eval()\`), the full un-dropped ensemble of neurons is active.
:::

:::qa When should you prefer \`torch.inference_mode()\` over \`torch.no_grad()\`?
Try \`inference_mode()\` for pure prediction. It removes extra bookkeeping but has stronger restrictions on later gradient use. Benchmark it against \`no_grad()\` for your model.
:::
`,

  "pt-08": `
## Weights and Checkpoints — Complete Guide

A PyTorch \`state_dict()\` maps names to parameters and persistent buffers. Recreate a compatible model and load those values into it. Renaming layers or changing shapes may require a migration. Only load checkpoints from trusted sources.

> [!NOTE]
> Think of \`state_dict()\` as saving only the **learned numbers** in a clean labeled table. When you reload, you construct your Python model class fresh and pour the saved numbers back into it with \`model.load_state_dict(...)\`.

---

### 1. Three Ways to Save in PyTorch Compared

| Method | Code | What It Saves | Verdict |
| --- | --- | --- | --- |
| **Inference Weights (\`state_dict\`)** | \`torch.save(model.state_dict(), "w.pt")\` | Parameters & buffers only | **Best for sharing & deployment** |
| **Full Training Checkpoint** | \`torch.save({"model": ..., "opt": ..., "epoch": ...}, "ckpt.pt")\` | Model + Optimizer + Scheduler + Epoch + Best metric | **Best for resumable training** |
| **Pickling Whole Model** | \`torch.save(model, "full.pt")\` | Code class paths + weights via \`pickle\` | **Avoid!** Breaks whenever you rename/move a file or class |

---

### 2. Safe Loading & Cross-Device Rules

| Parameter / Pattern | What It Does | Why It Matters |
| --- | --- | --- |
| \`weights_only=True\` | Restricts unpickling to a limited set of objects | Reduces risk. Does not establish file provenance or limit all resource use. |
| **\`map_location=device\`** | Remaps CUDA-saved tensors directly onto CPU (or a different GPU index) | Prevents crash when loading a GPU checkpoint on a CPU laptop |
| \`strict=True\` | Requires matching keys | \`strict=False\` tolerates missing or unexpected keys. A matching name with incompatible shape can still fail. |
| **Probe inputs** | Compare evaluation outputs before and after reloading | A useful check on those inputs. Compare stored tensors too if exact restoration matters. |

---

### 3. Worked Checkpoint Dictionary Layout

| Key in \`ckpt\` | Saved Value | Restored With |
| --- | --- | --- |
| \`"epoch"\` | \`12\` | \`start_epoch = ckpt["epoch"] + 1\` |
| \`"best_val_loss"\` | \`0.2145\` | \`best_val = ckpt["best_val_loss"]\` |
| \`"model_state"\` | \`model.state_dict()\` | \`model.load_state_dict(ckpt["model_state"])\` |
| \`"optimizer_state"\` | \`optimizer.state_dict()\` | \`optimizer.load_state_dict(ckpt["optimizer_state"])\` |
| \`"config"\` | \`{"in_dim": 16, "hidden": 32, "classes": 3}\` | \`model = MyNet(**ckpt["config"])\` |

Save the constructor configuration with the weights. Below we use a smaller model and illustrative epoch and loss metadata. The example verifies inference restoration. No training steps have populated optimizer moments.

---

### 4. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import os, tempfile
import torch
import torch.nn as nn

def build_model(in_dim=4, hidden=16, out_dim=2):
    return nn.Sequential(nn.Linear(in_dim, hidden), nn.ReLU(), nn.Linear(hidden, out_dim))

device = torch.device("cpu")
model = build_model().to(device)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3)

x_probe = torch.randn(2, 4, device=device)
model.eval()
with torch.inference_mode():
    before = model(x_probe)

with tempfile.TemporaryDirectory() as tmpdir:
    ckpt_path = os.path.join(tmpdir, "checkpoint.pt")
    torch.save({
        "epoch": 5,
        "best_val_loss": 0.312,
        "config": {"in_dim": 4, "hidden": 16, "out_dim": 2},
        "model_state": model.state_dict(),
        "optimizer_state": optimizer.state_dict(),
    }, ckpt_path)

    # Load the local checkpoint that this example just created.
    ckpt = torch.load(ckpt_path, map_location=device, weights_only=True)
    restored = build_model(**ckpt["config"]).to(device)
    restored.load_state_dict(ckpt["model_state"])
    restored.eval()

    with torch.inference_mode():
        after = restored(x_probe)

    print("Restored epoch:", ckpt["epoch"], "| Close match:", torch.allclose(before, after, atol=1e-6))
# Example Output:
# Restored epoch: 5 | Close match: True
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

# WRONG 1: loading a GPU checkpoint on a CPU machine without map_location -> RuntimeError!
# ckpt = torch.load("gpu_ckpt.pt")

# Do not load a checkpoint from an untrusted source.

# For a trusted tensor checkpoint, choose the target device and restricted loader explicitly.
# state = torch.load("gpu_ckpt.pt", map_location="cpu", weights_only=True)

# ALSO: after loading weights for inference, remember to call model.eval()!
\`\`\`

> [!TIP]
> For sharing plain tensor weights, consider **safetensors**. It avoids pickle execution and supports memory mapping. Actual loading speed and copies depend on storage and device placement. Verify provenance and resource needs.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Separates saved values from a particular Python class path | Rebuild a compatible architecture with matching names and shapes |
| Saving optimizer state can preserve Adam moments | Two full-size moment buffers can roughly triple payload size at the same precision |
| \`map_location\` enables effortless GPU-train -> CPU-serve portability | \`DataParallel\` / \`DDP\` adds a \`"module."\` prefix to keys if saved carelessly (save \`model.module.state_dict()\`) |

**Real-world uses:** Spot-instance fault tolerance, transfer learning (loading backbone weights with \`strict=False\`), and production artifact registries.

---

### 7. Quick Interview & Revision Q&A

:::qa Why does PyTorch recommend saving \`model.state_dict()\` instead of \`torch.save(model, path)\`?
Saving the whole \`model\` uses Python \`pickle\`, which hardcodes module paths and class names—moving or refactoring a single file breaks loading. \`state_dict()\` stores only clean tensor mappings.
:::

:::qa What does \`load_state_dict(..., strict=False)\` return, and when is it useful?
The result names missing and unexpected keys. To replace a classifier with a different shape, remove the old head entries before loading with \`strict=False\`. Check that only intended entries are missing. Shape conflicts on retained keys can still raise an error.
:::

:::qa Why does \`torch.load(..., weights_only=True)\` matter for security?
Since PyTorch 2.6, torch.load defaults to weights_only=True when no pickle_module is provided. This restricts the unpickler and reduces the code-execution risk. It cannot prevent every resource exhaustion or memory error. Load only trusted artifacts. See [serialization notes](https://docs.pytorch.org/docs/2.9/notes/serialization.html).
:::
`,

  "pt-90": `
## Gradient Accumulation Under a Memory Limit — Complete Guide

When your desired **effective batch size** (say \`B_eff = 64\`) triggers \`CUDA out of memory\`, you do **not** have to settle for noisy tiny-batch updates. **Gradient accumulation** splits one large logical batch into \`K\` smaller **micro-batches** (e.g., \`4\` micro-batches of size \`16\`), runs forward + backward on each micro-batch so PyTorch accumulates their gradients in \`.grad\`, and calls \`optimizer.step()\` + \`optimizer.zero_grad()\` only once every \`K\` micro-batches.

> [!NOTE]
> Imagine moving 64 items in four trips of 16. Each trip contributes a quarter of the total. Smaller microbatches can reduce peak activation memory. Batch-dependent layers, random operations and floating-point order can change the update.

---

### 1. Core Math & The Scaling Rule (Critical!)

For K equal-size microbatches and an unweighted mean loss per example, the effective batch size is K times the microbatch size. Dividing each mean by K gives each sample the same weight. For a short group use its actual counts. With sizes 8 and 4, weight the means by 8/12 and 4/12. Equal weights would double the influence of each example in the smaller group.

\`\`\`text
scaled_loss = loss_fn(model(xb), yb) / accum_steps
scaled_loss.backward()
\`\`\`

| Quantity | Formula | Example (\`B_micro=16, K=4\`) |
| --- | --- | --- |
| **Effective Batch Size** | \`B_eff = B_micro × K\` | \`16 × 4 = 64\` |
| **Peak activation memory** | Often scales with micro-batch size at fixed shape | Measure peak usage. Total device memory includes parameters, gradients and workspaces. |
| **Accumulated gradient** | Average the gradients for equal-sized microbatches | Matches the full-batch mean in exact arithmetic when per-example losses and model behavior are independent of grouping |
| **Optimizer Steps / Epoch** | \`ceil(num_micro_batches / K)\` | Same as training with \`B=64\` |

---

### 2. Worked Verification Table (Accumulation vs. Full Batch)

Suppose 4 samples have per-sample gradients \`[2.0, 4.0, 6.0, 8.0]\`:

| Method | Micro-Batch Gradients | Divided by \`K=2\` | Accumulated \`.grad\` | Matches Full Batch? |
| --- | --- | --- | --- | --- |
| **Full Batch (\`B=4\`)** | \`mean([2, 4, 6, 8]) = 5.0\` | — | \`5.0\` | Reference |
| **Accum (\`B_micro=2, K=2\`, scaled)** | MB1: \`3.0\`, MB2: \`7.0\` | \`1.5\` + \`3.5\` | **\`5.0\`** | **Exact match!** |
| **Accum (FORGOT \`/ K\`!)** | MB1: \`3.0\`, MB2: \`7.0\` | (unscaled) | **\`10.0\`** (2× too big!) | **Wrong!** (equivalent to doubling the learning rate only for a plain unmodified SGD update) |

---

### 3. Handling Edge Cases Cleanly

| Edge Case | Problem | Exact Fix |
| --- | --- | --- |
| **Partial windows** | The last group may contain fewer batches or a shorter batch. | Normalize by the number of examples in this update and step at the final batch. |
| **Gradient Clipping** | Clipping after every micro-batch distorts the combined direction | Call \`clip_grad_norm_\` **right before \`optimizer.step()\`**, once per accumulated batch |
| **BatchNorm** | Training statistics depend on the micro-batch and spatial dimensions | Check stability and compare GroupNorm or LayerNorm where appropriate |
| **Logging Loss** | Logging \`scaled_loss.item()\` under-reports loss by \`K×\`! | Log the **unscaled** \`raw_loss.item()\` |

---

### 4. Complete End-to-End Implementation (PyTorch)

\`\`\`python
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset

torch.manual_seed(7)
X = torch.randn(100, 8)
y = (X.sum(dim=1) > 0).long()

# Goal: effective batch size 32, but VRAM only fits micro-batch 8 -> accum_steps = 4
micro_batch_size = 8
accum_steps = 4
loader = DataLoader(TensorDataset(X, y), batch_size=micro_batch_size, shuffle=True)

model = nn.Sequential(nn.Linear(8, 32), nn.LayerNorm(32), nn.ReLU(), nn.Linear(32, 2))
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-2)
loss_fn = nn.CrossEntropyLoss()

model.train()
optimizer.zero_grad(set_to_none=True)
num_batches = len(loader)
updates, total_loss = 0, 0.0

for step, (xb, yb) in enumerate(loader, start=1):
    # Fixed-size loader with no dropped examples. Count the real samples in this window.
    window_start = ((step - 1) // accum_steps) * accum_steps
    window_samples = min(accum_steps * micro_batch_size, len(X) - window_start * micro_batch_size)

    raw_loss = loss_fn(model(xb), yb)
    (raw_loss * (len(xb) / window_samples)).backward()
    total_loss += raw_loss.item() * len(xb)

    if step % accum_steps == 0 or step == num_batches:
        nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
        optimizer.step()
        optimizer.zero_grad(set_to_none=True)
        updates += 1

print(f"Micro-batches: {num_batches} | Optimizer updates: {updates} | Mean loss: {total_loss / len(X):.4f}")
# Example Output:
# Micro-batches: 13 | Optimizer updates: 4 | Mean loss: 0.6721
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG 1: forgetting to divide loss by accum_steps scales gradients up by Kx!
# loss.backward()

# WRONG 2: calling optimizer.zero_grad() inside EVERY micro-batch wipes accumulated grads!

# WRONG 3: dropping the final partial window when len(loader) % accum_steps != 0

# RIGHT: weight by sample count, accumulate, then clip, step and clear gradients.
\`\`\`

> [!TIP]
> Accumulation, mixed precision and activation checkpointing can reduce different parts of peak memory. Measure each change separately. Accumulation alone cannot shrink the model parameters.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Allows larger logical batches when a microbatch fits | Parameter and optimizer storage remain |
| LayerNorm avoids dependence on other examples in the batch | Stochastic layers, cross-sample losses and floating-point ordering can still change updates |
| Zero extra hyperparameters beyond \`accum_steps\` | Slightly slower wall-clock time if \`B_micro\` under-utilizes GPU cores |

**Examples** include fine-tuning under a memory limit and processing high-resolution training images. With 100 examples here, updates use 32, 32, 32 and 4 examples. The final microbatch therefore receives weight \`4/4\`.

---

### 7. Quick Interview & Revision Q&A

:::qa When is dividing each loss by the number of microbatches correct?
For equally sized groups with one unweighted loss per example, the average of means equals the overall mean. Otherwise weight each mean by its share of the examples. For masking or class weights, check the denominator defined by the [loss function](https://docs.pytorch.org/docs/stable/generated/torch.nn.modules.loss.CrossEntropyLoss.html).
:::

:::qa Does gradient accumulation reduce the VRAM needed for model weights and Adam optimizer states?
No. The main savings come from storing fewer activations at once. Measure peak use since later microbatches may keep existing gradients in memory.
:::

:::qa Why can gradient accumulation behave differently from a true large batch when a model uses \`BatchNorm\`?
\`BatchNorm\` computes mean and variance separately on each micro-batch during the forward pass, so micro-batch size \`2\` produces noisy batch statistics even if you accumulate 32 micro-batches. Use \`GroupNorm\` or \`LayerNorm\` instead.
:::
`
});
