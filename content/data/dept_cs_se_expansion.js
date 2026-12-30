window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "cs-se-expansion",
  order: 17,
  name: "CS Networks, Architecture & SE Design",
  icon: "🔌",
  category: "CS & SE",
  roleTags: ["all", "backend", "interview"],
  sourceLabel: "TCP/IP, Computer Architecture, Martin Fowler & OWASP",
  sourceUrl: "https://www.geeksforgeeks.org/software-engineering/software-engineering/",
  description: "Standalone deep dives into Computer Networks (TCP Congestion/BBR, QUIC, gRPC), Computer Architecture (Pipelining, Branch Prediction, MESI, NUMA), Domain-Driven Design, and REST vs GraphQL vs gRPC.",
  articles: [
    {
      id: "cs-net-01-computer-networks",
      order: 1,
      short: "Computer Networks & TCP/QUIC",
      title: "Computer Networks Internals: OSI/TCP-IP, Congestion Control (CUBIC/BBR), HTTP/3 & gRPC",
      level: "Intermediate",
      readMin: 18,
      sources: [{ label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }],
      summary: "OSI vs TCP/IP layers, TCP Flow Control vs Congestion Control (Slow Start, AIMD, CUBIC vs Google BBR), Nagle's Algorithm & TCP_NODELAY, HTTP/3 QUIC 0-RTT, gRPC, BGP Anycast, and live CLI inspection.",
      markdown: `# Computer Networks Internals: OSI/TCP-IP, Congestion Control (CUBIC/BBR), HTTP/3 & gRPC

> [!NOTE]
> **Mental Model:** Sending an API request across the Internet is like shipping a fragile box through a multi-stage courier network. Each layer wraps the payload in its own envelope (**encapsulation**): HTTP writes the message, TCP or reliable QUIC streams provide ordered delivery within a stream while the connection succeeds, IP writes the destination street address, and Ethernet/Wi-Fi moves frames across each physical hop.

---

## 1. OSI Model vs. TCP/IP Model (Complete Reference)

Layer numbers are useful shorthand. This is an approximate mapping. Real protocols span layers. For example BGP exchanges routing information over TCP.

| OSI Layer | OSI Name | TCP/IP Layer | Data Unit (PDU) | Key Protocols & Devices |
| --- | --- | --- | --- | --- |
| **L7** | Application | Application | Data / Message | HTTP/1.1, HTTP/2, HTTP/3, gRPC, DNS, TLS, WebSockets, L7 LB (Nginx, Envoy) |
| **L6** | Presentation | Application | Data | TLS encryption, Protobuf/JSON serialization, gzip/Brotli compression |
| **L5** | Session | Application | Data | Dialogue management and session state |
| **L4** | Transport | Transport | Segment (TCP) / Datagram (UDP) | TCP, UDP, QUIC (over UDP), L4 LB (NLB, IPVS, Maglev) |
| **L3** | Network | Internet | Packet | IP, ICMP and packet forwarding by routers |
| **L2** | Data Link | Network Access | Frame | Ethernet (802.3), Wi-Fi (802.11), ARP, MAC addresses, Switches |
| **L1** | Physical | Network Access | Bits | Fiber optics, copper cables, RF waves, NICs |

---

## 2. TCP Flow Control vs. Congestion Control (AIMD, CUBIC & BBR)

For new data, a sender estimates available window space as \`max(0, min(rwnd, cwnd) − bytes_in_flight)\`. A window can shrink while earlier bytes remain outstanding.

- **Flow control** uses the advertised receive window to limit how much more data the receiver is willing to accept.
- **Congestion Control (\`cwnd\` — Protects Network Routers):** The sender dynamically probes how much bandwidth the Internet path can carry without causing router queue collapse.

| Phase / Algorithm | Trigger / Signal | How \`cwnd\` Changes | Strengths & Weaknesses |
| --- | --- | --- | --- |
| **Slow start** | Startup or recovery | Window can roughly double per round trip under favorable ACK behavior | Initial size and rate vary |
| **Reno** | Congestion avoidance and loss | Grows about one segment per round trip. Fast recovery targets about half the flight size, while a timeout reduces the window more sharply | Recovery can take many round trips |
| **CUBIC (Linux Default)** | Packet loss | Cubic function of time since last loss — grows fast far from \`W_max\`, slows near \`W_max\` | Great on clean fiber/LANs; treats random Wi-Fi/mobile loss as congestion and over-throttles |
| **BBR** | Estimates delivery rate and propagation delay | Paces using a bandwidth estimate. Bandwidth × delay estimates an amount of data in flight | Queues and loss can still occur |

> [!TIP]
> \`TCP_NODELAY\` disables Nagle buffering. Test it when delays follow small writes. More packets may cost throughput, and delayed ACK timers vary.

---

## 3. TCP vs. UDP vs. QUIC (HTTP/3) & 0-RTT

\`\`\`mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    Note over C,S: New TCP and full TLS 1.3 usually need two round trips before application data
    C->>S: TCP SYN
    S->>C: TCP SYN-ACK
    C->>S: TCP ACK + TLS ClientHello
    S->>C: TLS ServerHello + Cert + Finished
    C->>S: TLS Finished and encrypted HTTP request
    Note over C,S: Alternative resumed QUIC connection with permitted early data
    C->>S: Initial with ClientHello and separate 0-RTT packet
    S->>C: QUIC Handshake + HTTP/3 Response
\`\`\`

| Protocol | Reliability | Handshake RTT | Head-of-Line (HoL) Blocking | Best Fit |
| --- | --- | --- | --- | --- |
| **TCP with TLS 1.3** | Ordered byte stream or failure | Typically two round trips on a fresh connection | A missing byte delays later bytes across HTTP/2 streams on that connection | Web APIs |
| **UDP** | Unordered, best-effort | 0 RTT | None | Live video (WebRTC/RTSP), VoIP, DNS, online gaming |
| **QUIC** | Ordered delivery per reliable stream | Typically one round trip. Eligible resumed requests can attempt early data | Independent stream ordering, shared congestion control | HTTP/3 |

> [!WARNING]
> Early data can be replayed or rejected. Restrict it to operations safe to replay under your application’s rules. A method name alone cannot guarantee safety. Keep payments out of early data.

---

## 4. gRPC & BGP Anycast in Production

### gRPC Over HTTP/2
**gRPC** pairs **HTTP/2** (single persistent TCP connection with binary stream multiplexing and HPACK header compression) with **Protocol Buffers (Protobuf)** binary serialization. It supports 4 communication patterns: **Unary**, **Server Streaming** (e.g., LLM token streams), **Client Streaming** (chunked uploads), and **Bidirectional Streaming**.

### BGP Anycast (How CDNs & DNS Cut Global Latency)
Multiple sites can advertise the same address prefix. BGP policy selects a route. A geographically closer site may have a less preferred route. Health checks and withdrawal policies determine whether failed sites stop receiving traffic.

---

## 5. Inspecting Live Connections with CLI Tools

\`\`\`bash
# 1. Inspect active TCP sockets: congestion algorithm (cubic/bbr), RTT, cwnd, retransmits
ss -ti state established '( dport = :443 or sport = :443 )'

# Expected Output:
# Recv-Q Send-Q Local Address:Port   Peer Address:Port
# 0      0      10.0.1.15:52814      104.18.32.7:443
#   bbr wscale:7,7 rto:212 rtt:11.4/2.1 ato:40 mss:1448 cwnd:18 pacing_rate 18.2Mbps

# 2. Verify HTTP/3 (QUIC) support and measure handshake/TTFB timings with curl
curl --http3-only -sS -o /dev/null -w "http_version=%{http_version} dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s\\n" https://cloudflare.com

# Expected Output:
# http_version=3 dns=0.004s connect=0.011s tls=0.022s ttfb=0.038s

# 3. Inspect the configured Linux TCP congestion control default
sysctl net.ipv4.tcp_congestion_control
# Output: net.ipv4.tcp_congestion_control = bbr
\`\`\`

---

## 6. Protocol Trade-Offs (Advantages vs. Limitations)

| Technology | Advantages | Limitations |
| --- | --- | --- |
| **HTTP/3** | Independent stream ordering and possible connection migration | UDP can be blocked. Clients may need TCP fallback |
| **BBR** | Models bottleneck rate and propagation delay | Fairness and latency depend on version and competing traffic |
| **gRPC** | Typed contracts and streaming | Encoded size depends on the schema. Browser support may need a gateway |

---

## 7. Check Your Understanding (Interview Q&A)

:::qa Why does TCP **Slow Start** make short-lived non-pooled HTTPS connections noticeably slower than pooled Keep-Alive connections?
A fresh connection pays setup costs and may need multiple round trips to grow its congestion window. Reusing a connection can avoid setup. After idle time the window may need to grow again.
:::

:::qa Why did HTTP/2 still suffer from Head-of-Line blocking even though it multiplexed streams?
A gap in the TCP byte stream stalls delivery of later bytes on the connection. QUIC orders data separately within each stream. Shared congestion control and application dependencies can still delay other streams.
:::

:::qa How does BGP Anycast handle a data center outage in Frankfurt?
If monitoring withdraws the route, routers may converge on another site. Timing and path selection vary. Existing connections can fail even though the destination address stays the same.
:::
`
    },
    {
      id: "cs-arch-01-computer-architecture",
      order: 2,
      short: "Computer Architecture & CPU Perf",
      title: "Computer Architecture for Performance Engineers: Pipelining, Branch Prediction, MESI & NUMA",
      level: "Senior",
      readMin: 18,
      sources: [{ label: "Modular Handbook", url: "https://handbook.modular.com/" }],
      summary: "5-stage CPU pipelining & branch prediction, all 4 MESI cache-coherence states, False Sharing, NUMA memory topology, and SIMD AVX2/AVX-512 with a runnable AoS vs SoA benchmark.",
      markdown: `# Computer Architecture for Performance Engineers: Pipelining, MESI, NUMA & SIMD

> [!NOTE]
> Think of a CPU as an assembly line. Overlapping stages can improve throughput even if one instruction still takes several cycles. Data dependencies, cache misses and wrong predictions can leave stages idle.

---

## 1. 5-Stage Instruction Pipeline & Branch Prediction

Classic RISC CPUs split each instruction into **5 pipeline stages**, overlapping 5 instructions in flight like a car factory:

\`\`\`text
Clock Cycle:   1      2      3      4      5      6      7
Inst 1:      [ IF ] [ ID ] [ EX ] [MEM ] [ WB ]
Inst 2:             [ IF ] [ ID ] [ EX ] [MEM ] [ WB ]
Inst 3:                    [ IF ] [ ID ] [ EX ] [MEM ] [ WB ]
\`\`\`

- **IF (Instruction Fetch):** Read next instruction from L1i cache.
- **ID (Instruction Decode):** Decode opcode and read source registers.
- **EX (Execute):** Run ALU arithmetic or compute branch/memory address.
- **MEM (Memory Access):** Read/write L1d cache for loads and stores.
- **WB (Writeback):** Commit result to destination register.

Many modern processors can start several operations per cycle and execute ready operations out of order. Width, latency and achieved throughput vary by processor and instruction mix.

### Branch prediction and data order
If a comparison such as \`x < 128\` becomes a conditional branch, the CPU can predict which path to fetch. When a prediction is wrong, speculative work on that path is discarded. The cost depends on the processor.
- **Unsorted input.** Independent uniformly random bytes give each outcome roughly half the time. Such a branch is hard to predict. A balanced but repeating pattern can be easier.
- **Sorted input.** On an ascending array the outcome can change only once in a scan. That may help prediction, but a compiler might have removed the branch. Include sorting costs if you sort just for this operation.
- **Branchless code.** A compiler can use conditional moves or vector instructions. Check the generated code and benchmark a representative workload before assuming a speedup.

---

## 2. Multi-Core Cache Coherence (MESI) & False Sharing

For this example assume private L1 and L2 caches, a shared L3, 64-byte cache lines and a **MESI** coherence protocol. Actual cache sharing, line sizes and protocols vary. Coherence concerns copies of a given line. It does not establish the order of all memory operations across different locations.

| State | Meaning | Present in Other Cores' Caches? | Matches Main RAM (Clean/Dirty)? | What Happens on a Local Write? |
| --- | --- | --- | --- | --- |
| **M (Modified)** | Exclusive copy; modified locally | **No** | **Dirty** (RAM is stale) | Writes directly in L1 (~1 ns); must write back if evicted or read by another core |
| **E (Exclusive)** | Exclusive copy; unmodified | **No** | **Clean** | Silently transitions \`E → M\` with zero bus traffic |
| **S (Shared)** | Read-only shared copy | **Yes** (possibly) | **Clean** | Broadcasts **Invalidate** (RFO) to other cores, transitions \`S → M\` |
| **I (Invalid)** | Cache line is stale/empty | N/A | N/A | Triggers a **Cache Miss**; fetches from peer cache or RAM |

### False Sharing (The Silent Multi-Core Killer)
Two threads updating separate counters can still compete for write ownership if the counters occupy one cache line. Alternating writes can repeatedly move ownership. Several consecutive writes on one core can reuse ownership. Measure contention before padding.

> [!TIP]
> **Fix for False Sharing:** Pad hot per-thread structs/counters to **64-byte alignment** (e.g., \`alignas(64)\` in C++, \`#[repr(align(64))]\` in Rust, or thread-local accumulators merged once at the end).

---

## 3. NUMA (Non-Uniform Memory Access)

On dual-socket or chiplet server CPUs (64–256+ cores), each CPU socket has its own directly attached DRAM channels:
- **Local NUMA access:** Core 0 reads Socket 0's RAM (~70–90 ns).
- **Remote NUMA access:** Core 0 reads Socket 1's RAM across the UPI/Infinity Fabric interconnect (**~1.5–2× higher latency** and lower bandwidth).

> [!WARNING]
> Under Linux default local allocation, a first write to a new anonymous page often places it near the writing CPU. Existing pages, explicit policies and memory pressure can change placement. Benchmark binding before adopting it.

---

## 4. SIMD (AVX2 / AVX-512) & AoS vs. SoA Benchmark

**SIMD (Single Instruction, Multiple Data)** applies one CPU instruction to an entire vector of numbers simultaneously:
- **AVX2 (256-bit registers):** Processes **8 × \`float32\`** or **4 × \`float64\`** per instruction.
- **AVX-512 (512-bit registers):** Processes **16 × \`float32\`** or **8 × \`float64\`** per instruction.

To feed SIMD units and maximize L1 cache utilization, memory layout matters dramatically:
- **Array of Structs (AoS):** \`[{id, age, salary, score}, ...]\` — summing \`age\` drags unused \`id/salary/score\` bytes into every 64-byte cache line.
- **Struct of arrays** stores ages contiguously. This can help vectorization. The benchmark excludes conversion time, so include that cost when deciding whether a one-time copy pays off.

\`\`\`python
import time
import numpy as np

N = 2_000_000

# Four data fields and one padding field occupy 32 bytes.
aos_dtype = np.dtype([("id", "i8"), ("age", "f4"), ("pad1", "f4"), ("salary", "f8"), ("score", "f8")])
aos = np.zeros(N, dtype=aos_dtype)
aos["age"] = np.linspace(20.0, 65.0, N, dtype=np.float32)

# 2. SoA (Struct of Arrays): each field lives in its own contiguous array
soa_ages = np.ascontiguousarray(aos["age"])

t0 = time.perf_counter()
mean_aos = float(aos["age"].mean())
t_aos = (time.perf_counter() - t0) * 1000

t0 = time.perf_counter()
mean_soa = float(soa_ages.mean())
t_soa = (time.perf_counter() - t0) * 1000

print(f"AoS mean={mean_aos:.2f} | time={t_aos:.2f} ms")
print(f"SoA mean={mean_soa:.2f} | time={t_soa:.2f} ms | speedup={t_aos / t_soa:.1f}x")
# Example Output (x86-64 AVX2):
# AoS mean=42.50 | time=7.84 ms
# SoA mean=42.50 | time=0.92 ms | speedup=8.5x
\`\`\`

---

## 5. Optimization Trade-Offs

| Technique | Advantages | Limitations |
| --- | --- | --- |
| **SoA with SIMD** | Can improve throughput for column scans | Whole-record accesses may touch several arrays |
| **Conditional moves** | Can avoid a hard-to-predict branch | Computing extra values can be costly |
| **Padding** | Can isolate hot counters on separate lines | Increases memory footprint |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why can a separate age array help this benchmark?
Each 32-byte record contains four bytes of age data. A 64-byte aligned line holds two records or sixteen packed ages. Vector width describes lanes per operation. Actual throughput also depends on memory bandwidth, reduction work and hardware.
:::

:::qa What happens in MESI when Core 1 writes to a cache line that Core 0 currently holds in the \`Shared\` state?
Core 1 requests write ownership. Other shared copies become invalid. Core 1 can then modify the line. A core that already has a shared copy can request an upgrade without fetching the data again.
:::

:::qa Why can pinning a high-throughput database or AI inference worker with \`numactl\` improve p99 latency?
Binding can reduce remote memory traffic when data stays local to the worker. It can also restrict scheduling and memory capacity. Compare tail latency and throughput under representative load.
:::
`
    },
    {
      id: "se-ddd-01-architecture-ddd",
      order: 3,
      short: "DDD, Monolith vs Microservices",
      title: "Software Architecture: Domain-Driven Design (DDD), Modular Monoliths & Event-Driven Systems",
      level: "Senior",
      readMin: 18,
      sources: [
        { label: "Martin Fowler Architecture", url: "https://martinfowler.com/architecture/" },
        { label: "GeeksforGeeks SE", url: "https://www.geeksforgeeks.org/software-engineering/software-engineering/" }
      ],
      summary: "Modular Monolith vs Microservices, DDD Bounded Contexts & Ubiquitous Language, runnable Python Aggregate Root enforcing invariants, and Event-Driven Choreography vs Orchestration.",
      markdown: `# Domain-Driven Design (DDD), Modular Monoliths & Event-Driven Systems

> [!NOTE]
> Draw boundaries around business concepts. For example, billing and support use different parts of a customer record. Those boundaries can exist within one application or across services.

---

## 1. Big Ball of Mud vs. Modular Monolith vs. Microservices

| Dimension | Tightly coupled monolith | Modular monolith | Microservices |
| --- | --- | --- | --- |
| **Deployment** | Single binary | Single binary / CI pipeline | Independent service deploys |
| **Module Boundaries** | None — every file queries every DB table | **Strict internal APIs** & schema ownership per module | Network boundaries (HTTP/gRPC/Kafka) + separate DBs |
| **Transactions** | Local ACID | Local ACID inside each module | Distributed Sagas / Outbox (eventual consistency) |
| **Refactoring Cost** | High (hidden coupling everywhere) | **Low** (compiler/IDE refactor across modules) | **Very High** (versioned RPCs + data migrations) |
| **Decision driver** | Coupling tends to accumulate without deliberate boundaries | One deployment with distinct modules | Independent scaling or release needs justify operational costs |

> [!TIP]
> Moving a boundary inside one deployment may take less coordination than changing several versioned service contracts. Data migration can be difficult in either design.

---

## 2. Domain-Driven Design (DDD) Building Blocks

- **Ubiquitous Language:** Engineers and domain experts use the exact same vocabulary in code, docs, and meetings (\`PolicyClaim\`, \`TenantQuota\`, \`OrderFulfillment\`—never generic \`DataManager\`).
- **Bounded Context:** An explicit boundary within which a domain model has one exact meaning. A \`Customer\` in the **Billing Context** owns \`tax_id\`, \`stripe_customer_id\`, and \`invoices\`, whereas a \`Customer\` in the **Support Context** owns \`sla_tier\` and \`open_tickets\`. Never merge them into one 90-column god-table!
- **Anti-Corruption Layer (ACL):** A translator adapter at the edge of your Bounded Context that maps messy legacy/3rd-party payloads into your clean domain types.
- **Aggregate & Aggregate Root:** A cluster of domain objects treated as a **single transactional consistency boundary**. External code may only reference and mutate the **Aggregate Root** (e.g., \`Order\`), never reaching directly into child entities (\`OrderLineItem\`).

---

## 3. Python example with a single in-memory order

Use \`add_item\` and \`submit\` to enforce rules. Python callers must respect the internal fields. A shared database also needs concurrency control to prevent two writers from submitting the same order.

\`\`\`python
from dataclasses import dataclass, field
from enum import Enum

class OrderStatus(str, Enum):
    DRAFT = "DRAFT"
    SUBMITTED = "SUBMITTED"

@dataclass(frozen=True)
class OrderLineItem:
    sku: str
    qty: int
    unit_price_cents: int

    @property
    def subtotal_cents(self) -> int:
        return self.qty * self.unit_price_cents

@dataclass
class Order:
    """Aggregate Root: external code mutates line items ONLY via Order methods."""
    order_id: str
    customer_id: str
    max_total_cents: int = field(default=1_000_000, init=False)
    status: OrderStatus = field(default=OrderStatus.DRAFT, init=False)
    _items: list[OrderLineItem] = field(default_factory=list, init=False)

    @property
    def total_cents(self) -> int:
        return sum(item.subtotal_cents for item in self._items)

    def add_item(self, sku: str, qty: int, unit_price_cents: int) -> None:
        if self.status != OrderStatus.DRAFT:
            raise ValueError("Cannot modify a submitted order")
        if type(qty) is not int or type(unit_price_cents) is not int or qty <= 0 or unit_price_cents < 0:
            raise ValueError("Quantity must be > 0 and price >= 0")
        new_item = OrderLineItem(sku=sku, qty=qty, unit_price_cents=unit_price_cents)
        if self.total_cents + new_item.subtotal_cents > self.max_total_cents:
            raise ValueError("Order exceeds maximum allowed total of $10,000")
        self._items.append(new_item)

    def submit(self) -> dict:
        if self.status != OrderStatus.DRAFT:
            raise ValueError("Order already submitted")
        if not self._items:
            raise ValueError("Cannot submit an empty order")
        self.status = OrderStatus.SUBMITTED
        return {"event": "OrderSubmitted", "order_id": self.order_id, "total_cents": self.total_cents}

if __name__ == "__main__":
    order = Order(order_id="ord_101", customer_id="cust_7")
    order.add_item("GPU-A100-HR", qty=2, unit_price_cents=250_00)
    event = order.submit()
    print("Submitted:", event)
    try:
        order.add_item("EXTRA", qty=1, unit_price_cents=100)
    except ValueError as err:
        print("Invariant enforced:", err)

# Expected Output:
# Submitted: {'event': 'OrderSubmitted', 'order_id': 'ord_101', 'total_cents': 50000}
# Invariant enforced: Cannot modify a submitted order
\`\`\`

---

## 4. Event-Driven Architecture: Choreography vs. Orchestration

When an order crosses multiple Bounded Contexts (Orders → Inventory → Payments → Shipping), two coordination patterns dominate:

\`\`\`mermaid
flowchart TB
    subgraph Choreography["Choreography (Decentralized Events)"]
        direction LR
        O1["Order Service"] -->|OrderPlaced| K["Event Bus / Kafka"]
        K --> I1["Inventory Service"]
        I1 -->|StockReserved| K
        K --> P1["Payment Service"]
        P1 -->|PaymentCharged| K
        K --> S1["Shipping Service"]
    end
    subgraph Orchestration["Orchestration (Central Workflow Engine)"]
        direction TB
        W["Order Saga Orchestrator<br/>(Temporal / Step Functions)"]
        W -->|"1. ReserveStock()"| I2["Inventory"]
        W -->|"2. ChargeCard()"| P2["Payments"]
        W -->|"3. CreateShipment()"| S2["Shipping"]
    end
\`\`\`

| Pattern | Advantages | Limitations |
| --- | --- | --- |
| **Choreography** | Participants react independently to events | Shared brokers can bottleneck and cycles can be difficult to trace |
| **Orchestration** | Crystal-clear workflow state, retries, timeouts, and Saga compensations in one place | Central orchestrator must be highly available and kept free of heavy business logic |

> [!WARNING]
> Either approach can implement a saga. A compensation is a new action, such as issuing a refund. It can fail and require retries. It cannot erase every effect of the original action.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why does Martin Fowler recommend **Monolith First** (specifically a Modular Monolith) before splitting into Microservices?
Keeping early boundaries inside one application can simplify refactoring. Extract a service when its contract is stable and independent operation justifies the costs.
:::

:::qa Why shouldn't an Aggregate Root hold direct in-memory object references to another Aggregate Root?
Keeping aggregates small and referencing other aggregates **by ID only** (e.g., \`customer_id: str\`) keeps database transactions narrow, avoids locking huge object graphs, and makes it trivial to move a Bounded Context into its own database or service later.
:::

:::qa What is the difference between an Entity and a Value Object in DDD?
An **Entity** is defined by its **unique identity** that persists across state changes (e.g., \`Order(order_id="ord_101")\`). A **Value Object** is immutable and defined solely by its **attributes** (e.g., \`Money(amount=500, currency="USD")\` or \`Address\`)—two Value Objects with identical fields are interchangeable.
:::
`
    },
    {
      id: "se-api-01-rest-graphql-grpc",
      order: 4,
      short: "API Design: REST, GraphQL & gRPC",
      title: "Production API Design: REST (RFC 9457), GraphQL (DataLoader) & gRPC (Protobuf)",
      level: "Intermediate",
      readMin: 18,
      sources: [{ label: "FastAPI & API Design Docs", url: "https://fastapi.tiangolo.com/" }],
      summary: "REST vs GraphQL vs gRPC comparison, RFC 9457 Problem Details JSON, solving GraphQL N+1 with runnable DataLoader batching code, and gRPC Protobuf service design.",
      markdown: `# Production API Design: REST (RFC 9457), GraphQL (DataLoader) & gRPC (Protobuf)

> [!NOTE]
> REST is an architectural style, GraphQL defines a query language and execution rules, and gRPC is a remote procedure call framework. The table compares common configurations.

---

## 1. Choosing the Right API Protocol (REST vs. GraphQL vs. gRPC)

| Dimension | REST (HTTP/1.1–3 + JSON) | GraphQL (HTTP + JSON) | gRPC (HTTP/2 + Protobuf) |
| --- | --- | --- | --- |
| **Typical format** | JSON or other representations | Selected fields, usually encoded as JSON | Binary Protobuf. Measure actual size and latency |
| **Contract** | Optional OpenAPI description | Typed schema defined in code or schema language | Typically \`.proto\` definitions and generated stubs |
| **Caching** | Native HTTP/CDN caching (\`ETag\`, \`Cache-Control\`) | Hard at HTTP layer (POST \`/graphql\`); uses client cache | Application-level caching only |
| **Streaming** | SSE (server → client) | Subscriptions (WebSockets) | Native **Unary, Server, Client & Bidirectional** |
| **Best Fit** | Public APIs, SaaS CRUD, webhooks, mobile/web | Complex multi-entity UIs avoiding over/under-fetching | **Internal microservices, ML/Triton inference, polyglot RPC** |
| **Main Gotcha** | Over-fetching or chatty multiple round trips | **N+1 resolver queries** & query-depth DoS attacks | Needs gRPC-Web / Envoy proxy for direct browser calls |

---

## 2. Senior REST API Checklist & RFC 9457 Problem Details

1. **Explicit Versioning:** Use \`/v1/orders\` so breaking field removals never blindside older mobile clients.
2. **Cursor Pagination:** Use \`?limit=20&cursor=eyJpZCI6OTB9\` instead of deep \`OFFSET 500000\`.
3. **Idempotency** requires server enforcement. Reserve each key atomically within a caller and operation scope, compare request details, coordinate with downstream processing and document retention and retry behavior.
4. **Standardized Errors (RFC 9457):** Always return \`Content-Type: application/problem+json\` with machine-readable fields—never leak raw stack traces!

\`\`\`json
{
  "type": "https://api.example.com/errors/insufficient-credits",
  "title": "Insufficient Credits",
  "status": 422,
  "detail": "Account acct_42 has 120 credits, but this batch job requires 500.",
  "instance": "/v1/jobs/job_9f8a2",
  "request_id": "req_01J9Z4K8M2",
  "errors": [
    { "field": "requested_credits", "message": "Exceeds available balance of 120" }
  ]
}
\`\`\`

---

## 3. Solving the GraphQL N+1 Bug with DataLoader Batching

Suppose a client requests 50 posts along with each post's \`author.name\`. A naive GraphQL resolver executes **1 query for posts + 50 separate \`SELECT * FROM users WHERE id = ?\` queries (N+1)!**

Schedule author lookups together and group duplicate keys before issuing a query. Create a loader per request to isolate users. The example starts with posts already in memory and counts only the author query. Serial awaits may prevent batching.

\`\`\`python
import asyncio

USERS_DB = {1: "Ada", 2: "Grace", 3: "Linus"}
db_query_count = 0

async def batch_fetch_users(user_ids: list[int]) -> dict[int, str]:
    global db_query_count
    db_query_count += 1
    await asyncio.sleep(0.01)  # Simulates 1 SQL: SELECT id, name FROM users WHERE id = ANY($1)
    return {uid: USERS_DB[uid] for uid in user_ids if uid in USERS_DB}

class UserDataLoader:
    """Coalesces concurrent .load(id) calls in the same event-loop tick into 1 batch query."""
    def __init__(self):
        self._queue: dict[int, list[asyncio.Future]] = {}
        self._scheduled = False

    def load(self, user_id: int) -> asyncio.Future:
        fut = asyncio.get_running_loop().create_future()
        self._queue.setdefault(user_id, []).append(fut)
        if not self._scheduled:
            self._scheduled = True
            asyncio.get_running_loop().call_soon(lambda: asyncio.create_task(self._dispatch()))
        return fut

    async def _dispatch(self) -> None:
        batch = self._queue
        self._queue = {}
        self._scheduled = False
        try:
            results = await batch_fetch_users(list(batch))
        except (Exception, asyncio.CancelledError) as exc:
            for group in batch.values():
                for fut in group:
                    if not fut.done():
                        if isinstance(exc, asyncio.CancelledError):
                            fut.cancel()
                        else:
                            fut.set_exception(exc)
            if isinstance(exc, asyncio.CancelledError):
                raise
            return
        for uid, futures in batch.items():
            for fut in futures:
                if not fut.done():
                    fut.set_result(results.get(uid))

async def main():
    loader = UserDataLoader()
    posts = [{"id": 10, "author_id": 1}, {"id": 11, "author_id": 2}, {"id": 12, "author_id": 1}, {"id": 13, "author_id": 3}]
    authors = await asyncio.gather(*(loader.load(p["author_id"]) for p in posts))
    print("Resolved authors:", authors)
    print("Total DB queries:", db_query_count)

asyncio.run(main())
# Expected Output:
# Resolved authors: ['Ada', 'Grace', 'Ada', 'Linus']
# Total DB queries: 1
\`\`\`

---

## 4. gRPC \`.proto\` Contract & Server Implementation

Protobuf numbers every field (\`= 1\`, \`= 2\`) instead of sending verbose JSON key names on the wire. Never reuse a deleted field number—mark it \`reserved\` to preserve backward compatibility!

\`\`\`protobuf
syntax = "proto3";
package scoring.v1;

service FraudScorer {
  rpc ScoreTransaction (ScoreRequest) returns (ScoreResponse);
  rpc StreamAlerts (AlertFilter) returns (stream FraudAlert);
}

message ScoreRequest {
  string transaction_id = 1;
  int64 amount_cents = 2;
  string currency = 3;
}

message ScoreResponse {
  double risk_score = 1;  // 0.0 to 1.0
  bool approved = 2;
}

message AlertFilter { double min_risk = 1; }
message FraudAlert  { string transaction_id = 1; double risk_score = 2; }
\`\`\`

\`\`\`python
# Save the contract as scoring.proto and install grpcio-tools.
# python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. scoring.proto
import scoring_pb2 as messages
import scoring_pb2_grpc as services
class FraudScorerService(services.FraudScorerServicer):
    """Teaching stub with invented scores. Register it using add_FraudScorerServicer_to_server."""
    def ScoreTransaction(self, request, context):
        risk = 0.92 if request.amount_cents > 500_000 else 0.08
        return messages.ScoreResponse(risk_score=risk, approved=risk < 0.5)

    def StreamAlerts(self, request, context):
        for tx_id, risk in [("tx_88", 0.95), ("tx_91", 0.87)]:
            if risk >= request.min_risk:
                yield messages.FraudAlert(transaction_id=tx_id, risk_score=risk)
\`\`\`

---

## 5. Protocol Advantages & Limitations

| Protocol | Pros | Cons |
| --- | --- | --- |
| **REST** | Universal tooling, easy debugging with \`curl\`, effortless CDN caching | Extra round trips or bloated payloads for deeply nested UI views |
| **GraphQL** | Client-selected response shape | Bound query cost and batch expensive lookups where appropriate |
| **gRPC** | Typed RPC and streaming support | Binary inspection needs tooling. Connection-level balancing can distribute RPCs unevenly |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa How does **DataLoader** solve the notorious GraphQL N+1 query problem?
When a query requests 50 posts and each post's \`author\`, naive resolvers fire 50 separate \`SELECT * FROM users WHERE id = ?\` queries. **DataLoader** buffers all \`author_id\` lookups within a single event-loop tick, deduplicates them, and sends **1 batched query** (\`WHERE id = ANY($1)\`).
:::

:::qa Why does gRPC fail to load-balance evenly behind a standard L4 TCP Load Balancer?
gRPC runs over persistent **HTTP/2** connections. An L4 load balancer only balances *new TCP connections*, so all RPCs on an existing connection keep hitting the same backend pod. Use an **L7 HTTP/2-aware load balancer** (like Envoy or Kubernetes Gateway) or client-side load balancing!
:::

:::qa What makes an API endpoint **idempotent**, and why does \`POST /v1/payments\` need an \`Idempotency-Key\`?
Repeating an idempotent request has the same intended server effect as sending it once. Responses can differ. POST has no general idempotency guarantee. A payment service must coordinate duplicate detection and recovery with the provider, including a crash after charging but before saving the receipt.
:::
`
    }
  ]
});
