// Curated Senior & Staff Engineering Advice from respected public engineering sources.
window.SENIOR_ADVICE = [
  {
    id: "adv-aws-retries",
    cat: "Systems & Reliability",
    title: "When to retry a failed request",
    author: "Marc Brooker · AWS Builders' Library",
    url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
    principle: "Immediate retries can amplify an outage. Retry transient failures only when repeating the operation is safe and time remains. Backoff and jitter spread retries across time.",
    juniorVsSenior: "A fixed loop retries even under overload. Instead, set a deadline and measure extra traffic. A sample policy might allow 10 retries per 100 original requests. Tune this limit to capacity and latency goals.",
    action: "Audit your HTTP/DB clients: set connect + read timeouts, add full jitter, and verify idempotency keys on every retried write."
  },
  {
    id: "adv-google-sre",
    cat: "Systems & Reliability",
    title: "100% Reliability Is the Wrong Target — Manage an Error Budget",
    author: "Google SRE Book",
    url: "https://sre.google/sre-book/embracing-risk/",
    principle: "Chasing 100% uptime freezes product velocity while users cannot even tell the difference between 99.99% and 100% over a flaky mobile network.",
    juniorVsSenior: "Junior treats every minor alert as an emergency. Senior defines an explicit SLO (e.g., 99.9%), tracks the remaining error budget, and spends it intentionally on faster releases.",
    action: "Define one user-facing SLI (latency or success rate) and one SLO for your service before adding more dashboards."
  },
  {
    id: "adv-strangler-fig",
    cat: "Systems & Reliability",
    title: "Migrate Legacy Systems Incrementally with the Strangler Fig Pattern",
    author: "Martin Fowler",
    url: "https://martinfowler.com/bliki/StranglerFigApplication.html",
    principle: "Big-bang rewrites almost always stall or fail because the legacy system keeps evolving while the rewrite tries to catch a moving target.",
    juniorVsSenior: "Junior proposes freezing features for 6 months to rewrite from scratch. Senior puts a routing facade in front and migrates one endpoint or domain slice at a time with dark launches.",
    action: "Pick the highest-pain, lowest-coupling endpoint first, shadow-test traffic against the new service, and cut over incrementally."
  },
  {
    id: "adv-danluu-postmortems",
    cat: "Systems & Reliability",
    title: "Blameless Postmortems Fix Systems; Blaming People Hides Bugs",
    author: "Dan Luu",
    url: "https://danluu.com/postmortem-lessons/",
    principle: "If a single tired engineer running one command can take down production, the real root cause is the missing guardrail—not the engineer.",
    juniorVsSenior: "Junior writes 'be more careful next time' in incident reviews. Senior adds automated pre-flight checks, canary rollouts, and instant rollback scripts so the mistake becomes impossible.",
    action: "Replace every 'human error' action item in your next postmortem with a concrete engineering guardrail or automated check."
  },
  {
    id: "adv-karpathy-recipe",
    cat: "AI & ML Engineering",
    title: "Become One With the Data & Overfit a Single Batch First",
    author: "Andrej Karpathy",
    url: "https://karpathy.github.io/2019/04/25/recipe/",
    principle: "Neural networks fail silently: a wrong tensor shape, broken label alignment, or missing zero_grad still trains—just badly.",
    juniorVsSenior: "Junior launches an 8-hour GPU run on a complex architecture immediately. Senior inspects raw samples by eye, checks loss at initialization (`-ln(1/C)`), and verifies the model can overfit 1 tiny batch to ~0 loss.",
    action: "Before scaling any training run, run a 10-second single-batch overfit test and verify your baseline beats a dumb constant predictor."
  },
  {
    id: "adv-eugene-llm",
    cat: "AI & ML Engineering",
    title: "Start With Evals, Prompting & Retrieval Before Fine-Tuning",
    author: "Eugene Yan",
    url: "https://eugeneyan.com/writing/llm-patterns/",
    principle: "Prompting + RAG solves most knowledge and formatting problems in days; fine-tuning is expensive to maintain and locks you to a base model.",
    juniorVsSenior: "Junior jumps straight to LoRA fine-tuning when prompts look shaky. Senior builds an evaluation set first, optimizes retrieval + structured outputs + few-shot examples, and only fine-tunes for style, latency, or narrow domain gains.",
    action: "Collect 50–100 real production queries with graded expected outputs before changing models or fine-tuning."
  },
  {
    id: "adv-hamel-evals",
    cat: "AI & ML Engineering",
    title: "Look at Your LLM Traces Every Week — Don't Blindly Trust Generic Metrics",
    author: "Hamel Husain",
    url: "https://hamel.dev/blog/posts/evals/",
    principle: "Off-the-shelf LLM-as-a-Judge scores miss domain-specific failure modes unless you inspect real failure traces and calibrate judges against human labels.",
    juniorVsSenior: "Junior ships when a generic score hits 0.85 without reading failures. Senior categorizes 100 real failure traces into a taxonomy, writes fast deterministic assertions first, and calibrates LLM judges with Cohen's Kappa.",
    action: "Export 30 recent LLM failures into a spreadsheet, tag the root cause of each, and turn the top 3 failure modes into automated CI checks."
  },
  {
    id: "adv-chip-huyen",
    cat: "AI & ML Engineering",
    title: "Data Quality & Feedback Loops Beat Model Architecture Tweaks",
    author: "Chip Huyen",
    url: "https://huyenchip.com/blog/",
    principle: "In production ML, clean labels, leakage-free splits, and fast feedback loops consistently outperform spending weeks swapping model backbones.",
    juniorVsSenior: "Junior chases a +0.5% offline benchmark bump with a heavier model. Senior fixes label noise, removes target leakage, reduces inference latency, and monitors input drift in production.",
    action: "Audit your feature pipeline for train/serve skew and future leakage before tuning hyperparameters."
  },
  {
    id: "adv-boring-tech",
    cat: "Architecture & Craft",
    title: "Choose Boring Technology — Spend Your Innovation Tokens Wisely",
    author: "Dan McKinley",
    url: "https://mcfunley.com/choose-boring-technology",
    principle: "Every new database, queue, or framework brings unknown operational failure modes. You only get ~3 'innovation tokens' per company—spend them on your core differentiator.",
    juniorVsSenior: "Junior picks 5 trendy tools for a greenfield app. Senior uses boring, battle-tested defaults (Postgres, Redis, Python/Go) so the team spends energy on the actual business problem.",
    action: "For every new dependency in a design doc, write one paragraph explaining why Postgres or your existing stack cannot solve it."
  },
  {
    id: "adv-monolith-first",
    cat: "Architecture & Craft",
    title: "Start With a Modular Monolith Before Splitting Into Microservices",
    author: "Martin Fowler",
    url: "https://martinfowler.com/bliki/MonolithFirst.html",
    principle: "Microservices solve organizational scaling problems, not early code organization problems. Drawing service boundaries before you understand the domain creates a distributed monolith.",
    juniorVsSenior: "Junior splits a 3-person project into 8 microservices. Senior builds clean module boundaries inside one deployable unit and extracts a service only when scaling, team ownership, or deployment cadence demands it.",
    action: "Enforce clean module interfaces inside your monolith first—extracting a well-bounded module later is easy."
  },
  {
    id: "adv-julia-debugging",
    cat: "Architecture & Craft",
    title: "Debug by Forming Falsifiable Hypotheses, Not Guessing Randomly",
    author: "Julia Evans (jvns.ca)",
    url: "https://jvns.ca/blog/2022/12/21/a-debugging-manifesto/",
    principle: "Every bug happens for a logical, inspectable reason. Making the bug smaller and verifying your assumptions one by one beats randomly changing code.",
    juniorVsSenior: "Junior tweaks 4 things at once hoping the error disappears. Senior shrinks the reproducer to 10 lines, inspects the exact inputs/network packets/syscalls, and verifies every 'impossible' assumption.",
    action: "When stuck for >15 minutes, write down 3 assumptions you believe are true—and prove each one with a concrete log or test."
  },
  {
    id: "adv-deep-modules",
    cat: "Architecture & Craft",
    title: "Prefer Deep Modules (Simple Interface, Rich Implementation)",
    author: "John Ousterhout · A Philosophy of Software Design",
    url: "https://web.stanford.edu/~ouster/cgi-bin/book.php",
    principle: "Splitting code into dozens of tiny pass-through wrapper classes increases cognitive load without hiding any real complexity.",
    juniorVsSenior: "Junior creates 5 abstraction layers for a single SQL query. Senior designs small, crisp interfaces (like Unix file I/O) that hide complex implementation details cleanly behind them.",
    action: "During code review, flag wrapper functions whose signature is just as complex as their body."
  },
  {
    id: "adv-staffeng-matters",
    cat: "Staff+ Career & Leadership",
    title: "Work on What Matters, Not Just What Is Urgent or Flashy",
    author: "Will Larson · StaffEng.com",
    url: "https://staffeng.com/guides/work-on-what-matters/",
    principle: "Senior/Staff impact is measured by removing existential bottlenecks and unlocking other teams—not by closing the most Jira tickets or polishing low-impact refactors.",
    juniorVsSenior: "Junior optimizes a rarely-hit utility function. Senior asks: 'What is the single biggest risk to our company's next 12 months?' and aligns stakeholders around solving it.",
    action: "List your current tasks and mark which ones directly move a team-level or company-level metric."
  },
  {
    id: "adv-being-glue",
    cat: "Staff+ Career & Leadership",
    title: "Recognize 'Glue Work' — Make Coordination Visible or Share It",
    author: "Tanya Reilly",
    url: "https://noidea.dog/glue",
    principle: "Onboarding, unblocking teammates, and writing docs keep teams healthy—but doing glue work exclusively without technical ownership can stall IC promotions.",
    juniorVsSenior: "Junior silently absorbs all unowned coordination work. Senior rotates operational/glue duties across the team while pairing alignment work with concrete technical leadership.",
    action: "Keep a weekly brag doc separating technical architecture wins from team-enabling coordination work."
  },
  {
    id: "adv-design-docs",
    cat: "Staff+ Career & Leadership",
    title: "Write Short RFCs / Design Docs Before Writing 1,000 Lines of Code",
    author: "Gergely Orosz · The Pragmatic Engineer",
    url: "https://blog.pragmaticengineer.com/software-architecture-is-overrated/",
    principle: "A 2-page design doc listing problem, constraints, alternatives considered, and failure modes catches expensive architectural mistakes in 30 minutes instead of 3 weeks.",
    juniorVsSenior: "Junior opens a 1,500-line PR surprising the whole team. Senior circulates a crisp 1-page RFC with explicit trade-offs and 'what we chose NOT to do' before coding.",
    action: "Before your next multi-day feature, write a 1-page doc covering Context, Proposed Design, Alternatives Rejected, and Rollback Plan."
  },
  {
    id: "adv-delete-code",
    cat: "Staff+ Career & Leadership",
    title: "The Best Code Is Code You Safely Delete",
    author: "Kelsey Hightower",
    url: "https://github.com/kelseyhightower/nocode",
    principle: "Every line of code you write is a liability that must be read, tested, patched, and debugged for years. Simplifying or deleting dead paths is pure leverage.",
    juniorVsSenior: "Junior measures productivity by lines added. Senior celebrates PRs that delete 800 lines of flaky custom code in favor of a simple standard library call.",
    action: "Set aside time each sprint to remove unused feature flags, dead endpoints, and obsolete abstractions."
  }
];
