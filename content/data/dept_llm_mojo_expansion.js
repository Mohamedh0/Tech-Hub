window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "llm-mojo-expansion",
  order: 16,
  name: "Advanced LLMs & Mojo Systems",
  icon: "⚡",
  category: "LLM & Systems",
  roleTags: ["all", "ai", "backend"],
  sourceLabel: "Modular Mojo Docs, Hugging Face & LLM Papers",
  sourceUrl: "https://handbook.modular.com/",
  description: "Decoding & Speculative Decoding, Multimodal VLMs, LLM Benchmarking & Hallucination Mitigation, and Modular Mojo Systems Programming (Ownership, Structs & SIMD).",
  articles: [
    {
      id: "llm-exp-01-decoding-speculative",
      order: 1,
      short: "Decoding & Speculative Decoding",
      title: "LLM Decoding Internals: Beam Search, Top-p/Min-p & Speculative Decoding Math",
      level: "Senior",
      readMin: 14,
      sources: [{ label: "Hugging Face Generation Docs", url: "https://huggingface.co/docs/transformers/generation_strategies" }],
      summary: "Compare greedy search, beam search, top-k, top-p, min-p and repetition penalties. Learn when speculative decoding and Medusa can improve latency.",
      markdown: `# LLM Decoding Internals & Speculative Decoding

> [!NOTE]
> Decoding turns scores for possible next tokens into text. Speculative decoding uses draft proposals so the target can check several tokens in one pass. An exact sampling algorithm preserves the target distribution through acceptance and correction. Its speed depends on hardware and workload.

---

## 1. Comparing Decoding Strategies & Repetition Penalty

| Strategy | How It Picks Next Token | Best Used For | Failure Mode |
| --- | --- | --- | --- |
| **Greedy** | Choose the highest score directly. Some APIs use temperature zero as shorthand | Repeatable selection given fixed scores and tie rules | Can repeat phrases |
| **Beam Search** | Tracks top-\`B\` highest-probability sequences jointly | Translation, Whisper ASR transcription | Generic/bland outputs in open-ended chat |
| **Top-k Sampling** | Samples only from top \`k\` tokens (e.g. \`k=40\`) | Balanced generation | Too narrow on flat distributions; noisy on sharp ones |
| **Top-p (Nucleus)** | Smallest token set whose cumulative prob \`>= p\` (e.g. \`0.9\`) | General chat & reasoning | Tail noise when \`T > 1.0\` |
| **Min-p** | Keep probabilities at least a fraction of the maximum | Adjust candidate count to the distribution | A strong cutoff can suppress useful alternatives |

### Repetition Penalty (Keskar et al. / Hugging Face \`repetition_penalty = θ > 1.0\`)

To prevent loops without distorting unseen tokens, **Repetition Penalty** rescales the raw logit \`z_i\` of every token \`i\` that has already appeared in the context—handling positive and negative logits carefully so both are pushed *downward*:

\`\`\`text
z'_i = z_i / θ   if z_i > 0     (shrinks positive logit toward 0)
z'_i = z_i · θ   if z_i < 0     (pushes negative logit further negative)
\`\`\`

> [!TIP]
> A strong repetition penalty can suppress required syntax. Compare generated examples with and without the penalty. Unseen logits are unchanged but their normalized probabilities can change.

---

## 2. When speculative decoding and Medusa reduce latency

On a bandwidth-limited GPU, reading the model weights can dominate the time for one decoding step. Checking several candidates together can reuse those weights. Measure draft time, verification time and accepted tokens per step. With low acceptance the extra work can increase latency.

\`\`\`mermaid
flowchart LR
    CTX["Prefix Context"] --> DRAFT["1. Fast Draft Model (1B)<br/>Autoregressively drafts K tokens<br/>[t1, t2, ..., tK]"]
    DRAFT --> TARGET["2. Target Model (70B)<br/>ONE parallel forward pass<br/>scores all K + 1 positions"]
    TARGET --> VERIFY["3. Rejection Sampling<br/>Accept t_i if u <= P_t / P_d"]
    VERIFY -->|"All K accepted!"| BONUS["Emit K draft tokens +<br/>1 FREE Bonus Token (K+1)!"]
    VERIFY -->|"Reject at step j"| RESAMPLE["Emit j-1 accepted tokens +<br/>1 resampled token from<br/>norm(max(0, P_t - P_d))"]
\`\`\`

- **The Free Bonus Token (\`K + 1\`):** Because the Target Model evaluates \`[prefix, t1, ..., tK]\` in one parallel pass, its final position also produces the exact target distribution for position \`K + 1\`. When all \`K\` draft tokens are accepted, you sample **1 free bonus token**—yielding up to **\`K + 1\` tokens** per single Target forward pass!
- Medusa adds prediction heads and verifies candidate branches. EAGLE uses an additional feature prediction module. Exact distribution preservation depends on the verification rule.

---

## 3. Worked Rejection-Sampling Numerical Example

Suppose \`K = 3\` draft tokens \`[t₁, t₂, t₃]\` are proposed with uniform draws \`u ~ Uniform(0, 1)\`:

| Step | Draft Token | \`P_draft(t)\` | \`P_target(t)\` | Accept Prob \`min(1, P_t/P_d)\` | Random \`u\` | Outcome |
| --- | --- | --- | --- | --- | --- | --- |
| \`1\` | \`"def"\` | \`0.80\` | \`0.90\` | \`min(1, 1.125) = 1.00\` | \`0.73\` | **ACCEPT** (\`0.73 <= 1.00\`) |
| \`2\` | \`" calc"\` | \`0.60\` | \`0.30\` | \`min(1, 0.500) = 0.50\` | \`0.62\` | **REJECT** (\`0.62 > 0.50\`) → Resample! |
| \`3\` | \`"(x)"\` | \`0.70\` | \`0.65\` | *(discarded)* | — | Discarded after step 2 rejection |

At Step 2, we resample from \`P_res(w) = norm(max(0, P_target(w) - P_draft(w)))\`. Even with a rejection, we still emitted **2 exact tokens** (\`"def"\` + resampled step-2 token) in 1 Target pass!

### Runnable Rejection-Sampling Verification in Python

\`\`\`python
import numpy as np

def speculative_step(p_draft: np.ndarray, p_target: np.ndarray, rng: np.random.Generator) -> tuple[int, bool]:
    """Verify 1 draft token; returns (final_token_id, was_accepted)."""
    p_draft, p_target = (np.asarray(p, dtype=float) for p in (p_draft, p_target))
    if p_target.shape != p_draft.shape or any(p.ndim != 1 or not np.all(np.isfinite(p)) or np.any(p < 0) or abs(p.sum()-1) > 1e-10 for p in (p_draft, p_target)):
        raise ValueError("Expected matching probability vectors")
    draft_tok = int(rng.choice(len(p_draft), p=p_draft))
    accept_prob = min(1.0, p_target[draft_tok] / p_draft[draft_tok])
    if rng.random() < accept_prob:
        return draft_tok, True
    # Resample from adjusted residual distribution norm(max(0, P_target - P_draft))
    residual = np.maximum(0.0, p_target - p_draft)
    residual /= residual.sum()
    return int(rng.choice(len(p_target), p=residual)), False

rng = np.random.default_rng(42)
p_draft = np.array([0.60, 0.25, 0.15])
p_target = np.array([0.30, 0.55, 0.15])

counts = np.zeros(3, dtype=int)
accepted = 0
N = 50_000
for _ in range(N):
    tok, ok = speculative_step(p_draft, p_target, rng)
    counts[tok] += 1
    accepted += int(ok)

print("Target distribution:   ", np.round(p_target, 3))
print("Empirical speculative: ", np.round(counts / N, 3))
print(f"Draft acceptance rate:  {accepted / N:.3f}")
# Example Output:
# Target distribution:    [0.3  0.55 0.15]
# Empirical speculative:  [0.297 0.554 0.149]
# Draft acceptance rate:  0.699
\`\`\`

---

## 4. Advantages & Limitations: Speculative Decoding & Medusa

| Advantages | Limitations |
| --- | --- |
| **Mathematically lossless** (identical distribution to target model) | Speedup drops at **high batch sizes** (GPU becomes compute-bound, no free FLOPs!) |
| High acceptance can reduce time per output token (TPOT) | In the basic shared-vocabulary approach the draft and target use compatible token IDs. Measure the cost of any extra model. |
| Proposals can reuse target representations | Extra heads or predictive modules need training |

---

## 5. Check Your Understanding (Interview Q&A)

:::qa When can speculative decoding help?
A draft that predicts common syntax or copied passages well may save target passes. For the one-step example, the shared probability mass is 0.30 + 0.25 + 0.15 = 0.70, so about 70% of proposals should pass.
:::

:::qa Why can Speculative Decoding yield up to \`K + 1\` tokens in a single Target Model pass when only \`K\` tokens were drafted?
Passing \`[prefix, t₁, ..., t_K]\` through the Target Model produces next-token logits for every position—including position \`K + 1\`. When all \`K\` drafted tokens are accepted, the model samples one extra **bonus token** directly from those \`K + 1\` logits at zero extra forward-pass cost.
:::

:::qa How can larger batches affect speedup?
Larger batches can use available compute more fully. Extra verification may then outweigh the saved passes. Benchmark across concurrency levels and sequence lengths.
:::`,
    },
    {
      id: "llm-exp-02-multimodal-vlms",
      order: 2,
      short: "Multimodal LLMs & VLMs",
      title: "Multimodal LLMs & Vision-Language Models (ViT, Projectors, AnyRes & Video)",
      level: "Senior",
      readMin: 14,
      sources: [{ label: "Hugging Face VLM Docs", url: "https://huggingface.co/tasks/image-text-to-text" }],
      summary: "How Vision-Language Models (LLaVA, Qwen2.5-VL, Gemini, GPT-4o) fuse vision and text: SigLIP/CLIP vision towers, MLP projectors vs Cross-Attention, AnyRes dynamic high-res tiling, and visual token budgets.",
      markdown: `# Multimodal LLMs & Vision-Language Models (VLMs)

> [!NOTE]
> **Core Engineering Insight:** Most modern VLMs (LLaVA, Qwen2.5-VL, InternVL) do **not** invent a brand-new architecture—they bolt a pretrained **Vision Encoder** (SigLIP / ViT / NaViT) onto a pretrained **Decoder LLM** via a lightweight **Projector**, turning image patches into tokens inside the LLM's context window.

---

## 1. End-to-End VLM Pipeline

\`\`\`mermaid
flowchart LR
    IMG["Image / PDF / Video"] --> VE["1. Vision Encoder<br/>(SigLIP / ViT / NaViT)"]
    VE -->|"Visual Patch Tokens"| PROJ["2. Multimodal Connector<br/>(MLP / Resampler / Cross-Attn)"]
    TXT["User Text Prompt"] --> EMB["Text Token Embeddings"]
    PROJ --> LLM["3. Decoder LLM<br/>(Joint Self-Attention)"]
    EMB --> LLM
    LLM --> OUT["Grounded Text / JSON / BBoxes"]
\`\`\`

1. An encoder divides an image into patches. This worked example uses 14 pixels per side. The patch size depends on the model.
2. A fixed resize may hide small text. Some systems use tiles plus an overview. Others resize dynamically within pixel and grid constraints.
3. Merging complete 2 × 2 blocks reduces the visual count N to N/4. The visual-only attention matrix has 1/16 as many entries. For T text tokens compare \`(T + N/4)²\` with \`(T + N)²\`. The whole system saves less and OCR can suffer.

---

## 2. Multimodal Connectors Compared (MLP vs. Perceiver Resampler vs. Cross-Attention)

| Connector Type | How It Fuses Vision + Text | Visual Tokens Sent to LLM | Notable Models | Best For |
| --- | --- | --- | --- | --- |
| **2-Layer MLP Projector** | Projects every patch (or 2×2 merged patch) directly into LLM embedding dim | Variable (\`256 – 2,000+\` per image) | **LLaVA-1.5/NeXT, Qwen2.5-VL, InternVL** | OCR, charts, fine-grained bounding-box grounding |
| **Perceiver Resampler / Q-Former** | Fixed \`M\` learnable queries cross-attend to visual patches to compress them | Fixed small budget (e.g. \`64 – 128\`) | **BLIP-2, InstructBLIP, Flamingo** | Fixed-cost multi-image / video captioning (loses tiny OCR detail) |
| **Gated cross-attention** | Text positions attend to separate visual features | Visual memory outside the text sequence | Flamingo | Adds cross-attention computation |

---

## 3. Video VLMs: Handling Temporal Explosion

A minute at 30 FPS has 1,800 frames. At 576 tokens each, that is 1,036,800 visual tokens before compression. Possible strategies include the following.
- **Temporal pooling** combines neighboring frames. It can reduce memory at the cost of brief events.
- **3D M-RoPE (Multimodal Rotary Position Embedding — Qwen2.5-VL):** Splits RoPE dimensions into three explicit axes—\`(temporal, height, width)\`—so the LLM natively understands both *where* an object is in a frame and *when* it moves across timestamps.
- **SlowFast Dual-Pathway Sampling:** Feeds a **Slow pathway** (low FPS like 0.5 FPS, high resolution for reading signs/details) alongside a **Fast pathway** (higher FPS like 2–4 FPS, heavily downsampled/pooled tokens to capture rapid motion).

---

## 4. Visual token budget calculator

The estimator pads partial grids, counts only complete sampled frames and omits model-specific separators, resizing and special tokens. Check the actual processor before setting a limit.

\`\`\`python
import math

def image_tokens(width: int, height: int, patch: int = 14, merge: int = 2) -> int:
    """Compute LLM visual tokens for native-res ViT with (merge x merge) spatial pooling."""
    if any(type(x) is not int or x <= 0 for x in (width,height,patch,merge)):
        raise ValueError("Expected positive integer dimensions")
    grid_w = math.ceil(width / patch)
    grid_h = math.ceil(height / patch)
    return math.ceil(grid_w / merge) * math.ceil(grid_h / merge)

def anyres_tokens(num_tiles: int, tile_size: int = 336, patch: int = 14) -> int:
    """AnyRes: (num_tiles + 1 global thumbnail) * (tile_size / patch)^2."""
    if type(num_tiles) is not int or num_tiles < 0:
        raise ValueError("Invalid tile count")
    per_tile = image_tokens(tile_size, tile_size, patch, merge=1)
    return (num_tiles + 1) * per_tile

def video_tokens(duration_sec: int, fps: float, width: int, height: int, temporal_merge: int = 2) -> int:
    if duration_sec < 0 or fps <= 0 or type(temporal_merge) is not int or temporal_merge <= 0:
        raise ValueError("Invalid video parameters")
    frames = int(duration_sec * fps)
    per_frame = image_tokens(width, height, patch=14, merge=2)
    return math.ceil(frames / temporal_merge) * per_frame

print(f"Standard 336x336 (no merge):       {image_tokens(336, 336, 14, merge=1):,} tokens")
print(f"A4 PDF 1120x1540 (2x2 merge):      {image_tokens(1120, 1540, 14, merge=2):,} tokens")
print(f"AnyRes 4 tiles + thumbnail:        {anyres_tokens(4):,} tokens")
print(f"60s Video @ 1 FPS (640x360, t=2):  {video_tokens(60, 1.0, 640, 360, 2):,} tokens")
print(f"60s Video @ 2 FPS (640x360, t=2):  {video_tokens(60, 2.0, 640, 360, 2):,} tokens")
# Example Output:
# Standard 336x336 (no merge):       576 tokens
# A4 PDF 1120x1540 (2x2 merge):      2,200 tokens
# AnyRes 4 tiles + thumbnail:        2,880 tokens
# 60s Video @ 1 FPS (640x360, t=2):  8,970 tokens
# 60s Video @ 2 FPS (640x360, t=2):  17,940 tokens
\`\`\`

> [!WARNING]
> Choose resolution and sampling rate using representative small text and fast motion. Compare missed events and recognition accuracy against latency and cost.

---

## 5. Advantages & Limitations: Native VLMs vs. OCR + Text RAG

| Advantages of Native VLMs | Limitations |
| --- | --- |
| Can interpret charts and page layout together | Visual token and processing costs depend on model and resolution |
| Can work directly from pixels | May misread text or spatial relationships |
| Single unified model handles VQA, structured JSON extraction, and grounding | For 10M plain-text enterprise docs, text/hybrid RAG remains far cheaper |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why does a simple 2-layer MLP Projector (LLaVA-style) work so effectively to connect a frozen Vision Encoder to an LLM?
During Stage 1 (**Alignment Pre-training**), both the Vision Encoder and LLM stay frozen while *only* the tiny MLP Projector trains on image-caption pairs—learning a smooth projection from visual feature space into the LLM's semantic token space in hours. Stage 2 then fine-tunes the LLM on multimodal instruction data.
:::

:::qa When would you prefer a **2-Layer MLP Projector** over a **Perceiver Resampler**?
Choose an **MLP Projector** (with 2×2 spatial merging) for OCR, invoices, dense tables, and UI grounding where preserving exact spatial patch detail matters. A Perceiver Resampler compresses an entire image into ~64 tokens—great for coarse video/captioning budgets, but too lossy for small text.
:::

:::qa How does **3D M-RoPE** help Video VLMs compared to standard 1D RoPE?
A one-dimensional position records sequence order. Multimodal rotary positions can assign separate dimensions to time, row and column, giving the model explicit spatial and temporal cues. Tracking still requires evaluation.
:::`,
    },
    {
      id: "llm-exp-03-benchmarks-hallucination",
      order: 3,
      short: "Benchmarks & Hallucination Control",
      title: "LLM Benchmarking (SWE-bench, MMLU-Pro, Contamination) & Hallucination Mitigation",
      level: "Senior",
      readMin: 13,
      sources: [{ label: "Hugging Face Open LLM Leaderboard", url: "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard" }],
      summary: "Why public leaderboard scores lie (data contamination & saturation), modern benchmarks (MMLU-Pro, GPQA, SWE-bench Verified, BFCL), and a 5-layer defense against LLM hallucinations.",
      markdown: `# LLM Benchmarking & Hallucination Mitigation

> [!WARNING]
> **Golden Rule of LLM Selection:** Public leaderboards only narrow your shortlist to 3–4 candidate models! Always pick your production model using **your own domain golden eval set** measuring task accuracy, faithfulness, latency, and cost.

---

## 1. Reading Public Benchmarks Like a Skeptical Senior Engineer

| Benchmark | What It Measures | Senior Caveat |
| --- | --- | --- |
| **MMLU-Pro / GPQA Diamond** | MMLU-Pro covers multiple subjects with more answer choices. GPQA Diamond is a challenging science subset | Report the exact evaluation and scoring protocol |
| **SWE-bench Verified** | Real GitHub issue fixing verified by unit tests | Best public signal for agentic coding; watch for scaffold differences |
| **BFCL (Berkeley Function Calling)** | Tool selection, parallel calls & strict JSON args | Essential when selecting models for MCP / LangGraph agents |
| **LiveCodeBench / LiveBench** | Periodically updated questions | Compare question dates with training and evaluation dates. Refreshes reduce some leakage risks |
| **ViDoRe** | Visual PDF/document retrieval | Key benchmark for ColPali & multimodal RAG |

---

## 2. Benchmark Data Contamination & Detection Methods

Contamination happens when public test questions (or paraphrases) leak into a model's pre-training or post-training corpus—inflating scores via **memorization** rather than reasoning.

| Detection Method | How It Works | What It Catches | Limitation |
| --- | --- | --- | --- |
| **N-gram Overlap (e.g. 13-gram)** | Checks exact/fuzzy n-gram overlap between benchmark and training corpus | Direct verbatim web-crawl leakage | Requires access to training data; misses paraphrases |
| **Canary Strings** | Embeds unique GUIDs (e.g. BIG-bench canary) in benchmark files so scrapers filter them out | Accidental scraping of public repos | Fails if downstream forks strip the canary string |
| **Min-K% Prob** | Inspects average log-prob of the \`k%\` *lowest-probability* (rarest) tokens in a text | Black-box detection of memorized passages (high prob on rare words) | Noisy on short prompts; needs token logprobs API |
| **Dynamic perturbation** | Vary names, numbers or distractors | Measures sensitivity to changes | A drop cannot establish training membership |

---

## 3. The 5-Layer Hallucination Mitigation Stack

\`\`\`mermaid
flowchart LR
    L1["1. Grounding<br/>Hybrid RAG + Rerank<br/>(Verified Context)"] --> L2["2. Explicit Abstention<br/>Few-shot 'Not Found'<br/>when evidence missing"]
    L2 --> L3["3. Inline Citations<br/>Every claim cites<br/>[doc_id] span"]
    L3 --> L4["4. Validate structure and check evidence support"]
    L4 --> L5["5. Automated Eval<br/>RAGAS Faithfulness<br/>CI Gate + Online Audit"]
\`\`\`

1. **Layer 1 — Grounding:** Put verified Top-5 chunks inside \`<context>\` via Hybrid Search + Cross-Encoder Reranking.
2. **Abstention** examples teach what to return when evidence is insufficient. Measure both unjustified answers and unnecessary refusals.
3. Check cited IDs against authorized retrieved evidence. Separately inspect whether each passage supports the associated claim.
4. Use grammar-constrained generation where supported. A Pydantic model validates the returned structure. Neither low temperature nor schema validation guarantees factual accuracy.
5. **Layer 5 — Automated CI Verification:** Block prompt/model regressions in CI using a golden dataset + **RAGAS Faithfulness** / deterministic citation checks.

---

## 4. Checking abstention and citation IDs

This example reports results only. To enforce a release rule, have CI fail when the unrounded rate falls below an agreed threshold. A valid ID alone cannot establish support.

\`\`\`python
import re

GOLDEN_EVAL = [
    {
        "id": "q1",
        "valid_docs": {"doc_42", "doc_99"},
        "should_abstain": False,
        "model_output": "The refund window is 30 days [doc_42] for annual plans.",
    },
    {
        "id": "q2",
        "valid_docs": {"doc_11"},
        "should_abstain": True,
        "model_output": "INSUFFICIENT_EVIDENCE",
    },
    {
        "id": "q3",
        "valid_docs": {"doc_07"},
        "should_abstain": False,
        "model_output": "Enterprise SLA guarantees 99.99% uptime [doc_999].",  # Hallucinated doc_id!
    },
]

def evaluate_batch(cases: list[dict]) -> dict:
    if not cases:
        raise ValueError("Evaluation requires cases")
    passed = 0
    for c in cases:
        out = c["model_output"].strip()
        abstained = (out == "INSUFFICIENT_EVIDENCE")
        cited = set(re.findall(r"\\[([^\\[\\]]*)\\]", out))
        prose = re.sub(r"\\[[^\\[\\]]*\\]", "", out).strip()
        if c["should_abstain"]:
            ok = abstained
        else:
            ok = bool(prose) and "[" not in prose and "]" not in prose and bool(cited) and cited.issubset(c["valid_docs"])
        passed += int(ok)
        print(f"{c['id']}: {'PASS' if ok else 'FAIL'} | abstained={abstained} | cited={sorted(cited)}")
    return {"pass_rate": round(passed / len(cases), 3)}

print("Eval summary:", evaluate_batch(GOLDEN_EVAL))
# Example Output:
# q1: PASS | abstained=False | cited=['doc_42']
# q2: PASS | abstained=True | cited=[]
# q3: FAIL | abstained=False | cited=['doc_999']
# Eval summary: {'pass_rate': 0.667}
\`\`\`

---

## 5. Advantages & Limitations: Public Leaderboards vs. Custom Golden Evals

| Advantages of Custom Golden Evals | Limitations |
| --- | --- |
| Can reflect local tasks, tone and edge cases | Reusing test examples for prompt tuning leaks information. Reserve a private holdout |
| Catches silent regressions from model updates or prompt tweaks in CI | LLM-as-a-Judge metrics can exhibit position/verbosity bias unless calibrated |
| Measures real cost & P95 latency alongside accuracy | Must be refreshed periodically as user query distributions drift |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Can perturbations prove a benchmark was in the training data?
No. Variations can reveal brittle answers, but new numbers can change difficulty. To investigate leakage, compare training records where available and examine performance across matched controls.
:::

:::qa Why is requiring **inline \`[doc_id]\` citations** useful even before running an LLM-as-a-Judge?
A local check can catch missing citations and unknown IDs without another model call. It cannot detect a false statement attached to a real but unrelated source.
:::

:::qa Why should you include **unanswerable questions** (abstention cases) in every RAG golden eval set?
If your eval set only contains answerable questions, a model that always guesses aggressively will look great offline while hallucinating dangerously in production whenever retrieval misses.
:::`,
    },
    {
      id: "mojo-01-systems-ownership",
      order: 4,
      short: "Mojo Systems, Ownership & SIMD",
      title: "Mojo 1.1 functions, ownership and SIMD",
      level: "Senior",
      readMin: 15,
      sources: [
        { label: "Modular Handbook", url: "https://handbook.modular.com/" },
        { label: "Mojo 1.1 release notes", url: "https://mojolang.org/releases/v1.1.0/" },
        { label: "Mojo Official Docs", url: "https://mojolang.org/docs/manual/tour/ownership/" }
      ],
      summary: "Trace how a struct is initialized, borrowed and transferred, then calculate four values at once with a vector.",
      markdown: `# Modular Mojo: Solving the Two-Language Problem (Ownership & SIMD)

> [!NOTE]
> Prototypes often use Python while performance-sensitive kernels use another language. Mojo lets you express data ownership and vector operations in Python-like syntax. The examples here target Mojo 1.1. Run the two programs separately because each defines its own \`main\`.

---

## 1. Reading a function signature

Mojo 1.1 removed the older \`fn\` keyword. Use \`def\` for both application code and performance-sensitive functions. For example, \`def area(rows: Int, cols: Int) -> Int:\` takes two integers and returns an integer. The body could be \`return rows * cols\`. A function that propagates an error declares \`raises\` before its return arrow.

Read the signature from the caller’s perspective. Which values can the function change? Which can the caller still use when the call finishes?

---

## 2. Value Ownership Without a Garbage Collector

An owner controls a value’s lifetime. A borrow gives temporary access. The compiler tracks uses and can arrange destruction after the last use, earlier than the end of the surrounding block.

| Convention | What the function can do | What the caller should expect |
| --- | --- | --- |
| \`read\` | Inspect a borrowed value | The original remains usable |
| \`mut\` | Modify an existing value | Changes are visible after the call |
| \`var\` | Own and modify the argument | Pass a transferred value or supply a copy when supported |
| \`out\` | Initialize storage supplied by the caller | The function must initialize the result on successful return |

> A transfer describes ownership. How many machine instructions or bytes move depends on the value, its representation and the compiler.

---

## 3. Build, inspect and transfer a struct

A struct groups typed fields. Here the fields describe dimensions and a scale factor. No image data are allocated. The initializer must set every field before returning. The compiler decides how the object is stored.

\`\`\`mojo
struct TensorSlice(Movable):
    var rows: Int
    var cols: Int
    var scale: Float32

    # Initialize all three fields.
    def __init__(out self, rows: Int, cols: Int, scale: Float32):
        self.rows = rows
        self.cols = cols
        self.scale = scale

def inspect(s: TensorSlice):
    # Borrow the description for reading.
    print("Shape:", s.rows, "x", s.cols, "scale:", s.scale)

def consume(var s: TensorSlice):
    # This function owns the value passed to it.
    print("Consumed elements:", s.rows * s.cols)

def main():
    var slice = TensorSlice(128, 64, 0.5)
    inspect(slice)       # Borrowed via \`read\`
    consume(slice^)      # Transfer ownership to consume.
    # inspect(slice)     # COMPILE ERROR: use of uninitialized / moved value \`slice\`!
# Example Output:
# Shape: 128 x 64 scale: 0.5
# Consumed elements: 8192
\`\`\`

---

## 4. Calculate four results with SIMD

SIMD means single instruction, multiple data. Think of the vector as four lanes with the same operation applied to each. The first lane computes 1 × 2.5 + 0.5 = 3. The last computes 4 × 2.5 + 0.5 = 10.5. The vector width in a program does not guarantee a particular hardware instruction count.

> [!TIP]
> **Fused multiply-add.** Separate floating-point multiplication and addition can round twice. A fused multiply-add rounds the combined result once. Compiler settings and hardware can allow contraction of ordinary expressions, so verify the generated operations if rounding behavior matters.

\`\`\`mojo
def scale_and_add(mut vec: SIMD[.float32, 4], scale: Float32, bias: Float32):
    vec = vec * scale + bias

def main():
    var v = SIMD[.float32, 4](1.0, 2.0, 3.0, 4.0)
    scale_and_add(v, 2.5, 0.5)
    print(v)  # Expected lane values are 3.0, 5.5, 8.0 and 10.5.
\`\`\`

---

## 5. Advantages & Limitations: Mojo vs. Python + C++/CUDA

| Advantages of Mojo | Limitations |
| --- | --- |
| Shared syntax for application code and vector operations | Older examples can depend on removed language features |
| Explicit ownership helps reason about lifetime | Moving a value can require changes at later uses |
| Compile-time parameters can specialize vector widths | Benchmark the alternatives on the target hardware |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa What does the transfer operator \`^\` (e.g., \`consume(slice^)\`) do in Mojo?
It lets the callee take ownership. After \`consume(slice^)\`, the local variable is uninitialized. You must initialize it again before reading it.
:::

:::qa How does fused multiply-add differ from separate operations?
A fused multiply-add rounds the combined result once. Separate operations can round the intermediate product first. The [Mojo math API](https://mojolang.org/docs/std/math/math/fma/) describes \`fma(a, b, c)\` for compatible vectors. The example uses ordinary arithmetic. Check compiler settings and generated code before assuming a particular instruction sequence.
:::

:::qa What does \`out self\` require of an initializer?
It provides a destination for the new value. Assign all fields on every successful path. Leaving \`cols\` unset would make the later area calculation invalid.
:::`,
    }
  ]
});
