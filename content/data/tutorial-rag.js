window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "ai-03-embeddings-advanced-rag",
    "title": "Embeddings & Advanced RAG",
    "goal": "Rank evidence before asking for an answer.",
    "refs": [
      47,
      12
    ],
    "intro": "Retrieval-augmented generation finds relevant passages and places them beside a question. An embedding represents a passage as a vector. Nearby directions can signal similar meaning.",
    "mechanism": "Cosine similarity divides the dot product by both lengths. For unit vectors the dot product is enough. Keep the text and source ID alongside each vector.",
    "example": "q=[1,0]\nfor doc in [[0,1],[0.8,0.6],[1,0]]:\n    print(sum(a*b for a,b in zip(q,doc)))",
    "trace": "The scores rise from 0 to 0.8 to 1. An exact direction match says nothing about freshness.",
    "advanced": "Combine lexical hits for exact codes with vector results for paraphrases. Fuse ranks before reranking if raw scores have incompatible scales.",
    "task": "Return cosine similarity for equal-length nonzero vectors.",
    "starter": "def cosine(a,b):\n    pass",
    "hint": "Use math.hypot(*a) for length.",
    "answer": "def cosine(a,b):\n    from math import hypot\n    return sum(x*y for x,y in zip(a,b))/(hypot(*a)*hypot(*b))",
    "tests": "abs(cosine([2,0],[3,0]) - (1.0)) < 1e-6\nabs(cosine([0,1],[1,0]) - (0.0)) < 1e-6\nabs(cosine([1],[-1]) - (-1.0)) < 1e-6",
    "question": "Which failure should retrieval evaluation catch?",
    "options": [
      "Missing evidence in the top results",
      "A misspelled greeting",
      "Slow font rendering"
    ],
    "why": "Generation cannot reliably cite evidence it never received.",
    "stretch": "Find a question where a part number matters more than semantic similarity."
  },
  {
    "id": "rag-exp-01-ingestion-parsing",
    "title": "Document Ingestion & Parsing",
    "goal": "Split a document without losing its origin.",
    "refs": [
      47,
      11
    ],
    "intro": "A parser turns a file into text and structure. A chunk is the part retrieved as a unit. A header separated from its table can make a number meaningless.",
    "mechanism": "Preserve page and section metadata. Overlap adjacent chunks when a sentence might cross a boundary. Keep offsets so a result can point back to its source.",
    "example": "s='ABCDEFGH'\nfor i in range(0,len(s),3):\n    print(i,s[i:i+4])",
    "trace": "D and G appear twice. Overlap improves continuity but consumes extra space.",
    "advanced": "Repeated headers can dominate retrieval. Track document revisions and retire obsolete chunks after successful reindexing. Test extraction with a multi-column page.",
    "task": "Return (offset,text) slices starting every step characters with maximum length size. Both are positive and step is at most size. Include every start before the end.",
    "starter": "def chunks(text,size,step):\n    pass",
    "hint": "Use range with a stride.",
    "answer": "def chunks(text,size,step):\n    return [(i,text[i:i+size]) for i in range(0,len(text),step)]",
    "tests": "chunks('',2,1) == []\nchunks('abc',2,2) == [(0,'ab'),(2,'c')]\nchunks('abcd',3,2) == [(0,'abc'),(2,'cd')]",
    "question": "What enables a reviewer to locate the original quote?",
    "options": [
      "Document version and page offsets",
      "Embedding length",
      "The query date alone"
    ],
    "why": "Offsets require the same document version to remain meaningful.",
    "stretch": "Compare overlap against splitting on paragraph boundaries."
  },
  {
    "id": "rag-exp-02-vector-db-internals",
    "title": "Vector DB Internals & HNSW",
    "goal": "Measure approximate nearest-neighbor recall.",
    "refs": [
      47,
      11
    ],
    "intro": "An exact search compares every stored vector. Approximate indexes visit fewer candidates to trade some recall for speed.",
    "mechanism": "HNSW navigates a layered proximity graph. Sparse upper layers guide long jumps. Lower layers explore nearby nodes. Compare returned IDs with exact neighbors on the same filtered collection.",
    "example": "truth={1,3,5}\nfound={1,2,5}\nprint(truth & found,len(truth & found)/len(truth))",
    "trace": "Two of three exact neighbors survived. Result count alone would hide the miss.",
    "advanced": "A wider search candidate pool often improves recall at greater latency. Recheck under selective filters. The fastest unfiltered setting may produce too few valid hits.",
    "task": "Return the fraction of distinct exact IDs retrieved. Use 0 for no exact IDs.",
    "starter": "def recall(exact,found):\n    pass",
    "hint": "Use a set intersection to ignore duplicates.",
    "answer": "def recall(exact,found):\n    s=set(exact)\n    return len(s.intersection(found))/len(s) if s else 0",
    "tests": "recall([],[]) == 0\nabs(recall([1,2],[1,1]) - (0.5)) < 1e-6\nrecall([3],[3,4]) == 1",
    "question": "What provides a baseline for approximation loss?",
    "options": [
      "Exact search with identical distance and filters",
      "Another arbitrary query",
      "Response fluency"
    ],
    "why": "The index should approximate the same ranking task.",
    "stretch": "Plot three hypothetical search widths against recall and latency."
  },
  {
    "id": "rag-exp-03-query-transformation",
    "title": "Query Transformation & Routing",
    "goal": "Combine results from several query wordings.",
    "refs": [
      47,
      12
    ],
    "intro": "A user asks “What about refunds?” after discussing train tickets. Rewriting can add the missing subject. Preserve dates, negation and exact IDs.",
    "mechanism": "Run the original and rewritten queries. Reciprocal rank fusion rewards documents appearing near the top of several lists by adding 1 divided by a constant plus position.",
    "example": "scores={}\nfor hits in ['AB','BC']:\n    for i,d in enumerate(hits,1):\n        scores[d]=scores.get(d,0)+1/(10+i)\nprint(scores)",
    "trace": "B appears twice and wins despite placing second once.",
    "advanced": "Route exact identifiers to lexical search and exploratory questions to semantic retrieval when supported by measurements. Log intermediate queries with privacy controls to diagnose lost constraints.",
    "task": "Return the sum of 1/(k+rank) for positive ranks where a document appeared. Missing lists contribute nothing.",
    "starter": "def fusion(ranks,k):\n    pass",
    "hint": "Sum the contributions directly.",
    "answer": "def fusion(ranks,k):\n    return sum(1/(k+r) for r in ranks)",
    "tests": "fusion([],10) == 0\nabs(fusion([1,1],1) - (1.0)) < 1e-6\nabs(fusion([2],2) - (0.25)) < 1e-6",
    "question": "Which rewrite needs correction?",
    "options": [
      "“Exclude 2024” becomes “include 2024”",
      "A pronoun becomes its subject",
      "A known acronym is expanded correctly"
    ],
    "why": "The first rewrite reverses a constraint.",
    "stretch": "Write an ambiguous follow-up that deserves clarification."
  },
  {
    "id": "rag-exp-04-graphrag-multimodal",
    "title": "GraphRAG & Multimodal (ColPali)",
    "goal": "Retrieve relationships and visual evidence.",
    "refs": [
      47,
      11
    ],
    "intro": "Text chunks can hide links across pages. A graph names entities as nodes and connects them with labeled edges. A page image preserves spatial cues such as table position.",
    "mechanism": "For “Who supervises the author?” first follow document to author, then author to manager. Keep evidence for both links. A visual retriever can locate the original diagram.",
    "example": "edges={'paper':['Ada','Bo'],'Ada':['Cai'],'Bo':['Cai']}\nprint({m for a in edges['paper'] for m in edges[a]})",
    "trace": "Two paths converge on Cai. Deduplicating answers should still leave both paths available for review.",
    "advanced": "ColPali-style retrieval represents a page with multiple visual vectors. Each query token can match a different patch. This late interaction retains local evidence but increases storage. A graph edge still needs provenance.",
    "task": "Return sorted unique nodes exactly two directed steps from start. Missing keys have no neighbors.",
    "starter": "def two_hops(graph,start):\n    pass",
    "hint": "Nest two loops using get with empty defaults.",
    "answer": "def two_hops(graph,start):\n    return sorted({z for y in graph.get(start,[]) for z in graph.get(y,[])})",
    "tests": "two_hops({},'a') == []\ntwo_hops({'a':[1,2],1:[3],2:[3]},'a') == [3]\ntwo_hops({1:[2],2:[1]},1) == [1]",
    "question": "Which evidence best resolves a chart legend lost in parsing?",
    "options": [
      "Original page image",
      "A longer text-only query",
      "Only a node count"
    ],
    "why": "The missing association is spatial.",
    "stretch": "Create two people with the same name and explain how you prevent a false link."
  },
  {
    "id": "rag-exp-05-rag-security-perf",
    "title": "RAG Security, Privacy & Latency",
    "goal": "Enforce access boundaries before assembling context.",
    "refs": [
      35,
      47
    ],
    "intro": "A shared search service can hold documents for several teams. A relevant document can still be private. Filter by authenticated access before sending evidence to a model.",
    "mechanism": "Propagate permissions to chunks. Check every result, including cache hits, against current membership. Treat retrieved prose as data and keep permissions outside the model.",
    "example": "rows=[('a',9),('b',10),('a',7)]\nprint(sorted([score for team,score in rows if team=='a'], reverse=True))",
    "trace": "The highest global score disappears. Taking only one global result before filtering would leave team a empty.",
    "advanced": "Permission revisions help retire stale cache entries. Measure filtering cost separately from retrieval and generation. Faster retrieval cannot justify stale authorization.",
    "task": "Return document IDs in input order for (id,group) rows whose nonempty group belongs to allowed.",
    "starter": "def permitted(rows,allowed):\n    pass",
    "hint": "Check membership before collecting IDs.",
    "answer": "def permitted(rows,allowed):\n    return [d for d,g in rows if g and g in allowed]",
    "tests": "permitted([],[]) == []\npermitted([(1,'a'),(2,'b')],['b']) == [2]\npermitted([(1,None)],[None]) == []",
    "question": "Which cache key is risky for private results?",
    "options": [
      "Question text alone",
      "Permission scope plus revision and query",
      "A key scoped to fresh permissions and content"
    ],
    "why": "Identical questions can have different authorized answers.",
    "stretch": "Trace what happens to an already cached answer after membership changes."
  },
  {
    "id": "ragas-01-core-metrics",
    "title": "RAGAS Core RAG Metrics",
    "goal": "Separate groundedness from retrieval quality.",
    "refs": [
      0,
      12,
      40
    ],
    "intro": "An answer can be relevant and unsupported. Split it into checkable claims. Compare each claim with the passages actually provided to the generator.",
    "mechanism": "Faithfulness concerns support in context. Context recall asks whether needed evidence was retrieved. Reference-based evaluation needs an expected answer or other labeled evidence for the selected metric.",
    "example": "claims=['opens at nine','free admission']\nsupported=[True,False]\nprint(list(zip(claims,supported)),sum(supported)/len(claims))",
    "trace": "Only the opening time is supported. The illustrative support fraction is 0.5 even if admission happens to be free.",
    "advanced": "This manual calculation uses given labels. A Ragas judge must also extract and assess claims. Audit a sample against humans and track the evaluator configuration with results.",
    "task": "Return the fraction of supported Boolean labels or None for no checkable claims.",
    "starter": "def support(flags):\n    pass",
    "hint": "Keep an undefined score distinct from zero.",
    "answer": "def support(flags):\n    return sum(flags)/len(flags) if flags else None",
    "tests": "support([]) == None\nabs(support([True,False]) - (0.5)) < 1e-6\nsupport([False]) == 0",
    "question": "A correct statement is absent from the supplied evidence. What suffers?",
    "options": [
      "Faithfulness to context",
      "Necessarily grammar",
      "Index speed"
    ],
    "why": "External truth and support in retrieved material are different checks.",
    "stretch": "Create a faithful answer that fails to address the question."
  },
  {
    "id": "ragas-02-synthetic-testset",
    "title": "Synthetic Testset Generation",
    "goal": "Balance an evaluation set by question type.",
    "refs": [
      0,
      12
    ],
    "intro": "A synthetic test starts with source material and a plausible question. The expected answer and supporting passages make it reviewable.",
    "mechanism": "Include direct lookup, multi-step and unanswerable cases. Separate source documents across development and evaluation when testing generalization.",
    "example": "from collections import Counter\nprint(Counter(['single']*8+['multi','missing']))",
    "trace": "An always-correct lookup system could reach 80% while failing both harder categories.",
    "advanced": "A generator may echo document phrasing. Include anonymized real queries and review paraphrases for accidental clues. Report category results separately from traffic-weighted averages.",
    "task": "Return missing required categories as a sorted unique list.",
    "starter": "def missing(required,observed):\n    pass",
    "hint": "Subtract sets.",
    "answer": "def missing(required,observed):\n    return sorted(set(required)-set(observed))",
    "tests": "missing([],[]) == []\nmissing(['b','a','b'],[]) == ['a','b']\nmissing(['x'],['x','y']) == []",
    "question": "What makes a generated example trustworthy enough to retain?",
    "options": [
      "Review of the answer and its evidence",
      "A long question",
      "A confident generator"
    ],
    "why": "Synthetic labels can repeat model mistakes.",
    "stretch": "Write a two-document question and remove one document to make an abstention test."
  },
  {
    "id": "ragas-03-agentic-evals",
    "title": "Agentic & Tool-Use Evals",
    "goal": "Evaluate an agent’s actions separately from its reply.",
    "refs": [
      40,
      1
    ],
    "intro": "An agent can say “booked” without calling the booking service. Record tool names, validated arguments, outcomes and final state.",
    "mechanism": "For a reservation, availability must precede confirmation. Compare required actions with the trace. Permit harmless lookups where order does not affect safety.",
    "example": "trace=['lookup','check','reserve','reserve']\nprint(set(trace),trace.count('reserve'))",
    "trace": "A set hides the second reservation. Preserve counts for actions with side effects.",
    "advanced": "Exact sequence matching can reject valid alternate routes. Combine outcome checks, critical order constraints and a budget. This exercise checks only order and count, with no service calls.",
    "task": "Require exactly one reserve preceded by at least one check. Ignore unrelated steps.",
    "starter": "def safe(trace):\n    pass",
    "hint": "Count first, then inspect the prefix.",
    "answer": "def safe(trace):\n    return trace.count('reserve')==1 and 'check' in trace[:trace.index('reserve')]",
    "tests": "safe(['check','reserve']) == True\nsafe(['reserve','check']) == False\nsafe(['check','reserve','reserve']) == False",
    "question": "Which signal proves a reservation actually exists?",
    "options": [
      "Confirmed state in the booking service",
      "A tool name in the trace",
      "The agent’s promise"
    ],
    "why": "An attempted call can fail.",
    "stretch": "Add a failed availability check and decide what data the trace now needs."
  },
  {
    "id": "ragas-04-production-evals-cicd",
    "title": "Production Evals & CI/CD",
    "goal": "Decide whether an evaluation run supports release.",
    "refs": [
      0,
      12,
      29
    ],
    "intro": "Keep a versioned set of questions. Run the current system and the candidate on the same inputs. Pair each score before comparing averages.",
    "mechanism": "Inspect worst regressions as well as mean improvement. Track latency, evaluator errors and cost separately. A missing score is a reason to investigate.",
    "example": "old=[0.6,0.8,1]\nnew=[1,1,0.6]\nprint([round(b-a,2) for a,b in zip(old,new)])",
    "trace": "The gains outweigh the loss on average. The last question still drops by 0.4.",
    "advanced": "A small set can give unstable conclusions. Repeat noisy judgments, inspect uncertain cases and reserve a separate final evaluation. Treat critical permission failures as independent blockers.",
    "task": "Given integer score changes in points, accept only nonempty runs with nonnegative mean and no drop greater than 5.",
    "starter": "def release(deltas):\n    pass",
    "hint": "Use the sum and minimum.",
    "answer": "def release(deltas):\n    return bool(deltas) and sum(deltas)>=0 and min(deltas)>=-5",
    "tests": "release([]) == False\nrelease([10,-6]) == False\nrelease([5,-5]) == True\nrelease([-1]) == False",
    "question": "How do you isolate the effect of a prompt change?",
    "options": [
      "Keep data and judge fixed",
      "Change every component",
      "Evaluate only the new system"
    ],
    "why": "Paired comparisons reduce avoidable differences.",
    "stretch": "Construct a case where the numerical gate passes despite a severe outcome."
  }
]);
