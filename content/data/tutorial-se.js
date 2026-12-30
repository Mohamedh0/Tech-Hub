window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "se-01-sdlc-requirements-agile",
    "title": "SDLC, Agile & Architecture",
    "goal": "Turn a vague request into an acceptance test.",
    "refs": [
      4,
      14,
      26
    ],
    "intro": "The software development life cycle covers understanding a need, designing a solution, building it, testing it and maintaining it after release. Agile teams repeat those activities in small increments so users can correct assumptions early. A librarian says the search page is slow. Ask who is waiting, what they type and when the wait starts and ends. A functional requirement says what search returns. A quality requirement specifies how well it must work.",
    "mechanism": "Agree on a workload, a device, an observation period and an observable threshold. Deliver one searchable collection, measure it and review it with the librarian. Each short iteration still needs design, tests, deployment and feedback.",
    "example": "times = [140,180,120,150,210]\nprint(sum(times)/len(times))\nprint(sum(t<=200 for t in times)/len(times))",
    "trace": "The mean is 160 ms, yet one in five samples exceeds 200 ms. A target of 90% within 200 ms fails. Changing the statistic changes the decision.",
    "advanced": "A cached response improves latency but may show an unavailable book. Capture the freshness limit alongside the speed target. Record the decision and the evidence that would justify revisiting it.",
    "task": "Return True if at least 90% of measured times are at or below limit. Fail an empty run.",
    "starter": "def accept(times, limit):\n    pass",
    "hint": "Compare integer counts by cross multiplication.",
    "answer": "def accept(times, limit):\n    return bool(times) and 10*sum(t<=limit for t in times)>=9*len(times)",
    "tests": "accept([],5) == False\naccept([2]*9+[3],2) == True\naccept([1,1,3],2) == False",
    "question": "Which requirement can a tester evaluate directly?",
    "options": [
      "Under the agreed load 99% of searches finish within 400 ms",
      "Search feels smooth",
      "Use a faster database"
    ],
    "why": "A measurable outcome lets the team compare different designs.",
    "stretch": "Write a second test for a deleted book that still appears in a cached result."
  },
  {
    "id": "se-02-solid-design-patterns",
    "title": "SOLID & Design Patterns",
    "goal": "Separate a stable rule from a changing policy.",
    "refs": [
      4,
      27,
      28
    ],
    "intro": "A basket calculates a subtotal. A pricing rule applies a discount. Sending an invoice is another responsibility. When a promotion changes, the mail sender should need no edits.",
    "mechanism": "Pass a callable that turns a subtotal into an amount due. This is the strategy pattern. The basket depends on a small contract. A substitute must preserve the contract, including rounding and handling zero. This connects three SOLID ideas. Single responsibility separates changes to pricing and email. Open–closed design lets another pricing policy plug in. Dependency inversion lets checkout rely on the pricing contract instead of a particular promotion.",
    "example": "def checkout(items, price):\n    return price(sum(items))\nprint(checkout([300,200],lambda n:n))\nprint(checkout([300,200],lambda n:max(0,n-100)))",
    "trace": "The same basket costs 500 or 400 cents depending on the rule. Replace the items with [40] and see why a lower bound matters.",
    "advanced": "An interface can hide a violation of substitutability. A policy that charges a card during a quote changes what callers can safely do. Define allowed effects. Introduce a new boundary when responsibilities change independently.",
    "task": "Apply a discount callable once to the subtotal in cents. It returns the discount amount. Clamp the final bill between zero and subtotal for nonnegative items.",
    "starter": "def bill(items, discount):\n    pass",
    "hint": "Subtract the proposed discount and bound both ends.",
    "answer": "def bill(items, discount):\n    s=sum(items)\n    return min(s,max(0,s-discount(s)))",
    "tests": "bill([10,20],lambda n:n//3) == 20\nbill([5],lambda n:9) == 0\nbill([10],lambda n:-4) == 10",
    "question": "What lets a new policy fit without editing the basket?",
    "options": [
      "An agreed callable contract",
      "A switch for every policy in checkout",
      "One shared mutable basket"
    ],
    "why": "The caller can use any implementation that honors the same behavior.",
    "stretch": "Design a test for a policy that mutates the items list. Which argument in this design avoids that risk?"
  },
  {
    "id": "se-03-testing-cicd-devops",
    "title": "Testing, CI/CD & Git",
    "goal": "Design release gates that catch different kinds of failures.",
    "refs": [
      4,
      29
    ],
    "intro": "Two branches pass their own tests. After merging, the checkout API sends cents while the payment service expects dollars. The missing test was at the boundary.",
    "mechanism": "A unit test isolates arithmetic. An integration test sends a realistic payload through the adapter. A smoke test checks one critical path after deployment. Run the cheap checks early and identify the exact commit and artifact tested. In Git a commit records a snapshot and a branch points to a line of work. Continuous integration checks changes together frequently. Continuous delivery keeps tested changes ready for release.",
    "example": "runs = {'unit':'pass','integration':'skipped','smoke':'pass'}\nprint(all(v!='fail' for v in runs.values()))\nprint(all(runs.get(k)=='pass' for k in ['unit','integration']))",
    "trace": "No failure was recorded, yet a required check never ran. An explicit list of required successes rejects that build.",
    "advanced": "Build once and promote the same artifact through environments. A canary exposes a small group first. Comparing errors against a baseline can stop rollout, but an incompatible schema change can still prevent rollback.",
    "task": "Return true only if the required list is nonempty and every required name maps to 'pass' in results. Ignore optional checks.",
    "starter": "def promote(required, results):\n    pass",
    "hint": "Use get for missing entries.",
    "answer": "def promote(required, results):\n    return bool(required) and all(results.get(k)=='pass' for k in required)",
    "tests": "promote([],{}) == False\npromote(['a'],{'a':'pass','b':'fail'}) == True\npromote(['a','b'],{'a':'pass'}) == False\npromote(['a'],{'a':'skipped'}) == False",
    "question": "Which test best catches incompatible JSON field names across services?",
    "options": [
      "An integration test through the adapter",
      "A subtotal unit test",
      "A formatter"
    ],
    "why": "The adapter sees both the incoming field and the consumer expectation.",
    "stretch": "Plan a column rename that allows both old and new application versions during a rolling deployment."
  },
  {
    "id": "se-04-backend-security-observability",
    "title": "Backend, Security & Observability",
    "goal": "Check permissions per resource and record useful outcomes.",
    "refs": [
      4,
      35,
      36
    ],
    "intro": "Signing in establishes identity. Permission to read an invoice depends on which invoice the caller requested. The server must decide on every request, including calls from outside the normal screen.",
    "mechanism": "Read identity from a verified session. Look up the resource in the allowed tenant and check the action. Keep logs useful with an opaque request ID, outcome and elapsed time. Avoid storing invoice contents or credentials.",
    "example": "events = [('r1',200,40),('r2',403,8),('r3',500,620)]\nprint([rid for rid,status,ms in events if status>=500])\nprint(sum(status==403 for rid,status,ms in events))",
    "trace": "One server failure needs investigation. One access denial may be expected. Combining them into a single error count hides that difference.",
    "advanced": "Trace IDs connect service calls. Distinct user IDs make expensive metric labels. Use bounded status categories for metrics and restrict access to detailed logs. A permission cache needs an explicit revocation strategy.",
    "task": "Given trusted nonempty actor and owner IDs or None, permit reading only for the owner within the same tenant. Missing values must deny access.",
    "starter": "def can_read(actor, owner, tenant, resource_tenant):\n    pass",
    "hint": "Two missing IDs compare equal. Require presence first.",
    "answer": "def can_read(actor, owner, tenant, resource_tenant):\n    return bool(actor and tenant and actor==owner and tenant==resource_tenant)",
    "tests": "can_read('a','a','t','t') == True\ncan_read('a','b','t','t') == False\ncan_read('a','a','x','t') == False\ncan_read(None,None,'t','t') == False",
    "question": "Where is the final permission decision enforced?",
    "options": [
      "At the server handling the operation",
      "Only in the navigation menu",
      "In a success log"
    ],
    "why": "The server controls access to the resource and can check current permissions.",
    "stretch": "Write a test for an owner whose membership was revoked after login."
  },
  {
    "id": "se-ddd-01-architecture-ddd",
    "title": "DDD, Monolith vs Microservices",
    "goal": "Choose a consistency boundary before splitting services.",
    "refs": [
      4,
      27,
      28
    ],
    "intro": "A product means a description and price to the catalog team. To a warehouse it means a stock keeping unit and a quantity. Domain-driven design lets each bounded context define the words it needs.",
    "mechanism": "Inside inventory, reserve stock only when enough remains. Treat the stock record as the authority for this invariant. Other modules ask it to reserve units instead of adjusting its count directly.",
    "example": "stock = 5\nrequests = [4,3]\nfor units in requests:\n    accepted = units<=stock\n    if accepted:\n        stock -= units\n    print(accepted,stock)",
    "trace": "The first reservation leaves one. The second sees that new state and fails. Two simultaneous readers could both have seen five.",
    "advanced": "A modular monolith can keep a conditional database update inside a transaction. A separate service introduces network failures and independent deployment. Use a reservation identity so retries cannot decrement twice. Publish durable outcomes to other contexts.",
    "task": "For sequential (id,units) requests, process only the first occurrence of each ID. Ignore nonpositive quantities and requests exceeding stock. Return remaining stock.",
    "starter": "def remaining(stock, requests):\n    pass",
    "hint": "Record even a declined ID before checking the amount.",
    "answer": "def remaining(stock, requests):\n    seen=set()\n    for key,n in requests:\n        if key in seen: continue\n        seen.add(key)\n        if 0<n<=stock: stock-=n\n    return stock",
    "tests": "remaining(5,[('x',2),('x',2)]) == 3\nremaining(3,[('x',4),('x',1)]) == 3\nremaining(4,[('a',-1),('b',4)]) == 0",
    "question": "Which rule belongs inside inventory?",
    "options": [
      "Stock cannot go below zero",
      "Choose a product photo",
      "Translate a marketing description"
    ],
    "why": "The authority over stock must enforce the rule as it changes the count.",
    "stretch": "Sketch the recovery path if payment fails after a reservation succeeds."
  },
  {
    "id": "se-api-01-rest-graphql-grpc",
    "title": "API Design: REST, GraphQL & gRPC",
    "goal": "Compare API contracts through retry behavior.",
    "refs": [
      36,
      4
    ],
    "intro": "An API is a contract for how one program can ask another for data or an action. A request carries the input, and a response reports the outcome. A client loses the response to a request that adds one seat. Retrying could add a second seat. Sending the desired final count to a known resource gives a clearer retry contract.",
    "mechanism": "HTTP PUT can replace a resource representation. A GraphQL mutation can expose an explicit setSeats operation. A gRPC method can describe that operation in a typed service definition. The transport alone cannot make business effects safe to repeat.",
    "example": "seats = 2\nfor attempt in range(2):\n    seats += 1\nprint(seats)\nfor attempt in range(2):\n    seats = 3\nprint(seats)",
    "trace": "Repeating the increment reaches four. Repeating an assignment leaves three. Idempotency concerns intended effects even if responses or logs differ.",
    "advanced": "A stale client can still overwrite another edit. A version precondition such as If-Match can reject stale requests. For creation with retry keys, store the result atomically and reject reuse with a different payload.",
    "task": "Given current quantity and version, apply a nonnegative replacement only when expected equals version. Return (quantity,version) with version increased once on success, unchanged on rejection.",
    "starter": "def replace(q, version, expected, new):\n    pass",
    "hint": "Guard the version and value before returning the new pair.",
    "answer": "def replace(q, version, expected, new):\n    if expected!=version or new<0: return q,version\n    return new,version+1",
    "tests": "replace(2,4,4,3) == (3,5)\nreplace(3,5,4,3) == (3,5)\nreplace(2,4,4,-1) == (2,4)",
    "question": "A timeout follows a successful seat increment. What is safe to assume?",
    "options": [
      "The outcome is uncertain to the client",
      "The server rolled back",
      "A retry cannot change state"
    ],
    "why": "A lost reply and a lost request look similar to the caller.",
    "stretch": "Compare fetching ten orders and their items over REST and GraphQL. Count database queries as well as network calls."
  }
]);
