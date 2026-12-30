window.TECH_MODULES = {
  lifecycle: [
    { step:1, name:"DNS Resolution", layer:"Network", latency:"~5–30 ms (0 ms cached)", desc:"Browser/Client checks OS cache → Router → Recursive Resolver → Authoritative NS (with GeoDNS/Anycast) to map `api.scalestack.dev` to the nearest edge IP.", watch:"Set balanced TTLs and multi-provider DNS; DNS outage breaks traffic before it ever reaches your servers." },
    { step:2, name:"TCP 3-Way Handshake", layer:"Transport (L4)", latency:"1 RTT (~10–40 ms)", desc:"Client sends SYN → Server replies SYN-ACK → Client sends ACK. Establishes reliable, ordered byte stream (or 0-RTT with HTTP/3 QUIC over UDP).", watch:"Reuse connections via HTTP Keep-Alive & Connection Pooling so you don't pay handshake RTT on every request!" },
    { step:3, name:"TLS 1.3 Handshake", layer:"Security", latency:"1 RTT", desc:"Verifies server X.509 certificate chain and derives symmetric session keys (AES-GCM / ChaCha20) so JWTs and payloads are encrypted in transit.", watch:"Terminate TLS at CDN or L7 Load Balancer to offload crypto CPU from app servers." },
    { step:4, name:"CDN / Edge WAF", layer:"Edge", latency:"< 10 ms", desc:"Serves immutable static assets directly from the nearest Edge PoP and blocks DDoS, SQLi, and credential-stuffing bots before origin.", watch:"Never set `Cache-Control: public` on private user-specific API responses!" },
    { step:5, name:"L7 Load Balancer & Rate Limiter", layer:"Ingress", latency:"1–3 ms", desc:"Routes by URL path/headers across stateless API instances (Least Connections / EWMA), runs health checks, and enforces Redis Token Bucket rate limits.", watch:"App servers must remain stateless so any pod can serve any request during autoscaling." },
    { step:6, name:"AuthN & AuthZ Middleware", layer:"Application", latency:"< 1 ms (JWT)", desc:"Verifies JWT signature/expiry (`401`) or API key via constant-time `hmac.compare_digest`, then enforces tenant RBAC/ABAC ownership (`403`).", watch:"Never trust client-supplied `user_id` or `tenant_id` from request body; always read from the verified token." },
    { step:7, name:"Redis Cache (Cache-Aside)", layer:"Data", latency:"< 1 ms", desc:"Checks Redis cluster for hot read data (user profiles, feature flags, semantic LLM cache). On hit, returns immediately without touching SQL.", watch:"Prevent Cache Stampedes with `singleflight` request coalescing + jittered TTLs." },
    { step:8, name:"PostgreSQL (Pool + Indexes)", layer:"Storage", latency:"2–20 ms", desc:"Executes parameterized SQL over PgBouncer connection pool, hitting composite B-Tree indexes (`Index Only Scan`) and MVCC snapshots.", watch:"Audit with `EXPLAIN (ANALYZE, BUFFERS)`; eliminate N+1 queries and deep `OFFSET` scans." },
    { step:9, name:"Transactional Outbox & Kafka", layer:"Async", latency:"Decoupled", desc:"Writes domain state + outbox event in one ACID DB tx; CDC/relay publishes to Kafka/SQS so emails, webhooks, and LLM jobs run asynchronously.", watch:"Consumers MUST be idempotent (`idempotency_key`) — assume at-least-once delivery!" },
    { step:10, name:"Response, Compression & OTel", layer:"Egress", latency:"Total SLA", desc:"Compresses JSON (`brotli`/`gzip`), attaches `X-Request-Id`, emits structured JSON logs, Prometheus p95/p99 histograms, and OpenTelemetry traces.", watch:"Alert on p95/p99 latency and error budget burn rate—averages hide tail-latency disasters!" }
  ],

  patterns: [
    { name:"Sliding Window (Variable)", cat:"Arrays & Strings", complexity:"O(n) time · O(k) space", clues:"Longest/shortest contiguous subarray or substring with non-negative / character frequency constraints.", code:"def max_len_unique(s: str) -> int:\n    seen, left, best = {}, 0, 0\n    for r, ch in enumerate(s):\n        if ch in seen and seen[ch] >= left:\n            left = seen[ch] + 1\n        seen[ch] = r\n        best = max(best, r - left + 1)\n    return best" },
    { name:"Two Pointers", cat:"Arrays & Strings", complexity:"O(n) time · O(1) space", clues:"Sorted array pair/triplet sum, palindrome, container with most water, in-place dedupe.", code:"def two_sum_sorted(nums: list[int], target: int):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        s = nums[l] + nums[r]\n        if s == target: return (l, r)\n        l, r = (l + 1, r) if s < target else (l, r - 1)" },
    { name:"Prefix Sum + HashMap", cat:"Arrays & Strings", complexity:"O(n) time · O(n) space", clues:"Count/longest subarray summing to exact K (WORKS WITH NEGATIVE NUMBERS!).", code:"from collections import defaultdict\ndef subarray_sum(nums: list[int], k: int) -> int:\n    seen = defaultdict(int, {0: 1})\n    pref = ans = 0\n    for x in nums:\n        pref += x\n        ans += seen[pref - k]\n        seen[pref] += 1\n    return ans" },
    { name:"Binary Search on Answer", cat:"Binary Search", complexity:"O(log M) predicate calls over M candidates · O(1) space", clues:"Minimize max capacity/speed/days where predicate ok(mid) is monotonic (F..F, T..T). Return None when no candidate works.", code:"def first_true(lo: int, hi: int, ok) -> int | None:\n    ans = None\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if ok(mid): ans, hi = mid, mid - 1\n        else: lo = mid + 1\n    return ans" },
    { name:"Monotonic Stack", cat:"Stack & Queue", complexity:"O(n) time · O(n) space", clues:"Next greater/smaller element, daily temperatures, largest rectangle in histogram.", code:"def next_greater(nums: list[int]) -> list[int]:\n    res, st = [-1] * len(nums), []\n    for i, x in enumerate(nums):\n        while st and nums[st[-1]] < x:\n            res[st.pop()] = x\n        st.append(i)\n    return res" },
    { name:"Merge Intervals", cat:"Intervals", complexity:"O(n log n) time", clues:"Overlapping schedules, insert interval, minimum meeting rooms (sweep line).", code:"def merge_intervals(iv: list[list[int]]) -> list[list[int]]:\n    iv.sort()\n    out = [iv[0]]\n    for s, e in iv[1:]:\n        if s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)\n        else: out.append([s, e])\n    return out" },
    { name:"Two Heaps (Streaming Median)", cat:"Heaps", complexity:"O(log n) push · O(1) median", clues:"Find median from data stream, sliding window median, IPO maximize capital.", code:"import heapq\nclass MedianFinder:\n    def __init__(self): self.lo, self.hi = [], []  # max-heap (neg), min-heap\n    def add(self, x: int):\n        heapq.heappush(self.lo, -x)\n        heapq.heappush(self.hi, -heapq.heappop(self.lo))\n        if len(self.hi) > len(self.lo):\n            heapq.heappush(self.lo, -heapq.heappop(self.hi))\n    def median(self) -> float:\n        return -self.lo[0] if len(self.lo) > len(self.hi) else (-self.lo[0] + self.hi[0]) / 2" },
    { name:"Topological Sort (Kahn's BFS)", cat:"Graphs", complexity:"O(V + E)", clues:"Course schedule, build dependencies, alien dictionary, DAG cycle detection.", code:"from collections import deque\ndef topo_sort(n: int, edges):\n    g, indeg = [[] for _ in range(n)], [0] * n\n    for u, v in edges: g[u].append(v); indeg[v] += 1\n    q = deque(i for i in range(n) if indeg[i] == 0)\n    order = []\n    while q:\n        u = q.popleft(); order.append(u)\n        for v in g[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return order if len(order) == n else []" },
    { name:"Dijkstra Shortest Path (CP-Algo)", cat:"CP-Algorithms", complexity:"O((V+E) log V)", clues:"Weighted graph with NON-NEGATIVE edges, network delay time, path with min effort.", code:"import heapq\ndef dijkstra(adj, src: int, n: int):\n    dist = [float('inf')] * n; dist[src] = 0\n    pq = [(0, src)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]: continue\n        for v, w in adj[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w; heapq.heappush(pq, (dist[v], v))\n    return dist" },
    { name:"Union-Find / DSU (CP-Algo)", cat:"CP-Algorithms", complexity:"O(α(N)) ≈ O(1)", clues:"Connected components, redundant connection, Kruskal MST, accounts merge.", code:"class DSU:\n    def __init__(self, n): self.p, self.sz = list(range(n)), [1] * n\n    def find(self, x):\n        while self.p[x] != x:\n            self.p[x] = self.p[self.p[x]]; x = self.p[x]\n        return x\n    def union(self, a, b):\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb: return False\n        if self.sz[ra] < self.sz[rb]: ra, rb = rb, ra\n        self.p[rb] = ra; self.sz[ra] += self.sz[rb]; return True" },
    { name:"Backtracking (Choose-Explore-Unchoose)", cat:"Backtracking", complexity:"Exponential", clues:"Subsets, permutations, combination sum, N-Queens, word search.", code:"def subsets(nums: list[int]):\n    res, path = [], []\n    def bt(i: int):\n        res.append(path.copy())\n        for j in range(i, len(nums)):\n            path.append(nums[j]); bt(j + 1); path.pop()\n    bt(0); return res" },
    { name:"0/1 & Unbounded Knapsack DP", cat:"Dynamic Programming", complexity:"O(N · W) time · O(W) space", clues:"Partition equal subset sum (0/1: reverse loop), Coin Change (Unbounded: forward loop).", code:"def coin_change(coins: list[int], amount: int) -> int:\n    dp = [float('inf')] * (amount + 1); dp[0] = 0\n    for c in coins:\n        for a in range(c, amount + 1):  # forward = unbounded; reverse = 0/1!\n            dp[a] = min(dp[a], dp[a - c] + 1)\n    return dp[amount] if dp[amount] != float('inf') else -1" },
    { name:"Fenwick Tree / BIT (CP-Algo)", cat:"CP-Algorithms", complexity:"O(log n) update & query", clues:"One-based updates on 1..n. Prefix sum at 0 is empty. Dynamic range sum queries, count of smaller numbers after self, inversion count.", code:"class BIT:\n    def __init__(self, n): self.n, self.t = n, [0] * (n + 1)\n    def add(self, i, d):\n        if not 1 <= i <= self.n: raise IndexError('Expected an index in 1..n')\n        while i <= self.n: self.t[i] += d; i += i & -i\n    def sum(self, i):\n        if not 0 <= i <= self.n: raise IndexError('Expected a prefix in 0..n')\n        s = 0\n        while i > 0: s += self.t[i]; i -= i & -i\n        return s" },
    { name:"KMP Prefix Function (CP-Algo)", cat:"CP-Algorithms", complexity:"O(N + M) time", clues:"Exact substring search, shortest palindrome, repeated substring pattern.", code:"def prefix_fn(s: str) -> list[int]:\n    pi = [0] * len(s)\n    for i in range(1, len(s)):\n        j = pi[i - 1]\n        while j > 0 and s[i] != s[j]: j = pi[j - 1]\n        if s[i] == s[j]: j += 1\n        pi[i] = j\n    return pi" },
    { name:"Binary Exponentiation (CP-Algo)", cat:"CP-Algorithms", complexity:"O(log n) time", clues:"Fast modular power a^n mod p, modular inverse pow(a, p-2, p), matrix exponentiation.", code:"def binpow(a: int, n: int, mod: int = 10**9 + 7) -> int:\n    res = 1; a %= mod\n    while n > 0:\n        if n & 1: res = (res * a) % mod\n        a = (a * a) % mod; n >>= 1\n    return res" },
    { name:"Longest Increasing Subsequence (O(n log n))", cat:"Dynamic Programming", complexity:"O(n log n) time", clues:"LIS, Russian Doll Envelopes, patience sorting.", code:"from bisect import bisect_left\ndef length_of_lis(nums: list[int]) -> int:\n    tails = []\n    for x in nums:\n        i = bisect_left(tails, x)\n        if i == len(tails): tails.append(x)\n        else: tails[i] = x\n    return len(tails)" }
  ],

  grindPlan: [
    // Blind 75 / Top Interview Core
    { id:"lc1", plan:"Top Interview", name:"Two Sum", diff:"Easy", pat:"HashMap", slug:"two-sum" },
    { id:"lc2", plan:"Top Interview", name:"Valid Parentheses", diff:"Easy", pat:"Stack", slug:"valid-parentheses" },
    { id:"lc3", plan:"Top Interview", name:"Best Time to Buy & Sell Stock", diff:"Easy", pat:"Two Pointers", slug:"best-time-to-buy-and-sell-stock" },
    { id:"lc4", plan:"Top Interview", name:"Longest Substring Without Repeating Chars", diff:"Medium", pat:"Sliding Window", slug:"longest-substring-without-repeating-characters" },
    { id:"lc5", plan:"Top Interview", name:"3Sum", diff:"Medium", pat:"Two Pointers", slug:"3sum" },
    { id:"lc6", plan:"Top Interview", name:"Container With Most Water", diff:"Medium", pat:"Two Pointers", slug:"container-with-most-water" },
    { id:"lc7", plan:"Top Interview", name:"Subarray Sum Equals K", diff:"Medium", pat:"Prefix Sum + Map", slug:"subarray-sum-equals-k" },
    { id:"lc8", plan:"Top Interview", name:"Product of Array Except Self", diff:"Medium", pat:"Prefix Sum", slug:"product-of-array-except-self" },
    { id:"lc9", plan:"Top Interview", name:"Search in Rotated Sorted Array", diff:"Medium", pat:"Binary Search", slug:"search-in-rotated-sorted-array" },
    { id:"lc10", plan:"Top Interview", name:"Koko Eating Bananas", diff:"Medium", pat:"Binary Search on Answer", slug:"koko-eating-bananas" },
    { id:"lc11", plan:"Top Interview", name:"Daily Temperatures", diff:"Medium", pat:"Monotonic Stack", slug:"daily-temperatures" },
    { id:"lc12", plan:"Top Interview", name:"Merge Intervals", diff:"Medium", pat:"Intervals", slug:"merge-intervals" },
    { id:"lc13", plan:"Top Interview", name:"Top K Frequent Elements", diff:"Medium", pat:"Heap / Bucket", slug:"top-k-frequent-elements" },
    { id:"lc14", plan:"Top Interview", name:"LRU Cache", diff:"Medium", pat:"HashMap + DLL", slug:"lru-cache" },
    { id:"lc15", plan:"Top Interview", name:"Validate Binary Search Tree", diff:"Medium", pat:"Tree DFS", slug:"validate-binary-search-tree" },
    { id:"lc16", plan:"Top Interview", name:"Lowest Common Ancestor of a Binary Tree", diff:"Medium", pat:"Tree DFS", slug:"lowest-common-ancestor-of-a-binary-tree" },
    { id:"lc17", plan:"Top Interview", name:"Implement Trie (Prefix Tree)", diff:"Medium", pat:"Trie", slug:"implement-trie-prefix-tree" },
    { id:"lc18", plan:"Top Interview", name:"Combination Sum", diff:"Medium", pat:"Backtracking", slug:"combination-sum" },

    // Graphs & CP-Algo
    { id:"lc19", plan:"Graphs & CP", name:"Number of Islands", diff:"Medium", pat:"BFS / DFS", slug:"number-of-islands" },
    { id:"lc20", plan:"Graphs & CP", name:"Rotting Oranges", diff:"Medium", pat:"Multi-Source BFS", slug:"rotting-oranges" },
    { id:"lc21", plan:"Graphs & CP", name:"Course Schedule II", diff:"Medium", pat:"Topological Sort", slug:"course-schedule-ii" },
    { id:"lc22", plan:"Graphs & CP", name:"Network Delay Time", diff:"Medium", pat:"Dijkstra", slug:"network-delay-time" },
    { id:"lc23", plan:"Graphs & CP", name:"Cheapest Flights Within K Stops", diff:"Medium", pat:"Bellman-Ford", slug:"cheapest-flights-within-k-stops" },
    { id:"lc24", plan:"Graphs & CP", name:"Redundant Connection", diff:"Medium", pat:"Union-Find (DSU)", slug:"redundant-connection" },
    { id:"lc25", plan:"Graphs & CP", name:"Min Cost to Connect All Points", diff:"Medium", pat:"Kruskal / Prim MST", slug:"min-cost-to-connect-all-points" },
    { id:"lc26", plan:"Graphs & CP", name:"Critical Connections in a Network", diff:"Hard", pat:"Tarjan Bridges", slug:"critical-connections-in-a-network" },

    // Dynamic Programming
    { id:"lc27", plan:"DP Mastery", name:"House Robber", diff:"Medium", pat:"1D Linear DP", slug:"house-robber" },
    { id:"lc28", plan:"DP Mastery", name:"Coin Change", diff:"Medium", pat:"Unbounded Knapsack", slug:"coin-change" },
    { id:"lc29", plan:"DP Mastery", name:"Partition Equal Subset Sum", diff:"Medium", pat:"0/1 Knapsack", slug:"partition-equal-subset-sum" },
    { id:"lc30", plan:"DP Mastery", name:"Longest Increasing Subsequence", diff:"Medium", pat:"LIS / Binary Search", slug:"longest-increasing-subsequence" },
    { id:"lc31", plan:"DP Mastery", name:"Longest Common Subsequence", diff:"Medium", pat:"2D String DP", slug:"longest-common-subsequence" },
    { id:"lc32", plan:"DP Mastery", name:"Edit Distance", diff:"Medium", pat:"2D String DP", slug:"edit-distance" },
    { id:"lc33", plan:"DP Mastery", name:"Word Break", diff:"Medium", pat:"1D DP + HashSet", slug:"word-break" },
    { id:"lc34", plan:"DP Mastery", name:"Best Time to Buy & Sell Stock with Cooldown", diff:"Medium", pat:"State Machine DP", slug:"best-time-to-buy-and-sell-stock-with-cooldown" },

    // High-ROI Hards
    { id:"lc35", plan:"Hard Patterns", name:"Minimum Window Substring", diff:"Hard", pat:"Sliding Window", slug:"minimum-window-substring" },
    { id:"lc36", plan:"Hard Patterns", name:"Sliding Window Maximum", diff:"Hard", pat:"Monotonic Deque", slug:"sliding-window-maximum" },
    { id:"lc37", plan:"Hard Patterns", name:"Trapping Rain Water", diff:"Hard", pat:"Two Pointers / Stack", slug:"trapping-rain-water" },
    { id:"lc38", plan:"Hard Patterns", name:"Largest Rectangle in Histogram", diff:"Hard", pat:"Monotonic Stack", slug:"largest-rectangle-in-histogram" },
    { id:"lc39", plan:"Hard Patterns", name:"Merge K Sorted Lists", diff:"Hard", pat:"Min-Heap", slug:"merge-k-sorted-lists" },
    { id:"lc40", plan:"Hard Patterns", name:"Find Median from Data Stream", diff:"Hard", pat:"Two Heaps", slug:"find-median-from-data-stream" },
    { id:"lc41", plan:"Hard Patterns", name:"Binary Tree Maximum Path Sum", diff:"Hard", pat:"Tree DFS", slug:"binary-tree-maximum-path-sum" },
    { id:"lc42", plan:"Hard Patterns", name:"Word Search II", diff:"Hard", pat:"Trie + Backtracking", slug:"word-search-ii" },

    // SQL 50 Highlights
    { id:"sql1", plan:"SQL 50", name:"Second Highest Salary", diff:"Medium", pat:"DENSE_RANK / LIMIT", slug:"second-highest-salary" },
    { id:"sql2", plan:"SQL 50", name:"Department Top Three Salaries", diff:"Hard", pat:"Window DENSE_RANK", slug:"department-top-three-salaries" },
    { id:"sql3", plan:"SQL 50", name:"Consecutive Numbers", diff:"Medium", pat:"LAG / LEAD Window", slug:"consecutive-numbers" },
    { id:"sql4", plan:"SQL 50", name:"Managers with at Least 5 Direct Reports", diff:"Medium", pat:"Self-Join + HAVING", slug:"managers-with-at-least-5-direct-reports" },
    { id:"sql5", plan:"SQL 50", name:"Restaurant Growth (7-Day Rolling Avg)", diff:"Medium", pat:"Window Frame ROWS", slug:"restaurant-growth" },
    { id:"sql6", plan:"SQL 50", name:"Game Play Analysis IV (Retention)", diff:"Medium", pat:"CTE + MIN() OVER", slug:"game-play-analysis-iv" }
  ],

  starPrompts: [
    { id:"st1", title:"Story 1 — Hardest Technical Bug / Production Outage", hint:"Describe a gnarly race condition, memory leak, DB deadlock, or hallucination failure — how YOU isolated root cause, mitigated impact, and added regression tests/alerts." },
    { id:"st2", title:"Story 2 — Measurable Performance or Cost Optimization", hint:"Describe a concrete p95 latency, SQL query, or GPU VRAM/cost bottleneck — how YOU profiled first, what you redesigned, and the exact % improvement." },
    { id:"st3", title:"Story 3 — Driving an Ambiguous System / Architecture End-to-End", hint:"Describe a project with unclear requirements where YOU wrote the design doc/ADR, weighed trade-offs, aligned stakeholders, and shipped." },
    { id:"st4", title:"Story 4 — Technical Disagreement & Reaching Consensus", hint:"Describe a time you disagreed with a teammate or manager on architecture/scope — how you used data/prototypes rather than ego to reach the best decision." },
    { id:"st5", title:"Story 5 — Mistake You Made & Systemic Prevention", hint:"Take 100% ownership of a real bug/outage you caused, explain immediate rollback/mitigation, and highlight the automated CI/guardrail you built so it can never recur." },
    { id:"st6", title:"Story 6 — Tight Deadline & Smart Trade-Offs", hint:"Explain how you cut non-essential scope cleanly, communicated risks early, shipped v1 on time, and paid down tech debt afterward." },
    { id:"st7", title:"Story 7 — Mentoring, Code Review or Raising Engineering Bar", hint:"Describe a time you unblocked a teammate, improved CI/testing/eval culture, or authored reusable tooling that sped up the whole team." },
    { id:"st8", title:"Story 8 — 60-Second 'Tell Me About Yourself' Elevator Pitch", hint:"Present (current superpower + metric) → Past (1–2 high-signal systems/AI projects) → Future (why this exact role/team excites you)." }
  ],

  resumeChecklist: [
    { id:"rc1", text:"Strictly 1 page, single-column ATS-safe PDF (no skill bars, photos, or complex tables)." },
    { id:"rc2", text:"Every experience & project bullet follows Google's XYZ formula (Accomplished X, measured by Y, by doing Z)." },
    { id:"rc3", text:"Top 3 bullets showcase real production metrics (p95 latency, QPS, RAGAS faithfulness, GPU cost/tok/s)." },
    { id:"rc4", text:"At least 2 flagship GitHub repos have live demos/architecture Mermaid diagrams, benchmarks & clean READMEs." },
    { id:"rc5", text:"Skills section grouped cleanly (Languages, Backend/Infra, AI/LLM/RAG, Databases, Cloud/DevOps)." },
    { id:"rc6", text:"LinkedIn headline & About section mirror target roles (Backend / AI Systems / Full-Stack Engineer)." },
    { id:"rc7", text:"Practiced 3 timed 45-minute mock coding interviews out loud (clarify → optimize → code → dry-run)." },
    { id:"rc8", text:"Practiced 3 timed 45-minute System Design whiteboards (including 1 Enterprise AI RAG / Agent design)." },
    { id:"rc9", text:"All 8 Behavioral STAR stories drafted, timed to ~2–3 minutes each, with crisp 'I' actions & numbers." },
    { id:"rc10", text:"Warm referral & hiring manager outreach pipeline active (10+ targeted messages/week, not just cold apply)." }
  ]
};
