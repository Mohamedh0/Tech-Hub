// Rich, self-contained tutorial articles for Software Engineering & SDLC (swe-01 to swe-16).
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "swe-01": `
## What is Software Engineering & SDLC? — Complete Guide

**Software Engineering** is the systematic, disciplined, and quantifiable engineering approach to designing, developing, testing, deploying, and maintaining reliable software systems. While **programming** focuses on writing code to solve a specific problem, software engineering coordinates requirements, architecture, quality assurance, teamwork, budgets, and long-term evolution so that software survives years of real-world change.

> [!NOTE]
> Even a solo developer practices engineering when they document assumptions, test failure cases and plan how to recover from a failed release. A banking service adds coordination across teams and stricter controls.

---

### 1. Programming vs. Software Engineering

| Dimension | Ad-Hoc Programming | Software Engineering |
| --- | --- | --- |
| **Primary Goal** | Make the code work right now | Build reliable, maintainable, scalable systems over time |
| **Scope** | Individual script or feature | Full lifecycle: requirements, design, code, test, ops, maintenance |
| **Team Size** | Usually 1 person | Cross-functional teams (PMs, engineers, QA, DevOps, security) |
| **Quality Assurance** | Manual spot-checks | Automated tests, code reviews, CI/CD pipelines, SLAs |
| **Change Cost** | Rewriting is cheap | Poor early decisions multiply cost across years of maintenance |

---

### 2. The Software Development Life Cycle (SDLC)

The **software development life cycle (SDLC)** describes work from a first idea to retirement. The diagram shows a possible sequence. Teams often overlap activities, revisit earlier decisions and plan retirement, including data migration. Scrum leaves technical lifecycle choices to the team.

\`\`\`mermaid
flowchart LR
    A["1. Planning & Feasibility"] --> B["2. Requirements Analysis"]
    B --> C["3. System Design"]
    C --> D["4. Implementation"]
    D --> E["5. Testing & QA"]
    E --> F["6. Deployment"]
    F --> G["7. Maintenance & Evolution"]
    G -.->|"Feedback & New Features"| A
\`\`\`

| SDLC Phase | Core Question Answered | Key Deliverables |
| --- | --- | --- |
| **1. Planning & Feasibility** | Should we build this, and can we afford it? | Project charter, feasibility report, rough schedule |
| **2. Requirements Analysis** | What must the system do and how well? | SRS document, user stories, acceptance criteria |
| **3. System Design** | How will components and data fit together? | Architecture diagrams, API contracts, database schema |
| **4. Implementation** | How do we turn designs into clean code? | Source code, unit tests, pull requests |
| **5. Testing & QA** | Does it meet requirements without regressions? | Test plans, automated suites, defect reports |
| **6. Deployment** | How do we release safely to real users? | Release notes, CI/CD pipelines, rollout monitoring |
| **7. Maintenance** | How do we fix bugs and adapt over time? | Patches, performance tuning, security updates |

---

### 3. Why Early Quality Matters: The Cost-of-Change Curve

A defect can become expensive when other decisions depend on it. A conversation might fix an ambiguous requirement today. Once customers have entered data, the same fix might involve migration, testing and support. The multipliers below are hypothetical. Costs depend on impact and recovery options and need not grow exponentially.

#### Worked Defect-Cost Calculation (Base Fix Cost = \$500)

| Phase Discovered | Bugs Found | Relative Multiplier | Cost per Bug | Phase Total |
| --- | --- | --- | --- | --- |
| Requirements | \`4\` | \`1x\` | \$500 | \$2,000 |
| Design | \`3\` | \`5x\` | \$2,500 | \$7,500 |
| Implementation | \`5\` | \`10x\` | \$5,000 | \$25,000 |
| Testing | \`2\` | \`20x\` | \$10,000 | \$20,000 |
| Production | \`1\` | \`60x\` | \$30,000 | \$30,000 |
| **Total** | **\`15\`** | — | — | **\$84,500** |

In this example the production defect costs 15 times as much as all four requirements defects combined. Reviews and early tests can reduce that risk. Compare their cost with the expected savings.

---

### 4. Runnable Python Example: SDLC Defect-Cost Simulator

\`\`\`python
def calculate_defect_costs(phase_records, base_cost=500):
    total = 0
    for phase, count, multiplier in phase_records:
        phase_cost = count * base_cost * multiplier
        total += phase_cost
        print(f"{phase:<15} | bugs={count:<2} | {multiplier:>2}x | cost=USD {phase_cost:,}")
    return total

records = [
    ("Requirements", 4, 1),
    ("Design", 3, 5),
    ("Implementation", 5, 10),
    ("Testing", 2, 20),
    ("Production", 1, 60),
]

grand_total = calculate_defect_costs(records, base_cost=500)
print(f"Total Defect Cost: USD {grand_total:,}")
# Output:
# Requirements    | bugs=4  |  1x | cost=USD 2,000
# Design          | bugs=3  |  5x | cost=USD 7,500
# Implementation  | bugs=5  | 10x | cost=USD 25,000
# Testing         | bugs=2  | 20x | cost=USD 20,000
# Production      | bugs=1  | 60x | cost=USD 30,000
# Total Defect Cost: USD 84,500
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Skipping requirements & design and jumping straight into coding
# Result: hard-coded assumptions, missing edge cases, and painful rewrites
def checkout(price):
    return price * 1.1  # Hard-coded 10% tax! Breaks for tax-exempt items or other regions.

# Illustrative business rules. For money use decimal arithmetic with an explicit rounding policy.
def checkout_safe(price, tax_rate, is_tax_exempt=False):
    if price < 0:
        raise ValueError("Price cannot be negative")
    effective_tax = 0.0 if is_tax_exempt else tax_rate
    return round(price * (1 + effective_tax), 2)

print(checkout_safe(100.0, 0.08))               # 108.0
print(checkout_safe(100.0, 0.08, True))         # 100.0
\`\`\`

> [!WARNING]
> **Code and fix** can trade a quick release for repeated emergency repairs. Track rework and incident costs for your own project before estimating the impact.

> [!TIP]
> Match review and documentation to risk. Identify applicable standards before deciding which approvals and records a project needs.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages of Structured SDLC | Limitations |
| --- | --- |
| Predictable visibility into scope, schedule, and quality gates | Can become overly bureaucratic if checklists replace engineering judgment |
| Catches expensive requirements and architectural flaws early | Upfront planning takes time before visible UI appears |
| Creates shared vocabulary across engineers, PMs, and QA | Rigid phase gates struggle when market requirements pivot weekly |

A flight software team might retain evidence for each requirement. A web team might run automated checks on each change and monitor a gradual rollout.

---

### 7. Quick Interview & Revision Q&A

:::qa What is the "Software Crisis" that gave birth to Software Engineering?
As projects grew in the 1960s, teams struggled with missed deadlines, cost overruns and unreliable software. The 1968 NATO conference helped popularize software engineering as a discipline.
:::

:::qa Which SDLC phase typically consumes the largest share of total lifecycle cost?
Maintenance can dominate lifetime effort for a system that runs for many years. The share depends on the product lifetime, how enhancements are classified and the cost of initial development.
:::

:::qa Does Agile eliminate the SDLC?
No. Teams still plan, design, test and support their software. Agile principles encourage frequent delivery and feedback. Teams may work in short iterations or use continuous flow.
:::
`,

  "swe-02": `
## Classic SDLC Models (Waterfall, Iterative & V-Model) — Complete Guide

A process model helps a team decide when to commit to a design and when to seek feedback. Compare three simplified models. Real teams often combine them.

> [!NOTE]
> Think of the three classic models as ways of building a house: **Waterfall** finishes the entire blueprint before pouring a drop of concrete; **Iterative** builds a livable core house and refines rooms in cycles; the **V-Model** writes the exact inspection checklist for every blueprint before construction starts.

---

### 1. Side-by-Side Comparison of Classic SDLC Models

| Feature | Waterfall Model | Iterative Model | V-Model (Verification & Validation) |
| --- | --- | --- | --- |
| **Flow Structure** | Strictly linear, top-down phases | Repeated cycles producing refined builds | V-shaped: every dev phase maps to a test phase |
| **Working Software Seen** | Often near release | A prototype or usable slice may appear early | Often after implementation, with earlier design reviews |
| **Requirement Flexibility** | Very low (frozen upfront) | Moderate to high across iterations | Very low (frozen upfront) |
| **Testing Strategy** | Separate phase after coding | Continuous across every cycle | Test plans authored in parallel with design phases |
| **Best Suited For** | Fixed-scope contracts, stable specs | Large systems where core needs are clear but details evolve | Safety-critical systems (aviation, automotive, medical) |

---

### 2. The V-Model: Pairing Development with Testing

The left arm of the V defines needs and designs. The right arm integrates components and checks them against those decisions. **Verification** asks whether the result meets its specification. **Validation** asks whether it works for the intended users in their environment. Both can start early. Reviewing a prototype with users can validate needs, while a system test can verify a written response-time limit.

\`\`\`mermaid
flowchart TB
    R["Requirements Analysis"] --> S["System Design"]
    S --> A["Architecture Design"]
    A --> M["Module Design"]
    M --> C["Coding / Implementation"]
    C --> UT["Unit Testing"]
    UT --> IT["Integration Testing"]
    IT --> ST["System Testing"]
    ST --> AT["Acceptance Testing"]

    R -.->|"Plans"| AT
    S -.->|"Plans"| ST
    A -.->|"Plans"| IT
    M -.->|"Plans"| UT
\`\`\`

---

### 3. Worked Schedule Comparison: 12-Week Project

Suppose a team has 12 weeks to deliver a 3-module inventory system. Compare when usable functionality and test feedback arrive:

| Week Window | Waterfall | V-Model | Iterative (3 Cycles × 4 Weeks) |
| --- | --- | --- | --- |
| Weeks 1–3 | Requirements & Spec Sign-off | Requirements + **Acceptance Test Plan** | Cycle 1: Core catalog (Req + Design + Code + Test) |
| Weeks 4–6 | Full System Design | System/Module Design + **Unit/Int Test Plans** | Cycle 1 Release -> Cycle 2: Stock & Orders |
| Weeks 7–9 | Full Implementation | Full Implementation | Cycle 2 Release -> Cycle 3: Reporting & Alerts |
| Weeks 10–12 | Testing & Deployment | Unit -> Integration -> System -> Acceptance | Cycle 3 Release + Final Hardening |
| **First Working Demo** | **Week 12** | **Week 12** | **Week 4** |

---

### 4. Runnable Python Example: V-Model Phase-Gate & Test-Plan Mapper

\`\`\`python
V_MODEL_PAIRS = [
    ("Requirements Analysis", "User Acceptance Testing (UAT)"),
    ("System Design", "System Testing"),
    ("Architecture Design", "Integration Testing"),
    ("Module Design", "Unit Testing"),
]

def verify_v_model_readiness(completed_docs):
    ready = True
    for left_phase, right_test in V_MODEL_PAIRS:
        has_doc = left_phase in completed_docs
        has_test_plan = f"{right_test} Plan" in completed_docs
        status = "PASS" if (has_doc and has_test_plan) else "BLOCKED"
        if status == "BLOCKED":
            ready = False
        print(f"{left_phase:<22} <-> {right_test:<30} [{status}]")
    return ready

docs = {
    "Requirements Analysis",
    "User Acceptance Testing (UAT) Plan",
    "System Design",
    "System Testing Plan",
    "Architecture Design",
    "Integration Testing Plan",
    "Module Design",
    # Missing "Unit Testing Plan"!
}

can_code = verify_v_model_readiness(docs)
print("Ready to start coding?", can_code)
# Output:
# Requirements Analysis  <-> User Acceptance Testing (UAT)  [PASS]
# System Design          <-> System Testing                 [PASS]
# Architecture Design    <-> Integration Testing            [PASS]
# Module Design          <-> Unit Testing                   [BLOCKED]
# Ready to start coding? False
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Treating an Iterative model as "Waterfall without documentation"
# where every cycle rewrites the entire app from scratch with no baseline.
iterations_bad = [
    {"cycle": 1, "reuses_previous": False, "tests_added": 0},
    {"cycle": 2, "reuses_previous": False, "tests_added": 0},
]

# RIGHT: Each iteration extends a tested baseline and grows automated coverage
iterations_good = [
    {"cycle": 1, "scope": "Core Auth", "reuses_previous": True, "tests_added": 18},
    {"cycle": 2, "scope": "Billing",   "reuses_previous": True, "tests_added": 24},
]
print("Total cumulative tests:", sum(i["tests_added"] for i in iterations_good))
# Output: Total cumulative tests: 42
\`\`\`

> [!WARNING]
> **Big-Bang Integration Risk:** In Waterfall and V-Model, if modules are coded in isolation for months and integrated only at Week 10, interface mismatches surface all at once when the deadline is closest.

> [!TIP]
> Consider the V-model when you need a clear chain from requirements to tests. Iterative delivery can also maintain traceability by updating that chain with every change.

---

### 6. Advantages, Limitations & Real-World Applications

| Model | Key Advantage | Key Limitation |
| --- | --- | --- |
| **Waterfall** | Crystal-clear milestones, simple contract budgeting | Catastrophic if initial requirements were misunderstood |
| **V-Model** | High defect detection via early test-plan design | Rigid; late working software and costly mid-project changes |
| **Iterative** | Early working software and steady risk reduction | Architecture can drift if not refactored between cycles |

**Real-world uses:** Government infrastructure migrations (Waterfall), avionics and pacemaker firmware (V-Model), and enterprise ERP rollouts (Iterative).

---

### 7. Quick Interview & Revision Q&A

:::qa How does the V-Model improve upon standard Waterfall?
The V-model makes the link between specifications and later tests explicit. A team can plan tests early in either model. Drafting acceptance criteria during requirements review can expose ambiguities.
:::

:::qa When is Waterfall actually a *good* choice?
When requirements are genuinely stable, well-understood, legally fixed, and unlikely to change—such as migrating a legacy payroll engine with an exact government tax specification.
:::

:::qa What is the difference between Iterative and Incremental development?
**Iterative** development revisits an existing solution, such as improving search relevance. **Incremental** development adds capabilities, such as adding filters to search. A single release can do both.
:::
`,

  "swe-03": `
## Risk-Driven & Evolutionary Models (Incremental, RAD & Spiral) — Complete Guide

Classic sequential models assume you know every requirement upfront. Real software projects rarely enjoy that luxury—unknown APIs, unclear user workflows, or tight market windows create massive uncertainty. **Incremental**, **Rapid Application Development (RAD)**, and the **Spiral Model** evolved specifically to deliver value earlier and tackle high-impact risks before budgets run dry.

> [!NOTE]
> **Incremental** delivers features in slices. **RAD** shortens feedback cycles through prototypes and reuse. **Spiral** lets the largest remaining risks guide the next investment.

---

### 1. Comparing Evolutionary & Risk-Driven Models

| Model | Core Driver | Typical Cycle Length | Strengths | Biggest Weakness |
| --- | --- | --- | --- | --- |
| **Incremental** | Early partial delivery of business value | Weeks per increment | Users get working features fast; easier to test smaller slices | Requires solid upfront architecture so slices fit cleanly |
| **RAD** | Prototypes and reusable components | Short timeboxes agreed with users | Early feedback | Needs frequent access to users |
| **Spiral** | Explicit risk reduction | Variable | Can uncover expensive problems early | Analysis takes time |

---

### 2. Inside Boehm's Spiral Model (4 Quadrants)

Each revolution of the spiral moves outward (accumulating cost and completeness) through four disciplined quadrants:

\`\`\`mermaid
flowchart LR
    Q1["1. Determine Objectives & Constraints"] --> Q2["2. Identify & Resolve Risks (Prototypes)"]
    Q2 --> Q3["3. Develop & Verify Next-Level Product"]
    Q3 --> Q4["4. Review & Plan Next Spiral Loop"]
    Q4 --> Q1
\`\`\`

1. **Determine Objectives:** Define goals, alternatives, and constraints for this loop.
2. **Identify & Resolve Risks:** Quantify top technical or business risks and build targeted **prototypes** or benchmarks to eliminate uncertainty.
3. **Develop & Verify:** Build, test, and integrate the next product level using whichever model fits best (Waterfall, Incremental, etc.).
4. **Plan Next Iteration:** Review outcomes with stakeholders and decide whether to proceed, pivot, or cancel before spending more money.

---

### 3. Worked Calculation: Quantitative Risk Exposure in Spiral

In risk-driven engineering, teams rank risks by **Risk Exposure (RE)**:

\`\`\`text
Risk Exposure (RE) = Probability of Occurrence (P) × Financial Impact ($)
\`\`\`

Suppose a team is planning Spiral Loop 1 for a fintech checkout platform:

| Risk ID | Risk Description | Probability (\`P\`) | Impact (\`$\`) | Risk Exposure (\`P × Impact\`) | Priority |
| --- | --- | --- | --- | --- | --- |
| \`R1\` | Payment gateway latency exceeds 2s SLA | \`0.40\` | \$50,000 | **\$20,000** | 1 (Tie) |
| \`R2\` | Legacy database migration schema mismatch | \`0.25\` | \$80,000 | **\$20,000** | 1 (Tie) |
| \`R3\` | Frontend team learning curve on new UI kit | \`0.60\` | $10,000 | **$6,000** | 3 (Tie) |
| \`R4\` | Cloud region outage on launch day | \`0.05\` | $120,000 | **$6,000** | 3 (Tie) |
| **Total** | — | — | — | **\$52,000** | — |

Even though \`R3\` is the *most likely* risk (\`60%\`) and \`R4\` has the *largest* single impact (\$120,000), **\`R1\` and \`R2\` dominate expected loss** (\$20,000 each). The Spiral team spends Loop 1 load-testing the payment gateway and running a dry-run schema migration prototype.

---

### 4. Runnable Python Example: Risk Exposure & Mitigation Prioritizer

\`\`\`python
risks = [
    {"id": "R1", "name": "Payment API latency", "prob": 0.40, "impact": 50000},
    {"id": "R2", "name": "Schema migration mismatch", "prob": 0.25, "impact": 80000},
    {"id": "R3", "name": "UI kit learning curve", "prob": 0.60, "impact": 10000},
    {"id": "R4", "name": "Launch-day region outage", "prob": 0.05, "impact": 120000},
]

for r in risks:
    r["exposure"] = round(r["prob"] * r["impact"], 2)

ranked = sorted(risks, key=lambda x: x["exposure"], reverse=True)
total_exposure = sum(r["exposure"] for r in ranked)

for r in ranked:
    print(f"{r['id']} | {r['name']:<26} | RE = USD {r['exposure']:>9,.2f}")
print(f"Total Portfolio Risk Exposure: USD {total_exposure:,.2f}")
# Output:
# R1 | Payment API latency        | RE = USD 20,000.00
# R2 | Schema migration mismatch  | RE = USD 20,000.00
# R3 | UI kit learning curve      | RE = USD  6,000.00
# R4 | Launch-day region outage   | RE = USD  6,000.00
# Total Portfolio Risk Exposure: USD 52,000.00
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Shipping a throwaway RAD prototype straight to production!
# Prototypes skip input validation, security checks, and error handling.
def rad_prototype_login(user, pwd):
    return user == "admin" and pwd == "1234"  # Plaintext secret, no hashing!

# Demonstrate password verification only. Prefer a maintained password library for real accounts.
import hashlib, hmac, secrets
ITERATIONS = 600_000

def verify_password(plain_pwd, stored_hex, salt):
    candidate = hashlib.pbkdf2_hmac("sha256", plain_pwd.encode(), salt, ITERATIONS).hex()
    return hmac.compare_digest(candidate, stored_hex)

salt = secrets.token_bytes(16)  # Store a fresh salt and the work factor with each password hash.
stored = hashlib.pbkdf2_hmac("sha256", b"s3cur3!", salt, ITERATIONS).hex()
print("Valid login:", verify_password("s3cur3!", stored, salt))  # True
\`\`\`

> [!WARNING]
> **Prototype-to-Production Trap:** Stakeholders often see a slick RAD prototype and say *"It already works—just ship it!"* Always clarify upfront whether a prototype is **throwaway** (for learning) or **evolutionary** (built to production standards).

> [!TIP]
> Use **Incremental** delivery whenever you can rank features by business value (e.g., ship core checkout in Increment 1, gift cards in Increment 2, loyalty points in Increment 3).

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Small releases can deliver value earlier | Spiral requires risk-management expertise |
| Prototypes surface hidden UX and technical flaws cheaply | RAD fails on tightly coupled systems that cannot be modularized |
| Stakeholders can cancel or pivot early with limited sunk cost | Incremental slices can accumulate technical debt without strong architecture |

**Real-world uses:** Defense and aerospace R&D (Spiral), internal enterprise dashboards and CRM portals (RAD), and multi-quarter SaaS platform rollouts (Incremental).

---

### 7. Quick Interview & Revision Q&A

:::qa What makes the Spiral Model fundamentally different from Iterative or Waterfall?
In Spiral, the team selects work based on outstanding risks. A loop might use a prototype, a review or a simulation to decide whether the next investment is justified.
:::

:::qa Why does RAD struggle on safety-critical or massive monolithic systems?
Rapid feedback can be harder when each change needs extensive evidence or touches tightly coupled components. A modular monolith can still support parallel work.
:::

:::qa When should you use a throwaway prototype instead of an evolutionary prototype?
Use a **throwaway prototype** when you only need to validate an uncertain UI flow or prove an API feasibility in a few days—then discard the messy code and engineer the real implementation cleanly.
:::
`,

  "swe-04": `
## Agile, Scrum, Kanban & Extreme Programming (XP) — Complete Guide

In 2001, seventeen software practitioners published the **Agile Manifesto**, shifting software engineering away from heavyweight upfront plans toward **short feedback loops, working software, and customer collaboration**. Agile itself is a mindset—**Scrum**, **Kanban**, and **Extreme Programming (XP)** are the concrete frameworks that put Agile into daily practice.

> [!NOTE]
> **Agile** is the philosophy (4 values, 12 principles). **Scrum** organizes work into fixed-length Sprints. **Kanban** visualizes continuous flow and caps Work-In-Progress (WIP). **XP** supplies the hardcore engineering practices (TDD, pair programming, CI) that keep code clean at high speed.

---

### 1. The 4 Agile Manifesto Values

1. **Individuals and interactions** over processes and tools.
2. **Working software** over comprehensive documentation.
3. **Customer collaboration** over contract negotiation.
4. **Responding to change** over following a plan.

*(Note: Agile does NOT reject plans, tools, or documentation—it simply values the left side **more** when trade-offs arise.)*

---

### 2. Scrum vs. Kanban vs. Extreme Programming (XP)

| Dimension | Scrum | Kanban | Extreme Programming (XP) |
| --- | --- | --- | --- |
| **Cadence** | Fixed Sprints of one month or less, commonly 1–4 weeks | Continuous flow (no mandatory sprints) | Short iterations (1–2 weeks) |
| **Roles** | Product Owner, Scrum Master, Developers | No mandatory prescribed roles | Customer, Coach, Programmers |
| **Change Policy** | Developers and Product Owner can renegotiate scope while protecting the Sprint Goal | Pull work as capacity and policies allow | Discuss changes with the customer |
| **Measures** | Progress toward the Sprint Goal. Velocity is optional | Cycle time, work item age, throughput, WIP | Test results and defect trends |
| **Signature Practice** | Sprint Planning, Daily Standup, Review, Retro | Visual board + explicit **WIP limits** | **TDD**, Pair Programming, Refactoring, CI |

---

### 3. The Scrum Sprint Loop

\`\`\`mermaid
flowchart LR
    PB["Product Backlog"] --> SP["Sprint Planning"]
    SP --> SB["Sprint Backlog"]
    SB --> DS["Daily Scrum (15 min) - Inspect progress toward Sprint Goal"]
    DS --> W["Adapt plan and continue Sprint work"] --> DS
    W --> SR["Sprint Review - Inspect outcome with stakeholders"]
    SR --> RET["Sprint Retrospective (Improve Process)"]
    RET --> SP
\`\`\`

---

### 4. Worked Calculations: Scrum Velocity & Kanban Little's Law

#### A. Scrum Velocity & Release Forecasting
Suppose a Scrum team finishes **32**, **38**, and **35** story points across its last 3 Sprints, and **140 story points** remain in the Product Backlog:

| Metric | Formula | Result |
| --- | --- | --- |
| Average Velocity | \`(32 + 38 + 35) / 3\` | **\`35.0\` pts / sprint** |
| Remaining Sprints | \`140 / 35.0\` | **\`4.0\` sprints** (8 weeks for 2-week sprints) |

#### B. Kanban Little's Law
Use long-run averages for a stable workflow with the same start and finish boundaries for all measures. Here we measure from starting work to completion, often called cycle time.

\`\`\`text
Average time in workflow = Average WIP / Average throughput
\`\`\`

| Scenario | Average WIP (cards) | Throughput (cards/day) | Average time in workflow |
| --- | --- | --- | --- |
| Focused team (strict WIP) | \`6\` | \`2.0\` | **\`3.0\` days** |
| Overloaded team (no WIP limit) | \`12\` | \`2.0\` | **\`6.0\` days** (2× slower!) |

At unchanged throughput, doubling average WIP doubles average time in the workflow. A WIP limit is a ceiling. Lowering it can also affect throughput, so measure both again after a change.

---

### 5. Runnable Python Example: Sprint Forecaster & Little's Law Calculator

\`\`\`python
import math

def forecast_sprints(past_velocities, remaining_points):
    if not past_velocities or sum(past_velocities) <= 0 or remaining_points < 0:
        raise ValueError("Provide positive average velocity and nonnegative remaining work")
    avg_velocity = sum(past_velocities) / len(past_velocities)
    sprints_needed = math.ceil(remaining_points / avg_velocity)
    return avg_velocity, sprints_needed

def littles_law_lead_time(wip, throughput_per_day):
    if throughput_per_day <= 0:
        raise ValueError("Throughput must be positive")
    return wip / throughput_per_day

vel, sprints = forecast_sprints([32, 38, 35], remaining_points=140)
print(f"Avg Velocity: {vel:.1f} pts/sprint -> {sprints} sprints needed")

for wip in (6, 12):
    lt = littles_law_lead_time(wip, throughput_per_day=2.0)
    print(f"WIP={wip:<2} @ 2.0 cards/day -> Lead Time = {lt:.1f} days")
# Output:
# Avg Velocity: 35.0 pts/sprint -> 4 sprints needed
# WIP=6  @ 2.0 cards/day -> Lead Time = 3.0 days
# WIP=12 @ 2.0 cards/day -> Lead Time = 6.0 days
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Weaponizing velocity to compare Team A vs. Team B!
# Story points are relative to each team's own baseline, NOT hours or productivity.
team_a_velocity = 40  # Team A calls a login form 5 points
team_b_velocity = 80  # Team B calls the same login form 10 points
# Concluding "Team B is 2x faster" causes point inflation!

# Compare a forecast with completed work. The commitment in Scrum is the Sprint Goal.
def sprint_predictability(committed, completed):
    return round((completed / committed) * 100, 1)

print("Team A predictability:", sprint_predictability(40, 38), "%")  # 95.0 %
print("Team B predictability:", sprint_predictability(80, 52), "%")  # 65.0 %
\`\`\`

> [!WARNING]
> The Daily Scrum gives Developers 15 minutes to inspect progress toward the Sprint Goal and adapt their plan. Take longer problem-solving discussions separately.

> [!TIP]
> Teams can combine Scrum or Kanban with XP practices such as pair programming and continuous integration.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Rapid adaptation to changing market and user feedback | Requires active, empowered Product Owner / customer involvement |
| Early, continuous delivery of working software reduces risk | Fixed-price, fixed-scope government contracts resist fluid scope |
| Transparent boards expose bottlenecks immediately | Without XP engineering discipline, rapid sprints pile up tech debt |

**Real-world uses:** Product startups and SaaS teams (Scrum + XP), DevOps/SRE and customer support operations (Kanban), and large tech companies running hybrid **Scrumban**.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between a Sprint Review and a Sprint Retrospective?
At the **Sprint Review**, the Scrum Team and stakeholders inspect the outcome and discuss what to do next. At the **Sprint Retrospective**, the team identifies improvements to quality and effectiveness. See the [Scrum Guide](https://scrumguides.org/scrum-guide.html).
:::

:::qa When should a team choose Kanban over Scrum?
Kanban can help teams manage unpredictable arrivals, such as support requests, by making capacity and priorities visible. Scrum teams can also use Kanban within Sprints.
:::

:::qa Why does XP pair Test-Driven Development (TDD) with continuous refactoring?
Refactoring without tests is risky because you might silently break behavior. TDD creates a fast automated safety net so engineers can improve design every day with confidence.
:::
`,

  "swe-05": `
## Functional vs. Non-Functional Requirements — Complete Guide

**Functional requirements** describe behavior. **Non-functional requirements** describe quality targets or constraints. Security can involve both. Rejecting unauthorized requests is behavior, while a requirement to use a particular protocol constrains implementation.

> [!NOTE]
> Think of buying a car: **"The car must transport 5 passengers and brake when the pedal is pressed"** is a **Functional Requirement**. **"The car must accelerate 0–100 km/h in under 8 seconds and pass a 5-star crash test"** is a **Non-Functional Requirement**. Missing an FR means a missing feature; missing an NFR often means the entire system is unusable.

---

### 1. Functional vs. Non-Functional Requirements

| Dimension | Functional Requirements (FR) | Non-Functional Requirements (NFR) |
| --- | --- | --- |
| **Core Question** | *What* should the system do? | *How well* should the system behave? |
| **Examples** | Login with email, generate PDF invoice, transfer funds | Page loads in \`< 300 ms\`, \`99.95%\` uptime, AES-256 encryption |
| **Impact on Architecture** | Mostly drives modules, APIs, and domain logic | Drives core **architecture** (caching, replication, load balancers) |
| **How Tested** | Unit tests, integration tests, UAT | Load tests, chaos tests, security pentests, accessibility audits |
| **Failure Symptom** | Feature is missing or returns wrong output | System crashes under load, leaks data, or frustrates users |

---

### 2. Key Categories of Non-Functional Requirements ("-ilities")

| NFR Category | What It Measures | Concrete, Testable Example |
| --- | --- | --- |
| **Performance** | Latency, throughput, resource usage | \`95th percentile (p95)\` API response time \`<= 200 ms\` at \`1,000 req/s\` |
| **Availability** | Fraction of time operational | \`99.9%\` uptime permits \`43.2 min\` downtime in a 30-day month |
| **Scalability** | Ability to handle growth by adding resources | Scale horizontally from \`10k\` to \`100k\` concurrent users without code changes |
| **Security** | Confidentiality, integrity, authentication | Passwords hashed with Argon2; all traffic over TLS 1.3; RBAC enforced |
| **Usability** | Ease of learning and accessibility | WCAG 2.1 AA compliant; new user completes checkout in \`<= 3\` clicks |
| **Maintainability** | Effort to make safe changes | A trained maintainer can add a tax rule and pass the regression suite within two hours in a staged exercise |

---

### 3. Worked Calculation: Availability SLAs & The "Nines"

For a repairable system alternating between service and downtime, estimate long-run time availability from mean operating time per cycle (called MTBF here) and mean downtime including recovery (MTTR here). An actual agreement may measure successful requests instead.

\`\`\`text
Availability = MTBF / (MTBF + MTTR)
Annual Downtime Budget = (1 - Availability) × 525,600 minutes/year
\`\`\`

| SLA Tier | Availability | Allowed Downtime / Year | Average Month (365 days / 12) | Illustrative Use Case |
| --- | --- | --- | --- | --- |
| Two Nines | \`99.0%\` | \`5,256.0 min\` (~3.65 days) | \`438.0 min\` (~7.3 hrs) | Internal admin tools |
| Three Nines | \`99.9%\` | \`525.6 min\` (~8.76 hrs) | \`43.8 min\` | Standard SaaS web apps |
| Three-and-a-Half | \`99.95%\` | \`262.8 min\` (~4.38 hrs) | \`21.9 min\` | E-commerce & B2B APIs |
| Four Nines | \`99.99%\` | \`52.56 min\` | \`4.38 min\` | Payment gateways, cloud DBs |
| Five Nines | \`99.999%\` | \`5.26 min\` | \`26.3 sec\` | Telecom, emergency & banking core |

For example, if a service runs for \`MTBF = 999 hours\` on average before failing and takes \`MTTR = 1 hour\` to recover, its availability is \`999 / (999 + 1) = 0.999 = 99.9%\`.

---

### 4. Runnable Python Example: SLA Downtime & Availability Calculator

\`\`\`python
MINUTES_PER_YEAR = 365 * 24 * 60  # 525,600

def sla_downtime_minutes(availability_pct):
    downtime_fraction = 1.0 - (availability_pct / 100.0)
    return round(downtime_fraction * MINUTES_PER_YEAR, 2)

def availability_from_mtbf(mtbf_hours, mttr_hours):
    return (mtbf_hours / (mtbf_hours + mttr_hours)) * 100.0

for tier in (99.0, 99.9, 99.99, 99.999):
    mins = sla_downtime_minutes(tier)
    print(f"SLA {tier:<6}% -> max {mins:>7.2f} min/year downtime")

avail = availability_from_mtbf(mtbf_hours=999, mttr_hours=1)
print(f"MTBF=999h, MTTR=1h -> Availability = {avail:.2f}%")
# Output:
# SLA 99.0  % -> max 5256.00 min/year downtime
# SLA 99.9  % -> max  525.60 min/year downtime
# SLA 99.99 % -> max   52.56 min/year downtime
# SLA 99.999% -> max    5.26 min/year downtime
# MTBF=999h, MTTR=1h -> Availability = 99.90%
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Untestable, subjective NFRs that guarantee disputes at release time
bad_nfrs = [
    "The search bar must be super fast.",
    "The dashboard should be very secure and user-friendly.",
]

# RIGHT: Quantifiable, verifiable NFRs with explicit thresholds and conditions
good_nfrs = [
    {"metric": "search_p95_ms", "threshold": 150, "condition": "at 500 concurrent users"},
    {"metric": "login_lockout", "threshold": 5, "condition": "failed attempts within 15 min"},
]

observed_p95_ms = 128
passed = observed_p95_ms <= good_nfrs[0]["threshold"]
print(f"Search NFR passed ({observed_p95_ms}ms <= 150ms)? {passed}")
# Output: Search NFR passed (128ms <= 150ms)? True
\`\`\`

> [!WARNING]
> **Ignoring NFRs Until Release Week:** You can add a missing button in an afternoon, but you cannot "bolt on" \`99.99%\` availability, horizontal scalability, or zero-trust security the night before launch. NFRs must shape system architecture from Day 1.

> [!TIP]
> Notice **NFR trade-offs**: stronger encryption and audit logging can slightly increase latency; aggressive caching improves speed but complicates data consistency. Document which NFR wins when two conflict.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages of Separating FRs & NFRs | Limitations |
| --- | --- |
| Ensures architects design for scale, security, and uptime early | Over-specifying NFRs (demanding 99.999% when 99.9% suffices) explodes cost |
| Makes QA test plans concrete with pass/fail numeric thresholds | Some NFRs (like usability) require real human testing, not just scripts |
| Clarifies trade-offs between product features and infrastructure cost | Cross-cutting NFRs are harder to assign to a single user story |

**Real-world uses:** Cloud SLA contracts (AWS/GCP/Azure), PCI-DSS payment compliance, healthcare HIPAA security mandates, and high-frequency trading latency budgets.

---

### 7. Quick Interview & Revision Q&A

:::qa How do functional requirements and quality targets shape architecture?
Both can constrain design. Offline editing requires a way to reconcile changes. A strict recovery target might require replicas and automatic failover. Evaluate the constraints together.
:::

:::qa How do you turn a vague NFR like "The system must be fast" into a good requirement?
Specify the **metric** (e.g., p95 latency), **numeric threshold** (\`<= 200 ms\`), **workload context** (1,000 requests/second on a 10M-row table), and **measurement method** (automated k6 load test).
:::

:::qa What is the difference between Reliability and Availability?
**Reliability** is the probability that a system operates without failure for a given duration (high MTBF). **Availability** is the fraction of time the system is ready for use, which can stay high even with occasional failures if recovery (\`MTTR\`) is near-instant.
:::
`,

  "swe-06": `
## Software Requirements Specification (SRS) & User Stories — Complete Guide

Once requirements are gathered, teams must record them clearly so engineers, QA, and stakeholders share one source of truth. Traditional and regulated projects document requirements in a formal **Software Requirements Specification (SRS)** (following ISO/IEC/IEEE 29148, which superseded IEEE 830), while Agile teams capture them as lightweight **User Stories** paired with testable **Acceptance Criteria**.

> [!NOTE]
> An **SRS** is like a detailed architectural contract signed before construction. A **User Story** is a *placeholder for a conversation*—small enough to fit on an index card, backed by concrete Given/When/Then examples.

---

### 1. Formal SRS vs. Agile User Stories

| Dimension | Formal SRS (ISO/IEC/IEEE 29148) | Agile User Stories |
| --- | --- | --- |
| **Format** | Structured multi-section specification document | \`As a <role>, I want <goal>, so that <benefit>\` |
| **Detail timing** | Can evolve through versioned baselines | Often refined before implementation |
| **Audience** | Contractors, auditors, architects, QA | Product Owner, developers, testers |
| **Change Handling** | Formal Change Control Board (CCB) | Re-prioritize or refine in Product Backlog |
| **Best Fit** | Regulated, fixed-price, safety-critical systems | Evolving web/mobile products and SaaS |

---

### 2. Anatomy of a Historical IEEE 830 SRS & Good Requirement Qualities

A classic SRS organizes information into three core sections:
1. **Introduction:** Purpose, scope, definitions/acronyms, references, and overview.
2. **Overall Description:** Product perspective, user classes, operating environment, constraints, and assumptions.
3. **Specific Requirements:** Detailed external interfaces, functional requirements, performance/security NFRs, and logical database requirements.

Review individual requirements for clarity and verifiability. Check the whole specification for omissions, contradictions, ease of change and links to the needs it serves.

---

### 3. Writing Great User Stories: INVEST + Gherkin Acceptance Criteria

A well-formed Agile User Story follows the **INVEST** checklist:

| Letter | Principle | Practical Meaning |
| --- | --- | --- |
| **I** | **Independent** | Can be built and deployed without waiting on another story |
| **N** | **Negotiable** | Describes the user goal, leaving implementation details open to discussion |
| **V** | **Valuable** | Delivers visible value to a real user or business stakeholder |
| **E** | **Estimable** | Clear enough for the team to size (e.g., 2, 3, or 5 story points) |
| **S** | **Small** | Fits comfortably inside a single Sprint (ideally 1–3 days of work) |
| **T** | **Testable** | Has crisp Acceptance Criteria so QA knows exactly when it is "Done" |

#### Worked Example: User Story -> Gherkin Acceptance Criteria

- **User Story:** *"As a **registered shopper**, I want to **apply a promo code at checkout**, so that **I receive my eligible discount before paying**."*
- **Acceptance Criteria (Given / When / Then):**

| Scenario | Given (Precondition) | When (Action) | Then (Expected Outcome) |
| --- | --- | --- | --- |
| Valid code | Cart total is \$100 and code \`SAVE20\` is active | Shopper applies \`SAVE20\` | Total updates to \$80 and discount line shows \`-\$20.00\` |
| Expired code | Cart total is $100 and \`OLD10\` expired yesterday | Shopper applies \`OLD10\` | Total stays at $100 and a message says "Promo code expired" |
| Already applied | \`SAVE20\` is already applied | Shopper applies \`SAVE20\` again | Discount is not stacked; message \`"Code already applied"\` appears |

---

### 4. Runnable Python Example: Requirement Ambiguity & Story Linter

\`\`\`python
import re

WEASEL_WORDS = {"fast", "easy", "user-friendly", "soon", "efficient", "flexible", "good"}

def lint_requirement(text):
    issues = []
    lowered = text.lower()
    found_weasels = [w for w in WEASEL_WORDS if re.search(rf"\\b{re.escape(w)}\\b", lowered)]
    if found_weasels:
        issues.append(f"Ambiguous terms: {', '.join(sorted(found_weasels))}")
    if lowered.strip().startswith(("as a ", "as an ")):
        if "i want " not in lowered or "so that " not in lowered:
            issues.append("Incomplete User Story template (needs As a / I want / So that)")
    return issues

samples = [
    "The checkout page should be fast and user-friendly.",
    "As a shopper, I want to export receipts as PDF.",
    "As a shopper, I want to apply a promo code, so that I see my discount before paying.",
]

for idx, req in enumerate(samples, 1):
    problems = lint_requirement(req)
    status = "OK" if not problems else " | ".join(problems)
    print(f"Req {idx}: {status}")
# Output:
# Req 1: Ambiguous terms: fast, user-friendly
# Req 2: Incomplete User Story template (needs As a / I want / So that)
# Req 3: OK
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Technical task disguised as a User Story (no user value!)
bad_story = "As a developer, I want to add a Redis index, so that the table has an index."

# RIGHT: Frame around user/business outcome, then attach engineering tasks underneath
good_story = {
    "story": "As a mobile shopper, I want product search results in under 200ms, so that I can browse smoothly.",
    "tasks": ["Add trigram index on products.name", "Cache top 500 queries in Redis"],
}
print(good_story["story"])
\`\`\`

> [!WARNING]
> **Epic Masquerading as a Story:** *"As a user, I want a complete social network"* fails the **S (Small)** and **E (Estimable)** rules of INVEST. Split large **Epics** into vertical slices (e.g., profile creation, follow button, feed pagination) before pulling them into a Sprint.

> [!TIP]
> Even in Agile projects, keep a lightweight **"Living SRS"** (architecture decision records + API contracts + NFR table) so new hires don't have to reconstruct system behavior from 800 closed Jira tickets.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| SRS gives legal clarity and auditability for fixed contracts | Heavyweight SRS documents go stale quickly if not maintained |
| User Stories keep focus squarely on customer value | Stories without Acceptance Criteria lead to endless mid-sprint rework |
| Gherkin \`Given/When/Then\` bridges business analysts and automated tests | Splitting complex backend work into vertical stories takes practice |

**Real-world uses:** ISO-certified aerospace/medical specifications (SRS), Jira/Linear Agile backlogs (User Stories), and Behavior-Driven Development tools like Cucumber/Behave (Gherkin).

---

### 7. Quick Interview & Revision Q&A

:::qa Why is the "so that <benefit>" clause in a User Story so important?
It explains why the request matters and lets engineers suggest simpler ways to achieve the same goal.
:::

:::qa What is the difference between a Definition of Done (DoD) and Acceptance Criteria?
**Acceptance criteria** describe observable outcomes for an item, such as rejecting an expired code. In Scrum the **Definition of Done** describes the quality the Increment must meet. An item can pass its example scenarios and still lack a required integration test.
:::

:::qa Can you use both an SRS and User Stories on the same project?
Yes. Many regulated Agile teams maintain a concise baseline SRS for compliance and system-wide NFRs while executing day-to-day delivery through Sprint User Stories linked back to SRS IDs.
:::
`,

  "swe-07": `
## Requirements Elicitation, Validation & Traceability — Complete Guide

Requirements are rarely handed to engineers in a neat binder. Users often struggle to articulate what they need, stakeholders disagree on priorities, and hidden constraints surface mid-project. **Requirements Engineering (RE)** solves this through four disciplined activities: **Elicitation**, **Analysis & Prioritization**, **Validation**, and **Traceability**.

> [!NOTE]
> Elicitation gathers needs, prioritization ranks them, specification records them and validation checks them with users. Traceability connects those needs to evidence throughout development.

---

### 1. The Requirements Engineering Pipeline

\`\`\`mermaid
flowchart LR
    E["1. Elicitation (Interviews, Observation)"] --> A["2. Analysis & MoSCoW Prioritization"]
    A --> S["3. Specification (SRS / Stories)"]
    S --> V["4. Validation (Reviews, Prototypes)"]
    V --> T["5. Traceability (RTM & Change Control)"]
    V -.->|"Gaps Found"| E
\`\`\`

---

### 2. Elicitation Techniques Compared

| Technique | How It Works | Best Used When | Watch Out For |
| --- | --- | --- | --- |
| **Interviews** | 1-on-1 structured or open Q&A with domain experts | Deep domain rules and edge cases | Stakeholders may forget routine tacit steps |
| **JAD Workshops** | Facilitated group session with cross-functional reps | Resolving conflicting priorities quickly | Loudest voice in the room dominating |
| **Observation / Ethnography** | Shadowing real users in their actual workplace | Discovering workarounds users never mention | Users may alter habits while watched |
| **Prototyping / Wireframes** | Interactive mockups for early visual reaction | Unclear UI workflows ("I'll know it when I see it") | Mistaking mockup for finished software |
| **Surveys / Questionnaires** | Structured forms sent to hundreds of users | Gathering quantitative stats across large groups | Low response rates and vague answers |

---

### 3. Prioritizing Scope with MoSCoW

When everything is marked "High Priority," nothing is prioritized. **MoSCoW** forces honest trade-offs:

- **M — Must Have:** Non-negotiable for launch (legal, safety, or core workflow). Without it, the release fails.
- **S — Should Have:** Important and high-value, but a temporary workaround exists if delayed.
- **C — Could Have:** Nice-to-have polish included only if time and budget remain.
- **W — Won't Have (this time):** Explicitly deferred to prevent **scope creep**.

---

### 4. Worked Example: Requirements Traceability Matrix (RTM)

A **Requirements Traceability Matrix (RTM)** links every requirement forward to design, code, and test cases—and backward from tests/code to the originating requirement.

| Req ID | Priority | Design Spec | Code Module | Test Case | Test Status | Coverage |
| --- | --- | --- | --- | --- | --- | --- |
| \`REQ-01\` | Must | \`DES-Auth\` | \`auth.py\` | \`TC-101\` | PASS | Covered |
| \`REQ-02\` | Must | \`DES-Pay\` | \`billing.py\` | \`TC-204\` | PASS | Covered |
| \`REQ-03\` | Should | \`DES-PDF\` | \`invoice.py\` | \`TC-309\` | FAIL | Covered (Blocked) |
| \`REQ-04\` | Must | \`DES-Audit\` | \`audit.py\` | *(None)* | — | **GAP!** |

- **Test-link coverage** is \`3 / 4 = 75%\`. Two requirements have a passing test, one has a failed test and one has no test link.
- **Release readiness** depends on policy. Here all Must items need passing tests. Resolve the missing audit test and decide explicitly whether to fix or defer the failing invoice feature.

---

### 5. Runnable Python Example: Automated RTM Auditor

\`\`\`python
requirements = {"REQ-01", "REQ-02", "REQ-03", "REQ-04"}

# Map each test case to the requirement IDs it verifies
test_links = {
    "TC-101": ["REQ-01"],
    "TC-204": ["REQ-02"],
    "TC-309": ["REQ-03"],
    "TC-999": ["REQ-99"],  # References a non-existent / removed requirement!
}

covered_reqs = {req for reqs in test_links.values() for req in reqs}
missing_tests = sorted(requirements - covered_reqs)
orphan_links = sorted(covered_reqs - requirements)
coverage_pct = (len(requirements & covered_reqs) / len(requirements)) * 100

print(f"Requirement Test Coverage: {coverage_pct:.1f}%")
print("Uncovered Requirements (Gaps):", missing_tests)
print("Unknown requirement IDs:", orphan_links)
# Output:
# Requirement Test Coverage: 75.0%
# Uncovered Requirements (Gaps): ['REQ-04']
# Unknown requirement IDs: ['REQ-99']
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Accepting verbal "hallway requests" directly into code (Scope Creep)
# Result: Untracked features break schedules and have no tests or ownership.
scope_creep = {"approved": ["REQ-01", "REQ-02"], "built": ["REQ-01", "REQ-02", "DARK-MODE-SURPRISE"]}

# Illustrative schedule check only. Approval also depends on priority, risk and cost.
def evaluate_change_request(req_id, impact_days, remaining_buffer_days):
    if impact_days <= remaining_buffer_days:
        return f"{req_id}: APPROVE for current release"
    return f"{req_id}: DEFER to Won't-Have (next release) or trade out equal scope"

print(evaluate_change_request("REQ-05", impact_days=4, remaining_buffer_days=2))
# Output: REQ-05: DEFER to Won't-Have (next release) or trade out equal scope
\`\`\`

> [!WARNING]
> A missing link can indicate unrequested work or outdated records. Investigate before removing a feature.

> [!TIP]
> During **Requirements Validation**, walk stakeholders through **concrete edge-case scenarios** (*"What happens if a user cancels a payment while offline?"*) rather than asking *"Does this 40-page document look okay?"*

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Dramatically reduces rework caused by misunderstood needs | Maintaining manual spreadsheet RTMs becomes tedious on fast teams |
| Trace links help identify affected code and tests | Stakeholders may resist deferring work |
| Links help reviewers locate evidence | Formal reviews take time |

Teams can link issue IDs, source changes and test runs to review the impact of changing a requirement.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between Forward Traceability and Backward Traceability?
Forward tracing follows a need into design, implementation and tests. Backward tracing starts from an artifact and looks for its justification. Both depend on accurate records.
:::

:::qa Why is shadowing/observation often more revealing than interviews alone?
Experienced users automate routine workarounds in their heads and forget to mention them in interviews. Watching them work for 30 minutes immediately exposes sticky notes, spreadsheets, and hidden bottlenecks.
:::

:::qa How does Requirements Validation differ from Software Testing?
Requirements validation checks whether requirements describe what stakeholders need. Testing can examine documents or execute software to find defects and assess quality. A review of acceptance examples can contribute to both.
:::
`,

  "swe-08": `
## Feasibility Study, Estimation & Risk Management — Complete Guide

**Feasibility** asks if a project is worth attempting. **Estimation** describes likely duration and cost. **Risk management** identifies what could change those estimates and how the team will respond.

> [!NOTE]
> Think of launching a space mission: **Feasibility** checks if physics and budget allow reaching orbit; **Estimation** calculates fuel and timeline with uncertainty margins; **Risk Management** prepares backup thrusters and abort plans before ignition.

---

### 1. Feasibility Study: The TELOS Framework

A feasibility study evaluates viability across five dimensions before full funding is committed:

| Dimension | Core Question | Example Red Flag |
| --- | --- | --- |
| **T — Technical** | Do the technology, APIs, and team skills exist? | Requires real-time ML inference on a 10-year-old offline device |
| **E — Economic** | Do expected benefits (ROI / NPV / Payback) justify cost? | Costs \$500k to build but saves only \$40k/year |
| **L — Legal** | Which regulations, licenses and contractual restrictions apply? | No documented basis for processing sensitive data |
| **O — Operational** | Will real users and staff actually adopt it? | Warehouse staff refuse a workflow that slows scanning by 30% |
| **S — Schedule** | Can it realistically ship before the hard deadline? | Regulatory deadline is in 8 weeks; minimum build is 6 months |

---

### 2. Effort & Schedule Estimation Techniques

| Method | How It Works | Best For |
| --- | --- | --- |
| **Three-point (PERT)** | Combines optimistic, most likely and pessimistic durations | Exploring uncertainty under stated assumptions |
| **COCOMO (Basic)** | Parametric formula based on estimated size in \`KLOC\` (thousands of lines) | Early macro-level effort & staffing sanity checks |
| **Planning Poker** | Team consensus using Fibonacci story points (\`1, 2, 3, 5, 8, 13\`) | Agile Sprint estimation with shared team calibration |
| **Analogous / Historical** | Scales effort from a completed similar past project | Organizations with strong historical delivery logs |

---

### 3. Worked Calculations: PERT & Basic COCOMO

#### A. Three-Point PERT Estimation
For this example assume a fixed chain of independent tasks. Classic PERT approximates each mean and standard deviation. Parallel paths need separate scheduling analysis.

\`\`\`text
E = (O + 4M + P) / 6        SD = (P - O) / 6        Var = SD²
Project Total E = Σ Eᵢ      Project SD = √(Σ Varᵢ)
\`\`\`

| Task | Optimistic (\`O\`) | Most Likely (\`M\`) | Pessimistic (\`P\`) | Expected \`E\` (days) | \`SD\` (days) | Variance \`SD²\` |
| --- | --- | --- | --- | --- | --- | --- |
| Auth API | \`4\` | \`6\` | \`14\` | \`7.0\` | \`1.67\` | \`2.78\` |
| Payment UI | \`3\` | \`5\` | \`7\` | \`5.0\` | \`0.67\` | \`0.44\` |
| DB Migration | \`2\` | \`4\` | \`12\` | \`5.0\` | \`1.67\` | \`2.78\` |
| **Project Total** | — | — | — | **\`17.0\` days** | **\`√6.0 = 2.45\`** | **\`6.00\`** |

Assuming independent durations on a fixed path and an approximately normal total, the mean plus or minus two standard deviations gives a rough planning range of **12.1 to 21.9 days**. Three skewed or correlated tasks may fall outside it more often. This is an estimate of duration, not a confidence interval for the mean.

#### B. Basic COCOMO (Organic Mode)
For a small, experienced team building a \`10 KLOC\` organic project (\`a = 2.4, b = 1.05, c = 2.5, d = 0.38\`):

| Metric | Formula | Value for \`10 KLOC\` |
| --- | --- | --- |
| **Effort (Person-Months)** | \`2.4 × (10 ^ 1.05)\` | **\`26.93\` PM** |
| **Development Time** | \`2.5 × (26.93 ^ 0.38)\` | **\`8.74\` months** |
| **Average Team Size** | \`Effort / Time\` | **\`3.08\` engineers** |

---

### 4. Risk Management: The RMMM Strategy

A risk plan describes mitigation, monitoring and management. For a vendor delay, identify an alternative, check progress weekly and assign an owner to switch suppliers if a milestone slips. Four possible responses follow.
1. **Avoid:** Change scope or architecture to eliminate the risk entirely.
2. **Mitigate:** Take early action to lower probability or impact (e.g., load-test early).
3. **Transfer:** Shift financial impact via SLAs, managed cloud services, or insurance.
4. **Accept:** Acknowledge low-exposure risks and keep a contingency buffer ready.

---

### 5. Runnable Python Example: PERT & Basic COCOMO Estimator

\`\`\`python
import math

def pert_project(tasks):
    total_e = 0.0
    total_var = 0.0
    for name, o, m, p in tasks:
        e = (o + 4 * m + p) / 6.0
        sd = (p - o) / 6.0
        total_e += e
        total_var += sd ** 2
        print(f"{name:<14} | E={e:.1f}d | SD={sd:.2f}d")
    proj_sd = math.sqrt(total_var)
    return total_e, proj_sd

def basic_cocomo_organic(kloc):
    effort_pm = 2.4 * (kloc ** 1.05)
    dev_months = 2.5 * (effort_pm ** 0.38)
    avg_staff = effort_pm / dev_months
    return effort_pm, dev_months, avg_staff

tasks = [("Auth API", 4, 6, 14), ("Payment UI", 3, 5, 7), ("DB Migration", 2, 4, 12)]
e_total, sd_total = pert_project(tasks)
print(f"PERT Total: {e_total:.1f}d +/- {2 * sd_total:.2f}d (rough range: {e_total - 2*sd_total:.1f} to {e_total + 2*sd_total:.1f}d)")

pm, months, staff = basic_cocomo_organic(10)
print(f"COCOMO (10 KLOC Organic): Effort={pm:.2f} PM, Time={months:.2f} mo, Staff={staff:.2f}")
# Output:
# Auth API       | E=7.0d | SD=1.67d
# Payment UI     | E=5.0d | SD=0.67d
# DB Migration   | E=5.0d | SD=1.67d
# PERT Total: 17.0d +/- 4.90d (rough range: 12.1 to 21.9d)
# COCOMO (10 KLOC Organic): Effort=26.93 PM, Time=8.74 mo, Staff=3.08
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Ignoring the coordination cost described by Brooks’s Law.
# Communication channels grow quadratically: n * (n - 1) / 2
def comm_channels(n):
    return n * (n - 1) // 2

print("4 engineers ->", comm_channels(4), "communication paths")    # 6
print("12 engineers ->", comm_channels(12), "communication paths")  # 66 (11x more!)

# RIGHT: Cut scope or parallelize genuinely independent modules instead of throwing headcount at a late project
\`\`\`

> [!WARNING]
> **Brooks's Law:** *"Adding manpower to a late software project makes it later."* New engineers consume existing engineers' time for onboarding and multiply coordination overhead (\`n(n - 1)/2\` paths).

> [!TIP]
> Always present estimates as a **range with assumptions** (*"15–22 days assuming the payment sandbox API is ready by Monday"*), never as a single point commitment.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Early feasibility checks can prevent wasted effort | Limited information makes initial estimates uncertain |
| PERT explicitly surfaces pessimistic tail risks | COCOMO's \`KLOC\` metric varies wildly across languages (Python vs. C++) |
| Risk registers convert panic into calm pre-planned contingencies | Teams often forget to update risk registers after kickoff |

**Real-world uses:** Enterprise IT capital budgeting (TELOS), construction/aerospace and complex platform migrations (PERT), and SaaS quarterly roadmapping (Planning Poker + risk buffers).

---

### 8. Quick Interview & Revision Q&A

:::qa What is the "Cone of Uncertainty" in software estimation?
Early estimates often span a wide range. Resolving open decisions and observing delivery can narrow that range. No fixed factor bounds every project.
:::

:::qa Why does PERT weight the Most Likely estimate (\`M\`) by 4 instead of taking a simple average?
Classic PERT gives the most likely estimate four times the weight of each endpoint. This is a modeling assumption. Check it against historical durations, especially for skewed work.
:::

:::qa What is the difference between a Risk and an Issue?
A risk is uncertain. An issue already exists and needs a response proportionate to its impact.
:::
`,

  "swe-09": `
## Modularity, Abstraction, Cohesion & Coupling — Complete Guide

A module groups related decisions. **Abstraction** selects what a caller needs to know. **Information hiding** keeps changeable details private. Aim for related responsibilities within each module and few assumptions across boundaries.

> [!NOTE]
> Imagine a well-organized kitchen: the **coffee station** keeps grinder, beans, and mugs together (**High Cohesion**), while upgrading your toaster does not force you to rewire the fridge (**Low Coupling**).

---

### 1. Core Design Pillars

| Principle | Meaning | Practical Test |
| --- | --- | --- |
| **Modularity** | Dividing a system into discrete, named components with clear boundaries | Can a teammate own one module without reading the entire codebase? |
| **Abstraction** | Exposing *what* a module does while hiding *how* it does it | Can you swap SQLite for PostgreSQL without changing callers? |
| **Cohesion** | How closely related the responsibilities *inside* a single module are | Can you describe the module's job in one crisp sentence without "and"? |
| **Coupling** | How tightly *different* modules depend on each other's internals | If Module A changes its data structure, how many other modules break? |

---

### 2. The Cohesion & Coupling Quality Spectra

#### Cohesion (Best -> Worst)
| Level | Description | Verdict |
| --- | --- | --- |
| **Functional** | Every part contributes to one single well-defined task (e.g., \`calculate_tax\`) | **Best** |
| **Sequential** | Output of one part feeds directly as input to the next (pipeline) | Good |
| **Communicational** | Elements operate on the same data structure (e.g., \`UserRepository\`) | Good |
| **Procedural / Temporal** | Grouped only because they run in sequence or at startup (\`init_all()\`) | Mediocre |
| **Logical / Coincidental** | Logical grouping collects similar operations selected by a flag. Coincidental grouping bundles unrelated helpers. | Usually weak |

#### Coupling (Best -> Worst)
| Level | Description | Verdict |
| --- | --- | --- |
| **Data Coupling** | Modules pass only simple primitive/value parameters | **Best** |
| **Stamp Coupling** | Modules pass a whole record/object when only 1 field is needed | Acceptable |
| **Control Coupling** | Caller passes a flag (\`mode="fast"\`) to dictate internal branching | Caution |
| **Common / Global** | Multiple modules read and mutate shared global state | Poor |
| **Content Coupling** | One module directly modifies another module's private internals | **Worst** |

---

### 3. Worked Calculation: Robert C. Martin's Instability Metric

Software architects quantify coupling using **Afferent Coupling (\`Ca\`)** (incoming dependents) and **Efferent Coupling (\`Ce\`)** (outgoing dependencies):

\`\`\`text
Instability (I) = Ce / (Ca + Ce)     (0.0 = Maximally Stable, 1.0 = Maximally Unstable)
\`\`\`

| Module | Incoming (\`Ca\`) | Outgoing (\`Ce\`) | Instability \`I = Ce / (Ca + Ce)\` | Architectural Role |
| --- | --- | --- | --- | --- |
| \`core_money\` | \`4\` | \`0\` | **\`0.00\`** | Four modules depend on it |
| \`order_service\` | \`1\` | \`3\` | **\`0.75\`** | Coordinates three modules |
| \`checkout_ui\` | \`0\` | \`2\` | **\`1.00\`** | No incoming dependencies |

The table uses the graph below. A lower instability score means more incoming dependencies relative to outgoing ones. It tells us nothing about actual change frequency. An isolated module gives 0/0, so the script uses 0 by convention.

---

### 4. Runnable Python Example: Module Instability Analyzer

\`\`\`python
dependencies = {
    "core_money": [],
    "tax_rules": ["core_money"],
    "inventory": ["core_money"],
    "order_service": ["core_money", "tax_rules", "inventory"],
    "checkout_ui": ["order_service", "core_money"],
}

def analyze_coupling(graph):
    ca = {mod: 0 for mod in graph}
    for mod, deps in graph.items():
        for target in deps:
            ca[target] += 1
    for mod, deps in graph.items():
        ce = len(deps)
        total = ca[mod] + ce
        instability = ce / total if total else 0.0
        print(f"{mod:<15} | Ca={ca[mod]} | Ce={ce} | Instability={instability:.2f}")

analyze_coupling(dependencies)
# Output:
# core_money      | Ca=4 | Ce=0 | Instability=0.00
# tax_rules       | Ca=1 | Ce=1 | Instability=0.50
# inventory       | Ca=1 | Ce=1 | Instability=0.50
# order_service   | Ca=1 | Ce=3 | Instability=0.75
# checkout_ui     | Ca=0 | Ce=2 | Instability=1.00
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Low cohesion + global coupling (one function validates, saves, emails, and mutates a global)
LAST_TOTAL = 0
def process_everything(order):
    global LAST_TOTAL
    if order["total"] <= 0:
        raise ValueError("Invalid")
    LAST_TOTAL = order["total"] * 1.1
    print("Saved to DB and sent email for", LAST_TOTAL)

# RIGHT: High cohesion, data-coupled pure functions with explicit inputs/outputs
def calculate_total(subtotal, tax_rate):
    if subtotal <= 0:
        raise ValueError("Subtotal must be positive")
    return round(subtotal * (1 + tax_rate), 2)

print("Order total:", calculate_total(100.0, 0.10))  # 110.0
\`\`\`

> [!WARNING]
> **The \`utils.py\` Dumping Ground:** Creating a catch-all \`helpers.py\` or \`utils.py\` containing date formatting, SQL queries, and email templates produces **coincidental cohesion** and turns that file into a merge-conflict magnet.

> [!TIP]
> **Information Hiding Test:** Ask yourself *"If I change this internal data structure from a list to a dictionary, how many files need edits?"* If the answer is "1 file," your abstraction boundary is healthy.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages of High Cohesion / Low Coupling | Limitations |
| --- | --- |
| Localized bug fixes and safe refactoring | Over-fragmenting into hundreds of tiny 3-line files hurts readability |
| Enables parallel development across teams | Designing clean abstractions requires upfront domain understanding |
| Makes unit testing trivial with simple inputs | Premature generalization ("speculative abstraction") adds needless layers |

**Real-world uses:** Operating system kernels (device driver abstractions), Python's standard library modules (\`json\`, \`pathlib\`, \`hashlib\`), and plugin architectures in VS Code and browsers.

---

### 7. Quick Interview & Revision Q&A

:::qa Why can't we achieve literally ZERO coupling in a real application?
Modules must communicate to do useful work; zero coupling would mean completely disconnected programs. The goal is **low, explicit coupling** through narrow, stable interfaces rather than zero coupling.
:::

:::qa How does high cohesion naturally reduce coupling?
When each module focuses on one clear responsibility and encapsulates its own data, other modules only need to call a small public API instead of reaching into multiple scattered places.
:::

:::qa What is the Law of Demeter ("Principle of Least Knowledge")?
A module should only talk to its immediate collaborators—avoiding long chains like \`order.customer.address.city.zip_code\`—because reaching deep through object graphs tightly couples callers to internal structure.
:::
`,

  "swe-10": `
## Architectural Styles (Layered, Hexagonal, Microservices & Event-Driven) — Complete Guide

**Software Architecture** defines the high-level structure of a system: how components are organized, how they communicate, and which quality attributes (latency, scalability, testability, deployability) the system optimizes. Choosing the wrong architectural style is expensive because it is the hardest decision to reverse later.

> [!NOTE]
> Think of city planning: **Layered** is a neat multi-story building; **Hexagonal** puts the business core in a vault with pluggable adapters; **Microservices** is a neighborhood of independent shops talking over roads; **Event-Driven** is a postal/broadcast network where shops react to announcements asynchronously.

---

### 1. Comparing Four Major Architectural Styles

| Style | Core Idea | Key Strengths | Key Trade-offs |
| --- | --- | --- | --- |
| **Layered** | Logical UI, business and data layers can share one deployment or occupy separate physical tiers | Clear responsibilities | Excess forwarding between layers |
| **Hexagonal** | Adapters implement or call interfaces owned by the core | Test rules in isolation | A new database can still require migration and different transaction handling |
| **Microservices** | Independently deployable services owning private data | Independent team scaling, fault isolation, polyglot tech | Distributed systems complexity: network latency, tracing, eventual consistency |
| **Event-Driven (EDA)** | Producers emit immutable events to a broker; consumers react | High throughput, loose temporal coupling, natural scalability | Harder debugging, out-of-order events, duplicate delivery handling |

---

### 2. Visualizing Hexagonal Architecture (Ports & Adapters)

\`\`\`mermaid
flowchart LR
    WEB["REST API (Driving Adapter)"] --> IP["Input Port (Use Case Interface)"]
    CLI["CLI Tool (Driving Adapter)"] --> IP
    IP --> CORE["Core Domain Logic (Pure Business Rules)"]
    CORE --> OP["Output Port (Repository / Notifier Interface)"]
    OP --> DB["PostgreSQL (Driven Adapter)"]
    OP --> MAIL["SMTP / Mock (Driven Adapter)"]
\`\`\`

The arrows show runtime calls. In source code the core defines the interfaces and the outer adapters depend on them. A fake can test the order logic. An integration test must still check the actual database or email adapter.

---

### 3. Worked Calculation: Synchronous Microservices Availability & Latency Tax

Assume all services are required, their outages are independent and each is available 99.9% of the time. The following estimates ignore retries and shared infrastructure. A contractual target alone cannot tell us actual availability.

\`\`\`text
Combined availability = p ^ N for N independent, equally available services that must all respond
\`\`\`

| Architecture | Required dependencies | Assumed availability each | Combined availability | Expected annual downtime |
| --- | --- | --- | --- | --- |
| Modular Monolith | \`1\` | \`99.9%\` | **\`99.90%\`** | \`525.6 min\` |
| 4 Synchronous Microservices | \`4\` | \`99.9%\` | **\`99.60%\`** (\`0.999^4\`) | \`2,099.2 min\` (4× worse!) |
| 10 Synchronous Microservices | \`10\` | \`99.9%\` | **\`99.00%\`** (\`0.999^10\`) | \`5,232.4 min\` (10× worse!) |

This is why mature microservices architectures pair with **Event-Driven async messaging**, **circuit breakers**, and **graceful degradation** so one slow service doesn't take down checkout.

---

### 4. Runnable Python Example: Hexagonal Port/Adapter & Serial SLA Calculator

\`\`\`python
from typing import Protocol

# Output Port (Interface owned by Core Domain)
class NotifierPort(Protocol):
    def send(self, recipient: str, message: str) -> None: ...

# Core Domain Use Case (Zero framework or SMTP dependencies!)
def place_order(order_id: str, email: str, notifier: NotifierPort) -> str:
    notifier.send(email, f"Order {order_id} confirmed!")
    return f"CONFIRMED:{order_id}"

# Driven Adapter for fast unit tests
class InMemoryNotifier:
    def __init__(self):
        self.sent = []
    def send(self, recipient: str, message: str) -> None:
        self.sent.append((recipient, message))

fake_notifier = InMemoryNotifier()
result = place_order("ORD-42", "ada@example.com", fake_notifier)
print("Result:", result, "| Sent count:", len(fake_notifier.sent))

# Serial Microservice Availability Calculation
for n in (1, 4, 10):
    combined = (0.999 ** n) * 100
    downtime_min = (1 - 0.999 ** n) * 525_600
    print(f"N={n:<2} services @ 99.9% -> Combined={combined:.2f}% ({downtime_min:.1f} min/yr)")
# Output:
# Result: CONFIRMED:ORD-42 | Sent count: 1
# N=1  services @ 99.9% -> Combined=99.90% (525.6 min/yr)
# N=4  services @ 99.9% -> Combined=99.60% (2099.2 min/yr)
# N=10 services @ 99.9% -> Combined=99.00% (5232.4 min/yr)
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Building a "Distributed Monolith" — microservices that share the same database tables
# Result: Worst of both worlds (network latency + tight schema coupling + lockstep deploys).
bad_design = {"order_svc": "shared_prod_db.users", "billing_svc": "shared_prod_db.users"}

# RIGHT: Start with a clean Modular Monolith; extract a microservice only when
# scaling, team autonomy, or fault isolation truly demands a separate database & deploy unit.
good_design = {"order_svc": "orders_db (owns orders)", "billing_svc": "billing_db (via OrderPlaced event)"}
print("Database-per-service enforced:", good_design)
\`\`\`

> [!WARNING]
> **Service boundaries have costs.** Before splitting a small product across services, compare the benefit of independent scaling or releases with the cost of deployment, monitoring and debugging across processes.

> [!TIP]
> You can **combine styles**: run a **Microservice** internally structured with **Hexagonal Architecture**, publishing domain events to an **Event-Driven** broker like Kafka or RabbitMQ.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Architectural styles give proven blueprints for recurring NFR challenges | Every style adds structural trade-offs (simplicity vs. scale) |
| Hexagonal isolates business logic from framework churn | Microservices require mature CI/CD, observability, and DevOps culture |
| Event-Driven absorbs massive traffic spikes smoothly via queues | Eventual consistency complicates user-facing "read-your-own-writes" UX |

**Real-world uses:** E-commerce & fintech backends (Modular Monolith / Hexagonal), Netflix & Uber global platforms (Microservices + EDA), and real-time fraud detection / IoT telemetry (Event-Driven).

---

### 7. Quick Interview & Revision Q&A

:::qa What is a "Modular Monolith" and why is it so popular today?
A modular monolith deploys as one unit with explicit internal module boundaries. Later extraction may require separating transactions, data ownership and failure handling.
:::

:::qa In Hexagonal Architecture, what is the difference between a Driving Adapter and a Driven Adapter?
A **Driving (Primary) Adapter** initiates calls *into* the domain core (e.g., HTTP controller, CLI, GraphQL resolver). A **Driven (Secondary) Adapter** is called *by* the domain core to talk to external systems (e.g., PostgreSQL repository, Stripe gateway, email sender).
:::

:::qa Why must Event-Driven consumers be idempotent?
With at-least-once delivery, a retry can repeat an event. An idempotent handler leaves the intended effect unchanged on repetition. For a local credit, record the unique event ID and update the balance in the same transaction. External payments need coordination with the provider.
:::
`,

  "swe-11": `
## UML Modeling, Interfaces & Design Patterns — Complete Guide

Before writing thousands of lines of code, engineers need a shared visual language to sketch structure and behavior (**UML**) and a shared vocabulary of battle-tested solutions to recurring design problems (**Design Patterns**). Paired with clean **Interfaces**, they turn messy ad-hoc classes into extensible, readable software.

> [!NOTE]
> **UML** is the blueprint notation architects draw on a whiteboard. **Interfaces** are the electrical outlet standards that let any plug fit any wall. **Design Patterns** are proven architectural recipes (like a suspension bridge or spiral staircase) you reuse instead of reinventing from scratch.

---

### 1. Essential UML Diagrams (Structural vs. Behavioral)

UML (Unified Modeling Language) divides into **Structural** diagrams (static snapshots) and **Behavioral** diagrams (dynamic flows over time):

| Category | Diagram | What It Shows | When to Draw It |
| --- | --- | --- | --- |
| **Structural** | **Class Diagram** | Classes, attributes, methods, inheritance, composition | Designing domain models and interfaces |
| **Structural** | **Component Diagram** | High-level modules, APIs, and dependencies | Explaining system boundaries to teams |
| **Behavioral** | **Sequence Diagram** | Time-ordered message exchanges between actors/services | Tracing API calls, auth flows, and timeouts |
| **Behavioral** | **State Diagram** | Valid states and transitions (e.g., Order: \`Draft -> Paid -> Shipped\`) | Preventing illegal state transitions |
| **Behavioral** | **Use Case Diagram** | Actors and high-level goals the system supports | Aligning scope with non-technical stakeholders |

---

### 2. Example UML Sequence Diagram: Checkout Payment Flow

\`\`\`mermaid
sequenceDiagram
    actor User
    participant API as CheckoutAPI
    participant Pay as PaymentGateway
    participant DB as OrderDB

    User->>API: POST /checkout (cart, promo)
    API->>Pay: charge(amount, token)
    alt Payment Approved
        Pay-->>API: 200 OK (tx_id)
        API->>DB: save_order(status="PAID")
        API-->>User: 201 Created (receipt)
    else Payment Declined
    Pay-->>API: declined (reason)
    API-->>User: 422 Unprocessable Content (decline details)
    end
\`\`\`

---

### 3. Interfaces & The Gang of Four (GoF) Design Patterns

Programming to an **interface** (not a concrete implementation) lets you swap algorithms, mock dependencies in tests, and add new behaviors without editing existing code (**Open/Closed Principle**).

| Family | Pattern | Problem It Solves | Classic Real-World Example |
| --- | --- | --- | --- |
| **Creational** | **Factory Method** | Subclasses choose which product to create | PDF and CSV report jobs override \`create_exporter()\` |
| **Creational** | **Builder** | Constructs complex objects step-by-step cleanly | SQL query builders, HTTP request builders |
| **Structural** | **Adapter** | Translates an incompatible third-party API to your interface | Wrapping legacy XML payment API as \`PaymentPort\` |
| **Structural** | **Decorator** | Adds behavior (caching, logging, retries) dynamically | Python \`@functools.lru_cache\`, HTTP middleware |
| **Behavioral** | **Strategy** | Swaps interchangeable algorithms at runtime | Shipping rate calculators, sorting comparators |
| **Behavioral** | **Observer** | Notifies multiple subscribers automatically on state change | UI event listeners, pub/sub notifications |

---

### 4. Runnable Python Example: The Strategy Pattern via Protocol Interface

\`\`\`python
from typing import Protocol

class DiscountStrategy(Protocol):
    def apply(self, subtotal: float) -> float: ...

class NoDiscount:
    def apply(self, subtotal: float) -> float:
        return subtotal

class PercentDiscount:
    def __init__(self, pct: float):
        if not 0 <= pct <= 100:
            raise ValueError("Expected percentage from 0 to 100")
        self.pct = pct
    def apply(self, subtotal: float) -> float:
        return round(subtotal * (1 - self.pct / 100.0), 2)

class FlatThresholdDiscount:
    def __init__(self, min_spend: float, off: float):
        if not 0 <= off <= min_spend:
            raise ValueError("Discount must fit within the minimum spend")
        self.min_spend = min_spend
        self.off = off
    def apply(self, subtotal: float) -> float:
        return round(subtotal - self.off, 2) if subtotal >= self.min_spend else subtotal

def checkout_total(subtotal: float, strategy: DiscountStrategy) -> float:
    return strategy.apply(subtotal)

print("Regular:  ", checkout_total(120.0, NoDiscount()))
print("VIP 15%:  ", checkout_total(120.0, PercentDiscount(15)))
print("\$20 off:  ", checkout_total(120.0, FlatThresholdDiscount(100, 20)))
# Output:
# Regular:   120.0
# VIP 15%:   102.0
# \$20 off:   100.0
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Giant if/elif chain that must be edited every time marketing adds a new promo
def bad_discount(subtotal, kind):
    if kind == "none":
        return subtotal
    elif kind == "vip15":
        return subtotal * 0.85
    elif kind == "flat20":
        return subtotal - 20 if subtotal >= 100 else subtotal
    # Every new promo modifies this function and risks breaking existing branches!

# RIGHT: Register Strategy objects in a map (Open for extension, closed for modification)
STRATEGIES = {"none": NoDiscount(), "vip15": PercentDiscount(15), "flat20": FlatThresholdDiscount(100, 20)}
print("Lookup VIP:", checkout_total(200.0, STRATEGIES["vip15"]))  # 170.0
\`\`\`

> [!WARNING]
> **Patternitis (Over-Engineering):** Forcing a \`AbstractSingletonProxyFactoryBean\` onto a 20-line script makes code harder to read, not better. Apply a Design Pattern only when real variation or duplication justifies the abstraction.

> [!TIP]
> **Prefer Composition over Inheritance:** Deep inheritance trees (\`Vehicle -> LandVehicle -> MotorVehicle -> ElectricSUV\`) become brittle quickly. Composing small interfaces (like passing a \`DiscountStrategy\` object) stays flexible and easy to test.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| UML Sequence & State diagrams expose edge cases before coding | Treating UML as heavy mandatory paperwork leads to outdated diagrams |
| Design Patterns compress hours of architecture discussion into 1 word | Overusing Singleton creates hidden global state that breaks unit tests |
| Interfaces enable mocking, plugins, and clean SOLID boundaries | Too many indirection layers make "Go to Definition" navigation tedious |

**Real-world uses:** Web middleware pipelines (Decorator/Chain of Responsibility), React/DOM events (Observer), scikit-learn's uniform \`.fit()/.predict()\` API (Strategy/Template Method), and payment gateway SDK wrappers (Adapter).

---

### 7. Quick Interview & Revision Q&A

:::qa What is the difference between Composition and Aggregation in UML Class Diagrams?
A filled diamond marks a composite owner. A part belongs to at most one composite at a time. Deleting the composite deletes attached parts, though a part can be detached first. A hollow diamond denotes shared aggregation. Specify any lifecycle rules separately.
:::

:::qa Why is the Singleton pattern often considered an anti-pattern in modern codebases?
Singleton introduces hidden global mutable state, hides dependencies from function signatures, and makes parallel unit tests interfere with each other. Passing a shared instance via **Dependency Injection** is usually cleaner.
:::

:::qa How do Adapter and Decorator patterns differ?
**Adapter** *changes* an object's interface so incompatible code can talk to it. **Decorator** *keeps the exact same interface* while wrapping the object to add extra behavior (such as logging, caching, or authentication).
:::
`,

  "swe-12": `
## Code Quality, Refactoring & Technical Debt — Complete Guide

**Code quality** includes how easily people can understand, test and change code. **Refactoring** improves internal structure while preserving observable behavior. **Technical debt** describes the extra work future changes may require because of design choices.

> [!NOTE]
> A shortcut saves time today. If every change then needs edits in three places, that extra work is the interest. Consolidating the repeated rule pays down the debt.

---

### 1. Common Code Smells & Their Refactoring Fixes

| Code Smell | Symptom | Clean Refactoring Technique |
| --- | --- | --- |
| **Long Method** | 120-line function doing 5 unrelated things | **Extract Function** into named single-purpose helpers |
| **Deep Nesting** | 4+ levels of \`if/else\` pyramids | **Guard Clauses** (early returns for invalid cases) |
| **Magic Numbers** | Raw literals like \`if age >= 18 and score > 0.72:\` | **Introduce Named Constants** (\`MIN_AGE\`, \`PASS_THRESHOLD\`) |
| **Duplicated Code** | Same logic copy-pasted in 4 files | **Extract Shared Utility / Strategy** (DRY) |
| **God Class** | One 2,000-line class holding half the app | **Extract Class** by cohesive domain responsibility |

---

### 2. Quantifying Complexity & Debt: Cyclomatic Complexity & TDR

#### A. McCabe's Cyclomatic Complexity (\`M\`)
Cyclomatic complexity counts the number of **linearly independent execution paths** through a function:

\`\`\`text
For a single connected function with binary decisions, M = 1 + the number of decisions.
The example counts short-circuit operators separately and assumes one function with no nested definitions. It omits constructs such as comprehensions and match statements. The thresholds below illustrate review priorities.
\`\`\`

| Cyclomatic Complexity (\`M\`) | Risk Level | Action |
| --- | --- | --- |
| \`1 – 10\` | Low (Simple & testable) | Healthy—keep it here |
| \`11 – 20\` | Moderate | Split into smaller functions soon |
| \`21 – 50\` | High (Bug magnet) | Prioritize refactoring + add characterization tests |
| \`> 50\` | Many paths to consider | Review branch coverage and consider decomposition |

#### B. Technical Debt Ratio (TDR)
Static analysis tools (like SonarQube) measure debt as a ratio of estimated **Remediation Cost** to total **Development Cost**:

\`\`\`text
TDR = (Remediation Cost / Total Development Cost) × 100%
\`\`\`

| Remediation Effort | Total Dev Effort | TDR | Example grading policy |
| --- | --- | --- | --- |
| \`6\` person-days | \`150\` person-days | **\`4.0%\`** | **A** (\`<= 5%\`) |
| \`12\` person-days | \`150\` person-days | **\`8.0%\`** | **B** (\`above 5% through 10%\`) |
| \`30\` person-days | \`150\` person-days | **\`20.0%\`** | **C** (\`above 10% through 20%\`) |

---

### 3. Martin Fowler's Technical Debt Quadrant

|  | **Reckless** | **Prudent** |
| --- | --- | --- |
| **Deliberate** | *"We don't have time for design or tests."* | *"We must ship for the demo; we'll refactor next Sprint."* |
| **Inadvertent** | *"What's a layered architecture?"* | *"Now that we built it, we see a much cleaner design."* |

---

### 4. Runnable Python Example: AST Cyclomatic Complexity & TDR Analyzer

\`\`\`python
import ast

BRANCH_NODES = (ast.If, ast.For, ast.While, ast.ExceptHandler, ast.IfExp)

def cyclomatic_complexity(source: str) -> int:
    tree = ast.parse(source)
    m = 1
    for node in ast.walk(tree):
        if isinstance(node, BRANCH_NODES):
            m += 1
        elif isinstance(node, ast.BoolOp):
            m += len(node.values) - 1
    return m

sample_fn = """
def shipping_fee(weight, is_vip, country):
    if is_vip or weight <= 0:
        return 0
    if country == "US":
        return 5 if weight < 5 else 12
    return 25
"""

m = cyclomatic_complexity(sample_fn)
tdr = (12 / 150) * 100
print(f"Cyclomatic complexity estimate = {m}")
print(f"Technical Debt Ratio    = {tdr:.1f}% (Grade B)")
# Output:
# Cyclomatic complexity estimate = 5
# Technical Debt Ratio    = 8.0% (Grade B)
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right): Guard Clauses Refactoring

\`\`\`python
# WRONG: Deep arrow-head nesting hides the happy path
def approve_loan_nested(user):
    if user is not None:
        if user["active"]:
            if user["credit_score"] >= 700:
                return "APPROVED"
            else:
                return "LOW_SCORE"
        else:
            return "INACTIVE"
    else:
        return "NO_USER"

# RIGHT: Flat guard clauses — exact same behavior, dramatically easier to read
def approve_loan_clean(user):
    if user is None:
        return "NO_USER"
    if not user["active"]:
        return "INACTIVE"
    if not (user["credit_score"] >= 700):
        return "LOW_SCORE"
    return "APPROVED"

sample_user = {"active": True, "credit_score": 740}
for case in (None, {"active": False}, {"active": True, "credit_score": 699}, {"active": True, "credit_score": 700}, sample_user):
    assert approve_loan_nested(case) == approve_loan_clean(case)
print("Refactored result:", approve_loan_clean(sample_user))  # APPROVED
\`\`\`

> [!WARNING]
> **Refactoring Without Tests = Rewriting Blindly:** Never refactor complex legacy code without first wrapping its current behavior in automated **characterization tests**. Also never mix a huge refactor with a new feature in the same Pull Request—reviewers won't be able to tell what changed intentionally.

> [!TIP]
> Follow the **Boy Scout Rule**: *"Always leave the code slightly cleaner than you found it."* Small, continuous 10-minute cleanups prevent multi-month "Big Rewrite" disasters.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Keeps feature delivery velocity steady over years | Pure refactoring adds no visible user feature today (hard to sell to non-tech leads) |
| Reduces onboarding time and production defect density | Over-refactoring stable code that rarely changes wastes engineering hours |
| Automated linters (Ruff, ESLint, SonarQube) catch regressions in CI | Metrics like Cyclomatic Complexity can be gamed if enforced blindly |

**Real-world uses:** CI quality gates (Ruff/Flake8, SonarQube, CodeClimate), Pull Request checklists, and dedicated 15%–20% engineering capacity per Sprint for paying down high-interest debt.

---

### 7. Quick Interview & Revision Q&A

:::qa What is the strict definition of Refactoring?
Refactoring is restructuring existing internal code to improve readability, modularity, or maintainability **without altering its observable external behavior** (all existing tests and API contracts continue to pass identically).
:::

:::qa When is taking on Technical Debt actually a smart engineering decision?
When it is **Prudent and Deliberate**—for example, shipping a quick experiment to validate whether users want a feature before investing 3 weeks in a scalable architecture, with an explicit plan to pay down or delete the code immediately afterward.
:::

:::qa Why does Cyclomatic Complexity directly inform testing?
Complexity describes independent control-flow paths. Two sequential, independent binary checks have complexity three, yet two tests can cover both outcomes of each check by taking both true and both false. All four outcome combinations require four tests. Branch coverage and complete path coverage answer different questions.
:::
`,

  "swe-13": `
## Verification vs. Validation & Testing Levels — Complete Guide

Verification checks conformance to specified requirements. Validation checks fitness for intended use. The objective of a check determines which question it answers.

> [!NOTE]
> Think of ordering a custom birthday cake: **Verification** checks that the baker followed the written recipe accurately (right flour, exact oven temperature). **Validation** checks that the customer actually loves the flavor and that the cake says the right name!

---

### 1. Verification vs. Validation

| Dimension | Verification | Validation |
| --- | --- | --- |
| **Classic Question** | *"Are we building the product right?"* | *"Are we building the right product?"* |
| **Execution** | Static or dynamic | Static or dynamic |
| **Reference** | Requirements or design | Stakeholder needs and operating context |
| **Techniques** | Design review or automated conformance tests | User walkthrough or operational trial |
| **Timing** | Throughout development | From early prototypes through actual use |

---

### 2. A simplified testing pyramid

Here we group component integration and system integration together. ISTQB distinguishes those two levels. User acceptance testing (UAT) is one form of acceptance testing. Test counts, speeds and ownership below are illustrative.

\`\`\`mermaid
flowchart TB
    AT["4. Acceptance Testing (UAT) - Fewest, Slowest"] --> ST["3. System Testing - Full End-to-End App + NFRs"]
    ST --> IT["2. Integration Testing - Module, API & DB Boundaries"]
    IT --> UT["1. Unit Testing - Most Numerous, Fastest (ms)"]
\`\`\`

| Level | Scope Tested | Who Writes/Runs It | Typical Speed | Example |
| --- | --- | --- | --- | --- |
| **1. Unit Testing** | Single function or class in isolation | Developers | Milliseconds | \`calculate_tax(100, 0.08) == 8.0\` |
| **2. Integration Testing** | Two or more modules, DB, or external APIs | Developers / QA | Seconds | \`OrderService\` saves to real Postgres test container |
| **3. System Testing** | Complete deployed application + NFRs | QA Engineers | Minutes | End-to-end checkout + load test under 500 users |
| **4. Acceptance (UAT)** | Business workflows against user criteria | Product Owner / Users | Hours / Days | Beta users verify payroll export matches tax form |

---

### 3. Worked Calculation: Defect Removal Efficiency (DRE)

For one release, count unique defects removed before release and those discovered in the next 90 days. Assume all pre-release finds were fixed. Undiscovered defects are absent from this estimate.

\`\`\`text
DRE = (Defects Caught Before Release / Total Defects) × 100%
\`\`\`

| Detection Stage | Defects Found | Share of Total |
| --- | --- | --- |
| Unit Tests & Code Review | \`40\` | \`50.0%\` |
| Integration Testing | \`18\` | \`22.5%\` |
| System & Acceptance (UAT) | \`14\` | \`17.5%\` |
| **Escaped to Production** | **\`8\`** | **\`10.0%\`** |
| **Total Defects** | **\`80\`** | **\`100.0%\`** |

- **Pre-release defects caught:** \`40 + 18 + 14 = 72\`
- **DRE** is \`(72 / 80) × 100 = 90%\`. A longer observation window could reveal more escaped defects and reduce the estimate.

---

### 4. Runnable Python Example: Unit Test, Integration Check & DRE Calculator

\`\`\`python
def apply_tax(amount, rate):
    if amount < 0:
        raise ValueError("Negative amount")
    return round(amount * (1 + rate), 2)

def create_receipt(items, rate):
    subtotal = sum(items)
    return {"subtotal": subtotal, "total": apply_tax(subtotal, rate)}

# 1. Unit Test (isolated function)
assert apply_tax(100.0, 0.08) == 108.0

# 2. Integration Test (create_receipt + apply_tax working together)
receipt = create_receipt([40.0, 60.0], 0.08)
assert receipt == {"subtotal": 100.0, "total": 108.0}

# 3. Defect Removal Efficiency (DRE)
caught_pre_release = 40 + 18 + 14
escaped_prod = 8
dre = (caught_pre_release / (caught_pre_release + escaped_prod)) * 100
print(f"All assertions passed! Pre-release DRE = {dre:.1f}%")
# Output: All assertions passed! Pre-release DRE = 90.0%
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Inverted "Ice-Cream Cone" — zero unit tests, relying only on slow manual UI clicks
# Result: 45-minute flaky test runs and bugs found days after writing the code.

# Example mix only. Choose tests for the risks and feedback time of your system.
pyramid_ratio = {"unit_pct": 70, "integration_pct": 20, "e2e_pct": 10}
assert sum(pyramid_ratio.values()) == 100
print("Healthy Testing Pyramid split:", pyramid_ratio)
# Output: Healthy Testing Pyramid split: {'unit_pct': 70, 'integration_pct': 20, 'e2e_pct': 10}
\`\`\`

> [!WARNING]
> **Testing Only the "Happy Path":** Passing \`apply_tax(100, 0.08)\` proves nothing about \`amount = 0\`, negative values, or rounding edge cases like \`0.1 + 0.2\`. Always test error paths and boundary inputs.

> [!TIP]
> Remember Edsger Dijkstra's famous quote: *"Program testing can be used to show the presence of bugs, but never to show their absence."* Pair dynamic testing with static verification (types, linters, peer review).

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Fast unit tests give sub-second feedback on every commit | Over-mocking in unit tests can pass even when real integrations fail |
| Layered levels isolate whether a bug is local logic or an API contract mismatch | End-to-end UI tests are slow and fragile when selectors change |
| UAT prevents shipping technically flawless software that users hate | 100% test coverage still cannot guarantee zero logic or requirement bugs |

**Real-world uses:** CI pipelines running \`pytest\` / \`Jest\` (Unit), Testcontainers with Postgres/Redis (Integration), Playwright/Cypress browser flows (System), and staged customer beta programs (UAT).

---

### 7. Quick Interview & Revision Q&A

:::qa Can a system pass Verification and still fail Validation?
Yes! If the team perfectly implements every line of an SRS that misunderstood what customers actually needed, the software passes Verification (matches the spec) but fails Validation (fails the user).
:::

:::qa What is the difference between Alpha Testing and Beta Testing?
Alpha testing usually happens in the development organization’s environment with people outside the development team. Beta testing lets users try the product in their own environments.
:::

:::qa Why should unit tests avoid touching real networks or filesystems?
Networks and shared files can introduce delays and variability. Use controlled substitutes for narrow logic tests and exercise real dependencies in separate integration tests.
:::
`,

  "swe-14": `
## Black-Box vs. White-Box, Regression & Smoke Testing — Complete Guide

Knowing *when* to test (testing levels) is only half the story—you also need to know *how* to design high-signal test cases. **Black-Box Testing** designs tests purely from external specifications without reading the code, while **White-Box Testing** inspects internal branches and paths. Once code changes, **Smoke**, **Sanity**, and **Regression** testing protect your releases from surprise breakages.

> [!NOTE]
> **Black-Box** tests a car by driving it (press gas -> accelerates, press brake -> stops) without opening the hood. **White-Box** opens the hood to inspect every wire, sensor, and fuel line.

---

### 1. Black-Box vs. White-Box Testing

| Dimension | Black-Box Testing | White-Box (Glass-Box) Testing |
| --- | --- | --- |
| **Code Visibility** | Treats system as an opaque box (specs only) | Full visibility into source code, loops, and branches |
| **Key Techniques** | Equivalence Partitioning, Boundary Value Analysis, Decision Tables | Statement, Branch, Condition, and Path Coverage |
| **Primary Focus** | External behavior, missing features, UX & API contracts | Dead code, hidden branches, security flaws, edge loops |
| **Typical Author** | QA Engineers, Product Analysts, Developers | Developers, Security Engineers |

---

### 2. Smoke vs. Sanity vs. Regression Testing

| Test Type | Scope | Depth | When It Runs | Core Question |
| --- | --- | --- | --- | --- |
| **Smoke Testing** | Broad (core critical flows) | Shallow | Immediately after every new build | *"Is this build stable enough to test further, or is it on fire?"* |
| **Confirmation testing** | Previously failing case | Focused | After a fix | Does the specific failure still occur? |
| **Regression testing** | Previously working behavior | Risk-based subset or full suite | After changes | Did the change damage another behavior? |

---

### 3. Worked Example: Equivalence Partitioning & Boundary Value Analysis (BVA)

Suppose a driver's license portal accepts applicants aged **\`18\` to \`65\` inclusive** (\`18 <= age <= 65\`). Testing every integer from 0 to 100 is wasteful; instead, split inputs into **Equivalence Partitions** and test the exact **Boundaries** where off-by-one bugs (\`<\` vs \`<=\`) hide:

| Partition / Boundary | Input \`age\` | Expected Result | Why This Input Matters |
| --- | --- | --- | --- |
| Below lower boundary | \`17\` | \`False\` (Reject) | Catches wrong lower cutoff |
| Exact lower boundary | \`18\` | \`True\` (Accept) | Catches \`age > 18\` off-by-one bug |
| Just inside lower | \`19\` | \`True\` (Accept) | Confirms valid partition interior |
| Just inside upper | \`64\` | \`True\` (Accept) | Confirms valid partition interior |
| Exact upper boundary | \`65\` | \`True\` (Accept) | Catches \`age < 65\` off-by-one bug |
| Above upper boundary | \`66\` | \`False\` (Reject) | Catches missing upper check |

These six tests exercise both boundaries and their immediate neighbors. They cannot exclude a defect inside the interval or a failure on an unexpected input type.

#### Statement Coverage vs. Branch Coverage Trap
Consider:
\`\`\`python
def normalize(x):
    if x < 0:
        x = -x
    return x
\`\`\`
Calling normalize(−5) executes every statement in the body, but the decision only takes its true outcome. That is one of two decision outcomes. Adding normalize(5) covers the false outcome as well. Coverage tools can combine line and branch counts differently.

---

### 4. Runnable Python Example: BVA, Smoke & Regression Mini-Suite

\`\`\`python
def is_eligible_age(age: int) -> bool:
    return 18 <= age <= 65

# 1. Smoke Test: quick critical-path check
assert is_eligible_age(30) is True, "Smoke test failed!"

# 2. Black-Box BVA + Equivalence Partitioning Test Cases
bva_cases = [
    (17, False),
    (18, True),
    (19, True),
    (64, True),
    (65, True),
    (66, False),
]

passed = 0
for age, expected in bva_cases:
    actual = is_eligible_age(age)
    assert actual == expected, f"Failed for age={age}: got {actual}, expected {expected}"
    passed += 1

print(f"Smoke test PASSED | BVA Regression suite: {passed}/{len(bva_cases)} PASSED")
# Output: Smoke test PASSED | BVA Regression suite: 6/6 PASSED
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Chasing 100% line coverage with assertion-free tests ("Coverage Theater")
def bad_test():
    is_eligible_age(25)  # Executes the code (100% coverage!), asserts NOTHING!

# Check both sides of the lower boundary.
def good_test():
    assert is_eligible_age(18) is True
    assert is_eligible_age(17) is False

good_test()
print("Meaningful assertions verified!")
\`\`\`

> [!WARNING]
> **100% Statement Coverage != Bug-Free Code:** Coverage only tells you which lines *ran*, not whether your assertions checked the right outputs or whether a missing \`if\` check was never written at all.

> [!TIP]
> Reproduce the failure with a test, fix the defect and retain the test in the regression suite. It can catch recurrence under the conditions it exercises.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| BVA & Equivalence Partitioning achieve huge defect detection with minimal tests | Black-box testing misses dead code and hidden internal security flaws |
| Smoke tests save hours by rejecting broken builds in 30 seconds | Large regression suites can slow down CI unless parallelized |
| Branch coverage reveals untested \`else\` and error-handling paths | Exhaustive path coverage is generally infeasible when loop counts are unbounded |

**Real-world uses:** Automated GitHub Actions regression suites, post-deploy health-check smoke tests (checking \`/health\` and login after every rollout), and coverage gates in financial/embedded software.

---

### 7. Quick Interview & Revision Q&A

:::qa How can I remember what a smoke test does?
Imagine powering up a circuit board. Visible smoke is a reason to stop immediately. No smoke means it is worth running more checks.
:::

:::qa What is the key difference between Smoke Testing and Sanity Testing?
A smoke test quickly checks critical behavior. Some teams use sanity test for a focused check after a change, others use it as a synonym for smoke test. Use confirmation testing when you mean rerunning a previously failing case.
:::

:::qa Why is Branch Coverage strictly stronger than Statement Coverage?
Every 100% Branch-Covered suite automatically executes 100% of reachable statements, whereas 100% Statement Coverage can completely skip an implicit \`else\` path where no extra statement exists.
:::
`,

  "swe-15": `
## Software Maintenance (Corrective, Adaptive, Perfective & Preventive) — Complete Guide

**Software maintenance** includes changes after delivery to correct faults, improve performance or adapt to a new environment. Its share of lifecycle cost varies with the service lifetime and the scope of changes.

> [!NOTE]
> Unlike physical bridges that rust from weather, software does not physically wear out—it **decays relative to a changing world** (Lehman's Laws). New OS versions, security vulnerabilities, evolving regulations, and growing user expectations force continuous evolution.

---

### 1. Four common maintenance categories

Classify changes by their primary purpose. This example groups enhancements with perfective work. Some taxonomies list new capabilities separately as additive maintenance.

| Type | Trigger / Purpose | Illustrative Budget Share | Concrete Real-World Example |
| --- | --- | --- | --- |
| **Corrective** | Reactive: fix defects & bugs found after release | ~20% | Patching a checkout crash when a coupon equals 100% |
| **Adaptive** | Reactive/Proactive: adjust to external environment changes | ~25% | Migrating from Python 3.9 to 3.13 or complying with new EU tax laws |
| **Perfective** | Proactive: add enhancements, UX polish, and speedups | ~50% | Adding dark mode, CSV export, or cutting dashboard load time by 40% |
| **Preventive** | Proactive: refactor & clean debt before failures happen | ~5% | Breaking up a 3,000-line legacy file and upgrading old TLS libraries |

---

### 2. Lehman's Laws of Software Evolution

Two of Meir Lehman’s observations about systems embedded in changing real-world environments are especially useful here.
1. **Law of Continuing Change:** A real-world system must be continually adapted or it becomes progressively less useful.
2. **Law of Increasing Complexity:** As a system evolves, its internal complexity grows *unless* explicit **Preventive** work is invested to simplify and refactor it.

---

### 3. Worked Calculation: 5-Year Total Cost of Ownership (TCO)

Suppose an organization builds an internal logistics platform for **\$200,000** (Year 0), then spends **\$100,000 per year** maintaining and evolving it over Years 1–5 (\$500,000 total maintenance):

| Cost Category | Share of Maintenance | 5-Year Spend | Share of Total TCO (\$700k) |
| --- | --- | --- | --- |
| Initial Development (Year 0) | — | \$200,000 | \`28.6%\` |
| Perfective Maintenance | \`50%\` | \$250,000 | \`35.7%\` |
| Adaptive Maintenance | \`25%\` | \$125,000 | \`17.9%\` |
| Corrective Maintenance | \`20%\` | \$100,000 | \`14.3%\` |
| Preventive Maintenance | \`5%\` | \$25,000 | \`3.6%\` |
| **Total 5-Year Lifecycle TCO** | — | **\$700,000** | **\`100.0%\`** |

In this budget, maintenance represents 71.4% of total five-year spending. Perfective and adaptive work together use 75% of the maintenance allocation. The following code also groups a separate sample of tickets. Those tickets do not represent the entire five-year budget.

---

### 4. Runnable Python Example: Maintenance Ticket & 5-Year TCO Analyzer

\`\`\`python
tickets = [
    ("Corrective", 18000),
    ("Perfective", 45000),
    ("Adaptive",   22000),
    ("Corrective", 12000),
    ("Preventive",  8000),
    ("Perfective", 30000),
]

initial_build = 200_000
annual_maintenance = 100_000
years = 5
total_maint = annual_maintenance * years
tco = initial_build + total_maint
maint_share = (total_maint / tco) * 100

by_type = {}
for kind, cost in tickets:
    by_type[kind] = by_type.get(kind, 0) + cost

print(f"5-Year TCO: USD {tco:,} (Maintenance share: {maint_share:.1f}%)")
for kind, cost in sorted(by_type.items(), key=lambda x: x[1], reverse=True):
    print(f"  {kind:<12}: USD {cost:,}")
# Output:
# 5-Year TCO: USD 700,000 (Maintenance share: 71.4%)
#   Perfective  : USD 75,000
#   Corrective  : USD 30,000
#   Adaptive    : USD 22,000
#   Preventive  : USD 8,000
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: "Big Bang Rewrite" — freezing the legacy system for 18 months to rewrite from scratch
# Result: Competitors overtake you, requirements shift, and the rewrite launches with old bugs.

# RIGHT: "Strangler Fig Pattern" — route one endpoint at a time from Legacy to New Service
def route_request(path, migrated_routes):
    if path in migrated_routes:
        return f"NEW_SERVICE -> {path}"
    return f"LEGACY_APP  -> {path}"

migrated = {"/api/invoices", "/api/auth"}
print(route_request("/api/invoices", migrated))  # NEW_SERVICE -> /api/invoices
print(route_request("/api/reports", migrated))   # LEGACY_APP  -> /api/reports
\`\`\`

> [!WARNING]
> **Starving Preventive Maintenance (0% budget):** Skipping dependency upgrades and refactoring for 3 years feels "free" until a critical security vulnerability forces a painful emergency upgrade across 4 broken major versions at once.

> [!TIP]
> Modernize legacy systems safely using the **Strangler Fig Pattern**: place a routing proxy in front of the old system and gradually migrate one vertical slice at a time while keeping production live every day.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages of Planned Maintenance | Limitations |
| --- | --- |
| Extends profitable product lifespan by years without risky rewrites | Legacy codebases without tests make every edit slow and stressful |
| Categorizing tickets reveals whether the team is drowning in bugs vs. shipping value | Stakeholders often underfund Preventive work because it lacks flashy UI |
| Observability (logs, metrics, alerts) slashes Mean Time To Recovery (\`MTTR\`) | Knowledge loss occurs when original authors leave without documentation |

Examples include Node.js long-term support releases, Python security fixes, gradual migrations using a proxy and dependency updates proposed by tools such as Dependabot.

---

### 7. Quick Interview & Revision Q&A

:::qa Which activity has the largest share in the example budget?
Perfective maintenance accounts for half of this example budget. Different products can spend more on corrective, adaptive or preventive work. Classify actual changes before drawing conclusions.
:::

:::qa What is the difference between Adaptive and Preventive maintenance?
Adaptive work restores compatibility with a changed environment. Preventive work removes latent faults before users encounter them. An upgrade could serve either purpose depending on its trigger.
:::

:::qa Why do "Big Bang Rewrites" of legacy systems fail so often?
Legacy systems encode years of undocumented edge-case fixes and business rules. A full rewrite must chase a moving target while the old system keeps changing, often running out of budget before reaching feature parity.
:::
`,

  "swe-16": `
## Software Configuration Management (SCM), Git & Release Engineering — Complete Guide

Software configuration management (SCM) identifies and controls the versions of source, configuration, schema, dependencies and build tools behind each release. Reproducing identical bytes additionally requires deterministic builds and control over inputs such as timestamps.

> [!NOTE]
> **Version Control (Git)** tracks history of files. **SCM & Release Engineering** wrap Git with branching workflows, automated CI builds, **Semantic Versioning**, immutable artifacts, and safe zero-downtime deployment strategies.

---

### 1. Core Activities of Software Configuration Management (SCM)

1. **Configuration Identification:** Naming and versioning every Configuration Item (CI): source files, lockfiles (\`package-lock.json\`), Dockerfiles, DB migrations, and infrastructure-as-code.
2. **Version control** records commits and their relationships. Branch and tag references can move, so protect release references and retain artifacts.
3. **Change Control:** Enforcing Pull Requests, automated CI checks, and peer approvals before changes reach \`main\`.
4. **Build & Release Engineering:** Compiling deterministic artifacts once and promoting the exact same build through Dev -> Staging -> Production.
5. **Configuration auditing** compares deployed artifact digests and the software bill of materials (SBOM) with approved release records.

---

### 2. Git Branching Strategies Compared

| Strategy | How It Works | Best For | Trade-Off |
| --- | --- | --- | --- |
| **Trunk-Based Development** | Short-lived branches (< 1–2 days) merged into \`main\` continuously behind **feature flags** | High-velocity SaaS & CI/CD teams | Requires strong automated tests and feature-flag discipline |
| **GitHub Flow** | Branch from \`main\` -> PR + CI -> Merge & deploy immediately | Web apps with continuous deployment | Less suited for supporting multiple old major versions simultaneously |
| **GitFlow** | Persistent main and development branches plus temporary feature, release and hotfix branches | Scheduled releases | Extra merge coordination |

---

### 3. Semantic Versioning (\`MAJOR.MINOR.PATCH\`) & Deployment Strategies

For a declared public API at version 1.0.0 or later, Semantic Versioning communicates intended compatibility. Test upgrades even when compatibility is expected.

| Current Version | Change Type | Next Version | Meaning to Consumers |
| --- | --- | --- | --- |
| \`1.4.2\` | Bug fix (backward-compatible) | **\`1.4.3\`** (\`PATCH\`) | Safe drop-in upgrade |
| \`1.4.2\` | New feature (backward-compatible) | **\`1.5.0\`** (\`MINOR\`) | Safe upgrade; resets \`PATCH\` to \`0\` |
| \`1.4.2\` | Breaking API change | **\`2.0.0\`** (\`MAJOR\`) | Callers may need code changes; resets \`MINOR\` & \`PATCH\` |

#### Modern CI/CD Release Pipeline

\`\`\`mermaid
flowchart LR
    C["Git Push / PR"] --> CI["CI: Lint + Unit & Integration Tests"]
    CI --> B["Build Immutable Artifact (v1.5.0)"]
    B --> STG["Deploy to Staging + Smoke Tests"]
    STG --> CAN["Canary Release (10% Traffic)"]
    CAN --> PROD["Full Production (100% Traffic)"]
\`\`\`

| Deployment Strategy | Downtime | Rollback Speed | Cost / Infra Overhead |
| --- | --- | --- | --- |
| **Recreate** | Yes (stop old, start new) | Slow | Lowest (1 environment) |
| **Rolling update** | Can stay available with ready replicas | Gradual replacement | Extra capacity during rollout |
| **Blue-green** | Traffic switches between ready environments | Fast if old version still supports current data | Two environments |
| **Canary** | Limits exposure to a subset | Redirect traffic if metrics regress | Monitoring and routing overhead |

---

### 4. Runnable Python Example: Semantic Version (SemVer) Release Bumper

\`\`\`python
def bump_semver(version: str, change_type: str) -> str:
    # Accept a plain three-part release, optionally prefixed by one Git tag marker.
    parts = version.removeprefix("v").split(".")
    if len(parts) != 3 or any(not p.isascii() or not p.isdecimal() or (len(p) > 1 and p.startswith("0")) for p in parts):
        raise ValueError("Expected three unsigned integers without leading zeros")
    major, minor, patch = map(int, parts)
    if change_type == "major":
        return f"{major + 1}.0.0"
    if change_type == "minor":
        return f"{major}.{minor + 1}.0"
    if change_type == "patch":
        return f"{major}.{minor}.{patch + 1}"
    raise ValueError(f"Unknown change type: {change_type}")

current = "1.4.2"
for kind in ("patch", "minor", "major"):
    print(f"{current} + {kind:<5} -> {bump_semver(current, kind)}")
# Output:
# 1.4.2 + patch -> 1.4.3
# 1.4.2 + minor -> 1.5.0
# 1.4.2 + major -> 2.0.0
\`\`\`

---

### 5. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: Rebuilding code separately for Staging and Production without pinned lockfiles
# Result: "Works on Staging, crashes in Production" because a transitive library updated overnight!
bad_deps = ["requests", "pydantic"]  # Unpinned floating versions!

# Example metadata only. Verify the actual digest and signature before promotion.
good_artifact = {"image": "registry.local/api@sha256:" + "a" * 64, "git_tag": "v1.5.0", "lockfile": True}
print("Promoted immutable release:", good_artifact["git_tag"])
# Output: Promoted immutable release: v1.5.0
\`\`\`

> [!WARNING]
> Keep credentials out of source control. If a secret is committed, revoke or rotate it immediately. Removing it in a later commit leaves earlier copies accessible.

> [!TIP]
> Feature flags separate deployment from release. Disabling a flag can stop new use after settings propagate. It cannot undo completed writes.

---

### 6. Advantages, Limitations & Real-World Applications

| Advantages of Strong SCM & Release Engineering | Limitations |
| --- | --- |
| Git history helps investigate changes. \`git blame\` identifies the last edit to a line | CI and monitoring require setup |
| Reproducible builds eliminate "works on my machine" excuses | Complex branching models (GitFlow) can create painful merge conflicts |
| Blue-Green & Canary rollouts turn scary releases into boring routine | Stale feature flags accumulate technical debt if never cleaned up |

**Real-world uses:** GitHub Actions / GitLab CI pipelines, Docker/OCI immutable container digests, Kubernetes rolling & canary deployments, and Terraform infrastructure-as-code version control.

---

### 7. Quick Interview & Revision Q&A

:::qa What is the difference between Continuous Integration (CI), Continuous Delivery, and Continuous Deployment?
**CI** automatically builds and tests every commit merged to the shared branch. **Continuous Delivery** ensures every passing build is *ready* to deploy to production with one human approval click. **Continuous Deployment** removes the manual gate and ships every passing build to production automatically.
:::

:::qa Why should you "Build Once, Deploy Everywhere" instead of rebuilding per environment?
Rebuilding for staging and again for production risks pulling different dependency versions or compiler outputs—meaning the exact binary you tested on staging is NOT the binary running in production.
:::

:::qa When should you use \`git revert\` instead of \`git reset --hard\`?
On shared branches, \`git revert\` records a compensating change. Resolve conflicts and test it. \`git reset --hard\` moves the current branch and discards tracked working changes. It can also overwrite untracked paths in the way. Preserve work before considering a reset.
:::
`
});
