window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "mlops",
  order: 13,
  name: "MLOps & Production AI",
  icon: "🏭",
  category: "MLOps & Infra",
  roleTags: ["all", "ai", "backend"],
  sourceLabel: "Full Stack Deep Learning, Docker, K8s & Made With ML",
  sourceUrl: "https://madewithml.com/",
  description: "End-to-end production AI infrastructure: MLflow/DVC/Model Registry, Docker & Kubernetes for GPUs, Data/Concept Drift Monitoring & OTel, and Distributed Training (DDP/FSDP).",
  articles: [
    {
      id: "mlops-01-tracking-registry-dvc",
      order: 1,
      short: "MLflow, DVC & Model Registry",
      title: "Reproducible ML Pipelines: Experiment Tracking, Data Versioning (DVC) & Model Registry",
      level: "Intermediate",
      readMin: 15,
      sources: [
        { label: "Made With ML", url: "https://madewithml.com/" },
        { label: "Full Stack Deep Learning", url: "https://fullstackdeeplearning.com/" }
      ],
      summary: "Why notebook-driven ML fails in teams, linking Git commit + DVC data hash + MLflow run + Model Registry aliases (@champion/@challenger), runnable MLflow & DVC workflows, and automated CI promotion gates.",
      markdown: `# Reproducible ML: Experiment Tracking, Data Versioning (DVC) & Model Registry

Notebook-driven ML breaks down the moment a second engineer joins or a production model regresses. If nobody knows which dataset snapshot, feature transform, or hyperparameter produced \`model_final_v2_REAL.pt\`, you cannot debug or safely roll back.

> [!NOTE]
> Record the code commit, data snapshot, transformation versions, parameters, seeds, dependencies, environment and model artifact digest. A tracking run groups evidence. An alias points to a version and can move.

---

## 1. End-to-End MLOps Lifecycle

\`\`\`mermaid
flowchart LR
    DATA["Raw Data<br/>(S3 + DVC Hash)"] --> FEAT["Feature / Eval Pipeline"]
    FEAT --> TRAIN["Training Run<br/>(MLflow / W&B Logs)"]
    TRAIN --> GATE["Automated Eval Gate<br/>(PR-AUC / RAGAS >= Baseline)"]
    GATE -->|"Pass"| REG["Model Registry<br/>(@challenger → @champion)"]
    REG --> SERVE["Serving Fleet<br/>(FastAPI / vLLM / Triton)"]
    SERVE --> MON["Drift & Latency Monitor"]
    MON -->|"Drift Alert"| DATA
\`\`\`

---

## 2. Data Versioning with DVC (Never Commit Big Files to Git)

DVC records metadata in Git and keeps data in a cache that can sync to a configured remote. Retention, permissions and immutability depend on storage policy. Use a clean Git repository, install DVC with S3 support and replace the example remote with one you control.

\`\`\`bash
# 1. Initialize DVC alongside Git and configure remote object storage
dvc init
dvc remote add -d s3store s3://YOUR-BUCKET/dvc-cache
git add .dvc/config .dvc/.gitignore .dvcignore

# 2. Track a 5 GB Parquet dataset — creates data/train.parquet.dvc & adds raw file to .gitignore
dvc add data/train.parquet
git add data/train.parquet.dvc data/.gitignore
git commit -m "data: track v2026-04 training snapshot"

# 3. Push data to S3 and code pointer to Git
dvc push && git push

# 4. Reproduce exact historical dataset on any CI runner or teammate's laptop
git checkout "$COMMIT_SHA" && dvc pull  # Set COMMIT_SHA first. Use a clean worktree.
\`\`\`

---

## 3. Experiment Tracking & Registry Aliases with MLflow

MLflow supports named aliases for registered versions. This example assumes MLflow 3, a local tracking server with registry support and a synthetic dataset. Use the validation score to compare candidates. Reserve a separate test set for the final evaluation.

\`\`\`python
import mlflow
import mlflow.sklearn
from mlflow.tracking import MlflowClient
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import average_precision_score
from sklearn.model_selection import train_test_split

mlflow.set_tracking_uri("http://localhost:5000")
mlflow.set_experiment("fraud-detection")

X, y = make_classification(n_samples=1000, weights=[0.95, 0.05], random_state=42)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

with mlflow.start_run(run_name="rf-depth-8") as run:
    params = {"n_estimators": 150, "max_depth": 8, "random_state": 42}
    model = RandomForestClassifier(**params).fit(X_tr, y_tr)
    ap = average_precision_score(y_te, model.predict_proba(X_te)[:, 1])

    mlflow.log_params(params)
    mlflow.log_metric("validation_ap", ap)
    mlflow.set_tag("dataset", "synthetic-make-classification-seed42")
    model_info = mlflow.sklearn.log_model(model, name="model", registered_model_name="fraud_scorer")

# Assign @challenger alias to the newly registered version
client = MlflowClient()
client.set_registered_model_alias("fraud_scorer", "challenger", model_info.registered_model_version)
print(f"Average precision={ap:.4f}, challenger version={model_info.registered_model_version}")
# Expected Output (illustrative):
# Average precision=0.6053, challenger version=7 (version varies)
\`\`\`

---

## 4. Automated CI Promotion Gate (\`@challenger\` → \`@champion\`)

| Rollout Stage | Traffic Served | Automated Verification |
|---|---|---|
| **Offline comparison** | None | Compare paired scores on the same validation examples. Check uncertainty and critical slices |
| **2. Shadow Mode** | \`5%\` mirrored (hidden) | Compare latency, error rate, and prediction distribution against \`@champion\` |
| **3. Canary Rollout** | \`5% → 25% → 100%\` live | Auto-rollback if p95 latency or 5xx error rate breaches SLA |

\`\`\`python
import sys
from mlflow.tracking import MlflowClient

def promote_if_better(model_name: str, metric_key: str = "validation_ap", min_delta: float = 0.005) -> None:
    import math
    # Serialize promotions externally. Approve the very first champion separately.
    client = MlflowClient()
    chal = client.get_model_version_by_alias(model_name, "challenger")
    chal_score = client.get_run(chal.run_id).data.metrics[metric_key]

    # Stop on any missing alias, tracking error or missing score.
    champ = client.get_model_version_by_alias(model_name, "champion")
    champ_score = client.get_run(champ.run_id).data.metrics[metric_key]
    if not (0 <= champ_score <= 1 and 0 <= chal_score <= 1 and math.isfinite(min_delta) and min_delta >= 0):
        raise ValueError("Invalid AP or margin")

    print(f"Challenger v{chal.version}: {chal_score:.4f} vs Champion: {champ_score:.4f}")
    if chal_score >= champ_score + min_delta:
        client.set_registered_model_alias(model_name, "champion", chal.version)
        print(f"PROMOTED v{chal.version} to @champion!")
    else:
        print("GATE FAILED: Challenger did not beat Champion by min_delta.")
        sys.exit(1)
\`\`\`

---

## 5. Quick Interview & Revision Q&A

:::qa Why shouldn't you commit 5 GB training datasets or 14 GB model weights directly to Git?
Large binaries increase repository history and transfer costs. Store version metadata in Git and protect the referenced data with retention and backup policies.
:::

:::qa Why did MLflow replace fixed stages (\`Staging\` / \`Production\`) with Model Registry Aliases (\`@champion\` / \`@challenger\`)?
Aliases like \`models:/fraud_scorer@champion\` let clients resolve versions by role. A running process that already loaded weights still needs a refresh or deployment to pick up a change.
:::

:::qa What is the difference between Shadow Deployment and Canary Deployment?
Shadow evaluation sends a copy of eligible traffic to the candidate without showing its output. Disable side effects and check privacy and capacity. Canary deployment serves candidate responses to a limited audience.
:::`,
    },
    {
      id: "mlops-02-docker-kubernetes-gpu",
      order: 2,
      short: "Docker & Kubernetes for AI",
      title: "Containerizing & Scaling AI: Multi-Stage Dockerfiles & Kubernetes GPU Workloads",
      level: "Senior",
      readMin: 15,
      sources: [
        { label: "Docker Docs", url: "https://docs.docker.com/" },
        { label: "Kubernetes Docs", url: "https://kubernetes.io/docs/home/" }
      ],
      summary: "Shrinking bloated AI images with multi-stage Docker builds (with build-essential), avoiding GPU VRAM duplication from multiple Uvicorn workers, Kubernetes GPU Deployment with startupProbe/readinessProbe, and KEDA autoscaling.",
      markdown: `# Containerizing & Scaling AI: Docker & Kubernetes for GPUs

A GPU service must load weights before accepting inference traffic. Separate three questions when planning a deployment. How long does startup take? How much device memory does one replica use under load? How quickly does a queue grow while another replica starts?

> [!WARNING]
> Putting weights in the image can increase cold pull time. A cached layer can also make repeated starts faster. Compare the time to first successful prediction on a fresh node and a warm node. If you download separately, pin the model revision, check access and account for transfer time.

---

## 1. A multi-stage Dockerfile for a Python API

The first stage builds and installs dependencies. The second copies the installed files, leaving the compiler behind. This example assumes the requirements include Uvicorn and the source exposes \`src.main:app\`. Install any shared libraries needed at runtime in the final stage. Test the finished image on your target hardware.

\`\`\`dockerfile
# Stage 1: Builder (installs C/C++ toolchain to compile wheels; discarded in final image!)
FROM python:3.11-slim AS builder
RUN apt-get update && \\
    apt-get install -y --no-install-recommends build-essential && \\
    rm -rf /var/lib/apt/lists/*
WORKDIR /build
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# Stage 2: Minimal non-root runtime image
FROM python:3.11-slim AS runtime
RUN useradd -m appuser
WORKDIR /app
COPY --from=builder /install /usr/local
COPY ./src ./src
USER appuser
EXPOSE 8000
# Start with a single process if it loads its own copy of the model.
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "1"]
\`\`\`

> [!WARNING]
> **Estimate the weight memory first.** Eight billion parameters at two bytes each take about 16 GB. Two independent copies on one GPU require about 32 GB for weights alone. A device with 24 GB cannot hold both. A larger device might, depending on cache and temporary allocations. Measure peak usage before changing worker count.

---

## 2. Kubernetes GPU Deployment + KEDA Queue-Depth Autoscaling

The example below uses a separate vLLM image, independent of the Dockerfile above. It assumes a configured GPU device plugin, KEDA, Prometheus scraping the server, and access to the model files. The example image is version-specific. Verify model permissions, any required credentials, the health endpoint and the exported metric labels in your environment.
- Request one GPU in \`limits\`. Kubernetes uses this as the request if the GPU request is omitted. When both are specified, they must match.
- A startup probe allows about 30 × 5 = 150 seconds of failed checks before a restart. Tune this budget using observed cold starts.
- The example probes \`/health\` for all three checks. If health can pass before the model can serve, use a separate readiness endpoint that also checks initialization.
- CPU utilization can stay low while requests wait for GPU time. Here the scaler uses total waiting requests with a target average of four per replica. With 12 waiting requests, the raw target is three replicas before limits, stabilization and other scaling rules.

\`\`\`yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: llm-inference
spec:
  replicas: 1
  selector:
    matchLabels:
      app: llm-inference
  template:
    metadata:
      labels:
        app: llm-inference
    spec:
      containers:
        - name: vllm
          image: vllm/vllm-openai:v0.6.6
          args: ["--model", "meta-llama/Meta-Llama-3.1-8B-Instruct", "--port", "8000"]
          ports:
            - containerPort: 8000
          resources:
            requests:
              cpu: "4"
              memory: "24Gi"
              nvidia.com/gpu: "1"
            limits:
              cpu: "8"
              memory: "32Gi"
              nvidia.com/gpu: "1"
          startupProbe:
            httpGet: { path: /health, port: 8000 }
            periodSeconds: 5
            failureThreshold: 30   # Allows 150s for model download + VRAM load
          readinessProbe:
            httpGet: { path: /health, port: 8000 }
            periodSeconds: 5
          livenessProbe:
            httpGet: { path: /health, port: 8000 }
            periodSeconds: 15
---
apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: llm-inference-scaler
spec:
  scaleTargetRef:
    name: llm-inference
  minReplicaCount: 1
  maxReplicaCount: 8
  triggers:
    - type: prometheus
      metricType: AverageValue
      metadata:
        serverAddress: http://prometheus.monitoring.svc:9090
        query: sum(vllm:num_requests_waiting{app="llm-inference"})
        threshold: "4"
\`\`\`

---

## 3. Probe & Scaling Cheat Sheet

| Kubernetes feature | Purpose | Risk if omitted |
|---|---|---|
| **\`startupProbe\`** | Delay readiness and liveness probes during startup | Early liveness failures may trigger a restart before loading completes |
| **\`readinessProbe\`** | Control when a pod receives normal Service traffic | Traffic may reach an instance before it can answer |
| **KEDA with a queue or custom metric** | Scale on supported demand signals | A CPU-only metric can miss GPU saturation. Test scale-up time against the latency target. |

---

## 4. Quick Interview & Revision Q&A

:::qa A model takes 45 seconds to load. Does a 10-second liveness timeout mean the container restarts after 10 seconds?
No. The timeout applies to one check. Restart timing depends on the initial delay, check interval, consecutive failure threshold and actual responses. A startup probe can keep liveness checks from running until initialization succeeds.
:::

:::qa When is one Uvicorn worker a sensible starting point?
Start with one if each worker loads its own weights onto the same GPU. If the API delegates inference to a separate model server, several API workers can share that service. Measure throughput, queue delay and memory before scaling.
:::

:::qa When does a slim Python image need a compiler?
A dependency built from C or C++ source may need a compiler, headers and build tools. Pure Python packages and compatible prebuilt wheels often need no local compilation. A smaller runtime image still needs updates and dependency checks.
:::`,
    },
    {
      id: "mlops-03-monitoring-drift-otel",
      order: 3,
      short: "Monitoring, Drift & OTel",
      title: "Production AI Observability: Data Drift, Concept Drift, PSI & OpenTelemetry",
      level: "Senior",
      readMin: 15,
      sources: [
        { label: "Full Stack Deep Learning", url: "https://fullstackdeeplearning.com/" },
        { label: "Made With ML", url: "https://madewithml.com/" }
      ],
      summary: "Why ML models silently rot without HTTP 500s: Data Drift vs Concept Drift, exact PSI formula & worked calculation, runnable Python PSI & KS-Test, and OpenTelemetry FastAPI/LLM tracing.",
      markdown: `# Production AI Observability: Data Drift, Concept Drift, PSI & OpenTelemetry

Traditional software fails loudly with HTTP \`500\` errors and stack traces. Production AI models fail **silently**: they keep returning HTTP \`200 OK\` with confidently wrong predictions for months unless you continuously monitor **input distributions, output distributions, latency, and ground-truth quality**.

> [!NOTE]
> **Observability Triad for AI:** Track **(1) Input & Output Drift** (PSI, KS-Test, embedding centroid shift), **(2) Systems Telemetry** (TTFT, TPOT, GPU KV-Cache via OpenTelemetry/Prometheus), and **(3) Delayed Quality** (user feedback, chargebacks, async RAGAS Faithfulness).

---

## 1. The 3 Types of Production ML Drift

| Drift Type | Mathematical Shift | Real-World Example | Primary Detection Method |
|---|---|---|---|
| **Data / Covariate Drift** | \`P(X)\` changes | New mobile camera sensor alters image brightness, or a new EU country launches | **PSI**, **KS-Test**, embedding cosine centroid drift |
| **Prediction Drift** | \`P(Ŷ)\` changes | Fraud model flag rate suddenly jumps from \`1.2%\` → \`9.5%\` overnight | Daily output histogram & class-ratio alerts |
| **Concept drift** | Conditional label distribution changes given the same inputs | The same activity now has different risk | Compare delayed labels across comparable inputs. Judge scores are proxies |

---

## 2. Population Stability Index (PSI) — Exact Formula & Worked Example

**PSI** measures how much a feature's current production distribution (\`Actual_i\`) has shifted relative to the training baseline (\`Expected_i\`) across \`B\` histogram bins:

\`\`\`text
PSI = Σ_{i=1..B} ( Actual_i - Expected_i ) × ln( Actual_i / Expected_i )
\`\`\`

| Example PSI threshold | Local monitoring band | Possible action |
|---|---|---|
| Below 0.10 | Small by this policy | Review alongside quality measures |
| **\`0.10 – 0.25\`** | Moderate shift | Investigate upstream data pipeline & monitor accuracy closely |
| Above 0.25 | Large by this policy | Investigate changes before retraining |

### Worked PSI Calculation (3 Age Bins)

| Bin | Expected (\`E_i\`) | Actual (\`A_i\`) | \`A_i - E_i\` | \`ln(A_i / E_i)\` | Bin Contribution |
|---|---|---|---|---|---|
| \`18–30\` | \`0.40\` | \`0.25\` | \`-0.15\` | \`-0.4700\` | \`+0.0705\` |
| \`31–50\` | \`0.40\` | \`0.40\` | \`0.00\` | \`0.0000\` | \`0.0000\` |
| \`51+\` | \`0.20\` | \`0.35\` | \`+0.15\` | \`+0.5596\` | \`+0.0839\` |
| **Total PSI** | \`1.00\` | \`1.00\` | — | — | **\`0.1544\` (Moderate Shift)** |

### Runnable Python: PSI & Two-Sample KS-Test
\`\`\`python
import numpy as np
from scipy.stats import ks_2samp

def compute_psi(expected: np.ndarray, actual: np.ndarray, bins: int = 10, eps: float = 1e-6) -> float:
    """Compute Population Stability Index using quantile bins fitted on baseline (expected)."""
    expected, actual = np.asarray(expected), np.asarray(actual)
    if any(x.ndim != 1 or not x.size or not np.isfinite(x).all() for x in (expected, actual)):
        raise ValueError("Expected finite nonempty vectors")
    if type(bins) is not int or bins < 2 or not 0 < eps < 1:
        raise ValueError("Check bins and smoothing")
    edges = np.unique(np.quantile(expected, np.linspace(0, 1, bins + 1)))
    if len(edges) < 3:
        raise ValueError("Use explicit bins for this low-cardinality baseline")
    edges[0], edges[-1] = -np.inf, np.inf
    exp_pct = np.histogram(expected, bins=edges)[0] / len(expected)
    act_pct = np.histogram(actual, bins=edges)[0] / len(actual)
    exp_pct = np.clip(exp_pct, eps, None)
    act_pct = np.clip(act_pct, eps, None)
    exp_pct /= exp_pct.sum()
    act_pct /= act_pct.sum()
    return float(np.sum((act_pct - exp_pct) * np.log(act_pct / exp_pct)))

rng = np.random.default_rng(42)
train_scores = rng.normal(loc=0.0, scale=1.0, size=5000)
prod_shifted = rng.normal(loc=0.65, scale=1.1, size=5000)

psi = compute_psi(train_scores, prod_shifted)
ks_stat, ks_pval = ks_2samp(train_scores, prod_shifted)
print(f"PSI: {psi:.4f} ({'ALERT' if psi > 0.25 else 'MODERATE' if psi >= 0.10 else 'OK'})")
print(f"KS-Test: stat={ks_stat:.4f}, p-value={ks_pval:.2e}")
# Expected Output:
# PSI: 0.3909 (ALERT)
# KS-Test: stat=0.2610, p-value=4.64e-150
\`\`\`

> [!TIP]
> This convention floors and renormalizes proportions so the logarithm stays finite. The smoothing choice affects the result. Inspect missing values separately and use the same bins for both samples.

---

## 3. OpenTelemetry Tracing for FastAPI & LLM Pipelines

Instrument spans to distinguish retrieval and generation latency. The example emits synthetic token attributes for one simulated request. Use measured values for actual monitoring.

\`\`\`python
import time
from fastapi import FastAPI
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import ConsoleSpanExporter, SimpleSpanProcessor

# Configure OTel tracer (swap ConsoleSpanExporter for OTLPSpanExporter -> Jaeger/Phoenix/Grafana)
provider = TracerProvider()
provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter()))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("rag.service")

app = FastAPI()

@app.post("/v1/ask")
def ask_rag(query: str) -> dict:
    with tracer.start_as_current_span("rag.request") as root:
        root.set_attribute("app.query_length", len(query))

        with tracer.start_as_current_span("rag.retrieve") as ret_span:
            t0 = time.perf_counter()
            docs = ["doc_1", "doc_2", "doc_3"]
            ret_span.set_attribute("rag.retrieved_chunks", len(docs))
            ret_span.set_attribute("rag.retrieve_ms", round((time.perf_counter() - t0) * 1000, 2))

        with tracer.start_as_current_span("llm.generate") as llm_span:
            llm_span.set_attribute("llm.model", "gpt-4o-mini")
            llm_span.set_attribute("llm.prompt_tokens", 420)
            llm_span.set_attribute("llm.completion_tokens", 85)
            llm_span.set_attribute("llm.ttft_ms", 310.5)
            answer = "Grounded answer based on retrieved docs."

        return {"answer": answer, "chunks": len(docs)}
\`\`\`

---

## 4. Quick Interview & Revision Q&A

:::qa What is the difference between Data Drift and Concept Drift?
Data drift changes the input distribution. Concept drift changes the label distribution conditional on inputs. Review fresh labels and downstream errors before choosing whether to retrain.
:::

:::qa Why can the KS-Test trigger false alarms on 1,000,000-row production tables?
With large independent samples the KS test can detect small distribution changes. A small p-value alone does not establish that the change matters. Report the KS distance or another effect size, review downstream performance and calibrate alerts with historical data. PSI cutoffs depend on binning and the application.
:::

:::qa What are the 4 key metric layers to monitor on a production LLM/RAG service?
(1) **Infra** (GPU utilization, VRAM %, KV-Cache % full), (2) **Latency** (p95 TTFT, TPOT, end-to-end duration), (3) **Economics** (tokens/request, prompt-cache hit rate, cost per resolved task), and (4) **Quality** (async 5% RAGAS Faithfulness, refusal rate, thumbs-up/down ratio).
:::`,
    },
    {
      id: "mlops-04-distributed-training",
      order: 4,
      short: "Distributed Training (DDP / FSDP)",
      title: "Distributed Training Internals: DDP, ZeRO / FSDP, Tensor & Pipeline Parallelism",
      level: "Staff",
      readMin: 15,
      sources: [
        { label: "PyTorch Distributed Docs", url: "https://pytorch.org/docs/stable/distributed.html" }
      ],
      summary: "The 16-Byte Rule for training VRAM, ZeRO Stages 1/2/3 comparison table, DDP vs FSDP vs Tensor Parallelism (4 All-Reduces per layer per training step) vs Pipeline Parallelism, 3D Parallelism diagram, and runnable torchrun + FSDP code.",
      markdown: `# Distributed Training Internals: DDP, ZeRO / FSDP, Tensor & Pipeline Parallelism

Fine-tuning or pre-training modern LLMs quickly outgrows a single 80 GB GPU. Understanding **where every gigabyte of training VRAM goes** and how **DDP, ZeRO/FSDP, Tensor Parallelism (TP), and Pipeline Parallelism (PP)** trade memory for communication bandwidth is essential for senior AI infrastructure roles.

> [!NOTE]
> **An example memory budget.** With two-byte weights, two-byte gradients, four-byte master weights and two four-byte AdamW moments, each parameter costs 16 bytes. Seven billion parameters need 112 decimal GB before activations and workspaces. Actual optimizer and precision settings can change the breakdown.

---

## 1. Training VRAM Breakdown (7B Model, Mixed-Precision AdamW)

| Component | Precision | Bytes / Param | 7B Model VRAM |
|---|---|---|---|
| **Model Weights** | BF16 / FP16 | \`2 B\` | \`14 GB\` |
| **Gradients** | BF16 / FP16 | \`2 B\` | \`14 GB\` |
| **FP32 Master Weights** | FP32 | \`4 B\` | \`28 GB\` |
| **AdamW 1st & 2nd Moments (\`m, v\`)** | FP32 | \`8 B\` (4 + 4) | \`56 GB\` |
| **Total Model States (excl. Activations)** | — | **\`16 B\`** | **\`112 GB\`** |

---

## 2. DeepSpeed ZeRO Stages 1, 2 & 3 (and PyTorch FSDP Equivalents)

These are idealized model-state bytes per rank. Communication counts approximate elements sent per rank in a large ring, omitting the factor \`(N_d−1)/N_d\`. Multiply by bytes per communicated element. FSDP names refer to the older wrapper API and are approximate analogies.

| Stage | What Is Sharded Across \`N_d\` GPUs? | Memory per GPU (\`Ψ\` params) | Comm. Volume / Step | PyTorch FSDP Strategy |
|---|---|---|---|---|
| **DDP (Baseline)** | Nothing (only data batches) | \`16Ψ\` | \`2Ψ\` (\`All-Reduce\`) | \`NO_SHARD\` / \`DDP\` |
| **ZeRO-1** | **Optimizer States** (\`12Ψ\` incl. FP32 master) | \`4Ψ + 12Ψ / N_d\` (~4× reduction) | \`2Ψ\` (same as DDP!) | No direct matching FSDP strategy |
| **ZeRO-2** | **Optimizer States + Gradients** | \`2Ψ + 14Ψ / N_d\` (~8× reduction) | \`2Ψ\` (\`Reduce-Scatter\` + \`All-Gather\`) | \`SHARD_GRAD_OP\` |
| **ZeRO-3 / FSDP** | **Optimizer + Gradients + Parameters** | **\`16Ψ / N_d\`** (linear scaling!) | \`3Ψ\` (extra \`All-Gather\` in backward) | **\`FULL_SHARD\`** |

> [!TIP]
> Activation checkpointing saves selected tensors and recomputes others during backward. The memory and time trade depend on placement, architecture and kernels.

---

## 3. 3D Parallelism: Combining TP, FSDP/DP & PP

\`\`\`mermaid
flowchart LR
    subgraph N1["Node 1 (8x H100 via 900 GB/s NVLink)"]
        G0["GPU 0-3: Layers 0-15<br/>(TP=4 intra-node)"]
        G1["GPU 4-7: Layers 0-15<br/>(FSDP/DP Replica 2)"]
    end
    subgraph N2["Node 2 (8x H100 via 900 GB/s NVLink)"]
        G2["GPU 0-3: Layers 16-31<br/>(TP=4 intra-node)"]
        G3["GPU 4-7: Layers 16-31<br/>(FSDP/DP Replica 2)"]
    end
    G0 -->|"PP: Point-to-Point Activations<br/>(InfiniBand)"| G2
    G1 -->|"PP: Point-to-Point Activations<br/>(InfiniBand)"| G3
\`\`\`

| Strategy | What Is Split? | Communication Pattern | Best Fit |
|---|---|---|---|
| **DDP** | Each rank processes its own data | Reduces gradient buckets during synchronized backward | Replicated state fits per device |
| **FSDP / ZeRO-3** | Weights + Grads + Optimizer | \`All-Gather\` weights on-the-fly, \`Reduce-Scatter\` grads | 7B–70B fine-tuning across 4–64 GPUs |
| **Tensor parallelism** | Splits individual layer operations | Layout-dependent collectives | Favor high-bandwidth links. Cross-node execution is possible |
| **Pipeline Parallelism (PP)** | Whole contiguous layer blocks across nodes | Low-bandwidth point-to-point activation transfers | Multi-node 70B–405B pre-training |

---

## 4. PyTorch FSDP1 demonstration

Run on a compatible NCCL system with four BF16-capable GPUs. Use the same model seed on each rank and different synthetic inputs. The printed loss is local to rank zero.

\`\`\`python
# train_fsdp.py — Launch with: torchrun --nproc_per_node=4 train_fsdp.py
import os
import torch
import torch.distributed as dist
import torch.nn as nn
from torch.distributed.fsdp import FullyShardedDataParallel as FSDP
from torch.distributed.fsdp import MixedPrecision, ShardingStrategy

def main() -> None:
    dist.init_process_group(backend="nccl")
    local_rank = int(os.environ["LOCAL_RANK"])
    torch.cuda.set_device(local_rank)
    torch.manual_seed(42)

    # Toy feed-forward network
    model = nn.Sequential(
        nn.Linear(2048, 4096),
        nn.GELU(),
        nn.Linear(4096, 2048),
    ).to(local_rank)

    bf16_policy = MixedPrecision(
        param_dtype=torch.bfloat16,
        reduce_dtype=torch.bfloat16,
        buffer_dtype=torch.bfloat16,
    )

    # FULL_SHARD == ZeRO-3: shards weights, gradients, and optimizer states across all GPUs
    fsdp_model = FSDP(
        model,
        sharding_strategy=ShardingStrategy.FULL_SHARD,
        mixed_precision=bf16_policy,
        device_id=local_rank,
    )
    optimizer = torch.optim.AdamW(fsdp_model.parameters(), lr=1e-4)

    torch.manual_seed(1000 + dist.get_rank())
    x = torch.randn(16, 2048, device=local_rank, dtype=torch.bfloat16)
    loss = fsdp_model(x).pow(2).mean()
    loss.backward()
    optimizer.step()
    optimizer.zero_grad()

    if dist.get_rank() == 0:
        print(f"FSDP step complete | loss={loss.item():.4f} | world_size={dist.get_world_size()}")
    dist.destroy_process_group()

if __name__ == "__main__":
    main()
\`\`\`

\`\`\`bash
# Launch 4-GPU FSDP training on a single node
torchrun --standalone --nproc_per_node=4 train_fsdp.py
# Illustrative format. Actual loss depends on initialization and inputs.
# FSDP step complete | loss=0.3318 | world_size=4
\`\`\`

---

## 5. Quick Interview & Revision Q&A

:::qa Why prefer fast links for tensor parallelism?
In a common Megatron-style tensor parallel layout, attention and the MLP each require a reduction in the forward and backward passes. Sequence parallelism, gradient accumulation and communication overlap change the number and timing of collectives. Measure bandwidth on the target topology.
:::

:::qa How much memory does ZeRO-3 / FSDP save on 8 GPUs compared to DDP for a 7B model?
In this example DDP replicates 112 GB of model state per rank. With full sharding across eight ranks, the ideal persistent share is 14 GB each. Peak memory also includes materialized parameters, communication buffers, activations and allocator overhead.
:::

:::qa When should you prefer ZeRO-2 (\`SHARD_GRAD_OP\`) over ZeRO-3 (\`FULL_SHARD\`)?
When the model weights plus activations fit comfortably in VRAM once optimizer states and gradients are sharded. ZeRO-2 avoids ZeRO-3's extra backward \`All-Gather\` pass (saving \`1Ψ\` communication volume per step), giving higher training throughput on slower interconnects.
:::`,
    }
  ]
});
