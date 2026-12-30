window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "sd-01-request-lifecycle",
    "title": "Request Lifecycle & Networking",
    "goal": "Find the slowest dependency in a request.",
    "refs": [
      3,
      66
    ],
    "intro": "A request enters a gateway, reaches an application and may trigger several downstream calls. A trace places those calls on a timeline.",
    "mechanism": "Add sequential spans. For parallel calls starting together, wait for the last required reply. Count shared time once.",
    "example": "gateway=5\nprofile,orders=30,80\nrender=10\nprint(gateway+max(profile,orders)+render)",
    "trace": "The path takes 95 ms. Halving the profile lookup saves nothing because orders still finish last.",
    "advanced": "Averages hide tail delays. As fan-out increases, one slow service can hold up the whole response. Measure end-to-end percentiles on real traces instead of adding component percentiles.",
    "task": "Sum a sequence of stages. Each is a list of concurrent durations. Empty stages cost zero.",
    "starter": "def critical(stages):\n    pass",
    "hint": "Find the maximum of each stage.",
    "answer": "def critical(stages):\n    return sum(max(s,default=0) for s in stages)",
    "tests": "critical([]) == 0\ncritical([[5],[30,80],[10]]) == 95\ncritical([[],[3,4]]) == 4",
    "question": "Profile (30 ms) and orders (80 ms) run in parallel before rendering waits for both. Which change saves the most time?",
    "options": [
      "Halve orders time",
      "Halve profile time",
      "Remove a zero-duration span"
    ],
    "why": "The slower branch takes 80 ms. Halving it brings the wait down to max(30, 40) = 40 ms. Halving the profile time leaves the wait at 80 ms.",
    "stretch": "Allow orders to time out after 50 ms. What would the user see?"
  },
  {
    "id": "sd-02-load-balancing-caching",
    "title": "Load Balancing & Caching",
    "goal": "Estimate origin load when cached requests bypass servers.",
    "refs": [
      3,
      67
    ],
    "intro": "A load balancer distributes requests across backends. A cache can answer a repeated question without reaching them. The hit rate is the fraction served from cache.",
    "mechanism": "Multiply incoming traffic by the miss fraction. Divide by healthy replicas for an ideal even split. Test what happens during cache expiry.",
    "example": "for hit in [0.95,0.5,0]:\n    print(round(2000*(1-hit)/4,2))",
    "trace": "Each server goes from 25 requests per second to 500 when the cache is cold.",
    "advanced": "Uneven key popularity and slow connections can defeat round robin. Compare least-loaded routing with locality. Serving stale data during refresh requires a freshness policy.",
    "task": "Return mean requests per healthy server for a hit fraction from 0 to 1 and positive server count.",
    "starter": "def load(rate,hit,n):\n    pass",
    "hint": "Miss fraction is one minus hit fraction.",
    "answer": "def load(rate,hit,n):\n    return rate*(1-hit)/n",
    "tests": "abs(load(100,0.5,2) - (25.0)) < 1e-6\nload(90,1,3) == 0\nload(60,0,3) == 20",
    "question": "What reduces simultaneous refreshes of one expired key?",
    "options": [
      "Coalescing requests for that key",
      "Identical retries from every client",
      "Shorter synchronized expiries"
    ],
    "why": "One refresh can supply several waiting readers.",
    "stretch": "Compute required capacity after one server fails during a cold start."
  },
  {
    "id": "sd-03-queues-outbox-reliability",
    "title": "Queues, Outbox & Reliability",
    "goal": "Close the gap between a database update and a message.",
    "refs": [
      33,
      3
    ],
    "intro": "An order is saved but the process stops before publishing its event. A queue cannot deliver an event that was never sent.",
    "mechanism": "Write the order and an outbox record in one transaction. A relay publishes pending records. If it crashes after publishing but before marking delivery, consumers can see duplicates.",
    "example": "ids=['o1','o1','o2']\nprint(len(ids),len(set(ids)))",
    "trace": "Three deliveries carry two logical events. Counting deliveries as orders would overstate demand.",
    "advanced": "In production, record the consumed ID and local side effect together. For an external effect, coordinate a stable idempotency key with the destination. Bound retries and inspect persistent failures.",
    "task": "Return the first payload for each event ID in arrival order from (id,payload) pairs.",
    "starter": "def consume(events):\n    pass",
    "hint": "Track IDs separately from the output.",
    "answer": "def consume(events):\n    seen=set()\n    out=[]\n    for k,v in events:\n        if k not in seen:\n            seen.add(k)\n            out.append(v)\n    return out",
    "tests": "consume([]) == []\nconsume([(1,'a'),(1,'b')]) == ['a']\nconsume([(2,'x'),(1,'x')]) == ['x','x']",
    "question": "What must commit with the order?",
    "options": [
      "Its outbox entry",
      "A future subscriber’s response",
      "The next deployment"
    ],
    "why": "The atomic write ensures the intent to publish survives.",
    "stretch": "Trace two crashes, one before publishing and one before recording the acknowledgment."
  },
  {
    "id": "sd-04-distributed-consensus-cap",
    "title": "CAP, Consistency & Consensus",
    "goal": "Reason about progress during a network partition.",
    "refs": [
      24,
      67
    ],
    "intro": "A partition separates live nodes that cannot communicate. Two groups may both receive requests. Returning a stale answer can violate the promise that reads reflect completed writes.",
    "mechanism": "Majority-based consensus requires more than half the fixed membership for a decision. Any two such groups intersect. Protocol rules govern how replicas preserve decisions across leadership changes.",
    "example": "for n in [3,4,5]:\n    print(n,n//2+1)",
    "trace": "Three nodes require two votes, four require three and five require three. Moving from three to four does not increase failure tolerance.",
    "advanced": "During a partition, guaranteeing linearizable reads and writes may require withholding service from some clients. A majority count alone cannot guarantee a correct consensus protocol. Terms, log rules and safe membership changes matter.",
    "task": "Return the number of unavailable nodes a simple majority can tolerate for positive n.",
    "starter": "def tolerance(n):\n    pass",
    "hint": "Subtract the required majority.",
    "answer": "def tolerance(n):\n    return n-(n//2+1)",
    "tests": "tolerance(1) == 0\ntolerance(4) == 1\ntolerance(5) == 2",
    "question": "In a 3–2 split of five, which side can collect a majority?",
    "options": [
      "The three-node side only",
      "Both groups",
      "The two-node side only"
    ],
    "why": "A majority needs three distinct votes.",
    "stretch": "Explain why a reachable minority may decline writes despite healthy hardware."
  },
  {
    "id": "sd-05-real-world-case-studies",
    "title": "System Design Case Studies",
    "goal": "Size a feed using explicit assumptions.",
    "refs": [
      67,
      3
    ],
    "intro": "A feed stores posts and shows them to followers. You can prepare a copy for each follower on write or gather recent posts when a reader visits.",
    "mechanism": "Estimate the delivery rate by multiplying posts per second by recipients per post. Check the average and the largest account separately.",
    "example": "rates=[(100,50),(1,100000)]\nprint([posts*followers for posts,followers in rates])",
    "trace": "One high-fan-out account creates twenty times the delivery work of the other group.",
    "advanced": "A hybrid feed can merge high-fan-out accounts at read time with precomputed timelines. Deduplicate post IDs and check visibility after unfollows or deletions.",
    "task": "Sum expected deliveries per second across (post rate, follower count) groups.",
    "starter": "def deliveries(groups):\n    pass",
    "hint": "Compute the product for each group.",
    "answer": "def deliveries(groups):\n    return sum(r*f for r,f in groups)",
    "tests": "deliveries([]) == 0\ndeliveries([(2,10),(3,5)]) == 35\ndeliveries([(1,0)]) == 0",
    "question": "Which signal challenges a write-time fan-out design?",
    "options": [
      "A few accounts with millions of followers",
      "Short post titles",
      "A smaller font"
    ],
    "why": "A single post creates a very large burst of writes.",
    "stretch": "Compare the two choices when most followers are inactive."
  },
  {
    "id": "sd-case-06-notification-system",
    "title": "Design: Notification System",
    "goal": "Design notification retries that respect preferences.",
    "refs": [
      67,
      35
    ],
    "intro": "An event can generate email, push or in-app notifications. A delivery is identified by the event, recipient and channel. Each may have a different consent setting.",
    "mechanism": "Check current preferences before sending, including on retry. Suppress previously delivered combinations while allowing separate channels.",
    "example": "sent={('e1','a','email')}\nfor channel in ['push','email']:\n    print(channel,('e1','a',channel) in sent)",
    "trace": "Email has been sent. Push remains a distinct decision even for the same event and person.",
    "advanced": "A provider timeout leaves delivery uncertain. Reconcile using provider IDs, back off on transient errors and avoid repeating permanent failures. Track the time to confirmed delivery.",
    "task": "For one user and event return sorted unique requested channels that are allowed and absent from sent.",
    "starter": "def pending(requested,allowed,sent):\n    pass",
    "hint": "Intersect preferences and remove delivered channels.",
    "answer": "def pending(requested,allowed,sent):\n    return sorted((set(requested)&set(allowed))-set(sent))",
    "tests": "pending(['p','e'],['p','e'],['p']) == ['e']\npending(['x'],[],[]) == []\npending(['p','p'],['p'],[]) == ['p']",
    "question": "What should a delayed marketing retry check?",
    "options": [
      "Current opt-in for that channel",
      "Only the original queue time",
      "The number of template colors"
    ],
    "why": "A user may withdraw consent while an item waits.",
    "stretch": "Draw states for pending, accepted by provider and confirmed delivery."
  },
  {
    "id": "sd-case-07-file-storage",
    "title": "Design: Cloud Storage (Dropbox)",
    "goal": "Synchronize a file by comparing chunk manifests.",
    "refs": [
      67,
      6
    ],
    "intro": "A file can be represented by an ordered list of chunk IDs. The manifest preserves order even if several positions reuse the same stored bytes.",
    "mechanism": "For a new revision, upload missing chunks, verify availability, then publish the manifest. Keep the prior version until the change succeeds.",
    "example": "old=['a','b','c']\nnew=['a','d','c','d']\nprint(set(new)-set(old))",
    "trace": "Only d is new. It appears twice in the file but needs one upload within this authorized storage scope.",
    "advanced": "A concurrent edit can replace the same revision. Use a version check when publishing and preserve conflicts for resolution. Delay cleanup while retained revisions still reference chunks.",
    "task": "Return sorted unique missing IDs for a manifest and a set of available IDs.",
    "starter": "def uploads(manifest,available):\n    pass",
    "hint": "Subtract available IDs from the unique manifest entries.",
    "answer": "def uploads(manifest,available):\n    return sorted(set(manifest)-set(available))",
    "tests": "uploads([],set()) == []\nuploads(['b','a','b'],set()) == ['a','b']\nuploads(['x'],{'x'}) == []",
    "question": "Which structure restores the file’s exact order?",
    "options": [
      "The ordered manifest including duplicates",
      "The unique ID set",
      "The total chunk count"
    ],
    "why": "Repeated chunks can occupy multiple positions.",
    "stretch": "Show how insertion at the beginning affects fixed-size boundaries."
  },
  {
    "id": "sd-case-08-ai-agent-platform",
    "title": "Design: Production AI Agent Platform",
    "goal": "Budget model and tool calls for a production agent.",
    "refs": [
      39,
      13,
      61
    ],
    "intro": "An agent platform accepts a task, records state and asks a model what to do next. Each model turn and external action consumes resources.",
    "mechanism": "Before dispatch, reserve the estimated cost against a per-run allowance. Pause before a step that exceeds the remaining allowance. Reconcile estimates with actual usage.",
    "example": "budget=10\nfor cost in [3,4,5]:\n    if cost>budget: break\n    budget-=cost\n    print(budget)",
    "trace": "Two steps run. The last needs five units and only three remain.",
    "advanced": "Use atomic reservations, explicit permissions and durable checkpoints. A retry should preserve run identity while recording a distinct attempt. Correlate traces with model and tool versions.",
    "task": "Return the number of consecutive nonnegative costs that fit before the first unaffordable step.",
    "starter": "def afford(costs,budget):\n    pass",
    "hint": "Do not skip an expensive step to reach a later cheap one.",
    "answer": "def afford(costs,budget):\n    for i,c in enumerate(costs):\n        if c>budget: return i\n        budget-=c\n    return len(costs)",
    "tests": "afford([],1) == 0\nafford([3,4,5],10) == 2\nafford([2,3],5) == 2\nafford([9,1],1) == 0",
    "question": "How can two parallel calls exceed a shared limit?",
    "options": [
      "Both read the same unused budget before reserving",
      "One atomic reservation rejects the second",
      "A deadline stops all calls"
    ],
    "why": "Each independent check can assume the other has spent nothing.",
    "stretch": "Design a recovery rule for a timed-out call whose final usage is unknown."
  }
]);
