window.SoftwareLessons = [
  {
    "id": "swe-01",
    "title": "What is Software Engineering & SDLC?",
    "goal": "Understand how engineering discipline and the SDLC turn ideas into reliable software.",
    "intro": "Software engineering applies systematic, disciplined, and quantifiable practices to design, build, test, and maintain software systems over time. Unlike ad-hoc coding, it manages complexity, budgets, teams, and change through the Software Development Life Cycle (SDLC): planning, requirements, design, implementation, testing, deployment, and maintenance. Fixing a defect during maintenance often costs far more than catching it during planning or requirements.",
    "example": "phases = [\"plan\", \"design\", \"build\", \"test\", \"deploy\", \"maintain\"]\ndays = [3, 5, 12, 6, 2, 10]\ntotal_days = sum(days)\nprint(len(phases), total_days)",
    "lineNotes": [
      "List the six core phases in a simple SDLC schedule.",
      "Store the planned duration in days for each phase.",
      "Sum all phase durations to find the total schedule length.",
      "Print the number of phases (6) and total days (38)."
    ],
    "trace": "The phases list holds six strings and days holds six matching durations. Calling sum(days) adds 3 + 5 + 12 + 6 + 2 + 10 to produce 38, and print displays 6 38.",
    "practice": {
      "prompt": "A defect costs 2 hours to fix in requirements, 5x that in testing, and 3x the testing cost in production. How many hours does it take to fix in production?",
      "result": 30,
      "solution": "Testing cost is 2 * 5 = 10 hours. Production cost is 10 * 3 = 30 hours."
    },
    "task": "Write sdlc_total_days(phase_days) to return the total number of days across a list of SDLC phase durations.",
    "starter": "def sdlc_total_days(phase_days):\n    pass",
    "hint": "Use Python's built-in sum() function on the phase_days list.",
    "answer": "def sdlc_total_days(phase_days):\n    return sum(phase_days)",
    "tests": "sdlc_total_days([3, 5, 12, 6, 2, 10]) == 38\nsdlc_total_days([1, 2, 3]) == 6\nsdlc_total_days([]) == 0",
    "question": "Why does software engineering emphasize catching defects early in the SDLC?",
    "options": [
      "Early defects are much cheaper and simpler to fix than defects found after release",
      "Early phases never require testing or documentation",
      "Coding cannot begin until maintenance is finished"
    ],
    "why": "Once a flaw propagates into architecture, code, and deployed systems, fixing it requires rework across multiple artifacts.",
    "stretch": "Map a personal or class app project onto all six SDLC phases and estimate what percentage of time each phase actually took."
  },
  {
    "id": "swe-02",
    "title": "Classic SDLC Models (Waterfall, Iterative & V-Model)",
    "goal": "Compare sequential Waterfall, repeating Iterative cycles, and verification-paired V-Model.",
    "intro": "Classic process models organize SDLC phases into predictable structures. Waterfall flows strictly downward from requirements to deployment, working best when requirements are stable and well-understood. Iterative development repeats shorter design-build-test cycles to refine the product over time. The V-Model bends Waterfall into a V shape, pairing each development phase on the left with a matching verification test level on the right.",
    "example": "v_pairs = [(\"requirements\", \"acceptance\"), (\"architecture\", \"system\"), (\"module\", \"integration\"), (\"code\", \"unit\")]\nfor dev_phase, test_phase in v_pairs:\n    label = dev_phase + \" <-> \" + test_phase\n    print(label)",
    "lineNotes": [
      "Pair each V-Model development phase on the left with its matching test level on the right.",
      "Loop over every (development, test) tuple in the list.",
      "Format a readable mapping string connecting the two phases.",
      "Print each paired verification link."
    ],
    "trace": "The loop unpacks four tuples in order, joining each development phase with its corresponding test level and printing four lines from requirements <-> acceptance down to code <-> unit.",
    "practice": {
      "prompt": "An iterative project runs 4 iterations, each taking 3 weeks, plus 2 weeks for final deployment. How many weeks does the project take in total?",
      "result": 14,
      "solution": "Multiply 4 iterations by 3 weeks to get 12 weeks, then add 2 deployment weeks for 14 weeks."
    },
    "task": "Write v_model_test(phase) that maps 'requirements' to 'acceptance', 'architecture' to 'system', 'module' to 'integration', 'code' to 'unit', and any other input to 'unknown'.",
    "starter": "def v_model_test(phase):\n    pass",
    "hint": "Store the four pairs in a dictionary and use .get(phase, 'unknown').",
    "answer": "def v_model_test(phase):\n    pairs = {'requirements': 'acceptance', 'architecture': 'system', 'module': 'integration', 'code': 'unit'}\n    return pairs.get(phase, 'unknown')",
    "tests": "v_model_test('requirements') == 'acceptance'\nv_model_test('code') == 'unit'\nv_model_test('architecture') == 'system'\nv_model_test('other') == 'unknown'",
    "question": "When is the Waterfall model most appropriate?",
    "options": [
      "When requirements are clear, stable, and unlikely to change mid-project",
      "When stakeholders are unsure what product they want and need weekly pivots",
      "When the team wants to skip requirements analysis and start coding immediately"
    ],
    "why": "Waterfall relies on signing off each stage before moving forward, making late requirement changes expensive.",
    "stretch": "Draw the V-Model for a medical device firmware update and explain why regulators favor explicit left-to-right test traceability."
  },
  {
    "id": "swe-03",
    "title": "Risk-Driven & Evolutionary Models (Incremental, RAD & Spiral)",
    "goal": "Evaluate how Incremental delivery, RAD prototyping, and Boehm's Spiral model handle risk and speed.",
    "intro": "When requirements evolve or technical risks are high, rigid sequential models struggle. Incremental delivery builds and ships the system in usable slices so each increment adds working features. Rapid Application Development (RAD) emphasizes fast prototypes, reusable components, and tight user feedback to compress schedules. Boehm's Spiral model combines iterative prototyping with explicit risk analysis in every loop: set objectives, resolve risks, develop and verify, and plan the next cycle.",
    "example": "increments = [25, 30, 20, 25]\ndelivered = 0\nfor size in increments:\n    delivered += size\n    print(delivered)",
    "lineNotes": [
      "Represent four incremental releases as percentages of total scope.",
      "Initialize the cumulative delivered percentage to zero.",
      "Iterate through each release increment in order.",
      "Add the current increment to the cumulative delivered total.",
      "Print the running delivery progress: 25, 55, 75, and 100."
    ],
    "trace": "Starting from delivered = 0, each loop step adds the next slice size and prints the cumulative total: 25, 55, 75, and finally 100.",
    "practice": {
      "prompt": "A Spiral project completes 3 cycles. Each cycle evaluates 4 risks and mitigates 75% of them. How many total risks are mitigated across all 3 cycles?",
      "result": 9,
      "solution": "Each cycle mitigates 4 * 0.75 = 3 risks. Across 3 cycles, 3 * 3 = 9 risks are mitigated."
    },
    "task": "Write cumulative_scope(increments) that returns a list of running totals after each increment is delivered.",
    "starter": "def cumulative_scope(increments):\n    pass",
    "hint": "Maintain a running total variable and append it to a result list inside a for loop.",
    "answer": "def cumulative_scope(increments):\n    total = 0\n    result = []\n    for item in increments:\n        total += item\n        result.append(total)\n    return result",
    "tests": "cumulative_scope([25, 30, 20, 25]) == [25, 55, 75, 100]\ncumulative_scope([10, 10]) == [10, 20]\ncumulative_scope([]) == []",
    "question": "What distinguishes the Spiral model from a simple Iterative model?",
    "options": [
      "Explicit risk analysis and mitigation are built into every cycle",
      "It eliminates all prototyping to save time",
      "It forbids delivering software until the final year"
    ],
    "why": "Barry Boehm designed the Spiral model specifically to surface and neutralize high-impact technical and schedule risks early.",
    "stretch": "Compare how RAD and Spiral would each approach building a brand-new autonomous drone controller versus an internal HR dashboard."
  },
  {
    "id": "swe-04",
    "title": "Agile, Scrum, Kanban & Extreme Programming (XP)",
    "goal": "Apply Agile principles and distinguish Scrum sprints, Kanban WIP limits, and XP engineering practices.",
    "intro": "Agile prioritizes working software, customer collaboration, and responding to change over rigid plans. Scrum organizes work into fixed-length sprints with defined roles (Product Owner, Scrum Master, Developers), a prioritized backlog, daily stand-ups, sprint reviews, and retrospectives. Kanban visualizes flow on a board and caps Work In Progress (WIP) to prevent bottlenecks. Extreme Programming (XP) strengthens technical quality through pair programming, test-driven development (TDD), continuous integration, and small releases.",
    "example": "completed_points = [18, 22, 20, 24]\navg_velocity = sum(completed_points) / len(completed_points)\nremaining_points = 63\nprint(avg_velocity, remaining_points / avg_velocity)",
    "lineNotes": [
      "Record story points completed across the last four Scrum sprints.",
      "Compute the team's average sprint velocity (21.0 points per sprint).",
      "Store the remaining story points left in the product backlog.",
      "Print the average velocity and estimated sprints remaining (3.0)."
    ],
    "trace": "The four sprint totals sum to 84, so avg_velocity is 84 / 4 = 21.0. Dividing 63 remaining points by 21.0 estimates 3.0 sprints left.",
    "practice": {
      "prompt": "A Scrum team completes 16, 20, and 24 story points in three sprints. At that average velocity, how many sprints are needed to finish 100 remaining story points?",
      "result": 5,
      "solution": "Average velocity is (16 + 20 + 24) / 3 = 20 points per sprint. 100 / 20 = 5 sprints."
    },
    "task": "Write can_pull_card(in_progress, wip_limit) that returns True if a Kanban column has room for one more card (in_progress < wip_limit), and False otherwise.",
    "starter": "def can_pull_card(in_progress, wip_limit):\n    pass",
    "hint": "Compare in_progress with wip_limit using the strictly less-than operator <.",
    "answer": "def can_pull_card(in_progress, wip_limit):\n    return in_progress < wip_limit",
    "tests": "can_pull_card(2, 3) == True\ncan_pull_card(3, 3) == False\ncan_pull_card(4, 3) == False",
    "question": "Why does Kanban enforce a Work In Progress (WIP) limit on board columns?",
    "options": [
      "To expose bottlenecks early and reduce context switching so items finish faster",
      "To ensure developers always start as many tasks simultaneously as possible",
      "To replace code reviews with longer sprint planning meetings"
    ],
    "why": "Capping WIP forces the team to finish started work and unblock bottlenecks instead of piling up half-done tasks.",
    "stretch": "Explain how a team can combine Scrum's sprint cadence with Kanban's WIP limits and XP's TDD and pair programming."
  },
  {
    "id": "swe-05",
    "title": "Functional vs. Non-Functional Requirements",
    "goal": "Distinguish what a system must do from the quality attributes it must satisfy.",
    "intro": "Requirements describe what stakeholders need from a software system. Functional requirements specify concrete behaviors, inputs, calculations, and outputs—what the system does, such as resetting a password via email. Non-functional requirements (NFRs), also called quality attributes, specify how well the system performs: latency, throughput, availability, security, usability, and maintainability. Measurable NFRs let teams verify compliance objectively.",
    "example": "latencies_ms = [120, 185, 140, 210, 160]\nbudget_ms = 200\nviolations = [ms for ms in latencies_ms if ms > budget_ms]\nprint(len(violations), violations)",
    "lineNotes": [
      "Store five measured API response times in milliseconds.",
      "Define the non-functional latency requirement threshold of 200 ms.",
      "Filter for any measurements that exceed the 200 ms budget.",
      "Print the violation count (1) and the offending value ([210])."
    ],
    "trace": "The list comprehension checks each latency against 200. Only 210 exceeds the budget, so violations is [210] and print outputs 1 [210].",
    "practice": {
      "prompt": "A service promises 99.9% availability over a 1000-hour window. What is the maximum allowed downtime in hours?",
      "result": 1,
      "solution": "Downtime allowance is (1 - 0.999) * 1000 = 0.001 * 1000 = 1 hour."
    },
    "task": "Write meets_latency_sla(latencies, limit_ms) that returns True if every latency in latencies is less than or equal to limit_ms, and False otherwise.",
    "starter": "def meets_latency_sla(latencies, limit_ms):\n    pass",
    "hint": "Use all(ms <= limit_ms for ms in latencies).",
    "answer": "def meets_latency_sla(latencies, limit_ms):\n    return all(ms <= limit_ms for ms in latencies)",
    "tests": "meets_latency_sla([120, 180, 200], 200) == True\nmeets_latency_sla([120, 205, 190], 200) == False\nmeets_latency_sla([], 200) == True",
    "question": "Which of the following is a measurable non-functional requirement?",
    "options": [
      "Search results must return within 250 ms for 95% of queries under 500 concurrent users",
      "The user can export an invoice as a PDF file",
      "The application should feel fast and modern"
    ],
    "why": "A good NFR specifies a quality attribute with concrete, testable numbers; exporting a PDF is functional, and 'feel fast' is untestable.",
    "stretch": "Take a banking app feature like 'transfer money' and write two functional requirements and three quantifiable NFRs covering security, latency, and availability."
  },
  {
    "id": "swe-06",
    "title": "Software Requirements Specification (SRS) & User Stories",
    "goal": "Structure formal SRS documents and Agile user stories with testable acceptance criteria.",
    "intro": "Teams capture requirements at different levels of formality. A Software Requirements Specification (SRS, often guided by IEEE 830 / ISO 29148) is a comprehensive contract detailing system scope, external interfaces, functional specs, NFRs, and constraints. Agile teams often capture behavior as user stories—'As a [role], I want [capability], so that [benefit]'—paired with concrete acceptance criteria and checked against INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).",
    "example": "role = \"shopper\"\ncapability = \"save items to a wishlist\"\nbenefit = \"I can compare products before buying\"\nprint(f\"As a {role}, I want to {capability}, so that {benefit}.\")",
    "lineNotes": [
      "Define the user persona or role requesting the feature.",
      "Define the desired capability or action.",
      "Define the business or user value behind the request.",
      "Format and print the complete standard user story sentence."
    ],
    "trace": "Three string variables hold the role, capability, and benefit. The f-string interpolates them into a single clear user story statement.",
    "practice": {
      "prompt": "A release backlog has 12 user stories. Each story needs 3 acceptance criteria scenarios, and 4 criteria are already written. How many acceptance criteria still need to be written?",
      "result": 32,
      "solution": "Total needed is 12 * 3 = 36 criteria. Subtracting 4 already written leaves 32."
    },
    "task": "Write format_story(role, want, benefit) that returns 'As a <role>, I want <want>, so that <benefit>.'",
    "starter": "def format_story(role, want, benefit):\n    pass",
    "hint": "Use an f-string matching the exact spacing, commas, and trailing period.",
    "answer": "def format_story(role, want, benefit):\n    return f'As a {role}, I want {want}, so that {benefit}.'",
    "tests": "format_story('student', 'download slides', 'I can study offline') == 'As a student, I want download slides, so that I can study offline.'\nformat_story('admin', 'audit logins', 'suspicious access is caught') == 'As a admin, I want audit logins, so that suspicious access is caught.'\nformat_story('guest', 'preview lessons', 'I know what to expect') == 'As a guest, I want preview lessons, so that I know what to expect.'",
    "question": "Why are acceptance criteria attached to a user story?",
    "options": [
      "They define objective, testable conditions that prove the story is done",
      "They replace the need to talk with stakeholders",
      "They specify which programming language must be used"
    ],
    "why": "Acceptance criteria remove ambiguity by turning a short user story into verifiable pass/fail conditions.",
    "stretch": "Write one user story for a library checkout system and add three Given/When/Then acceptance criteria covering normal checkout, overdue blocks, and out-of-stock books."
  },
  {
    "id": "swe-07",
    "title": "Requirements Elicitation, Validation & Traceability",
    "goal": "Gather real user needs, validate them for conflicts, and maintain a traceability matrix.",
    "intro": "Good requirements rarely arrive fully formed. Elicitation uncovers needs through stakeholder interviews, workshops, observation, document analysis, and clickable prototypes. Validation checks that documented requirements are complete, consistent, unambiguous, and actually reflect what users want before code is written. A Requirements Traceability Matrix (RTM) links every requirement ID forward to design modules, source code, and test cases, and backward to its business source.",
    "example": "rtm = {\"REQ-1\": [\"TC-101\", \"TC-102\"], \"REQ-2\": [], \"REQ-3\": [\"TC-103\"]}\nuntested = [req for req, tests in rtm.items() if len(tests) == 0]\ncoverage = (len(rtm) - len(untested)) / len(rtm) * 100\nprint(untested, round(coverage, 1))",
    "lineNotes": [
      "Map each requirement ID to the list of test cases verifying it.",
      "Find any requirement IDs that have zero linked test cases.",
      "Calculate the percentage of requirements covered by at least one test.",
      "Print the untested requirements (['REQ-2']) and coverage (66.7)."
    ],
    "trace": "REQ-2 has an empty test list, so untested becomes ['REQ-2']. Two out of three requirements are covered, giving 66.7% after rounding.",
    "practice": {
      "prompt": "An RTM tracks 20 requirements. If 17 of them have linked test cases, what percentage of requirements have test coverage?",
      "result": 85,
      "solution": "Divide 17 by 20 to get 0.85, then multiply by 100 for 85%."
    },
    "task": "Write untested_reqs(rtm) that takes a dict mapping requirement IDs to lists of test IDs and returns a sorted list of requirement IDs with no tests.",
    "starter": "def untested_reqs(rtm):\n    pass",
    "hint": "Filter keys where not rtm[req] and wrap the result in sorted().",
    "answer": "def untested_reqs(rtm):\n    return sorted([req for req, tests in rtm.items() if not tests])",
    "tests": "untested_reqs({'REQ-2': [], 'REQ-1': ['TC-1'], 'REQ-3': []}) == ['REQ-2', 'REQ-3']\nuntested_reqs({'REQ-1': ['TC-1']}) == []\nuntested_reqs({}) == []",
    "question": "What is the primary purpose of a Requirements Traceability Matrix (RTM)?",
    "options": [
      "To link each requirement to its design, code, and test cases so nothing is missed or orphaned",
      "To measure how many lines of code each developer writes per day",
      "To automatically generate UI mockups from interviews"
    ],
    "why": "Traceability ensures every requirement is implemented and tested, and shows which tests must be updated if a requirement changes.",
    "stretch": "Explain how shadowing a customer support agent during elicitation can uncover tacit requirements that an interview might miss."
  },
  {
    "id": "swe-08",
    "title": "Feasibility Study, Estimation & Risk Management",
    "goal": "Assess project feasibility, compute PERT estimates, and prioritize risks by exposure.",
    "intro": "Before committing a team and budget, engineers run a feasibility study across technical, economic, legal, operational, and schedule dimensions. Effort estimation uses techniques like Planning Poker, analogy, COCOMO, or three-point PERT estimation: Expected = (Optimistic + 4 * Most Likely + Pessimistic) / 6. Risk management identifies threats early, quantifies Risk Exposure = Probability * Impact, and assigns mitigation or contingency plans to the highest-exposure items first.",
    "example": "optimistic, likely, pessimistic = 4, 7, 16\npert_expected = (optimistic + 4 * likely + pessimistic) / 6\nrisk_exposure = 0.25 * 40\nprint(pert_expected, risk_exposure)",
    "lineNotes": [
      "Set optimistic (4), most likely (7), and pessimistic (16) task estimates in days.",
      "Apply the PERT weighted average formula: (O + 4M + P) / 6 = 8.0 days.",
      "Calculate risk exposure for a 25% chance of a 40-hour delay (10.0 hours).",
      "Print both the PERT expected duration and the risk exposure."
    ],
    "trace": "PERT computes (4 + 28 + 16) / 6 = 48 / 6 = 8.0 days, while risk_exposure computes 0.25 * 40 = 10.0 hours.",
    "practice": {
      "prompt": "A task has an optimistic estimate of 3 days, most likely of 6 days, and pessimistic of 15 days. What is its PERT expected duration in days?",
      "result": 7,
      "solution": "Compute (3 + 4 * 6 + 15) / 6 = (3 + 24 + 15) / 6 = 42 / 6 = 7 days."
    },
    "task": "Write pert_estimate(optimistic, likely, pessimistic) that returns (optimistic + 4 * likely + pessimistic) / 6.",
    "starter": "def pert_estimate(optimistic, likely, pessimistic):\n    pass",
    "hint": "Weight the most likely value by 4, add the other two, and divide by 6.",
    "answer": "def pert_estimate(optimistic, likely, pessimistic):\n    return (optimistic + 4 * likely + pessimistic) / 6",
    "tests": "pert_estimate(3, 6, 15) == 7.0\npert_estimate(4, 7, 16) == 8.0\npert_estimate(6, 6, 6) == 6.0",
    "question": "How is Risk Exposure calculated when prioritizing project risks?",
    "options": [
      "Probability of the risk occurring multiplied by its estimated impact",
      "Optimistic estimate subtracted from the pessimistic estimate",
      "Total team size divided by the number of sprints"
    ],
    "why": "Multiplying probability by impact lets teams rank low-probability/catastrophic risks alongside high-probability/moderate risks on one scale.",
    "stretch": "List one technical, one economic, and one legal feasibility question you would ask before building an AI-powered health symptom tracker."
  },
  {
    "id": "swe-09",
    "title": "Modularity, Abstraction, Cohesion & Coupling",
    "goal": "Design maintainable modules with high cohesion, low coupling, and clean abstractions.",
    "intro": "Good software design breaks a large system into well-bounded modules. Abstraction hides internal details behind a stable interface so callers only depend on what a module does, not how it works. Cohesion measures how strongly the responsibilities inside a single module belong together—aim for high cohesion. Coupling measures how tightly one module depends on the internals of another—aim for low coupling so changes stay localized instead of rippling across the codebase.",
    "example": "deps = {\"auth\": [\"db\"], \"billing\": [\"db\", \"email\"], \"email\": []}\nmax_coupling = max(len(targets) for targets in deps.values())\nisolated = [m for m, targets in deps.items() if len(targets) == 0]\nprint(max_coupling, isolated)",
    "lineNotes": [
      "Represent outgoing dependencies (efferent coupling) for three modules.",
      "Find the highest outgoing dependency count among all modules (2).",
      "Identify leaf modules that depend on nothing else (['email']).",
      "Print the maximum coupling count and the list of independent modules."
    ],
    "trace": "The dependency lengths are 1, 2, and 0, so max_coupling is 2. Only email has zero outgoing dependencies, giving isolated = ['email'].",
    "practice": {
      "prompt": "A system has 4 modules with outgoing dependency counts of 1, 3, 2, and 2. What is the average outgoing coupling per module?",
      "result": 2,
      "solution": "Sum the dependencies (1 + 3 + 2 + 2 = 8) and divide by 4 modules to get 2."
    },
    "task": "Write fan_out(deps, module) that returns the number of unique modules that module directly depends on in deps (or 0 if module is not present).",
    "starter": "def fan_out(deps, module):\n    pass",
    "hint": "Use deps.get(module, []) and convert it to a set before taking len().",
    "answer": "def fan_out(deps, module):\n    return len(set(deps.get(module, [])))",
    "tests": "fan_out({'billing': ['db', 'email', 'db']}, 'billing') == 2\nfan_out({'email': []}, 'email') == 0\nfan_out({'auth': ['db']}, 'missing') == 0",
    "question": "Which combination of cohesion and coupling produces the most maintainable software design?",
    "options": [
      "High cohesion within modules and low coupling between modules",
      "Low cohesion within modules and high coupling between modules",
      "High cohesion and maximum coupling between all modules"
    ],
    "why": "High cohesion keeps related logic together, while low coupling ensures changing one module rarely breaks others.",
    "stretch": "Think of a utils.py file containing database queries, date formatting, and email templates. Explain its cohesion level and how you would split it."
  },
  {
    "id": "swe-10",
    "title": "Architectural Styles (Layered, Hexagonal, Microservices & Event-Driven)",
    "goal": "Choose among Layered, Hexagonal, Microservices, and Event-Driven architectures based on trade-offs.",
    "intro": "Software architecture defines the high-level structure of components and how they communicate. Layered (n-tier) architecture stacks presentation, business logic, and data access so each layer calls only the one below it. Hexagonal (Ports & Adapters) puts domain logic at the center and isolates databases, UIs, and APIs behind swappable adapters. Microservices split a system into independently deployable services, trading simplicity for independent scaling. Event-Driven architecture decouples producers and consumers through asynchronous message streams.",
    "example": "layers = {\"ui\": 0, \"service\": 1, \"repository\": 2}\ncalls = [(\"ui\", \"service\"), (\"service\", \"repository\"), (\"ui\", \"repository\")]\nvalid = [c for c in calls if layers[c[1]] == layers[c[0]] + 1]\nprint(len(valid), valid)",
    "lineNotes": [
      "Assign each tier in a 3-layer architecture an increasing depth index.",
      "List three candidate calls between layers, including one layer-skipping call.",
      "Keep only strict layered calls that move down by exactly one layer.",
      "Print the valid call count (2) and the allowed call pairs."
    ],
    "trace": "ui -> service moves from 0 to 1 and service -> repository moves from 1 to 2, so both pass. ui -> repository jumps from 0 to 2 and is filtered out.",
    "practice": {
      "prompt": "An event-driven pipeline processes 3 stages in sequence taking 15 ms, 25 ms, and 10 ms, plus 5 ms of broker overhead between each adjacent stage. What is the total end-to-end latency in ms?",
      "result": 60,
      "solution": "Stage work is 15 + 25 + 10 = 50 ms. There are 2 hops between 3 stages, adding 2 * 5 = 10 ms, for 60 ms total."
    },
    "task": "Write is_strict_layer_call(layers, caller, callee) that returns True if layers[callee] == layers[caller] + 1, and False otherwise.",
    "starter": "def is_strict_layer_call(layers, caller, callee):\n    pass",
    "hint": "Look up both layer indices in the layers dictionary and check whether callee is exactly one level deeper than caller.",
    "answer": "def is_strict_layer_call(layers, caller, callee):\n    return layers[callee] == layers[caller] + 1",
    "tests": "is_strict_layer_call({'ui': 0, 'service': 1, 'db': 2}, 'ui', 'service') == True\nis_strict_layer_call({'ui': 0, 'service': 1, 'db': 2}, 'ui', 'db') == False\nis_strict_layer_call({'ui': 0, 'service': 1, 'db': 2}, 'db', 'service') == False",
    "question": "What is the main benefit of Hexagonal (Ports & Adapters) architecture?",
    "options": [
      "Core domain logic stays independent of external frameworks, databases, and UIs",
      "Every function must be deployed as its own separate microservice",
      "It removes the need for automated testing"
    ],
    "why": "By interacting through ports (interfaces), you can test domain logic with in-memory fakes or swap databases without touching core business rules.",
    "stretch": "Describe one scenario where a modular monolith is a better choice than microservices for a 4-person startup."
  },
  {
    "id": "swe-11",
    "title": "UML Modeling, Interfaces & Design Patterns",
    "goal": "Communicate structure and behavior with UML diagrams and apply classic design patterns.",
    "intro": "Unified Modeling Language (UML) gives teams a shared visual notation: Class diagrams capture static types and relationships, while Sequence diagrams show time-ordered message exchanges between objects. Programming to interfaces lets different implementations be swapped cleanly. Design patterns capture proven, reusable solutions to recurring design problems—such as Strategy (swapping algorithms at runtime), Observer (notifying subscribers of state changes), and Factory (centralizing object creation).",
    "example": "strategies = {\"flat\": lambda x: x - 5, \"percent\": lambda x: x * 0.9}\nprice = 100\nfor name, discount_fn in strategies.items():\n    final_price = discount_fn(price)\n    print(name, final_price)",
    "lineNotes": [
      "Register two interchangeable discount functions using the Strategy pattern.",
      "Set the base item price to 100.",
      "Iterate over each named pricing strategy.",
      "Apply the selected strategy function to compute the discounted price.",
      "Print each strategy name alongside its result (95 and 90.0)."
    ],
    "trace": "Each dictionary entry maps a strategy name to a callable. Applying both to 100 prints flat 95 and percent 90.0 without conditional branching.",
    "practice": {
      "prompt": "An Observer subject has 6 registered listeners. It publishes 4 state-change events, and 2 listeners unsubscribe right after the 2nd event. How many total notifications are delivered?",
      "result": 20,
      "solution": "First 2 events notify 6 listeners each (12). Last 2 events notify 4 listeners each (8). Total is 12 + 8 = 20."
    },
    "task": "Write apply_strategy(price, strategy) where 'none' returns price, 'half' returns price / 2, and 'ten_off' returns max(0, price - 10).",
    "starter": "def apply_strategy(price, strategy):\n    pass",
    "hint": "Use an if/elif chain or a dictionary of lambdas for the three strategy names.",
    "answer": "def apply_strategy(price, strategy):\n    if strategy == 'half':\n        return price / 2\n    if strategy == 'ten_off':\n        return max(0, price - 10)\n    return price",
    "tests": "apply_strategy(40, 'half') == 20.0\napply_strategy(40, 'ten_off') == 30\napply_strategy(6, 'ten_off') == 0\napply_strategy(40, 'none') == 40",
    "question": "Which UML diagram best illustrates the time-ordered messages exchanged between objects during a checkout flow?",
    "options": [
      "Sequence diagram",
      "Class diagram",
      "Deployment diagram"
    ],
    "why": "Sequence diagrams show lifelines and vertical time ordering of method calls and responses across collaborating objects.",
    "stretch": "Sketch the participants of an Observer pattern for a stock-price ticker that updates a mobile chart, a CSV logger, and a price-alert notifier."
  },
  {
    "id": "swe-12",
    "title": "Code Quality, Refactoring & Technical Debt",
    "goal": "Spot code smells, refactor safely without changing behavior, and manage technical debt.",
    "intro": "Code is read far more often than it is written. Technical debt is the extra future effort created when teams choose a quick shortcut over a cleaner design. Left unmanaged, debt compounds as code smells—long methods, duplicated logic, deep nesting, and high cyclomatic complexity—slowing every future feature. Refactoring improves internal structure without changing external behavior, always backed by automated tests so you know behavior stayed intact.",
    "example": "branches = 4\ncyclomatic_complexity = branches + 1\nrisk_level = \"high\" if cyclomatic_complexity > 10 else \"manageable\"\nprint(cyclomatic_complexity, risk_level)",
    "lineNotes": [
      "Count the decision points (if, for, while, and/or) in a function.",
      "Compute cyclomatic complexity as decision points plus 1 (giving 5).",
      "Classify functions with complexity above 10 as high risk.",
      "Print the complexity score (5) and its risk label ('manageable')."
    ],
    "trace": "With 4 decision branches, cyclomatic_complexity is 5. Because 5 is not greater than 10, risk_level evaluates to 'manageable'.",
    "practice": {
      "prompt": "A legacy module takes 12 hours to add a feature due to technical debt, whereas a refactored module would take 4 hours per feature. If refactoring costs 24 hours, after how many features does the refactor break even?",
      "result": 3,
      "solution": "Each feature saves 12 - 4 = 8 hours. Dividing the 24-hour refactor cost by 8 hours saved per feature gives 3 features."
    },
    "task": "Write complexity_score(decisions) that returns decisions + 1 (the cyclomatic complexity for a single-entry, single-exit function with the supplied number of binary decisions).",
    "starter": "def complexity_score(decisions):\n    pass",
    "hint": "Add 1 to the number of decision points and return the result.",
    "answer": "def complexity_score(decisions):\n    return decisions + 1",
    "tests": "complexity_score(0) == 1\ncomplexity_score(4) == 5\ncomplexity_score(10) == 11",
    "question": "What is the defining rule of refactoring?",
    "options": [
      "Improve internal code structure while preserving observable external behavior",
      "Rewrite the entire application from scratch in a new programming language",
      "Add new user-facing features while skipping unit tests"
    ],
    "why": "True refactoring keeps external behavior identical so existing tests continue to pass before and after each small structural cleanup.",
    "stretch": "Give an example of deliberate, prudent technical debt before a launch deadline and explain how a team schedules paying it down afterward."
  },
  {
    "id": "swe-13",
    "title": "Verification vs. Validation & Testing Levels",
    "goal": "Separate verification from validation and structure the testing pyramid across levels.",
    "intro": "Quality assurance answers two distinct questions. Verification asks, 'Are we building the product right?'—checking that code matches specifications via reviews, static analysis, and unit/integration tests. Validation asks, 'Are we building the right product?'—confirming the system satisfies real user needs through acceptance testing. The testing pyramid balances speed and confidence: many fast unit tests at the base, fewer integration tests in the middle, and targeted end-to-end tests at the top.",
    "example": "suite = {\"unit\": 120, \"integration\": 30, \"e2e\": 10}\ntotal = sum(suite.values())\nunit_share = suite[\"unit\"] / total * 100\nprint(total, unit_share)",
    "lineNotes": [
      "Store test counts across the three layers of a testing pyramid.",
      "Compute the total number of automated tests in the suite (160).",
      "Calculate the percentage of tests that are fast unit tests (75.0%).",
      "Print the total count and the unit-test share."
    ],
    "trace": "Summing 120 + 30 + 10 gives 160 total tests. Dividing 120 by 160 and multiplying by 100 gives 75.0%.",
    "practice": {
      "prompt": "A test suite has 80 unit tests (0.05 s each) and 10 end-to-end tests (2 s each). How many seconds does the entire suite take to run sequentially?",
      "result": 24,
      "solution": "Unit tests take 80 * 0.05 = 4 seconds. E2E tests take 10 * 2 = 20 seconds. Total is 24 seconds."
    },
    "task": "Write unit_test_ratio(unit_count, total_count) that returns unit_count / total_count (or 0.0 if total_count == 0).",
    "starter": "def unit_test_ratio(unit_count, total_count):\n    pass",
    "hint": "Guard against division by zero when total_count is 0.",
    "answer": "def unit_test_ratio(unit_count, total_count):\n    if total_count == 0:\n        return 0.0\n    return unit_count / total_count",
    "tests": "unit_test_ratio(75, 100) == 0.75\nunit_test_ratio(0, 50) == 0.0\nunit_test_ratio(10, 0) == 0.0",
    "question": "Which question best captures Validation in software testing?",
    "options": [
      "Are we building the right product that actually solves the user's need?",
      "Does every function conform to the internal coding style guide?",
      "Does the compiler produce zero syntax warnings?"
    ],
    "why": "Validation checks fitness for real user purpose, whereas verification checks conformance to technical specs and standards.",
    "stretch": "Explain why an inverted ice-cream cone test suite (mostly slow E2E tests, few unit tests) slows down CI pipelines and makes failures harder to diagnose."
  },
  {
    "id": "swe-14",
    "title": "Black-Box vs. White-Box, Regression & Smoke Testing",
    "goal": "Design boundary tests, measure code coverage, and use smoke and regression suites effectively.",
    "intro": "Black-box testing treats software as an opaque box, deriving test cases from specifications using equivalence partitioning and boundary value analysis. White-box testing inspects internal control flow to achieve statement, branch, or path coverage. Smoke testing runs a tiny, fast set of critical checks right after a build to verify the app even starts, while regression testing re-runs existing tests after changes to ensure previously working features did not break.",
    "example": "low, high = 1, 100\nboundaries = [low - 1, low, low + 1, high - 1, high, high + 1]\nvalid_bounds = [x for x in boundaries if low <= x <= high]\nprint(boundaries, valid_bounds)",
    "lineNotes": [
      "Define the inclusive valid input range [1, 100] for a form field.",
      "Generate classic boundary values just below, on, and just above each edge.",
      "Filter which of those boundary inputs should be accepted as valid.",
      "Print all six boundary test cases and the four valid ones."
    ],
    "trace": "boundaries holds [0, 1, 2, 99, 100, 101]. Filtering for values between 1 and 100 keeps [1, 2, 99, 100], leaving 0 and 101 as invalid edge cases.",
    "practice": {
      "prompt": "A function contains 40 executable statements. A test run reaches 34 distinct statements. What percentage of statements did it cover?",
      "result": 85,
      "solution": "Divide 34 distinct statements reached by 40 executable statements and multiply by 100 to get 85%. One line can contain several statements."
    },
    "task": "Write statement_coverage(executed, total) that returns (executed / total) * 100 (or 0.0 if total == 0).",
    "starter": "def statement_coverage(executed, total):\n    pass",
    "hint": "Return 0.0 when total is 0; otherwise compute (executed / total) * 100.",
    "answer": "def statement_coverage(executed, total):\n    if total == 0:\n        return 0.0\n    return (executed / total) * 100",
    "tests": "statement_coverage(34, 40) == 85.0\nstatement_coverage(50, 50) == 100.0\nstatement_coverage(0, 0) == 0.0",
    "question": "When is a smoke test suite typically executed?",
    "options": [
      "Immediately after a new build or deployment to verify core functionality before deeper testing",
      "Only after a product is retired from production",
      "Instead of writing any unit or regression tests"
    ],
    "why": "Smoke tests act as a quick gatekeeper—if the build fails basic startup or login checks, there is no point running a long regression suite.",
    "stretch": "Why can a function have 100% statement coverage yet still miss a bug in an if condition without an else branch?"
  },
  {
    "id": "swe-15",
    "title": "Software Maintenance (Corrective, Adaptive, Perfective & Preventive)",
    "goal": "Classify the four maintenance types and budget for long-term software evolution.",
    "intro": "Most of a successful system's total lifecycle cost happens after its first release. Software maintenance falls into four classic categories: Corrective (fixing bugs reported in production), Adaptive (updating software for new OS versions, APIs, or regulations), Perfective (adding enhancements or improving performance for users), and Preventive (refactoring and upgrading dependencies now to prevent future failures). Tracking how much engineering time goes to each category reveals whether a team is firefighting or investing in long-term health.",
    "example": "tickets = [\"corrective\", \"perfective\", \"adaptive\", \"corrective\", \"preventive\"]\ncounts = {kind: tickets.count(kind) for kind in set(tickets)}\nbug_ratio = counts[\"corrective\"] / len(tickets)\nprint(counts, bug_ratio)",
    "lineNotes": [
      "List five maintenance tickets labeled by their maintenance category.",
      "Count how many tickets fall into each distinct category.",
      "Compute the fraction of work spent on corrective bug fixes (0.4).",
      "Print the category breakdown and the corrective work ratio."
    ],
    "trace": "Two of the five tickets are corrective, while perfective, adaptive, and preventive each appear once. Dividing 2 by 5 gives bug_ratio = 0.4.",
    "practice": {
      "prompt": "A team logs 50 maintenance hours in a sprint: 15 corrective, 10 adaptive, 20 perfective, and 5 preventive. What percentage of time was spent on perfective maintenance?",
      "result": 40,
      "solution": "Divide 20 perfective hours by 50 total hours to get 0.40, or 40%."
    },
    "task": "Write classify_maintenance(change) that maps 'bug' to 'corrective', 'os_upgrade' to 'adaptive', 'new_feature' to 'perfective', 'refactor' to 'preventive', and anything else to 'other'.",
    "starter": "def classify_maintenance(change):\n    pass",
    "hint": "Use a dictionary lookup with .get(change, 'other').",
    "answer": "def classify_maintenance(change):\n    mapping = {'bug': 'corrective', 'os_upgrade': 'adaptive', 'new_feature': 'perfective', 'refactor': 'preventive'}\n    return mapping.get(change, 'other')",
    "tests": "classify_maintenance('bug') == 'corrective'\nclassify_maintenance('os_upgrade') == 'adaptive'\nclassify_maintenance('new_feature') == 'perfective'\nclassify_maintenance('refactor') == 'preventive'\nclassify_maintenance('unknown') == 'other'",
    "question": "Updating a payment service because a bank deprecated its old TLS protocol is an example of which maintenance type?",
    "options": [
      "Adaptive maintenance",
      "Corrective maintenance",
      "Perfective maintenance"
    ],
    "why": "Adaptive maintenance adjusts working software to keep up with changes in its external environment, platforms, or regulations.",
    "stretch": "If a team spends 80% of its sprint on corrective maintenance, what preventive investments could break that firefighting cycle?"
  },
  {
    "id": "swe-16",
    "title": "Software Configuration Management (SCM), Git & Release Engineering",
    "goal": "Control source versions, apply Semantic Versioning, and ship safe releases with CI/CD.",
    "intro": "Software Configuration Management (SCM) tracks and controls changes to code, configurations, and build artifacts so every release is reproducible. Version control systems like Git enable branching, pull-request reviews, and atomic history. Semantic Versioning (MAJOR.MINOR.PATCH) communicates release impact: bump MAJOR for breaking changes, MINOR for backward-compatible features, and PATCH for bug fixes. Release engineering automates build, test, and deployment pipelines (CI/CD), using blue-green deployments, canary rollouts, and instant rollbacks to ship safely.",
    "example": "major, minor, patch = 2, 4, 1\nminor += 1\npatch = 0\nprint(f\"v{major}.{minor}.{patch}\")",
    "lineNotes": [
      "Start from the current Semantic Version 2.4.1.",
      "Increment the minor version for a backward-compatible new feature.",
      "Reset the patch number to 0 whenever minor or major increases.",
      "Format and print the next release tag: v2.5.0."
    ],
    "trace": "Starting from (2, 4, 1), incrementing minor gives 5 and resetting patch gives 0, so the formatted release tag is v2.5.0.",
    "practice": {
      "prompt": "A canary rollout sends 5% of 4000 requests per minute to the new release. How many requests per minute hit the canary?",
      "result": 200,
      "solution": "Multiply 4000 by 0.05 to get 200 requests per minute."
    },
    "task": "Write bump_semver(version, kind) where version is a (major, minor, patch) tuple and kind is 'major', 'minor', or 'patch', returning the updated (major, minor, patch) tuple.",
    "starter": "def bump_semver(version, kind):\n    pass",
    "hint": "Unpack major, minor, patch = version. Reset lower components to 0 on major or minor bumps.",
    "answer": "def bump_semver(version, kind):\n    major, minor, patch = version\n    if kind == 'major':\n        return (major + 1, 0, 0)\n    if kind == 'minor':\n        return (major, minor + 1, 0)\n    return (major, minor, patch + 1)",
    "tests": "bump_semver((1, 2, 3), 'patch') == (1, 2, 4)\nbump_semver((1, 2, 3), 'minor') == (1, 3, 0)\nbump_semver((1, 2, 3), 'major') == (2, 0, 0)",
    "question": "Under Semantic Versioning (MAJOR.MINOR.PATCH), when must you increment the MAJOR version?",
    "options": [
      "When you introduce backward-incompatible API changes",
      "Whenever you fix a typo in internal comments",
      "Every time you add a backward-compatible helper function"
    ],
    "why": "Bumping MAJOR warns downstream consumers that upgrading may require code changes because existing contracts changed.",
    "stretch": "Compare a blue-green deployment with a canary rollout in terms of rollback speed, infrastructure cost, and blast radius."
  }
];
