window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "eu-career",
  order: 14,
  name: "European Tech Career (DE/NL/AT)",
  icon: "🇪🇺",
  category: "Career & Interviews",
  roleTags: ["all", "ai", "backend", "interview"],
  sourceLabel: "Official EU Portals & Engineering Career Guide",
  sourceUrl: "https://www.make-it-in-germany.com/en/",
  description: "Targeted career playbook for Germany, Netherlands & Austria: official visa routes (EU Blue Card, Chancenkarte, Kennismigrant, Red-White-Red Card), employment norms, GDPR/EU AI Act differentiators, and technical English communication.",
  articles: [
    {
      id: "eu-01-dach-nl-job-market",
      order: 1,
      short: "Germany, Netherlands & Austria Guide",
      title: "Landing an AI / Software Engineering Job in Germany, Netherlands & Austria",
      level: "Foundation",
      readMin: 14,
      sources: [
        { label: "Make it in Germany (Official DE Portal)", url: "https://www.make-it-in-germany.com/en/" },
        { label: "IND — Immigration & Naturalisation Service (NL)", url: "https://ind.nl/en" },
        { label: "Migration.gv.at (Official AT Portal)", url: "https://www.migration.gv.at/en/" },
        { label: "EUR-Lex (GDPR & EU AI Act)", url: "https://eur-lex.europa.eu/" }
      ],
      summary: "Major AI & SWE hubs (Berlin, Munich, Amsterdam, Eindhoven, Vienna), detailed DE/NL/AT visa comparison (EU Blue Card, Chancenkarte, IT specialist without degree, IND Kennismigrant, 30% ruling, Zoekjaar, Red-White-Red Card), probation/notice norms, and GDPR/EU AI Act differentiators.",
      markdown: `# Landing an AI / Software Engineering Job in Germany, Netherlands & Austria

> [!NOTE]
> Use these cities and employers as research leads. Check current openings, working language and sponsorship directly with each employer. Hiring criteria and legal requirements vary by role.

---

## 1. Major Hubs & Target Ecosystems

| Country | Key Tech Hubs | Strong Sectors & Example Employers | Working Language |
|---|---|---|---|
| Germany | Munich, Berlin, Hamburg and Frankfurt | Automotive, AI and enterprise software. Examples include SAP, Siemens and Bosch. | Check the language used for customer support and technical meetings. |
| **Netherlands (NL)** | **Amsterdam** (fintech, scale-ups, English-first), **Eindhoven** (semiconductors, vision, embedded AI), **Utrecht / Delft** | Adyen, Booking.com, ASML, Databricks, Uber Amsterdam, Miro, Elastic, Philips AI | Some international teams work in English. Check Dutch requirements for each role. |
| Austria | Vienna, Graz and Linz | Industrial vision, robotics and software. Examples include Dynatrace and Bitpanda. | Confirm the level of German or English expected. |

---

## 2. DE / NL / AT Work Visa & Employment Norms Comparison

> [!WARNING]
> Salary thresholds, tax conditions and effective dates vary by country and scheme. Check the official pages below for your application date and circumstances.

| Country | Permit or tax scheme | What to verify | Next step |
|---|---|---|---|
| Germany | EU Blue Card | Check qualifications, contract duration and the salary threshold for the application year. | Review the [Blue Card rules](https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card) and separate settlement conditions. |
| Germany | Experienced IT professional | Check the recent experience requirement and the IT exception to formal qualification rules. | Verify the role, salary and supporting evidence in the [official guide](https://www.make-it-in-germany.com/en/visa-recognition/visa-types/professionally-experienced-workers). |
| **Germany (DE)** | **Opportunity Card (Chancenkarte)** | Check whether you qualify as a recognised skilled worker or through the points route. The initial search period can last up to one year. | A signed contract does not change your residence status automatically. Apply to the foreigners authority for the appropriate permit and check its work conditions. [Official guidance](https://www.make-it-in-germany.com/en/visa-recognition/skilled-immigration-act) |
| **Netherlands (NL)** | **Highly skilled migrant (Kennismigrant)** | Check the employer’s recognised sponsor status, current income criterion and market-rate pay. | Confirm documents and processing times with the [IND](https://ind.nl/en/residence-permits/work/highly-skilled-migrant) before planning a start date. |
| **Netherlands (NL)** | **Zoekjaar (Orientation Year)** | Check eligibility within three years of qualifying study or research. For designated foreign institutions, check the eligible postgraduate degree, top-200 ranking in at least two of the three accepted publishers at graduation, and language requirements. | Review the [IND conditions](https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year) before relying on this one-year permit. |
| **Netherlands (NL)** | **Expat scheme (30% facility)** | The ordinary distance test requires living more than 150 km from the Dutch border for more than 16 of the 24 months before the first working day in the Netherlands. | Check recruitment, employment, expertise, income and exceptions. Apply with your employer. Eligibility and the actual allowance vary. [Dutch Tax Administration](https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/coming-to-work-in-the-netherlands-30-percent-facility) |
| **Austria (AT)** | **Red-White-Red Card** | Select the applicable category and check qualifications, points and job requirements. A job title alone cannot establish eligibility. | The initial permit is employer-specific. For the usual Plus route, apply after meeting the qualifying employment requirement of at least 21 of the preceding 24 months. [Plus card criteria](https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/redwhiteredcardplus/) |
| **Austria (AT)** | **EU Blue Card** | Check the qualifying job offer, pay and education requirements. Eligible ICT professionals and service managers may substitute at least three years of comparable experience gained in the seven years before applying. [Eligibility](https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/eubluecard/) | The [Plus card](https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/redwhiteredcardplus/) requires an application. Check for at least 21 months of qualifying employment in the preceding 24 months. |

### Probation & Notice Period Norms (Crucial Before Signing!)
| Country | Typical Probation Period | Typical Notice Period (Post-Probation) | Statutory Paid Vacation |
|---|---|---|---|
| Germany | During agreed probation, the statutory two-week notice rule can apply for up to six months. | The [general rule](https://www.gesetze-im-internet.de/bgb/__622.html) is four weeks to the 15th or month end. Employer periods can increase with service. Check exceptions and agreements. | [24 working days](https://www.gesetze-im-internet.de/burlg/__3.html) on a six-day schedule, equivalent to 20 on a five-day schedule. |
| **Netherlands (NL)** | [Written probation terms](https://business.gov.nl/regulations/trial-period/) depend on the contract. No trial for contracts of six months or less. | [Statutory notice](https://business.gov.nl/regulations/notice-period/) generally starts at one month for employees. Employer notice ranges from one to four months with service. Check agreements and exceptions. | Four times weekly working hours per year, equivalent to 20 days on a five-day schedule. |
| **Austria (AT)** | Check your contract and collective agreement for any trial period. | Check notice rules for your role, length of service and who ends the contract. | Five weeks ordinarily corresponds to 25 days on a five-day schedule. |

**Reading an Austrian offer.** Separate paid leave from holiday and Christmas payments. In private employment, look for the basis, amount and payment dates in the collective or individual agreement. A 13th and 14th salary are not universal statutory entitlements. [Chamber of Labour](https://www.arbeiterkammer.at/beratung/arbeitundrecht/Arbeitsvertraege/Weihnachts-Urlaubsgeld.html)

---

## 3. Preparing for a particular employer

1. Ask about the interview format and any take-home time limit. For a service exercise, show a working request, one failure case and a repeatable test.
2. Map where personal data goes and why it is needed. Review [GDPR principles](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en) and the [AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) with the relevant specialists. Obligations depend on the use case and your role.
3. Follow the posting’s language and document requirements. Include only relevant personal details.

---

## 4. Check Your Understanding (Interview Q&A)

:::qa How would you plan a sensitive enterprise assistant?
Trace a request from authentication through retrieval, inference and logs. Check access to each document, minimize inputs, review provider retention and transfers, and test cross-tenant isolation with synthetic data. Limit log access and retention. Regional hosting and quality scores alone cannot establish compliance.
:::

:::qa Can a strong self-taught software engineer without a university degree get a German work visa?
Depending on the job and evidence, IT professionals can have routes based on experience. Compare the [Blue Card](https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card) with the [experienced-worker route](https://www.make-it-in-germany.com/en/visa-recognition/visa-types/professionally-experienced-workers). Confirm the required duration and level of experience with the authority before relying on either route.
:::

:::qa Can you assume a start date two weeks after a Dutch sponsor applies?
The recognised sponsor submits the application. Check [IND decision periods](https://ind.nl/en/after-your-application/decision-periods) and confirm work authorization before setting a start date. The expat tax scheme has a separate application and eligibility criteria.
:::`,
    },
    {
      id: "eu-02-technical-communication-portfolio",
      order: 2,
      short: "Portfolio & Technical Communication",
      title: "Engineering Portfolio Architecture & Professional Technical Communication in English",
      level: "Intermediate",
      readMin: 12,
      sources: [
        { label: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/software-engineering-interview-guide/" },
        { label: "GitHub Docs — About READMEs", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" }
      ],
      summary: "Turning university & side projects into production-grade portfolio flagships, a copy-pasteable GitHub README blueprint, benchmark table template, and high-signal English technical communication scenarios.",
      markdown: `# Engineering Portfolio & Technical Communication in English

A portfolio gives reviewers a way to inspect your reasoning. Choose work you can share publicly and explain the constraints in plain English.

---

## 1. Making a repository easy to evaluate

| Review obstacle | Possible improvement |
|---|---|
| Single \`notebook.ipynb\` with hardcoded local paths | Clean \`src/\` package layout + \`tests/\` + \`Dockerfile\` + \`docker-compose.yml\` |
| README says *"RAG app using LangChain"* | README has **Architecture Diagram**, **Benchmark Table**, **Design Trade-Offs**, and 1-command \`make run\` |
| Zero tests, \`print()\` debugging, committed \`.env\` secrets | \`pytest\` unit + integration suite, GitHub Actions CI badge, structured JSON logging, Pydantic settings, \`.env.example\` |

### Clean Production Repo Tree
\`\`\`text
rag-service/
├── .github/workflows/ci.yml   # lint (ruff) + pytest + docker build
├── src/
│   ├── api/routes.py          # FastAPI endpoints + SSE streaming
│   ├── retrieval/hybrid.py    # BM25 + pgvector + RRF + reranker
│   └── config.py              # BaseSettings from pydantic-settings in Pydantic v2
├── tests/
│   ├── test_retrieval.py
│   └── evals/ragas_ci.py      # automated faithfulness regression gate
├── docker-compose.yml         # app + postgres (pgvector) + redis
├── Makefile                   # make run / make test / make eval
└── README.md
\`\`\`

---

## 2. Copy-Pasteable GitHub README Blueprint

Adapt this template to your project. Replace OWNER, REPOSITORY and the workflow filename so the badge reports actual CI status.

\`\`\`markdown
# Project Name — One-Line Value Prop (e.g., Multi-Tenant Hybrid RAG API)

![CI](https://github.com/OWNER/REPOSITORY/actions/workflows/ci.yml/badge.svg)

## 1. Problem & Goals
What real production constraint does this solve? (e.g., strict tenant RBAC isolation, <1.5s TTFT, verifiable citations).

## 2. System Architecture
(Include a crisp Mermaid flowchart showing Client -> API -> Cache -> DB/Vector -> Async Worker -> Evals.)

## 3. Quickstart for a local demo with synthetic data
cp .env.example .env
docker compose up --build -d  # Wait for the API readiness check before querying
curl -X POST http://localhost:8000/v1/query -H "Content-Type: application/json" -d '{"q":"..."}'

## 4. Benchmarks & Evaluation Results
(Paste the Benchmark Table Template below with real measured numbers!)

## 5. Key Design Trade-Offs & Limitations
- Describe why you chose a storage engine. Include measured limits and the workload that produced them.
- Compare reranking on and off using the same queries, cache settings and hardware.

## 6. Testing & Observability
How to run unit tests (\`pytest\`), evals (\`make eval\`), and inspect OpenTelemetry traces.
\`\`\`

---

## 3. Benchmark Table Template (Include Real Numbers!)

The figures below are fictional examples. Replace them with measured results. Record concurrency, cache hit rate, evaluation method, model versions and the time window alongside the hardware.

*Hardware: 4 vCPU, 16 GB RAM, PostgreSQL 16 + pgvector (40,000 chunks, 100-query golden eval set)*

| Configuration | \`p50\` Latency | \`p95\` Latency | Throughput (QPS) | RAGAS Faithfulness | Context Recall | Est. Cost / 1k Queries |
|---|---|---|---|---|---|---|
| Baseline (Dense Vector Only) | \`310 ms\` | \`540 ms\` | \`42 QPS\` | \`0.71\` | \`0.68\` | \`$1.20\` |
| + Hybrid BM25 + RRF | \`355 ms\` | \`610 ms\` | \`36 QPS\` | \`0.83\` | \`0.86\` | \`$1.20\` |
| + Cross-Encoder Rerank + Redis Cache | \`190 ms\` | \`740 ms\` | \`68 QPS\` | **\`0.94\`** | **\`0.91\`** | **\`$0.78\`** |

> [!TIP]
> The last row improves median latency while p95 worsens from 610 to 740 ms. Two features changed together. Run separate cache-only and reranking-only trials to isolate their effects.

---

## 4. High-Signal English Technical Communication Scenarios

Practice concise, calm, structured phrasing across the 5 most common interview and workplace scenarios:

| Scenario | Weak / Rushed Phrasing ❌ | Clear Senior English Phrasing ✅ |
|---|---|---|
| **1. Design Review Disagreement** | *"No, MongoDB is bad here, we must use Postgres."* | *"I see why MongoDB is tempting for flexible schemas. My concern is our transactional billing invariants—using PostgreSQL with a \`JSONB\` column gives us schema flexibility while preserving ACID guarantees. What do you think?"* |
| **2. Explaining a Bottleneck** | *"The API was slow so we added indexes and caching."* | *"Profiling showed p95 latency was dominated by N+1 SQL queries rather than Python CPU. Adding a composite index and eager-loading cut p95 from 420 ms to 95 ms before we even touched Redis."* |
| **3. Incident review** | “Someone broke the deployment.” | “The migration held a lock for 45 seconds. We added lock timeouts and will test the migration on representative data before retrying.” |
| **4. Clarifying Ambiguity** | *(Silently assumes requirements and builds the wrong thing)* | *"Before I design the storage layer, let me confirm two assumptions: is eventual consistency within 5 seconds acceptable for the feed, and do we need multi-region active-active writes?"* |
| **5. Handling an Unknown Honestly** | *(Bluffs or guesses wildly)* | *"I haven't operated Kafka MirrorMaker 2 in production yet, so I don't want to guess the exact config flags—but based on how Kafka consumer offsets and replication work, my first instinct would be to watch for offset translation drift during failover."* |

---

## 5. Check Your Understanding (Interview Q&A)

:::qa How many flagship projects should you highlight on your resume and GitHub pinned repos?
Select a small set that demonstrates the skills required. One reproducible example with tests, limitations and an explanation of your contribution can be enough for a detailed discussion.
:::

:::qa Why should your README include a "Limitations & Trade-Offs" section?
State the workload you tested, where performance degraded and which measurement would change your decision. A throughput limit only has meaning alongside the test conditions.
:::

:::qa What is the safest way to disagree with an interviewer or teammate during a technical discussion?
Validate their constraint first (*"I see why X helps with Y..."*), state your concrete engineering risk backed by data or invariants, and propose a hybrid or measurable alternative—keeping the tone collaborative rather than defensive.
:::`,
    }
  ]
});
