window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "interview",
  order: 11,
  name: "Job & Interview Playbook",
  icon: "🏆",
  category: "Career & Interviews",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "Tech Interview Handbook",
  sourceUrl: "https://www.techinterviewhandbook.org/software-engineering-interview-guide/",
  description: "Your complete step-by-step job-landing blueprint from Tech Interview Handbook: FAANG resumes, referral outreach, coding interview rubrics, system design pacing, STAR stories, and negotiation.",
  articles: [
    {
      id: "iv-01-resume-job-search",
      order: 1,
      short: "FAANG Resume & Job Search",
      title: "FAANG-Ready Resume Engineering, High-Signal Portfolio & Referral Outreach",
      level: "Foundation",
      readMin: 13,
      sources: [{ label: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/software-engineering-interview-guide/" }],
      summary: "Passing ATS and the 6-second recruiter scan, reconciling US 1-page vs EU 2-page CV norms, ATS checklist, Google XYZ impact bullets, portfolio standards, and copy-pasteable referral outreach scripts.",
      markdown: `# Writing a Technical CV and Planning Your Job Search

> [!NOTE]
> Start with the role and the evidence you can share. A reader should be able to identify the problem, your contribution and the result without decoding a list of tools.

---

## 1. How much space do you need?

Start with the instructions in the job posting. These are formatting suggestions for industry roles. Use figures from your own evidence when adapting the examples.

| Market / Career Stage | Recommended Length | Photo / DOB / Marital Status? | Format Rules |
|---|---|---|---|
| **US early-career** | One page is a useful target | Usually omit personal details | Simple single-column layout in the requested file format |
| **European industry roles** | One or two pages depending on relevant experience | Customs vary by employer and location | Match the posting language and highlight relevant outcomes |

---

## 2. Five editing suggestions

1. **Try an outcome template.** Describe what changed, how you measured it and what you did. If you lack a reliable metric, give a concrete example of the improvement.
2. **Give numbers context.** Include the baseline, workload and measurement period where possible.
3. **Select relevant work.** A public README with a diagram and repeatable tests can help. Respect confidentiality when describing employer work.
4. **Group Skills Cleanly:** *Languages · Backend & Infra · AI / LLM / RAG · Databases & Queues · Cloud & DevOps* (never use 4/5 star ratings or progress bars).
5. **Tailor Keywords Honestly:** Mirror the exact stack terms from the job description (\`PostgreSQL\`, \`FastAPI\`, \`Kubernetes\`, \`LangGraph\`) in your bullets where you genuinely used them.

| Generic example | More specific illustration with fictional numbers |
|---|---|
| Built a chatbot using LangChain and OpenAI. | Built a multi-tenant **Hybrid BM25 + pgvector RAG** assistant with Cross-Encoder reranking and **RAGAS CI evals**, raising answer faithfulness from **0.71 → 0.94** across 40k docs. |
| Optimized database queries in FastAPI. | Cut checkout **p95 latency by 68% (420 ms → 135 ms)** by adding composite PostgreSQL indexes, eliminating N+1 queries, and adding Redis cache-aside with jittered TTLs. |
| Worked on Docker and CI. | Cut deployment time by 55.6% (18 to 8 minutes) and caught three migration failures in pre-merge container tests. |

---

## 3. ATS Compatibility Checklist

| Check | Pass Criteria ✅ | Common Failure ❌ |
|---|---|---|
| **Layout** | Single-column top-to-bottom reading order | Two-column Canva/Figma templates that scramble text extraction |
| **Text Extraction** | Press \`Ctrl+A\` → \`Ctrl+C\` in PDF viewer and paste into Notepad—text reads cleanly | Exported as flattened image/SVG or broken custom font ligatures |
| **Section headings** | Experience, Projects, Skills and Education | Ambiguous headings that make sections harder to find |
| **File Naming** | \`FirstName_LastName_Software_Engineer.pdf\` | \`resume_final_v3_NEW.docx\` |
| **Links & Dates** | Clickable \`https://\` GitHub/LinkedIn URLs; consistent \`MMM YYYY – MMM YYYY\` dates | Broken relative links or missing graduation/employment months |

---

## 4. Converting Applications Into Interviews (Copy-Pasteable Referral Scripts)

Response rates vary. Track applications and interview invitations by channel over the same period. A higher rate from referrals may also reflect a better match to those roles. Replace all sample achievements with your own evidence.

### Script A: Engineer / Peer Referral Request (LinkedIn or Email)
\`\`\`text
Hi [Name] — I saw you work on [Team / Product] at [Company] (really liked your team's recent work on [specific feature or engineering blog post]).

I'm applying for the [Exact Role Title, Job ID #12345] and believe my background maps closely:
• Built a multi-tenant FastAPI + pgvector RAG service handling 40k docs, raising RAGAS faithfulness from 0.71 to 0.94.
• Cut p95 API latency 68% (420 ms -> 135 ms) via PostgreSQL composite indexing and Redis cache-aside.

If my profile looks like a strong fit, would you be open to submitting a referral? I've attached my 1-page resume and GitHub ([link]) to make it easy. Either way, thanks for your time!
\`\`\`

### Script B: Direct Hiring Manager Outreach
\`\`\`text
Subject: [Role Title] — [Relevant Domain] Engineer ([Key Metric])

Hi [Hiring Manager Name],
I noticed your team is hiring a [Role Title] to scale [specific problem from JD]. Over the past [X] years I've built production [Python/Go/AI] systems focused on [2 matching areas], including [1-line quantified win].

Here is a 2-minute architecture breakdown + live repo of a related system I built: [GitHub Link]. Would love to connect for 10 minutes if this aligns with what you're looking for!

Best,
[Your Name] | [LinkedIn] | [GitHub]
\`\`\`

> [!TIP]
> Include a role link or identifier and a short explanation of the match. Respect the recipient’s time and give them room to decline.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Should you list every language and tool you ever touched once in college on your resume?
Prioritize relevant skills and describe your level accurately. Coursework can show useful experience if you label the context and can explain what you did.
:::

:::qa How can you check the reading order of a multi-column CV?
Paste its text into a plain-text editor and inspect the sequence. If columns interleave, simplify the layout. Also check any parsed application preview. Different systems can interpret the same file differently.
:::

:::qa When is a second page useful?
Use a second page if relevant projects or experience need the space and the employer accepts it. Academic CVs may need longer publication lists. The posting takes priority over a generic page target.
:::`,
    },
    {
      id: "iv-02-coding-interview-execution",
      order: 2,
      short: "Coding Interview Playbook",
      title: "Cracking the 45-Minute Coding Interview: Rubric, Pacing & Recovery Moves",
      level: "Intermediate",
      readMin: 13,
      sources: [{ label: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/software-engineering-interview-guide/" }],
      summary: "The 4-axis Strong Hire vs No Hire interviewer rubric, minute-by-minute 45-min pacing, verbatim coding narration examples, clean modular code + dry-run traces, and recovery moves when stuck.",
      markdown: `# Cracking the 45-Minute Coding Interview

Use these four dimensions for a mock interview. Employers vary in scoring, tools and time limits. Ask about the format before the session.

---

## 1. Practice rubric

| Axis | Strong Hire ✅ | Hire / Lean Hire | No Hire ❌ |
|---|---|---|---|
| **1. Problem solving** | States assumptions, compares solutions and explains costs | Reaches a solution with hints | Cannot explain why the approach works |
| **2. Code Quality** | Clean, modular helper functions, descriptive variable names (\`left, right\`, \`indegree\`), idiomatic syntax, zero syntax bugs | Working code with slightly messy nesting or minor edge-case bug fixed on review | Spaghetti code, cryptic single-letter vars (\`a, b, c1, x2\`), unhandled nulls/bounds |
| **3. Communication** | Narrates invariants and trade-offs clearly; checks alignment before typing; responds smoothly to feedback | Explains approach when asked; mostly clear during coding | Silent for 5+ minutes at a time, defensive when questioned, or rambles without structure |
| **4. Testing & Debugging** | Proactively dry-runs a non-trivial trace table + edge cases (\`[]\`, 1 element, duplicates, negatives) and catches own bugs | Traces 1 happy path when prompted; fixes bugs after interviewer points them out | Declares *"I'm done!"* immediately with an off-by-one bug still in the loop |

---

## 2. Minute-by-Minute 45-Min Execution Blueprint

| Window | Phase | Exact Actions |
|---|---|---|
| **0–4 min** | **Clarify** | Ask constraints (\`N <= 10⁵\`? Negatives? Duplicates? Empty input? Sorted? Mutate in-place?) and trace 1 small example. |
| **4–10 min** | **Compare approaches** | Describe a baseline, identify its bottleneck and justify the chosen approach for this input. |
| **10–32 min** | **Clean Code** | Write modular code with clear names; narrate loop invariants aloud; skip boilerplate imports unless needed. |
| **32–40 min** | **Dry-Run Test** | Manually trace a non-trivial case line-by-line tracking every variable, then check \`[]\`, 1-item, duplicates, and boundary values. |
| **40–45 min** | **Complexity & Scale** | State exact Time & Space complexity and answer scale follow-ups (*"What if input is 100 GB?"* → external merge sort / streaming). |

---

## 3. Verbatim Coding Narration Examples

- **Clarifying Two Sum.** “Can I return any valid pair of distinct indices? What should I return when there is no solution? Can values repeat?” The implementation below returns an empty list for no pair.
- **Choosing a data structure.** “Testing every pair takes quadratic time. A dictionary of earlier values gives expected constant-time lookup per complement. That gives expected linear time and linear extra space.”
- **Dry-Run Testing (Minute 34):** *"Let's trace \`nums = [2, 7, 11]\`, \`target = 9\`: at \`i = 0\`, \`num = 2\`, \`need = 7\` is not in \`seen\`, so \`seen = {2: 0}\`. At \`i = 1\`, \`num = 7\`, \`need = 2\` IS in \`seen\` at index \`0\`, returning \`[0, 1]\`. Now let's test the duplicate edge case \`[3, 3]\`, \`target = 6\`..."*

\`\`\`python
def two_sum(nums: list[int], target: int) -> list[int]:
    """Expected O(n) time and O(n) extra space."""
    seen: dict[int, int] = {}
    for idx, val in enumerate(nums):
        complement = target - val
        if complement in seen:
            return [seen[complement], idx]
        seen[val] = idx
    return []
\`\`\`

---

## 4. High-Pressure Recovery Moves (When Things Go Wrong)

> [!TIP]
> If you get stuck, give yourself a moment to think. Explain what you have tested and where the uncertainty lies.

1. **Stuck for 60 Seconds:** Think aloud structurally: *"My brute force is \`O(n²)\` because I re-scan the inner subarray. To reach \`O(n log n)\` or \`O(n)\`, I want to eliminate that inner scan—let me check if sorting, a HashMap, or a Heap maintains the invariant I need."*
2. **Trace a boundary.** In a closed search interval \`[left, right]\` one candidate remains when the ends meet. In a half-open interval \`[left, right)\` the same condition means the interval is empty. Match the loop guard and updates to that convention.
3. **Running Out of Time at Minute 38:** Never leave half-written syntax! Stub helper functions clearly (\`# assume parse_timestamp(s) -> int\`), finish the core algorithm cleanly, and state the remaining edge cases and complexities aloud.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa What should you do if you get stuck for 60 seconds during a coding interview?
Identify the repeated operation. In Two Sum, each new value needs a lookup among earlier values. Try storing them in a dictionary. Checking before insertion prevents a value from pairing with itself.
:::

:::qa Why should you check for interviewer buy-in before writing code?
If you misunderstood a constraint or missed an \`O(n)\` optimization, a 30-second alignment check at minute 8 saves you from wasting 20 minutes implementing the wrong algorithm.
:::

:::qa Which hand checks can reveal off-by-one errors?
Trace empty, single-element and duplicate inputs. For \`[3]\` with target 6 expect \`[]\`. For \`[3, 3]\` expect \`[0, 1]\`. These tests can reveal defects. A general correctness argument also explains initialization, preservation of the invariant and termination.
:::`,
    },
    {
      id: "iv-03-system-design-execution",
      order: 3,
      short: "System Design Execution",
      title: "Acing System Design Interviews: 5-Step Pacing, Fast Math & Trade-Off Language",
      level: "Senior",
      readMin: 13,
      sources: [
        { label: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/software-engineering-interview-guide/" },
        { label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }
      ],
      summary: "Driving the 45-minute System Design whiteboard like a Senior/Staff engineer, worked back-of-the-envelope capacity math table, and exact Strong-Hire trade-off phrasing.",
      markdown: `# Acing System Design Interviews

Practice explaining each design choice in terms of a requirement, a cost and a failure mode. The timeline below is one way to rehearse a 45-minute discussion.

---

## 1. The 5-Step 45-Minute Execution Flow

\`\`\`mermaid
flowchart LR
    S1["1. Requirements<br/>(0-5 min)"] --> S2["2. Capacity Math<br/>(5-8 min)"]
    S2 --> S3["3. API & Schema<br/>(8-15 min)"]
    S3 --> S4["4. High-Level Design<br/>(15-25 min)"]
    S4 --> S5["5. Deep Dives & Failures<br/>(25-45 min)"]
\`\`\`

1. **Requirements (5 min).** Separate workload assumptions such as requests per second from targets such as p95 latency and availability. Ask which operations need immediate consistency.
2. **Estimate capacity (3 min).** This exercise assumes a peak of three times average demand and five years of retention. Replace both assumptions when measurements are available.
3. **API & Data Model (7 min):** Sketch 3 crisp REST/gRPC endpoints (with pagination & \`Idempotency-Key\`) plus exact tables and composite indexes.
4. **High-Level Diagram (10 min):** Draw the clean happy path first (CDN → L7 LB → Stateless API → Cache / DB / Async Queue) and walk 1 write + 1 read end-to-end.
5. **Deep Dives & Failure Modes (20 min):** Spend nearly half the interview solving the **2–3 hardest bottlenecks** (hot keys, cache stampede, sharding, dual-write outbox, failover) with explicit trade-offs.

---

## 2. Worked Back-of-the-Envelope Math Example

### Mental Shortcuts to Memorize
- Divide daily requests by 86,400. One million per day averages about 11.6 per second. A threefold peak is about 35 per second.
- A billion requests per day averages about 11,574 per second. At 1 kB per row, a billion rows occupy 1 TB before overhead. Benchmark the actual database workload.

### Worked Example: Photo-Sharing App (10M DAU)
| Parameter | Formula | Result | Architectural Decision Driven |
|---|---|---|---|
| **Daily uploads** | 10M users × 0.5 photos | 5M/day, about 58/s average and 174/s peak | Load-test metadata writes with real indexes |
| **Views** | 10M users × 50 views | 500M/day, about 5,787/s average and 17,361/s peak | Estimate image requests per view and cache hit rates separately |
| **Five years of media** | 5M/day × 500 kB × 365 × 5 | 4.56 PB raw | Consider object storage and time-limited download links |
| **Five years of metadata** | 5M/day × 500 B × 365 × 5 | 4.56 TB raw | Add indexes, replicas, backups and growth before sizing |
| **Hot metadata** | 20% of one day’s uploads × 500 B each | 1M records × 500 B = 500 MB | Allow extra space for keys, allocator overhead and replicas. Measure which records people actually read. |

---

## 3. Strong-Hire "Trade-Off Language" Cheat Sheet

> [!TIP]
> Never say *"We should use Kafka and Cassandra because they scale."* Always state **what you gain, what you give up, and the exact threshold where you would switch**.

| Decision Axis | Strong-Hire Phrasing ✅ |
|---|---|
| **Storage** | Start with relational storage for joins and transactions. Reassess after testing peak reads and writes under realistic replication and failure conditions. |
| **Async delivery** | Commit a receipt event with the order and relay it later. Monitor backlog and retries. Shared storage pressure can still slow checkout. |
| **Feed delivery** | Precompute ordinary feeds and merge high-fanout posts at read time. Measure write amplification and tail latency before choosing a cutoff. |
| **Consistency** | Protect balance updates in transactions and define failover guarantees. For view counts, decide whether late or lost increments are acceptable before batching. |
| **Cache invalidation** | A stale read may repopulate a key after deletion. Expiry starts at insertion. Check versions if the freshness limit is strict. |

---

## 4. Check Your Understanding (Interview Q&A)

:::qa How do you justify adding a component?
Name the requirement it serves, show a simpler alternative and describe what happens when the new dependency fails.
:::

:::qa What should you do if you reach minute 25 and haven't started deep dives yet?
Check the clock proactively and ask the interviewer: *"We have our end-to-end happy path on the board and 20 minutes left. I see two big bottlenecks—hot-key cache stampedes and dual-write consistency. Which would you like me to dive into first?"* Showing time awareness is a strong Senior signal.
:::

:::qa Why should you include \`Idempotency-Key\` in your API design during Step 3?
A client may retry after a timeout even if the order succeeded. Scope the key to the caller and operation, associate it with the payload and store the result atomically with the order. Replay matching retries and reject conflicting payloads. External payments need their own deduplication.
:::`,
    },
    {
      id: "iv-04-behavioral-star-negotiation",
      order: 4,
      short: "Behavioral STAR & Negotiation",
      title: "Behavioral Interviews (STAR Mastery), Questions to Ask & Offer Negotiation",
      level: "Intermediate",
      readMin: 13,
      sources: [{ label: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/software-engineering-interview-guide/" }],
      summary: "Crafting a crisp 60-second elevator pitch, a complete worked Senior STAR story, high-signal questions to ask interviewers, and complete total-compensation negotiation scripts.",
      markdown: `# Behavioral Interviews (STAR), Questions to Ask & Offer Negotiation

Prepare a few examples of leadership, conflict, failure and ambiguity. STAR organizes each answer around the situation, task, action and result. The times and figures below are fictional practice examples.

---

## 1. The 60-Second Elevator Pitch & STAR Time Split

- **60-Second Elevator Pitch:** *Present (20s: core specialty + top metric) → Past (25s: 2 high-impact projects) → Future (15s: why this team's exact technical challenge excites you).*
- **STAR Time Split:** **Situation (15%) → Task (10%) → Action (60% — say "I", explain trade-offs!) → Result (15% — numbers + systemic fix so the team permanently improves)**.

### Complete Worked Senior STAR Story (*"Tell me about a time you solved a high-stakes production bottleneck"*)
- **Situation (15%).** “During peak traffic checkout p95 rose from 140 ms to 1.8 seconds. Cart abandonment rose from 10% to 14% in the same period. We investigated whether the two changes were related.”
- **Task (10%):** *"As the backend lead for the checkout service, I owned diagnosing the root cause and restoring our < 200 ms SLA within 48 hours without risking data inconsistency on orders."*
- **Action (60%):** *"First, I pulled OpenTelemetry traces and Postgres \`pg_stat_statements\` rather than guessing—confirming 82% of latency came from an N+1 ORM query and an unindexed \`(tenant_id, status, created_at)\` filter. I weighed two options: adding a Redis cache immediately versus fixing the SQL access pattern first. I chose to fix the SQL query and add a \`CONCURRENTLY\` composite index first so we wouldn't mask a bad query under a cache stampede, then layered Redis Cache-Aside with jittered TTLs for read-heavy pricing rules. I rolled it out behind a 10% canary feature flag while monitoring error rates and DB CPU."*
- **Result (15%).** “Checkout p95 fell from 1,800 ms to 115 ms, a 93.6% reduction. Database CPU fell from 92% to 28%. We added a test that flags more than four queries for the checkout fixture and continued monitoring live latency.”

---

## 2. High-Signal Questions to Ask Interviewers

Choose questions that help you decide whether the role fits your goals.

| Category | Example question | What you can learn |
|---|---|---|
| **Architecture & Tech Debt** | *"What is the biggest scaling bottleneck or piece of tech debt your team will have to pay down in the next 12 months?"* | Shows you want to solve real production problems, not just greenfield toys. |
| **Expectations & Impact** | *"Looking 6 months ahead, what would make you say the person hired into this role was a home-run hire?"* | Surfaces exact performance criteria and clarifies scope/leveling. |
| **Engineering Culture** | *"How do you handle production incidents and postmortems—can you share a recent lesson that changed how the team ships?"* | Tests for blameless culture, observability maturity, and operational rigor. |
| **Product & Roadmap** | *"How are engineering proposals prioritized against product feature requests on this team?"* | Reveals whether engineers have true architectural autonomy. |

---

## 3. Complete Offer Negotiation Playbook & Scripts

> [!NOTE]
> Some offers allow negotiation. Ask which components are flexible and compare base pay, equity vesting, bonuses and location using evidence relevant to the role. There is no guaranteed increase.

### Script 1: Deflecting the Early Salary Question
\`\`\`text
"I'd love to focus on role, scope, and team alignment first. Once we confirm mutual fit and the exact level, I'm confident we can land on a competitive total compensation package."
\`\`\`

### Script 2. Asking for time to review an offer
\`\`\`text
"Thank you so much — I'm really excited about the team and the problems we discussed! I'd like to take 24–48 hours to review the full written breakdown (base, equity, sign-on, and benefits) carefully and get back to you on [Day]."
\`\`\`

### Script 3: Polite Data-Backed Counter-Offer
\`\`\`text
“Based on the responsibilities and comparable roles in [city], could we discuss a base salary of [amount]? If the base is fixed, which other parts of the offer are flexible?”
\`\`\`

> [!TIP]
> Compare recurring salary separately from a one-time payment. Check vesting and repayment terms. Only mention another offer if it exists.

---

## 4. Check Your Understanding (Interview Q&A)

:::qa What makes the outcome of a STAR story credible?
Give a baseline, a comparable measurement after the change and one limitation. A query-count test can catch a repeated lookup in its fixture while missing a slow individual query.
:::

:::qa Why should you say **"I"** instead of **"We"** during the Action (60%) portion of a STAR answer?
Saying *"we redesigned the pipeline"* makes it impossible for the interviewer to tell whether you architected it or just reviewed a PR. Acknowledge your teammates briefly in Situation, then use **"I"** specifically for the analysis, decisions, and code *you* personally owned.
:::

:::qa When might an early salary discussion be useful?
Ask for the budgeted range if compensation determines whether to continue. If responsibilities or location are unclear, ask about those first. Specify whether you mean base salary or total compensation.
:::`,
    }
  ]
});
