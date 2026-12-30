window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "cp-algo",
  order: 10,
  name: "CP-Algorithms Mastery",
  icon: "⚡",
  category: "Algorithms & DSA",
  roleTags: ["all", "backend", "interview"],
  sourceLabel: "CP-Algorithms (cp-algorithms.com)",
  sourceUrl: "https://cp-algorithms.com/index.html",
  description: "From intuitive foundations to competitive-grade mastery (cp-algorithms.com): Number Theory, Fenwick & Segment Trees, Shortest Paths/MST/Tarjan/LCA/Max Flow, and KMP/Z-Function/Hashing.",
  articles: [
    {
      id: "cp-01-algebra-number-theory",
      order: 1,
      short: "Algebra & Number Theory",
      title: "CP-Algorithms Algebra: Binary Exponentiation, Sieve, GCD & Modular Inverse",
      level: "Intermediate",
      readMin: 20,
      sources: [{ label: "CP-Algorithms", url: "https://cp-algorithms.com/index.html" }],
      summary: "Why OAs use mod 10^9 + 7, Binary Exponentiation intuition (10^18 powers in 60 steps), Euclidean & Extended GCD, Sieve of Eratosthenes, Fermat's Little Theorem Modular Inverse, and O(N) precomputed O(1) nCr queries.",
      markdown: `# CP-Algorithms Algebra: Exponentiation, Primes, GCD & Modular Math

> [!NOTE]
> Break 13 into 8 + 4 + 1. Repeated squaring gives the powers for each binary place. Multiply the selected powers and reduce modulo m at every step. For exponent one billion the loop below makes 30 squarings plus 13 accumulator multiplications. These counts assume each modular operation has unit cost.

---

## 1. Binary Exponentiation — \`O(log n)\`

Initializing \`res = 1 % mod\` (instead of \`res = 1\`) handles the edge case \`mod == 1\`, where \`binpow(a, 0, 1)\` must return \`0\` rather than \`1\`.

\`\`\`python
def binpow(a: int, n: int, mod: int = 10**9 + 7) -> int:
    if n < 0:
        raise ValueError("Expected a nonnegative exponent")
    if mod <= 0:
        raise ValueError("mod must be positive")
    res = 1 % mod
    a %= mod
    while n > 0:
        if n & 1:
            res = (res * a) % mod
        a = (a * a) % mod
        n >>= 1
    return res

print(binpow(3, 13, 10**9 + 7))  # 1594323
print(binpow(5, 0, 1))           # 0
print(binpow(2, 10**18, 10**9 + 7))  # 719476260
\`\`\`

---

## 2. Euclidean & Extended Euclidean GCD — \`O(log min(a, b))\`

- **Euclidean GCD** uses \`gcd(a, b) = gcd(b, a % b)\`.
- **Extended GCD (\`ext_gcd\`)** also finds integers \`(x, y)\` satisfying **Bézout's identity**: \`a·x + b·y = gcd(a, b)\`.
- When \`gcd(a, m) == 1\`, \`x % m\` is the **modular inverse of \`a\` modulo \`m\`** — and unlike Fermat's Little Theorem, this works even when \`m\` is **composite** (not prime)!

\`\`\`python
def gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return abs(a)

def ext_gcd(a: int, b: int) -> tuple[int, int, int]:
    """Returns (g, x, y) such that a*x + b*y = g = gcd(a, b)."""
    if b == 0:
        return (abs(a), -1 if a < 0 else 1, 0)
    g, x1, y1 = ext_gcd(b, a % b)
    return (g, y1, x1 - (a // b) * y1)

def mod_inverse_general(a: int, mod: int) -> int:
    """Require a modulus greater than one and coprime inputs."""
    if mod <= 1:
        raise ValueError("Expected modulus greater than one")
    g, x, _ = ext_gcd(a % mod, mod)
    if g != 1:
        raise ValueError(f"Inverse does not exist: gcd({a}, {mod}) = {g}")
    return x % mod

print(gcd(48, 18))                     # 6
g, x, y = ext_gcd(30, 18)
print(g, 30 * x + 18 * y == g)         # 6 True
print(mod_inverse_general(3, 10))      # 7 (since 3 * 7 = 21 ≡ 1 mod 10)
\`\`\`

---

## 3. Sieve of Eratosthenes — \`O(n log log n)\`

Mark multiples from \`p * p\`. For \`2 <= k < p\`, a smaller prime factor of k has already accounted for \`k * p\`. The multiple \`1 * p\` is the prime itself and must remain unmarked.

\`\`\`python
def sieve(n: int) -> list[int]:
    if n < 2:
        return []
    is_prime = bytearray(b"\\x01") * (n + 1)
    is_prime[0] = is_prime[1] = 0
    p = 2
    while p * p <= n:
        if is_prime[p]:
            # Slice assignment in Python runs at C speed!
            is_prime[p * p : n + 1 : p] = bytearray(len(range(p * p, n + 1, p)))
        p += 1
    return [i for i in range(2, n + 1) if is_prime[i]]

print(sieve(30))  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
\`\`\`

---

## 4. Fermat's Little Theorem & \`O(N)\` Precomputed \`nCr mod p\`

You **cannot** write \`(a / b) % MOD\` in modular arithmetic. When \`MOD\` is prime (like \`10⁹ + 7\`) **and \`b % MOD != 0\`**, **Fermat's Little Theorem** states:

\`\`\`text
b^(MOD - 1) ≡ 1 (mod MOD)   ==>   b^(-1) ≡ b^(MOD - 2) (mod MOD)
\`\`\`

> [!WARNING]
> **Precondition.** With a prime modulus, the divisor must be nonzero modulo that prime. Check this before exponentiation. A returned integer does not prove an inverse exists.

### \`O(N)\` Factorial & Inverse Factorial Precomputation → \`O(1)\` \`nCr\`

Computing \`inv_fact[i]\` with \`binpow\` inside a loop costs \`O(N log MOD)\`. Instead, compute **only one** modular inverse for \`inv_fact[N]\`, then fill backwards in **\`O(N)\`** using \`inv_fact[i - 1] = inv_fact[i] * i % MOD\`.

\`\`\`python
class Combinatorics:
    def __init__(self, max_n: int, mod: int = 10**9 + 7):
        # Caller supplies a prime modulus. All tabulated factorials must be invertible.
        if not 0 <= max_n < mod:
            raise ValueError("Require 0 <= max_n < prime modulus")
        self.mod = mod
        self.fact = [1] * (max_n + 1)
        for i in range(1, max_n + 1):
            self.fact[i] = (self.fact[i - 1] * i) % mod

        self.inv_fact = [1] * (max_n + 1)
        # Only ONE exponentiation! Requires max_n < mod (so fact[max_n] % mod != 0)
        self.inv_fact[max_n] = pow(self.fact[max_n], mod - 2, mod)
        for i in range(max_n, 0, -1):
            self.inv_fact[i - 1] = (self.inv_fact[i] * i) % mod

    def nCr(self, n: int, r: int) -> int:
        if not 0 <= n < len(self.fact):
            raise IndexError("n is outside the precomputed table")
        if r < 0 or r > n:
            return 0
        return (self.fact[n] * self.inv_fact[r] % self.mod) * self.inv_fact[n - r] % self.mod

comb = Combinatorics(1000)
print(comb.nCr(10, 3))    # 120
print(comb.nCr(20, 10))   # 184756
\`\`\`

---

## 5. Complexity Summary

| Algorithm | Time Complexity | Space Complexity | Preconditions / Notes |
| --- | --- | --- | --- |
| **Binary Exponentiation** | \`O(log n)\` | \`O(1)\` | Initialize \`res = 1 % mod\` for \`mod == 1\` |
| **Euclidean / Extended GCD** | \`O(log min(a, b))\` | \`O(1)\` / \`O(log min)\` | General mod inverse requires \`gcd(a, m) == 1\` |
| **Sieve of Eratosthenes** | \`O(n log log n)\` | \`O(n)\` | Start inner marking at \`p * p\` |
| **Fermat Modular Inverse** | \`O(log MOD)\` | \`O(1)\` | \`MOD\` must be prime AND \`b % MOD != 0\` |
| **Precomputed \`nCr\`** | \`O(N + log MOD)\` build, \`O(1)\` query | \`O(N)\` | Requires prime MOD and \`N < MOD\` |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why does the Sieve of Eratosthenes inner loop start at \`p * p\` instead of \`2 * p\`?
For example, when p is 5, the numbers 10, 15 and 20 have already been marked by 2 or 3. Start at 25. Stop once the next candidate squared exceeds n.
:::

:::qa When should you use Extended GCD instead of Fermat's Little Theorem for modular inverse?
Use **Extended GCD** whenever the modulus \`m\` is **not prime** (for example \`m = 10⁹\` or \`m = 2³²\`), provided \`gcd(a, m) == 1\`. Fermat's Little Theorem (\`a^(m-2) mod m\`) is only valid when \`m\` is prime and \`a % m != 0\`.
:::

:::qa How does \`inv_fact[i - 1] = inv_fact[i] * i % MOD\` avoid \`N\` separate exponentiations?
Since \`1 / (i - 1)! = i / i!\`, each backward step takes one modular multiplication. Including the first inverse gives O(N + log MOD) modular operations, linear in N for a fixed modulus.
:::`
    },
    {
      id: "cp-02-advanced-data-structures",
      order: 2,
      short: "Fenwick, Segment Tree & Sparse Table",
      title: "Range Query Data Structures: Prefix Sum → Sparse Table → Fenwick → Segment Tree",
      level: "Senior",
      readMin: 24,
      sources: [{ label: "CP-Algorithms", url: "https://cp-algorithms.com/index.html" }],
      summary: "Intuitive progression from Prefix Sums & Difference Arrays to Sparse Tables, O(n)-built Fenwick Trees (BIT), and Iterative Segment Trees + Lazy Propagation for O(log N) dynamic range queries & updates.",
      markdown: `# Range Query Data Structures (Prefix → Sparse → Fenwick → Segment Tree)

> [!NOTE]
> Changing the first value affects every prefix sum. Changing the last affects just one. A Fenwick tree or segment tree limits each point update to O(log n) aggregates even in the worst case.

---

## 1. Choosing the Right Structure Instantly

| Data Structure | Build | Query | Point Update | Range Update | Pick When... |
| --- | --- | --- | --- | --- | --- |
| **Prefix Sum** | \`O(n)\` | \`O(1)\` | \`O(n)\` rebuild | \`O(n)\` rebuild | Static array — many range sum queries, no updates |
| **Difference Array** | \`O(n)\` | \`O(n)\` prefix rebuild | \`O(1)\` | \`O(1)\` (offline) | Batch range-adds first, then 1 final prefix sum pass |
| **Sparse Table** | \`O(n log n)\` | **\`O(1)\`** | Static | Static | Static **Range Min / Max / GCD** (idempotent ops) |
| **Fenwick Tree (BIT)** | **\`O(n)\`** | \`O(log n)\` | \`O(log n)\` | \`O(log n)\` (2 BITs) | Dynamic prefix sums, inversion count, order stats |
| **Segment Tree** | \`O(n)\` | \`O(log n)\` | \`O(log n)\` | \`O(log n)\` (Lazy) | Dynamic Range Min/Max/Sum/XOR or custom monoid merges |

> [!TIP]
> For inclusive range additions use a difference array with n + 1 slots. Add v at l and subtract it at r + 1. Accumulate the first n entries and add those running totals to the original values. The extra slot accommodates updates ending at the last index.

---

## 2. Sparse Table — \`O(1)\` Static Range Minimum Query

Precompute \`st[k][i]\` = minimum of the length-\`2^k\` block starting at \`i\`. Any query \`[l, r]\` of length \`L = r - l + 1\` is covered by two overlapping blocks of size \`2^k\` where \`k = L.bit_length() - 1\`.

\`\`\`python
class SparseTableRMQ:
    def __init__(self, arr: list[int]):
        n = len(arr)
        self.st = [arr[:]]
        k = 1
        while (1 << k) <= n:
            prev = self.st[k - 1]
            half = 1 << (k - 1)
            cur = [min(prev[i], prev[i + half]) for i in range(n - (1 << k) + 1)]
            self.st.append(cur)
            k += 1

    def query(self, l: int, r: int) -> int:
        """Minimum on inclusive range [l, r] in O(1)."""
        if not 0 <= l <= r < len(self.st[0]):
            raise IndexError("Invalid inclusive range")
        k = (r - l + 1).bit_length() - 1
        return min(self.st[k][l], self.st[k][r - (1 << k) + 1])

rmq = SparseTableRMQ([4, 2, 7, 1, 9, 3, 5])
print(rmq.query(0, 2), rmq.query(1, 5), rmq.query(4, 6))  # 2 1 3
\`\`\`

---

## 3. Fenwick Tree (BIT) — \`O(n)\` Build & \`O(log n)\` Updates

> [!WARNING]
> **Indexing trap.** This [Fenwick tree](https://cp-algorithms.com/data_structures/fenwick.html) uses positions 1 through n. At zero, \`i & -i\` equals zero, so an unchecked update never advances. A zero-based variant uses different update and query rules.

\`\`\`python
class FenwickTree:
    def __init__(self, n: int):
        self.n = n
        self.bit = [0] * (n + 1)  # 1-indexed

    @classmethod
    def from_array(cls, arr: list[int]) -> "FenwickTree":
        """Linear O(n) build: propagate each bucket directly to its immediate parent."""
        ft = cls(len(arr))
        for i, val in enumerate(arr, 1):
            ft.bit[i] += val
            parent = i + (i & -i)
            if parent <= ft.n:
                ft.bit[parent] += ft.bit[i]
        return ft

    def add(self, i: int, delta: int) -> None:
        if i <= 0 or i > self.n:
            raise IndexError("FenwickTree is 1-indexed: i must be in [1, n]")
        while i <= self.n:
            self.bit[i] += delta
            i += i & -i           # Jump UP to parent bucket via lowest set bit

    def prefix_sum(self, i: int) -> int:
        if not 0 <= i <= self.n:
            raise IndexError("Invalid prefix length")
        s = 0
        while i > 0:
            s += self.bit[i]
            i -= i & -i           # Jump DOWN removing lowest set bit
        return s

    def range_sum(self, l: int, r: int) -> int:
        if not 1 <= l <= r <= self.n:
            raise IndexError("Invalid one-based range")
        return self.prefix_sum(r) - self.prefix_sum(l - 1)

ft = FenwickTree.from_array([3, 2, -1, 6, 5, 4])
print(ft.range_sum(2, 5))  # 2 + (-1) + 6 + 5 = 12
ft.add(3, 5)               # Index 3 becomes 4
print(ft.range_sum(2, 5))  # 17
\`\`\`

---

## 4. Iterative Segment Tree — Fast \`O(log n)\` Point Update & Range Query

Leaves occupy indices n through 2n − 1. Parents occupy 1 through n − 1. This layout reserves 2n list slots. The recursive example below reserves 4n per array for simpler indexing.

\`\`\`python
class IterativeSegTree:
    """Zero-based sums. To use min, change every merge and start with positive infinity."""
    def __init__(self, arr: list[int]):
        self.n = len(arr)
        self.tree = [0] * (2 * self.n)
        self.tree[self.n:] = arr
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, idx: int, val: int) -> None:
        if not 0 <= idx < self.n:
            raise IndexError("Invalid index")
        pos = idx + self.n
        self.tree[pos] = val
        while pos > 1:
            pos >>= 1
            self.tree[pos] = self.tree[2 * pos] + self.tree[2 * pos + 1]

    def query(self, l: int, r: int) -> int:
        """Sum on half-open interval [l, r) in O(log n)."""
        if not 0 <= l <= r <= self.n:
            raise IndexError("Invalid half-open range")
        res = 0
        l += self.n
        r += self.n
        while l < r:
            if l & 1:
                res += self.tree[l]
                l += 1
            if r & 1:
                r -= 1
                res += self.tree[r]
            l >>= 1
            r >>= 1
        return res

seg = IterativeSegTree([1, 3, 5, 7, 9, 11])
print(seg.query(1, 4))  # 3 + 5 + 7 = 15
seg.update(2, 10)
print(seg.query(1, 4))  # 3 + 10 + 7 = 20
\`\`\`

---

## 5. Segment Tree with Lazy Propagation — \`O(log n)\` Range Add & Range Sum

When you need **both** range updates (add \`delta\` to every element in \`[l, r]\`) and range queries in \`O(log n)\`, store pending updates in \`lazy[node]\` and push them down only when traversing into children.

\`\`\`python
class LazySegTree:
    """0-indexed Segment Tree with Lazy Propagation for range-add & range-sum."""
    def __init__(self, arr: list[int]):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        if self.n > 0:
            self._build(1, 0, self.n - 1, arr)

    def _build(self, node: int, l: int, r: int, arr: list[int]) -> None:
        if l == r:
            self.tree[node] = arr[l]
            return
        mid = (l + r) // 2
        self._build(2 * node, l, mid, arr)
        self._build(2 * node + 1, mid + 1, r, arr)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def _apply(self, node: int, l: int, r: int, val: int) -> None:
        self.tree[node] += val * (r - l + 1)
        self.lazy[node] += val

    def _push(self, node: int, l: int, r: int) -> None:
        if self.lazy[node] != 0:
            mid = (l + r) // 2
            self._apply(2 * node, l, mid, self.lazy[node])
            self._apply(2 * node + 1, mid + 1, r, self.lazy[node])
            self.lazy[node] = 0

    def range_add(self, ql: int, qr: int, val: int, node: int = 1, l: int = 0, r: int | None = None) -> None:
        if r is None:
            if not 0 <= ql <= qr < self.n:
                raise IndexError("Invalid inclusive range")
            r = self.n - 1
        if ql <= l and r <= qr:
            self._apply(node, l, r, val)
            return
        self._push(node, l, r)
        mid = (l + r) // 2
        if ql <= mid:
            self.range_add(ql, qr, val, 2 * node, l, mid)
        if qr > mid:
            self.range_add(ql, qr, val, 2 * node + 1, mid + 1, r)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def range_sum(self, ql: int, qr: int, node: int = 1, l: int = 0, r: int | None = None) -> int:
        if r is None:
            if not 0 <= ql <= qr < self.n:
                raise IndexError("Invalid inclusive range")
            r = self.n - 1
        if ql <= l and r <= qr:
            return self.tree[node]
        self._push(node, l, r)
        mid = (l + r) // 2
        ans = 0
        if ql <= mid:
            ans += self.range_sum(ql, qr, 2 * node, l, mid)
        if qr > mid:
            ans += self.range_sum(ql, qr, 2 * node + 1, mid + 1, r)
        return ans

lseg = LazySegTree([1, 2, 3, 4, 5])
lseg.range_add(1, 3, 10)   # Array becomes [1, 12, 13, 14, 5]
print(lseg.range_sum(0, 4))  # 45
print(lseg.range_sum(1, 3))  # 39
\`\`\`

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why does the two-overlapping-block method work for minima but fail for sums?
Because \`min(A, B)\` is **idempotent** (\`min(x, x) = x\`), so overlapping two power-of-2 intervals covering \`[L, R]\` does not alter the result. Overlapping sums would double-count the shared middle elements.
:::

:::qa Why does \`FenwickTree.add(0, delta)\` cause an infinite loop if unguarded?
This implementation advances by \`i & -i\`. At zero the increment is zero, so the loop would never terminate. Reject updates outside 1 through n. A prefix query at zero can still return the sum of an empty prefix.
:::

:::qa Why can't a standard Fenwick Tree answer dynamic Range Minimum Queries (RMQ) directly?
Fenwick Trees compute range queries via prefix subtraction: \`query(l, r) = prefix(r) - prefix(l - 1)\`. Addition has an inverse (subtraction), whereas \`min\` and \`max\` do **not** have an inverse operation — so use a **Segment Tree** for dynamic RMQ.
:::`
    },
    {
      id: "cp-03-advanced-graphs",
      order: 3,
      short: "Shortest Paths, MST, SCC & LCA",
      title: "CP-Algorithms Graphs: Dijkstra, Bellman-Ford, MST, Tarjan Bridges, SCC & LCA",
      level: "Senior",
      readMin: 26,
      sources: [{ label: "CP-Algorithms", url: "https://cp-algorithms.com/index.html" }],
      summary: "Complete runnable Python mastery of graph algorithms: BFS vs 0-1 BFS vs Dijkstra vs Bellman-Ford vs Floyd-Warshall, Kruskal & Prim MST, Tarjan Bridges, Kosaraju SCC, Binary Lifting LCA, and Dinic's Max Flow.",
      markdown: `# CP-Algorithms Graphs: Shortest Paths, MST, Tarjan, SCC, LCA & Max Flow

> [!NOTE]
> **Competitive Graph Playbook:** Every graph problem reduces to picking the right invariant: **edge weights** determine your shortest-path algorithm, **tree structure** enables \`O(log N)\` Binary Lifting LCA, **DFS timestamps** reveal Bridges and SCCs in linear time, and **layered residual networks** power Dinic's Max Flow.

---

## 1. Shortest Path Decision Tree

| Edge Weights | Best Algorithm | Time Complexity | Key Gotcha |
| --- | --- | --- | --- |
| All \`1\` (unweighted) | **BFS** | \`O(V + E)\` | Mark visited on enqueue |
| Only \`0\` or \`1\` | **0-1 BFS (Deque)** | \`O(V + E)\` | Push 0-edges to **front**, 1-edges to **back** |
| Non-negative (\`w >= 0\`) | **Dijkstra (Min-Heap)** | \`O((V + E) log V)\` | Skip stale entries: \`if d > dist[u]: continue\` |
| Negative weights | **Bellman-Ford** | \`O(V · E)\` | Detects negative cycles **reachable from \`src\`** |
| All pairs on small dense graphs | **Floyd–Warshall** | \`O(V³)\` | Put intermediate vertex k in the outer loop. Check memory and time limits. |

### Dijkstra & Bellman-Ford (Complete Runnable Python)

> [!WARNING]
> **Bellman-Ford Reachability Caveat:** Starting with \`dist[src] = 0\` and \`dist[other] = inf\` only detects negative cycles **reachable from \`src\`**. To detect a negative cycle *anywhere* in a disconnected graph, initialize every \`dist[v] = 0\` (equivalent to adding a virtual super-source with 0-weight edges to all vertices).

\`\`\`python
import heapq

def dijkstra(n: int, adj: list[list[tuple[int, int]]], src: int) -> list[float]:
    if any(w < 0 for row in adj for _, w in row):
        raise ValueError("Dijkstra requires nonnegative weights")
    dist = [float("inf")] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # Skip stale heap entry
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist

def bellman_ford(n: int, edges: list[tuple[int, int, int]], src: int) -> tuple[list[float], bool]:
    """If a reachable negative cycle exists, distances downstream of it are provisional."""
    dist = [float("inf")] * n
    dist[src] = 0
    for _ in range(n - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break
    # V-th pass: any further relaxation proves a negative cycle reachable from src
    has_neg_cycle = any(
        dist[u] != float("inf") and dist[u] + w < dist[v] for u, v, w in edges
    )
    return dist, has_neg_cycle

g = [[(1, 4), (2, 1)], [(3, 1)], [(1, 2), (3, 5)], []]
print(dijkstra(4, g, 0))  # [0, 3, 1, 4]
print(bellman_ford(3, [(0, 1, 2), (1, 2, -3), (2, 1, 1)], 0))  # ([0, -2, -3], True)
\`\`\`

---

## 2. Minimum Spanning Tree: Kruskal & Prim

- **Kruskal's MST (\`O(E log E)\`):** Sort edges by weight ascending; add \`(u, v)\` if DSU connects two different components. Best for **sparse** graphs.
- **Prim** grows a tree from one vertex. The heap version below takes O((V + E) log V) on simple graphs. For dense graphs an array-based O(V²) version can avoid heap overhead. Both examples require a nonempty connected undirected graph.

\`\`\`python
import heapq

def kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> int:
    """edges = [(w, u, v)]. Returns total MST weight (assumes connected)."""
    parent = list(range(n))
    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = taken = 0
    for w, u, v in sorted(edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
            taken += 1
            if taken == n - 1:
                break
    if n < 1 or taken != n - 1:
        raise ValueError("Expected a nonempty connected graph")
    return total

def prim_mst(n: int, adj: list[list[tuple[int, int]]]) -> int:
    if n < 1:
        raise ValueError("Empty graph")
    visited = [False] * n
    pq = [(0, 0)]  # (weight, node)
    total = 0
    while pq:
        w, u = heapq.heappop(pq)
        if visited[u]:
            continue
        visited[u] = True
        total += w
        for v, nw in adj[u]:
            if not visited[v]:
                heapq.heappush(pq, (nw, v))
    if not all(visited):
        raise ValueError("Disconnected graph")
    return total

mst_edges = [(1, 0, 1), (4, 0, 2), (2, 1, 2), (3, 1, 3), (5, 2, 3)]
mst_adj: list[list[tuple[int, int]]] = [[] for _ in range(4)]
for w, u, v in mst_edges:
    mst_adj[u].append((v, w))
    mst_adj[v].append((u, w))
print(kruskal_mst(4, mst_edges), prim_mst(4, mst_adj))  # 6 6
\`\`\`

---

## 3. Tarjan's Bridges (Handling Parent & Parallel Edges)

Track discovery time \`tin[u]\` and lowest discovery time reachable via tree + back edges \`low[u]\`. Tree edge \`(u, v)\` is a **Bridge** iff \`low[v] > tin[u]\`.

> [!TIP]
> **Parallel Edges Gotcha:** If you skip the parent by checking \`if v == parent: continue\`, a **parallel edge** between \`u\` and \`parent\` gets ignored and you falsely report a bridge! Instead, pass the **edge ID** \`peid\` and skip only \`if eid == peid: continue\`.

\`\`\`python
def tarjan_bridges(n: int, edges: list[tuple[int, int]]) -> list[tuple[int, int]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for eid, (u, v) in enumerate(edges):
        adj[u].append((v, eid))
        adj[v].append((u, eid))

    tin = [-1] * n
    low = [0] * n
    timer = 0
    bridges: list[tuple[int, int]] = []

    def dfs(u: int, peid: int) -> None:
        nonlocal timer
        tin[u] = low[u] = timer
        timer += 1
        for v, eid in adj[u]:
            if eid == peid:
                continue  # Skip ONLY the exact incoming edge (handles parallel edges!)
            if tin[v] != -1:
                low[u] = min(low[u], tin[v])
            else:
                dfs(v, eid)
                low[u] = min(low[u], low[v])
                if low[v] > tin[u]:
                    bridges.append((u, v))

    for i in range(n):
        if tin[i] == -1:
            dfs(i, -1)
    return bridges

print(tarjan_bridges(4, [(0, 1), (1, 2), (2, 0), (1, 3)]))           # [(1, 3)]
print(tarjan_bridges(3, [(0, 1), (0, 1), (1, 2)]))                   # [(1, 2)] (parallel 0-1 is NOT a bridge)
\`\`\`

---

## 4. Kosaraju's Strongly Connected Components (SCC) — \`O(V + E)\`

Two linear DFS passes decompose any directed graph into its **Strongly Connected Components** (returned in topological order of the condensation DAG):
- Pass 1: Run DFS on the original graph and push nodes onto \`order\` on exit (postorder).
- Pass 2: Pop nodes in reverse postorder and run DFS on the **transposed** (reversed-edge) graph.

\`\`\`python
def kosaraju_scc(n: int, edges: list[tuple[int, int]]) -> list[list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    radj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        radj[v].append(u)

    vis = [False] * n
    order: list[int] = []

    def dfs1(u: int) -> None:
        vis[u] = True
        for v in adj[u]:
            if not vis[v]:
                dfs1(v)
        order.append(u)

    for i in range(n):
        if not vis[i]:
            dfs1(i)

    vis = [False] * n
    sccs: list[list[int]] = []

    def dfs2(u: int, comp: list[int]) -> None:
        vis[u] = True
        comp.append(u)
        for v in radj[u]:
            if not vis[v]:
                dfs2(v, comp)

    for u in reversed(order):
        if not vis[u]:
            comp: list[int] = []
            dfs2(u, comp)
            sccs.append(comp)
    return sccs

print(kosaraju_scc(5, [(0, 1), (1, 2), (2, 0), (1, 3), (3, 4)]))
# [[0, 2, 1], [3], [4]]
\`\`\`

---

## 5. Binary Lifting LCA — \`O(N log N)\` Build, \`O(log N)\` Query

Precompute \`up[k][u]\` = \`2^k\`-th ancestor of node \`u\` via \`up[k][u] = up[k - 1][up[k - 1][u]]\`. To find \`LCA(u, v)\`, lift the deeper node to the same depth, then binary-jump both upward while their ancestors differ.

\`\`\`python
from collections import deque

class BinaryLiftingLCA:
    def __init__(self, n: int, adj: list[list[int]], root: int = 0):
        # Input must be a connected tree with vertices 0 through n - 1.
        self.LOG = max(1, n.bit_length())
        self.up = [[root] * n for _ in range(self.LOG)]
        self.depth = [0] * n
        visited = [False] * n
        visited[root] = True
        q = deque([root])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if not visited[v]:
                    visited[v] = True
                    self.depth[v] = self.depth[u] + 1
                    self.up[0][v] = u
                    q.append(v)
        for k in range(1, self.LOG):
            prev = self.up[k - 1]
            cur = self.up[k]
            for u in range(n):
                cur[u] = prev[prev[u]]

    def lca(self, u: int, v: int) -> int:
        if self.depth[u] < self.depth[v]:
            u, v = v, u
        diff = self.depth[u] - self.depth[v]
        for k in range(self.LOG):
            if (diff >> k) & 1:
                u = self.up[k][u]
        if u == v:
            return u
        for k in range(self.LOG - 1, -1, -1):
            if self.up[k][u] != self.up[k][v]:
                u = self.up[k][u]
                v = self.up[k][v]
        return self.up[0][u]

tree_adj = [[1, 2], [0, 3, 4], [0, 5], [1], [1], [2]]
bl = BinaryLiftingLCA(6, tree_adj, 0)
print(bl.lca(3, 4), bl.lca(3, 5))  # 1 0
\`\`\`

---

## 6. Dinic's Maximum Flow — \`O(V²E)\` (and \`O(E√V)\` on Unit Networks)

A unit network, such as the usual bipartite matching reduction, gives each internal vertex a unique incoming edge of capacity one or a unique outgoing edge of capacity one. The faster bound requires this structure. The implementation mutates residual capacities and uses recursion, so deep paths can exceed Python’s recursion limit. Each phase uses two traversals.
- **BFS** to build a layered **level graph** (shortest augmenting paths).
- **DFS** with a **current-arc pointer (\`ptr[u]\`)** to push a full **blocking flow** in one phase without re-scanning dead edges.

\`\`\`python
from collections import deque

class Dinic:
    def __init__(self, n: int):
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, cap: int) -> None:
        if cap < 0:
            raise ValueError("Negative capacity")
        if u == v:
            return  # A self-loop cannot increase flow to a distinct sink.
        self.adj[u].append([v, cap, len(self.adj[v])])
        self.adj[v].append([u, 0, len(self.adj[u]) - 1])

    def max_flow(self, s: int, t: int) -> int:
        if s == t:
            raise ValueError("Source and sink must differ")
        flow = 0
        INF = sum(edge[1] for edge in self.adj[s])
        while True:
            level = [-1] * self.n
            level[s] = 0
            q = deque([s])
            while q:
                u = q.popleft()
                for v, cap, _ in self.adj[u]:
                    if cap > 0 and level[v] == -1:
                        level[v] = level[u] + 1
                        q.append(v)
            if level[t] == -1:
                break

            ptr = [0] * self.n
            def dfs(u: int, pushed: int) -> int:
                if u == t or pushed == 0:
                    return pushed
                while ptr[u] < len(self.adj[u]):
                    e = self.adj[u][ptr[u]]
                    v, cap, rev = e
                    if cap > 0 and level[v] == level[u] + 1:
                        tr = dfs(v, min(pushed, cap))
                        if tr > 0:
                            e[1] -= tr
                            self.adj[v][rev][1] += tr
                            return tr
                    ptr[u] += 1
                return 0

            while True:
                pushed = dfs(s, INF)
                if pushed == 0:
                    break
                flow += pushed
        return flow

dinic = Dinic(4)
for u, v, c in [(0, 1, 10), (0, 2, 10), (1, 2, 2), (1, 3, 4), (2, 3, 9)]:
    dinic.add_edge(u, v, c)
print(dinic.max_flow(0, 3))  # 13
\`\`\`

---

## 7. Check Your Understanding (Interview Q&A)

:::qa Why do negative weights invalidate the usual Dijkstra guarantee?
Dijkstra greedily assumes that once a node \`u\` is popped from the min-heap with distance \`d\`, no future path can produce a shorter distance to \`u\`. With negative edges, a longer path can later become shorter and undercut an already-finalized node. Use **Bellman-Ford** instead.
:::

:::qa Why is \`if v == parent: continue\` buggy in Tarjan's Bridges on multigraphs?
If two parallel edges connect \`u\` and \`parent\`, neither edge is a bridge because removing one still leaves the other. Skipping every edge to \`parent\` ignores the second parallel edge and falsely flags the tree edge as a bridge. Tracking the incoming **edge ID** fixes this cleanly.
:::

:::qa How does Dinic use a BFS differently from Edmonds–Karp?
Edmonds-Karp finds one shortest augmenting path per BFS (\`O(VE²)\`). Dinic's finds an entire **blocking flow** per BFS using the current-arc pointer \`ptr[u]\`, guaranteeing the source-to-sink distance strictly increases every phase (at most \`V - 1\` phases) and achieving \`O(E√V)\` on bipartite matching networks.
:::`
    },
    {
      id: "cp-04-string-algorithms",
      order: 4,
      short: "Strings: KMP, Z-Func & Hashing",
      title: "CP-Algorithms Strings: KMP, Z-Function, Double Rolling Hash & Aho-Corasick",
      level: "Senior",
      readMin: 24,
      sources: [{ label: "CP-Algorithms", url: "https://cp-algorithms.com/index.html" }],
      summary: "Master linear-time string algorithms with runnable Python: KMP prefix function + trace, Z-Function, collision-safe Double Rolling Hash (with Birthday Paradox math), Manacher's O(N) palindromes, and Aho-Corasick.",
      markdown: `# CP-Algorithms Strings: KMP, Z-Function, Double Hashing, Manacher & Aho-Corasick

> [!NOTE]
> Naive search may compare M characters at each of N starting positions. KMP reuses matching prefixes and Z reuses a known matching interval. Both searches here take O(N + M) time and return an empty list for an empty pattern by convention.

---

## 1. KMP Prefix Function — \`O(N + M)\`

\`pi[i]\` is the length of the **longest proper prefix** of \`s[0..i]\` that is also a **suffix** of \`s[0..i]\`.

### Worked Trace on \`s = "ababaca"\`

| Index \`i\` | \`0\` | \`1\` | \`2\` | \`3\` | \`4\` | \`5\` | \`6\` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Char \`s[i]\` | \`a\` | \`b\` | \`a\` | \`b\` | \`a\` | \`c\` | \`a\` |
| \`pi[i]\` | \`0\` | \`0\` | \`1\` | \`2\` | \`3\` | \`0\` | \`1\` |

\`\`\`python
def prefix_function(s: str | list[object]) -> list[int]:
    pi = [0] * len(s)
    for i in range(1, len(s)):
        j = pi[i - 1]
        while j > 0 and s[i] != s[j]:
            j = pi[j - 1]  # Fall back to shorter matching prefix-suffix
        if s[i] == s[j]:
            j += 1
        pi[i] = j
    return pi

def kmp_search(text: str, pattern: str) -> list[int]:
    if not pattern:
        return []
    combined = [*pattern, object(), *text]  # separator unequal to every character
    pi = prefix_function(combined)
    m = len(pattern)
    # Match ending at i in combined starts at i - 2*m in text
    return [i - 2 * m for i in range(m + 1, len(combined)) if pi[i] == m]

print(prefix_function("ababaca"))            # [0, 0, 1, 2, 3, 0, 1]
print(kmp_search("ababcabcabababd", "ababd"))  # [10]
assert kmp_search("###", "#") == [0, 1, 2]
\`\`\`

---

## 2. Z-Function — \`O(N)\`

\`z[i]\` is the length of the **longest common prefix** between \`s\` and the suffix \`s[i:]\` (with \`z[0] = 0\` by convention). Maintaining the rightmost matched **Z-box \`[l, r]\`** lets us initialize \`z[i] = min(r - i + 1, z[i - l])\` in \`O(1)\`, keeping total work linear.

\`\`\`python
def z_function(s: str | list[object]) -> list[int]:
    n = len(s)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i <= r:
            z[i] = min(r - i + 1, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] - 1 > r:
            l, r = i, i + z[i] - 1
    return z

def z_search(text: str, pattern: str) -> list[int]:
    if not pattern:
        return []
    z = z_function([*pattern, object(), *text])
    m = len(pattern)
    return [i - m - 1 for i in range(m + 1, len(z)) if z[i] == m]

print(z_function("aabxaabx"))                # [0, 1, 0, 0, 4, 1, 0, 0]
print(z_search("ababcabcabababd", "ababd"))  # [10]
assert z_search("a#", "a") == [0]
\`\`\`

---

## 3. Double Rolling Hash (Rabin-Karp) — \`O(1)\` Substring Comparison

A polynomial rolling hash maps substring \`s[l:r]\` to an integer modulo \`M\` in \`O(1)\` using precomputed prefix hashes and base powers.

> [!WARNING]
> **A rolling hash is a filter for substring candidates.**
> Compare lengths first and use the same bases and moduli for both strings. Different hash pairs rule out equality. Equal pairs still require a character comparison for a definitive answer.
> Imagine assigning 100,000 labels independently and uniformly to a billion bins. The expected number of matching pairs is about five. A count can exceed one. A probability cannot. Fixed polynomial hashes have no such independence guarantee.

\`\`\`python
class DoubleRollingHash:
    def __init__(self, s: str, base1: int = 911382323, base2: int = 972663749):
        self.m1, self.m2 = 10**9 + 7, 10**9 + 9
        n = len(s)
        self.h1 = [0] * (n + 1)
        self.h2 = [0] * (n + 1)
        self.p1 = [1] * (n + 1)
        self.p2 = [1] * (n + 1)
        for i, ch in enumerate(s):
            v = ord(ch)
            self.h1[i + 1] = (self.h1[i] * base1 + v) % self.m1
            self.h2[i + 1] = (self.h2[i] * base2 + v) % self.m2
            self.p1[i + 1] = (self.p1[i] * base1) % self.m1
            self.p2[i + 1] = (self.p2[i] * base2) % self.m2

    def get(self, l: int, r: int) -> tuple[int, int]:
        """Hash of half-open slice s[l:r] in O(1)."""
        x1 = (self.h1[r] - self.h1[l] * self.p1[r - l]) % self.m1
        x2 = (self.h2[r] - self.h2[l] * self.p2[r - l]) % self.m2
        return (x1, x2)

rh = DoubleRollingHash("banana_banana")
print(rh.get(0, 6) == rh.get(7, 13))  # True ("banana" == "banana")
print(rh.get(0, 3) == rh.get(1, 4))   # False ("ban" != "ana")
\`\`\`

---

## 4. Manacher's Algorithm — \`O(N)\` Longest Palindromic Substring

Insert a gap token before, between and after the characters. An even-length palindrome is now centered on a gap, and an odd-length one on a character. Use two distinct boundary tokens so expansion stops safely even when the input contains punctuation. Mirroring across the current center keeps the total work linear.

\`\`\`python
def longest_palindrome_manacher(s: str) -> str:
    if not s:
        return ""
    left, gap, right_edge = object(), object(), object()
    t = [left, gap]
    for ch in s:
        t.extend((ch, gap))
    t.append(right_edge)
    p = [0] * len(t)
    center = right = 0
    for i in range(1, len(t) - 1):
        mirror = 2 * center - i
        if i < right:
            p[i] = min(right - i, p[mirror])
        while t[i + 1 + p[i]] == t[i - 1 - p[i]]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]

    max_len, best_center = max((length, idx) for idx, length in enumerate(p))
    start = (best_center - max_len) // 2
    return s[start : start + max_len]

print(longest_palindrome_manacher("babad"))  # aba
print(longest_palindrome_manacher("cbbd"))   # bb
assert longest_palindrome_manacher("$") == "$"
\`\`\`

---

## 5. Aho–Corasick for Multi-Pattern Search

Build a trie and use BFS to connect each state to the longest proper suffix that is also a trie prefix. For “she”, that suffix is “he”. This version copies suffix outputs to simplify searching. Count copied entries in build time and storage. Exit links can avoid these copies.

\`\`\`python
from collections import deque

class AhoCorasick:
    def __init__(self, patterns: list[str]):
        self.next: list[dict[str, int]] = [{}]
        self.fail: list[int] = [0]
        self.out: list[list[str]] = [[]]

        # 1. Build Trie in O(sum of pattern lengths)
        for pat in patterns:
            if not pat:
                raise ValueError("Use nonempty patterns")
            state = 0
            for ch in pat:
                if ch not in self.next[state]:
                    self.next[state][ch] = len(self.next)
                    self.next.append({})
                    self.fail.append(0)
                    self.out.append([])
                state = self.next[state][ch]
            self.out[state].append(pat)

        # 2. Build failure links and copy inherited output lists.
        q: deque[int] = deque()
        for ch, nxt in self.next[0].items():
            self.fail[nxt] = 0
            q.append(nxt)
        while q:
            u = q.popleft()
            for ch, v in self.next[u].items():
                f = self.fail[u]
                while f and ch not in self.next[f]:
                    f = self.fail[f]
                self.fail[v] = self.next[f].get(ch, 0)
                self.out[v].extend(self.out[self.fail[v]])
                q.append(v)

    def search(self, text: str) -> list[tuple[int, str]]:
        """Returns (end_index, matched_pattern) for every match in O(N + matches)."""
        hits: list[tuple[int, str]] = []
        state = 0
        for i, ch in enumerate(text):
            while state and ch not in self.next[state]:
                state = self.fail[state]
            state = self.next[state].get(ch, 0)
            for pat in self.out[state]:
                hits.append((i, pat))
        return hits

ac = AhoCorasick(["he", "she", "his", "hers"])
print(ac.search("ahishers"))
# [(3, 'his'), (5, 'she'), (5, 'he'), (7, 'hers')]
\`\`\`

---

## 6. Complexity Comparison

| Algorithm | Build / Precompute | Query / Search | Space | Best For |
| --- | --- | --- | --- | --- |
| **KMP (combined sequence here)** | O(N + M) | O(N + M) | O(N + M) | A streaming version can retain just the pattern table and current state |
| **Z-Function** | \`O(N + M)\` | \`O(N + M)\` | \`O(N + M)\` | Pattern search, LCP with prefix, string compression |
| **Double rolling hash** | O(N) | O(1) filter plus verification | O(N) | Substring candidate comparisons |
| **Manacher's Algorithm** | \`O(N)\` | \`O(N)\` | \`O(N)\` | Longest palindromic substring, palindrome counting |
| **Aho–Corasick** | Trie construction plus failure traversal and output copying | O(N + matches) expected | Trie, copied entries and returned hits | Many patterns in one scan |

---

## 7. Check Your Understanding (Interview Q&A)

:::qa Why does the separator in KMP or Z search have to be distinct from the input?
With a literal hash separator, searching for \`a\` in \`a#\` can produce a Z match longer than the pattern. A check for exactly one matching character then misses the occurrence. A fresh object cannot equal an input character, so the match stops at the separator. [Prefix function and pattern search](https://cp-algorithms.com/string/prefix-function.html)
:::

:::qa What does an expected count of five matching pairs mean?
There are \`k(k−1)/2\` pairs. In the uniform independent model each pair shares a bin with probability \`1/M\`, giving \`k(k−1)/(2M)\` expected pairs. This is an average over trials. For exact substring search, verify candidates directly.
:::

:::qa How can Manacher’s algorithm handle both even and odd palindromes safely?
For \`abba\` the central gap has matching b characters on either side. For \`aba\` the center is the b itself. Both expand by the same rule. The two distinct outer sentinels cannot match each other or any character, even in inputs like \`$\` or \`^#^\`.
:::`
    }
  ]
});
