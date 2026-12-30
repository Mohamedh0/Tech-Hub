window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "sysdesign",
  order: 4,
  name: "System Design & Scale",
  icon: "🌐",
  category: "Architecture",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "Designed to Scale + Distributed Systems",
  sourceUrl: "https://designed-to-scale.vercel.app/#/request-lifecycle/1",
  description: "From first HTTP request to global scale: DNS/TCP/TLS/CDN, Load Balancing & Caching, Kafka/Outbox/Rate Limiting, CAP/Raft Consensus, and 4 complete System Design blueprints.",
  articles: [
    {
      id: "sd-01-request-lifecycle",
      order: 1,
      short: "Request Lifecycle & Networking",
      title: "Anatomy of a Web Request: DNS, TCP, TLS 1.3, HTTP/3 & CDN (Designed to Scale)",
      level: "Foundation",
      readMin: 15,
      sources: [{ label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }],
      summary: "Beginner-to-senior walkthrough of every millisecond from hitting Enter to pixels on screen: DNS hierarchy, Anycast vs GeoDNS, TCP handshake & Keep-Alive, TLS 1.3, HTTP/2 vs HTTP/3 QUIC, CDN, L7 LB, Redis, SQL pools, Kafka/Outbox, and Browser Rendering.",
      markdown: `# Anatomy of a Web Request (Designed to Scale Deep Dive)

This example traces one possible HTTPS request through ten stages. A cached response may avoid the network entirely. A reused connection can skip DNS and connection setup, and many endpoints need neither a database nor an event log.

> [!NOTE]
> **Beginner Mental Model:** Sending an HTTPS request is like mailing an **armored courier package** across the world:
> 1. **DNS** looks up the recipient's street address (IP).
> 2. **TCP** establishes an ordered byte stream. Delivery can still fail if the connection breaks.
> 3. **TLS** lets the browser verify the site identity and protect traffic against reading or undetected modification in transit.
> 4. **CDN** checks if a local warehouse down the street already has a copy so you do not fly overseas.

The diagram below illustrates a possible path. Timings are hypothetical.

---

## 1. Complete 10-Stage Journey of an HTTPS Request

\`\`\`mermaid
flowchart LR
    C["Browser / App<br/>(Stage 10: DOM/CSSOM/Paint)"] -->|"1. DNS (~15 ms)"| DNS["Recursive DNS<br/>(Anycast / GeoDNS)"]
    C -->|"HTTP/2 over TCP and TLS, or HTTP/3 over QUIC"| CDN["5. CDN / Edge WAF PoP"]
    CDN -->|"Cache Miss"| LB["6. L7 Load Balancer<br/>+ Rate Limiter"]
    LB --> API["7. Stateless API Fleet"]
    API -->|"8. Cache-Aside (<1 ms)"| REDIS["Redis Cluster"]
    API -->|"9. SQL Pool (~10 ms)"| DB[("Postgres Primary + Replicas")]
    API -->|"10a. Async Event"| Q["Kafka / Outbox"]
\`\`\`

---

## 2. Stage-by-Stage Internals (All 10 Stages)

### Stage 1: DNS Resolution (Domain → IP)
1. The browser may reuse a cached answer. Cache lifetimes and DNS behavior vary with settings.
2. Depending on configuration, a browser may consult the operating system resolver or a configured DNS service. Local sources can include a hosts file and cached results.
3. **Recursive Resolver Hierarchy:** If uncached locally, the query goes to a Recursive Resolver (ISP, Cloudflare \`1.1.1.1\`, Google \`8.8.8.8\`), which walks **Root (\`.\`)** → **TLD (\`.com\`)** → **Authoritative Nameserver** to return an \`A\` (IPv4) or \`AAAA\` (IPv6) record with a **TTL**.

| Routing Mechanism | How It Works | Strengths | Limitations |
|---|---|---|---|
| **GeoDNS** | Returns addresses according to estimated client or resolver location | Regional traffic steering | Caching and location errors make this insufficient to enforce residency |
| **Anycast** | Multiple sites advertise the same prefix | Routing changes need no new DNS answer | BGP policy determines site choice. Convergence takes time and can reset connections |

### Stage 2: TCP 3-Way Handshake & Connection Reuse
- \`Client → SYN\` → \`Server → SYN-ACK\` → \`Client → ACK\` consumes **1 full Round-Trip Time (RTT)** before a single byte of application data moves.
- **TCP Slow Start:** New connections start with a small congestion window (\`IW10 ≈ 14 KB\`) and ramp up over multiple RTTs.
- **Connection reuse** can save setup round trips. The time saved depends on network latency, protocol, resumption and server policy. Reuse a client pool when requests share appropriate settings and credentials.

### Stage 3: TLS 1.3 Handshake (Authentication + Key Exchange + Bulk Crypto)
- A fresh TLS 1.3 handshake commonly takes one round trip after the transport is ready. An extra handshake exchange can increase this. Some resumed sessions permit early data, which requires application-specific replay protections.
- **Example of a certificate-authenticated TLS 1.3 connection**
  - **Authentication (RSA or ECDSA):** The server signs the handshake transcript with its private key, and the client verifies the signature against the server's X.509 certificate chain trusted by OS/browser Root CAs.
  - **Key agreement.** In an ephemeral Diffie-Hellman exchange, both endpoints derive shared key material. This can provide forward secrecy for ordinary application traffic when ephemeral secrets are discarded.
  - **Record protection.** A negotiated authenticated encryption algorithm such as AES-GCM or ChaCha20-Poly1305 protects the application data.

### Stage 4: HTTP/1.1 vs. HTTP/2 vs. HTTP/3 (QUIC)

| Version | Transport | Key Improvement | Remaining Limitation |
|---|---|---|---|
| **HTTP/1.1** | TCP | Persistent connections | Pipelining permits multiple outstanding requests but requires ordered responses. Browsers commonly use multiple connections |
| **HTTP/2** | TCP | Streams share a connection | A gap in TCP delivery delays later bytes even for unrelated streams |
| **HTTP/3** | QUIC over UDP | Independent stream ordering and possible connection migration | Congestion is shared and UDP may be blocked |

### Stage 5: CDN & Edge WAF PoP
- For public immutable assets, a changed content hash creates a new URL. A long freshness lifetime allows reuse of older URLs without promising a particular hit rate.
- A web application firewall can filter suspicious traffic. Keep validation and authorization at the origin.
- For sensitive responses use \`Cache-Control: no-store\` and verify shared-cache behavior. \`private\` prevents shared storage but permits a private cache. A Set-Cookie header alone does not forbid storage.

> [!WARNING]
> Test personalized pages under different identities. An incorrect shared cache key or policy can expose one user’s response to another.

### Stage 6: L7 Load Balancer & Rate Limiter
- On a CDN cache miss (or dynamic API call), traffic hits an **L7 Load Balancer** (Envoy, Nginx, AWS ALB) that terminates TLS (or re-encrypts via mTLS), enforces **per-tenant rate limits** (Token Bucket / Sliding Window), validates JWTs at the edge, and routes \`/v1/orders/*\` vs \`/v1/search/*\` to healthy backend pods using **Least Connections** or **Power of Two Choices (P2C)**.

### Stage 7: Stateless API Fleet
- Horizontally auto-scaled stateless application containers (FastAPI, Go, Java, Node.js) hold **zero local user session state** in memory. Any pod can serve any request, enabling rolling deploys, spot instances, and instant replacement on crash.

### Stage 8: Distributed Cache Layer (Redis Cluster)
- With a 95% hit rate, only one in twenty eligible reads misses. This reduces those database lookups by a factor of twenty if each miss needs one lookup. Writes and unrelated traffic are unchanged.

### Stage 9: SQL Connection Pool & Primary/Replica Database
- A connection pool reuses database connections. Set its size from measured capacity, including all application replicas. A request may queue for an available connection.
- Replicas can serve reads where staleness is acceptable. Route reads requiring immediate visibility to a suitable consistency path.

### Stage 10: Async Event Offloading (Kafka / Outbox) & Browser Rendering Pipeline

#### Stage 10a: Backend Async Offloading (Kafka / Outbox)
Record the business update and event in one transaction. Relay the event asynchronously. This removes downstream processing from the request path and requires retry-safe consumers.

#### Stage 10b: Browser Rendering Pipeline (Critical Rendering Path)
For an HTML navigation, the following activities may overlap or repeat. A JSON API response alone does not cause a new HTML document to be rendered.
1. **DOM Construction:** Browser parses HTML tokens into the Document Object Model tree.
2. **CSSOM Construction:** Browser parses stylesheets into the CSS Object Model (render-blocking until ready).
3. **Render Tree:** Combines visible DOM nodes with computed CSSOM rules (excluding \`display: none\`).
4. **Layout (Reflow):** Computes exact \`(x, y, width, height)\` box geometry for every element.
5. **Paint and composite** produce the displayed frame. Layering and timing vary by browser and device.

---

## 3. Illustrative latency budget

Assume sequential costs. The edge row includes request and response transit after setup. Both scenarios use the same 40 ms client-edge round trip. A cache hit avoids origin work.

| Stage | Cold Connection (First Visit, Cross-Region) | Warm Connection (Keep-Alive + Edge Cache Hit) | Engineering Optimization |
|---|---|---|---|
| **1. DNS Lookup** | \`25 ms\` | \`0 ms\` (Browser/OS cache) | Anycast DNS + appropriate TTL (300s) |
| **2. TCP Handshake** | \`40 ms\` (1 RTT) | \`0 ms\` (Keep-Alive reuse) | Terminate TCP at nearest Edge PoP |
| **3. TLS** | 40 ms | 0 ms on an already open connection | Reuse when appropriate |
| **4–5. Request transit and edge work** | 55 ms | 48 ms | Includes 40 ms network round trip |
| **6-7. L7 LB + API** | \`12 ms\` | \`0 ms\` (Bypassed on CDN hit) | Stateless Go/FastAPI + P2C routing |
| **8-9. Redis + SQL Pool** | \`18 ms\` (Cache miss + indexed SQL) | \`0 ms\` | PgBouncer + covering indexes + Redis |
| **10. Browser Render** | \`60 ms\` (DOM + CSSOM + Layout + Paint) | \`25 ms\` (Cached CSS/JS) | Inline critical CSS + \`defer\` scripts |
| **Total time to pixels** | **250 ms** | **73 ms** | About 3.4 times as long on the cold path |

---

## 4. Measuring connection milestones

\`\`\`bash
# 1. Trace DNS resolution path and TTL
dig +trace +stats example.com

# curl reports cumulative elapsed times in this single-request example.
curl -w "dns: %{time_namelookup}s | tcp: %{time_connect}s | tls: %{time_appconnect}s | ttfb: %{time_starttransfer}s | total: %{time_total}s\\n" \\
  -o /dev/null -s https://example.com

# 3. Inspect TLS 1.3 cipher suite and ECDHE key exchange
openssl s_client -connect example.com:443 -tls1_3 -brief </dev/null
\`\`\`

> [!TIP]
> On this fresh connection, subtract time_connect from time_appconnect to estimate TLS setup. The gap to time_starttransfer also includes request and response transit. Use server instrumentation for backend time.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why does a TLS 1.3 connection use more than one cryptographic operation?
In a typical certificate-based connection, the browser authenticates the server, the endpoints establish shared traffic keys and authenticated encryption protects records. The negotiated algorithms and whether a session is resumed determine the exact steps.
:::

:::qa What is the difference between GeoDNS and Anycast routing?
GeoDNS can vary the returned IP by location. Anycast relies on routing policy to choose among sites advertising a shared prefix. Neither guarantees the nearest healthy server.
:::

:::qa Why can a single dropped packet degrade HTTP/2 performance more severely than HTTP/3?
TCP holds later bytes behind a gap. QUIC orders data within individual streams. A lost packet can carry frames from multiple streams and congestion control can affect the whole connection.
:::`,
    },
    {
      id: "sd-02-load-balancing-caching",
      order: 2,
      short: "Load Balancing & Caching",
      title: "Load Balancing (L4/L7), Consistent Hashing & Multi-Tier Caching",
      level: "Intermediate",
      readMin: 15,
      sources: [{ label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }],
      summary: "Horizontal scaling with L4 vs L7 Load Balancers, Consistent Hashing with Virtual Nodes, Multi-Tier Caching (Browser → CDN → Redis → DB Buffer Pool), Cache-Aside vs Write-Through vs Write-Back, and defeating Cache Stampede, Penetration & Avalanche.",
      markdown: `# Load Balancing, Consistent Hashing & Multi-Tier Caching

Scaling a backend from 100 QPS to 100,000 QPS rests on two pillars: **distributing work evenly** across stateless servers (Load Balancing) and **avoiding redundant work** by storing hot results closer to the caller (Multi-Tier Caching).

> [!NOTE]
> **Beginner Mental Model:** When 1 cashier at a supermarket gets a 50-person line, you open **10 checkout lanes** (Horizontal Scaling) and put a **Greeter** at the front pointing shoppers to the shortest line (**Load Balancer**). Keeping bottled water right next to the entrance so shoppers never walk to Aisle 19 is **Caching**.

---

## 1. L4 vs. L7 Load Balancers & Routing Algorithms

| Feature | L4 Load Balancer (TCP/UDP — AWS NLB, HAProxy TCP, Maglev) | L7 Load Balancer (HTTP/gRPC — Envoy, Nginx, AWS ALB) |
|---|---|---|
| **Visibility** | Typically routes by transport flow. Some products also terminate TLS | Uses application fields such as path or headers when available |
| **Throughput** | Millions of packets/sec with minimal CPU overhead | Slightly higher CPU cost, dramatically smarter routing |
| **Smart Routing** | None (connection-level only) | Route \`/v1/llm/*\` → GPU fleet, \`/v1/auth/*\` → Auth fleet, 5% Canary rollouts, header-based sticky sessions |
| **Connection Pooling** | Passes client TCP connection straight through | Can maintain warm HTTP/2 keep-alive pools to backend pods |

### Choosing the Right Routing Algorithm
- **Weighted round robin** rotates assignments using fixed weights. Uneven job durations can still create queues.
- **Least connections** compares active connections across eligible servers. **Power of two choices** samples two and selects the less loaded one under a chosen metric. Multiplexed connections may carry very different loads.
- **Consistent Hashing with Virtual Nodes:** Maps servers and keys onto a \`[0, 2³²)\` hash ring with **100–200 virtual nodes** per physical server. When 1 of 10 cache nodes crashes, only **~10% of keys** remap (versus ~90% with naive \`hash(key) % N\`), preventing catastrophic cache misses.

---

## 2. Multi-Tier Caching Architecture (Browser → CDN → Redis → DB Buffer Pool)

A service can use several tiers. The timings are illustrative. Each tier needs a reason to exist and an invalidation policy.

\`\`\`mermaid
flowchart LR
    U["1. Browser Cache<br/>(0 ms, Private/Static)"] -->|"Miss"| CDN["2. CDN Edge PoP<br/>(5-15 ms, Public/Static)"]
    CDN -->|"Miss"| API["Stateless API"]
    API -->|"3. Distributed Cache<br/>(0.5-2 ms, Redis Cluster)"| REDIS["Redis RAM"]
    API -->|"Cache Miss"| DB["4. Postgres Buffer Pool<br/>(1-5 ms RAM / 10-30 ms SSD)"]
\`\`\`

| Cache Tier | Typical Latency | Scope | Best Stored Data | Invalidation Mechanism |
|---|---|---|---|---|
| **1. Browser Cache** | \`0 ms\` (local) | Single user/device | Content-hashed JS/CSS/images, fonts | Immutable URLs (\`app.9c2f.js\`) + \`ETag\` |
| **2. CDN Edge PoP** | \`5–15 ms\` | Regional users | Public HTML pages, media, public GET APIs | TTL + Purge API + \`stale-while-revalidate\` |
| **3. Distributed Cache (Redis)** | \`0.5–2 ms\` | Entire backend fleet | Sessions, hot user/product objects, rate limits | Cache-Aside delete + jittered TTL |
| **4. DB Buffer Pool (InnoDB / Shared Buffers)** | \`1–5 ms\` (RAM hit) vs \`15 ms\` (disk) | Database instance | Hot B-Tree index pages & table blocks | Managed automatically by DB engine (LRU / Clock-sweep) |

### Worked example of mean latency
Suppose the entire hit path takes 1 ms and the entire miss path takes 25 ms. In this two-value model the 99th percentile is 25 ms in both scenarios.
- At **95% hit rate**: \`Avg = 0.95(1) + 0.05(25) = 2.2 ms\` (DB sees **5%** of traffic).
- At **50% hit rate**: \`Avg = 0.50(1) + 0.50(25) = 13.0 ms\` (DB sees **50%** of traffic — **10× higher DB load!**).

---

## 3. The 4 Caching Strategies Compared

| Strategy | Read / Write Flow | Pros | Cons / Caveats |
|---|---|---|---|
| **Cache-Aside (Lazy Loading)** | Read: check Redis → miss → read DB → write Redis. Write: update DB → **delete** Redis key. | Only caches actually requested data; system survives Redis outage (degraded). | Cold first read; brief staleness window on concurrent read-write race (see below). |
| **Write-Through** | Application writes synchronously to Cache and DB together on every mutation. | Keeps cache tightly aligned with writes routed through the cache layer; fast subsequent reads. | Higher write latency; pollutes RAM with cold writes; **NOT strictly "never stale"**—out-of-band DB writes, partial failures between DB commit and cache write, or concurrent write races can still desynchronize cache and DB! |
| **Write-Back (Write-Behind)** | Write updates Cache immediately; async worker flushes dirty keys to DB in batches. | Massive write throughput (view counters, IoT telemetry, likes). | **Data loss risk** if cache node crashes before async flush completes. |
| **Refresh-Ahead** | Background job asynchronously refreshes hot keys shortly *before* TTL expires. | Eliminates user-facing miss spikes on hot keys. | Hard to predict which keys will stay hot; wastes DB queries if access drops. |

> [!WARNING]
> **Cache-Aside Read-Write Race Condition:** Even when writes *delete* the Redis key, a subtle race exists:
> 1. Request A misses Redis and reads old value \`v1\` from Postgres.
> 2. Request B updates Postgres to \`v2\` and deletes the Redis key.
> 3. Request A finally wakes up and writes stale \`v1\` into Redis!
> A TTL limits how long a stale fill remains. A version comparison needs a retained version marker even when the cached value is deleted. Otherwise the old fill sees an empty key and succeeds. Delayed deletion alone can still race a slower reader.

---

## 4. Defeating the 3 Classic Cache Outages

| Outage Mode | Root Cause | Production Fixes |
|---|---|---|
| **1. Cache Stampede (Thundering Herd)** | A viral homepage key expires at \`12:00:00\`; 8,000 concurrent requests miss Redis and fire the identical heavy SQL query simultaneously, crushing Postgres. | **Request Coalescing (\`singleflight\`)** so only 1 worker queries Postgres while the other 7,999 await its result + **Jittered TTLs** (\`300s + random(0, 60s)\`). |
| **2. Cache Penetration** | A bot or bug queries 100,000 non-existent IDs (\`id = -1, -2, ...\`) that exist in neither Redis nor Postgres, punching straight through to SQL on every call. | Cache short-lived negative \`NULL\` placeholders (30–60s TTL) + place a **Bloom Filter** in front of Redis. |
| **3. Cache Avalanche** | Thousands of keys loaded at startup share the exact same TTL and expire simultaneously (or a Redis shard restarts cold). | Add random TTL jitter to every write, run Redis Sentinel/Cluster HA with replicas, and protect Postgres with a Circuit Breaker. |

> [!TIP]
> **Bloom Filter Deletion Caveat:** A standard Bloom Filter guarantees **zero false negatives** (if it says "not present", the key definitely does not exist) with tiny RAM overhead, **but it does NOT support deletion!** Clearing a bit from \`1\` to \`0\` could corrupt hashes shared by other existing keys, causing false negatives. When keys are deleted frequently, use a **Counting Bloom Filter** (stores small counters instead of single bits) or periodically rebuild the filter asynchronously.

---

## 5. Practical Implementation: Request Coalescing (\`singleflight\`) in Python

\`\`\`python
import asyncio

class SingleFlight:
    """Share work within one event loop. Include authorization scope in the key."""
    def __init__(self):
        self._inflight: dict[str, asyncio.Future] = {}

    async def do(self, key: str, loader):
        task = self._inflight.get(key)
        if task is None or task.done():
            task = asyncio.create_task(loader())
            self._inflight[key] = task
            def finished(done):
                if self._inflight.get(key) is done:
                    del self._inflight[key]
                if not done.cancelled():
                    done.exception()  # Observe errors even if all callers left
            task.add_done_callback(finished)
        # Cancelling one caller leaves work available to the other callers.
        return await asyncio.shield(task)


\`\`\`

---

## 6. Check Your Understanding (Interview Q&A)

:::qa On a DB update in Cache-Aside, why is **deleting** the Redis key safer than **updating** the Redis key with the new value?
Suppose Request A updates DB to \`v1\` and Request B updates DB to \`v2\`, but due to OS scheduling, B writes \`v2\` to Redis *before* A writes \`v1\` to Redis. Now DB holds \`v2\` while Redis is stuck serving stale \`v1\` until TTL expiry. Deleting the key forces the next read to reload the latest truth from DB—and pairing it with a short TTL limits any read-write race window.
:::

:::qa Why use multiple virtual nodes per physical cache server?
Multiple positions spread a server’s share over different parts of the ring. More positions can reduce imbalance but do not distribute one hot key. Measure skew with representative keys and traffic.
:::

:::qa Why can Write-Through caching still serve stale data in production?
Write-Through only updates the cache for writes passing through that application path. Direct SQL migrations, admin scripts, secondary services writing to the DB, or a crash between the DB commit and Redis write can leave the cache diverged unless you also enforce TTLs or CDC-driven invalidation.
:::`,
    },
    {
      id: "sd-03-queues-outbox-reliability",
      order: 3,
      short: "Queues, Outbox & Reliability",
      title: "Async Queues (Kafka/SQS), Transactional Outbox, Idempotency & Rate Limiting",
      level: "Senior",
      readMin: 15,
      sources: [{ label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }],
      summary: "Why synchronous chains fail, Kafka vs SQS/RabbitMQ, solving the Dual-Write Bug with Transactional Outbox + ACID Idempotent Consumers, Sliding Window Counter & Token Bucket Lua Rate Limiters, Fail-Open vs Fail-Closed, Backoff + Jitter, and Circuit Breakers.",
      markdown: `# Async Messaging, Outbox, Idempotency & Rate Limiting

In a sequential chain, latencies add. If all four services are necessary and outages independent, four availabilities of 99.9% yield \`0.999⁴ ≈ 99.60%\`. Moving optional work to a queue trades immediate completion for separate delivery and retry handling.

> [!NOTE]
> **Beginner Mental Model:** When you order a pizza, the cashier takes your payment and hands you a receipt in **10 seconds**—they do not lock the cash register for 25 minutes waiting for the oven. They clip a ticket onto the **Kitchen Rail** so chefs bake asynchronously while the cashier serves the next 100 customers. That ticket rail is **Kafka / SQS**.

---

## 1. Task Queue (SQS / RabbitMQ) vs. Distributed Event Log (Apache Kafka)

| Dimension | Task Queue (SQS, RabbitMQ, BullMQ) | Distributed Log (Kafka, Redpanda) |
|---|---|---|
| **Message lifecycle** | Completion may require acknowledgement or explicit deletion. Redelivery is possible | Retention and compaction policies control history independently of consumer offsets |
| **Fan-Out to Multiple Services** | Requires extra SNS topics or exchanges | Multiple independent **Consumer Groups** (Billing, Analytics, Search) read the same stream at their own offsets |
| **Ordering** | Best-effort (or lower-throughput FIFO queues) | Strict ordering **within each Partition** (keyed by \`order_id\` or \`user_id\`) |
| **Replayability** | None once ACKed | Rewind consumer offset to reprocess historical events after a bug fix |
| **Best For** | Emails, PDF jobs, webhooks, retryable tasks | Event-driven architectures, CDC, clickstreams, real-time ML pipelines |

---

## 2. Solving the Dual-Write Bug: Transactional Outbox + ACID Idempotent Consumer

### The Classic Distributed Bug
\`\`\`python
# WRONG (DUAL WRITE): What if the pod crashes between commit() and publish()?
db.execute("INSERT INTO orders (id, amount_cents) VALUES (%s, %s)", (order_id, 9900))
db.commit()
# <--- CRASH HERE! Order is saved in Postgres, but Kafka NEVER receives the event!
kafka.publish("order.created", {"order_id": order_id})
\`\`\`

### The Production Solution (Transactional Outbox + Debezium CDC)

\`\`\`mermaid
flowchart LR
    API["Order Service"] -->|"Single ACID TX:<br/>orders + outbox_events"| PG[("PostgreSQL")]
    PG -->|"WAL Tail (Debezium CDC)<br/>or Relay Poller"| KAFKA["Apache Kafka<br/>(order.created)"]
    KAFKA -->|"At-Least-Once"| CONS["Billing Consumer"]
    CONS -->|"Single ACID TX:<br/>processed_events + invoices"| PG2[("Billing DB")]
    CONS -->|"Fail 5x"| DLQ["Dead-Letter Queue"]
\`\`\`

1. **Producer Side (Atomic Outbox):** Inside **ONE** Postgres ACID transaction, execute both \`INSERT INTO orders\` **AND** \`INSERT INTO outbox_events (id, topic, payload)\`. Either *both* commit or *neither* commits.
2. **Relay / CDC:** A background Relay Worker (or **Debezium CDC** reading Postgres's Write-Ahead Log) publishes outbox rows to Kafka. Because the relay might crash right after publishing but before marking the row sent, delivery is **At-Least-Once** (duplicates *will* happen).
3. **Consumer Side (Same-TX Deduplication):** The consumer MUST insert the event's unique \`event_id\` into \`processed_events\` **inside the exact same local ACID database transaction** as its business state update!

\`\`\`sql
-- PostgreSQL. Use a unique constraint on event_id and bind the named parameters in your client.
BEGIN;

WITH claimed AS (
  INSERT INTO processed_events (event_id, processed_at)
  VALUES (:event_id, NOW())
  ON CONFLICT (event_id) DO NOTHING

  RETURNING event_id
)
INSERT INTO invoices (order_id, amount_cents)
SELECT :order_id, :amount_cents FROM claimed;

COMMIT;
\`\`\`

> [!WARNING]
> On a duplicate, \`claimed\` returns no rows so the invoice insert writes nothing. Acknowledge only after commit. Retain deduplication records through the replay window and use separate idempotency controls for external effects.

---

## 3. Production Rate Limiting: Token Bucket vs. Sliding Window Counter

### Sliding Window Counter Formula
Two counters per key approximate a rolling window by assuming requests were spread uniformly in the previous window. Bursts near a boundary can make the estimate too high or too low.

\`\`\`text
weighted_count = prev_window_count * (1 - elapsed_fraction) + curr_window_count
\`\`\`

**Worked Example (Limit = 100 req/min, current time = 00:15 into minute 2):**
- Previous minute (00:00–01:00) count = \`84\`
- Current minute (01:00–01:15) count = \`36\`
- \`elapsed_fraction = 15 / 60 = 0.25\` → weight on previous window = \`1 - 0.25 = 0.75\`
- \`weighted_count = 84 * 0.75 + 36 = 63 + 36 = 99 <= 100\` → **ALLOW** (the next request hits \`100\`, and the one after returns \`429 Too Many Requests\`).

### Atomic Redis Lua Script (Sliding Window Counter)
Run this on one Redis primary. In Cluster both keys must share a hash slot. Generate keys and weights from a consistent clock, validate arguments first and keep each counter through the following window.

\`\`\`lua
-- KEYS[1] = prev_window_key, KEYS[2] = curr_window_key
-- ARGV[1] = limit, ARGV[2] = weight (1 - elapsed_fraction), ARGV[3] = ttl_seconds
local prev = tonumber(redis.call("GET", KEYS[1]) or "0")
local curr = tonumber(redis.call("GET", KEYS[2]) or "0")
local limit = tonumber(ARGV[1])
local weight = tonumber(ARGV[2])

local estimated = prev * weight + curr
if estimated + 1 > limit then
    return 0 -- 429 Too Many Requests
end

local new_curr = redis.call("INCR", KEYS[2])
if new_curr == 1 then
    redis.call("EXPIRE", KEYS[2], tonumber(ARGV[3]))
end
return 1 -- Allowed
\`\`\`

### Fail-Open vs. Fail-Closed When Redis Is Unreachable

| Policy | Behavior When Redis Fails | When to Choose |
|---|---|---|
| **Fail open** | Use a bounded local fallback | Lower-risk reads where limited extra traffic is acceptable |
| **Fail-Closed** | Reject requests with \`503\` / \`429\` | High-cost or security-critical endpoints (expensive GPU/LLM inference, SMS OTP sending, brute-force password endpoints) where unbounded traffic could cause financial or security damage. |

---

## 4. Resilience Patterns: Jitter, Circuit Breakers & DLQs
- **Exponential Backoff + Full Jitter:** If a service blips for 2 seconds and 10,000 clients retry at exact \`1s, 2s, 4s\`, synchronized retry storms crush it again. Randomize retries: \`sleep = random(0, min(max_delay, base * 2^attempt))\`.
- **Circuit Breaker:** \`CLOSED\` (healthy) → trips \`OPEN\` when error rate exceeds threshold (fails fast in \`0 ms\` instead of exhausting thread pools) → \`HALF-OPEN\` sends limited probe requests after cooldown.
- **Dead-Letter Queue (DLQ):** Poison messages that fail 5 retries move to a DLQ with alerting so they never block healthy traffic.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why does a consumer need deduplication when a publisher retries?
If an acknowledgement is lost, a publisher may retry an already completed operation. An at-least-once system allows duplicates. Broker transactions have specific boundaries. Coordinate processing with each external destination.
:::

:::qa When should you choose Token Bucket over Sliding Window Counter?
A token bucket permits bursts up to capacity while refilling at a chosen rate. The two-counter sliding window estimates recent volume in constant space per key. A strict rolling count requires more information, such as timestamps.
:::

:::qa Why is Debezium CDC (tailing Postgres WAL) often preferred over a polling Outbox Relay worker?
A polling relay trades database reads for lower delay as the polling interval decreases. Logical decoding streams changes from PostgreSQL. Monitor replication lag and retained WAL if the consumer slows or stops.
:::`,
    },
    {
      id: "sd-04-distributed-consensus-cap",
      order: 4,
      short: "CAP, Consistency & Consensus",
      title: "Distributed Systems: CAP, PACELC, Quorum Math & Raft Consensus",
      level: "Senior",
      readMin: 14,
      sources: [{ label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }],
      summary: "CAP & PACELC explained without jargon, Consistency models (Linearizable to Eventual), Leaderless Quorum math & caveats (Cassandra/Riak vs leader-based Paxos DynamoDB), Raft leader election + log up-to-date check + ReadIndex, and Fencing Tokens.",
      markdown: `# Distributed Systems Theory: CAP, Quorums, Raft & Fencing Tokens

Building reliable distributed databases, locks, and coordination services means designing for an uncomfortable truth: **networks drop packets, clocks drift, and JVM/Python processes can freeze for 15 seconds during a garbage-collection pause**.

> [!NOTE]
> **Beginner Mental Model:** Imagine two bank branches (London and Tokyo) connected by a phone line. Suddenly a shark bites the undersea cable (**Network Partition**). A customer walks into Tokyo asking to withdraw \$500:
> - **Choose Consistency (CP):** Tokyo refuses the withdrawal until the cable is fixed, because it cannot be sure the customer did not already empty the account in London 2 seconds ago.
> - **Choose Availability (AP):** Tokyo lets the customer withdraw \$500 anyway and reconciles the overdraft later when the cable is repaired.

---

## 1. CAP & PACELC Theorems

- **CAP theorem.** During a partition, a system cannot guarantee both linearizability and an eventual response to every request received by a non-failing node. This definition of availability is different from monthly uptime.
- **PACELC** extends the discussion to healthy networks. Coordination across regions can increase latency even without a partition. The cost depends on which replicas must respond.

| System | Replication Model | During Partition (P) | Normal Operation (E) |
|---|---|---|---|
| **etcd / Consul / CockroachDB** | Leader-based **Raft** | **CP** (minority partition stops accepting writes) | **EC** (majority commit before ACK) |
| **DynamoDB** | Managed partitions | Behavior depends on operation and replication mode | Tables and local secondary indexes support optional strongly consistent reads. Global secondary indexes use eventual reads. |
| **Cassandra** | Tunable consistency | An operation can fail if it cannot reach the requested replicas | ONE and QUORUM make different latency and availability trade-offs. |

> [!WARNING]
> The original Dynamo paper describes a design, not the contract of every managed DynamoDB feature. Check [DynamoDB consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html) for the resource and region configuration you use.

---

## 2. Consistency Spectrum & Leaderless Quorum Math (\`W + R > N\`)

1. **Linearizability** means each operation appears to take effect at a single point between invocation and completion. The order respects operations that finish before others begin. Overlapping operations can be ordered either way if the resulting history is valid.
2. **Causal Consistency:** Cause always precedes effect (nobody sees a reply *before* the original post).
3. **Read-Your-Own-Writes:** You immediately see your own profile edit; other users may see it 200 ms later.
4. **Eventual consistency** means that after updates stop, replicas eventually agree assuming recovery and propagation. Session guarantees and causal ordering can coexist with convergence.

### Leaderless Quorum Math (Cassandra / Riak)
With \`N = 3\` replicas:

| Configuration | Overlap (\`W + R > N\`) | Behavior & Trade-Off |
|---|---|---|
| \`W = 2, R = 2\` | \`4 > 3\` (Strong overlap) | Balanced latency; tolerates 1 node failure for both reads and writes. |
| \`W = 3, R = 1\` | \`4 > 3\` (Read-optimized) | Fastest reads, but a single downed replica blocks all writes! |
| \`W = 1, R = 3\` | \`4 > 3\` (Write-optimized) | Fastest writes, slower reads; single downed replica blocks reads. |
| W = 1, R = 1 | 2 ≤ 3, no guaranteed overlap | A read may contact the writer’s replica or a different replica that has not received the update. |

> [!WARNING]
> **Critical Quorum Caveat (\`W + R > N\` ≠ Linearizability!):** Even with \`W + R > N\`, leaderless quorums can still return stale or lost data because of:
> 1. **Sloppy Quorums & Hinted Handoff:** During a partition, writes land on temporary fallback nodes outside the home replica set, so \`W\` and \`R\` sets do not actually intersect!
> 2. **Clock Skew (Last-Write-Wins):** If two concurrent writes are resolved using wall-clock timestamps (\`NTP\`), a server with a slightly fast clock silently overwrites a newer write.
> 3. **Concurrent Read During Write:** One reader can see the new value while a subsequent reader hits a replica that has not yet received the write (requires synchronous read-repair or consensus for true linearizability).

---

## 3. How Raft Consensus Prevents Split-Brain

How do 5 etcd / Kubernetes / CockroachDB nodes agree on **one single Leader** and a consistent replicated log?

1. **Randomized Election Timeouts:** Every node starts as a **Follower** with a randomized timeout (e.g., 150–300 ms) so nodes do not all start elections simultaneously.
2. A candidate needs votes from a majority of voting servers, counting itself. Each server votes at most once per term. Two majorities overlap, so there can be at most one elected leader in a given term. An isolated former leader can still believe it leads an older term.
3. **Log Up-to-Date Check (Election Restriction):** A Follower **rejects** a \`RequestVote\` if the Candidate's log is less up-to-date than its own (comparing \`lastLogTerm\` first, then \`lastLogIndex\`). This guarantees the elected Leader already holds every committed entry!
4. A leader can advance commitment by counting replicas of a current-term entry on a majority of servers, including itself. With five voters that means the leader and two others. Committing that entry also commits its preceding log prefix.
5. Before a linearizable read, establish a committed entry in the current term. A ReadIndex procedure confirms leadership with a quorum and waits until the state machine has applied entries through the safe read index. A local read alone may be stale.

---

## 4. Fencing Tokens (Preventing Stale-Lock Data Corruption)

Distributed locks (like Redis Redlock or etcd leases) are **not enough by themselves** to protect shared storage! Imagine Client 1 acquires a 10-second lock, then suffers a **15-second Stop-the-World GC pause**. Its lease expires, Client 2 acquires the lock and writes to Storage, and then Client 1 wakes up still believing it holds the lock—corrupting Client 2's data!

\`\`\`mermaid
sequenceDiagram
    participant C1 as Client 1
    participant LS as Lock Service (etcd/ZK)
    participant C2 as Client 2
    participant DB as Storage Server
    C1->>LS: Acquire Lock
    LS-->>C1: Lease + Token 33
    Note over C1: 15s GC Pause! (Lease expires)
    C2->>LS: Acquire Lock
    LS-->>C2: Lease + Token 34
    C2->>DB: Write(data, token=34)
    DB-->>C2: OK (highest_token = 34)
    Note over C1: Wakes up thinking lock is valid!
    C1->>DB: Write(stale_data, token=33)
    DB-->>C1: REJECTED (33 < 34)!
\`\`\`

**How Fencing Tokens Solve It:**
- Use a lock service or revision mechanism that provides a strictly increasing grant number for the resource. A random lease ID alone cannot order owners.
- The client includes its token on every write to the Storage Server.
- Atomically compare the token and update the stored maximum together with the protected write. Once token 34 has been recorded, 33 is rejected. The check alone cannot detect expiry before a newer token reaches storage.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why do Raft clusters commonly use an odd number of voters?
A 3-node cluster requires quorum = 2 and tolerates **1** failure. A 4-node cluster requires quorum = 3, so it ALSO tolerates only **1** failure—paying for an extra machine with zero extra fault tolerance and a higher chance of split-vote ties during elections.
:::

:::qa Can you infer DynamoDB read consistency from the original Dynamo design?
No. Check the requested resource and read mode. A base table can offer a strongly consistent read while a global secondary index offers eventual consistency. Cross-region guarantees depend on the configured replication mode.
:::

:::qa Why can a distributed lock without Fencing Tokens still corrupt a database?
Because a client holding a lock can freeze (GC pause, OS scheduling stall, or network delay) until its lease expires and another client acquires the lock. Without a monotonic **Fencing Token** checked by the storage server itself, the waking client will overwrite the new lock holder's data.
:::`,
    },
    {
      id: "sd-05-real-world-case-studies",
      order: 5,
      short: "System Design Case Studies",
      title: "4 End-to-End Senior System Design Blueprints (With Capacity Math)",
      level: "Staff",
      readMin: 16,
      sources: [
        { label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" },
        { label: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/software-engineering-interview-guide/" }
      ],
      summary: "Complete step-by-step designs (Requirements → Math → Schema → Architecture → Deep Dives) for a URL Shortener, WhatsApp/Slack Chat, Twitter News Feed, and an Enterprise Multi-Tenant AI RAG Platform.",
      markdown: `# 4 End-to-End Senior System Design Blueprints

Study these 4 complete blueprints to see how **Requirements → Back-of-the-Envelope Math → Data Model → Architecture Diagram → Bottleneck Deep Dives** fit together seamlessly in Staff-level interviews.

---

## Blueprint 1: URL Shortener (100M Writes/mo, 10B Reads/mo)

### Capacity Math
| Metric | Calculation | Result |
|---|---|---|
| **Write QPS** | \`100M / (2.5 × 10⁶ s)\` | About 40 per second under this rounded month assumption. Assume triple at peak |
| **Read QPS** | \`10B / (2.5 × 10⁶ s)\` | About 4,000 per second, peaking at 12,000 under the same assumption |
| **5-Year Storage** | \`100M/mo × 60 mo × 500 B\` | \`6B rows × 500 B ≈ 3 TB\` |
| **Hot links** | Assume 69.12 million distinct cached links of 500 bytes | 34.56 GB of values plus keys, overhead and replicas. Count distinct links separately from reads |

> [!WARNING]
> Seven Base62 characters represent \`62⁷ = 3,521,614,606,208\` values. A full 42-bit range exceeds that. Allocate non-overlapping ranges from zero through \`62⁷ − 1\` and stop before exhaustion. A 41-bit counter fits in full. Covering every unsigned 64-bit value needs eleven characters.

### Schema & Architecture
\`\`\`sql
CREATE TABLE short_urls (
    short_code  VARCHAR(11) PRIMARY KEY,
    long_url    TEXT NOT NULL,
    user_id     BIGINT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at  TIMESTAMPTZ
);
\`\`\`

\`\`\`mermaid
flowchart LR
    C["Client"] --> LB["L7 Load Balancer"]
    LB --> API["URL Service"]
    API -->|"Cache-Aside (34.6 GB)"| REDIS["Redis Cluster"]
    API -->|"Miss / Write"| PG[("Postgres Primary + Replicas")]
    API -->|"Reserve range"| KGS["Counter below 62 to the power 7"]
    API -->|"Async Click"| KAFKA["Kafka → ClickHouse"]
\`\`\`

- Permanent redirects can be cached heuristically. For redirects you need to observe, use temporary redirects with appropriate cache controls. Requests, bots and human clicks are different measures.

---

## Blueprint 2: Real-Time Chat System (WhatsApp / Slack — 50M DAU)

### Capacity Math
| Metric | Calculation | Result |
|---|---|---|
| **Messages/Day** | \`50M DAU × 40 msgs/user\` | \`2B messages/day (~23,000 avg QPS; ~70,000 peak QPS)\` |
| **Storage/Year** | \`2B/day × 365 × 100 B\` | \`~73 TB/year\` (text only; media stored in S3 + CDN) |
| **Chat gateways** | If all 50M users connect at once at 200k sockets per server | 250 servers before spare capacity. Estimate concurrent connections independently of daily users |

### Schema (Cassandra / ScyllaDB) & Architecture
\`\`\`sql
-- Partitioned by channel + month bucket to prevent unbounded wide partitions
CREATE TABLE messages (
    channel_id   UUID,
    month_bucket INT,        -- e.g., 202612
    message_id   BIGINT,     -- 64-bit Snowflake ID (time-sortable!)
    sender_id    UUID,
    body         TEXT,
    PRIMARY KEY ((channel_id, month_bucket), message_id)
) WITH CLUSTERING ORDER BY (message_id DESC);
\`\`\`

\`\`\`mermaid
flowchart LR
    A["Alice (WebSocket)"] --> GW1["Chat Gateway A"]
    GW1 -->|"1. Persist"| CASS[("ScyllaDB / Cassandra")]
    GW1 -->|"2. Lookup Bob Host"| PRES["Redis Presence Map"]
    GW1 -->|"3. Route Event"| BUS["Kafka / Redis Pub-Sub"]
    BUS --> GW2["Chat Gateway B"]
    GW2 -->|"4. Push"| B["Bob (WebSocket)"]
    BUS -->|"Offline Fallback"| PUSH["APNs / FCM Push"]
\`\`\`

- For large groups, deliver to active subscribers and let returning users query each relevant partition with \`WHERE channel_id = ? AND month_bucket = ? AND message_id > ?\`. Handle month boundaries and late arrivals explicitly.

---

## Blueprint 3: Social News Feed (Twitter / X — 200M DAU)

### Capacity Math
| Metric | Calculation | Result |
|---|---|---|
| **Feed Reads** | \`200M DAU × 10 loads/day\` | \`2B/day (~23,000 avg QPS; ~70,000 peak QPS)\` |
| **New Posts** | \`200M DAU × 0.5 posts/day\` | \`100M posts/day (~1,150 write QPS)\` |
| **Timeline values** | \`200M × 500 × 8 bytes\` | 800 GB of raw IDs before metadata, replicas and spare capacity |

### Architecture (Hybrid Fan-Out)
\`\`\`mermaid
flowchart LR
    P["Author Posts"] --> API["Post Service"]
    API --> DB[("Posts DB")]
    API --> Q["Kafka: post.created"]
    Q --> FW["Fan-Out Workers"]
    FW -->|"< 10k followers:<br/>Fan-Out-on-Write"| TL["Redis User Timelines"]
    R["Reader Loads Feed"] --> FEED["Feed Service"]
    FEED -->|"Read a bounded page"| TL
    FEED -->|"2. Fan-Out-on-Read:<br/>Merge Celebrities (>=10k)"| CELEB["Celebrity Post Cache"]
\`\`\`

- Hybrid fan-out precomputes some timelines and merges popular accounts at read time. Tune the cutoff against measured queue depth, follower activity and feed latency. Publish committed posts through an outbox or equivalent reliable mechanism.

---

## Blueprint 4: Enterprise Multi-Tenant AI RAG & Agent Platform

### Capacity & Scale Targets
| Dimension | Target | Engineering Implication |
|---|---|---|
| **Corpus Size** | \`10M docs\` across \`1,000 tenants\` (~100M chunks) | Hybrid Vector DB (Qdrant/pgvector) + OpenSearch BM25 |
| **Vector RAM** | \`100M × 1,536 dims × 4 B\` (FP32) | \`~614 GB\` raw → \`~154 GB\` with **Scalar Quantization (INT8)** |
| **Latency target** | p95 TTFT below 1.5 seconds | Measure retrieval, queueing and prefill. SSE is one transport option |
| **Security** | Strict zero-leakage tenant RBAC | JWT-derived \`tenant_id\` & \`acl_groups\` pre-filtered at DB layer |

### Architecture
\`\`\`mermaid
flowchart LR
    U["User + JWT"] --> GW["API Gateway<br/>(Verify tenant_id + acl_groups)"]
    GW --> SC["Semantic Cache (Redis)<br/>Key: tenant + acl_hash + emb"]
    SC -->|"Miss"| RET["Hybrid Retrieval<br/>(BM25 + Dense + Pre-Filter)"]
    RET --> RRF["RRF + Cross-Encoder<br/>(Top 25 → Top 5)"]
    RRF --> LLM["LLM Router<br/>(SSE Token Stream)"]
    LLM --> EVAL["OTel + LangSmith +<br/>5% Async RAGAS Evals"]
\`\`\`

> [!WARNING]
> A similarity score conveys no authority. Verify current permissions for source documents even on a cache hit. Include effective permission scope and source, model and prompt versions. Bypass shared caching for private results that cannot be safely isolated.

---

## Check Your Understanding (Interview Q&A)

:::qa Why can't a 64-bit Snowflake ID fit into a 7-character Base62 short URL?
Seven characters encode fewer than 2⁴² values. Use a bounded counter below 62⁷ or allow up to eleven characters to cover the full unsigned 64-bit range.
:::

:::qa How does streaming help users waiting for a long response?
SSE lets the browser display events while generation continues. It cannot remove model queueing and prefill time. Proxies can also buffer events. Test time to first visible text from the browser.
:::

:::qa Why must multi-tenant RAG enforce RBAC via **pre-filtering** inside the vector/BM25 index instead of **post-filtering** after fetching Top-K chunks?
Global top-K followed by filtering can return too few authorized results. Constrain retrieval to permitted documents, test approximate recall against an exact filtered baseline and enforce authorization before exposing any content.
:::`,
    }
  ]
});
