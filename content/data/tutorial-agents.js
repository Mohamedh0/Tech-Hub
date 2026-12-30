window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "lc-01-overview-models-tools",
    "title": "LangChain Stack, Models & Tools",
    "goal": "Follow a model request through a tool loop.",
    "refs": [
      1
    ],
    "intro": "A language model can propose a function call. The host application validates the arguments, runs an allowed tool and passes the observation back for the next decision.",
    "mechanism": "LangChain agents coordinate this loop. A tool has a name, input contract and description. In this local simulation a dictionary stands in for tool selection.",
    "example": "tools={'length':len,'upper':str.upper}\nfor name in ['upper','length']:\n    print(name,tools[name]('ticket'))",
    "trace": "The same text yields TICKET or 6 depending on the selected callable.",
    "advanced": "Large overlapping tool catalogs increase ambiguity. Expose only relevant permitted tools and impose deadlines. Prefer a fixed workflow when the sequence never changes.",
    "task": "Call a registered one-argument tool with value. Return None for an unknown name.",
    "starter": "def dispatch(tools,name,value):\n    pass",
    "hint": "Look up the name before calling.",
    "answer": "def dispatch(tools,name,value):\n    return tools[name](value) if name in tools else None",
    "tests": "dispatch({'n':len},'n','abc') == 3\ndispatch({},'x',1) == None\ndispatch({'d':abs},'d',-2) == 2",
    "question": "Who must authorize an external action?",
    "options": [
      "The application enforcing user permissions",
      "The proposed tool call itself",
      "Any retrieved document"
    ],
    "why": "A model proposal is input to a trusted decision.",
    "stretch": "Draw the observation and stop condition for a tool that returns no results."
  },
  {
    "id": "lc-02-langgraph-state-cycles",
    "title": "LangGraph State Machines",
    "goal": "Make every graph cycle terminate.",
    "refs": [
      39,
      1
    ],
    "intro": "A workflow is a graph of steps. State carries facts between steps. A node updates state and an edge chooses what runs next.",
    "mechanism": "A review loop can revise a draft until accepted. A remaining-attempt counter supplies a second exit when the reviewer never approves.",
    "example": "left=3\nwhile left:\n    left-=1\n    print('review',left)\nprint('stop')",
    "trace": "Three visits consume three units. No transition recreates the initial budget.",
    "advanced": "Concurrent nodes may both update a state key. Define how their outputs combine. Appending lists can duplicate events on replay, so use stable event IDs where duplicates matter.",
    "task": "Return finish if approved, retry when unapproved with positive budget, otherwise escalate.",
    "starter": "def route(ok,left):\n    pass",
    "hint": "Check approval before the limit.",
    "answer": "def route(ok,left):\n    if ok: return 'finish'\n    return 'retry' if left>0 else 'escalate'",
    "tests": "route(True,0) == 'finish'\nroute(False,2) == 'retry'\nroute(False,0) == 'escalate'",
    "question": "What breaks a loop that never receives approval?",
    "options": [
      "A decreasing bounded retry budget",
      "An unchanged prompt",
      "A self-edge"
    ],
    "why": "Every retry must consume a finite resource.",
    "stretch": "Sketch the edges for a rejection that should never retry."
  },
  {
    "id": "lc-03-persistence-hitl-streaming",
    "title": "Persistence, HITL & Streaming",
    "goal": "Resume an interrupted workflow without repeating effects.",
    "refs": [
      39,
      1,
      62
    ],
    "intro": "A checkpoint saves workflow state. An interrupt pauses for input. A stream reports intermediate updates so the user can watch progress.",
    "mechanism": "Separate a proposed action from human approval and execution. Associate approval with the exact revision. If a draft changes, an earlier approval becomes stale.",
    "example": "draft=4\napproved=3\nprint('send' if approved==draft else 'review')",
    "trace": "Revision 3 was approved. Revision 4 must wait. A streamed preview would not change this decision.",
    "advanced": "A resumed node can execute earlier code again. Use a destination-supported idempotency key and check delivery status after uncertainty. Restrict who can load checkpoints.",
    "task": "Return True only when a positive integer revision matches its approval and is absent from the sent set.",
    "starter": "def ready(rev,approved,sent):\n    pass",
    "hint": "Require all three conditions.",
    "answer": "def ready(rev,approved,sent):\n    return rev>0 and rev==approved and rev not in sent",
    "tests": "ready(2,2,set()) == True\nready(2,1,set()) == False\nready(2,2,{2}) == False",
    "question": "What if execution succeeds just before the checkpoint fails?",
    "options": [
      "Recovery might repeat the effect",
      "The effect always rolls back",
      "Streaming prevents retries"
    ],
    "why": "External effects and local state can commit separately.",
    "stretch": "Describe how to resume after a browser disconnects while waiting for approval."
  },
  {
    "id": "lc-04-multi-agent-deep-agents",
    "title": "Multi-Agent & Deep Agents",
    "goal": "Compare sequential handoffs with parallel specialists.",
    "refs": [
      55,
      1
    ],
    "intro": "A supervisor can ask one specialist to retrieve policy and another to check dates. Independent work can overlap. A final step reconciles their evidence.",
    "mechanism": "For simultaneous starts and dedicated capacity, the slower branch determines when a join can run. Add the synthesis time after that.",
    "example": "tasks=[70,120,90]\nprint(sum(tasks)+30,max(tasks)+30)",
    "trace": "Serial work takes 310 ms. Parallel work takes 150 ms in this ideal model. The same three calls are still billed.",
    "advanced": "A planning agent can delegate and use persistent files for long tasks. Give specialists bounded context, explicit outputs and a shared cost limit. Resolve disagreement with original evidence.",
    "task": "Return elapsed time for independent parallel durations followed by a merge. For no branches only the merge runs.",
    "starter": "def elapsed(times,merge):\n    pass",
    "hint": "Use max with a default.",
    "answer": "def elapsed(times,merge):\n    return max(times,default=0)+merge",
    "tests": "elapsed([],2) == 2\nelapsed([2,3],1) == 4\nelapsed([4],0) == 4",
    "question": "Which branch must wait?",
    "options": [
      "A verifier that needs the first branch’s output",
      "A separate date lookup",
      "An unrelated translation"
    ],
    "why": "An input dependency creates an ordering constraint.",
    "stretch": "Add a timeout for one branch and define what counts as a partial answer."
  },
  {
    "id": "ai-05-mcp-guardrails-llmops",
    "title": "MCP, Guardrails & LLMOps",
    "goal": "Apply a policy between tool discovery and execution.",
    "refs": [
      1,
      35,
      61,
      63
    ],
    "intro": "The Model Context Protocol provides a way for clients and servers to describe and call tools. Discovery means a capability is advertised. Permission depends on the current user and operation.",
    "mechanism": "Intersect advertised tools with the user’s grants. Validate each request again at execution. Store an outcome and duration for operations monitoring.",
    "example": "offered={'read','publish'}\ngrants={'read','archive'}\nprint(sorted(offered & grants))",
    "trace": "Publish is available but unauthorized. Archive is authorized locally but unavailable on this server.",
    "advanced": "Bind permissions to server identity and resource scope. Review tool schema changes and monitor denied calls without logging private arguments. A list of names alone cannot enforce resource ownership.",
    "task": "Return sorted common tool names excluding those temporarily disabled.",
    "starter": "def enabled(offered,grants,disabled):\n    pass",
    "hint": "Intersect before subtracting.",
    "answer": "def enabled(offered,grants,disabled):\n    return sorted((set(offered)&set(grants))-set(disabled))",
    "tests": "enabled(['a'],[],[]) == []\nenabled(['a','b'],['b'],[]) == ['b']\nenabled(['x'],['x'],['x']) == []",
    "question": "What should happen if an authorization lookup fails?",
    "options": [
      "Withhold the protected operation",
      "Assume every advertised tool is safe",
      "Let the model grant access"
    ],
    "why": "Missing authorization cannot establish permission.",
    "stretch": "Write a case where two servers offer identically named tools with different permissions."
  }
]);
