window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "modular-gpu",
  order: 8,
  name: "GPU & Inference Systems",
  icon: "🚀",
  category: "Systems & AI",
  roleTags: ["all", "ai", "backend"],
  sourceLabel: "Modular GPU Handbook + Inference Engines",
  sourceUrl: "https://handbook.modular.com/",
  description: "From zero GPU intuition to senior AI systems performance: SMs/Warps/HBM/SRAM, Roofline Model, Tiling/Fusion/FlashAttention, Quantization, vLLM/TensorRT/Triton, and C++17 pybind11.",
  articles: [
    {
      id: "gpu-01-architecture-memory-hierarchy",
      order: 1,
      short: "GPU Architecture & Memory",
      title: "GPU Hardware from Scratch: SMs, Warps, Tensor Cores & Memory Hierarchy",
      level: "Foundation",
      readMin: 15,
      sources: [{ label: "Modular Handbook", url: "https://handbook.modular.com/" }],
      summary: "Beginner-to-advanced guide to how GPUs work: CPU vs GPU, Grids/Blocks/Warps (SIMT), exact Warp Divergence latency, H100 SXM5 memory hierarchy, and Global Memory Coalescing on 32-byte L2 sectors.",
      markdown: `# GPU Hardware from Scratch: SMs, Warps, Tensor Cores & Memory Hierarchy

Some GPU workloads are limited by arithmetic, others by memory bandwidth, latency or scheduling. Profile the workload before choosing an optimization.

> [!NOTE]
> **Mental Model:**
> - A **CPU** is a **Formula 1 Ferrari**: engineered with huge caches and branch predictors to carry 1 passenger (a serial thread) from A to B with minimal latency.
> - A **GPU** is a **fleet of 100 city buses**: each bus has higher latency individually, but together they move **thousands of passengers (matrix weights & tokens) in parallel**!

---

## 1. The GPU Execution Hierarchy (SIMT)

When you launch a GPU kernel over 1,000,000 elements, the hardware schedules work in three nested levels:

\`\`\`text
Grid (entire kernel launch)
 └── Thread Blocks (assigned to 1 Streaming Multiprocessor [SM]; share fast on-chip SRAM)
    └── Warps (32 threads grouped for instruction issue)
           └── Individual Threads (private ultra-fast Registers)
\`\`\`

- **NVIDIA H100 SXM5** packs **132 SMs**, **528 fourth-gen Tensor Cores**, **80 GB HBM3**, and **3,350 GB/s** memory bandwidth (compared to H100 PCIe, which has 114 SMs and ~2,000 GB/s).
- **Warp divergence** can leave some lanes idle while other lanes execute a different branch. A simplified serialized model adds 10 and 100 cycles to get 110. Actual latency depends on scheduling, predication, memory access and other ready work.

---

## 2. The GPU Memory Hierarchy (NVIDIA H100 SXM5)

Memory access costs vary with architecture, contention and cache hits. Treat the following latencies as illustrative orders of magnitude.

| Tier | Scope | Capacity (H100 SXM5) | Latency | Peak Bandwidth |
|---|---|---|---|---|
| **Registers** | 1 Thread | \`256 KB / SM\` | **~1 cycle** | ~20+ TB/s |
| **Shared memory** | Block-local by default | Up to 228 KiB per SM on H100, sharing capacity with L1 | Access depends on bank conflicts | Measure for the kernel |
| **L2 Cache** | Whole GPU | \`50 MB\` | ~200 cycles | ~12 TB/s |
| **Global VRAM (HBM3)** | Whole GPU | \`80 GB\` | **~500 cycles** | **3.35 TB/s** |

---

## 3. Global Memory Coalescing & 32-Byte L2 Sector Waste

For this example count aligned 32-byte sectors touched by one warp load. Assume the first address is sector aligned. Cache hits can reduce traffic reaching HBM.

| Access Pattern (32 threads × 4-byte FP32) | Bytes Needed | 32-Byte Sectors Fetched | Total Bytes Transferred | Efficiency / Waste |
|---|---|---|---|---|
| **Coalesced:** \`arr[tid]\` (contiguous) | \`128 B\` | \`4 sectors\` | \`128 B\` | **100% efficient** (\`0%\` waste) |
| **Strided:** \`arr[tid * 32]\` (128 B stride) | \`128 B\` | \`32 sectors\` (1 per thread) | \`1,024 B\` | **12.5% efficient** (**\`87.5%\` bandwidth wasted!**) |

> [!WARNING]
> **Sector utilization.** If each thread reads four useful bytes from a different 32-byte sector, 87.5% of the fetched bytes go unused by that request. Cache reuse and other bottlenecks determine the actual runtime penalty.

---

## 4. Coalesced vs. Strided Access in OpenAI Triton

Triton assigns program elements to lanes through its compiler. This example varies input stride and leaves stores contiguous. It also changes working set size. Call \`bench_coalescing()\` on a compatible GPU with enough free memory after defining the functions.

\`\`\`python
import torch
import triton
import triton.language as tl

@triton.jit
def copy_kernel(x_ptr, y_ptr, n_elements, stride, BLOCK_SIZE: tl.constexpr):
    pid = tl.program_id(axis=0)
    # Adjacent lanes read adjacent addresses when stride == 1 (Coalesced!)
    offsets = pid * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
    mask = offsets < n_elements
    data = tl.load(x_ptr + offsets * stride, mask=mask)
    tl.store(y_ptr + offsets, data, mask=mask)

def bench_coalescing():
    n = 1 << 22  # 4,194,304 floats (~16 MB)
    x_contig = torch.randn(n, device="cuda", dtype=torch.float32)
    x_strided = torch.randn(n * 32, device="cuda", dtype=torch.float32)
    y = torch.empty(n, device="cuda", dtype=torch.float32)
    grid = lambda meta: (triton.cdiv(n, meta["BLOCK_SIZE"]),)

    ms_coal = triton.testing.do_bench(lambda: copy_kernel[grid](x_contig, y, n, 1, BLOCK_SIZE=1024))
    ms_strd = triton.testing.do_bench(lambda: copy_kernel[grid](x_strided, y, n, 32, BLOCK_SIZE=1024))
    print(f"Coalesced (stride=1):  {ms_coal:.3f} ms")
    print(f"Strided   (stride=32): {ms_strd:.3f} ms  ({ms_strd / ms_coal:.1f}x slower!)")
# Expected Output (illustrative on H100 SXM5):
# Coalesced (stride=1):  0.015 ms
# Strided   (stride=32): 0.098 ms  (6.5x slower!)
\`\`\`

---

## 5. Pros & Cons of GPU SIMT Execution

| Advantages | Limitations |
|---|---|
| High throughput on parallel arithmetic | Divergent paths can leave lanes inactive |
| High aggregate bandwidth | Small serial tasks may underuse hardware |
| Hardware Tensor Cores accelerate FP16/BF16/FP8 matrix multiply | Requires careful coalescing and SRAM reuse to avoid HBM stalls |

---

## 6. Quick Interview & Revision Q&A

:::qa What is a Shared Memory Bank Conflict and how do you fix it?
On-chip SRAM is divided into 32 parallel 4-byte memory banks. If multiple threads in a warp access *different* addresses that map to the *same* bank simultaneously, the hardware serializes those accesses. The classic fix is **padding 2D SRAM tile rows by +1 element** (e.g., \`tile[32][33]\` instead of \`tile[32][32]\`) so column reads hit 32 distinct banks.
:::

:::qa Why does strided FP32 access (\`arr[tid * 32]\`) waste 87.5% of memory bandwidth instead of 97%?
Modern NVIDIA L2/HBM controllers fetch memory in **32-byte sectors** (not 128-byte minimum transactions). Each thread uses 4 bytes out of a 32-byte sector, leaving \`28 / 32 = 87.5%\` of transferred bytes unused.
:::

:::qa Why can divergent branches reduce throughput?
Different subsets of a warp may execute different instructions. Masked lanes do no useful work on that path. Profile the generated code before predicting wall-clock latency.
:::`,
    },
    {
      id: "gpu-02-roofline-model",
      order: 2,
      short: "The Roofline Model",
      title: "The Roofline Model: Compute-Bound vs. Memory-Bandwidth-Bound (With Real Math)",
      level: "Intermediate",
      readMin: 15,
      sources: [{ label: "Modular Handbook", url: "https://handbook.modular.com/" }],
      summary: "Intuitive chef/pantry analogy for the Roofline Model, exact Arithmetic Intensity & Ridge Point math on H100 SXM5 vs L4, why batch=1 LLM decode is memory-bound (Llama-3 8B FP16 & 70B INT4/TP=2), and accurate CUDA benchmarking.",
      markdown: `# The Roofline Model: Compute-Bound vs. Memory-Bandwidth-Bound

Before rewriting a single line of CUDA or Triton, every AI systems engineer asks one question: **"Is this kernel limited by math speed (Compute-Bound) or by memory speed (Memory-Bandwidth-Bound)?"** The **Roofline Model** answers that question in three equations.

> [!NOTE]
> **Mental Model:** Imagine a super-fast chef (**Tensor Cores**) who can chop **100 vegetables/second**, and a runner (**HBM Memory Bus**) who can carry only **1 vegetable/second** from the pantry:
> - **Memory-Bandwidth-Bound** (e.g., ReLU, LayerNorm, Batch=1 LLM Decode): 1 chop per vegetable—buying a 2× faster chef does **nothing**; you need to move fewer bytes!
> - **Compute-Bound** (e.g., Large-Batch GEMM, LLM Prefill): 500 chops per vegetable—the chef is maxed out; Tensor Cores and lower-precision math (FP8) speed you up!

---

## 1. The 3 Core Roofline Formulas

\`\`\`text
1. Arithmetic intensity = FLOPs / bytes read from and written to the chosen memory level
2. Ridge Point (I*)         = Peak Compute (P_peak) / Peak Bandwidth (B_peak)
3. Attainable Performance   <= min( P_peak,   B_peak × I )
\`\`\`

Below the ridge point, the bandwidth ceiling is lower. Above it, compute is the lower ceiling. These bounds do not identify the actual bottleneck. Poor occupancy, latency and instruction dependencies can keep performance below both.

---

## 2. Hardware Roofline Comparison: NVIDIA H100 SXM5 vs. NVIDIA L4

| Specification | NVIDIA H100 SXM5 (80 GB) | NVIDIA L4 (24 GB) | Engineering Takeaway |
|---|---|---|---|
| **FP16 Dense Tensor Compute (\`P_peak\`)** | \`989 TFLOPs/s\` | \`121 TFLOPs/s\` | H100 has ~8.2× higher compute |
| **Memory Bandwidth (\`B_peak\`)** | \`3,350 GB/s\` (HBM3) | \`300 GB/s\` (GDDR6) | H100 has ~11.2× higher bandwidth |
| **VRAM Capacity** | \`80 GB\` | \`24 GB\` | L4 fits 8B FP16 or 14B INT4 |
| **Dense FP16 ridge point** | About 295 FLOPs/byte | About 403 FLOPs/byte | Reuse raises intensity. These compute rates exclude structured sparsity acceleration |
| **Ideal Workload** | 70B+ LLMs, high-concurrency serving, training | Cost-efficient 8B LLMs, rerankers, embeddings, CV | Match model size & QPS to hardware |

---

## 3. Estimating a batch-one decode ceiling

Consider just the dense matrix weights for a single-token decode step at batch size one. Assume a streaming read per weight, no cache reuse across steps and two floating-point operations per multiply-add. FP16 then gives about one FLOP per byte. Attention, KV traffic, activation reads, quantization metadata and sparse routing change the estimate.

### Worked Single-GPU vs. Multi-GPU Decode Ceilings (H100 SXM5, \`3,350 GB/s\`)

| Model & Precision | Weight Size | Fits on 1× H100 (80 GB)? | Arithmetic Intensity (\`B=1\`) | Theoretical Decode Ceiling |
|---|---|---|---|---|
| **Llama-3 8B (FP16)** | \`16 GB\` | Yes (\`64 GB\` before overhead and KV cache) | \`1.0 FLOP/Byte\` | \`3,350 / 16 ≈ 209 tok/s\` |
| **Llama-3 70B (INT4)** | \`~35 GB\` | Yes (\`45 GB\` before overhead and KV cache) | \`~4.0 FLOPs/Byte\` | \`3,350 / 35 ≈ 95.7 tok/s\` |
| **Llama-3 70B (FP16)** | \`140 GB\` | **NO!** Exceeds 80 GB VRAM! | \`1.0 FLOP/Byte\` | **Requires ≥ 2× H100 (TP=2):** \`(2 × 3,350) / 140 ≈ 47.9 tok/s\` (before NVLink All-Reduce) |

> [!WARNING]
> **VRAM Sanity Check:** Never quote a single-GPU H100 speed for **Llama-3 70B in FP16**—140 GB of weights physically cannot fit into 80 GB of HBM3! To run 70B on a single H100, quantize weights to **INT4 (~35 GB)**; to serve 70B in FP16/BF16, shard across **at least 2× H100 with Tensor Parallelism (\`TP=2\`)** (or 4× H100 for generous KV-Cache).

### The 2 Roofline Levers for LLM Serving
1. Quantized weights reduce ideal payload size. Metadata and dequantization affect actual speed.
2. Batched work can reuse weights across sequences. Perfect reuse across 64 sequences raises the weight-only intensity by 64, while activations and KV traffic still grow.

---

## 4. Accurate GPU Benchmarking in PyTorch

CUDA kernel launches are **asynchronous**—Python queues the kernel on the GPU and returns in microseconds before the GPU even starts executing. Always synchronize before reading the clock!

\`\`\`python
import time
import torch

def benchmark_cuda(fn, warmup: int = 10, runs: int = 100) -> float:
    if runs <= 0 or warmup < 0:
        raise ValueError("Use positive runs and nonnegative warmup")
    for _ in range(warmup):
        fn()
    torch.cuda.synchronize()  # Wait for warmup kernels to finish
    t0 = time.perf_counter()
    for _ in range(runs):
        fn()
    torch.cuda.synchronize()  # CRITICAL: wait for all GPU work to complete
    ms = (time.perf_counter() - t0) * 1000.0 / runs
    print(f"{ms:.3f} ms/iter ({1000.0 / ms:.1f} iter/s)")
    return ms

# Example: Compare memory-bound element-wise op vs compute-bound large GEMM
# x = torch.randn(4096, 4096, device="cuda", dtype=torch.float16)
# benchmark_cuda(lambda: torch.relu(x))   # Memory-bandwidth-bound
# benchmark_cuda(lambda: x @ x)           # Compute-bound
# Expected Output (illustrative on H100 SXM5):
# 0.024 ms/iter (41666.7 iter/s)
# 0.145 ms/iter (6896.6 iter/s)
\`\`\`

---

## 5. Quick Interview & Revision Q&A

:::qa Why can prefill and single-sequence decode face different ceilings?
Prompt processing can reuse each loaded weight across many positions. A single new token offers less reuse. Short prompts, long cached sequences and larger batches can change the balance.
:::

:::qa How can torch.compile reduce memory traffic?
Compiler fusion can keep intermediate values in registers instead of writing them to global memory between kernels. Reductions, unsupported operations and graph breaks can limit fusion. Inspect the profile after compilation and warmup.
:::

:::qa If you forget \`torch.cuda.synchronize()\` in a benchmark loop, what happens to your timing?
A host timer can stop before GPU work finishes. It may include launch and queueing time while missing device execution. Synchronize the device doing the work at measurement boundaries or use CUDA events.
:::`,
    },
    {
      id: "gpu-03-kernel-opt-flashattention-quant",
      order: 3,
      short: "Fusion, FlashAttention & Quantization",
      title: "Kernel Optimization: SRAM Tiling, Operator Fusion, FlashAttention & Quantization",
      level: "Senior",
      readMin: 15,
      sources: [{ label: "Modular Handbook", url: "https://handbook.modular.com/" }],
      summary: "How SRAM Tiling cuts GEMM HBM reads by 64x, Operator Fusion in Triton/torch.compile, FlashAttention's Online Softmax equations, and FP8/AWQ/GGUF quantization.",
      markdown: `# Kernel Optimization: Tiling, Operator Fusion, FlashAttention & Quantization

Tiling, fusion and quantization can reduce memory traffic. Each changes resource usage and can introduce new costs. Profile the workload before and after each change.

> [!NOTE]
> **Golden Rule of GPU Optimization:** Compute is cheap (~1,000 TFLOPs/s on H100 SXM5); moving bytes to and from HBM is expensive (3.35 TB/s). Keep intermediate tensors inside **on-chip Registers and SRAM (~19 TB/s)** for as long as possible!

---

## 1. SRAM Tiling (Matrix Multiplication)

One tile update reads \`Bm × Bk + Bk × Bn\` input elements and performs about \`2 × Bm × Bn × Bk\` FLOPs. Ignoring output traffic, a square 32 × 32 output tile therefore performs 32 FLOPs per input element. Reuse depends on the output tile dimensions and caching.

---

## 2. Operator Fusion (Eliminating Intermediate HBM Round-Trips)

Consider a common Transformer block epilogue: \`y = gelu(x + bias) + residual\`.
- Three separate kernels can write and reread two full intermediate tensors. Count bias and residual reads separately.
- One fused kernel may avoid these four intermediate transfers. The Triton sketch assumes contiguous FP16 matrices and one bias per column. Launch one program per row with a supported power-of-two block covering every column.

\`\`\`python
import torch
import triton
import triton.language as tl

@triton.jit
def fused_bias_gelu_residual_kernel(
    x_ptr, bias_ptr, res_ptr, out_ptr, n_cols, BLOCK_SIZE: tl.constexpr
):
    row = tl.program_id(0)
    cols = tl.arange(0, BLOCK_SIZE)
    mask = cols < n_cols
    idx = row * n_cols + cols

    # Single HBM load per tensor -> all math stays in registers!
    x = tl.load(x_ptr + idx, mask=mask, other=0.0).to(tl.float32)
    b = tl.load(bias_ptr + cols, mask=mask, other=0.0).to(tl.float32)
    r = tl.load(res_ptr + idx, mask=mask, other=0.0).to(tl.float32)

    z = x + b
    # Fast tanh GELU approximation fused with residual add
    gelu = 0.5 * z * (1.0 + tl.extra.cuda.libdevice.tanh(0.79788456 * (z + 0.044715 * z * z * z)))
    tl.store(out_ptr + idx, gelu + r, mask=mask)

# A compiler alternative. Check numerical tolerance and actual fusion.
@torch.compile
def fused_epilogue(x: torch.Tensor, bias: torch.Tensor, residual: torch.Tensor) -> torch.Tensor:
    return torch.nn.functional.gelu(x + bias, approximate="tanh") + residual
\`\`\`

---

## 3. FlashAttention & Online Softmax Equations

A straightforward attention implementation may store both scores and probabilities. Two 32,768 × 32,768 FP16 arrays require \`2 × 32768² × 2 = 4,294,967,296 bytes\`, exactly 4 GiB per head.

**FlashAttention** tiles \`Q, K, V\` into SRAM so the \`N × N\` attention matrix **never materializes in HBM**. To compute exact Softmax one tile at a time without seeing the whole row first, it uses **Online Softmax**:

\`\`\`text
Start m_old at negative infinity, l_old and normalized O_old at zero. Skip fully masked blocks for each row and define an explicit output for a row with no valid keys.

1. New running row max:    m_new = max( m_old,  rowmax(S_blk) )
2. Tile unnormalized P:    P_blk = exp( S_blk - m_new )
3. Rescaled denominator:   l_new = exp(m_old - m_new) × l_old  +  rowsum(P_blk)
4. Rescaled output accum:  O_new = ( exp(m_old - m_new) × l_old × O_old  +  P_blk · V_blk ) / l_new
\`\`\`

- **Exactness.** FlashAttention computes the same mathematical attention operation. Floating-point reduction order can produce small numerical differences.
- **Memory.** For a fixed head dimension, tiled computation avoids storing the full quadratic attention score matrix in device memory. Dense attention still performs quadratic work in sequence length.
- **Speed.** Fewer transfers between device memory and on-chip storage can save time. Compare implementations at the same sequence length, precision, batch size and device.

---

## 4. Quantization Cheat Sheet (FP32 → BF16 → FP8 → INT4)

| Format | Bytes / Param | Dynamic Range & Stability | Best Use Case |
|---|---|---|---|
| **BF16** | \`2 B\` | An eight-bit exponent gives a range similar to FP32. Overflow remains possible and precision is lower. | Mixed-precision training on supported devices |
| **FP8** | \`1 B\` | E4M3 and E5M2 trade precision for range and require suitable scaling | Validate accuracy and throughput with supported kernels |
| **INT8** | \`1 B\` | Static and dynamic quantization choose scales differently | Check the effects of outliers on representative data |
| **INT4** | \`0.5 B\` packed, before metadata | Scales and other metadata add storage | 70 billion four-bit weights take 35 GB before overhead, activations and the key–value cache |

> [!TIP]
> W4A16 uses four-bit weights and 16-bit activations. W8A8 uses eight bits for both. Format, scaling, kernel support and workload determine throughput and accuracy.

---

## 5. Quick Interview & Revision Q&A

:::qa Why does BF16 rarely suffer from NaN/Inf overflow during training compared to FP16?
A wider exponent gives BF16 more range than FP16. Loss scaling helps preserve small FP16 gradients that would underflow. Excessive scaling can cause overflow. Neither format prevents invalid arithmetic.
:::

:::qa How does FlashAttention compute exact Softmax without storing the full \`N × N\` score matrix in HBM?
Using **Online Softmax**: as each \`K, V\` block is streamed into SRAM, FlashAttention tracks a running row maximum \`m\` and denominator \`l\`, rescaling previous partial sums by \`exp(m_old - m_new)\` whenever a larger score appears.
:::

:::qa Why does AWQ (Activation-Aware Weight Quantization) preserve accuracy better than naive round-to-nearest INT4?
AWQ uses activation statistics to identify salient channels and rescales weights with compensating activation scaling before low-bit quantization. Compare quality on held-out tasks and measure actual kernel latency.
:::`,
    },
    {
      id: "gpu-04-serving-vllm-trt-cpp",
      order: 4,
      short: "vLLM, TensorRT, Triton & C++",
      title: "Production Inference Serving: vLLM, TensorRT, Triton, DeepStream & C++17",
      level: "Senior",
      readMin: 15,
      sources: [{ label: "Modular Handbook", url: "https://handbook.modular.com/" }],
      summary: "Compare PagedAttention, continuous batching, prefix caching and speculative decoding against your workload. Explore vLLM configuration, TensorRT, Triton and C++17 integration.",
      markdown: `# Production Inference Serving: vLLM, TensorRT, Triton & C++17 Acceleration

A synchronous generation call inside an asynchronous request handler can block other requests. A second constraint is memory. The attention key and value cache grows as sequences get longer. Reserving every request’s maximum length up front can leave much of that reservation unused. The fraction of the **cache** wasted is different from the fraction of **all GPU memory** wasted.

Compare a simple service with a dedicated inference engine using the same model, GPU, prompt lengths and output lengths. Record completed requests per second at the same latency target. The [PagedAttention paper](https://arxiv.org/abs/2309.06180) reported 2–4× higher throughput in its comparisons. Your result depends on workload and baseline.

> [!NOTE]
> **Serving Rule of Thumb:** Serve open-weight LLMs with **vLLM or SGLang**; serve computer vision, audio, and classical deep learning models with **NVIDIA TensorRT, ONNX Runtime, or Triton Inference Server**.

---

## 1. Four ways to improve serving throughput

| Optimization | Problem Solved | Production Impact |
|---|---|---|
| **1. PagedAttention** | Reserving a full sequence buffer ties up unused capacity | Allocate cache blocks as the sequence grows. More active sequences may fit if cache memory was limiting concurrency. |
| **2. Continuous batching** | Short requests can finish while the rest of a batch is still decoding | Reclaim finished slots and admit waiting work between iterations when resources allow. |
| **3. Prefix caching** | Repeated prefixes need the same computation | Reuse eligible cached blocks. Measure the cache hit rate and time to first token under your actual traffic. |
| **4. Speculative decoding** | Generating a token at a time can underuse the hardware | A draft model proposes tokens and the target verifies them together. High acceptance can save time. Low acceptance can make verification cost more than it saves. |

### Local serving example

Use a compatible vLLM release, approved model access and sufficient memory for startup and cache. The command binds to loopback for a local test. Check FP8 support for your runtime and GPU.
\`\`\`bash
# Launch Llama-3 70B FP8 across 2x H100 GPUs with Prefix Caching & OpenAI-compatible API
vllm serve meta-llama/Llama-3.1-70B-Instruct --host 127.0.0.1 \\
  --tensor-parallel-size 2 \\
  --quantization fp8 \\
  --max-model-len 16384 \\
  --gpu-memory-utilization 0.90 \\
  --enable-prefix-caching \\
  --port 8000

# Smoke-test the OpenAI-compatible endpoint
curl http://localhost:8000/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"meta-llama/Llama-3.1-70B-Instruct","messages":[{"role":"user","content":"Explain PagedAttention in one sentence."}],"max_tokens":64}'
\`\`\`

---

## 2. Production Inference Engine Selector

| Engine | Best Workload | Key Strength |
|---|---|---|
| **vLLM / SGLang** | Open-weight LLMs (Llama, Qwen, DeepSeek) | PagedAttention, Continuous Batching, Prefix Caching, OpenAI API |
| **NVIDIA TensorRT** | Vision, Audio, Rerankers on NVIDIA GPUs | Layer fusion + FP16/INT8 auto-tuning (\`.engine\` is GPU-architecture specific) |
| **ONNX Runtime** | Portable CPU / CUDA / DirectML / Edge | One \`.onnx\` artifact runs across diverse hardware via Execution Providers |
| **NVIDIA Triton** | Multi-model enterprise serving | Dynamic batching, model versioning, gRPC/HTTP, Prometheus metrics |
| **NVIDIA DeepStream** | Video analytics | Pipeline components for decode, batching and inference. Measure sustainable streams on target hardware |

---

## 3. Accelerating Hot Python Loops with C++17 & \`pybind11\`

Profile CPU preprocessing before introducing native code. A scalar Python-to-C++ call has conversion overhead. Batch many boxes in one call to amortize that cost. The scalar example teaches the binding interface.

\`\`\`cpp
// fast_ops.cpp — assume finite coordinates with ordered corners
#include <pybind11/pybind11.h>
#include <algorithm>

float box_iou(float ax1, float ay1, float ax2, float ay2,
              float bx1, float by1, float bx2, float by2) {
    float ix1 = std::max(ax1, bx1), iy1 = std::max(ay1, by1);
    float ix2 = std::min(ax2, bx2), iy2 = std::min(ay2, by2);
    float inter = std::max(0.0f, ix2 - ix1) * std::max(0.0f, iy2 - iy1);
    float denom = (ax2 - ax1) * (ay2 - ay1) + (bx2 - bx1) * (by2 - by1) - inter;
    return denom > 0.0f ? inter / denom : 0.0f;
}

PYBIND11_MODULE(fast_ops, m) {
    m.def("box_iou", &box_iou, "Fast C++17 Box IoU");
}
\`\`\`

### Compiling & Calling from Python
\`\`\`bash
# Example Linux build. Use matching Python development headers and interpreter.
python3 -m pip install pybind11
c++ -O3 -Wall -shared -std=c++17 -fPIC $(python3 -m pybind11 --includes) \\
  fast_ops.cpp -o fast_ops$(python3-config --extension-suffix)

# Verify from Python
python3 -c "import fast_ops; print(round(fast_ops.box_iou(0, 0, 10, 10, 5, 5, 15, 15), 4))"
# Expected Output:
# 0.1429
\`\`\`

> [!TIP]
> pybind11 holds the GIL by default. For long native operations that never touch Python objects, a \`pybind11::call_guard<pybind11::gil_scoped_release>()\` may help. Protect shared buffers independently. For this scalar operation release overhead can dominate.

---

## 4. Quick Interview & Revision Q&A

:::qa When deploying a model across 4× H100 GPUs, when should you use Tensor Parallelism (\`TP=4\`) vs. 4 independent Data-Parallel Replicas?
Tensor parallelism can distribute a model that exceeds one GPU’s memory. Replicas can serve independent requests when each device holds the full model and its cache. Compare latency and throughput with the target interconnect and load.
:::

:::qa Why is Speculative Decoding mathematically lossless even though it uses a weaker 1B draft model?
For a proposal from q and target p, accept with probability \`min(1,p(token)/q(token))\`. On rejection sample from the normalized positive part of \`p−q\` and discard later proposals. This correction recovers the target distribution. Simply sampling p after rejection can bias the result.
:::

:::qa Why can't you build a TensorRT \`.engine\` file on an NVIDIA T4 in CI and deploy it onto an H100 in production?
By default a serialized engine depends on the target environment. Check platform, TensorRT version and GPU compatibility. Explicit hardware compatibility modes can broaden support on eligible devices. Validate on the deployment hardware.
:::`,
    }
  ]
});
