// Source numbers refer to the local references array. First choice is correct before display ordering.
window.StudyGuides = {
  "sources": [
    {
      "label": "Ragas · Getting started",
      "url": "https://docs.ragas.io/en/latest/getstarted/"
    },
    {
      "label": "LangChain · Python overview",
      "url": "https://docs.langchain.com/oss/python/langchain/overview"
    },
    {
      "label": "Modular · LLM Inference Handbook",
      "url": "https://handbook.modular.com/"
    },
    {
      "label": "Designed to Scale · How a Request Travels",
      "url": "https://designed-to-scale.vercel.app/#/request-lifecycle/1"
    },
    {
      "label": "GeeksforGeeks · Software engineering",
      "url": "https://www.geeksforgeeks.org/software-engineering/software-engineering/"
    },
    {
      "label": "GeeksforGeeks · Operating systems",
      "url": "https://www.geeksforgeeks.org/operating-systems/operating-systems/"
    },
    {
      "label": "GeeksforGeeks · DBMS",
      "url": "https://www.geeksforgeeks.org/dbms/dbms/"
    },
    {
      "label": "Tech Interview Handbook · Interview guide",
      "url": "https://www.techinterviewhandbook.org/software-engineering-interview-guide/"
    },
    {
      "label": "LeetCode · Study plans",
      "url": "https://leetcode.com/studyplan/"
    },
    {
      "label": "LeetCode Community · Rahul Gunkar’s pattern index",
      "url": "https://leetcode.com/discuss/post/5366542/all-leetcode-articles-on-coding-patterns-1uhy/"
    },
    {
      "label": "CP-Algorithms · Topic index",
      "url": "https://cp-algorithms.com/index.html"
    },
    {
      "label": "AI Engineering from Scratch · Learning paths",
      "url": "https://aiengineeringfromscratch.com/learning-paths"
    },
    {
      "label": "Ragas · Evaluate a simple RAG system",
      "url": "https://docs.ragas.io/en/latest/tutorials/rag/"
    },
    {
      "label": "Modular · Inference metrics",
      "url": "https://handbook.modular.com/llm-inference-basics/llm-inference-metrics/"
    },
    {
      "label": "GeeksforGeeks · Requirements engineering",
      "url": "https://www.geeksforgeeks.org/software-engineering/software-engineering-requirements-engineering-process/"
    },
    {
      "label": "GeeksforGeeks · CPU scheduling",
      "url": "https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-in-operating-systems/"
    },
    {
      "label": "GeeksforGeeks · Normal forms",
      "url": "https://www.geeksforgeeks.org/dbms/normal-forms-in-dbms/"
    },
    {
      "label": "CP-Algorithms · Binary search",
      "url": "https://cp-algorithms.com/num_methods/binary_search.html"
    },
    {
      "label": "CP-Algorithms · Breadth-first search",
      "url": "https://cp-algorithms.com/graph/breadth-first-search.html"
    }
  ],
  "sections": [
    {
      "name": "Software and systems",
      "items": [
        {
          "id": "se-01-sdlc-requirements-agile",
          "title": "Turn a vague request into a test",
          "refs": [
            4,
            14
          ],
          "intro": "A requirement describes an outcome somebody needs. Elicitation discovers the need. Specification makes the behavior precise enough to test. Verification checks the specification for contradictions and gaps. Validation asks the intended user whether the behavior actually solves the problem.",
          "example": "A librarian asks for faster search. Interviewing her reveals that delays happen when scanning a book at the desk. Define the scan event as the start and the first matching record on screen as the finish. Agree that 95 of 100 scans must finish within two seconds at a stated load. Link the requirement to a timed test and a short desk trial.",
          "question": "All searches finish on time, but the interface shows a list instead of opening the matching book. What should happen next?",
          "options": [
            "Validate the workflow with the librarian",
            "Shorten the timing target",
            "Increase the number of timed scans"
          ],
          "feedback": "The timing test verifies one measurable condition. Observing the desk task uncovers a missing behavioral requirement. Add the exact-match behavior to the acceptance criteria.",
          "practice": "Write an acceptance test for a duplicate barcode. Specify both the visible result and which record, if any, may be edited."
        },
        {
          "id": "se-03-testing-cicd-devops",
          "title": "Choose the smallest test that can catch a failure",
          "refs": [
            4,
            14
          ],
          "intro": "A unit test isolates one rule. An integration test checks a real boundary between components. An end-to-end test exercises a user journey. Starting at the narrowest relevant boundary makes failure reports easier to interpret.",
          "example": "Suppose a library permits four loans per reader. A pure rule can test counts 3 and 4 instantly. Two simultaneous checkouts may both pass the rule when the current count is 3. To test the actual limit, start two transactions from the same state, release both and inspect the final committed rows.",
          "question": "Which test can show whether the real database prevents a fifth loan?",
          "options": [
            "Two concurrent transactions against a test database",
            "Two calls to a mocked repository",
            "A screenshot of the disabled button"
          ],
          "feedback": "The race depends on how writes interact. A fake returning a fixed row count removes the exact behavior the test needs to observe.",
          "practice": "Link the same requirement ID to a boundary test, a concurrency test and a user-facing failure message."
        },
        {
          "id": "os-01-processes-threads-scheduling",
          "title": "Compare response, waiting and turnaround",
          "refs": [
            5,
            15
          ],
          "intro": "An arriving job can wait, run, pause and run again. Response time ends when the job first receives CPU time. Turnaround ends at completion. Waiting time counts intervals in the ready queue. For CPU-only jobs without I/O, subtract total CPU time from turnaround to recover waiting time.",
          "example": "A arrives at 0 and needs 5 ms. B arrives at 1 and needs 2 ms. With a 2 ms quantum and zero switching cost, run A from 0 to 2, B from 2 to 4, then A from 4 to 7. B waits 1 ms before starting. Its turnaround is 4 − 1 = 3 ms. A starts immediately but still waits while B runs.",
          "question": "How much time does A spend waiting in the ready queue?",
          "options": [
            "2 ms",
            "0 ms",
            "7 ms"
          ],
          "feedback": "A finishes at 7 and does 5 ms of CPU work. Its response time is zero, while its ready-queue wait is two milliseconds.",
          "practice": "Run the same arrivals without preemption. Compare both jobs’ response times and explain which policy you would prefer for a text editor."
        },
        {
          "id": "os-02-synchronization-deadlocks",
          "title": "Draw the wait before choosing a lock policy",
          "refs": [
            5
          ],
          "intro": "A race can produce the wrong answer while both workers finish. A deadlock prevents progress. For a trace with one instance of each exclusive resource, draw an arrow from a waiting worker to the worker holding the resource it needs. A cycle in this model signals deadlock.",
          "example": "One worker locks a document and then requests its folder. A second locks the folder and then requests the document. Neither can release its first lock until it obtains the second. Require all workers to take the folder before the document. Contention is still possible, but the opposite acquisition order is gone.",
          "question": "What does using a single global lock order directly prevent?",
          "options": [
            "Circular wait",
            "All waiting",
            "All unfair scheduling"
          ],
          "feedback": "Each worker can only wait for a lock higher in the agreed order. A cycle would have to end back at a lower lock, contradicting that rule.",
          "practice": "Trace three workers using locks A, B and C. Write an acquisition order that rules out cycles and explain why a slow worker can still delay the others."
        },
        {
          "id": "dbms-01-modeling-normalization",
          "title": "Find the dependency behind duplicate data",
          "refs": [
            6,
            16
          ],
          "intro": "A functional dependency X → Y says that equal values of X imply equal values of Y in every valid table. Start with the business rule. A small sample can contradict a proposed dependency, but agreement in one sample cannot prove it.",
          "example": "Enrollment(student, course, course_title, grade) has a composite key of student and course. Assume each course has one title. The course alone determines the title, while both key fields determine the grade. Moving the title to Course(course, title) removes a partial dependency. Keep Enrollment(student, course, grade) and join on the unique course key.",
          "question": "Which change most clearly exposes the original update anomaly?",
          "options": [
            "Renaming a course enrolled in by 400 students",
            "Adding a grade for an existing student",
            "Sorting rows by course"
          ],
          "feedback": "One title change requires hundreds of synchronized edits. With one course row it becomes a single update. A foreign key keeps the enrollment linked to an existing course.",
          "practice": "Show why joining the split tables recovers each original enrollment once. What could go wrong if the course table allowed duplicate course keys?"
        },
        {
          "id": "dbms-04-acid-mvcc-wal",
          "title": "Trace a transaction by its visible effect",
          "refs": [
            6
          ],
          "intro": "A transaction groups changes into one unit. Atomicity covers the all-or-nothing effect of that unit. Isolation controls what concurrent transactions can observe or affect. Durability concerns what survives after a successful commit. Treat these as separate questions when diagnosing a failure.",
          "example": "A booking service reserves the final seat and records the passenger. It crashes after reserving the seat but before recording the passenger. Putting both writes in one transaction addresses the partial update. Two people attempting the last seat simultaneously also need a concurrency rule. For example, reserve only if the seat is still free and inspect the affected-row count.",
          "question": "What must the second caller check before reporting success with a conditional update?",
          "options": [
            "Whether its update actually claimed one seat",
            "Whether the previous page showed availability",
            "Whether the request arrived first"
          ],
          "feedback": "A previous read can be stale. The database decision must still be checked, and success should be reported only after the transaction commits.",
          "practice": "Sketch a schedule where two readers see the same free seat. Mark the exact statement that makes one caller lose the race."
        },
        {
          "id": "sd-01-request-lifecycle",
          "title": "Locate where page-load time goes",
          "refs": [
            3
          ],
          "intro": "A browser may need to resolve a name and establish a connection before requesting the document. The server may wait for a database. Additional assets can start only after the browser discovers them. Draw the dependent sequence and mark operations that overlap.",
          "example": "In a simplified cold load, DNS takes 15 ms, connection setup 50 ms, request through the first response byte 90 ms and transfer 25 ms. The document takes 180 ms. Two required files then download in parallel in 60 and 100 ms. Assuming no other work, the page is ready at 280 ms. A database span of 40 ms already inside the 90 ms must not be counted twice.",
          "question": "If the 60 ms file becomes instantaneous and nothing else changes, what is the new ready time?",
          "options": [
            "280 ms",
            "220 ms",
            "180 ms"
          ],
          "feedback": "The longer parallel branch still takes 100 ms. Optimize a dependency that actually delays the finish, then measure the new limiting branch.",
          "practice": "Open the request lifecycle lab. Contrast a cache hit with a miss, then explain how geographical distance and a slow database query would change different parts of your timeline."
        }
      ]
    },
    {
      "name": "AI engineering",
      "items": [
        {
          "id": "ai-02-prompting-structured-outputs",
          "title": "Decide what the AI feature must do",
          "refs": [
            11
          ],
          "intro": "Start with the user’s decision. A model can transform free text, a retrieval system can find the evidence it needs, and ordinary code can validate the returned structure. Choosing which boundary owns each responsibility makes the output testable.",
          "example": "A study assistant turns a syllabus question into a deadline reminder. First retrieve the course policy. Ask the model for a date and an evidence identifier. Validate the date format and check that the cited passage actually contains the deadline. If the syllabus gives no date, ask for clarification. A well-formed date alone can still be invented.",
          "question": "A date passes schema validation but does not appear in the cited policy. Which check failed?",
          "options": [
            "Evidence grounding",
            "JSON parsing",
            "Date formatting"
          ],
          "feedback": "Syntax checks examine representation. Grounding checks whether the claim is supported. Save the unsupported example as a regression case.",
          "practice": "Choose your next lesson by the failure you want to fix. Study retrieval for missing evidence, evaluation for misleading answers, or serving metrics for slow responses."
        },
        {
          "id": "ai-03-embeddings-advanced-rag",
          "title": "Trace a retrieval miss back to the data",
          "refs": [
            11,
            0
          ],
          "intro": "Retrieval-augmented generation gives the model selected material before it writes. A retrieval failure can start earlier than the search itself. Follow a document through extraction, chunking, indexing and ranking. Record a stable document ID and version at each stage.",
          "example": "A handbook changes a deadline from May to June. The search returns the old May passage at rank one. Inspect the indexed version before tuning the embedding model. If only the old text is present, no ranking rule can recover the new date. If both versions exist, test a current-version filter and inspect the top results again.",
          "question": "Which first measurement distinguishes an ingestion gap from a ranking problem?",
          "options": [
            "Whether the new passage exists in the index",
            "How fluent the final answer sounds",
            "The number of answer tokens"
          ],
          "feedback": "A missing source cannot win the ranking. If it is present, record its position before and after any retrieval change.",
          "practice": "In the hybrid retrieval lab, put a relevant document first in one list and last in the other. Reverse the lists and examine how rank fusion reacts."
        },
        {
          "id": "ragas-01-core-metrics",
          "title": "Evaluate a single answer from evidence to verdict",
          "refs": [
            0,
            12
          ],
          "intro": "In Ragas, a dataset holds cases, a metric defines a scoring rule and an experiment applies the rule to a system’s outputs. Write grading notes before generating the answer. Separate evidence coverage from whether the model stays within that evidence.",
          "example": "A reference requires two facts about a museum: it opens at ten and closes on Monday. The retrieved text mentions only the opening time. The model says it opens at ten and has free parking. With equal-weight claims, retrieval covers one of two required facts and the answer supports one of two generated claims. Both simplified ratios are 0.5 for different reasons.",
          "question": "If the model now says only that the museum opens at ten, what improves?",
          "options": [
            "Support for the generated claims",
            "Coverage of the reference by the retrieved text",
            "The completeness of the index"
          ],
          "feedback": "The one remaining claim is supported. The missing Monday fact still makes the answer incomplete. Keep a separate correctness rubric so a shorter answer cannot win merely by omitting hard details.",
          "practice": "Write grading notes for a case where the correct behavior is to abstain. Compare an unsupported answer with a justified refusal."
        },
        {
          "id": "ragas-04-production-evals-cicd",
          "title": "Compare experiments case by case",
          "refs": [
            12,
            0
          ],
          "intro": "Keep a fixed dataset with a case ID, question and grading notes. Use a discrete metric for a clear pass or fail requirement. In the Ragas workflow the experiment runs the system for each case and records the response and score. Save the configuration alongside the results.",
          "example": "Version A passes cases 1, 2 and 3. Version B passes 1, 2 and 4. The pass rate stays at 75 percent, yet case 3 regressed. Inspect that row’s retrieved context, generated answer and judge explanation. A lost critical case can matter more than an improvement elsewhere.",
          "question": "What is the smallest comparison that exposes this trade-off?",
          "options": [
            "Join the two reports on stable case IDs",
            "Round both averages to one decimal place",
            "Run each variant on different questions"
          ],
          "feedback": "A paired comparison identifies which answers changed. Different samples introduce another explanation for the difference.",
          "practice": "Define a release rule with a required critical subset and a separate overall tolerance. Review disputed labels manually before changing the rule."
        },
        {
          "id": "lc-01-overview-models-tools",
          "title": "Follow the model and tool loop",
          "refs": [
            1
          ],
          "intro": "LangChain’s create_agent assembles a model, tools and instructions. Middleware can control what happens around calls. A tool is a callable capability with inputs, a description and a result. The model can request a tool, but the runtime executes it and returns the observation for the next decision.",
          "example": "A learner asks how many lessons remain. Expose a read-only function that returns completed and total counts from the active account. The model requests the function, receives 9 and 32, and reports 23 remaining. Test the loop with a fake function first. Also test a question that needs no tool at all.",
          "question": "Where should the lesson count come from when it changes after every session?",
          "options": [
            "The authoritative progress function",
            "A fixed number inside the system prompt",
            "The model’s training data"
          ],
          "feedback": "Live application state belongs to the application. A successful tool call gives the model current evidence and can be logged for evaluation.",
          "practice": "Write two traces, one with a missing record and one with a valid zero. Explain how your tool result keeps these cases distinct."
        },
        {
          "id": "lc-02-langgraph-state-cycles",
          "title": "Choose a tool loop or explicit workflow",
          "refs": [
            1
          ],
          "intro": "A general-purpose agent chooses its next action dynamically. A graph gives the developer explicit transitions, state and stopping conditions. LangChain agents use LangGraph underneath, so begin by deciding which transitions must be guaranteed and which can remain flexible.",
          "example": "A tutor may choose whether to look up a definition. Grading, however, must run a fixed answer check before credit is awarded. Route an answer through validation, then branch to credit or feedback. Let the model write the explanation inside the feedback step. Record the attempt count and stop after a stated limit.",
          "question": "Which transition should be enforced directly in code?",
          "options": [
            "Award credit only after a passing check",
            "Choose a friendly opening sentence",
            "Pick a metaphor for a difficult concept"
          ],
          "feedback": "A mandatory rule must hold even when a model produces unexpected text. The graph can make the grading result the only route to credit.",
          "practice": "Draw a cycle for retrying a failed lookup. Include an exit for a permanently unavailable source and name the state that prevents an endless loop."
        },
        {
          "id": "gpu-04-serving-vllm-trt-cpp",
          "title": "Read an inference benchmark like a user",
          "refs": [
            2,
            13
          ],
          "intro": "Time to first token measures the initial wait. Subsequent token intervals describe streaming smoothness. A server’s aggregate tokens per second measures work across requests, so it can rise while an individual user waits longer. Compare the same prompt lengths, output lengths and concurrency.",
          "example": "A request starts at 0 ms. Four tokens arrive at 300, 330, 380 and 420 ms. The first-token wait is 300 ms. The following intervals are 30, 50 and 40 ms. Their mean is 40 ms because four tokens create three gaps. Report the convention when comparing benchmark tools.",
          "question": "A larger batch increases total throughput but doubles the first-token wait. What should guide a chat rollout?",
          "options": [
            "The first-token latency target at representative load",
            "The largest raw tokens-per-second value",
            "The number of GPUs alone"
          ],
          "feedback": "Queueing can increase as more requests share the hardware. Compare tail latency and streaming gaps against a workload-specific goal before choosing a batch size.",
          "practice": "Calculate the mean interval for a second, much longer response. Compare averaging the two request means with averaging every observed gap."
        }
      ]
    },
    {
      "name": "Algorithms and interviews",
      "items": [
        {
          "id": "iv-02-coding-interview-execution",
          "title": "Choose a study plan and rehearse a solution",
          "refs": [
            7,
            8
          ],
          "intro": "LeetCode 75 offers a shorter interview sequence, Top Interview 150 gives broader coverage and SQL 50 focuses on database queries. Choose one primary track. An automated assessment rewards a working submission under constraints. In a live interview, make your assumptions and reasoning observable as well.",
          "example": "For a task asking for two entries that add to a target, clarify whether indices must differ. Start with checking every pair. Then explain how storing previous values trades memory for a single pass. Walk through [4, 4] with target 8. Look for the complement before storing the current entry so that one position cannot match itself.",
          "question": "Which input most directly tests accidental reuse of one entry?",
          "options": [
            "A single 4 with target 8",
            "An empty list with target 1",
            "Two distinct values that sum to 8"
          ],
          "feedback": "A mistaken implementation may insert the only 4 and then find that same position. The correct answer requires two positions. State the no-solution behavior explicitly.",
          "practice": "Pick one problem from your chosen plan. Record the first wrong assumption, then solve it again the next day without reading the previous code."
        },
        {
          "id": "dsa-01-arrays-pointers-window",
          "title": "Choose a window or prefix sums",
          "refs": [
            9
          ],
          "intro": "A variable window works when moving an endpoint has a predictable effect on the condition. For nonnegative numbers, adding an item cannot lower the sum. Negative numbers break that guarantee. Prefix sums instead express any interval as a difference of two running totals.",
          "example": "Look for the shortest nonempty interval with sum at least 3 in [1, −1, 3]. A simple window first reaches 3 with all three items. Removing 1 leaves 2, so it stops shrinking. Removing the next −1 would raise the sum again. The best interval is the last item alone.",
          "question": "What assumption makes the simple shrink-while-valid rule unsafe here?",
          "options": [
            "Removing an item can increase the sum",
            "The array has an odd length",
            "The target is positive"
          ],
          "feedback": "The sign of the outgoing item changes the direction of the update. For the shortest interval with signed values, explore an increasing deque of prefix-sum candidates.",
          "practice": "Compute the prefix totals including the initial zero. Find two positions whose difference is at least three and whose index gap is minimal."
        },
        {
          "id": "dsa-02-binary-search-stack-heaps",
          "title": "Search for the first true position",
          "refs": [
            10,
            17
          ],
          "intro": "Binary search can find a boundary when a predicate changes from false to true only once. For lower bound, keep a half-open interval [lo, hi). Everything before lo is smaller than the target. Everything from hi onward is at least the target. Begin with lo = 0 and hi = n.",
          "example": "For [2, 4, 4, 9] and target 4, the first midpoint is index 2. Its value qualifies, so set hi to 2. Index 1 also qualifies. Index 0 is too small, so advance lo to 1. The boundaries meet at the first 4. Returning immediately on equality would have missed it.",
          "question": "What should this search return for target 12 in the same list?",
          "options": [
            "4, the insertion position after the end",
            "3, the last element",
            "0, because no item matches"
          ],
          "feedback": "Every element is smaller than 12. The interval shrinks to [4, 4). The position is valid for insertion but must not be dereferenced.",
          "practice": "Change the predicate to strictly greater than the target. Trace the same duplicate values and compare the final boundary."
        },
        {
          "id": "dsa-03-trees-graphs-toposort",
          "title": "Recover a minimum-hop path with BFS",
          "refs": [
            10,
            18
          ],
          "intro": "Breadth-first search uses a first-in, first-out queue. In an unweighted graph each new layer adds exactly one edge. Mark a vertex as discovered when it enters the queue. Record its parent once so you can reconstruct the route by walking backward from the destination.",
          "example": "A connects to B and C. Both B and C connect to D. After removing A, the queue contains B and C. Removing B discovers D at distance two and records B as its parent. Removing C sees that D is already discovered. Following parents from D yields D, B, A. Reverse it to get the route.",
          "question": "If C is processed before B instead, what must stay the same?",
          "options": [
            "The distance to D",
            "The parent of D",
            "The precise queue order"
          ],
          "feedback": "Both routes cost two edges. Neighbor order can change the chosen path while preserving the shortest distance. With unequal edge costs the fewest hops may be more expensive.",
          "practice": "Add an unreachable vertex and decide how to represent its distance. For adjacency lists explain why scanning each vertex and edge takes O(V + E) time."
        },
        {
          "id": "dsa-05-dynamic-programming-masterclass",
          "title": "Derive a recurrence before choosing a template",
          "refs": [
            9,
            10
          ],
          "intro": "A dynamic program needs a state definition, base cases, a transition and a safe evaluation order. For the largest sum of nonadjacent entries, define best[i] as the best total using only the first i items. Allow taking nothing. The last item is either skipped or taken with a compatible prefix.",
          "example": "For [4, 1, 6, 5], start with best[0] = 0 and best[1] = 4. At each later step take the larger of best[i−1] and best[i−2] plus the new value. The remaining totals are 4, 10 and 10. Choosing 4 and 6 beats choosing the last 5 with 4.",
          "question": "Why does the take branch use best[i−2]?",
          "options": [
            "The immediately preceding item is forbidden",
            "The values must be sorted",
            "The prefix has to contain exactly two items"
          ],
          "feedback": "Including the new item rules out its neighbor but leaves every earlier compatible choice available. The state summarizes precisely that prefix.",
          "practice": "Compress the table to two running totals. Then explain what extra information you need to reconstruct which positions were selected."
        },
        {
          "id": "iv-03-system-design-execution",
          "title": "Rehearse a design conversation under constraints",
          "refs": [
            7,
            3
          ],
          "intro": "Start by agreeing on the user action, load and success measure. Draw one complete request before adding infrastructure. Ask which requirement dominates and state what you are leaving out. A good follow-up changes a requirement and tests whether the design still works.",
          "example": "For a timetable endpoint with mostly reads, a short cache lifetime may be acceptable for ordinary schedules. Now introduce last-minute room changes. An interviewer asks how quickly a correction must appear. A five-minute cache lifetime conflicts with a ten-second freshness requirement unless another mechanism updates or invalidates entries.",
          "question": "What question best resolves the caching decision?",
          "options": [
            "How stale may a room assignment be after a correction?",
            "Which database logo should go on the diagram?",
            "How many microservices can we add?"
          ],
          "feedback": "The freshness requirement constrains the allowable delay. Compare shorter lifetimes with explicit invalidation and describe what happens if an invalidation is lost.",
          "practice": "Give a two-minute answer that names one trade-off, one failure mode and one measurement. Then explain the same design to a student waiting outside the wrong room."
        }
      ]
    }
  ]
};
