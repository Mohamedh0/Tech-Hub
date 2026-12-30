window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "dsa-01-arrays-pointers-window",
    "title": "Two Pointers, Sliding Window & Prefix",
    "goal": "Turn repeated range sums into two lookups.",
    "refs": [
      9,
      8,
      10
    ],
    "intro": "An array stores items by position. A half-open range [left,right) includes left and stops before right. A prefix entry counts the total before a given position.",
    "mechanism": "Start with a zero. Append each running sum. Subtract the total before left from the total before right to cancel the common part.",
    "example": "p=[0]\nfor x in [3,-2,5,1]:\n    p.append(p[-1]+x)\nprint(p,p[3]-p[1])",
    "trace": "The prefixes are 0,3,1,6,7. Subtracting 3 from 6 isolates −2 and 5.",
    "advanced": "For a moving fixed-width window, add the entering value and subtract the leaving one. Variable windows using two pointers need a monotone condition. Negative values can break the assumption that extending increases a sum.",
    "task": "Build a prefix array and return the sums of valid half-open query pairs in order.",
    "starter": "def ranges(nums,queries):\n    pass",
    "hint": "Keep the extra zero so left can equal zero.",
    "answer": "def ranges(nums,queries):\n    p=[0]\n    for x in nums: p.append(p[-1]+x)\n    return [p[r]-p[l] for l,r in queries]",
    "tests": "ranges([],[(0,0)]) == [0]\nranges([3,-2,5],[(1,3),(0,2)]) == [3,1]\nranges([2],[]) == []",
    "question": "Using a precomputed prefix sum array and constant-time arithmetic, what is the time cost of one range sum query?",
    "options": [
      "Constant time",
      "Linear in range length",
      "A full sort"
    ],
    "why": "Two lookups and one subtraction suffice.",
    "stretch": "Find a negative value that makes an over-budget window affordable again."
  },
  {
    "id": "dsa-02-binary-search-stack-heaps",
    "title": "Binary Search, Monotonic Stack & Heaps",
    "goal": "Locate the first value meeting a threshold.",
    "refs": [
      17,
      9
    ],
    "intro": "Sorted prices let you discard half of the remaining search positions after one comparison. Duplicates make “any match” different from the first qualifying item.",
    "mechanism": "Maintain a half-open unknown interval. Values before lo are too small. Positions from hi onward qualify. When the middle qualifies retain its position as a possible boundary.",
    "example": "a=[1,4,4,8]\nlo,hi=0,len(a)\nwhile lo<hi:\n    m=(lo+hi)//2\n    print(lo,m,hi)\n    if a[m]<4: lo=m+1\n    else: hi=m\nprint(lo)",
    "trace": "The first midpoint qualifies, yet index 1 is an earlier match. The interval shrinks until both bounds agree.",
    "advanced": "For the next greater value by position, a monotonic stack tracks unresolved indices. For the smallest active item across repeated insertions use a min-heap. Neither requires the input to be sorted.",
    "task": "Implement lower bound for a sorted list. Return the length if every item is smaller than target.",
    "starter": "def lower(a,target):\n    pass",
    "hint": "Use hi=len(a) and never read a[hi] at initialization.",
    "answer": "def lower(a,target):\n    lo,hi=0,len(a)\n    while lo<hi:\n        m=(lo+hi)//2\n        if a[m]<target: lo=m+1\n        else: hi=m\n    return lo",
    "tests": "lower([],3) == 0\nlower([1,4,4],4) == 1\nlower([1,2],9) == 2\nlower([2],1) == 0",
    "question": "When searching for the first true position, what pattern must the predicate follow?",
    "options": [
      "All false positions precede all true positions, allowing either group to be empty",
      "All numbers are positive",
      "The array length is even"
    ],
    "why": "Each comparison must eliminate an entire side.",
    "stretch": "Trace a decreasing stack on [3,1,4,2] and record which indices 4 resolves."
  },
  {
    "id": "dsa-03-trees-graphs-toposort",
    "title": "Trees, Graphs & Topological Sort",
    "goal": "Schedule prerequisites and detect cycles.",
    "refs": [
      18,
      10
    ],
    "intro": "A tree gives each non-root node one parent. A directed graph allows multiple prerequisites. Draw an edge from a prerequisite to the dependent lesson.",
    "mechanism": "Count incoming edges. Start with zero-count nodes. Completing one removes its outgoing edges and may free new lessons. A cycle leaves unfinished nodes.",
    "example": "edges=[('A','C'),('B','C')]\nfor v in 'ABC':\n    print(v,sum(end==v for start,end in edges))",
    "trace": "A and B are available. C waits for both incoming edges to disappear.",
    "advanced": "Kahn’s algorithm touches each vertex and edge a constant number of times. Breadth-first search uses a similar queue but discovers shortest unweighted distances instead of waiting for every incoming edge.",
    "task": "Return whether all n nodes numbered from zero can finish given directed (before,after) edges.",
    "starter": "def possible(n,edges):\n    pass",
    "hint": "Store outgoing lists and a queue of zero-degree nodes. Count removals.",
    "answer": "def possible(n,edges):\n    from collections import deque\n    g=[[] for _ in range(n)]\n    deg=[0]*n\n    for a,b in edges:\n        g[a].append(b)\n        deg[b]+=1\n    q=deque(i for i in range(n) if deg[i]==0)\n    count=0\n    while q:\n        count+=1\n        for b in g[q.popleft()]:\n            deg[b]-=1\n            if deg[b]==0: q.append(b)\n    return count==n",
    "tests": "possible(3,[(0,2),(1,2)]) == True\npossible(2,[(0,1),(1,0)]) == False\npossible(1,[(0,0)]) == False\npossible(0,[]) == True",
    "question": "A lesson still has one incoming edge. Can it run?",
    "options": [
      "No, one prerequisite remains",
      "Yes, it was discovered",
      "Yes, every graph is a tree"
    ],
    "why": "Discovery alone does not satisfy all dependencies.",
    "stretch": "Find two valid orders for the example and add one edge to force a cycle."
  },
  {
    "id": "dsa-04-backtracking-tries-bits",
    "title": "Backtracking, Tries & Linked Lists",
    "goal": "Explore choices and restore the previous state.",
    "refs": [
      9,
      10
    ],
    "intro": "Backtracking tries one decision, explores its consequences and undoes it before the next branch. A path is the current sequence of choices.",
    "mechanism": "For binary strings append either digit until the target length. Prune a branch as soon as it violates a rule. Python strings create fresh values so sibling branches stay independent.",
    "example": "def visit(s):\n    if len(s)==2:\n        print(s)\n        return\n    for c in '01': visit(s+c)\nvisit('')",
    "trace": "The first branch yields 00 and 01 before the second yields 10 and 11.",
    "advanced": "A trie shares common prefixes and rejects impossible dictionary branches early. A bit mask can record chosen positions. With a mutable linked list, save the original next pointer before changing it and restore it when unwinding.",
    "task": "Generate all length n binary strings without adjacent ones in lexical order, including the empty string at n=0.",
    "starter": "def words(n):\n    pass",
    "hint": "Extend with 0 first. Only append 1 when the prefix does not end in 1.",
    "answer": "def words(n):\n    out=[]\n    def visit(s):\n        if len(s)==n:\n            out.append(s)\n            return\n        visit(s+'0')\n        if not s.endswith('1'): visit(s+'1')\n    visit('')\n    return out",
    "tests": "words(0) == ['']\nwords(1) == ['0','1']\nwords(3) == ['000','001','010','100','101']",
    "question": "When generating binary strings without consecutive ones, when can a prefix ending in 11 be pruned?",
    "options": [
      "Immediately",
      "Only at length n",
      "Never"
    ],
    "why": "Later digits cannot undo the adjacent ones.",
    "stretch": "Change the rule to forbid 00 and trace the first three levels."
  },
  {
    "id": "dsa-05-dynamic-programming-masterclass",
    "title": "Dynamic Programming Patterns",
    "goal": "Count paths by reusing smaller answers.",
    "refs": [
      9,
      8,
      10
    ],
    "intro": "A staircase allows steps of one or two. Every route to step n ends in one of those moves. Separate routes by the last move so none are counted twice.",
    "mechanism": "There is one way to stay at zero and one way to reach step one. Each later count adds the preceding two. Store only those counts when the full path is unnecessary.",
    "example": "ways=[1,1]\nfor i in range(2,6):\n    ways.append(ways[i-1]+ways[i-2])\nprint(ways)",
    "trace": "Step five has eight paths, five via step four and three via step three.",
    "advanced": "Memoization caches recursive subproblems. Bottom-up evaluation orders dependencies explicitly. For minimum cost replace counting with a minimum over feasible predecessors and define the cost of unreachable states.",
    "task": "Return the number of routes to nonnegative n using constant extra counters.",
    "starter": "def stairs(n):\n    pass",
    "hint": "Start at the pair for zero and one. Shift n times.",
    "answer": "def stairs(n):\n    a,b=1,1\n    for _ in range(n): a,b=b,a+b\n    return a",
    "tests": "stairs(0) == 1\nstairs(2) == 2\nstairs(5) == 8\nstairs(10) == 89",
    "question": "When climbing one or two stairs at a time, why add the counts for the two preceding steps?",
    "options": [
      "The last moves define disjoint groups",
      "The paths have equal length",
      "Every route takes two steps"
    ],
    "why": "Each route has exactly one last move.",
    "stretch": "Allow three-step moves and derive the first four counts."
  },
  {
    "id": "cp-01-algebra-number-theory",
    "title": "Algebra & Number Theory",
    "goal": "Find a common interval for repeating schedules.",
    "refs": [
      10
    ],
    "intro": "Two bells repeat every 12 and 18 minutes. A shared measuring unit divides both periods. The greatest common divisor is the largest such unit.",
    "mechanism": "Subtracting a multiple of one period from the other preserves common divisors. Replace a pair by the smaller period and the remainder until the remainder is zero.",
    "example": "a,b=18,12\nwhile b:\n    print(a,b)\n    a,b=b,a%b\nprint(a)",
    "trace": "18 leaves 6 after one 12. Then 12 divides evenly by 6, so the largest shared unit is 6.",
    "advanced": "The least common multiple counts shared factors once at their highest required power. Different starting offsets can prevent a meeting entirely. An offset difference must be divisible by the greatest common divisor.",
    "task": "Return the first positive minute when two positive periods coincide again after starting together.",
    "starter": "def together(a,b):\n    pass",
    "hint": "Divide one period by the greatest common divisor before multiplying by the other.",
    "answer": "def together(a,b):\n    from math import gcd\n    return a//gcd(a,b)*b",
    "tests": "together(12,18) == 36\ntogether(4,4) == 4\ntogether(3,5) == 15",
    "question": "Which number is a multiple of both 12 and 18?",
    "options": [
      "36",
      "6",
      "24"
    ],
    "why": "A repeated coincidence requires a multiple of each period.",
    "stretch": "Compare two six-minute bells whose starts differ by three minutes."
  },
  {
    "id": "cp-02-advanced-data-structures",
    "title": "Fenwick, Segment Tree & Sparse Table",
    "goal": "Explain how a Fenwick tree combines blocks.",
    "refs": [
      42,
      10
    ],
    "intro": "Prefix sums answer queries quickly but a changed first element invalidates every later prefix. A Fenwick tree stores selected block sums so a change touches relatively few blocks.",
    "mechanism": "With one-based positions the lowest set bit gives the block length ending at i. Subtract that length to reach the previous disjoint block.",
    "example": "i=13\nwhile i:\n    width=i & -i\n    print(i-width+1,i)\n    i-=width",
    "trace": "The blocks are 13, 9–12 and 1–8. Together they cover the first thirteen values exactly once.",
    "advanced": "A segment tree supports many associative operations and point updates. A sparse table suits static idempotent queries such as minimum where overlapping intervals are safe. Adding overlapping sums would double count.",
    "task": "Return the sum of the first i values from an already built one-based Fenwick array with dummy entry zero.",
    "starter": "def prefix_sum(tree,i):\n    pass",
    "hint": "Accumulate tree[i] and subtract i & -i until zero.",
    "answer": "def prefix_sum(tree,i):\n    s=0\n    while i>0:\n        s+=tree[i]\n        i-=i & -i\n    return s",
    "tests": "prefix_sum([0],0) == 0\nprefix_sum([0,2,5,4,10],3) == 9\nprefix_sum([0,2,5,4,10],4) == 10",
    "question": "Why does a Fenwick prefix query that repeatedly subtracts i & -i from a positive integer i reach zero?",
    "options": [
      "Each step clears a set bit",
      "The tree contains positive sums",
      "All indices are even"
    ],
    "why": "The positive index decreases regardless of stored values.",
    "stretch": "Derive the update indices for position 5 in an eight-item Fenwick tree."
  },
  {
    "id": "cp-03-advanced-graphs",
    "title": "Shortest Paths, MST, SCC & LCA",
    "goal": "Choose a path algorithm from edge weights.",
    "refs": [
      10,
      18
    ],
    "intro": "A road graph has intersections and travel times. Fewest edges may mean a slower trip. Store the best distance found for each vertex and improve it whenever a cheaper route appears.",
    "mechanism": "Dijkstra’s algorithm selects the smallest tentative distance from a heap. Nonnegative weights make that choice safe. Skip outdated heap entries when a better route has already arrived.",
    "example": "direct=9\nvia_b=2+3\nprint(min(direct,via_b))",
    "trace": "A two-edge trip costs 5 while the direct edge costs 9. Unweighted BFS would prefer the direct edge.",
    "advanced": "A minimum spanning tree minimizes total connection cost in a connected undirected graph. Strongly connected components group mutually reachable directed vertices. Lowest common ancestors answer hierarchy queries in rooted trees. Choose the objective first.",
    "task": "For a directed adjacency dictionary of (neighbor,nonnegative weight) pairs and integer nodes, return shortest cost or None if unreachable.",
    "starter": "def distance(g,s,t):\n    pass",
    "hint": "Push improved distances to a heap and stop when the target is popped at its best cost.",
    "answer": "def distance(g,s,t):\n    import heapq\n    q=[(0,s)]\n    best={s:0}\n    while q:\n        d,u=heapq.heappop(q)\n        if d!=best[u]: continue\n        if u==t: return d\n        for v,w in g.get(u,[]):\n            if d+w<best.get(v,float('inf')):\n                best[v]=d+w\n                heapq.heappush(q,(d+w,v))\n    return None",
    "tests": "distance({},1,1) == 0\ndistance({},1,2) == None\ndistance({0:[(1,2),(2,9)],1:[(2,3)]},0,2) == 5",
    "question": "What can invalidate the proof that Dijkstra’s smallest unsettled distance is final?",
    "options": [
      "A negative edge weight",
      "Two equal costs",
      "An isolated vertex"
    ],
    "why": "A later path could reduce a previously finalized cost.",
    "stretch": "Construct a triangle where the cheapest network takes a longer route between two vertices."
  },
  {
    "id": "cp-04-string-algorithms",
    "title": "Strings: KMP, Z-Func & Hashing",
    "goal": "Reuse a matched prefix after a mismatch.",
    "refs": [
      43,
      10
    ],
    "intro": "A border is a proper prefix that is also a suffix. The string abab has border ab. Knowing that match can avoid rechecking characters.",
    "mechanism": "The prefix function records the longest border length ending at each position. If the next character fails, try the border of the current border until it matches or reaches zero.",
    "example": "s='ababa'\nfor i in range(1,len(s)+1):\n    print(max(k for k in range(i) if s[:k]==s[i-k:i]))",
    "trace": "The slow reference prints 0,0,1,2,3. The final aba appears at both ends and may overlap.",
    "advanced": "KMP reuses prefix lengths while scanning text. The Z-function instead measures the prefix match starting at each position. A rolling fingerprint can filter substring candidates, with direct comparison needed for exact confirmation.",
    "task": "Compute all prefix-function lengths using earlier entries for fallback.",
    "starter": "def borders(s):\n    pass",
    "hint": "After a mismatch at length j try the entry at j−1.",
    "answer": "def borders(s):\n    p=[0]*len(s)\n    for i in range(1,len(s)):\n        j=p[i-1]\n        while j and s[i]!=s[j]: j=p[j-1]\n        if s[i]==s[j]: j+=1\n        p[i]=j\n    return p",
    "tests": "borders('') == []\nborders('ababa') == [0,0,1,2,3]\nborders('aaaa') == [0,1,2,3]\nborders('abac') == [0,0,1,0]",
    "question": "Why exclude the entire prefix from its border?",
    "options": [
      "Fallback must reduce the match length",
      "Prefixes cannot overlap",
      "Borders must be even"
    ],
    "why": "A full self-match would never shorten the candidate.",
    "stretch": "Trace overlapping occurrences of aba in ababa."
  }
]);
