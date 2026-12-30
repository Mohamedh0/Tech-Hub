window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "iv-01-resume-job-search",
    "title": "FAANG Resume & Job Search",
    "goal": "Write a résumé claim you can defend.",
    "refs": [
      7,
      57
    ],
    "intro": "Start with a requirement from a real role. Find one task where you demonstrated it. Describe your contribution, the constraint and the result. Keep team results distinct from individual actions.",
    "mechanism": "Replace “improved performance” with an observable change. A hypothetical example is “Added a query index that reduced median lookup time from 250 to 150 ms on our replay dataset.” Use your own verified measurements.",
    "example": "before,after=250,150\nprint('ms saved',before-after)\nprint('percent',100*(before-after)/before)",
    "trace": "The change is 100 ms or 40% of the original time. Both require comparable workloads.",
    "advanced": "A before-and-after result can reflect a changed sample or unrelated release. Describe the limit of your evidence. If no reliable metric exists, cite a shipped capability or reproducible bug fix.",
    "task": "Audit a latency claim. Return percentage reduction as a number or None for a nonpositive baseline. Keep negative values for regressions.",
    "starter": "def reduction(before,after):\n    pass",
    "hint": "The original measurement is the denominator.",
    "answer": "def reduction(before,after):\n    return 100*(before-after)/before if before>0 else None",
    "tests": "abs(reduction(250,150) - (40.0)) < 1e-6\nreduction(0,20) == None\nabs(reduction(100,120) - (-20.0)) < 1e-6",
    "question": "Which edit makes a bullet more credible?",
    "options": [
      "Give the workload, contribution and measured result",
      "Invent an impressive percentage",
      "Claim all team work"
    ],
    "why": "A reader can ask how you measured the outcome.",
    "stretch": "Write one bullet and two follow-up questions an interviewer could use to verify it."
  },
  {
    "id": "iv-02-coding-interview-execution",
    "title": "Coding Interview Playbook",
    "goal": "Demonstrate an optimization with a reference solution.",
    "refs": [
      68,
      8,
      9
    ],
    "intro": "When asked for two indices whose values sum to a target, clarify whether indices can repeat and what to return when there is no pair. State a simple correct approach before optimizing.",
    "mechanism": "Try every distinct pair as a reference. A faster scan remembers earlier values. Search for the complement before storing the current index so one element cannot pair with itself.",
    "example": "a=[3,3,4]\nprint([(i,j) for i in range(len(a)) for j in range(i+1,len(a)) if a[i]+a[j]==6])",
    "trace": "The solution uses two different positions holding the same value. A set of values alone loses the indices.",
    "advanced": "Explain expected linear time and linear extra space. If the input is already sorted, two pointers offer constant extra storage. Discuss how a different tie rule changes acceptance.",
    "task": "Return the first matching (i,j) by increasing j then increasing i with i less than j, or None.",
    "starter": "def pair(a,target):\n    pass",
    "hint": "Use setdefault to retain the first index for each value.",
    "answer": "def pair(a,target):\n    seen={}\n    for j,x in enumerate(a):\n        if target-x in seen: return seen[target-x],j\n        seen.setdefault(x,j)\n    return None",
    "tests": "pair([3],6) == None\npair([3,3],6) == (0,1)\npair([2,2,4],6) == (0,2)\npair([-1,5],4) == (0,1)",
    "question": "What invariant justifies the optimized scan?",
    "options": [
      "The map contains only earlier positions",
      "All values are positive",
      "The array is sorted"
    ],
    "why": "A hit automatically uses a distinct previous index.",
    "stretch": "Give a sixty-second explanation and trace a no-solution input."
  },
  {
    "id": "iv-03-system-design-execution",
    "title": "System Design Execution",
    "goal": "Translate interview requirements into capacity estimates.",
    "refs": [
      67,
      3
    ],
    "intro": "Start by asking which operation matters, what latency users expect and how much data the service retains. Agree on one request path to design before drawing components.",
    "mechanism": "For a read service convert daily requests into average requests per second. Apply a stated peak multiplier. Divide by a measured sustainable rate per instance and round up.",
    "example": "daily=8640000\nprint(daily/86400,'average requests/s')\nprint(4*daily/86400,'peak requests/s')",
    "trace": "The mean is 100 requests per second. A hypothetical fourfold peak produces 400. The multiplier needs evidence in a real design.",
    "advanced": "A throughput estimate leaves out replication, maintenance and failure tolerance. Explain what happens when the busiest zone disappears and which feature could degrade first.",
    "task": "Return instances needed for daily volume, peak multiplier and positive per-instance rate. Round up at the end.",
    "starter": "def instances(daily,peak,rate):\n    pass",
    "hint": "Use math.ceil on the final ratio.",
    "answer": "def instances(daily,peak,rate):\n    from math import ceil\n    return ceil(daily*peak/(86400*rate))",
    "tests": "instances(8640000,4,150) == 3\ninstances(0,2,10) == 0\ninstances(1,1,100) == 1",
    "question": "What should accompany an estimate?",
    "options": [
      "Units and explicit assumptions",
      "An unexplained exact number",
      "A favorite vendor"
    ],
    "why": "The interviewer can vary assumptions to explore bottlenecks.",
    "stretch": "Recompute the example for two zones if either zone must independently handle peak load."
  },
  {
    "id": "iv-04-behavioral-star-negotiation",
    "title": "Behavioral STAR & Negotiation",
    "goal": "Build a concise behavioral answer and compare offer components.",
    "refs": [
      44,
      7
    ],
    "intro": "In a behavioral interview, set the situation, name your responsibility, explain the action you took and state the result. For a disagreement, describe the other person’s concern fairly.",
    "mechanism": "Try a missed deadline story. Explain the risk you spotted, the smaller release you proposed, how the team decided and what changed afterward. In negotiation use the same precision about facts and uncertainties.",
    "example": "base,one_time=80,12\nprint('year one',base+one_time)\nprint('year two',base)",
    "trace": "With illustrative units and no other changes, a one-time payment raises first-year compensation only. Verify written terms.",
    "advanced": "Separate guaranteed terms from conditional amounts and ask about timing. A behavioral result may be qualitative when evidence is a decision record or a change in team practice.",
    "task": "For an illustrative offer return the total fixed amount over positive years with a one-time payment in year one. Exclude variable pay.",
    "starter": "def fixed(annual,once,years):\n    pass",
    "hint": "Multiply only the recurring amount.",
    "answer": "def fixed(annual,once,years):\n    return annual*years+once",
    "tests": "fixed(80,12,1) == 92\nfixed(80,12,2) == 172\nfixed(60,0,3) == 180",
    "question": "What best explains your contribution to a team result?",
    "options": [
      "Your decision, reasoning and evidence of impact",
      "Only the team’s final number",
      "A list of everyone’s titles"
    ],
    "why": "An interviewer needs to understand the choices you made.",
    "stretch": "Tell the same story in 45 seconds and two minutes. Preserve your decision and one lesson."
  },
  {
    "id": "eu-01-dach-nl-job-market",
    "title": "Germany, Netherlands & Austria Guide",
    "goal": "Compare roles in Germany, the Netherlands and Austria using current postings.",
    "refs": [
      58,
      7
    ],
    "intro": "Start with a posting for each location. Record required language, working arrangement, responsibilities and application instructions. Mark missing details as questions. Country alone cannot establish a team’s language or expectations.",
    "mechanism": "Separate requirements from preferences. Map each requirement to evidence in your CV. Keep each posting’s link and observation date so a later revision does not silently change your comparison.",
    "example": "roles={'Berlin':{'Python','SQL'},'Vienna':{'SQL'},'Utrecht':{'Go'}}\nskills={'Python','SQL'}\nfor city,needs in roles.items():\n    print(city,sorted(needs-skills))",
    "trace": "These fictional listings leave one missing skill for Utrecht. They describe no general market trend.",
    "advanced": "A skills match is one dimension of fit. Review the actual scope, collaboration hours and relocation expectations separately. Verify eligibility through appropriate official channels for your circumstances.",
    "task": "Return sorted role names whose required skill sets are subsets of demonstrated skills. Exclude unknown requirements represented by None.",
    "starter": "def matches(roles,skills):\n    pass",
    "hint": "An empty set is known, unlike None.",
    "answer": "def matches(roles,skills):\n    return sorted(k for k,v in roles.items() if v is not None and set(v)<=set(skills))",
    "tests": "matches({},[]) == []\nmatches({'a':None,'b':[]},[]) == ['b']\nmatches({'x':['Go'],'y':['SQL']},['SQL']) == ['y']",
    "question": "What supports a claim about a role’s working language?",
    "options": [
      "A current listing or confirmation from the hiring team",
      "The city name alone",
      "Another company’s advert"
    ],
    "why": "Requirements differ across teams and can change.",
    "stretch": "Draft one neutral question to clarify a missing requirement in each posting."
  },
  {
    "id": "eu-02-technical-communication-portfolio",
    "title": "Portfolio & Technical Communication",
    "goal": "Make a technical decision understandable to two audiences.",
    "refs": [
      57,
      7
    ],
    "intro": "A portfolio reader needs to know the problem, your role and the outcome quickly. A technical reviewer also wants to reproduce the evidence and examine alternatives.",
    "mechanism": "Write a short summary first. Follow it with setup instructions, an example input, expected output and a limitation. Use public or synthetic data when real records are private.",
    "example": "sections={'problem','decision','evidence'}\nprint(sorted({'problem','decision','evidence','limits'}-sections))",
    "trace": "The document has evidence but no limits section. A checklist can reveal an omission without judging the prose.",
    "advanced": "An engineering decision record names rejected alternatives, constraints and a trigger for reconsideration. Explain uncertainty explicitly. A complete list of headings still requires human review for clarity and accuracy.",
    "task": "Return required section names missing from a dictionary or containing only whitespace. Preserve the requested order. Values are strings.",
    "starter": "def gaps(required,doc):\n    pass",
    "hint": "Use a blank default then strip spaces.",
    "answer": "def gaps(required,doc):\n    return [k for k in required if not doc.get(k,'').strip()]",
    "tests": "gaps([],{}) == []\ngaps(['b','a'],{}) == ['b','a']\ngaps(['why','how'],{'why':'test','how':'  '}) == ['how']",
    "question": "What helps a reviewer reproduce a result?",
    "options": [
      "Versioned setup, sample input and expected output",
      "A badge alone",
      "An unsupported superlative"
    ],
    "why": "A reproducible example provides a direct check.",
    "stretch": "Explain the same index change to a product manager and a database engineer. Keep the measured result identical."
  }
]);
