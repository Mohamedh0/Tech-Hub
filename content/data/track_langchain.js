window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "langchain",
  order: 7,
  name: "LangChain & LangGraph",
  icon: "🔗",
  category: "AI Engineering",
  roleTags: ["all", "ai", "interview"],
  sourceLabel: "LangChain Official Docs (docs.langchain.com)",
  sourceUrl: "https://docs.langchain.com/oss/python/langchain/overview",
  description: "From first chat call to durable multi-agent production systems: models, tools, create_agent, LangGraph StateGraph & reducers, PostgresSaver checkpointers, HITL interrupt(), and Deep Agents.",
  articles: [
    {
      id: "lc-01-overview-models-tools",
      order: 1,
      short: "LangChain Stack, Models & Tools",
      title: "Modern LangChain Stack: Models, Structured Outputs, Tools & create_agent",
      level: "Foundation",
      readMin: 14,
      sources: [{ label: "LangChain Docs", url: "https://docs.langchain.com/oss/python/langchain/overview" }],
      summary: "Beginner-friendly map of LangChain vs LangGraph vs Deep Agents, provider-agnostic init_chat_model, Pydantic structured outputs, clean @tool docstrings, and LCEL vs Agents.",
      markdown: `# Modern LangChain Stack: Models, Structured Outputs, Tools & \`create_agent\`

The modern LangChain Python ecosystem is split into clean, composable layers so you never have to choose between simplicity and production control.

> [!NOTE]
> **Mental Model:** Think of the LangChain stack like building a car:
> - **LangChain (\`init_chat_model\`, \`@tool\`, \`create_agent\`)** gives you standardized, swappable parts (engines, steering, dashboards) and a ready-to-drive agent harness.
> - **LangGraph (\`StateGraph\`)** is the explicit **wiring harness & gearbox** underneath—letting you define exact loops, bounded retries, crash recovery, and human brake pedals.
> - **Deep Agents** sits on top of LangGraph with built-in planning, subagents, and virtual file offloading for long-horizon tasks.

---

## 1. Choosing the Right Layer (LCEL vs. Agents vs. LangGraph)

| Layer | Best Use Case | Control vs. Autonomy | Trade-Off |
|---|---|---|---|
| **LCEL sequence** | Compose a prompt, model and parser | The order of stages is explicit | Generated values, call duration and token cost can still vary |
| **LangChain \`create_agent\`** | Standard tool-calling ReAct agents with minimal boilerplate | LLM chooses which tools to call | Less fine-grained control over custom retry/branch rules |
| **LangGraph StateGraph** | Workflows with branches, cycles and approvals | Explicit state transitions | Durable recovery needs a persistent checkpointer and replay-safe operations |

---

## 2. Swappable Models, Structured Outputs & Clean \`@tool\` Docstrings

Use LangChain 1.x, the matching provider integration and approved credentials. Run the two code blocks in order. Provider support for tools and structured output varies. Pydantic checks field types and allowed values. Handle validation errors and verify the diagnosis independently.

\`\`\`python
from typing import Literal
from pydantic import BaseModel, Field
from langchain.chat_models import init_chat_model
from langchain_core.tools import tool

# 1. Provider-agnostic model initialization (swap 'openai:...' -> 'anthropic:...' in 1 line)
model = init_chat_model("openai:gpt-4o-mini", temperature=0)

# 2. Schema-enforced structured output
class IncidentTriage(BaseModel):
    reasoning: str = Field(description="Brief technical diagnosis before choosing severity")
    severity: Literal["p0", "p1", "p2"]
    owner_team: Literal["payments", "infra", "ml_serving"]

triage_llm = model.with_structured_output(IncidentTriage)
res = triage_llm.invoke("vLLM pods OOMKilled after max_model_len increased to 32768.")
print(res.model_dump())
# Expected Output (illustrative):
# {'reasoning': 'Check container memory events and GPU telemetry before attributing the failure.', 'severity': 'p1', 'owner_team': 'ml_serving'}

# 3. Tool docstrings ARE the LLM's user manual — state WHEN to call and what errors mean
@tool
def fetch_service_metrics(service_name: str, window_minutes: int = 15) -> dict:
    """Fetch p95 latency (ms) and 5xx error rate for a backend microservice.
    Call this ONLY when investigating live latency or outage alerts.
    Returns an error field if the service name is unknown.
    """
    # Synthetic fixture. Only a 15-minute window is available.
    if window_minutes != 15:
        return {"error": "Only a 15-minute fixture is available"}
    known = {"checkout": {"p95_ms": 148, "error_rate": 0.002}}
    if service_name not in known:
        return {"error": f"Unknown service '{service_name}'"}
    return {"service": service_name, "window_minutes": window_minutes, **known[service_name]}
\`\`\`

---

## 3. Side-by-Side: LCEL Pipeline vs. \`create_agent\`

Choose **LCEL** when the sequence of steps is fixed ahead of time, and choose **\`create_agent\`** when the model must decide dynamically whether and how to invoke tools.

\`\`\`python
from langchain_core.prompts import ChatPromptTemplate
from langchain.agents import create_agent

# --- Pattern A: Deterministic LCEL Chain (always runs prompt -> structured LLM) ---
triage_prompt = ChatPromptTemplate.from_messages([
    ("system", "Classify incoming production alerts accurately."),
    ("human", "{alert_text}"),
])
lcel_chain = triage_prompt | model.with_structured_output(IncidentTriage)
lcel_result = lcel_chain.invoke({"alert_text": "Checkout p95 jumped to 2.4s"})
print("LCEL result:", lcel_result.severity, lcel_result.owner_team)

# --- Pattern B: Dynamic Tool-Calling Agent (model decides whether to call tools) ---
assistant = create_agent(
    model=model,
    tools=[fetch_service_metrics],
    system_prompt=(
        "Investigate backend incident questions using tools when live readings are needed. "
        "Distinguish observed measurements from hypotheses."
    ),
)
trace = assistant.invoke({
    "messages": [{"role": "user", "content": "Check checkout latency over the last 15 minutes."}]
})
for msg in trace["messages"]:
    print(f"[{msg.type}] {msg.content}")
# Expected Output (illustrative):
# LCEL result: p1 payments
# [human] Check checkout latency over the last 15 minutes.
# [ai]
# [tool] {"service": "checkout", "window_minutes": 15, "p95_ms": 148, "error_rate": 0.002}
# [ai] Over the last 15 minutes, the checkout service has a p95 latency of 148 ms and a 0.2% 5xx error rate.
\`\`\`

> [!TIP]
> **Verification Habit:** Always test your agent on **two** prompts: one that *requires* a tool call (verify the \`tool\` message appears in the trace) and one that *does not* (verify the model answers directly without wasting a tool call). If a check is mandatory for compliance, enforce it as a deterministic graph node rather than hoping the LLM remembers to call it.

---

## 4. Pros & Cons of \`create_agent\` vs. LCEL

| Approach | Advantages | Limitations |
|---|---|---|
| **LCEL** | Explicit composition is easy to inspect | The sequence shown is fixed. Branching and retries require additional runnables or configuration |
| **\`create_agent\`** | Handles open-ended tool selection and multi-step lookups in 5 lines | Harder to enforce strict business workflows without moving to LangGraph |

---

## 5. Quick Interview & Revision Q&A

:::qa Why should you avoid binding 40 tools to a single LangChain agent?
Tool schemas and descriptions consume input space. Similar tools can be hard to distinguish. Measure selection accuracy with representative requests and expose only tools allowed for that user.
:::

:::qa Why is \`model.with_structured_output(MySchema)\` better than asking the LLM to "reply in JSON"?
\`with_structured_output\` leverages provider-native structured decoding / tool-calling schemas and validates the result directly into a typed Pydantic object—eliminating markdown code-fence stripping and silent key-name typos.
:::

:::qa What should a \`@tool\` return when an external lookup fails (e.g., unknown service ID)?
Return a **clear, structured error message** (like \`{"error": "Unknown service 'foo'"}\`) instead of a fabricated zero or unhandled stack trace. That lets the agent recover gracefully or ask the user for clarification.
:::`,
    },
    {
      id: "lc-02-langgraph-state-cycles",
      order: 2,
      short: "LangGraph State Machines",
      title: "LangGraph from Scratch: StateGraph, Reducers, Conditional Edges & Cycles",
      level: "Intermediate",
      readMin: 15,
      sources: [{ label: "LangChain & LangGraph Docs", url: "https://docs.langchain.com/oss/python/langchain/overview" }],
      summary: "Why linear chains break on real tasks, how State + Reducers (add_messages) work, why you must wrap responses in AIMessage, and a complete self-contained Self-Correcting RAG cycle.",
      markdown: `# LangGraph from Scratch: \`StateGraph\`, Reducers & Cycles

LangGraph represents a workflow with nodes and edges. An acyclic pipeline works for fixed stages. A conditional edge can revisit an earlier node when the application needs a retry.

> [!NOTE]
> **Mental Model:** Picture a LangGraph app as a **flowchart whiteboard** where a shared **Clipboard (\`State\`)** travels from station to station (**Nodes**). Each node reads the clipboard, does one focused job, returns a partial update dictionary, and **Conditional Edges** decide which station runs next—including looping back!

---

## 1. Visual Architecture of a Self-Correcting RAG Cycle

\`\`\`mermaid
flowchart TD
    S([START]) --> R["retrieve<br/>(Hybrid BM25 + Vector)"]
    R --> G["grade<br/>(Check doc relevance)"]
    G -->|"relevant OR retries >= 2"| GEN["Answer if relevant, otherwise abstain"]
    G -->|"irrelevant AND retries < 2"| RW["rewrite<br/>(Refine search query)"]
    RW --> R
    GEN --> E([END])
\`\`\`

---

## 2. How State & Reducers (\`add_messages\`) Work

When a node returns \`{"docs": new_docs}\`, LangGraph merges that dictionary into the global \`State\`:

| State Field Definition | Merge Behavior on Node Return | Example |
|---|---|---|
| \`query: str\` (no reducer) | **Overwrites** previous value | \`{"query": "refined"}\` replaces old \`query\` |
| \`messages: Annotated[list[AnyMessage], add_messages]\` | Appends new IDs and replaces existing messages with matching IDs | \`{"messages": [AIMessage(content="...")]}\` preserves chat history |
| \`results: Annotated[list[str], operator.add]\` | Concatenates lists | Combining \`["a"]\` with \`["b"]\` yields \`["a", "b"]\` |

> [!WARNING]
> **Critical \`add_messages\` Gotcha:** Always wrap generated assistant replies in **\`AIMessage(content=...)\`** (or \`{"role": "assistant", "content": ...}\`)! If a node returns a raw Python string like \`{"messages": ["Here is your answer"]}\`, \`add_messages\` coerces raw strings into **\`HumanMessage\`**—corrupting conversation role alternation and confusing the LLM on subsequent turns!

---

## 3. Complete Self-Contained Runnable Self-Correcting RAG Graph

Copy and run this self-contained script directly in Python (requires \`langgraph\` and \`langchain-core\`, zero API keys needed):

\`\`\`python
from typing import Annotated, TypedDict
from langchain_core.messages import AIMessage, AnyMessage, HumanMessage
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages

class SelfRAGState(TypedDict):
    messages: Annotated[list[AnyMessage], add_messages]
    query: str
    docs: list[str]
    relevant: bool
    retries: int

# Lightweight stubs (swap with Qdrant/OpenSearch + LLM calls in production)
def hybrid_search_and_rerank(query: str) -> list[str]:
    if "mvcc" in query.lower():
        return ["[doc_1] PostgreSQL MVCC retains row versions needed by snapshots. VACUUM can reclaim obsolete versions for reuse."]
    return ["[doc_9] General SQL syntax overview."]

def check_relevance(query: str, docs: list[str]) -> bool:
    return any("MVCC" in d for d in docs)

def rewrite_query(query: str) -> str:
    if "postgres" not in query.lower():
        return query
    return f"{query} PostgreSQL MVCC AUTOVACUUM"

# Graph Nodes
def retrieve(state: SelfRAGState) -> dict:
    return {"docs": hybrid_search_and_rerank(state["query"])}

def grade(state: SelfRAGState) -> dict:
    return {"relevant": check_relevance(state["query"], state["docs"])}

def rewrite(state: SelfRAGState) -> dict:
    return {"query": rewrite_query(state["query"]), "retries": state["retries"] + 1}

def generate(state: SelfRAGState) -> dict:
    context = " ".join(state["docs"])
    answer = f"Based on retrieved evidence: {context}" if state["relevant"] else "Insufficient evidence."
    # IMPORTANT: Wrap string in AIMessage! Raw str would be coerced to HumanMessage.
    return {"messages": [AIMessage(content=answer)]}

def route_after_grade(state: SelfRAGState) -> str:
    if state["relevant"] or state["retries"] >= 2:
        return "generate"
    return "rewrite"

# Wire the StateGraph
builder = StateGraph(SelfRAGState)
for name, fn in [("retrieve", retrieve), ("grade", grade), ("rewrite", rewrite), ("generate", generate)]:
    builder.add_node(name, fn)

builder.add_edge(START, "retrieve")
builder.add_edge("retrieve", "grade")
builder.add_conditional_edges("grade", route_after_grade, {"generate": "generate", "rewrite": "rewrite"})
builder.add_edge("rewrite", "retrieve")
builder.add_edge("generate", END)

app = builder.compile()

# Always pass recursion_limit in production to cap runaway cycles
final_state = app.invoke(
    {
        "messages": [HumanMessage(content="Why is my Postgres table growing after deletes?")],
        "query": "Why is my Postgres table growing after deletes?",
        "docs": [],
        "relevant": False,
        "retries": 0,
    },
    config={"recursion_limit": 12},
)
print("Retries used:", final_state["retries"])
print("Last message type:", final_state["messages"][-1].type)
print("Answer:", final_state["messages"][-1].content)
# Expected Output:
# Retries used: 1
# Last message type: ai
# Answer: Based on retrieved evidence: [doc_1] PostgreSQL MVCC retains row versions needed by snapshots. VACUUM can reclaim obsolete versions for reuse.
\`\`\`

---

## 4. Worked State-Transition Trace

| Step | Node Executed | \`retries\` | \`relevant\` | Key State Update |
|---|---|---|---|---|
| 1 | \`retrieve\` | \`0\` | \`False\` | \`docs = ["[doc_9] General SQL syntax overview."]\` |
| 2 | \`grade\` | \`0\` | \`False\` | Routes to \`rewrite\` (\`retries < 2\`) |
| 3 | \`rewrite\` | \`1\` | \`False\` | Appends \`"PostgreSQL MVCC AUTOVACUUM"\` to \`query\` |
| 4 | \`retrieve\` | 1 | False | Returns the MVCC passage |
| 5 | \`grade\` | \`1\` | \`True\` | Routes to \`generate\` |
| 6 | \`generate\` | \`1\` | \`True\` | Appends \`AIMessage\` to \`messages\` → \`END\` |

---

## 5. Quick Interview & Revision Q&A

:::qa Why use both a retry count and a graph recursion limit?
The retry count supports a graceful fallback. Here two rewrites allow three retrieval attempts. The graph limit counts super-steps and raises an error if execution exceeds the budget. Separate timeouts are needed for slow external calls.
:::

:::qa What bug occurs if a node returns \`{"messages": ["Done!"]}\` to a state field annotated with \`add_messages\`?
\`add_messages\` converts bare strings into **\`HumanMessage\`** objects. Your conversation history ends up with two consecutive \`human\` messages instead of a \`human → ai\` pair, breaking downstream LLM prompts and chat UIs. Always return \`AIMessage(content="Done!")\`.
:::

:::qa Why should LangGraph nodes return only the keys they modified instead of the entire \`state\` dictionary?
Returning partial diffs keeps reducers (like \`add_messages\`) from re-appending duplicate items and makes parallel branches safe when updating disjoint state keys.
:::`,
    },
    {
      id: "lc-03-persistence-hitl-streaming",
      order: 3,
      short: "Persistence, HITL & Streaming",
      title: "Durable Execution: Checkpointers, Human-in-the-Loop (interrupt) & Streaming",
      level: "Senior",
      readMin: 15,
      sources: [{ label: "LangChain & LangGraph Docs", url: "https://docs.langchain.com/oss/python/langchain/overview" }],
      summary: "How Checkpointers (PostgresSaver) give crash recovery & multi-turn memory, why Command(resume=...) re-executes the interrupted node from the start, and real-time SSE streaming with stream_mode.",
      markdown: `# Durable Execution: Checkpointers, Human-in-the-Loop (\`interrupt\`) & Streaming

Production AI workflows cannot live purely in RAM: servers restart, external APIs fail, and high-stakes actions (refunds, database writes, emails) require a human to click **Approve** hours later. LangGraph solves this with **Checkpointers**, **\`interrupt()\` + \`Command(resume=...)\`**, and **multi-mode streaming**.

> [!NOTE]
> A checkpointer stores graph snapshots by thread. The configured backend determines whether they survive a restart. An interrupted node restarts on resume, so design its effects for replay.

---

## 1. Checkpointers (Local Dev → Cloud Production)

| Checkpointer | Persistence | Setup Needed | Best Fit |
|---|---|---|---|
| **\`InMemorySaver\`** | Process RAM (lost on restart) | None | Unit tests & local notebooks |
| **\`SqliteSaver\`** | Local SQLite file | \`pip install langgraph-checkpoint-sqlite\` | Single-node prototypes & CLI tools |
| **\`PostgresSaver\`** | Production PostgreSQL | \`pip install langgraph-checkpoint-postgres\` + \`.setup()\` | **Multi-replica cloud services (FastAPI / K8s)** |

---

## 2. CRITICAL: How \`interrupt()\` & \`Command(resume=...)\` Actually Execute

> [!WARNING]
> **Critical Execution Semantics:** When you resume a paused graph with \`Command(resume=value)\`, LangGraph does **NOT** jump into the middle of the Python function! Instead, it **re-executes the entire interrupted node from its very first line**. When execution hits \`interrupt(...)\` again, LangGraph intercepts the call and immediately returns \`value\` instead of pausing.

### What This Means for Side Effects (Wrong vs. Right)
- **WRONG:** Placing a non-idempotent side effect (charging a card, sending an email, incrementing an external counter) **before** \`interrupt()\` inside the same node—because it will run **twice** (once before pausing, and a second time on resume!).
- Keep work before the interrupt safe to repeat. Require explicit approval before the protected action, then use an idempotency key for any external effect. A crash can trigger retries even after approval.

\`\`\`python
from langgraph.types import interrupt

# WRONG: send_slack_alert() runs TWICE (once on initial hit, again on resume!)
def bad_refund_node(state: dict) -> dict:
    send_slack_alert(state["order_id"])          # <-- BUG: non-idempotent before interrupt!
    decision = interrupt({"order_id": state["order_id"], "prompt": "Approve?"})
    if decision.get("approved"):
        return {"status": "refunded"}
    return {"status": "rejected"}

# RIGHT: No side effects before interrupt(); put notification in an earlier node!
def safe_refund_node(state: dict) -> dict:
    decision = interrupt({
        "action": "stripe_refund",
        "order_id": state["order_id"],
        "amount_usd": state["amount_usd"],
        "prompt": "Approve or reject this refund?",
    })
    if isinstance(decision, dict) and decision.get("approved") is True:
        # This simulation records approval only.
        return {"status": "approved"}
    return {"status": "rejected"}
\`\`\`

---

## 3. Simulating approval with a PostgreSQL checkpointer

Set LANGGRAPH_DB_URI for a local test database. The manager response is simulated. A live endpoint must authenticate the approver, authorize the exact pending request and bind the decision to its order and amount. No payment provider is called.

\`\`\`python
from typing import TypedDict
from langgraph.checkpoint.postgres import PostgresSaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt

class RefundState(TypedDict):
    order_id: str
    amount_usd: float
    status: str

def prepare_refund(state: RefundState) -> dict:
    # Checkpointed BEFORE the approval node — will NOT re-run on resume!
    return {"status": "awaiting_approval"}

def approve_and_execute(state: RefundState) -> dict:
    decision = interrupt({
        "order_id": state["order_id"],
        "amount_usd": state["amount_usd"],
        "prompt": "Approve refund?",
    })
    if isinstance(decision, dict) and decision.get("approved") is True:
        return {"status": "approved"}
    return {"status": "rejected"}

builder = StateGraph(RefundState)
builder.add_node("prepare_refund", prepare_refund)
builder.add_node("approve_and_execute", approve_and_execute)
builder.add_edge(START, "prepare_refund")
builder.add_edge("prepare_refund", "approve_and_execute")
builder.add_edge("approve_and_execute", END)

import os, uuid
DB_URI = os.environ["LANGGRAPH_DB_URI"]
config = {"configurable": {"thread_id": str(uuid.uuid4())}}

with PostgresSaver.from_conn_string(DB_URI) as checkpointer:
    checkpointer.setup()  # Creates checkpoint tables idempotently on first boot
    app = builder.compile(checkpointer=checkpointer)

    # 1. Start execution — pauses cleanly at interrupt() and persists state to Postgres
    for chunk in app.stream(
        {"order_id": "ORD-42", "amount_usd": 120.0, "status": "new"},
        config=config,
        stream_mode="updates",
    ):
        print("Step 1 stream:", chunk)

    # Reuse the same thread ID for the simulated decision.
    for chunk in app.stream(
        Command(resume={"approved": True}),
        config=config,
        stream_mode="updates",
    ):
        print("Step 2 resume:", chunk)
# Expected Output:
# Step 1 stream: {'prepare_refund': {'status': 'awaiting_approval'}}
# Step 1 stream: {'__interrupt__': (Interrupt(value={'order_id': 'ORD-42', 'amount_usd': 120.0, 'prompt': 'Approve refund?'}, ...),)}
# Step 2 resume: {'approve_and_execute': {'status': 'approved'}}
\`\`\`

---

## 4. Choosing the Right \`stream_mode\` for SSE UIs

| \`stream_mode\` | What It Emits | Best UX Use Case |
|---|---|---|
| **\`"updates"\`** | Only the state diff returned by each node as it finishes | Live progress stepper (*"Searching docs → Grading → Ready"*) |
| \`"messages"\` | Message chunks and metadata | Incremental chat display. First-token delay still depends on upstream work |
| **\`"values"\`** | Full graph state snapshot after each super-step | Debugging dashboards & state inspectors |
| Multiple modes | v1 yields mode and payload pairs. v2 yields structured events | Display status separately from text |

---

## 5. Quick Interview & Revision Q&A

:::qa Why must you avoid non-idempotent side effects before \`interrupt()\` inside the same LangGraph node?
Because \`Command(resume=...)\` **re-executes the interrupted node from the beginning** up to the \`interrupt()\` call. Any API call, email, or database write placed above \`interrupt()\` will fire twice! Put prior side effects in an earlier node so they are already checkpointed.
:::

:::qa What is the difference between a LangGraph Checkpointer (short-term memory) and a Store (long-term memory)?
A checkpointer tracks execution within threads. A Store can share selected data across threads through explicit namespaces and keys. The application must authorize access and select a persistent backend.
:::

:::qa Why do we call \`checkpointer.setup()\` when initializing \`PostgresSaver\`?
\`checkpointer.setup()\` creates the required PostgreSQL checkpoint and write tables (\`checkpoints\`, \`checkpoint_blobs\`, \`checkpoint_writes\`) if they do not already exist, preventing runtime missing-table errors on first deployment.
:::`,
    },
    {
      id: "lc-04-multi-agent-deep-agents",
      order: 4,
      short: "Multi-Agent & Deep Agents",
      title: "Multi-Agent Systems, Supervisor Routing, Context Engineering & LangSmith",
      level: "Staff",
      readMin: 15,
      sources: [{ label: "LangChain & LangGraph Docs", url: "https://docs.langchain.com/oss/python/langchain/overview" }],
      summary: "When to stay single-agent vs split into Supervisor, Handoffs, or Parallel Map-Reduce (Send); beating Context Rot with offloading & subagent isolation; runnable Supervisor+Send code; and LangSmith tracing.",
      markdown: `# Multi-Agent Systems, Parallel Map-Reduce (\`Send\`), Context Engineering & LangSmith

Separate agents can isolate tasks and reduce unrelated context. Enforce access independently in each tool and backend. The example uses ordinary Python workers to show the coordination mechanism.

> [!NOTE]
> Begin with a single agent and a small tool set. Consider separating agents when permissions differ or unrelated context interferes with decisions. Compare quality, latency and cost on representative tasks. No fixed tool count requires a split.

---

## 1. The 3 Production Multi-Agent Patterns

| Pattern | How It Works | Best Fit |
|---|---|---|
| **Supervisor + Specialists** | Central Router delegates tasks to \`sql_agent\`, \`docs_rag_agent\`, or \`ops_agent\` and merges their answers | Enterprise copilots spanning multiple departments & RBAC scopes |
| **Peer-to-Peer Handoffs** | Active specialist transfers the live conversation directly to another specialist (\`Triage → Billing → Tech\`) | Multi-tier customer support workflows |
| **Parallel Map-Reduce (\`Send\`)** | Fans out \`N\` parallel worker nodes simultaneously and reduces all outputs into one synthesis | Deep research, contract clause auditing, batch code review |

\`\`\`mermaid
flowchart TD
    S([START]) --> SUP["supervisor_plan<br/>(Split contract into N clauses)"]
    SUP -->|"Send('audit_clause', clause_1)"| W1["audit_clause #1"]
    SUP -->|"Send('audit_clause', clause_2)"| W2["audit_clause #2"]
    SUP -->|"Send('audit_clause', clause_N)"| W3["audit_clause #N"]
    W1 --> RED["synthesize_report<br/>(Reduce all findings)"]
    W2 --> RED
    W3 --> RED
    RED --> E([END])
\`\`\`

---

## 2. Runnable Supervisor + Parallel \`Send\` Map-Reduce Graph

Using LangGraph's \`Send\` API together with an \`operator.add\` list reducer lets you fan out dynamic workloads in parallel and collect every worker's result cleanly:

\`\`\`python
import operator
from typing import Annotated, TypedDict
from langgraph.graph import END, START, StateGraph
from langgraph.types import Send

class AuditState(TypedDict):
    clauses: list[str]
    findings: Annotated[list[str], operator.add]  # Merges parallel worker outputs!
    final_report: str

class WorkerInput(TypedDict):
    clause: str

def supervisor_plan(state: AuditState) -> dict:
    # Could use an LLM to extract clauses dynamically; here we pass them through
    if not state["clauses"]:
        raise ValueError("Provide at least one clause")
    return {"clauses": state["clauses"]}

def fan_out_clauses(state: AuditState) -> list[Send]:
    # Spawn 1 parallel worker node per clause dynamically
    return [Send("audit_clause", {"clause": c}) for c in state["clauses"]]

def audit_clause(state: WorkerInput) -> dict:
    clause = state["clause"]
    risk = "MATCH" if "unlimited liability" in clause.lower() else "NO MATCH"
    return {"findings": [f"[{risk}] {clause}"]}

def synthesize_report(state: AuditState) -> dict:
    summary = " | ".join(state["findings"])
    return {"final_report": f"Executive Audit ({len(state['findings'])} clauses): {summary}"}

builder = StateGraph(AuditState)
builder.add_node("supervisor_plan", supervisor_plan)
builder.add_node("audit_clause", audit_clause)
builder.add_node("synthesize_report", synthesize_report)

builder.add_edge(START, "supervisor_plan")
builder.add_conditional_edges("supervisor_plan", fan_out_clauses, ["audit_clause"])
builder.add_edge("audit_clause", "synthesize_report")
builder.add_edge("synthesize_report", END)

app = builder.compile()
out = app.invoke({
    "clauses": [
        "Vendor accepts unlimited liability for data breaches.",
        "Payment terms are Net-30 days from invoice.",
        "Termination requires 60 days written notice.",
    ],
    "findings": [],
    "final_report": "",
})
print(out["final_report"])
# Expected Output:
# Executive Audit (3 clauses): [MATCH] Vendor accepts unlimited liability for data breaches. | [NO MATCH] Payment terms are Net-30 days from invoice. | [NO MATCH] Termination requires 60 days written notice.
\`\`\`

---

## 3. Context Engineering (Beating Context Rot Over 30+ Steps)

Repeated tool output can crowd out useful context. Track input size, selection errors and cost. The keyword demo above illustrates scheduling only and cannot assess legal risk.

| Context Engineering Technique | Mechanism | Impact |
|---|---|---|
| **History Compaction** | Keep system prompt + last \`K\` turns verbatim; summarize older turns | Bounds prompt growth in long sessions |
| **Tool output storage** | Keep large records in authorized storage with expiry. Return a safe preview and lookup ID | Reduces repeated input |
| **Subagent Context Isolation** | Subagent runs 15 noisy web/code searches in a disposable window and returns one 300-word brief | Keeps parent supervisor razor-sharp |

---

## 4. Production Tracing with LangSmith

Use local logging for development. For distributed traces, confirm which prompts and tool arguments are captured. Apply [redaction and filtering](https://docs.langchain.com/langsmith/mask-inputs-outputs) before sending approved data to a tracing service. The following settings enable remote tracing.

\`\`\`bash
# Shell settings for approved remote tracing. Supply credentials securely.
export LANGSMITH_TRACING=true
export LANGSMITH_API_KEY="lsv2_pt_..."
export LANGSMITH_PROJECT="enterprise-copilot-prod"
\`\`\`

\`\`\`python
# Attach run_name, tags, and metadata per invocation for fast filtering in LangSmith UI
result = app.invoke(
    {"clauses": ["Net-30 payment terms."], "findings": [], "final_report": ""},
    config={
        "run_name": "contract-audit-map-reduce",
        "tags": ["prod", "tenant:acme"],
        "metadata": {"prompt_version": "v2.4"},
    },
)
\`\`\`

> [!TIP]
> Convert permitted, sanitized failure examples into reviewed regression cases. Preserve inputs needed to reproduce the failure and omit secrets.

---

## 5. Quick Interview & Revision Q&A

:::qa How do you debug a multi-step LangGraph agent that occasionally calls the wrong tool in production?
Inspect authorized trace fields to determine which tool descriptions and arguments were available. Reproduce the choice with a sanitized example before changing routing or descriptions.
:::

:::qa Why must the \`findings\` field in a parallel \`Send\` Map-Reduce graph use \`Annotated[list[str], operator.add]\`?
Because multiple \`audit_clause\` workers execute concurrently in the same super-step. Without a reducer like \`operator.add\`, LangGraph raises an \`InvalidUpdateError\` when parallel nodes attempt to overwrite the same state key simultaneously.
:::

:::qa When should you prefer Subagent Context Isolation over putting all tools in one Supervisor?
When a research or debugging subtask requires 10+ noisy intermediate tool calls (reading logs, paginating APIs, scanning files). Running it in an isolated subagent keeps those thousands of noisy tokens out of the parent agent's context window.
:::`,
    }
  ]
});
