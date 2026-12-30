window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "dsa-patterns",
  order: 9,
  name: "LeetCode Coding Patterns",
  icon: "🧩",
  category: "Algorithms & DSA",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "LeetCode Study Plans & Coding Patterns",
  sourceUrl: "https://leetcode.com/discuss/post/5366542/all-leetcode-articles-on-coding-patterns-1uhy/",
  description: "From brute-force O(n^2) to optimal O(n) mastery: all 18+ LeetCode Coding Patterns with recognition triggers, step-by-step traces, bug-free Python templates, and interview traps.",
  articles: [
    {
      id: "dsa-01-arrays-pointers-window",
      order: 1,
      short: "Two Pointers, Sliding Window & Prefix",
      title: "Linear Patterns from Scratch: Two Pointers, Sliding Window & Prefix Sum",
      level: "Foundation",
      readMin: 20,
      sources: [
        { label: "LeetCode Coding Patterns", url: "https://leetcode.com/discuss/post/5366542/all-leetcode-articles-on-coding-patterns-1uhy/" },
        { label: "LeetCode Study Plans", url: "https://leetcode.com/studyplan/" }
      ],
      summary: "How to eliminate nested O(n^2) loops using Two Pointers, Variable Sliding Window, Prefix Sum + HashMap (for negative numbers!), Fast & Slow Pointers, and Cyclic Sort.",
      markdown: `# Linear Patterns: Two Pointers, Sliding Window & Prefix Sum

> [!NOTE]
> An invariant tells you what stays true after each operation. A sorted pair search discards impossible pairs. A prefix table reuses earlier sums. Always count total pointer movements and include preprocessing.

---

## 1. Instant Pattern Recognition Table

| Pattern | Trigger Words in Prompt | Time / Space | Classic Problems |
| --- | --- | --- | --- |
| **Two Pointers (Pair / Area)** | Sorted array, pair sum, palindrome, container area, in-place deduplication | \`O(n)\` / \`O(1)\` | Two Sum II, Container With Most Water, Trapping Rain Water |
| **Two Pointers (Triplet / 3Sum)** | Triplet sum in unsorted array (sort + outer loop + inner two pointers) | \`O(n²)\` / O(1) scan space after sorting. Python sorting can use O(n) workspace, excluding results. | 3Sum, 3Sum Closest |
| **Variable Sliding Window** | Longest/shortest **contiguous** subarray or substring (non-negative numbers or characters) | \`O(n)\` / \`O(k)\` | Longest Substring Without Repeating Chars, Minimum Window Substring |
| **Prefix Sum + HashMap** | Exact subarray sum \`K\` (**including negative numbers**) | \`O(n)\` / \`O(n)\` | Subarray Sum Equals K, Contiguous Array |
| **Fast & Slow Pointers** | Linked list cycle, cycle entry point, middle node, duplicate in \`1..n\` | \`O(n)\` / \`O(1)\` | Linked List Cycle II, Find the Duplicate Number |
| **Cyclic Sort** | Values strictly in \`[1..n]\` or \`[0..n]\` — find missing or duplicate | \`O(n)\` / \`O(1)\` | Missing Number, First Missing Positive |

---

## 2. Two Pointers (Opposite Ends & 3Sum)

On sorted input advancing the left pointer cannot decrease a pair sum, and retreating the right pointer cannot increase it. Equal values may leave it unchanged. The code sorts in place and performs a linear scan for each fixed 3Sum anchor, giving O(n²) time.

### Worked Trace: \`three_sum([-1, 0, 1, 2, -1, -4])\`

After sorting: \`[-4, -1, -1, 0, 1, 2]\`.

| \`i\` | \`nums[i]\` | \`left\` | \`right\` | Sum | Action |
| --- | --- | --- | --- | --- | --- |
| \`0\` | \`-4\` | \`1 (-1)\` | \`5 (2)\` | \`-3 < 0\` | Move \`left\` right until \`left == right\` (no hit) |
| \`1\` | \`-1\` | \`2 (-1)\` | \`5 (2)\` | \`0 == 0\` | Record \`[-1, -1, 2]\`, advance both & skip duplicates |
| \`1\` | \`-1\` | \`3 (0)\` | \`4 (1)\` | \`0 == 0\` | Record \`[-1, 0, 1]\`, advance both |
| \`2\` | \`-1\` | — | — | — | \`nums[2] == nums[1]\` → skip duplicate anchor |

### Complete Runnable Template: 3Sum & Container With Most Water

\`\`\`python
def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res: list[list[int]] = []
    n = len(nums)
    for i in range(n - 2):
        if nums[i] > 0:
            break  # Sorted: remaining elements are all positive
        if i > 0 and nums[i] == nums[i - 1]:
            continue  # Skip duplicate anchor
        left, right = i + 1, n - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total == 0:
                res.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                while left < right and nums[right] == nums[right + 1]:
                    right -= 1
            elif total < 0:
                left += 1
            else:
                right -= 1
    return res

def max_water_area(heights: list[int]) -> int:
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        best = max(best, min(heights[left], heights[right]) * (right - left))
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best

print(three_sum([-1, 0, 1, 2, -1, -4]))  # [[-1, -1, 2], [-1, 0, 1]]
print(max_water_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))  # 49
\`\`\`

---

## 3. Variable Sliding Window (Expand Right → Shrink Left)

Maintain a window \`[left, right)\`. Expand \`right\` to satisfy the constraint, then shrink \`left\` as tightly as possible while the constraint remains satisfied.

> [!WARNING]
> **Empty-Target Edge Case:** If \`t == ""\` (or \`s == ""\`), a naive \`while missing == 0\` loop enters immediately on the first character and increments \`left\` past \`right\`, causing an \`IndexError\` or invalid slice. Always guard with \`if not s or not t: return ""\` at the top!

### Worked Trace: \`min_window_substring("ADOBECODEBANC", "ABC")\`

| Step | \`right\` (char) | \`missing\` | Shrink \`left\`? | Best Window |
| --- | --- | --- | --- | --- |
| 1 | \`1..6\` (\`"ADOBEC"\`) | \`0\` | Shrink \`0 → 1\` (\`'A'\` lost, \`missing = 1\`) | \`"ADOBEC"\` (len 6) |
| 2 | \`7..11\` (\`"DOBECODEBA"\`) | 0 | At \`left=5\`, CODEBA ties the best length. Removing C advances left to 6 | ADOBEC stays best because the update requires a strictly shorter window |
| 3 | \`12..13\` (\`"ODEBANC"\`) | \`0\` | Shrink \`6 → 10\` (\`"BANC"\`, then \`'B'\` lost) | \`"BANC"\` (len 4) |

### Complete Runnable Template: Minimum Window Substring

\`\`\`python
from collections import Counter

def min_window_substring(s: str, t: str) -> str:
    if not s or not t:
        return ""
    need = Counter(t)
    missing = len(t)
    left = best_l = best_r = 0
    for right, ch in enumerate(s, 1):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        # Shrink from the left as tightly as possible while window covers all of t
        while missing == 0:
            if best_r == 0 or right - left < best_r - best_l:
                best_l, best_r = left, right
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1
            left += 1
    return s[best_l:best_r]

print(min_window_substring("ADOBECODEBANC", "ABC"))  # BANC
print(min_window_substring("a", ""))                 # ""
print(min_window_substring("a", "aa"))               # ""
\`\`\`

---

## 4. Prefix Sum + HashMap (Handles Negative Numbers)

Sliding Window breaks on negative numbers because expanding \`right\` can *decrease* the sum and shrinking \`left\` can *increase* it — monotonicity is lost. Prefix Sum + HashMap solves exact-sum subarrays in \`O(n)\` for **any** integers (positive, zero, or negative).

\`\`\`python
from collections import defaultdict

def subarray_sum_equals_k(nums: list[int], k: int) -> int:
    # Base case {0: 1} counts subarrays that start at index 0
    seen = defaultdict(int, {0: 1})
    prefix = ans = 0
    for x in nums:
        prefix += x
        # If prefix[j] - prefix[i] == k, then prefix[i] == prefix[j] - k
        ans += seen[prefix - k]
        seen[prefix] += 1
    return ans

print(subarray_sum_equals_k([1, 2, 3], 3))        # 2 ([1,2] and [3])
print(subarray_sum_equals_k([1, -1, 1, -1], 0))   # 4
\`\`\`

---

## 5. Fast & Slow Pointers (Floyd's Cycle Detection)

Let a be the distance to the entry, b the distance around the cycle to the meeting point and C the cycle length. The fast pointer has gained a whole number of laps. Its gain equals the slow pointer’s distance, so \`a + b\` is a multiple of C. Advancing a steps from the meeting point therefore lands at the entry, exactly when a pointer from the head reaches it.

\`\`\`python
class ListNode:
    def __init__(self, val: int, nxt=None):
        self.val = val
        self.next = nxt

def detect_cycle_start(head: ListNode | None) -> ListNode | None:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            # Phase 2: find exact entry point
            entry = head
            while entry is not slow:
                entry = entry.next
                slow = slow.next
            return entry
    return None

# Build 3 -> 2 -> 0 -> -4 -> (back to 2)
n1, n2, n3, n4 = ListNode(3), ListNode(2), ListNode(0), ListNode(-4)
n1.next, n2.next, n3.next, n4.next = n2, n3, n4, n2
entry = detect_cycle_start(n1)
print(entry.val if entry else None)  # 2
\`\`\`

---

## 6. Cyclic Sort (\`O(n)\` Time, \`O(1)\` Space)

Whenever values live in \`[1..n]\`, each valid value \`v\` belongs at index \`v - 1\`. Swap each element into its home slot until it either lands in place, is out of range, or collides with an identical duplicate. Even though there is a \`while\` inside a \`for\`, **each swap places at least one element into its final position**, so total swaps are strictly \`< n\`.

\`\`\`python
def first_missing_positive(nums: list[int]) -> int:
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            target_idx = nums[i] - 1
            nums[i], nums[target_idx] = nums[target_idx], nums[i]
    for i, val in enumerate(nums):
        if val != i + 1:
            return i + 1
    return n + 1

print(first_missing_positive([3, 4, -1, 1]))  # 2
print(first_missing_positive([1, 2, 3]))      # 4
\`\`\`

> [!TIP]
> **Python Swap Trap in Cyclic Sort:** Never write \`nums[i], nums[nums[i] - 1] = nums[nums[i] - 1], nums[i]\`! Python evaluates the left-hand target \`nums[nums[i] - 1]\` *after* updating \`nums[i]\`, corrupting the index. Always store \`target_idx = nums[i] - 1\` first!

---

## 7. Edge Cases & Complexity Checklist

| Pattern | Must-Test Edge Cases | Time | Space |
| --- | --- | --- | --- |
| **3Sum** | \`len(nums) < 3\`, all zeros \`[0, 0, 0, 0]\`, no solution | \`O(n²)\` | O(n) worst-case sorting workspace in Python, excluding results |
| **Sliding window** | Empty inputs and repeated target characters | O(n + m) expected | O(k) where k counts distinct characters across both inputs, excluding the returned string |
| **Prefix Sum + HashMap** | Empty array, \`k = 0\`, all negative numbers, zeros | \`O(n)\` | \`O(n)\` |
| **Fast & Slow** | Empty list, 1-node list, self-loop \`head.next = head\` | \`O(n)\` | \`O(1)\` |
| **Cyclic Sort** | All negatives, duplicates at target slot, array already \`1..n\` | \`O(n)\` | \`O(1)\` |

---

## 8. Check Your Understanding (Interview Q&A)

:::qa Why does \`subarray_sum_equals_k\` initialize \`seen = {0: 1}\` before the loop starts?
Because if a prefix \`nums[0..j]\` itself sums to \`k\`, then \`prefix - k == 0\`. Without \`seen[0] = 1\`, you would miss every valid subarray starting at index \`0\`.
:::

:::qa Why does Sliding Window fail on arrays with negative numbers for "Subarray Sum Equals K"?
Sliding Window relies on monotonicity: expanding \`right\` must move the window sum monotonically in one direction, and shrinking \`left\` in the other. Negative numbers break this invariant, so you cannot know whether shrinking \`left\` will increase or decrease the sum. Use Prefix Sum + HashMap instead.
:::

:::qa Why is Cyclic Sort \`O(n)\` despite having a \`while\` loop nested inside a \`for\` loop?
Every swap moves \`nums[i]\` directly to its permanent home index \`nums[i] - 1\`. Because an element is never moved out of its home once placed (the \`nums[nums[i] - 1] != nums[i]\` check prevents redundant swaps), at most \`n - 1\` swaps can occur across the entire run.
:::`
    },
    {
      id: "dsa-02-binary-search-stack-heaps",
      order: 2,
      short: "Binary Search, Monotonic Stack & Heaps",
      title: "Binary Search on Answer, Monotonic Stack, Intervals & Two Heaps",
      level: "Intermediate",
      readMin: 22,
      sources: [{ label: "LeetCode Coding Patterns", url: "https://leetcode.com/discuss/post/5366542/all-leetcode-articles-on-coding-patterns-1uhy/" }],
      summary: "Eliminate off-by-one Binary Search bugs forever with the First-True template, distinguish Monotonic Increasing vs Decreasing Stacks, master Monotonic Deque, Merge Intervals & Sweep Line tie-breaking, and Two Heaps.",
      markdown: `# Binary Search on Answer, Monotonic Stack, Intervals & Two Heaps

> [!NOTE]
> This template searches for the first true value in a false-then-true range. For a true-then-false predicate find the first false and step back, handling all-true and all-false ranges explicitly.

---

## 1. Universal Bug-Free Binary Search on Answer

When a problem asks for the *"minimum eating speed / minimum ship capacity / smallest feasible threshold"*, check whether \`ok(x)\` flips from \`False\` to \`True\` once and stays \`True\`.

> [!WARNING]
> **Never initialize \`ans = hi\` unless \`ok(hi)\` is guaranteed \`True\`!** If no value in \`[lo, hi]\` satisfies \`ok(x)\`, initializing \`ans = hi\` silently returns \`hi\` as a false positive. Initialize \`ans = None\` (or \`-1\`) so "not found" is explicit.

### Complete Runnable Template: First-True & Koko Eating Bananas

\`\`\`python
def first_true(lo: int, hi: int, ok) -> int | None:
    """Returns smallest integer x in [lo, hi] where ok(x) is True, or None if none exists."""
    ans = None
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if ok(mid):
            ans = mid       # Record feasible candidate and search LEFT for smaller
            hi = mid - 1
        else:
            lo = mid + 1    # Infeasible -> search RIGHT
    return ans

def min_eating_speed(piles: list[int], h: int) -> int:
    if not piles or any(p <= 0 for p in piles) or h < len(piles):
        raise ValueError("Need positive piles and at least one hour per pile")
    def can_finish(speed: int) -> bool:
        return sum((p + speed - 1) // speed for p in piles) <= h

    ans = first_true(1, max(piles), can_finish)
    assert ans is not None
    return ans

print(min_eating_speed([3, 6, 7, 11], 8))               # 4
print(first_true(1, 10, lambda x: x > 100))             # None
\`\`\`

---

## 2. Monotonic Stack: Increasing vs. Decreasing

A common source of confusion is mixing up the two stack directions. Always match the stack order to what triggers a pop:

| Stack Type | Order Stored (Bottom → Top) | Pop Trigger | Classic Problems |
| --- | --- | --- | --- |
| **Monotonic Decreasing** | Strictly / weakly **decreasing** | A **larger** element arrives | Next Greater Element, Daily Temperatures |
| **Monotonic Increasing** | Strictly / weakly **increasing** | A **smaller** element arrives | Largest Rectangle in Histogram, Next Smaller Element |

Because every index is pushed **once** and popped **at most once**, both variants run in strict **\`O(n)\`** time!

### A. Monotonic Decreasing Stack — Daily Temperatures (Next Greater Element)

Indices increase from bottom to top while their temperatures are nonincreasing. Equal temperatures stay on the stack because they do not resolve a wait for a warmer day.

\`\`\`python
def daily_temperatures(temps: list[int]) -> list[int]:
    ans = [0] * len(temps)
    st: list[int] = []  # Monotonic DECREASING stack of indices
    for i, t in enumerate(temps):
        while st and temps[st[-1]] < t:
            prev = st.pop()
            ans[prev] = i - prev
        st.append(i)
    return ans

print(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))
# [1, 1, 4, 2, 1, 1, 0, 0]
\`\`\`

### B. Monotonic Increasing Stack — Largest Rectangle in Histogram

Heights are nondecreasing. After popping, use one position after the new top as the left edge, or zero if empty. An equal-height bar can stay and later cover the wider rectangle.

\`\`\`python
def largest_rectangle_area(heights: list[int]) -> int:
    st: list[int] = []  # Indices of bars in nondecreasing height order
    best = 0
    # The sentinel makes all remaining positive heights eligible for processing.
    for i, h in enumerate(heights + [0]):
        while st and heights[st[-1]] > h:
            height = heights[st.pop()]
            width = i if not st else i - st[-1] - 1
            best = max(best, height * width)
        st.append(i)
    return best

print(largest_rectangle_area([2, 1, 5, 6, 2, 3]))  # 10
print(largest_rectangle_area([1, 2, 3, 4]))        # 6
\`\`\`

---

## 3. Monotonic Deque — Sliding Window Maximum (\`O(n)\`)

When you need the max (or min) inside a moving window of size \`k\`, a **Monotonic Decreasing Deque** stores candidate indices:
- Pop from the **front** if the index fell out of the window (\`dq[0] <= i - k\`).
- Pop from the **back** while \`nums[dq[-1]] <= nums[i]\` (older, smaller elements can never be the maximum again).

\`\`\`python
from collections import deque

def sliding_window_max(nums: list[int], k: int) -> list[int]:
    if not nums or k <= 0:
        return []
    dq: deque[int] = deque()
    res: list[int] = []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res

print(sliding_window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))  # [3, 3, 5, 5, 6, 7]
\`\`\`

---

## 4. Merge Intervals & Sweep Line (With Tie-Breaking!)

For **Merge Intervals**, sort by \`start\` and merge whenever \`cur_start <= prev_end\`. For **Meeting Rooms II (Sweep Line)**, convert each interval \`[start, end)\` into two events: \`(start, +1)\` and \`(end, -1)\`.

> [!TIP]
> For half-open meetings \`[0, 5)\` and \`[5, 10)\`, process ends before starts at equal times. Python sorts the delta −1 before +1. Closed intervals include both endpoints, so sort starts first for that convention.

\`\`\`python
def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
        return []
    intervals.sort(key=lambda iv: iv[0])
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

def min_meeting_rooms(intervals: list[list[int]]) -> int:
    events: list[tuple[int, int]] = []
    for start, end in intervals:
        if end < start:
            raise ValueError("End precedes start")
        if end == start:
            continue
        events.append((start, 1))
        events.append((end, -1))
    # Sort by time ascending; on ties, -1 (end) comes before +1 (start)
    events.sort()
    active = best = 0
    for _, delta in events:
        active += delta
        best = max(best, active)
    return best

print(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))  # [[1, 6], [8, 10], [15, 18]]
print(min_meeting_rooms([[0, 30], [5, 10], [15, 20]]))       # 2
print(min_meeting_rooms([[0, 5], [5, 10]]))                  # 1
\`\`\`

---

## 5. Two Heaps — Median from Data Stream

Maintain two heaps split around the median:
- \`lo\`: **Max-heap** (store negated values in Python's \`heapq\`) holding the smaller half.
- \`hi\`: **Min-heap** holding the larger half.
- Invariant: \`len(lo) >= len(hi)\` and \`len(lo) - len(hi) <= 1\`.

\`\`\`python
import heapq

class MedianFinder:
    def __init__(self):
        self.lo: list[int] = []  # max-heap via negated values
        self.hi: list[int] = []  # min-heap

    def add_num(self, num: int) -> None:
        # 1. Push to lo, then move largest of lo into hi to preserve ordering
        heapq.heappush(self.lo, -num)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        # 2. Rebalance so len(lo) >= len(hi)
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))

    def find_median(self) -> float:
        if not self.lo:
            raise ValueError("Median requires data")
        if len(self.lo) > len(self.hi):
            return float(-self.lo[0])
        return (-self.lo[0] + self.hi[0]) / 2.0

mf = MedianFinder()
for val in [1, 2, 3, 4]:
    mf.add_num(val)
print(mf.find_median())  # 2.5
\`\`\`

---

## 6. Complexity Summary

| Pattern | Time Complexity | Space Complexity | Key Invariant |
| --- | --- | --- | --- |
| **Binary search on answer** | O(log(n+1) × cost(ok)) for n candidates | O(1) beyond predicate storage | Predicate stays true after the first true |
| **Monotonic Stack** | \`O(n)\` | \`O(n)\` | Each index pushed once, popped at most once |
| **Monotonic Deque** | \`O(n)\` | \`O(k)\` | Front = window max/min; back prunes dominated values |
| **Merge / Sweep Line** | \`O(n log n)\` | \`O(n)\` | Sort by start or \`(time, delta)\` with explicit tie-break |
| **Two Heaps** | \`O(log n)\` add, \`O(1)\` median | \`O(n)\` | \`max(lo) <= min(hi)\` and \`0 <= len(lo) - len(hi) <= 1\` |

---

## 7. Check Your Understanding (Interview Q&A)

:::qa Why does \`Largest Rectangle in Histogram\` append a sentinel \`0\` to the end of \`heights\`?
For increasing heights such as \`[1, 2, 3, 4]\`, no earlier bar is taller than the next one. The final zero triggers processing of all remaining positive bars. Because the comparison is strict, zero-height bars may remain on the stack. Their area is zero, so the maximum is unchanged.
:::

:::qa What bug happens if \`first_true(lo, hi, ok)\` initializes \`ans = hi\` instead of \`ans = None\`?
If \`ok(x)\` is \`False\` for every \`x\` in \`[lo, hi]\`, the loop finishes without ever updating \`ans\`, so it wrongly returns \`hi\` as if \`ok(hi)\` were \`True\`. Initializing \`ans = None\` (or \`-1\`) makes the "no solution" case unambiguous.
:::

:::qa In \`MedianFinder.add_num\`, why do we push to \`lo\`, pop to \`hi\`, and then rebalance back to \`lo\`?
This 3-line push-pop-rebalance pattern automatically enforces **both** invariants (\`max(lo) <= min(hi)\` and \`len(lo) >= len(hi)\`) without fragile \`if/else\` branches comparing \`num\` against empty heaps.
:::`
    },
    {
      id: "dsa-03-trees-graphs-toposort",
      order: 3,
      short: "Trees, Graphs & Topological Sort",
      title: "Trees & Graphs from Scratch: DFS, Multi-Source BFS, Topo Sort & DSU",
      level: "Intermediate",
      readMin: 22,
      sources: [{ label: "LeetCode Coding Patterns", url: "https://leetcode.com/discuss/post/5366542/all-leetcode-articles-on-coding-patterns-1uhy/" }],
      summary: "Master Bottom-Up vs Top-Down Tree DFS, Level-Order & Multi-Source BFS, Kahn's Topological Sort (DAG ordering & cycle detection), and Union-Find (DSU) with path compression & union by rank.",
      markdown: `# Trees & Graphs: DFS, Multi-Source BFS, Topo Sort & DSU

> [!NOTE]
> **Beginner Mental Model:**
> - **BFS (Queue)** spreads outward in concentric rings — guaranteed to find the **shortest path** (fewest hops) in any unweighted graph or grid.
> - **DFS (Recursion/Stack)** follows one branch all the way to a dead end before backtracking — ideal for tree subproblems, connected components, and cycle checks.
> - **Union-Find (DSU)** maintains undirected connectivity as edges are added. Ordinary DSU cannot undo an arbitrary edge deletion.

---

## 1. Tree DFS: Bottom-Up vs. Top-Down

Two common ways to organize recursion are shown below. A traversal can combine both, as in the good-node count. Deep trees can exceed Python’s recursion limit, so consider an explicit stack for a long chain.

| Direction | Data Flow | Guiding Question | Classic Problems |
| --- | --- | --- | --- |
| **Bottom-Up (Postorder)** | Children → Parent (via return values) | *"What single value must each child return so I can compute my answer?"* | Max Path Sum, Diameter, Balanced Tree |
| **Top-Down (Preorder)** | Parent → Children (via parameters) | *"What running state must I pass down from the root to each child?"* | Count Good Nodes, Root-to-Leaf Path Sum |

### A. Bottom-Up Tree DFS — Binary Tree Maximum Path Sum

> [!WARNING]
> **Empty-Tree Edge Case:** If \`root is None\`, initializing \`best = float("-inf")\` without guarding would return \`-inf\`. Either guard \`if root is None: return 0\` or document the non-empty tree precondition (LeetCode guarantees at least 1 node, where all node values may be negative).

\`\`\`python
class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def max_path_sum(root: TreeNode | None) -> int:
    if root is None:
        return 0
    best = float("-inf")

    def dfs(node: TreeNode | None) -> int:
        nonlocal best
        if not node:
            return 0
        left = max(0, dfs(node.left))    # Drop negative subtrees
        right = max(0, dfs(node.right))
        best = max(best, node.val + left + right)  # Path arching through node
        return node.val + max(left, right)         # Best single branch passed UP

    dfs(root)
    return int(best)

# Tree: -10 -> (9, 20 -> (15, 7))
tree = TreeNode(-10, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(max_path_sum(tree))  # 42 (15 + 20 + 7)
print(max_path_sum(None))  # 0
\`\`\`

### B. Top-Down Tree DFS — Count Good Nodes

Pass \`max_so_far\` downward from parent to child. A node is "good" if its value is \`>= max_so_far\`.

\`\`\`python
def count_good_nodes(root: TreeNode | None) -> int:
    def dfs(node: TreeNode | None, max_so_far: int) -> int:
        if not node:
            return 0
        good = 1 if node.val >= max_so_far else 0
        next_max = max(max_so_far, node.val)
        return good + dfs(node.left, next_max) + dfs(node.right, next_max)

    return dfs(root, root.val) if root else 0

# Tree: 3 -> (1 -> (3, None), 4 -> (1, 5))
t2 = TreeNode(3, TreeNode(1, TreeNode(3)), TreeNode(4, TreeNode(1), TreeNode(5)))
print(count_good_nodes(t2))  # 4 (nodes 3, 3, 4, 5)
\`\`\`

---

## 2. Multi-Source BFS (Rotting Oranges / 01 Matrix)

Running a separate BFS from every starting cell costs **\`O(V(V + E))\`** on a general graph — which simplifies to **\`O(V²)\`** on a 2D grid (since each cell has at most 4 neighbors, so \`E = O(V)\` where \`V = R · C\`). **Multi-Source BFS** enqueues *all* initial sources at distance \`0\` simultaneously and runs **one single \`O(V + E)\` BFS**.

\`\`\`python
from collections import deque

def oranges_rotting(grid: list[list[int]]) -> int:
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])  # Rectangular input, modified in place
    q: deque[tuple[int, int, int]] = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                q.append((r, c, 0))  # All rotten oranges start at minute 0
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while q:
        r, c, t = q.popleft()
        minutes = max(minutes, t)
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2     # Mark visited ON ENQUEUE!
                fresh -= 1
                q.append((nr, nc, t + 1))

    return minutes if fresh == 0 else -1

print(oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]))  # 4
print(oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]))  # -1
\`\`\`

---

## 3. Kahn's Topological Sort (DAG Ordering & Cycle Detection)

Count incoming edges (\`indegree[v]\`). Enqueue every node with \`indegree == 0\`. Repeatedly pop \`u\`, append it to \`order\`, decrement each neighbor's indegree, and enqueue neighbors that hit \`0\`. If \`len(order) < n\`, the graph contains a **directed cycle**.

\`\`\`python
from collections import deque

def topo_sort_kahn(n: int, edges: list[tuple[int, int]]) -> list[int]:
    """edges = [(u, v)] meaning u must come before v. Returns [] if a cycle exists."""
    adj: list[list[int]] = [[] for _ in range(n)]
    indegree = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1

    q = deque(i for i in range(n) if indegree[i] == 0)
    order: list[int] = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    return order if len(order) == n else []

print(topo_sort_kahn(4, [(0, 1), (0, 2), (1, 3), (2, 3)]))  # [0, 1, 2, 3]
print(topo_sort_kahn(2, [(0, 1), (1, 0)]))                  # [] (cycle)
\`\`\`

---

## 4. Union-Find / Disjoint Set Union (Path Compression + Union by Rank)

DSU merges sets and checks connectivity in **\`O(α(n))\`** amortized time (effectively \`O(1)\`, where \`α\` is the inverse Ackermann function).

\`\`\`python
class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.components = n

    def find(self, x: int) -> int:
        # Iterative path compression (avoids recursion limit on deep trees)
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:
            nxt = self.parent[x]
            self.parent[x] = root
            x = nxt
        return root

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False  # Already connected (adding this edge forms a cycle!)
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        self.components -= 1
        return True

dsu = DSU(5)
print(dsu.union(0, 1), dsu.union(1, 2), dsu.union(0, 2))  # True True False
print(dsu.components)                                      # 3
\`\`\`

---

## 5. Complexity & Pattern Summary

| Pattern | Time Complexity | Space Complexity | Primary Use Case |
| --- | --- | --- | --- |
| **Tree DFS (Bottom-Up / Top-Down)** | \`O(N)\` | \`O(H)\` stack | Subtree aggregation, root-to-leaf constraints |
| **Multi-Source BFS** | \`O(V + E)\` | \`O(V)\` | Shortest distance from nearest of many sources |
| **Kahn's Topological Sort** | \`O(V + E)\` | \`O(V + E)\` | Dependency scheduling, DAG cycle detection |
| **Union-Find (DSU)** | \`O(α(V))\` per op | \`O(V)\` | Connected components, undirected cycle detection, MST |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa When should you mark a grid/graph node as \`visited\` during BFS — when pushing it onto the queue, or when popping it?
In this BFS, mark each cell as you enqueue it. Otherwise two parents may queue the same neighbor before either copy is processed. Marking on enqueue keeps one entry per cell.
:::

:::qa Why does Kahn's Topological Sort guarantee cycle detection?
Every node inside a directed cycle always has at least one incoming edge from another node in that cycle, so its \`indegree\` can never drop to \`0\`. Therefore, no node in (or downstream of) a cycle is ever enqueued, leaving \`len(order) < n\`.
:::

:::qa When should you prefer DSU over DFS for connectivity?
Use **DFS/BFS** when you have a static graph and need paths, distances, or directed reachability. Use **DSU** when edges arrive dynamically (online queries), when checking undirected cycles incrementally, or in Kruskal's MST.
:::`
    },
    {
      id: "dsa-04-backtracking-tries-bits",
      order: 4,
      short: "Backtracking, Tries & Linked Lists",
      title: "Backtracking, Tries, Linked List Reversal, LRU Cache & Bitwise XOR",
      level: "Intermediate",
      readMin: 22,
      sources: [{ label: "LeetCode Coding Patterns", url: "https://leetcode.com/discuss/post/5366542/all-leetcode-articles-on-coding-patterns-1uhy/" }],
      summary: "The 3-line Backtracking mantra (Choose → Explore → Unchoose), duplicate-skipping & pruning assumptions, Trie, iterative/recursive Linked List reversal, O(1) LRU Cache, and Bitwise XOR tricks.",
      markdown: `# Backtracking, Tries, Linked Lists, LRU Cache & Bitwise Tricks

> [!NOTE]
> Trace what changes and what stays true after each step. For instance, an LRU cache must keep exactly one list node for each entry in its dictionary.

---

## 1. Backtracking: Choose → Explore → Unchoose

Many backtracking solutions choose a candidate, explore its consequences and restore the previous state before trying the next sibling.

> [!WARNING]
> This version assumes positive integers and sorts the input in place. Once a candidate exceeds the remaining sum, every later candidate is at least as large. Zero introduces a different issue. For \`[0]\` and target 0 the immediate return records only \`[]\` and misses \`[0]\`. Supporting signed inputs requires revisiting both the stopping and pruning rules.

\`\`\`python
def combination_sum_unique(nums: list[int], target: int) -> list[list[int]]:
    """Precondition: all values in nums are positive integers."""
    nums.sort()  # Enables BOTH sibling duplicate-skipping AND early pruning
    res: list[list[int]] = []
    path: list[int] = []

    def bt(start: int, rem: int) -> None:
        if rem == 0:
            res.append(path.copy())
            return
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue  # Skip duplicate sibling at same recursion depth
            if nums[i] > rem:
                break  # Sorted positive candidates can only overshoot
            path.append(nums[i])          # 1. Choose
            bt(i + 1, rem - nums[i])      # 2. Explore
            path.pop()                    # 3. Unchoose

    bt(0, target)
    return res

print(combination_sum_unique([10, 1, 2, 7, 6, 1, 5], 8))
# [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]
\`\`\`

---

## 2. Trie (Prefix Tree)

A trie follows one branch per character. With expected constant-time dictionary access, inserting or looking up L characters takes O(L) expected time.

\`\`\`python
class TrieNode:
    def __init__(self):
        self.children: dict[str, "TrieNode"] = {}
        self.is_end: bool = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.is_end = True

    def _find_node(self, prefix: str) -> TrieNode | None:
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word: str) -> bool:
        node = self._find_node(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        return self._find_node(prefix) is not None

trie = Trie()
trie.insert("apple")
print(trie.search("apple"), trie.search("app"), trie.starts_with("app"))
# True False True
\`\`\`

> [!TIP]
> When each word should appear once, clear its terminal flag after finding it. Prune a node only if it has no children and no terminal flag. Finding “apple” must preserve “app” if that word is still needed.

---

## 3. Linked List Reversal (Iterative & Recursive)

Always trace pointer order carefully: **save \`nxt = cur.next\`** before overwriting \`cur.next = prev\`.

\`\`\`python
class ListNode:
    def __init__(self, val: int, nxt=None):
        self.val = val
        self.next = nxt

def reverse_iterative(head: ListNode | None) -> ListNode | None:
    prev, cur = None, head
    while cur:
        nxt = cur.next      # 1. Save next node
        cur.next = prev     # 2. Reverse pointer
        prev = cur          # 3. Advance prev
        cur = nxt           # 4. Advance cur
    return prev

def reverse_recursive(head: ListNode | None) -> ListNode | None:
    if not head or not head.next:
        return head
    new_head = reverse_recursive(head.next)
    head.next.next = head   # Point successor back to head
    head.next = None        # Break old forward link to prevent cycle
    return new_head

def to_list(head: ListNode | None) -> list[int]:
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

h = ListNode(1, ListNode(2, ListNode(3)))
rev = reverse_iterative(h)
print(to_list(rev))                     # [3, 2, 1]
print(to_list(reverse_recursive(rev)))  # [1, 2, 3]
\`\`\`

---

## 4. LRU Cache (\`O(1)\` Get & Put)

Combine a hash map from key to node for expected constant-time lookup with a doubly linked list for constant-time removal and insertion of a known node. Sentinel nodes simplify operations at the ends.

\`\`\`python
class DNode:
    def __init__(self, key: int = 0, val: int = 0):
        self.key = key
        self.val = val
        self.prev: "DNode | None" = None
        self.next: "DNode | None" = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache: dict[int, DNode] = {}
        self.head, self.tail = DNode(), DNode()  # Sentinels: head <-> MRU ... LRU <-> tail
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node: DNode) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev

    def _insert_front(self, node: DNode) -> None:
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        node = self.cache[key]
        self._remove(node)
        self._insert_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if self.cap <= 0:
            return
        if key in self.cache:
            self._remove(self.cache[key])
        node = DNode(key, value)
        self.cache[key] = node
        self._insert_front(node)
        if len(self.cache) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]

lru = LRUCache(2)
lru.put(1, 10)
lru.put(2, 20)
print(lru.get(1))  # 10 (key 1 becomes MRU; key 2 is now LRU)
lru.put(3, 30)     # Evicts key 2
print(lru.get(2))  # -1
print(lru.get(3))  # 30
\`\`\`

---

## 5. Bitwise XOR & Bit Manipulation Tricks

XOR is associative and commutative. Since \`a ^ a == 0\` and \`a ^ 0 == a\`, equal pairs cancel in any order. These examples assume one or two singletons and pairs for all other values. The costs below assume fixed-width integers.

| Trick | Expression | What It Does |
| --- | --- | --- |
| **Cancel duplicates** | \`x ^ x == 0\` | Finds the single non-duplicated number in \`O(n)\` / \`O(1)\` |
| **Lowest set bit** | \`x & -x\` | Isolates the rightmost \`1\`-bit (splits two unique numbers) |
| **Clear lowest set bit** | \`x & (x - 1)\` | Counts set bits (Kernighan's algo) or tests power of 2 |
| **Check \`k\`-th bit** | \`(x >> k) & 1\` | Reads bit \`k\` (\`0\`-indexed) |

\`\`\`python
def single_number(nums: list[int]) -> int:
    acc = 0
    for x in nums:
        acc ^= x
    return acc

def two_single_numbers(nums: list[int]) -> tuple[int, int]:
    xor_all = 0
    for x in nums:
        xor_all ^= x
    # Rightmost set bit where the two unique numbers differ
    diff_bit = xor_all & -xor_all
    a = b = 0
    for x in nums:
        if x & diff_bit:
            a ^= x
        else:
            b ^= x
    return (a, b)

def is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0

print(single_number([4, 1, 2, 1, 2]))            # 4
print(sorted(two_single_numbers([1, 2, 1, 3, 2, 5])))  # [3, 5]
print(is_power_of_two(16), is_power_of_two(18))  # True False
\`\`\`

---

## 6. Complexity Summary

| Structure / Pattern | Time Complexity | Space Complexity |
| --- | --- | --- |
| **Backtracking (Combination Sum)** | \`O(2ⁿ · n)\` worst-case | \`O(n)\` recursion depth |
| **Trie (insert / search / prefix)** | \`O(L)\` per word of length \`L\` | \`O(total chars)\` |
| **Linked List Reversal** | \`O(n)\` | \`O(1)\` iterative / \`O(n)\` recursive |
| **LRU Cache (\`get\` & \`put\`)** | \`O(1)\` expected amortized | \`O(capacity)\` |
| **Bitwise XOR Tricks** | \`O(n)\` | \`O(1)\` |

---

## 7. Check Your Understanding (Interview Q&A)

:::qa Why does \`if i > start and nums[i] == nums[i - 1]: continue\` skip duplicates WITHOUT skipping valid pairs like \`[1, 1]\`?
Because \`i == start\` is allowed — picking the second \`1\` happens at the **next recursion depth** (\`bt(i + 1, ...)\`). The condition \`i > start\` only skips starting a brand-new duplicate branch at the **same recursion level**.
:::

:::qa Why does \`LRUCache\` store \`key\` inside each doubly linked list \`DNode\` in addition to \`value\`?
When the cache exceeds \`capacity\`, you evict \`lru = self.tail.prev\`. To delete that evicted entry from \`self.cache\` in \`O(1)\` time, you need \`lru.key\` directly from the node!
:::

:::qa How does \`diff_bit = xor_all & -xor_all\` separate two unique numbers in \`two_single_numbers\`?
Since the two unique numbers \`a\` and \`b\` are distinct, \`xor_all = a ^ b\` is nonzero and has at least one \`1\`-bit where \`a\` and \`b\` differ. \`xor_all & -xor_all\` isolates the lowest such bit, partitioning the array into two groups—one containing \`a\` and the other \`b\`—while every duplicate pair stays together in the same group and cancels out.
:::`
    },
    {
      id: "dsa-05-dynamic-programming-masterclass",
      order: 5,
      short: "Dynamic Programming Patterns",
      title: "Dynamic Programming from Zero to Mastery: All 6 Core DP Families",
      level: "Senior",
      readMin: 24,
      sources: [
        { label: "LeetCode DP Patterns", url: "https://leetcode.com/discuss/post/5366542/all-leetcode-articles-on-coding-patterns-1uhy/" },
        { label: "LeetCode DP Study Plan", url: "https://leetcode.com/studyplan/" }
      ],
      summary: "Stop guessing DP tables! Master the 4-step DP progression (Brute Recursion → Memoization → Tabulation → 1D Space Optimization) across all 6 core DP families with worked DP table traces and runnable Python code.",
      markdown: `# Dynamic Programming from Zero to Mastery (Six Common Patterns)

> [!NOTE]
> Define what one state means, write its base cases, then describe how smaller states determine it. Memoization stores answers as recursion requests them. Tabulation fills states in dependency order. Check both versions on small inputs before optimizing space.

---

## 1. The 4-Step DP Progression (Brute → Memo → Tabulation → Space-Opt)

Let's walk through **House Robber** (maximum sum of non-adjacent elements) across all four stages on \`nums = [2, 7, 9, 3, 1]\`:

### Stage 1: Brute-Force Recursion — \`O(2ⁿ)\` Time, \`O(n)\` Space
At index \`i\`, either **rob** \`nums[i]\` and jump to \`i + 2\`, or **skip** \`i\` and move to \`i + 1\`.

### Stage 2: Top-Down Memoization — \`O(n)\` Time, \`O(n)\` Space
Add \`@lru_cache(None)\` so each state \`i\` is computed once.

### Stage 3: Bottom-Up Tabulation — \`O(n)\` Time, \`O(n)\` Space
The recursive version solves a suffix starting at i. For the table, let \`dp[i]\` be the best sum through index i. Skip the current house or take it and skip its neighbor. For the sample the prefix answers are 2, 7, 11, 11 and 12. Choosing no houses is allowed.

### Stage 4: \`O(1)\` Space Optimization — \`O(n)\` Time, \`O(1)\` Space
Notice \`dp[i]\` only reads the previous two values (\`prev2\`, \`prev1\`)!

\`\`\`python
from functools import lru_cache

# Stage 1: Brute-Force Recursion O(2^n)
def rob_brute(nums: list[int]) -> int:
    def dfs(i: int) -> int:
        if i >= len(nums):
            return 0
        return max(dfs(i + 1), nums[i] + dfs(i + 2))
    return dfs(0)

# Stage 2: Top-Down Memoization O(n) time, O(n) space
def rob_memo(nums: list[int]) -> int:
    @lru_cache(None)
    def dfs(i: int) -> int:
        if i >= len(nums):
            return 0
        return max(dfs(i + 1), nums[i] + dfs(i + 2))
    return dfs(0)

# Stage 3: Bottom-Up Tabulation O(n) time, O(n) space
def rob_tab(nums: list[int]) -> int:
    if not nums:
        return 0
    if len(nums) == 1:
        return max(0, nums[0])
    dp = [0] * len(nums)
    dp[0], dp[1] = max(0, nums[0]), max(0, nums[0], nums[1])
    for i in range(2, len(nums)):
        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])
    return dp[-1]

# Stage 4: O(1) Space Optimization
def rob_opt(nums: list[int]) -> int:
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1

sample = [2, 7, 9, 3, 1]
print(rob_brute(sample), rob_memo(sample), rob_tab(sample), rob_opt(sample))
# 12 12 12 12
\`\`\`

---

## 2. The 6 Core DP Families

| Family | Typical State | Time / Space | Classic Problems |
| --- | --- | --- | --- |
| **1. 1D Linear** | \`dp[i]\` | \`O(n)\` / \`O(1)\` | House Robber and Decode Ways with rolling state. Word Break generally checks multiple candidate lengths. |
| **2. Knapsack (0/1 & Unbounded)** | \`dp[cap]\` | \`O(n · W)\` / \`O(W)\` | Partition Equal Subset Sum (reverse), Coin Change (forward) |
| **3. Grid Paths** | \`dp[r][c]\` → \`dp[c]\` | \`O(R · C)\` / \`O(C)\` | Unique Paths, Minimum Path Sum, Maximal Square |
| **4. Two-String (LCS / Edit)** | \`dp[i][j]\` | \`O(n · m)\` / \`O(min(n, m))\` | LCS length and edit distance using the shorter string for the row |
| **5. State machine** | Day and trading state | O(n) time and O(1) space for cooldown. Up to k trades typically takes O(nk) time and O(k) rolling space. | Stock cooldown and transaction limits |
| **6. Interval and bitmask** | Interval endpoints or visited subset and endpoint | Interval DP uses O(n³) time and O(n²) space. Held–Karp uses O(n² × 2ⁿ) time and O(n × 2ⁿ) space. | Burst Balloons, Matrix Chain, Traveling Salesman |

---

## 3. Family 2: 0/1 Knapsack vs. Unbounded Knapsack (1D Space Opt)

\`\`\`python
# 0/1 Knapsack: Partition Equal Subset Sum (REVERSE capacity loop!)
def can_partition(nums: list[int]) -> bool:
    # Requires nonnegative integers.
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for x in nums:
        for c in range(target, x - 1, -1):  # Reverse: each item used at most ONCE
            dp[c] = dp[c] or dp[c - x]
    return dp[target]

# Unbounded Knapsack: Coin Change (FORWARD capacity loop!)
def coin_change(coins: list[int], amount: int) -> int:
    # Requires positive coin values and a nonnegative amount.
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for c in range(coin, amount + 1):   # Forward: unlimited copies of coin
            dp[c] = min(dp[c], dp[c - coin] + 1)
    return dp[amount] if dp[amount] != INF else -1

print(can_partition([1, 5, 11, 5]))  # True
print(coin_change([1, 2, 5], 11))    # 3 (5 + 5 + 1)
\`\`\`

---

## 4. Family 3 & 4: Grid Paths & Edit Distance (With DP Table Trace)

### Worked DP Table Trace: Edit Distance (\`w1 = "horse"\`, \`w2 = "ros"\`)

\`dp[i][j]\` = minimum edits to transform \`w1[:i]\` into \`w2[:j]\`:

| \`w1 \\ w2\` | \`""\` | \`"r"\` | \`"ro"\` | \`"ros"\` |
| --- | --- | --- | --- | --- |
| \`""\` | \`0\` | \`1\` | \`2\` | \`3\` |
| \`"h"\` | \`1\` | \`1\` | \`2\` | \`3\` |
| \`"ho"\` | \`2\` | \`2\` | \`1\` | \`2\` |
| \`"hor"\` | \`3\` | \`2\` | \`2\` | \`2\` |
| \`"hors"\` | \`4\` | \`3\` | \`3\` | \`2\` |
| \`"horse"\` | \`5\` | \`4\` | \`4\` | **\`3\`** |

\`\`\`python
from functools import lru_cache

# Family 3: Grid Paths — Minimum Path Sum with 1D space optimization O(C)
def min_path_sum(grid: list[list[int]]) -> int:
    # Nonempty rectangular grid. Move only down or right.
    rows, cols = len(grid), len(grid[0])
    dp = [float("inf")] * cols
    dp[0] = 0
    for r in range(rows):
        dp[0] += grid[r][0]
        for c in range(1, cols):
            dp[c] = grid[r][c] + min(dp[c], dp[c - 1])
    return int(dp[-1])

# Family 4: Two-String — Edit Distance (Top-Down Memoization + Bottom-Up 1D)
def min_edit_distance_memo(w1: str, w2: str) -> int:
    @lru_cache(None)
    def dp(i: int, j: int) -> int:
        if i == len(w1):
            return len(w2) - j  # Insert remaining chars of w2
        if j == len(w2):
            return len(w1) - i  # Delete remaining chars of w1
        if w1[i] == w2[j]:
            return dp(i + 1, j + 1)  # Free match
        return 1 + min(
            dp(i, j + 1),      # Insert
            dp(i + 1, j),      # Delete
            dp(i + 1, j + 1),  # Replace
        )
    return dp(0, 0)

def min_edit_distance_1d(w1: str, w2: str) -> int:
    if len(w2) > len(w1):
        w1, w2 = w2, w1  # Unit-cost edit distance is symmetric.
    m, n = len(w1), len(w2)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev_diag = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            temp = dp[j]
            if w1[i - 1] == w2[j - 1]:
                dp[j] = prev_diag
            else:
                dp[j] = 1 + min(dp[j], dp[j - 1], prev_diag)
            prev_diag = temp
    return dp[n]

print(min_path_sum([[1, 3, 1], [1, 5, 1], [4, 2, 1]]))           # 7
print(min_edit_distance_memo("horse", "ros"), min_edit_distance_1d("horse", "ros"))  # 3 3
\`\`\`

---

## 5. Family 5 & 6: State Machine DP & Interval DP

\`\`\`python
# Family 5: State Machine — Buy & Sell Stock with 1-Day Cooldown O(n) / O(1)
def max_profit_cooldown(prices: list[int]) -> int:
    hold = float("-inf")
    sold = 0     # Just sold today -> must cool down tomorrow
    rest = 0     # Free to buy today
    for p in prices:
        prev_sold = sold
        sold = hold + p
        hold = max(hold, rest - p)
        rest = max(rest, prev_sold)
    return int(max(sold, rest))

# Family 6: Interval DP — Burst Balloons O(n^3)
def max_coins_balloons(nums: list[int]) -> int:
    arr = [1] + nums + [1]
    n = len(arr)
    dp = [[0] * n for _ in range(n)]
    # Iterate by interval length (open interval (l, r))
    for length in range(2, n):
        for l in range(0, n - length):
            r = l + length
            for k in range(l + 1, r):  # k is the LAST balloon popped in (l, r)
                dp[l][r] = max(dp[l][r], dp[l][k] + dp[k][r] + arr[l] * arr[k] * arr[r])
    return dp[0][n - 1]

print(max_profit_cooldown([1, 2, 3, 0, 2]))  # 3
print(max_coins_balloons([3, 1, 5, 8]))      # 167
\`\`\`

> [!TIP]
> **Interval DP Trick:** In *Burst Balloons*, thinking about the **first** balloon to pop breaks subproblem independence because its neighbors become adjacent. Flipping the question to *"which balloon \`k\` is popped **last** in open interval \`(l, r)\`?"* makes left \`(l, k)\` and right \`(k, r)\` completely independent!

---

## 6. Check Your Understanding (Interview Q&A)

:::qa In 1D Knapsack DP, why does iterating capacity backwards give 0/1 Knapsack while iterating forwards gives Unbounded Knapsack?
Iterating **backwards** (\`target → x\`) reads \`dp[c - x]\` from the *previous* item's pass, so item \`x\` can be picked at most **once**. Iterating **forwards** (\`x → target\`) reads \`dp[c - x]\` that may *already* include \`x\` from the current pass, allowing **unlimited** copies (like Coin Change).
:::

:::qa When can a 2D DP table \`dp[i][j]\` be space-optimized to 1D \`dp[j]\`?
Use one row if each update can still access all the old values it needs. For edit distance, save old \`dp[j]\` in \`temp\` before writing. After the update, assign \`prev_diag = temp\` for the next column. The current \`dp[j - 1]\` already belongs to the new row.
:::

:::qa Why should you avoid \`@lru_cache\` on huge recursive depths in Python without care?
Check \`sys.getrecursionlimit()\` for your interpreter. Caching removes repeated work but a long chain of distinct states can still exhaust the stack. An iterative table avoids that risk.
:::`
    }
  ]
});
