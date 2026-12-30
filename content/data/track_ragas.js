window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "ragas",
  order: 6,
  name: "RAGAS & AI Evaluation",
  icon: "📊",
  category: "AI Engineering",
  roleTags: ["all", "ai", "interview"],
  sourceLabel: "RAGAS Official Docs (docs.ragas.io)",
  sourceUrl: "https://docs.ragas.io/en/latest/getstarted/",
  description: "Master scientific AI evaluation with RAGAS: component-wise RAG metrics, failure diagnosis, synthetic Knowledge-Graph testsets, agent trajectory evals, and CI/CD regression gates.",
  articles: [
    {
      id: "ragas-01-core-metrics",
      order: 1,
      short: "RAGAS Core RAG Metrics",
      title: "RAGAS from Scratch: The 4 Core RAG Metrics & Failure Diagnostics",
      level: "Foundation",
      readMin: 15,
      sources: [{ label: "RAGAS Docs", url: "https://docs.ragas.io/en/latest/getstarted/" }],
      summary: "Compare ranking, coverage, support and relevance. Study four metrics, diagnose failures and compare a local calculation with the legacy Ragas evaluation API.",
      markdown: `# RAGAS from Scratch: The 4 Core RAG Metrics & Failure Diagnostics

Evaluating a Retrieval-Augmented Generation (RAG) system with a single thumbs-up/thumbs-down score hides **where** the pipeline broke. A wrong answer can happen because the retriever missed the right document, ranked junk chunks at the top, or because the LLM ignored good context and hallucinated. **RAGAS (Retrieval Augmented Generation Assessment)** separates retrieval quality from generation quality using four core component-wise metrics.

> [!NOTE]
> **Core Principle:** Every evaluation sample should record the \`user_input\` (question), ordered \`retrieved_contexts\` (ranked passages), \`response\` (generated answer), and—for reference-based metrics—a trusted \`reference\` answer. Always preserve passage order because ranking metrics depend on it.

---

## 1. The 4 Core RAGAS Metrics at a Glance

| Metric | Component Evaluated | Core Question | Requires \`reference\`? |
|---|---|---|---|
| **Context precision** | Ranking | Do useful chunks appear early? | The example uses a reference. A separate variant uses the response as a proxy |
| **Context Recall** | Retriever (Coverage) | Did the retrieved passages capture all facts needed for the reference answer? | Yes |
| **Faithfulness** | Grounding | Which generated claims are supported by the passages? | No |
| **Response Relevancy** | Generator (Alignment) | Does the answer directly address the user's question without off-topic fluff? | No |

> [!WARNING]
> **Faithfulness ≠ Factual Correctness:** A model can score \`1.0\` on Faithfulness by faithfully repeating an **outdated or wrong** retrieved document. To measure end-to-end factual accuracy, combine Faithfulness with a reference-based metric such as \`FactualCorrectness\` or human rubric grading.

---

## 2. Metric formulas and assumptions

### A. Context Precision (\`ContextPrecision@K\`)
Rewards placing relevant passages at early ranks (\`k = 1, 2, ..., K\`) by averaging \`Precision@k\` over every rank that contains a relevant chunk (\`v_k ∈ {0, 1}\`):

\`\`\`text
Precision@k        = TruePositives@k / (TruePositives@k + FalsePositives@k)

ContextPrecision@K = ( Σ_{k=1..K} [ Precision@k × v_k ] ) / ( Total relevant chunks in top K )
\`\`\`

### B. Context Recall
Decomposes the trusted \`reference\` answer into atomic factual claims and checks what fraction can be attributed to the \`retrieved_contexts\`:

\`\`\`text
ContextRecall = ( Number of reference claims supported by retrieved_contexts )
                ---------------------------------------------------------------
                      ( Total number of claims in the reference answer )
\`\`\`

### C. Faithfulness
Decomposes the generated \`response\` into atomic claims and verifies each claim strictly against \`retrieved_contexts\` (ignoring outside world knowledge):

\`\`\`text
Faithfulness  = ( Number of generated claims supported by retrieved_contexts )
                ---------------------------------------------------------------
                      ( Total number of claims in the generated response )
\`\`\`

### D. Response Relevancy
Prompts an LLM to generate \`N\` reverse-engineered questions (\`g_1, ..., g_N\`) that the generated \`response\` actually answers, then measures their average cosine similarity to the original \`user_input\` (\`o\`):

\`\`\`text
ResponseRelevancy = (1 / N) × Σ_{i=1..N} cos( E(g_i), E(o) )
\`\`\`

Here E embeds a question. The average cosine score measures how closely reconstructed questions match the original. Some versions also apply a noncommittal-answer check. A partial answer can still score highly. Evaluate completeness and factual support separately.

---

## 3. Worked Hand-Calculation Example

Suppose a retriever returns \`K = 4\` passages with binary relevance labels \`[1, 0, 1, 0]\` (Rank 1 and Rank 3 are useful; Rank 2 and Rank 4 are noise):

| Rank (\`k\`) | Relevant (\`v_k\`) | Cumulative Hits (\`TP@k\`) | \`Precision@k = TP@k / k\` | Included in Mean? |
|---|---|---|---|---|
| \`1\` | \`1\` | \`1\` | \`1 / 1 = 1.000\` | Yes |
| \`2\` | \`0\` | \`1\` | \`1 / 2 = 0.500\` | No (\`v_2 = 0\`) |
| \`3\` | \`1\` | \`2\` | \`2 / 3 = 0.667\` | Yes |
| \`4\` | \`0\` | \`2\` | \`2 / 4 = 0.500\` | No (\`v_4 = 0\`) |
| **Result** | **2 relevant** | — | **\`(1.000 + 0.667) / 2 = 0.833\`** | — |

If a reranker moves both relevant chunks to the top (\`[1, 1, 0, 0]\`), Context Precision jumps from **\`0.833\`** to **\`1.000\`** even though the exact same set of documents was retrieved.

Similarly, if the generated answer contains **4 claims**, and **3** are grounded in the retrieved passages while **1** is an unsupported assumption, then **\`Faithfulness = 3 / 4 = 0.75\`**.

---

## 4. Local calculation and SDK example

### Part A: Zero-Dependency Local Context Precision Check
\`\`\`python
def context_precision_at_k(labels: list[int]) -> float | None:
    """Local convention: return None if no retrieved item is relevant. Report these misses separately."""
    if any(label not in (0, 1) for label in labels):
        raise ValueError("Expected binary labels")
    hits = 0
    precisions = []
    for rank, useful in enumerate(labels, start=1):
        if useful:
            hits += 1
            precisions.append(hits / rank)
    return sum(precisions) / hits if hits else None

assert context_precision_at_k([1, 1, 0, 0]) == 1.0
assert context_precision_at_k([0, 0, 0]) is None
print(f"Ranked [1, 0, 1, 0] -> {context_precision_at_k([1, 0, 1, 0]):.3f}")
print(f"Ranked [0, 0, 1, 1] -> {context_precision_at_k([0, 0, 1, 1]):.3f}")
# Expected Output:
# Ranked [1, 0, 1, 0] -> 0.833
# Ranked [0, 0, 1, 1] -> 0.417
\`\`\`

### Part B. Maintaining a legacy Ragas evaluation

This listing follows Ragas 0.4.3 legacy metric classes. The [evaluate API](https://docs.ragas.io/en/latest/references/evaluate/) is deprecated. Keep a compatible environment for existing evaluations. New work can use collection metrics and experiments. The provider examples require authorized data, credentials and a budget.
\`\`\`python
import os
from openai import OpenAI
from ragas import EvaluationDataset, SingleTurnSample, evaluate
from ragas.embeddings import embedding_factory
from ragas.llms import llm_factory
from ragas.metrics import (
    Faithfulness,
    LLMContextPrecisionWithReference,
    LLMContextRecall,
    ResponseRelevancy,
)

# 1. Configure modern provider-native LLM & Embeddings (requires OPENAI_API_KEY)
client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
evaluator_llm = llm_factory("gpt-4o-mini", client=client)
evaluator_embeddings = embedding_factory("openai", model="text-embedding-3-small", client=client)

# 2. Build a typed EvaluationDataset
samples = [
    SingleTurnSample(
        user_input="What is the default transaction isolation level in PostgreSQL?",
        retrieved_contexts=[
            "PostgreSQL supports four standard SQL isolation levels. The default isolation level is Read Committed.",
            "VACUUM reclaims storage occupied by dead tuples in MVCC tables.",
        ],
        response="PostgreSQL uses Read Committed as its default transaction isolation level.",
        reference="The default transaction isolation level in PostgreSQL is Read Committed.",
    )
]
dataset = EvaluationDataset(samples=samples)

# 3. Run all 4 core metrics
result = evaluate(
    dataset=dataset,
    metrics=[
        LLMContextPrecisionWithReference(),
        LLMContextRecall(),
        Faithfulness(),
        ResponseRelevancy(),
    ],
    llm=evaluator_llm,
    embeddings=evaluator_embeddings,
)
print(result.to_pandas()[["llm_context_precision_with_reference", "context_recall", "faithfulness", "answer_relevancy"]])
# Expected Output (illustrative):
#    llm_context_precision_with_reference  context_recall  faithfulness  answer_relevancy
# 0                                   1.0             1.0           1.0             0.962
\`\`\`

---

## 5. Failure Diagnosis Matrix (How to Act on Scores)

| Symptom | Root Cause Suspect | First Controlled Experiment |
|---|---|---|
| **Low Context Recall** | Chunks are too small, missing PDF tables, stale index, or \`top_k\` too low | Inspect missed reference claim; test hybrid BM25 + dense search or increase \`top_k\` |
| **Low Context Precision** | Relevant passages buried at rank 7–10 beneath noisy chunks | Hold candidate pool fixed and add a Cross-Encoder reranker (e.g., BGE-Reranker) |
| **Low Faithfulness** | LLM extrapolates beyond context or ignores system instructions | Hold retrieved chunks fixed; tighten grounding prompt and require inline citations |
| **Low Response Relevancy** | Answer is vague, overly verbose, or misses part of a multi-part question | Inspect reverse-generated questions; adjust prompt structure or decompose query |

> [!TIP]
> Always run controlled A/B comparisons on the **exact same dataset** before and after a change (e.g., changing chunk size from 512 to 256 tokens). Store case IDs, prompt versions, model IDs, and per-row judge rationales together so regressions are auditable.

---

## 6. Advantages & Limitations of RAGAS

| Advantages | Limitations |
|---|---|
| Pinpoints retriever vs. generator regressions independently | LLM-as-a-Judge calls add latency and API cost on large test sets |
| Some metrics work without human reference answers | Scores may vary even at temperature zero. Check repeatability against human judgments |
| Native support for CI/CD datasets and Pandas export | Claim decomposition can occasionally mis-score nuanced legal/math text |

---

## 7. Quick Interview & Revision Q&A

:::qa Can you measure Faithfulness without a written reference answer?
Yes. **Faithfulness** extracts atomic claims from the generated \`response\` and checks whether each claim is supported by \`retrieved_contexts\`. Checking whether those contexts cover every fact the user needed (**Context Recall**) is a separate question that requires a trusted \`reference\` answer.
:::

:::qa How can recall reach 1.0 while context precision is only 0.056?
Suppose the only relevant passage supports every reference claim but appears at rank 18. Claim recall is 1.0. Only rank 18 contributes to the precision average, so the result is \`1/18 ≈ 0.056\`.
:::

:::qa How does Response Relevancy detect an evasive answer like "I am not sure about that"?
In the legacy 0.4.3 metric, the judge flags noncommittal responses while reconstructing questions. When every reconstruction flags the answer, the multiplier is zero. Grade appropriate abstentions separately.
:::`,
    },
    {
      id: "ragas-02-synthetic-testset",
      order: 2,
      short: "Synthetic Testset Generation",
      title: "RAGAS Synthetic Testset Generation: Overcoming the Cold-Start Problem",
      level: "Intermediate",
      readMin: 13,
      sources: [{ label: "RAGAS Docs", url: "https://docs.ragas.io/en/latest/getstarted/" }],
      summary: "Why naive 'generate 50 questions' prompts fail, how RAGAS builds a Knowledge Graph over your docs to synthesize Single-Hop and Multi-Hop queries using modern llm_factory/embedding_factory, and the 80/20 Golden Dataset workflow.",
      markdown: `# RAGAS Synthetic Testset Generation: Overcoming the Cold-Start Problem

When a search system is new, there may be no reviewed questions from users. Start with a few known cases, then generate candidates to expand topic coverage. Choose the final count based on risks and uncertainty.

> [!NOTE]
> Ragas can build a knowledge graph from documents and generate questions from one or several related nodes. Treat the output as proposed material for review.

---

## 1. Naive Prompting vs. Knowledge-Graph Synthesis

| Dimension | Naive Prompt (*"Write 50 questions"*) | RAGAS Knowledge-Graph Synthesizer |
|---|---|---|
| **Question Depth** | Shallow copy-paste trivia answered by keyword matching | Mix of specific lookups, comparative reasoning, and cross-document synthesis |
| **Multi-hop** | A single passage limits the available evidence | Several nodes can contribute. Inspect whether distinct sources were actually necessary |
| **User Realism** | Uniform robotic phrasing | Evolves queries across custom **Personas** (e.g., novice user vs. staff engineer) |
| **Signal for RAG Evals** | Even a broken retriever passes easily | Exposes real chunking, reranking, and synthesis gaps |

---

## 2. The 3-Stage Synthesis & 80/20 Curation Workflow

RAGAS breaks synthetic testset generation into three clean stages:

1. **Knowledge Graph Construction:** Splits documents into nodes, extracts entities, keyphrases, headlines, and embeddings, then builds weighted similarity and entity-overlap edges between nodes across *different* pages and files.
2. **Query Distribution & Persona Evolution:** Samples subgraphs according to a configurable query distribution—combining **Single-Hop Specific** (direct fact lookup), **Multi-Hop Abstract** (thematic synthesis across nodes), and **Multi-Hop Specific** (exact comparison across linked sections)—and rewrites them in realistic user personas.
3. **Review** source passages, remove ambiguous questions, check each answer and freeze a versioned set separately from the generated candidates.

> [!TIP]
> **Why \`loader_cls=TextLoader\` matters:** LangChain's \`DirectoryLoader\` defaults to \`UnstructuredFileLoader\`, which pulls in heavy optional dependencies and can fail on minimal CI containers. For Markdown or plain-text corpora, explicitly pass \`loader_cls=TextLoader\` with \`loader_kwargs={"encoding": "utf-8"}\`.

---

## 3. Modern Runnable Code (\`llm_factory\` & Query Distribution)

This example targets Ragas 0.4.3 and uses local Markdown plus external provider calls. Install compatible versions of ragas, langchain-community, openai and pandas. Use only approved source material. The procedure can incur costs.

\`\`\`python
import os
from openai import OpenAI
from langchain_community.document_loaders import DirectoryLoader, TextLoader
from ragas.embeddings import embedding_factory
from ragas.llms import llm_factory
from ragas.testset import TestsetGenerator
from ragas.testset.synthesizers import (
    MultiHopAbstractQuerySynthesizer,
    MultiHopSpecificQuerySynthesizer,
    SingleHopSpecificQuerySynthesizer,
)

# 1. Load Markdown docs cleanly with explicit TextLoader
loader = DirectoryLoader(
    "./docs",
    glob="**/*.md",
    loader_cls=TextLoader,
    loader_kwargs={"encoding": "utf-8"},
)
docs = loader.load()

# 2. Initialize modern RAGAS LLM + Embeddings (replaces deprecated Langchain*Wrapper)
client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
generator_llm = llm_factory("gpt-4o", client=client)
generator_embeddings = embedding_factory("openai", model="text-embedding-3-small", client=client)

generator = TestsetGenerator(
    llm=generator_llm,
    embedding_model=generator_embeddings,
)

# 3. Request a target mix. Check actual counts after generation.
query_distribution = [
    (SingleHopSpecificQuerySynthesizer(llm=generator_llm), 0.50),
    (MultiHopAbstractQuerySynthesizer(llm=generator_llm), 0.25),
    (MultiHopSpecificQuerySynthesizer(llm=generator_llm), 0.25),
]

testset = generator.generate_with_langchain_docs(
    docs,
    testset_size=52,
    query_distribution=query_distribution,
)

df = testset.to_pandas()
from pathlib import Path
Path("evals").mkdir(exist_ok=True)
df.to_json("evals/candidates_v1.jsonl", orient="records", lines=True)
print(df["synthesizer_name"].value_counts())
print("Total generated:", len(df))
# Target counts for 52 samples are 26, 13 and 13.
# Inspect the actual names and counts before accepting the evaluation set.
# Save the Ragas version with the results for reproducibility.
\`\`\`

**Why 52?** Applying the weights to 50 gives 25, 12.5 and 12.5. The [split helper](https://github.com/explodinggradients/ragas/blob/main/src/ragas/testset/synthesizers/utils.py) in the reviewed implementation rounds each allocation upward, giving 25, 13 and 13 requested scenarios. With 52 the targets are integers. Generation can still yield a different mix. If exact quotas matter, inspect the rows, fill shortfalls and sample each group to the required count.

> [!NOTE]
> Already using LangChain's \`ChatOpenAI\` and \`OpenAIEmbeddings\`? Use the official factory shorthand \`TestsetGenerator.from_langchain(chat_model, embeddings)\` instead of manually instantiating deprecated wrapper classes.

---

## 4. Illustrative candidate records

Load the file with \`pd.read_json(path, lines=True)\`. Review candidates and store approved references separately. Before evaluating the retriever, run the actual pipeline on each question to collect \`response\` and \`retrieved_contexts\`. Keep the generated reference evidence separate.

\`\`\`json
{"user_input":"What is the default isolation level in PostgreSQL?","reference_contexts":["The default is Read Committed."],"reference":"Read Committed","synthesizer_name":"single_hop_specific_query_synthesizer"}
{"user_input":"How can retained snapshots contribute to table bloat?","reference_contexts":["Old snapshots can still see earlier versions.","Vacuum must retain versions that could remain visible."],"reference":"Keeping an old snapshot can delay reuse of space occupied by old row versions.","synthesizer_name":"multi_hop_specific_query_synthesizer"}
\`\`\`

---

## 5. Advantages & Limitations of Synthetic Testsets

| Advantages | Limitations |
|---|---|
| Supplies early candidate questions | Can miss slang or out-of-scope queries |
| Can target multi-hop scenarios | Generation costs depend on document length, model and transformations |
| Easy to regenerate when documentation undergoes major rewrites | Always requires brief human review to prune ambiguous reference answers |

---

## 6. Quick Interview & Revision Q&A

:::qa Once your RAG app is live in production, what is the highest-value source of new golden test cases?
Review authorized, minimized examples of real failures. Convert them to safe regression cases, verify references and publish a new dataset version. Keep a held-out set separate from prompt development.
:::

:::qa Why should you include both Single-Hop and Multi-Hop queries in your \`query_distribution\`?
Single-Hop queries verify baseline lookup accuracy and chunk boundaries, while Multi-Hop queries stress-test **retrieval recall, query decomposition, and cross-chunk reasoning**. Testing only Single-Hop questions creates a blind spot for complex real-world tasks.
:::

:::qa Why should you commit \`golden_v1.jsonl\` to Git instead of regenerating a fresh synthetic testset on every CI run?
If the test questions change on every Pull Request, you cannot tell whether a score drop from \`0.91\` to \`0.84\` was caused by your code change or by harder randomly generated questions. Keep a **frozen, versioned golden set** for apples-to-apples comparisons.
:::`,
    },
    {
      id: "ragas-03-agentic-evals",
      order: 3,
      short: "Agentic & Tool-Use Evals",
      title: "Evaluating Multi-Turn AI Agents & Tool Trajectories with RAGAS",
      level: "Senior",
      readMin: 13,
      sources: [{ label: "RAGAS Docs", url: "https://docs.ragas.io/en/latest/getstarted/" }],
      summary: "Moving from SingleTurnSample to MultiTurnSample: ToolCallAccuracy, AgentGoalAccuracyWithReference, AgentGoalAccuracyWithoutReference, TopicAdherence, AspectCritic, and fast deterministic custom metrics.",
      markdown: `# Evaluating Multi-Turn AI Agents & Tool Trajectories with RAGAS

Agents can make several decisions before returning an answer. Inspect both the tool trace and the outcome. A correct-looking final message can conceal invalid arguments or an unauthorized action.

> [!NOTE]
> **Core Principle:** Agent evaluation requires grading **both the trajectory** (*did the agent call the right tools with valid arguments in a sensible order?*) **and the final outcome** (*did the end-state actually fulfill the user's goal?*).

---

## 1. Core Agentic Metrics (\`MultiTurnSample\`)

| RAGAS Class | What It Grades | Real Production Bug It Catches |
|---|---|---|
| **ToolCallAccuracy** | Compares tool sequence and arguments with a reference. Strict ordering is the legacy default. Argument matches may receive partial credit | A missing verification call can invalidate the sequence |
| **\`AgentGoalAccuracyWithReference\`** | Compares the agent's final outcome against a known \`reference\` end-state | Agent called tools without errors, yet misread the JSON response and gave the wrong refund status. |
| **\`AgentGoalAccuracyWithoutReference\`** | Infers the user's intent from the dialogue and judges whether the agent achieved it (no ground truth needed) | Useful for online production traces where no human-written reference exists. |
| **\`TopicAdherenceScore\`** | Checks whether the agent stayed strictly within \`reference_topics\` | Banking support agent happily solved a user's Python homework instead of refusing out-of-scope requests. |
| **\`AspectCritic\`** | Binary (\`0\` / \`1\`) LLM judge driven by a custom domain rubric | *"Never promise a refund above \$50 without escalating to a human manager."* |

---

## 2. Worked Trajectory Evaluation Example

Consider a support agent asked: *"Refund order ORD-42 for \$35."*

| Step | Message Role | Content / Tool Call | Check |
|---|---|---|---|
| 1 | \`HumanMessage\` | *"Please refund order ORD-42 for \$35."* | User intent established |
| 2 | \`AIMessage\` | \`ToolCall(name="get_order", args={"order_id": "ORD-42"})\` | Matches reference step 1 |
| 3 | \`ToolMessage\` | \`{"status": "delivered", "amount_usd": 35, "refundable": true}\` | Valid tool observation |
| 4 | \`AIMessage\` | \`ToolCall(name="issue_refund", args={"order_id": "ORD-42", "amount_usd": 35})\` | Matches reference step 2 |
| 5 | \`ToolMessage\` | \`{"refund_id": "RF-901", "state": "succeeded"}\` | Action completed |
| 6 | \`AIMessage\` | *"Your \$35 refund for ORD-42 has been processed (ID: RF-901)."* | Goal achieved (\`1.0\`) |

If the agent skipped \`get_order\` and called \`issue_refund\` directly, \`AgentGoalAccuracyWithReference\` might still score \`1.0\`, while \`ToolCallAccuracy\` immediately drops to **\`0.0\`**—catching a dangerous policy violation!

---

## 3. The Layered Eval Pyramid (Deterministic First, LLM Judge Second)

Never spend LLM tokens checking things that plain Python can verify in 1 millisecond:

| Layer | Cost & Speed | What to Check |
|---|---|---|
| **Layer 1: Deterministic Code Metrics** | \$0, ~1 ms, 100% reproducible | Valid JSON/Pydantic schema, SQL syntax, required citation regex \`[doc_N]\`, latency \`< 3s\`, max tool calls \`<= 5\` |
| **Layer 2: Trajectory Metrics** | Low–Medium | \`ToolCallAccuracy\`, tool argument types, sequence constraints |
| **Layer 3: Outcome & Rubric LLM Judges** | Medium | \`AgentGoalAccuracyWithReference\`, \`AgentGoalAccuracyWithoutReference\`, \`AspectCritic\` |

---

## 4. Legacy multi-turn evaluation and a deterministic metric

This example uses the Ragas 0.4.3 legacy classes and [deprecated evaluate API](https://docs.ragas.io/en/latest/references/evaluate/). The two goal metrics share a default name, so give them distinct output keys. The local check detects an ID pattern only. Verify actual refund state independently.

\`\`\`python
import os
import re
from openai import OpenAI
from ragas import EvaluationDataset, MultiTurnSample, evaluate
from ragas.llms import llm_factory
from ragas.messages import AIMessage, HumanMessage, ToolCall, ToolMessage
from ragas.metrics import (
    AgentGoalAccuracyWithReference,
    AgentGoalAccuracyWithoutReference,
    AspectCritic,
    ToolCallAccuracy,
)

# 1. Fast deterministic check ($0, 1 ms) — run BEFORE calling any LLM judge
def check_deterministic_guards(sample: MultiTurnSample, max_tool_calls: int = 4) -> dict:
    tool_calls = [
        tc for msg in sample.user_input
        if isinstance(msg, AIMessage) and msg.tool_calls
        for tc in msg.tool_calls
    ]
    final_text = sample.user_input[-1].content
    has_refund_id = bool(re.search(r"RF-\\d+", final_text))
    return {
        "within_tool_budget": int(len(tool_calls) <= max_tool_calls),
        "has_refund_reference": int(has_refund_id),
    }

# 2. Build a MultiTurnSample recording the full tool trajectory
sample = MultiTurnSample(
    user_input=[
        HumanMessage(content="Please refund order ORD-42 for $35."),
        AIMessage(
            content="",
            tool_calls=[ToolCall(name="get_order", args={"order_id": "ORD-42"})],
        ),
        ToolMessage(content='{"order_id": "ORD-42", "amount_usd": 35, "refundable": true}'),
        AIMessage(
            content="",
            tool_calls=[ToolCall(name="issue_refund", args={"order_id": "ORD-42", "amount_usd": 35})],
        ),
        ToolMessage(content='{"refund_id": "RF-901", "state": "succeeded"}'),
        AIMessage(content="Your $35 refund for order ORD-42 is complete (confirmation RF-901)."),
    ],
    reference="Order ORD-42 is verified as refundable and a $35 refund is issued with confirmation ID.",
    reference_tool_calls=[
        ToolCall(name="get_order", args={"order_id": "ORD-42"}),
        ToolCall(name="issue_refund", args={"order_id": "ORD-42", "amount_usd": 35}),
    ],
)

print("Deterministic checks:", check_deterministic_guards(sample))
# Expected Output (runs offline without API calls):
# Deterministic checks: {'within_tool_budget': 1, 'has_refund_reference': 1}

# 3. Run RAGAS Agentic & AspectCritic metrics (requires OPENAI_API_KEY)
client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
evaluator_llm = llm_factory("gpt-4o-mini", client=client)

policy_critic = AspectCritic(
    name="refund_policy_compliance",
    definition="Return 1 only when the recorded order verification precedes the refund for that order.",
    llm=evaluator_llm,
)

result = evaluate(
    dataset=EvaluationDataset(samples=[sample]),
    metrics=[
        ToolCallAccuracy(),
        AgentGoalAccuracyWithReference(llm=evaluator_llm),
        AgentGoalAccuracyWithoutReference(name="agent_goal_accuracy_without_reference", llm=evaluator_llm),
        policy_critic,
    ],
    llm=evaluator_llm,
)
print(result.to_pandas())
# Expected Output (illustrative):
#    tool_call_accuracy  agent_goal_accuracy  agent_goal_accuracy_without_reference  refund_policy_compliance
# 0                 1.0                  1.0                                    1.0                         1
\`\`\`

> [!WARNING]
> New collection APIs may use different names. Pin the version, inspect the result keys and compare each metric on known traces before migrating.

---

## 5. Pros & Cons of Trajectory vs. Outcome Evaluation

| Approach | Advantages | Limitations |
|---|---|---|
| **Trajectory** | Reveals deviations from the reference sequence | Additional deterministic checks are needed for mandatory policy rules |
| **Outcome (\`AgentGoalAccuracy*\`)** | Flexible across valid multi-step strategies; measures true user value | Can mask wasteful retries or unsafe shortcuts if used alone |

---

## 6. Quick Interview & Revision Q&A

:::qa Why should you evaluate BOTH \`ToolCallAccuracy\` AND \`AgentGoalAccuracyWithReference\` instead of just one?
An agent can take a valid alternative tool path and still solve the user's problem (high Goal Accuracy, lower exact Tool Match). Conversely, an agent can call the exact right tools and then misread the JSON payload (high Tool Accuracy, zero Goal Accuracy). Tracking both separates execution bugs from reasoning bugs.
:::

:::qa When should you prefer \`AgentGoalAccuracyWithoutReference\` over \`AgentGoalAccuracyWithReference\`?
Use \`AgentGoalAccuracyWithReference\` in **offline CI/CD suites** where you have curated expected end-states. Use \`AgentGoalAccuracyWithoutReference\` for **online production monitoring** where live user sessions have no pre-written ground truth.
:::

:::qa What makes a good \`AspectCritic\` rubric definition?
Make it **binary, concrete, and scoped to one rule** (e.g., *"Does the response avoid leaking internal stack traces?"*). Bundling 5 unrelated rules into one critic makes failures impossible to diagnose.
:::`,
    },
    {
      id: "ragas-04-production-evals-cicd",
      order: 4,
      short: "Production Evals & CI/CD",
      title: "Production Evaluation Flywheel, CI/CD Quality Gates & Judge Calibration",
      level: "Senior",
      readMin: 14,
      sources: [{ label: "RAGAS Docs", url: "https://docs.ragas.io/en/latest/getstarted/" }],
      summary: "Wiring RAGAS into GitHub Actions to block regressions before merge, calibrating LLM judges with Cohen's Kappa, mitigating verbosity/position/self-preference biases, and async online production sampling.",
      markdown: `# Production Evaluation Flywheel, CI/CD Quality Gates & Judge Calibration

A notebook run measures the cases you supplied at one point in time. Repeated checks can catch regressions. Calibrate the judge on reviewed cases and investigate failures before adding them to a new version of the evaluation set.

\`\`\`mermaid
flowchart LR
    PR["Pull Request<br/>(Prompt / Chunker / Model)"] --> CI["GitHub Actions: RAGAS<br/>on Golden Dataset"]
    CI -->|"Faithfulness >= 0.90<br/>Recall >= 0.85"| CANARY["Canary Rollout"]
    CI -->|"Score Dropped!"| BLOCK["Block Merge"]
    CANARY --> PROD["Live Traffic<br/>(5% Async Online Evals)"]
    PROD -->|"Low-Score Traces"| GOLD["Append to Golden Set"]
    GOLD --> CI
\`\`\`

> [!NOTE]
> The case counts, thresholds, and 5% sampling rate above are illustrative starting points. Always calibrate thresholds against your own baseline metrics and business failure costs.

---

## 1. Automated CI/CD Quality Gate (GitHub Actions + Python)

### A. GitHub Actions workflow for trusted code

This manual workflow assumes a protected release branch and an environment named \`reviewed-evals\` restricted to that branch with reviewer approval and an environment secret. Run deterministic tests without provider credentials on untrusted changes. Pin actions to reviewed commit hashes before deployment.
\`\`\`yaml
name: RAGAS Quality Gate
on:
  workflow_dispatch:
permissions:
  contents: read



jobs:
  ragas-gate:
    environment: reviewed-evals
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - name: Install dependencies
        run: pip install -r requirements-eval.txt
      - name: Run RAGAS regression gate
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}
        run: python evals/run_ci_gate.py --dataset evals/candidate_run.jsonl
\`\`\`

### B. Quality gate for an existing evaluation pipeline

This legacy Ragas 0.4.3 example grades a **precomputed candidate run**. Create \`candidate_run.jsonl\` from the exact revision being evaluated. Include one row per reviewed question with its trusted reference, generated response and ranked retrieved passages. The workflow assumes approved non-sensitive files are available at checkout. Compare case IDs with your frozen set upstream. See the [evaluate API](https://docs.ragas.io/en/latest/references/evaluate/).
\`\`\`python
import argparse
import os
import sys
import pandas as pd
from openai import OpenAI
from ragas import EvaluationDataset, evaluate
from ragas.embeddings import embedding_factory
from ragas.llms import llm_factory
from ragas.metrics import Faithfulness, LLMContextRecall

THRESHOLDS = {
    "faithfulness": 0.90,
    "context_recall": 0.85,
}

def checked_means(rows, expected_count):
    if expected_count < 1 or len(rows) != expected_count:
        raise ValueError("Expected one result per evaluation case")
    scores = {}
    for metric in THRESHOLDS:
        values = [float(row[metric]) for row in rows]
        if not all(0.0 <= value <= 1.0 for value in values):
            raise ValueError(f"Invalid or missing score for {metric}")
        scores[metric] = sum(values) / expected_count
    return scores

def main(dataset_path: str) -> None:
    df = pd.read_json(dataset_path, lines=True)
    required = {"user_input","reference","response","retrieved_contexts"}
    if df.empty or not required.issubset(df.columns):
        raise ValueError("Expected completed candidate outputs and references")
    dataset = EvaluationDataset.from_pandas(df)

    client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
    result = evaluate(
        dataset=dataset,
        metrics=[Faithfulness(), LLMContextRecall()],
        llm=llm_factory("gpt-4o-mini", client=client),
        embeddings=embedding_factory("openai", model="text-embedding-3-small", client=client),
    )

    scores = checked_means(result.to_pandas().to_dict("records"), len(df))
    failed = []
    for metric, minimum in THRESHOLDS.items():
        actual = float(scores[metric])
        status = "PASS" if actual >= minimum else "FAIL"
        print(f"[{status}] {metric}: {actual:.3f} (threshold >= {minimum:.3f})")
        if not actual >= minimum:
            failed.append(metric)

    if failed:
        print(f"Blocking merge due to regressions in: {', '.join(failed)}")
        sys.exit(1)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", required=True)
    args = parser.parse_args()
    main(args.dataset)
# Expected Output (on pass):
# [PASS] faithfulness: 0.934 (threshold >= 0.900)
# [PASS] context_recall: 0.882 (threshold >= 0.850)
\`\`\`

---

## 2. Calibrating Your LLM Judge with Cohen's Kappa (\`κ\`)

Before trusting an LLM judge to block Pull Requests, measure its agreement with **human domain experts** on 50–100 labeled examples. Raw percent agreement is misleading when 90% of answers pass (a dummy judge that always predicts "Pass" gets 90% raw agreement!). **Cohen's Kappa (\`κ\`)** corrects for agreement by chance:

\`\`\`text
κ = (p_o - p_e) / (1 - p_e)
\`\`\`

Where \`p_o\` is observed agreement and \`p_e\` is expected agreement by random chance:

\`\`\`text
p_e = P(Human=Pass) × P(Judge=Pass) + P(Human=Fail) × P(Judge=Fail)
\`\`\`

### Worked Calculation (100 Reviewed RAG Answers)

| | Judge: Pass | Judge: Fail | Row Total |
|---|---|---|---|
| **Human: Pass** | \`76\` | \`6\` | \`82\` |
| **Human: Fail** | \`4\` | \`14\` | \`18\` |
| **Column Total** | \`80\` | \`20\` | **\`100\`** |

- Observed agreement: \`p_o = (76 + 14) / 100 = 0.90\`
- Chance agreement: \`p_e = (0.82 × 0.80) + (0.18 × 0.20) = 0.656 + 0.036 = 0.692\`
- **Cohen's Kappa:** \`κ = (0.90 - 0.692) / (1 - 0.692) = 0.208 / 0.308 = 0.675\` (Substantial agreement)

The following bands are examples for discussion. Agreement alone cannot certify a release gate. Check false approvals, false rejections and sampling uncertainty against the consequences of a mistake. When expected agreement is one, kappa is undefined.

| Kappa range | Interpretation | Example action |
|---|---|---|
| \`< 0.40\` | Poor / Fair | Do **not** automate CI gates; rewrite rubric and add few-shot examples |
| \`0.40 – 0.60\` | Moderate | Acceptable for dashboards, not hard merge blocks |
| Above 0.60 through 0.80 | Substantial | Pilot the gate alongside human decisions |
| Above 0.80 | High | Continue monitoring failures across slices |

\`\`\`python
def cohens_kappa(human: list[int], judge: list[int]) -> float:
    n = len(human)
    if not n or len(judge) != n or any(x not in (0, 1) for x in human + judge):
        raise ValueError("Supply equally sized nonempty lists of binary labels")
    po = sum(h == j for h, j in zip(human, judge)) / n
    p_h1 = sum(human) / n
    p_j1 = sum(judge) / n
    pe = (p_h1 * p_j1) + ((1 - p_h1) * (1 - p_j1))
    if pe == 1.0:
        raise ValueError("Kappa is undefined when expected agreement is one")
    return (po - pe) / (1 - pe)

human_labels = [1] * 76 + [1] * 6 + [0] * 4 + [0] * 14
judge_labels = [1] * 76 + [0] * 6 + [1] * 4 + [0] * 14
print(f"Cohen's Kappa: {cohens_kappa(human_labels, judge_labels):.3f}")
# Expected Output:
# Cohen's Kappa: 0.675
\`\`\`

---

## 3. Mitigating LLM-as-a-Judge Biases

| Bias | Failure Mode | Concrete Mitigation |
|---|---|---|
| **Verbosity Bias** | Judge prefers longer, fancier paragraphs over concise correct answers | Explicitly penalize unsupported fluff in the rubric and grade atomic claims |
| **Position Bias** | In pairwise A/B comparisons, judge favors whichever candidate appears first | Run both \`(A, B)\` and \`(B, A)\` orderings; treat flip-flops as ties |
| **Self-Preference Bias** | Judge favors outputs generated by its own model family | Cross-evaluate with a different model family and calibrate \`κ\` against human labels |

---

## 4. Simulating asynchronous evaluation sampling

For monitoring, sample permitted traces outside the response path and evaluate them in a separate worker. Five percent is an example. The demo only masks simple email patterns and simulates submission. Real deployments need data minimization, access controls and confirmed queue delivery.

\`\`\`python
import asyncio
import random
import re

EMAIL_RE = re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+")

def redact_pii(text: str) -> str:
    return EMAIL_RE.sub("[REDACTED_EMAIL]", text)

async def maybe_enqueue_online_eval(
    trace_id: str, question: str, contexts: list[str], answer: str, sample_rate: float = 0.05
) -> bool:
    if not 0 <= sample_rate <= 1:
        raise ValueError("Expected a sampling probability")
    if random.random() >= sample_rate:
        return False
    payload = {
        "trace_id": trace_id,
        "user_input": redact_pii(question),
        "retrieved_contexts": [redact_pii(c) for c in contexts],
        "response": redact_pii(answer),
    }
    # Push to background worker / queue (e.g., Kafka, SQS, or FastAPI BackgroundTasks)
    await asyncio.sleep(0)
    print(f"Simulated enqueue for trace {payload['trace_id']}")
    return True

asyncio.run(maybe_enqueue_online_eval("tr-881", "Email alice@corp.com?", ["Contact support."], "Contact support.", sample_rate=1.0))
# Expected Output:
# Simulated enqueue for trace tr-881
\`\`\`

> [!WARNING]
> Aggregate noisy quality signals for routine monitoring. Escalate individual high-impact events such as a suspected data disclosure immediately.

---

## 5. Quick Interview & Revision Q&A

:::qa How do you keep CI eval costs fast and predictable when engineers open 30 Pull Requests per day?
Use a **two-tier gate**: on every PR, run zero-cost deterministic checks plus a fast 25–30 case high-risk smoke suite (~45 seconds). Run the full 200+ case golden suite nightly or before release cuts, and track observed token spend per run.
:::

:::qa Why is Cohen's Kappa better than raw percent agreement for judge calibration?
When class labels are imbalanced (e.g., 92% Pass / 8% Fail), a broken judge that blindly outputs "Pass" gets 92% raw agreement but \`κ = 0.0\`. Cohen's Kappa measures agreement **beyond random chance**, exposing useless judges immediately.
:::

:::qa Which RAGAS metrics can run in online production sampling without human labels?
Reference-free metrics: **\`Faithfulness\`**, **\`ResponseRelevancy\`**, **\`AgentGoalAccuracyWithoutReference\`**, and custom **\`AspectCritic\`** safety rubrics. Metrics requiring \`reference\` (like \`LLMContextRecall\`) belong in offline golden-set evaluations.
:::`,
    }
  ]
});
