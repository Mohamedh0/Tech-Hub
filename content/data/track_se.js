window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "se",
  order: 3,
  name: "Software Engineering",
  icon: "⚙️",
  category: "Engineering",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "GeeksforGeeks SE + Production Practices",
  sourceUrl: "https://www.geeksforgeeks.org/software-engineering/software-engineering/",
  description: "From beginner coding habits to senior engineering rigor: SDLC & Clean Architecture, SOLID & Design Patterns, Testing Pyramid, CI/CD, OWASP Security, and Observability.",
  articles: [
    {
      id: "se-01-sdlc-requirements-agile",
      order: 1,
      short: "SDLC, Agile & Architecture",
      title: "SDLC, Requirements, Cohesion/Coupling & Clean Architecture (Zero to Senior)",
      level: "Foundation",
      readMin: 17,
      sources: [{ label: "GeeksforGeeks SE", url: "https://www.geeksforgeeks.org/software-engineering/software-engineering/" }],
      summary: "Why spaghetti code happens and how Clean/Hexagonal Architecture stops it, SDLC models (Waterfall, Agile/Scrum, Kanban), SLA availability nines, runnable Ports & Adapters Python code, and a sample ADR template.",
      markdown: `# SDLC, Requirements, Cohesion/Coupling & Clean Architecture

> [!NOTE]
> **Beginner Mental Model:** Writing a 200-line script for yourself is like pitching a **camping tent** — you don't need blueprints. Building a production app maintained by 10 engineers for 5 years is like constructing a **skyscraper** — without clean boundaries, changing the plumbing on floor 2 collapses the roof on floor 10!

---

## 1. SDLC Models (How Real Engineering Teams Ship)

| Model | How It Works | Best Fit | Hidden Danger |
| --- | --- | --- | --- |
| **Waterfall** | Linear phases: Requirements → Design → Code → Test → Deploy | Fixed hardware/medical/avionics specs | Discovering a flawed assumption 9 months too late |
| **Scrum** | Sprints of one month or less include planning, Daily Scrums, review and retrospective | Products that benefit from frequent feedback | Treating a review as a one-way demo |
| **Kanban** | Continuous flow board (\`To Do → In Progress → Review → Done\`) with WIP limits | Platform/SRE/Infra teams with reactive work | Harder to promise fixed quarterly launch dates |

### Non-Functional Requirements & "The Nines" of Availability
Every senior design starts by translating vague goals (*"make it fast and reliable"*) into concrete numbers:
- **99% ("Two Nines"):** \`3.65 days / year\` allowed downtime.
- **99.9%** allows 8.76 hours of downtime in a 365-day year.
- **99.99%** allows about 52.6 minutes per year.
- **99.999%** allows about 5.26 minutes per year. These time-based targets specify outcomes. Compare architectures against your failure scenarios and recovery times.

---

## 2. High Cohesion & Low Coupling (The Golden Rule of Modularity)

- **High Cohesion (GOOD):** Every function inside a module belongs tightly together. Example: \`PricingEngine\` calculates discounts, taxes, and totals — it does **not** send emails or parse HTTP headers.
- **Low Coupling (GOOD):** Modules talk through narrow, stable interfaces. Swapping PostgreSQL or Stripe shouldn't force you to edit 30 business-logic files!

---

## 3. Clean / Hexagonal (Ports & Adapters) Architecture

\`\`\`text
HTTP / gRPC / CLI   ──►  1. Transport Layer (Routes, Auth, Pydantic/Zod Validation)
                                 │
                                 ▼
                         2. Domain / Service Layer (Pure Business Rules — ZERO DB/HTTP imports!)
                                 │  (calls abstract Port / Protocol interfaces)
                                 ▼
                         3. Infrastructure Adapters (PostgresRepo, RedisCache, OpenAIClient)
\`\`\`

### Complete Runnable Python Example (Ports & Adapters)

\`\`\`python
from typing import Protocol

# 1. PORT (abstract interface owned by the Domain layer)
class OrderRepository(Protocol):
    def save(self, order_id: str, total_cents: int) -> None: ...
    def get(self, order_id: str) -> int | None: ...

# 2. DOMAIN SERVICE (pure business rules — zero SQL, FastAPI, or HTTP imports!)
class CheckoutService:
    def __init__(self, repo: OrderRepository):
        self.repo = repo

    def place_order(self, order_id: str, subtotal_cents: int, is_vip: bool = False) -> int:
        if subtotal_cents <= 0:
            raise ValueError("Subtotal must be positive")
        discount = subtotal_cents // 10 if is_vip else 0
        final_total = subtotal_cents - discount
        self.repo.save(order_id, final_total)
        return final_total

# 3. ADAPTER (swap PostgresOrderRepo in prod vs InMemoryOrderRepo in 1ms unit tests!)
class InMemoryOrderRepo:
    def __init__(self):
        self._store: dict[str, int] = {}

    def save(self, order_id: str, total_cents: int) -> None:
        self._store[order_id] = total_cents

    def get(self, order_id: str) -> int | None:
        return self._store.get(order_id)

if __name__ == "__main__":
    repo = InMemoryOrderRepo()
    svc = CheckoutService(repo)
    charged = svc.place_order("ord_55", subtotal_cents=5000, is_vip=True)
    print(f"Charged: {charged} cents | Stored: {repo.get('ord_55')} cents")

# Expected Output:
# Charged: 4500 cents | Stored: 4500 cents
\`\`\`

> [!TIP]
> The fake lets us test the discount and storage call locally. No payment occurs. The discount rounds down to whole cents. Test persistence separately with the real adapter.

---

## 4. Sample Architecture Decision Record (ADR Template)

Commit short 1-page ADRs inside \`docs/adr/0001-use-postgres-pgvector.md\` so future teammates know *why* major technical choices were made:

\`\`\`markdown
# ADR-001: Use PostgreSQL + pgvector for Transactional & RAG Vector Storage

- **Status:** Accepted (2026-12-10)
- **Context:** Our SaaS needs ACID storage for tenant orders plus semantic search over ~2M document chunks. Operating both Postgres and a separate vector DB adds sync bugs and ops overhead.
- **Decision** — use pgvector with HNSW. Enforce tenant access separately and test retrieval quality with tenant filters because approximate scans may return too few matches.
- **Alternatives Considered:** Dedicated Pinecone / Qdrant cluster (rejected for v1 due to dual-write consistency & extra infra cost).
- **Consequences:** Single backup/restore story and transactional updates; if embeddings exceed ~50M vectors, we will revisit extracting a dedicated vector store behind our \`Retriever\` Port.
\`\`\`

---

## 5. Clean Architecture Trade-Offs

| Advantages | Limitations |
| --- | --- |
| Millisecond unit tests without databases or HTTP servers | Extra boilerplate (\`Protocol\` + adapters) for tiny CRUD scripts |
| Easy to swap databases, payment SDKs, or LLM providers | Over-abstracting stable libraries can obscure simple code paths |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa What is an Architecture Decision Record (ADR) and why do senior teams write them?
An ADR is a concise 1-page Markdown file committed inside \`docs/adr/\` capturing **Context → Decision → Alternatives Considered → Consequences**. Six months later, new teammates know *why* Postgres or Kafka was chosen instead of guessing or repeating past debates.
:::

:::qa Why does Hexagonal Architecture forbid importing SQLAlchemy or FastAPI inside the Domain layer?
Keep the business rules independent of transport and storage. That lets tests use an in-memory adapter and lets REST, CLI and event handlers call the same service.
:::
`
    },
    {
      id: "se-02-solid-design-patterns",
      order: 2,
      short: "SOLID & Design Patterns",
      title: "SOLID Principles & The 10 Design Patterns Used in Real Production Code",
      level: "Intermediate",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks SE", url: "https://www.geeksforgeeks.org/software-engineering/software-engineering/" }],
      summary: "All 5 SOLID principles with concrete Before (bad) vs After (good) runnable Python code, plus 9 classic GoF Design Patterns + the cloud-native Circuit Breaker resilience pattern.",
      markdown: `# SOLID Principles & Essential Design Patterns

> [!NOTE]
> **Beginner Mistake:** Thinking Design Patterns mean turning simple code into \`AbstractSingletonProxyFactoryBean\`.
> **Senior Mindset:** Design Patterns are simply **reusable names for clean solutions to recurring problems** — apply them *only* when they make code simpler to extend and test!

---

## 1. All 5 SOLID Principles (Plain English)

| Letter | Principle | Plain-English Test |
| --- | --- | --- |
| **S** | **Single Responsibility** | A class/module has **1 reason to change**. Don't mix SQL, HTTP parsing, and PDF generation in one class. |
| **O** | **Open / Closed** | Add a new payment provider or LLM without editing an existing 200-line \`if/elif\` chain — register a new Strategy class! |
| **L** | **Liskov substitution** | Preserve the promised behavior, accepted inputs, results and invariants when replacing a base type with a subtype |
| **I** | **Interface Segregation** | Split fat god-interfaces (\`IMachine\`) into tiny focused ones (\`IPrinter\`, \`IScanner\`). |
| **D** | **Dependency inversion** | High-level rules and infrastructure depend on abstractions. Constructor injection is one way to supply the implementation |

---

## 2. Before (Bad) vs. After (Good): OCP + DIP + Strategy

### ❌ Before: Tightly Coupled \`if/elif\` Chain (Violates Open/Closed & Dependency Inversion)

\`\`\`python
# ❌ BAD: Every new retrieval algorithm forces editing RAGServiceBad!
# These branches can be tested, but each new mode changes the service.
class RAGServiceBad:
    def answer(self, query: str, mode: str) -> list[str]:
        if mode == "bm25":
            return [f"bm25:{query}"]
        elif mode == "hybrid":
            return [f"hybrid:{query}"]
        # Adding "dense_rerank" forces modifying this core service class!
        raise ValueError(f"Unknown mode: {mode}")
\`\`\`

### Inject a strategy through a protocol

The retrievers return labels so you can follow dispatch. They omit ranking and generation.

\`\`\`python
from typing import Protocol

class Retriever(Protocol):
    def search(self, query: str, k: int = 5) -> list[str]: ...

class BM25Retriever:
    def search(self, query: str, k: int = 5) -> list[str]:
        return [f"bm25:{query}"]

class HybridRRFRetriever:
    def search(self, query: str, k: int = 5) -> list[str]:
        return [f"hybrid:{query}"]

class RAGService:
    # Depends on the Retriever abstraction (D), swaps algorithms cleanly (O / Strategy)!
    def __init__(self, retriever: Retriever):
        self.retriever = retriever

    def answer(self, query: str) -> list[str]:
        return self.retriever.search(query, k=5)

if __name__ == "__main__":
    svc_bm25 = RAGService(BM25Retriever())
    svc_hybrid = RAGService(HybridRRFRetriever())
    print("BM25:  ", svc_bm25.answer("vector index"))
    print("Hybrid:", svc_hybrid.answer("vector index"))

# Expected Output:
# BM25:   ['bm25:vector index']
# Hybrid: ['hybrid:vector index']
\`\`\`

---

## 3. The 10 Production Design Patterns You Actually Need

> [!NOTE]
> The list mixes classic object design patterns, related implementation techniques and a distributed systems pattern.

1. **Strategy (GoF Behavioral):** Swap interchangeable algorithms at runtime (e.g., \`TokenBucketLimiter\` vs \`SlidingWindowLimiter\`).
2. **Registry** maps a configuration name to a constructor. A GoF Factory Method delegates product creation to an overridable method.
3. **Builder (GoF Creational):** Step-by-step construction of complex configs/queries (\`QueryBuilder().select(...).where(...).limit(20)\`).
4. **Adapter (GoF Structural):** Wrap a messy 3rd-party SDK (Stripe, Pinecone) behind your own clean domain interface.
5. **Decorator (GoF Structural):** Stack logging, retries, caching, or auth middleware around a handler without modifying it.
6. **Facade (GoF Structural):** One simple method (\`checkout.complete_order()\`) orchestrating Inventory, Payment, and Email.
7. **Observer** lets a subject notify registered listeners. Brokered publish/subscribe further separates publishers from subscribers.
8. **Chain of Responsibility (GoF Behavioral):** HTTP middleware pipeline (\`CORS → Auth → RateLimit → Controller\`).
9. **State** delegates behavior to an object representing the current state. A transition table is another way to implement a state machine.
10. **Circuit Breaker (Cloud Resilience Pattern):** Trips \`OPEN\` on repeated downstream timeouts so one dead API doesn't hang your entire fleet.

---

## 4. Design Pattern Trade-Offs

| Advantages | Limitations |
| --- | --- |
| Shared engineering vocabulary during code reviews & LLD interviews | Prematurely adding Factories/Adapters for 1 implementation bloats code (**YAGNI**) |
| Isolates volatile parts of a system (vendors, algorithms, middlewares) | Extra indirection can make stack traces slightly deeper to trace |

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why is **Composition over Inheritance** preferred in modern software engineering?
Deep inheritance hierarchies (\`Animal → Mammal → Dog → ServiceDog\`) tightly couple subclasses to parent internals and break easily when requirements shift. Composing small focused behaviors via injected interfaces (Strategy/Decorator) keeps classes flexible and trivially testable.
:::

:::qa What are the 3 states of a **Circuit Breaker**?
**CLOSED** (normal traffic flows), **OPEN** (error rate exceeded threshold; requests fail fast immediately without calling the broken downstream), and **HALF-OPEN** (after a cooldown timer, lets a few probe requests through—if they succeed, closes the circuit; if they fail, re-opens!).
:::
`
    },
    {
      id: "se-03-testing-cicd-devops",
      order: 3,
      short: "Testing, CI/CD & Git",
      title: "Testing Pyramid, CI/CD Pipelines, Zero-Downtime Deploys & Migrations",
      level: "Intermediate",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks SE", url: "https://www.geeksforgeeks.org/software-engineering/software-engineering/" }],
      summary: "Testing Pyramid, pytest Fake vs Mock code, Git Trunk-Based Development vs GitFlow, GitHub Actions CI/CD YAML, Rolling/Blue-Green/Canary rollouts, and Expand-and-Contract SQL migrations.",
      markdown: `# Testing Pyramid, Git Workflows, CI/CD & Zero-Downtime Deployments

> [!NOTE]
> **Beginner Mistake:** Manually clicking through your app before pushing to \`main\` and running \`ALTER TABLE DROP COLUMN\` in the same deploy.
> Small releases, compatibility checks and tested rollback plans reduce deployment risk. The test split and durations below are illustrative.

---

## 1. The Testing Pyramid & Fakes vs. Mocks (\`pytest\`)

| Layer | Share | Speed | Runs Against | Best Used For |
| --- | --- | --- | --- | --- |
| **Unit Tests** | ~70% | \`< 5 ms\` | Pure functions / in-memory Fakes | Edge cases, business rules, algorithms |
| **Integration Tests** | ~20% | \`1–5 s\` | Real Postgres/Redis (Testcontainers) | SQL queries, API routes, migrations, serialization |
| **Contract tests** | Can overlap other levels | Varies | Consumer expectations and provider behavior | Detect incompatible interface changes |
| **E2E Tests** | ~10% | \`1–5 m\` | Full browser (Playwright) + live stack | Top 5 critical revenue flows (Signup, Checkout, RAG Chat) |

### Test Design Classics
- **Equivalence Partitioning:** Group inputs that behave identically (e.g. ages \`18–64\`) so you don't write 50 redundant tests.
- **Boundary Value Analysis:** Bugs love edges! For \`1 <= qty <= 100\`, always test \`0, 1, 2, 99, 100, 101\`.

### \`pytest\`: Brittle Mock vs. Clean In-Memory Fake

\`\`\`python
from unittest.mock import MagicMock

class UserService:
    def __init__(self, repo):
        self.repo = repo

    def register(self, email: str) -> dict:
        if self.repo.get(email):
            raise ValueError("Duplicate email")
        user = {"email": email, "active": True}
        self.repo.save(email, user)
        return user

class InMemoryUserRepo:
    def __init__(self):
        self.data: dict[str, dict] = {}
    def get(self, email: str): return self.data.get(email)
    def save(self, email: str, user: dict): self.data[email] = user

# A mock checks a specific interaction. This can be useful if the interaction is the contract.
def test_register_with_mock():
    repo = MagicMock()
    repo.get.return_value = None
    UserService(repo).register("ada@example.com")
    repo.save.assert_called_once_with("ada@example.com", {"email": "ada@example.com", "active": True})

# ✅ CLEAN FAKE: tests real observable state (including duplicate rejection!)
def test_register_with_fake():
    repo = InMemoryUserRepo()
    svc = UserService(repo)
    assert svc.register("ada@example.com")["active"] is True
    assert repo.get("ada@example.com") is not None
    import pytest
    with pytest.raises(ValueError, match="Duplicate email"):
        svc.register("ada@example.com")

# Expected pytest output:
# collected 2 items
# test_users.py ..                                                        [100%]
# 2 passed in 0.02s
\`\`\`

---

## 2. Git Workflows & CI/CD Pipeline (GitHub Actions)

| Workflow | How Branches Work | Best Fit | Trade-Off |
| --- | --- | --- | --- |
| **Trunk-Based Development** | Short-lived feature branches (< 1–2 days) merged via PR into \`main\` behind Feature Flags | Continuous delivery SaaS & web teams | Requires solid automated CI tests on every PR |
| **GitFlow** | Persistent main and develop branches plus temporary release and hotfix branches | Versioned releases | Merge coordination |

### Sample GitHub Actions CI workflow

Save the example tests as \`test_users.py\`. For a real repository install locked project dependencies, restrict token permissions and pin reviewed actions to full commit SHAs.

\`\`\`yaml
name: CI Pipeline
on:
  pull_request:
    branches: [main]
jobs:
  test-and-lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install ruff pytest
      - run: ruff check .
      - run: pytest -q --maxfail=1
\`\`\`

---

## 3. Progressive Deployment Strategies

| Strategy | Mechanism | Rollback Time | Best For |
| --- | --- | --- | --- |
| **Rolling Update** | Replace pods 25% at a time | Minutes | Standard stateless APIs |
| **Blue-green** | Redirect requests to the new environment | Depends on routing and data compatibility | Keeping the previous environment available |
| **Canary** | Increase traffic in stages while monitoring latency and errors | Depends on detection and routing | Limiting exposure |
| **Feature flags** | Enable a feature gradually | Depends on propagation and side effects | Separating deployment and release |

---

## 4. Zero-Downtime Database Migrations (Expand-and-Contract SQL)

During a rolling deploy, **Old Code (v1)** and **New Code (v2)** run simultaneously against the same database! Renaming \`full_name\` → \`display_name\` in one deploy crashes all v1 pods with \`500 Column not found\`!

\`\`\`sql
-- STEP 1 (Expand): Add nullable column; deploy v2 code that dual-writes BOTH columns
ALTER TABLE users ADD COLUMN display_name TEXT;

-- Retire old-only writers first. Reconcile changes made during overlap.
-- Repeat across all ID ranges in separate transactions. Assume full_name remains authoritative.
UPDATE users
SET display_name = full_name
WHERE id BETWEEN 1 AND 10000 AND display_name IS DISTINCT FROM full_name;

-- Verify completeness, resolve source nulls and switch reads. Keep dual writes during rollback window.
ALTER TABLE users ADD CONSTRAINT chk_display_not_null CHECK (display_name IS NOT NULL) NOT VALID;
ALTER TABLE users VALIDATE CONSTRAINT chk_display_not_null;

-- Only after EVERY reader and writer stops using full_name and rollback no longer needs it.
-- Schedule the exclusive lock and check dependent objects first.
ALTER TABLE users DROP COLUMN full_name;
\`\`\`

---

## 5. Check Your Understanding (Interview Q&A)

:::qa When should you consider PostgreSQL CREATE INDEX CONCURRENTLY?
Standard creation blocks writes during the build. Concurrent creation permits ordinary writes but can take more time, wait on transactions and leave an invalid index on failure. Run it outside a transaction block.
:::

:::qa Why split adding and validating a PostgreSQL CHECK constraint?
Adding CHECK with NOT VALID skips the initial scan but still needs a strong lock. New inserts and updates must satisfy the check. VALIDATE CONSTRAINT scans existing rows with a SHARE UPDATE EXCLUSIVE lock compatible with ordinary reads and writes. Plan for lock waits.
:::
`
    },
    {
      id: "se-04-backend-security-observability",
      order: 4,
      short: "Backend, Security & Observability",
      title: "Production Backend APIs, OWASP Security Hardening & Observability",
      level: "Senior",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks SE", url: "https://www.geeksforgeeks.org/software-engineering/software-engineering/" }],
      summary: "Self-contained FastAPI lifespan + GPU semaphore blueprint, AuthN vs AuthZ, argon2id, Sessions vs JWT trade-offs, OWASP Top 10 (SQLi, IDOR, XSS, CSRF, SSRF, Timing), and the 3 Pillars of Observability.",
      markdown: `# Production Backend APIs, OWASP Security & Observability

> [!NOTE]
> **Beginner Mistake:** Storing JWTs in \`localStorage\`, trusting \`user_id\` from the request JSON body, and logging \`print("error:", e)\`.
> **Senior Reality:** Security, concurrency limits, and structured observability must be baked into your API foundation from Day 1!

---

## 1. FastAPI teaching example with simulated identity, database and inference

> [!WARNING]
> This demo authenticates nobody. Keep it local. Starlette uses a shared AnyIO thread limiter for synchronous endpoints, normally 40 tokens. The semaphore below limits simultaneous calls per process. Size batches and inputs, limit waiting work and coordinate all workers sharing the device.

\`\`\`python
from contextlib import asynccontextmanager
from dataclasses import dataclass
import threading
from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel

# --- Lightweight self-contained stubs (replace with asyncpg / JWT / PyTorch in prod) ---
@dataclass
class VerifiedUser:
    user_id: str
    tenant_id: int

class FakeDBPool:
    async def fetchrow(self, query: str, order_id: int, tenant_id: int) -> dict | None:
        return {"id": order_id, "total_cents": 4900} if (order_id == 101 and tenant_id == 7) else None
    async def close(self) -> None: ...

class FakeCrossEncoder:
    def predict(self, pairs: list[tuple[str, str]]) -> list[float]:
        return [0.91 for _ in pairs]

class RerankRequest(BaseModel):
    pairs: list[tuple[str, str]]

async def get_verified_user() -> VerifiedUser:
    return VerifiedUser(user_id="usr_42", tenant_id=7)  # Fixed teaching identity only

GPU_SEMAPHORE = threading.Semaphore(2)  # Two calls per process, no memory guarantee
cross_encoder = FakeCrossEncoder()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load DB pools & ML models ONCE at startup — never per request!
    app.state.db_pool = FakeDBPool()
    try:
        yield
    finally:
        await app.state.db_pool.close()

app = FastAPI(lifespan=lifespan)

# 1. Non-blocking async I/O -> use \`async def\`
@app.get("/v1/orders/{order_id}")
async def get_order(order_id: int, user: VerifiedUser = Depends(get_verified_user)):
    # Assumes every tenant member may read every order. Check object permissions otherwise.
    row = await app.state.db_pool.fetchrow(
        "SELECT id, total_cents FROM orders WHERE id = $1 AND tenant_id = $2",
        order_id, user.tenant_id
    )
    if not row:
        raise HTTPException(status_code=404, detail="Order not found")
    return row

# 2. Blocking GPU/ML inference -> plain \`def\` (threadpool) + Semaphore cap!
@app.post("/v1/rerank")
def rerank_chunks(payload: RerankRequest, user: VerifiedUser = Depends(get_verified_user)):
    with GPU_SEMAPHORE:
        return {"scores": cross_encoder.predict(payload.pairs)}

# Example Responses:
# GET  /v1/orders/101 -> 200 {"id": 101, "total_cents": 4900}
# POST /v1/rerank with {"pairs":[["query","passage"]]} -> 200 {"scores":[0.91]}
\`\`\`

---

## 2. AuthN, AuthZ, Sessions vs. JWT & OWASP Top 10

- **401** means valid credentials are missing. Include an appropriate WWW-Authenticate challenge.
- **403** means the server understood the request and refuses it, for example because an authenticated user lacks permission.
- For new password storage use a maintained Argon2id library with unique random salts and an appropriate work factor. OWASP reserves bcrypt mainly for legacy systems.

### Sessions vs. JWT Trade-Offs

| Mechanism | Advantages | Limitations |
| --- | --- | --- |
| **Server session with a protected cookie** | Server can invalidate the session | Requires a session lookup and CSRF controls |
| **Signed access JWT** | Can be verified locally against trusted keys and expected claims | A signature alone leaves claims readable. Plan revocation and short lifetimes |

### OWASP Production Security Cheat Sheet

| OWASP Vulnerability | Attack Example | Production Defense |
| --- | --- | --- |
| **SQL Injection** | \`email = "' OR 1=1 --"\` | Parameterized queries (\`$1, $2\`) / ORM bindings — NEVER f-strings! |
| **Broken object authorization** | Access outside a user’s permissions | Verify both tenant scope and the requested action on this specific object |
| **XSS (Cross-Site Scripting)** | Injecting \`<script>steal()</script>\` into a comment | Escape HTML output, strict **CSP** header, \`HttpOnly\` cookies |
| **CSRF (Cross-Site Request Forgery)** | Malicious site tricks a logged-in browser into submitting \`POST /transfer\` with auto-attached cookies | Use \`SameSite=Lax/Strict\` cookies, anti-CSRF tokens on state-changing routes, and verify \`Origin\`/\`Referer\` headers |
| **SSRF** | An application fetches an unintended internal destination | Prefer approved destinations, restrict outbound networking, disable redirects and enforce destination checks at connection time |
| **Timing differences** | Secret comparison may reveal information through timing | Use a library comparison such as \`hmac.compare_digest\` for fixed-size authentication values |

---

## 3. Connecting logs, metrics and traces

1. **Structured JSON Logs:** Emit \`{"ts": "...", "level": "INFO", "request_id": "req_9f", "tenant_id": 7, "latency_ms": 18.4}\` — never log passwords, API keys, or raw PII!
2. **Metrics** track request rate, errors and duration. A p99 near four seconds describes the slow tail of requests in the sample. Users can make different numbers of requests.
3. **Distributed traces** connect instrumented operations using propagated context. A waterfall shows recorded spans. Missing instrumentation and sampling can leave gaps.

---

## 4. Check Your Understanding (Interview Q&A)

:::qa Why is storing a JWT in \`localStorage\` riskier than an \`HttpOnly; Secure; SameSite=Lax\` cookie?
Same-origin JavaScript can read tokens from local storage. HttpOnly prevents direct script access to the cookie, but malicious scripts can still make authenticated requests. Prevent XSS and apply CSRF controls as well.
:::

:::qa Why isn't \`SameSite=Lax\` alone always sufficient to stop CSRF on every endpoint?
\`SameSite=Lax\` still sends cookies on top-level cross-site \`GET\` navigations. If a buggy API performs state-changing mutations on a \`GET\` endpoint (e.g., \`GET /delete-account\`), an attacker can still trigger it via a plain link—always keep mutations strictly on \`POST/PUT/DELETE\` and add CSRF tokens for sensitive forms.
:::
`
    }
  ]
});
