window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "cs-net-01-computer-networks",
    "title": "Computer Networks & TCP/QUIC",
    "goal": "Trace the cost of a cold connection.",
    "refs": [
      3,
      36,
      56
    ],
    "intro": "A browser needs an address, a connection and a response. DNS translates the host name into an address. A round trip is the time for a message to reach the peer and a reply to return.",
    "mechanism": "For a new TCP connection with a full TLS 1.3 handshake, budget one round trip each for TCP, TLS and the request to first byte. Assume no loss or overlap. A warm connection skips both setup trips.",
    "example": "dns, rtt, work = 12, 40, 8\nprint(dns + 3*rtt + work)\nprint(rtt + work)",
    "trace": "140 ms becomes 48 ms when the established connection is reused. Neither number includes downloading the remaining bytes.",
    "advanced": "TCP delivers a single ordered byte stream. A lost segment can delay unrelated HTTP/2 streams sharing it. QUIC delivers ordered bytes per stream, so independent streams may progress while another waits. Congestion can still slow the entire connection.",
    "task": "Return estimated milliseconds to first byte for this model. A warm connection also skips DNS.",
    "starter": "def first_byte(dns,rtt,work,warm):\n    pass",
    "hint": "Always include one request and the server work.",
    "answer": "def first_byte(dns,rtt,work,warm):\n    return work+rtt+(0 if warm else dns+2*rtt)",
    "tests": "first_byte(12,40,8,False) == 140\nfirst_byte(12,40,8,True) == 48\nfirst_byte(0,1,0,False) == 3",
    "question": "A large download has a fast first byte. What else matters?",
    "options": [
      "Sustained throughput",
      "Only DNS time",
      "Only certificate size"
    ],
    "why": "Most bytes arrive after the first one.",
    "stretch": "Draw the timeline when a resolver cache hit removes 12 ms but server work doubles."
  },
  {
    "id": "cs-arch-01-computer-architecture",
    "title": "Computer Architecture & CPU Perf",
    "goal": "Calculate CPU time and locate the limit of an optimization.",
    "refs": [
      5,
      2
    ],
    "lab": "clock",
    "intro": "A CPU executes instructions over clock cycles. A higher frequency means more cycles per second. A cache miss can spend many cycles waiting for a value.",
    "mechanism": "Multiply instruction count by average cycles per instruction, then divide by cycles per second. A pipeline overlaps instructions. Dependencies can force stalls, so average cost depends on the workload.",
    "example": "for count,cpi,ghz in [(600,2,3),(900,1,3)]:\n    print(count*cpi/ghz,'ns')",
    "trace": "600 instructions take 400 ns. The longer sequence takes only 300 ns because each instruction uses fewer cycles on average.",
    "advanced": "Speculation can hide delays when predictions succeed. Incorrect guesses discard work. Averages can hide these stalls, so compare instructions, cycles and cache misses on the same input before changing algorithms.",
    "task": "Return total cycles for (instruction count, average cycles) groups.",
    "starter": "def cycles(groups):\n    pass",
    "hint": "Weight each cost by its frequency.",
    "answer": "def cycles(groups):\n    return sum(n*c for n,c in groups)",
    "tests": "cycles([]) == 0\ncycles([(3,2),(1,10)]) == 16\ncycles([(100,0.5)]) == 50",
    "question": "Half the time is waiting for memory. What if computation becomes instant?",
    "options": [
      "At most 2× faster with the same waits",
      "4× faster",
      "No time remains"
    ],
    "why": "Half of the original time survives.",
    "stretch": "Add ten misses with 30 extra cycles each. When does memory cost dominate?"
  }
]);
