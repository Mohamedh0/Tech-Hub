window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "os",
  order: 1,
  name: "Operating Systems",
  icon: "🖥️",
  category: "Core CS",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "GeeksforGeeks OS + Linux Internals",
  sourceUrl: "https://www.geeksforgeeks.org/operating-systems/operating-systems/",
  description: "From zero to Linux kernel intuition: processes, threads, CPU scheduling, mutexes, deadlocks, virtual memory, paging, epoll/io_uring, and file systems.",
  articles: [
    {
      id: "os-01-processes-threads-scheduling",
      order: 1,
      short: "Processes, Threads & Scheduling",
      title: "Processes, Threads, Context Switching & CPU Scheduling (Zero to Linux CFS)",
      level: "Foundation",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks OS", url: "https://www.geeksforgeeks.org/operating-systems/operating-systems/" }],
      summary: "Start from zero: PCB memory layout, threads vs processes, Linux demand-paged stacks, PCID/ASID TLBs, Python GIL & 3.13 free-threading, and CPU scheduling from FCFS to Linux CFS vs EEVDF.",
      markdown: `# Processes, Threads, Context Switching & CPU Scheduling

> [!NOTE]
> **Beginner Mental Model:** Think of your computer's CPU as a **restaurant kitchen** with a few chefs (CPU cores). A **Program** is a printed recipe sitting on a shelf (disk). The moment you start cooking that recipe, it becomes a **Process** — a dedicated kitchen station with its own ingredients (RAM) and utensils (open files). **Threads** are multiple assistants working *inside the same station*, sharing the same table and bowls!

---

## 1. From Program on Disk to Live Process in RAM

Here is one common Linux path for \`python server.py\`.
1. The shell creates a child, often using \`fork\`. The child calls \`execve\` to replace its program with the Python interpreter.
2. The kernel sets up mappings. Executable pages can load on demand. Python then reads the script. The simplified diagram omits shared libraries and other mappings.
3. Linux tracks each schedulable task with a \`task_struct\` created when the task starts. A successful \`execve\` keeps the process ID.
4. The scheduler chooses among runnable tasks throughout these steps.

\`\`\`text
High Address (e.g. 0x7FFF...)
┌─────────────────────────────────────────┐
│ STACK (one per thread, same address space) │
├─────────────────────────────────────────┤
│          ↕  Unmapped Free Space         │
├─────────────────────────────────────────┤
│  HEAP   (malloc, new, Python objects)   │  ↑ grows upward (SHARED by all threads)
├─────────────────────────────────────────┤
│  BSS    (uninitialized global vars = 0) │  (SHARED)
├─────────────────────────────────────────┤
│  DATA   (initialized global variables)  │  (SHARED)
├─────────────────────────────────────────┤
│  TEXT   (read-only machine instructions)│  (SHARED)
└─────────────────────────────────────────┘
Low Address (e.g. 0x0040...)
\`\`\`

### What Lives Inside the PCB?
The kernel saves execution state for a paused thread and retains references to resources. The following conceptual list spans several kernel structures.
- **PID & PPID:** Unique Process ID and Parent Process ID.
- **Process State:** \`New\`, \`Ready\`, \`Running\`, \`Waiting (Blocked on I/O)\`, or \`Terminated\`.
- **Registers and program counter** hold the state needed to resume execution.
- **Address space** identifies the memory mappings. On x86 the active page-table root is selected through CR3.
- **Open File Descriptor Table:** Indexes \`0\` (stdin), \`1\` (stdout), \`2\` (stderr), \`3+\` (open files, TCP sockets, DB connections).

\`\`\`mermaid
stateDiagram-v2
    [*] --> New: Program launched
New --> Ready: Runnable
    Ready --> Running: Scheduler picks process
    Running --> Ready: Time slice expired (Preemption)
    Running --> Waiting: Waits for Disk / Network / Lock
    Waiting --> Ready: I/O finished / Lock released
    Running --> Terminated: exit() called
    Terminated --> [*]
\`\`\`

### Zombie vs. Orphan Processes (Classic Linux Bug!)
- A **zombie** is a terminated child whose exit information remains for collection by a wait operation. Unreaped children can exhaust process slots.
- An **orphan** has lost its parent. Linux reparents it to a suitable child subreaper or the relevant init process.

---

## 2. Processes vs. Threads & The Real Cost of Context Switching

| Dimension | Process | Thread |
| --- | --- | --- |
| **Memory isolation** | Separate virtual address spaces with optional shared mappings | Threads share the address space, including heap and code. Each thread has its own execution stack and registers. |
| **Creation** | \`fork\` sets up a child with copy-on-write private mappings | Shares the address space but needs a stack and scheduling state |
| **Crash Impact** | One worker crashing does **not** kill siblings (e.g. Chrome tabs) | An unhandled C++ segfault kills the **entire process** |
| **Data Sharing** | Requires IPC (Pipes, Unix Sockets, Shared Memory) | Direct shared variables (fast, but risks Race Conditions!) |
| **Switch cost** | May need to change address spaces | Can reuse mappings. Both costs depend on cache use and scheduling |

> [!NOTE]
> A translation lookaside buffer (TLB) caches address translations. Hardware tags such as PCID or ASID distinguish address spaces so some translations can survive a switch. These tags are separate from operating-system process IDs.

### Beginner Trap: "More Threads = Faster App"
> [!WARNING]
> **Common Mistake:** Spawning 2,000 threads on an 8-core server to handle 2,000 requests.
> **Linux stack sizing.** Under NPTL the startup stack resource limit usually determines the default pthread stack size when finite. At 8 MiB each, 2,000 stacks reserve 16,000 MiB of address space before overhead. Resident usage depends on pages touched. See [pthread_create](https://man7.org/linux/man-pages/man3/pthread_create.3.html).
> **Senior Rule:** For **CPU-bound** work, use \`num_workers ≈ CPU_cores\`. For **I/O-bound** work (APIs, DBs, LLMs), use an **async event loop** (\`asyncio\` / Node.js) or green threads (Go goroutines)!

### Understanding Python's GIL & Python 3.13 Free-Threading
In a conventional GIL-enabled CPython interpreter, one thread at a time executes Python bytecode. The global interpreter lock protects interpreter state.
- Blocking system I/O commonly releases the GIL. CPU work around the call may still hold it.
- Many native numerical operations release the GIL. Check the particular extension, operation and data type.
- CPU-heavy Python loops often benefit from processes when useful work outweighs serialization and startup costs.
- CPython 3.13 introduced an optional free-threaded build. Some extensions can re-enable the GIL. Protect shared invariants with explicit synchronization in either build.

---

## 3. CPU Scheduling: Concrete Walkthrough & Linux CFS vs. EEVDF

Suppose 3 jobs arrive at \`t = 0\`: **P1 (burst 24 ms)**, **P2 (burst 3 ms)**, **P3 (burst 3 ms)**.
- **FCFS (First-Come First-Served):** Order \`P1 → P2 → P3\`. Waiting times: \`0, 24, 27\` → **Average = 17.0 ms**! Tiny jobs P2 & P3 suffered behind giant P1 (**Convoy Effect**).
- **SJF** orders P2, P3, P1. The waits are 0, 3 and 6 ms, averaging 3 ms compared with 17 ms for FCFS.
- **Round Robin (Time Quantum \`q = 4 ms\`):** Every job gets 4 ms in rotation: \`P1(4) → P2(3, done!) → P3(3, done!) → P1(20)\`. Response times are \`0, 4, 7 ms\` — snappy for interactive users!

| Scheduler | Preemptive? | Starvation Risk? | Real-World Usage & Core Mechanism |
| --- | --- | --- | --- |
| **FCFS** | No | No | Batch print queues; terrible for interactive systems |
| **SJF / SRTF** | No / yes | Long jobs may starve | With all jobs ready and durations known, shortest first minimizes mean wait on one CPU |
| **Round Robin** | Yes (quantum \`q\`) | No | Time-sharing interactive systems |
| **MLFQ** | Yes | Priority boosts can reduce starvation | Feedback queues adjust priority using observed behavior |
| **Classic Linux CFS** | Yes | Aims for fairness | Favors tasks with less weighted virtual runtime |
| **Linux EEVDF** | Yes | Aims for fairness | Selects the earliest virtual deadline among eligible tasks. Linux began the transition in 6.6 |

---

## 4. Production Code: CPU-Bound vs. I/O-Bound Concurrency in Python

\`\`\`python
import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

def io_task(n: int) -> int:
    time.sleep(0.2)  # Simulates DB / HTTP / LLM API wait (releases GIL!)
    return n * 2

def cpu_task(n: int) -> int:
    # Pure Python CPU loop (holds GIL in standard CPython!)
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    # 1. I/O-bound: ThreadPool runs 10 tasks in ~0.2s instead of 2.0s
    t0 = time.perf_counter()
    with ThreadPoolExecutor(max_workers=10) as pool:
        res_io = list(pool.map(io_task, range(10)))
    print(f"I/O ThreadPool: {len(res_io)} tasks in {time.perf_counter() - t0:.2f}s (sample={res_io[:3]})")

    # 2. CPU-bound: ProcessPool bypasses GIL across real CPU cores!
    t0 = time.perf_counter()
    with ProcessPoolExecutor() as pool:
        res_cpu = list(pool.map(cpu_task, [2_000_000] * 4))
    print(f"CPU ProcessPool: {len(res_cpu)} tasks in {time.perf_counter() - t0:.2f}s")

# Illustrative timings. Run as a script. Process startup can dominate small tasks.
# I/O ThreadPool: 10 tasks in 0.21s (sample=[0, 2, 4])
# CPU ProcessPool: 4 tasks in 0.34s
\`\`\`

---

## 5. Concurrency Model Trade-Offs

| Model | Advantages | Limitations |
| --- | --- | --- |
| **Multi-Processing** | True multi-core parallelism; crash isolation; bypasses Python GIL | Higher RAM footprint; slower IPC serialization |
| **OS Multi-Threading** | Fast shared-memory access; great for blocking I/O & native C/Rust/Java | Race conditions & deadlocks; heavy context switching at 1,000+ threads |
| **Async event loop** | Many concurrent waits with bounded worker overhead | Blocking code on the loop delays other tasks |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why can fork create a child without immediately duplicating all resident memory?
Linux uses copy-on-write for ordinary private memory. A write to a still-shared private page can require a copy. Shared mappings behave differently. Page tables and other bookkeeping still cost time and memory.
:::

:::qa What is the key difference between Linux **CFS** and **EEVDF**?
Classic CFS favors low virtual runtime. EEVDF uses lag to decide eligibility and then favors the earliest virtual deadline. A shorter requested slice can improve responsiveness.
:::

:::qa What is the difference between a User-Level (Green) Thread like a Go goroutine and a Kernel Thread?
The operating system schedules native threads. Go multiplexes goroutines onto OS threads and grows goroutine stacks as needed. Scheduling costs vary with hardware, the runtime and workload.
:::
`
    },
    {
      id: "os-02-synchronization-deadlocks",
      order: 2,
      short: "Synchronization & Deadlocks",
      title: "Concurrency, Race Conditions, Locks & Deadlocks (Beginner to Production)",
      level: "Intermediate",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks OS", url: "https://www.geeksforgeeks.org/operating-systems/operating-systems/" }],
      summary: "Why count += 1 breaks under concurrency, hardware CAS atomics, Mutex vs Spinlock vs RWLock vs Semaphore vs Condition Variable, Deadlock prevention, worked Banker's Algorithm, Livelock & Priority Inversion.",
      markdown: `# Concurrency, Race Conditions, Locks & Deadlocks

> [!NOTE]
> **Beginner Mental Model:** Imagine you and your roommate share one bank account with **\$100**. You both walk up to two different ATMs at the exact same second to withdraw **\$80**. Both ATMs check the balance simultaneously, both see **\$100 ≥ \$80**, both hand out **\$80** (**\$160 total cash**), and both write **\$20** back as the remaining balance! Because of this **Race Condition**, you got a **\$60 cash overdraft** (\`\$160 - \$100\`), and with **\$20** still sitting in the account, the bank lost **\$80 in total value** (\`\$160 + \$20 - \$100\`).

---

## 1. Why \`count += 1\` Is NOT Atomic

Treat an ordinary increment as a logical read, modify and write. Actual instructions and scheduling depend on the implementation. This interleaving illustrates a lost update. In C++, unsynchronized conflicting accesses to a non-atomic counter constitute a data race with undefined behavior.

\`\`\`text
Thread A                        Thread B                    Memory (count)
────────                        ────────                    ──────────────
1. LOAD R1, [count] (R1=10)                                 10
   --- OS preempts Thread A! ---
                                1. LOAD R1, [count] (R1=10) 10
                                2. ADD  R1, 1       (R1=11) 10
                                3. STORE [count], R1        11
2. ADD  R1, 1       (R1=11)                                 11
3. STORE [count], R1                                        11  <-- LOST UPDATE! Should be 12!
\`\`\`

Any valid solution to the **Critical Section Problem** must guarantee 3 properties:
1. **Mutual Exclusion:** Only 1 thread enters the critical section at a time.
2. **Progress:** Threads outside the critical section cannot indefinitely block waiting threads.
3. **Bounded waiting** limits how many times others may enter once a thread requests access. Ordinary locks need not provide this guarantee.

---

## 2. Choosing the Right Synchronization Primitive

| Primitive | How It Waits | Ownership | When to Use in Real Production Code |
| --- | --- | --- | --- |
| **Atomic compare-and-swap** | Conditionally updates a value in one indivisible operation. Lock freedom depends on implementation | None | Counters or more complex synchronization algorithms |
| **Spinlock** | Busy-waits while contended | Usually owner released | Short waits where the holder can run |
| **Mutex** | Can spin or block under contention | POSIX mutexes have owners. Python primitive locks allow release by another thread | Shared state |
| **RWLock** | Allows **N concurrent readers** OR **1 exclusive writer** | Yes | Read-heavy caches/configs (99% reads, 1% writes) |
| **Counting Semaphore** | Atomic counter \`K\` (\`acquire\` decrements, \`release\` increments) | **None** | Bounding concurrency (e.g., max 10 concurrent GPU calls or DB connections) |
| **Condition variable** | Releases the lock while waiting and reacquires it before returning. Recheck the predicate | Paired with lock | Bounded queue |

### Production Pattern: Bounded Producer-Consumer Queue

\`\`\`python
import threading
from collections import deque

class BoundedWorkQueue:
    """Bound queued item count. Total memory also depends on item sizes and blocked producers."""
    def __init__(self, max_size: int = 100):
        if type(max_size) is not int or max_size <= 0:
            raise ValueError("Capacity must be a positive integer")
        self.max_size = max_size
        self.q = deque()
        self.cond = threading.Condition()  # Combines a Mutex + Wait Queue

    def put(self, item):
        with self.cond:
            # ALWAYS use \`while\`, NEVER \`if\`! (Protects against spurious wakeups)
            while len(self.q) >= self.max_size:
                self.cond.wait()  # Atomically releases lock & sleeps
            self.q.append(item)
            self.cond.notify_all()

    def get(self):
        with self.cond:
            while not self.q:
                self.cond.wait()
            item = self.q.popleft()
            self.cond.notify_all()
            return item
\`\`\`

---

## 3. Deadlocks: The 4 Coffman Conditions & How to Break Them

A deadlocked participant cannot proceed because it waits for a resource that cannot be released, possibly by itself. These four conditions are necessary in the usual resource model. A cycle alone may be inconclusive when there are multiple instances of a resource.
1. **Mutual Exclusion:** Resources cannot be shared simultaneously.
2. **Hold and Wait:** Thread holds Lock A while waiting for Lock B.
3. **No Preemption:** The OS cannot forcibly rip Lock A away from Thread 1.
4. **Circular Wait:** \`T1 waits for T2\` and \`T2 waits for T1\`.

\`\`\`mermaid
flowchart LR
    T1["Thread 1<br/>transfer(A → B)"] -->|"holds"| LA["Lock(Account A)"]
    T1 -.->|"WAITS for"| LB["Lock(Account B)"]
    T2["Thread 2<br/>transfer(B → A)"] -->|"holds"| LB
    T2 -.->|"WAITS for"| LA
\`\`\`

### Beginner Mistake vs. Senior Fix (Bank Transfer + Self-Deadlock Guard)

\`\`\`python
import threading
from dataclasses import dataclass, field

@dataclass
class Account:
    id: int
    balance: int
    lock: threading.Lock = field(default_factory=threading.Lock)

# ❌ BEGINNER BUG: Thread 1 calls transfer(A, B) while Thread 2 calls transfer(B, A) -> DEADLOCK!
def transfer_buggy(from_acct: Account, to_acct: Account, amount: int) -> None:
    with from_acct.lock:
        with to_acct.lock:
            from_acct.balance -= amount
            to_acct.balance += amount

# ✅ SENIOR FIX: Guard against self-transfer (self-deadlock!) + Global Lock Ordering!
def transfer_safe(from_acct: Account, to_acct: Account, amount: int) -> None:
    # Assume a unique, stable ID per account and integer balances in minor units.
    if type(amount) is not int or amount <= 0:
        raise ValueError("Transfer a positive integer amount")
    if from_acct.id == to_acct.id:
        return  # CRITICAL: avoids acquiring the same non-reentrant lock twice!
    first, second = (from_acct, to_acct) if from_acct.id < to_acct.id else (to_acct, from_acct)
    with first.lock:
        with second.lock:
            if from_acct.balance < amount:
                raise ValueError("Insufficient funds")
            from_acct.balance -= amount
            to_acct.balance += amount

if __name__ == "__main__":
    a, b = Account(id=1, balance=100), Account(id=2, balance=100)
    transfer_safe(a, b, 40)
    transfer_safe(a, a, 25)  # Safe no-op instead of self-deadlock!
    print(f"A={a.balance}, B={b.balance}")

# Expected Output:
# A=60, B=140
\`\`\`

---

## 4. Worked Example: Banker's Algorithm (Deadlock Avoidance)

Suppose a system has **3 resource types (A, B, C)** with currently **Available = \`(3, 3, 2)\`**. Can all 3 processes finish safely without deadlock? First compute \`Need = Max - Allocation\`:

| Process | Allocation \`(A, B, C)\` | Max \`(A, B, C)\` | Need = Max − Alloc | Can Run with \`Work\`? |
| --- | --- | --- | --- | --- |
| **P0** | \`(0, 1, 0)\` | \`(7, 5, 3)\` | \`(7, 4, 3)\` | Step 1: No (\`7 > 3\`) → Step 3: **Yes** with \`(7, 4, 3)\` |
| **P1** | \`(2, 0, 0)\` | \`(3, 2, 2)\` | \`(1, 2, 2)\` | Step 1: **Yes!** \`(1,2,2) ≤ (3,3,2)\` → releases to \`(5, 3, 2)\` |
| **P2** | \`(2, 1, 1)\` | \`(4, 2, 2)\` | \`(2, 1, 1)\` | Step 2: **Yes!** \`(2,1,1) ≤ (5,3,2)\` → releases to \`(7, 4, 3)\` |

The sequence **P1 → P2 → P0** demonstrates that the current state is safe. To assess a new request, first check availability and remaining need, simulate granting it, then repeat the safety test on the resulting state.

### The 4 Deadlock Strategies Compared

| Strategy | How It Works | Pros | Cons |
| --- | --- | --- | --- |
| **Prevention** | Require all participants to acquire locks in one global order | Prevents circular wait over those locks | Requires consistent ordering everywhere |
| **Avoidance (Banker's)** | Simulate safe sequences before granting resources | Mathematically prevents deadlocks | Requires knowing max resource claims upfront (impractical for general apps) |
| **Detection & Recovery** | Build Wait-For Graph, detect cycles, abort a victim transaction | Flexible; used by PostgreSQL & MySQL | Victim work is rolled back and must be retried |
| **Ostrich Algorithm** | Ignore rare deadlocks | Zero overhead | User must restart a hung desktop app |

### Bonus Senior Bugs: Livelock & Priority Inversion
- **Livelock:** Two polite people in a hallway both step left, then both step right forever — threads keep retrying without making progress. **Fix:** Randomized exponential backoff!
- **Priority Inversion (Mars Pathfinder Bug!):** Low-priority thread holds a lock needed by High-priority thread, while Medium-priority threads keep preempting Low. **Fix:** **Priority Inheritance** (temporarily promote Low to High's priority until it unlocks).

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why must you ALWAYS write \`while not ready: cond.wait()\` instead of \`if not ready: cond.wait()\`?
Two reasons: (1) **Spurious wakeups** — OS kernels can legally wake a waiting thread even when no one called \`notify()\`; (2) **Stolen wakeup** — another consumer thread may wake up first and empty the queue before your thread acquires the mutex!
:::

:::qa Why does \`transfer_safe(a, a, 10)\` deadlock without the \`from_acct.id == to_acct.id\` guard?
Both \`first\` and \`second\` point to the exact same \`Account\` object. Python's \`threading.Lock\` is **non-reentrant**, so entering \`with second.lock:\` while already holding \`first.lock\` waits forever for itself to release the lock!
:::

:::qa When is a Semaphore better than a Mutex?
Use a lock for exclusive access to shared data. Use a counting semaphore to bound concurrent users of a resource or signal between threads. Ownership depends on the lock API.
:::
`
    },
    {
      id: "os-03-memory-virtual-memory",
      order: 3,
      short: "Memory & Virtual Memory",
      title: "Memory Management, Paging, TLB, Page Faults & CPU Cache Hierarchy",
      level: "Intermediate",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks OS", url: "https://www.geeksforgeeks.org/operating-systems/operating-systems/" }],
      summary: "Why virtual memory exists, CPU cache latency numbers, cache-locality benchmark, Paging & 1-level vs 4-level Page Table EAT math, Demand Paging, Page Replacement (FIFO, LRU, Clock), and Thrashing.",
      markdown: `# Memory Management, Paging, TLB & Virtual Memory

> [!NOTE]
> **Beginner Mental Model:** Imagine reading a 2,000-page encyclopedia (**Virtual Memory**) on a tiny desk that only fits **5 open pages** at a time (**Physical RAM**). You keep the other 1,995 pages on a bookshelf (**SSD/Swap**). An index card (**Page Table**) tells you which pages are currently on your desk. If you need page 842 and it's not on your desk, you get up and fetch it from the shelf — that trip is a **Page Fault**!

---

## 1. Why Virtual Memory Exists (3 Superpowers)
Virtual memory gives the operating system a way to control which physical pages a process can access.
1. **Isolation** comes from mappings and permissions. Separate processes can explicitly share selected pages.
2. **Contiguous ranges** can map to scattered physical frames. Physical fragmentation can still complicate large contiguous allocations.
3. **Oversubscription.** Virtual allocations can exceed physical RAM. File-backed pages can be reloaded and some anonymous pages can move to swap if configured. Memory pressure can still cause thrashing or allocation failure.

---

## 2. Illustrative latency estimates

Treat the times and scaled comparisons as approximate. Hardware and workload matter.

| Storage Tier | Latency | Human Scale Analogy | Engineering Impact |
| --- | --- | --- | --- |
| **CPU Register** | \`0.3 ns\` | Blink of an eye (1 sec) | Compiler holds loop counters here |
| **L1 CPU Cache** | \`1 ns\` | 3 seconds | Sequential arrays (\`NumPy\`, \`std::vector\`) fly here! |
| **L2 / L3 cache** | \`4–15 ns\` | Roughly 13–50 seconds | Following scattered pointers can cause more misses |
| **Main RAM (DRAM)** | \`100 ns\` | **5 minutes** | 100× slower than L1! Data fetched in **64-byte cache lines** |
| **NVMe SSD** | \`100 µs\` | **3.8 days** | 1,000× slower than RAM — avoid swap/page faults! |
| **Cross-Region Network** | \`100 ms\` | **10 years** | Why CDNs & local caches dominate system design! |

### Cache Locality Benchmark (Row-Major vs. Column-Major)
C multidimensional arrays and the default NumPy array below use row-major layout. Adjacent values often share a cache line. A column step here spans \`4096 × 8 = 32,768\` bytes. Transposed views or Fortran-order arrays can reverse the locality advantage.

\`\`\`python
import time
import numpy as np

matrix = np.ones((4096, 4096), dtype=np.float64)

# Row-major traversal: contiguous 64-byte cache lines (spatial locality!)
t0 = time.perf_counter()
row_sum = sum(row.sum() for row in matrix)
t_row = (time.perf_counter() - t0) * 1000

# Column traversal of this row-major array steps across rows and may reduce locality.
t0 = time.perf_counter()
col_sum = sum(matrix[:, c].sum() for c in range(matrix.shape[1]))
t_col = (time.perf_counter() - t0) * 1000

print(f"Row-major: {t_row:.2f} ms | Col-major: {t_col:.2f} ms | Ratio: {t_col / t_row:.1f}x slower")
# Example Output:
# Row-major: 11.40 ms | Col-major: 74.20 ms | Ratio: 6.5x slower
\`\`\`

---

## 3. Paging, Multi-Level Page Tables & The TLB

How does the CPU translate a 64-bit Virtual Address to Physical RAM?
1. Assume 4 KiB pages in a four-level x86-64 configuration. The low 12 bits give the offset because \`2¹² = 4096\` bytes.
2. The memory management unit translates the virtual page number to a physical frame number and checks permissions.
3. A flat table for 48 address bits would need \`2^(48−12) × 8 bytes = 512 GiB\` for eight-byte entries. A hierarchy can omit subtrees for unmapped regions.
4. The TLB caches translations. The example below assumes serial lookups, no page faults and no help from intermediate caches. A TLB miss can be resolved without a page fault.

### Effective Access Time (EAT): 1-Level vs. 4-Level Page Table Walk

\`\`\`text
Given: TLB hit rate = 98%, TLB lookup = 1 ns, RAM access = 100 ns

Case A — Classic Textbook 1-Level Page Table (1 RAM read per TLB miss):
  - TLB Hit  (98%): 1 ns (TLB) + 100 ns (data)                    = 101 ns
  - TLB Miss  (2%): 1 ns (TLB) + 100 ns (page table) + 100 ns     = 201 ns
  - EAT (1-level) = 0.98 × 101 + 0.02 × 201 = 103.0 ns

Case B — Real x86-64 4-Level Page Table (worst-case 4 RAM reads per TLB miss):
  - TLB Hit  (98%): 1 ns (TLB) + 100 ns (data)                    = 101 ns
  - TLB Miss  (2%): 1 ns (TLB) + 4×100 ns (4-level walk) + 100 ns = 501 ns
  - EAT (4-level) = 0.98 × 101 + 0.02 × 501 = 109.0 ns
\`\`\`

> [!TIP]
> For 64 GiB of mapped memory, 4 KiB pages require 16,777,216 leaf entries. With 2 MiB pages that falls to 32,768. In this example each translation covers 512 times as many bytes and the walk ends one level earlier.

---

## 4. Demand Paging, Page Replacement & Thrashing

A page fault is a synchronous exception. It can signal a missing mapping or an access permission problem. Linux can resolve some faults in memory, such as allocating a zero-filled page or copying a private page on write.
- If the address is invalid (e.g. dereferencing \`NULL\`): OS sends \`SIGSEGV\` (**Segmentation Fault**).
- If valid but on disk: OS loads the page into a free RAM frame, updates the Page Table, and retries the instruction.

### Page Replacement Algorithms Compared

| Algorithm | How It Evicts | Belady's Anomaly? | Pros & Cons |
| --- | --- | --- | --- |
| **FIFO** | Oldest loaded page | **Yes!** | Trivial to implement, but ignores hot frequently-used pages |
| **Optimal (Belady's)** | Page unused for longest in future | No | Theoretical lower bound; impossible online (needs future knowledge) |
| **LRU** | Least recently used page | No | Great temporal locality, but exact hardware tracking is too costly per instruction |
| **Clock (second chance)** | Scans circularly, clearing reference bits until a victim is found | Possible | A single search can scan every frame |

### Production Outage: Thrashing & The Linux OOM Killer
When active pages exceed available memory, repeated eviction and reloading can dominate useful work. This is thrashing. If reclaim cannot free enough memory, Linux may invoke the out-of-memory killer.

> [!WARNING]
> Track memory pressure, major faults, reclaim and termination events. Choose limits and swap policy for the actual workload, platform support and latency budget.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why can a contiguous array be faster to scan than a linked list?
A 64-byte cache line can hold sixteen four-byte values. With a contiguous aligned array, one fetch may supply many adjacent elements. Scattered list nodes can require extra fetches, and the next address depends on the current node. Array strides, node placement, cache state and work per item determine the actual speed.
:::

:::qa What is Belady's Anomaly?
In FIFO page replacement, increasing the number of physical RAM frames can actually *increase* the number of page faults for certain access patterns. Stack-based algorithms like **LRU** and **Optimal** mathematically never suffer from Belady's Anomaly.
:::

:::qa Why is the 512 GiB flat table unnecessary in this example?
In four-level x86-64 paging the root covers large address ranges. Unused branches need no lower tables. Memory cost depends on the number and distribution of mapped pages. Other configurations can use more levels.
:::
`
    },
    {
      id: "os-04-io-multiplexing-linux",
      order: 4,
      short: "I/O Multiplexing & Linux",
      title: "I/O Multiplexing (epoll, IOCP, io_uring), Zero-Copy & Linux Debugging",
      level: "Senior",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks OS", url: "https://www.geeksforgeeks.org/operating-systems/operating-systems/" }],
      summary: "How Nginx, Node.js, Redis, and FastAPI handle 50,000+ connections on 1 thread: syscalls, select/poll vs epoll/kqueue/IOCP/io_uring, Zero-Copy sendfile & mmap, and annotated Linux triage outputs.",
      markdown: `# I/O Multiplexing (epoll/IOCP/io_uring), Zero-Copy & Linux Internals

> [!NOTE]
> **Beginner Mental Model:** Imagine you are a waiter serving **500 tables** (client sockets).
> - **Thread-per-connection:** Hire 500 waiters (1 per table) — you go bankrupt paying wages (RAM)!
> - **select and poll** can sleep until readiness or a timeout. Each call supplies a set of descriptors, and the application scans the results to find ready entries.
> - **epoll** maintains an interest list and returns ready events. Windows IOCP reports completed operations, which is a different model.

---

## 1. User Mode vs. Kernel Mode & System Calls

On x86, ordinary applications run in user mode (ring 3). System calls such as \`accept\` and \`epoll_wait\` enter the kernel (ring 0). The same thread may return without a scheduler context switch.
- For one decimal MB, unbuffered one-byte reads need a million successful calls. Using 64 KiB per request needs 16 calls if every read except the last fills the buffer. Real timing depends on buffering, storage and scheduling.

---

## 2. Solving the C10K / C1M Problem

| I/O model | Work pattern | Scaling consideration | Examples |
| --- | --- | --- | --- |
| Blocking thread per socket | A thread waits for a connection | Thread memory and scheduling | Traditional threaded servers |
| select / poll | Scan descriptors on return | Linux select normally requires descriptor numbers below 1024. Poll has no matching fixed bitmap limit. | Portable POSIX code |
| epoll (Linux) / kqueue (BSD and macOS) | Batch ready events | Active descriptors and batch size | Nginx and event loops |
| IOCP (Windows) | Queue completed operations | Outstanding work and worker concurrency | Windows asynchronous servers |
| io_uring (Linux 5.1+) | Batch submissions and completions | Submission polling can avoid some system calls at a CPU cost | Asynchronous storage and networking |

\`\`\`mermaid
flowchart LR
    C["50,000 Client Sockets"] --> K["OS Kernel epoll<br/>RB-Tree (watched) + Ready List"]
    K -->|"epoll_wait() returns ONLY ready FDs"| EL["Single Event Loop Thread<br/>(FastAPI asyncio / Node.js / Nginx)"]
    EL -->|"Offload CPU / GPU / Sync DB"| TP["Worker Threadpool / GPU Queue"]
\`\`\`

### Comparing a blocking handler with an offloaded one

\`\`\`python
import asyncio
import time

def heavy_sync_function(n: int) -> int:
    """Simulate waiting on a blocking I/O operation."""
    time.sleep(0.15)
    return n * 10

# This blocks other tasks on the same event loop.
async def bad_handler(n: int) -> dict:
    return {"result": heavy_sync_function(n)}

# Offload blocking I/O. CPU-heavy Python code may need a process pool.
async def good_handler(n: int) -> dict:
    result = await asyncio.to_thread(heavy_sync_function, n)
    return {"result": result}

async def main():
    t0 = time.perf_counter()
    await asyncio.gather(*(bad_handler(i) for i in range(4)))
    print(f"bad_handler  (4 concurrent): {time.perf_counter() - t0:.2f}s  <-- serialized!")

    t0 = time.perf_counter()
    res = await asyncio.gather(*(good_handler(i) for i in range(4)))
    print(f"good_handler (4 concurrent): {time.perf_counter() - t0:.2f}s  <-- parallel! {res[:2]}")

asyncio.run(main())
# Illustrative timings with four available workers
# bad_handler  (4 concurrent): 0.60s  <-- serialized!
# good_handler (4 concurrent): 0.15s  <-- parallel! [{'result': 0}, {'result': 10}]
\`\`\`

---

## 3. Zero-Copy I/O (\`sendfile\` & \`mmap\`)

Where do bytes move when a server sends a file?
- With buffered \`read\` and \`write\`, bytes typically travel from the page cache to an application buffer and back to a kernel buffer. Two system calls typically involve four privilege transitions. Disk and device transfers depend on caching and hardware.
- \`sendfile\` can move data between descriptors inside the kernel, avoiding a round trip through the application. Internal copies depend on the implementation.
- \`mmap\` maps file pages into the process address space. This can defer loading model weights until first use. Measure the first inference as well as setup time.

> [!WARNING]
> **\`mmap\` Trade-Offs:** Because \`mmap\` relies on demand paging, touching an uncached page triggers a blocking **major page fault** (which stalls an async event loop!), and truncating a mapped file underneath another process can raise \`SIGBUS\`.

---

## 4. Senior Linux Production Troubleshooting Toolkit (With Sample Outputs)

When a production server spikes to 100% CPU or stops accepting connections, apply the **USE Method** (Utilization, Saturation, Errors):

\`\`\`bash
# 1. Quick Triage
uptime                       # Compare load with typical demand and CPU capacity
dmesg -T | tail -n 30        # Kernel errors, OOM killer events, disk failures
vmstat 1 3                   # r (run queue), si/so (swap!), cs (context switches/sec)
free -h                      # Check "available" (Linux uses free RAM for Page Cache)
ss -s                        # Watch for thousands of TIME_WAIT or CLOSE_WAIT!
iostat -xz 1 2               # Disk await latency & %util
\`\`\`

### How to Read Real Triage Output (Spotting Red Flags)

\`\`\`text
$ uptime
 14:22:01 up 42 days, 1 user, load average: 18.42, 14.10, 6.80
--> The short average exceeds the longer averages. Check runnable and uninterruptible tasks.

$ vmstat 1 2  # Only the second report is shown. The first includes averages since boot.
procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st
14  2 524288  84120  12040 410200  180  240  1200   450 9400 88200 72 18  0 10  0
--> The interval shows runnable tasks and swap traffic. Compare repeated samples against baseline.

$ ss -s
TCP:   4821 (estab 310, closed 4200, orphaned 12, timewait 4180)
--> TIME_WAIT often follows active closure. Check CLOSE_WAIT separately with ss -tan state close-wait.

$ iostat -xz -y 1 2  # One interval shown
Device    r/s    w/s   r_await  w_await  aqu-sz  %util
nvme0n1  420.0  880.0    0.45    18.90    9.40   98.20
--> Investigate write latency. A busy parallel device can still have spare capacity. Compare queue depth, throughput and latency over time.
\`\`\`

---

## 5. I/O Technique Trade-Offs

| Technique | Advantages | Limitations |
| --- | --- | --- |
| **\`epoll\` / \`kqueue\`** | Batched readiness notifications avoid scanning all inactive sockets in user space | Still requires 1 syscall per \`read\`/\`write\`; poor async support for local disk files |
| **\`io_uring\`** | True async disk + network I/O; ring buffers batch syscalls down to near-zero | Newer kernel surface (5.1+); stricter security sandboxing needed in containers |
| **mmap** | Access mapped pages without an explicit read into a second user buffer | First access may fault and wait for storage. Truncation can trigger SIGBUS. |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa What does an increasing number of CLOSE_WAIT sockets mean?
The peer has finished sending. The local side may still send data. Persistent growth warrants checking whether application cleanup is delayed or missing.
:::

:::qa What is the difference between Level-Triggered and Edge-Triggered mode in \`epoll\`?
Level-triggered readiness can repeat while data remains. With edge-triggered epoll, use nonblocking I/O and keep reading until EAGAIN, EOF or an error. Leaving buffered data behind and waiting for another edge may stall the reader.
:::

:::qa Why does \`free -h\` often show almost zero "free" RAM on a healthy Linux server?
The Linux page cache uses otherwise idle memory. The available column estimates how much memory new work could use without swapping. Some pages need writeback before reuse.
:::
`
    },
    {
      id: "os-05-filesystems-storage",
      order: 5,
      short: "File Systems & Storage",
      title: "File Systems, Inodes, Journaling, Page Cache & fsync Durability",
      level: "Intermediate",
      readMin: 16,
      sources: [{ label: "GeeksforGeeks OS", url: "https://www.geeksforgeeks.org/operating-systems/operating-systems/" }],
      summary: "How Linux stores files: VFS, Inodes & directories, Hard vs Soft links, Extents, Journaling crash consistency, Page Cache vs fsync() (including parent dir fsync), and NVMe SSD write amplification.",
      markdown: `# File Systems, Inodes, Journaling & Storage Internals

> [!NOTE]
> **Beginner Mental Model:** Think of a Linux filesystem like a **library**. A **Directory** is just the card catalog mapping a book title (\`app.log\`) to a shelf ID (**Inode #4821**). The **Inode** is the book's metadata card (size, owner, permissions, and the list of disk blocks holding the actual pages). Crucially, the filename is **not** stored inside the inode!

---

## 1. VFS, Inodes, Extents & Hard vs. Soft Links

### The Virtual File System (VFS)
Linux supports dozens of filesystems (\`ext4\`, \`XFS\`, \`btrfs\`, \`tmpfs\`, \`NFS\`, \`/proc\`). The **VFS** is an in-kernel abstraction layer defining common interfaces (\`superblock\`, \`inode\`, \`dentry\`, \`file\`) so your program calls the exact same \`open()\`, \`read()\`, and \`write()\` syscalls regardless of whether the file lives on an NVMe SSD, RAM disk, or remote network share.

### Block Pointers vs. Extents
With 4 KiB data blocks, a fully allocated 1 GiB file needs 262,144 data blocks. Classic indirect block schemes record individual block addresses. Extent-based filesystems such as ext4 describe contiguous runs with a starting location and length.

### Hard Links vs. Soft (Symbolic) Links

| Feature | Hard Link (\`ln data.csv backup.csv\`) | Symbolic / Soft Link (\`ln -s data.csv link.csv\`) |
| --- | --- | --- |
| **Inode Number** | **Identical** inode (increments \`link_count\` to 2) | **Separate** inode storing a text path string |
| **Remove original name** | Another hard link still reaches the data. Open references can also keep the file alive. | A link to the missing path dangles |
| **Cross Partitions** | No (inodes are per-filesystem) | Yes |
| **Directories** | Forbidden (prevents infinite directory cycles) | Allowed |

> [!WARNING]
> **Famous Production Incident:** Disk hits 100%. You run \`rm /var/log/huge.log\`, yet \`df -h\` *still* shows 100% full!
> **Why?** A process may still hold the deleted file open. Removing the last directory link allows space reclamation once remaining references, including open file descriptions and mappings, are released. See [unlink(2)](https://man7.org/linux/man-pages/man2/unlink.2.html).
> Find open unlinked files with \`lsof +L1\`. Follow the service documentation to reopen logs safely. Writing to the old path may create a different file. A hangup signal can terminate a process without an appropriate handler.

---

## 2. Crash Consistency, Journaling & NVMe Write Amplification

### Journaling (ext4 / XFS)
File creation can update an inode, allocation metadata and a directory. A crash between writes can leave inconsistent records.
- A journal records changes so recovery can replay committed metadata transactions. Recovery duration depends on the workload and filesystem. Metadata consistency alone does not establish application durability.

### NVMe SSD Internals & Write Amplification (WAF)
NAND flash can program pages but erases larger blocks. A controller may write an update to a new location, then copy live pages during garbage collection. Geometry varies across devices.
- Device write amplification divides physical flash bytes written by host bytes written. If the host writes 4 GiB and the flash receives 10 GiB, the factor is 2.5. Application and filesystem writes can add further amplification.
- Measure device behavior under load. Spare capacity and discard support can help. Filesystem free space and dedicated device over-provisioning are different quantities.

---

## 3. Page Cache, \`write()\` vs. \`fsync()\` & Atomic Durable Writes

Python may buffer writes in the process. \`flush()\` hands buffered bytes to the OS. With ordinary buffered I/O, the OS can still hold dirty pages in memory.
- Losing power before synchronization can lose an acknowledged write.
- On Linux filesystems supporting directory synchronization, sync the temporary file, replace the name within one filesystem and sync the directory. The example assumes a trusted parent and creates a fresh file with new permissions. A directory sync failure can occur after the new name is visible.

\`\`\`python
import os
import tempfile

def atomic_durable_write(path: str, data: bytes) -> None:
    """Demonstrate local file replacement. Directory sync is platform dependent."""
    parent_dir = os.path.dirname(os.path.abspath(path))
    with tempfile.NamedTemporaryFile(dir=parent_dir, delete=False) as f:
        tmp = f.name
    try:
        with open(tmp, "wb") as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    except BaseException:
        try:
            os.unlink(tmp)
        except FileNotFoundError:
            pass
        raise
    if hasattr(os, "O_DIRECTORY"):  # Without this step the demo only checks visibility.
        dir_fd = os.open(parent_dir, os.O_RDONLY | os.O_DIRECTORY)
        try:
            os.fsync(dir_fd)
        finally:
            os.close(dir_fd)

if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as d:
        target = os.path.join(d, "checkpoint.json")
        atomic_durable_write(target, b'{"step": 4200, "loss": 0.142}')
        with open(target, "rb") as f:
            print("Read back:", f.read().decode())

# Expected Output:
# Read back: {"step": 4200, "loss": 0.142}
\`\`\`

---

## 4. Storage Mode Trade-Offs

| Mode | Advantages | Limitations |
| --- | --- | --- |
| **Buffered I/O (Page Cache)** | Microsecond writes; automatic read-ahead & caching for normal apps | Data loss on crash without \`fsync()\`; double-caching with DB buffer pools |
| **Direct I/O** | Can reduce double buffering | Support and alignment constraints vary. Durability still requires synchronization |
| **ext4 ordered journaling** | Orders related data writes before journaled metadata commits | Journal writes add overhead |

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Why do databases like MySQL InnoDB use \`O_DIRECT\` to bypass the OS Page Cache?
A database buffer pool and the OS page cache can retain copies of the same data. The overlap varies with access patterns, memory pressure and I/O configuration. Direct I/O can reduce duplication where supported.
:::

:::qa Why isn't \`os.fsync(tmp_fd)\` + \`os.replace(tmp, path)\` alone guaranteed to survive a power cut on Linux?
\`fsync(tmp_fd)\` flushes the file's data and inode, but the **rename** updates the **parent directory's** mapping table in RAM. Without calling \`os.fsync(parent_dir_fd)\`, a sudden power loss can leave the directory still pointing to the old file (or neither)!
:::

:::qa Why does high NVMe Write Amplification hurt database tail latency?
Garbage collection competes with foreground operations for flash bandwidth. When few clean blocks remain, copying live pages can delay a small fraction of writes enough to raise tail latency. Measure the actual device under sustained load.
:::
`
    }
  ]
});
