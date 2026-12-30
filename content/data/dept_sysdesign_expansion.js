window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "sysdesign-cases-expansion",
  order: 18,
  name: "System Design — Deep Case Studies",
  icon: "🏗️",
  category: "Architecture",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "Designed to Scale & DDIA Case Studies",
  sourceUrl: "https://designed-to-scale.vercel.app/#/request-lifecycle/1",
  description: "3 additional full-depth System Design interview case studies: Multi-Channel Notification System, Cloud File Storage (Dropbox/Drive), and a Multi-Tenant Production AI Agent Platform.",
  articles: [
    {
      id: "sd-case-06-notification-system",
      order: 1,
      short: "Design: Notification System",
      title: "System Design Case Study: Global Multi-Channel Notification System (Push, SMS, Email)",
      level: "Senior",
      readMin: 14,
      sources: [{ label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }],
      summary: "Designing a 20M notifications/day platform: Priority-Isolated Queues (OTP vs Transactional vs Marketing), Quiet Hours Hold Queue, Durable Deduplication, Vendor Failover (APNs/FCM/Twilio/SES), Rate Limiting, and DLQs.",
      markdown: `# System Design Case Study: Global Notification System

A production Notification Platform seems simple on paper—until a 5-million-user marketing blast saturates your queues and delays a customer's 2FA login OTP by 12 minutes, or a retry bug sends 6 duplicate *"Payment Charged"* SMS messages.

> [!NOTE]
> Isolate urgent and bulk work with separate queues, workers and provider budgets. Shared brokers, networks and external quotas still need load tests.

---

## 1. Requirements & Capacity Math

| Metric | Calculation | Target / Result |
|---|---|---|
| **Daily Volume** | \`20M notifications / day\` across Push, SMS, Email | \`~231 avg/s\` (\`20M / 86,400 s\`) |
| **Peak Traffic** | Flash sale / breaking news spike (~45× avg) | **\`10,000 notifications / sec\`** |
| **P0 target** | Measure internal processing, vendor acceptance and confirmed delivery separately | Aim for p99 under 3 seconds to provider acceptance. Device delivery depends on channel and connectivity |
| **P1 SLA (Orders / Chat)** | Transactional updates | \`p95 < 15 seconds\` |
| **P2 SLA (Marketing)** | Promotional campaigns | Best-effort (minutes), respects **Quiet Hours** |
| **Audit Log Storage** | \`20M/day × 500 B × 365 days\` | \`~3.65 TB/year\` (partitioned by month) |

---

## 2. Architecture (Strict Priority-Isolated Queues & Worker Pools)

\`\`\`mermaid
flowchart LR
    SVC["Upstream Services<br/>(Auth, Orders, Marketing)"] --> API["Notification API<br/>(Validate + Dedupe + Prefs)"]
    API -->|"Quiet Hours"| HOLD["Delayed Scheduler /<br/>Hold Queue (Wake at 08:00)"]
    HOLD -->|"Local Morning"| P2
    API --> P0["Kafka: priority_p0<br/>(OTP, Security, Fraud)"]
    API --> P1["Kafka: priority_p1<br/>(Orders, Chat, Receipts)"]
    API --> P2["Kafka: priority_p2<br/>(Marketing Campaigns)"]
    P0 --> W0["Dedicated P0 Pool<br/>(SMS / Push / Email)"]
    P1 --> W1["Dedicated P1 Pool<br/>(Push / Email / SMS)"]
    P2 --> W2["Dedicated P2 Pool<br/>(Throttled Bulk Workers)"]
    W0 -->|"Fail 5x"| DLQ["Dead-Letter Queue + PagerDuty"]
    W1 -->|"Fail 5x"| DLQ
    W2 -->|"Fail 5x"| DLQ
\`\`\`

---

## 3. Deep-Dive Engineering Decisions

### 1. Dedicated Worker Pools Per Priority Tier
Putting \`P1\` and \`P2\` on separate Kafka topics is **useless** if they share the same consumer worker pool—a marketing surge will still consume every worker thread and vendor connection! Each tier (\`P0\`, \`P1\`, \`P2\`) runs its own autoscaled worker deployment and vendor rate-limit budget. Furthermore, \`P0\` supports **all 3 channels** (SMS OTP, Push security prompt, and Fraud Alert Email).

### 2. Delayed Scheduler / Hold Queue for Quiet Hours
Use the named zone \`Europe/Berlin\` to interpret a 22:00–08:00 quiet period. A fixed UTC offset would miss daylight saving changes.
- Check user timezone & preferences before dispatching.
- Only bypass quiet hours for urgent categories explicitly permitted by policy and user preferences.
- Compute the next permitted **local** time, then convert that instant to UTC for scheduling. Recheck consent, expiry and preferences before release.

### 3. Durable Deduplication (Don't Trust Volatile Redis Alone!)
\`\`\`sql
-- Durable idempotency guard for critical/billing notifications
CREATE TABLE notification_dedupe (
    idempotency_key VARCHAR(128) PRIMARY KEY,
    user_id         BIGINT NOT NULL,
    channel         VARCHAR(16) NOT NULL,
    status          VARCHAR(16) NOT NULL, -- QUEUED | SENT | FAILED
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
\`\`\`

> [!WARNING]
> A durable unique key can prevent duplicate jobs. Include event, recipient and channel in its scope. A worker can still crash after the provider accepts the message. Use provider idempotency or reconcile delivery state before retrying.

### 4. Multi-Vendor Failover & Circuit Breakers
- Configure alternatives for compatible SMS or email channels. Push delivery depends on device platform and registration. APNs and FCM tokens are not interchangeable.
- Route new sends away from an unhealthy vendor. An ambiguous timeout on a prior send requires reconciliation before retrying elsewhere.
- Apply user frequency caps and vendor budgets. Monitor rejections and honor provider retry guidance.

---

## 4. Check Your Understanding (Interview Q&A)

:::qa Why should you use **Template IDs + JSON variables** (\`template="otp_v2", vars={"code": 4821}\`) instead of letting upstream services pass raw HTML/SMS text?
Templates centralize translations and required notices. Validate variables and escape them for their output context. Test unsubscribe handling independently and avoid exposing sensitive message content in logs.
:::

:::qa Why must P1 and P2 have **separate worker pools** in addition to separate Kafka topics?
If P1 (order confirmations) and P2 (5M-user marketing blast) share one worker pool, P2 jobs saturate worker CPU, HTTP connection pools, and vendor rate limits—causing P1 order receipts to queue up behind marketing emails. Dedicated pools + per-tier rate limits enforce strict bulkhead isolation.
:::

:::qa How should the system handle a promotional notification triggered during a user's Quiet Hours?
Never drop it silently and never wake the user: calculate the user's next allowed local delivery timestamp (e.g., \`08:00\` in their timezone) and store the message in a **Delayed Scheduler / Hold Queue** that releases it into the \`P2\` Kafka topic once Quiet Hours end.
:::`,
    },
    {
      id: "sd-case-07-file-storage",
      order: 2,
      short: "Design: Cloud Storage (Dropbox)",
      title: "System Design Case Study: Cloud File Storage & Sync Service (Dropbox / Google Drive)",
      level: "Senior",
      readMin: 14,
      sources: [{ label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }],
      summary: "Designing 50M-user file sync: Content-Defined Chunking (FastCDC) vs fixed 4 MB chunks, Per-Tenant vs Convergent Encryption trade-offs, Presigned S3 URLs, Metadata DB vs Blob Store, Reference-Counted Chunk GC races, and offline Conflict Resolution.",
      markdown: `# System Design Case Study: Cloud File Storage (Dropbox / Google Drive)

Designing Dropbox or Google Drive for 50 million users is a masterclass in **separating control plane (metadata) from data plane (blobs)**, minimizing bandwidth with smart chunking, and handling concurrent offline edits without ever silently losing a user's document.

---

## 1. Capacity Math (50M Users, 10M DAU)

| Metric | Calculation | Result |
|---|---|---|
| **Daily Active Users** | \`50M total × 20% DAU\` | \`10M DAU\` |
| **Uploads / Day** | \`10M DAU × 2 file edits/day\` | \`20M uploads/day (~230 avg QPS; ~1,000 peak QPS)\` |
| **Blob storage** | \`50M × 10 GB\` | 500 PB before redundancy or compression. Savings depend on content and deduplication scope |
| **Metadata DB Size** | \`50M users × 1,000 files × 1 KB\` | \`~50 TB\` (sharded PostgreSQL by \`workspace_id\`) |
| **Upload Bandwidth** | \`20M/day × 5 MB avg / 86,400 s\` | \`~1.16 GB/s (~9.3 Gbps)\` avg; \`~40 Gbps\` peak |

---

## 2. High-Level Architecture (Control Plane vs. Data Plane)

\`\`\`mermaid
flowchart LR
    C["Desktop / Mobile Client<br/>(Chunker + Local SQLite)"] -->|"1. Auth + Chunk Hashes"| API["Block & Metadata API"]
    API -->|"2. Check/Update Versions"| META[("Sharded Postgres<br/>(files, versions, chunks)")]
    API -->|"3. Return Presigned URLs"| C
    C -->|"4. Direct Parallel Upload"| S3[("S3 / GCS Blob Store<br/>(Immutable Chunks)")]
    API -->|"5. Publish Delta"| SYNC["Sync Service<br/>(WebSocket / Long-Poll)"]
    SYNC -->|"6. Notify Missing Hashes"| C2["User's Other Devices"]
    C2 -->|"7. Download Chunks"| CDN["CDN + S3"]
\`\`\`

---

## 3. The 4 Core Engineering Deep Dives

### 1. Direct uploads with scoped authorization
Authorize the operation, then issue a short-lived presigned URL for one staging key. Treat the URL as a bearer credential that may be reused before expiry. Verify size and integrity, finalize an immutable object version and commit metadata before advertising it to other devices.

### 2. Fixed 4 MB Chunking vs. Content-Defined Chunking (FastCDC)
- A 4 MB application chunk here is an independent object. S3 multipart upload uses different rules, including a 5 MiB minimum for nonfinal parts.
- Inserting bytes near the beginning changes which bytes fall into later fixed chunks. Many hashes may change. Office archives can also change compressed entries and offsets during a save.
- Content-defined chunking chooses boundaries from nearby bytes. Once boundaries realign, later chunks can be reused. The amount affected depends on content and chunker settings.

### 3. Per-Tenant Encryption vs. Convergent Encryption Trade-Off
| Approach | How Chunks Are Encrypted | Deduplication Scope | Security Trade-Off |
|---|---|---|---|
| **Tenant-scoped encryption** | Use managed keys and authenticated encryption | Deduplicate authorized content within the tenant before encryption | Keep lookup metadata, key access and permissions isolated |
| **Shared storage across tenants** | Requires an explicitly reviewed storage and key-management design | Potentially global | Equality and access metadata can disclose sensitive information. This design avoids global deduplication |

> [!WARNING]
> **Deduplication scope.** Encrypting the same bytes independently for each tenant typically produces different ciphertext. For this design, scope deduplication to one tenant. Sharing physical storage across tenants requires additional access controls, deletion rules and privacy review.

### 4. Metadata Schema, Offline Conflicts & Chunk GC Race Condition
\`\`\`sql
CREATE TABLE file_versions (
    version_id   BIGSERIAL PRIMARY KEY,
    file_id      UUID NOT NULL,
    version_num  INT NOT NULL,
    chunk_hashes TEXT[] NOT NULL, -- ordered list of SHA-256 content hashes
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (file_id, version_num) -- Guard against duplicate version numbers
);
\`\`\`

- **Offline edits** require a base-version check. In one transaction advance the file head only if it still equals the submitted base, then insert that next version. If the conditional update changes no rows, preserve the upload and offer a conflict copy. Uniqueness alone cannot detect every stale edit.
- **Chunk Garbage Collection (Reference-Counting Race):** Suppose Chunk \`X\` has \`ref_count = 1\`. User A deletes File 1 (dropping \`ref_count\` to \`0\`) at the exact millisecond User B uploads File 2 that deduplicates onto Chunk \`X\`! If the GC worker deletes \`X\` from S3 immediately, File 2 is corrupted!
- Mark an unreferenced chunk and wait through a grace period. Serialize the final reference check and transition to deleting against new references. Once deleting, require a new object generation for new uploads so an old cleanup job cannot erase a reused object.

---

## 4. Check Your Understanding (Interview Q&A)

:::qa Why does fixed-size 4 MB chunking fail to delta-sync a 50 MB file after a 10-byte insertion at the start—and how does FastCDC fix it?
Fixed offsets can change the contents of every later chunk after an insertion. With content-dependent boundaries the splitter can resynchronize. The number of changed chunks varies.
:::

:::qa Why do enterprise cloud storage providers usually disable cross-tenant deduplication?
Sharing across tenants can disclose equality through storage or service behavior. Restrict deduplication queries and references to the tenant and enforce permissions before reuse. Key separation alone cannot secure shared metadata.
:::

:::qa Why is chunking also critical for unreliable mobile/Wi-Fi networks?
With resumable uploads, a client can confirm which parts arrived and retry the missing ones. Limit parallelism to available bandwidth and check the assembled file before publishing.
:::`,
    },
    {
      id: "sd-case-08-ai-agent-platform",
      order: 3,
      short: "Design: Production AI Agent Platform",
      title: "System Design Case Study: Multi-Tenant Production AI Agent Platform",
      level: "Staff",
      readMin: 15,
      sources: [
        { label: "LangChain & LangGraph Docs", url: "https://docs.langchain.com/oss/python/langchain/overview" },
        { label: "AI Engineering from Scratch", url: "https://aiengineeringfromscratch.com/learning-paths" }
      ],
      summary: "Designing an enterprise multi-tenant AI Agent platform (Devin / Cursor / Enterprise Copilot): Firecracker/gVisor sandboxing, Token Pre-Reservation & Reconciliation, Tool-Call Idempotency on crash, SSE Last-Event-ID replay, durable checkpointing, and capacity/cost math.",
      markdown: `# System Design Case Study: Multi-Tenant Production AI Agent Platform

Unlike a 50 ms REST CRUD API, an AI Agent run lasts **10 seconds to 10 minutes**, executes untrusted LLM-generated code/tools, burns real money per token, and must survive pod crashes, flaky client Wi-Fi, and multi-hour human-in-the-loop (HITL) approval pauses.

---

## 1. Capacity & Cost Math (Enterprise Multi-Tenant Scale)

| Metric | Calculation | Estimate |
|---|---|---|
| **Daily Agent Runs** | \`50,000 active users × 4 runs/day\` | \`200,000 runs/day (~2.3 avg/s; ~25 peak starts/s)\` |
| **Concurrent runs** | At sustained 25 starts/s and 60 seconds mean duration | About 1,500 active runs in steady state. Connected streams and paused runs need separate estimates |
| **Tokens per Run** | \`8 agent steps × (6k input + 500 output)\` | \`48k input + 4k output tokens / run\` |
| **Daily inference spend** | \`200k × ($0.144 + $0.060)\` at hypothetical rates of $3 and $15 per million | $40,800 before retries, caching and infrastructure |
| **Sandbox MicroVM Pool** | \`1,500 concurrent × 40% running code × 512 MB RAM\` | \`~600 active Firecracker VMs (~300 GB RAM pool)\` |

---

## 2. Production Architecture

\`\`\`mermaid
flowchart LR
    UI["Web / IDE Client<br/>(SSE + Last-Event-ID)"] --> GW["API Gateway<br/>(Auth + Token Pre-Reserve)"]
    GW --> ORCH["Stateless Agent Workers<br/>(LangGraph Runtime)"]
    ORCH --> STREAM["Redis Streams<br/>(SSE Replay Buffer)"]
    ORCH --> CP[("PostgresSaver<br/>Checkpoints + HITL")]
    ORCH --> LLM["LLM Router<br/>(Prefix Cache + Fallbacks)"]
    ORCH --> SBX["Isolated execution using a Firecracker microVM or gVisor sandbox"]
    ORCH --> MCP["MCP Tool Gateway<br/>(OAuth + Idempotency Keys)"]
    ORCH --> EVAL["OTel + LangSmith +<br/>5% Async RAGAS Evals"]
\`\`\`

---

## 3. The 6 Staff-Level Deep-Dive Decisions

### 1. Isolated Tool Sandboxing (Security #1)
NEVER execute LLM-generated Python/Bash inside your Agent Orchestrator container! Run all code/shell tools inside ephemeral **Firecracker MicroVMs or gVisor sandboxes** with:
- Zero access to host environment variables, IAM metadata (\`169.254.169.254\`), or internal VPCs.
- Strict cgroup limits (1 vCPU, 512 MB RAM, 30s timeout) and egress allowlists.
- Instant teardown after each session so Tenant B never sees Tenant A's \`/tmp\` artifacts.

### 2. Token Pre-Reservation + Post-Call Reconciliation
Request-count rate limiting fails when 1 prompt carries 100k tokens—and checking quotas *after* the LLM call lets 50 parallel requests blow past a tenant's budget simultaneously!
1. **Pre-Reserve (Atomic Redis Lua):** Before calling the LLM, deduct \`estimated_input_tokens + max_output_tokens\` from the tenant's Redis token bucket. Reject with \`429\` immediately if insufficient.
2. **Reconcile** once per operation using authoritative usage. If a stream disconnects before usage arrives, retain the reservation until reconciled. Account for input and output prices separately for monetary limits.
3. **Hard Guardrails:** Enforce per-run \`max_steps = 15\` and \`max_cost_usd = 2.00\` to stop infinite tool loops.

### 3. Durable Checkpointing & Tool-Call Idempotency on Crash
Persist every LangGraph super-step to **PostgreSQL (\`PostgresSaver\`)** so workers remain stateless: if a pod crashes mid-run or pauses 3 hours for human approval (\`interrupt()\`), any healthy worker resumes from the last checkpoint.

> [!WARNING]
> **Worker Crash Before Checkpoint (Double-Execution Bug):** What if Worker A invokes a mutating tool (\`create_jira_ticket\` or \`issue_refund\`), the external API succeeds, and **Worker A crashes 5 ms before saving the checkpoint to Postgres**? When Worker B replays that step, it will call the tool a **second time**!
> **Fix:** Every mutating tool/MCP gateway MUST accept a deterministic idempotency key derived from the run graph:
> Persist the logical operation ID before dispatch. Reuse it on every retry, bind it to the authenticated tenant and arguments and require the destination to enforce it. Recreating new call IDs during replay defeats deduplication.

\`\`\`python
import hashlib

def make_tool_idempotency_key(run_id: str, step_index: int, tool_call_id: str) -> str:
    import json
    raw = json.dumps([run_id, step_index, tool_call_id], separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(raw).hexdigest()[:32]
\`\`\`

### 4. SSE \`Last-Event-ID\` Reconnect Replay
Long-running agent streams routinely drop on mobile networks or corporate proxies. Instead of streaming directly from worker RAM to the HTTP socket:
1. The Agent Worker appends every token/tool event to a **Redis Stream** (\`XADD run:{run_id}:events * payload ...\`), assigning a monotonic stream ID (e.g., \`1735371000-0\`).
2. The SSE Gateway streams events to the client with standard \`id: <stream_id>\` frames.
3. Reauthorize the run on reconnect and read events after the last received ID using XREAD. Deduplicate replayed IDs. If retention has removed the cursor, fetch a current snapshot. Keep subscription separate from starting a new run.

### 5. LLM Provider Resilience & Prompt Caching
Use bounded retries for transient errors. Respect provider retry guidance and route only to approved alternatives. Prefix caching savings depend on eligible shared tokens, hits and provider pricing.

### 6. Continuous Trajectory Evaluation
Sample approved traces for evaluation. Match trajectory metrics to recorded calls and grounding checks to actual evidence. Use reviews for sensitive decisions and protect any telemetry leaving the service.

---

## 4. Check Your Understanding (Interview Q&A)

:::qa Why must an AI Agent platform separate the **Agent Orchestrator** from the **Tool Sandbox**?
Untrusted documents can influence an agent’s tool requests. Keep secrets out of the execution environment, restrict network access, enforce permissions outside the model and set resource limits. Isolation reduces risk and needs monitoring, patching and testing.
:::

:::qa Why is Token Pre-Reservation + Post-Call Reconciliation better than deducting tokens only after an LLM call completes?
Concurrent callers can all observe the same remaining quota. Atomic reservations avoid overcommitting the amount reserved. Hard limits require conservative bounds and handling for interrupted or under-reserved calls.
:::

:::qa How does \`Last-Event-ID\` prevent restarting an expensive AI Agent run when a user's Wi-Fi drops?
By writing agent output events to a short-lived **Redis Stream** with monotonic IDs, the SSE endpoint can resume from the client's \`Last-Event-ID\` header on reconnect—replaying missed tokens without re-invoking the LLM or re-running tools.
:::`,
    }
  ]
});
