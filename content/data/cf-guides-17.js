window.FoundationGuides = Object.assign(window.FoundationGuides || {}, {
  "cf-17": {
    "question": "What is different when you open the same application twice?",
    "analogy": "Two actors can read the same script while keeping separate places in the performance. The text can be shared even when the actors make different choices.",
    "theory": "A program describes instructions. A process is an execution environment with an address space and operating system resources. A running thread also needs a program counter and register values. When the scheduler pauses it, enough state must be saved to resume later. Two processes can map shared physical code pages while using private writable pages at the same virtual addresses.",
    "table": [
      [
        "Resource",
        "One application instance",
        "Two instances in this model"
      ],
      [
        "Shared code",
        "6 MiB",
        "6 MiB"
      ],
      [
        "Private data",
        "3 MiB",
        "6 MiB"
      ],
      [
        "Total physical memory",
        "9 MiB",
        "12 MiB"
      ]
    ],
    "pitfall": "Adding each process’s reported resident size may count shared pages twice. Conversely, an application's second window might belong to the first process. Inspect the actual process model before estimating memory.",
    "experiment": "code, private = 6, 3\nfor count in (1, 2, 4):\n    print(count, code + private * count)",
    "expected": "1 9\n2 12\n4 18",
    "explanation": "The first instance pays for the code and its own data. Each additional instance adds only private data under these assumptions.",
    "review": [
      "Can identical virtual addresses hold different values?",
      "Yes. Separate page tables can map the same virtual address to different physical frames."
    ],
    "notes": [
      "Create independent counters keyed by process name.",
      "Use the letters as a schedule of four time slices.",
      "Update just the selected counter.",
      "Observe three increments for A and one for B."
    ]
  },
  "cf-18": {
    "question": "How can reordering jobs reduce waiting without making the CPU faster?",
    "analogy": "At a single checkout a shopper with one item can spend most of the visit behind a full cart. The order changes who waits even if the cashier never stops working.",
    "theory": "Assume all jobs arrive at zero, run once without interruption and do no I/O. Waiting time then equals start time. Turnaround equals completion time. Breaking the arrival tie in input order, a six-unit job delays both shorter jobs. Reversing that order changes the sum of waiting times while leaving the final finish time unchanged. Favoring short jobs requires duration estimates and can postpone long work indefinitely under continual arrivals.",
    "table": [
      [
        "Order",
        "Start times",
        "Mean waiting time"
      ],
      [
        "6 then 2 then 1",
        "0, 6, 8",
        "14/3"
      ],
      [
        "1 then 2 then 6",
        "0, 1, 3",
        "4/3"
      ],
      [
        "Both schedules",
        "Last completion at 9",
        "Same total service"
      ]
    ],
    "pitfall": "For a preempted job, delay until first service omits later periods waiting in the ready queue. Name the metric before declaring one scheduler faster.",
    "experiment": "from itertools import accumulate\njobs = [1, 2, 6]\nfinishes = list(accumulate(jobs))\nprint(finishes, sum(finishes[:-1]))",
    "expected": "[1, 3, 9] 4",
    "explanation": "Each finish except the last becomes another job’s start. The first start contributes zero to total waiting.",
    "review": [
      "What if a two-unit job arrives at time five and starts at six?",
      "Its initial delay is one unit. Subtract the arrival time from the start, even if earlier jobs are already running."
    ],
    "notes": [
      "Start the simulated CPU at time zero.",
      "Take jobs in arrival order.",
      "Report the start before any work is charged.",
      "Advance by the entire service duration.",
      "Report the completion time."
    ]
  },
  "cf-19": {
    "question": "Why does address translation leave part of the address untouched?",
    "analogy": "A hotel can move a guest to the same room number on another floor. The floor label changes while the position on that floor stays fixed.",
    "theory": "A virtual address is a byte position in a process’s address space. Split it into a page number and an offset using quotient and remainder. The page table supplies a frame number for a permitted resident mapping. Since a frame has the same size as the page, the physical byte position is frame × page size + offset. A translation cache can remember recently used mappings.",
    "table": [
      [
        "With eight-byte pages",
        "Virtual address 29",
        "Virtual address 30"
      ],
      [
        "Page and offset",
        "3 and 5",
        "3 and 6"
      ],
      [
        "Mapped frame",
        "7",
        "7"
      ],
      [
        "Physical address",
        "56 + 5 = 61",
        "56 + 6 = 62"
      ]
    ],
    "pitfall": "Missing a cached translation does not necessarily cause a page fault. A page-table lookup can find a valid mapping. A protection violation or nonresident mapping needs separate handling.",
    "experiment": "mapping = {3: 7, 4: 1}\nfor address in [31, 32]:\n    page, offset = divmod(address, 8)\n    print(mapping[page] * 8 + offset)",
    "expected": "63\n8",
    "explanation": "Adjacent virtual bytes can occupy distant physical positions when the address crosses a page boundary.",
    "review": [
      "Can two processes share a physical page?",
      "Yes. Their page tables can contain mappings to the same frame with appropriate access permissions."
    ],
    "notes": [
      "Choose a virtual address and page size in bytes.",
      "Use quotient for the virtual page and remainder for its offset.",
      "Map virtual page three to physical frame seven.",
      "Scale the frame number before restoring the unchanged offset."
    ]
  },
  "cf-20": {
    "question": "How can two successful increments produce only one increase?",
    "analogy": "Two clerks copy a stock total onto separate slips. Both add one, then each replaces the shared total with the number on their slip.",
    "theory": "Decompose an increment into reading shared state, calculating locally and publishing a value. A race occurs when correctness depends on an uncontrolled order of conflicting accesses. Under this simple interleaving, both workers use the same stale snapshot. A critical section must cover the whole read-modify-write sequence. Every participant must respect the same synchronization rule.",
    "table": [
      [
        "Step",
        "Worker action",
        "Shared count"
      ],
      [
        "1",
        "A reads 5",
        "5"
      ],
      [
        "2",
        "B reads 5",
        "5"
      ],
      [
        "3",
        "A writes 6",
        "6"
      ],
      [
        "4",
        "B writes 6",
        "6"
      ]
    ],
    "pitfall": "Locking only the final write still lets both workers compute from five. Use a shared lock for the entire operation or a suitable atomic increment provided by the system.",
    "experiment": "from threading import Lock\nlock = Lock()\ntotal = 5\nfor worker in (\"A\", \"B\"):\n    with lock:\n        total += 1\nprint(total)",
    "expected": "7",
    "explanation": "The loop illustrates the protected region with sequential calls. It deliberately does not create a real thread race. The context manager releases the lock on exit.",
    "review": [
      "How could a test make the lost update reproducible?",
      "Force both simulated reads to occur before either write, then compare the result with two complete serial increments."
    ],
    "notes": [
      "Initialize the shared count.",
      "Save A’s snapshot.",
      "Let B read before A writes.",
      "Publish A’s increment.",
      "Publish B’s result calculated from stale data.",
      "The visible value is six, even though two updates were intended."
    ]
  },
  "cf-21": {
    "question": "Why can opening hundreds of small files take longer than reading one large file?",
    "analogy": "A delivery van spends time parking at every stop. Consolidating parcels can reduce stops without changing the weight carried.",
    "theory": "For N sequential requests with fixed setup L and total data D, a simple elapsed-time model is N × L + D/B, where B is bandwidth. Express setup and transfer in the same time unit. With 20 MB at 100 MB/s, transfer alone needs 200 ms. A setup of two milliseconds matters little once but adds 200 ms over a hundred requests, doubling the transfer-only time.",
    "table": [
      [
        "Requests",
        "Total setup",
        "Total time"
      ],
      [
        "1",
        "2 ms",
        "202 ms"
      ],
      [
        "10",
        "20 ms",
        "220 ms"
      ],
      [
        "100",
        "200 ms",
        "400 ms"
      ]
    ],
    "pitfall": "Real requests can overlap or hit a cache. Batching can improve throughput but delay the first item while a batch fills. Measure individual latency as well as the total.",
    "experiment": "data_mb = 20\nfor request_count in (1, 100):\n    seconds = request_count * 0.002 + data_mb / 100\n    print(round(data_mb / seconds, 1))",
    "expected": "99.0\n50.0",
    "explanation": "Effective throughput divides useful data by total elapsed time. Both transfers use the same nominal bandwidth.",
    "review": [
      "What happens if bandwidth doubles in the hundred-request case?",
      "Transfer falls to 100 ms, but setup stays at 200 ms. Total time becomes 300 ms rather than 200 ms."
    ],
    "notes": [
      "Try three ways to divide the same data.",
      "Combine setup milliseconds with transfer seconds converted to milliseconds."
    ]
  },
  "cf-22": {
    "question": "How can someone open a known file without listing its directory?",
    "analogy": "A building directory tells you which rooms exist. A hallway key lets you reach a room whose number you already know. The room may have its own lock.",
    "theory": "In the basic Unix model, each mode digit combines read, write and execute bits for one permission class. For a regular file, read permits reading its contents. On a directory, read permits listing names and execute means search or traversal. Reaching a file by path normally requires search permission on each intervening directory. Access to its contents is checked separately.",
    "table": [
      [
        "Directory digit",
        "Bits",
        "Ordinary capability"
      ],
      [
        "4",
        "Read only",
        "List names without ordinary lookup"
      ],
      [
        "1",
        "Execute only",
        "Look up a known name"
      ],
      [
        "5",
        "Read and execute",
        "List and traverse"
      ],
      [
        "7",
        "Read, write and execute",
        "Also modify entries, subject to policy"
      ]
    ],
    "pitfall": "Deleting an entry generally depends on the containing directory. File write access alone does not authorize removing its name. Sticky directories, ACLs and other policies can add restrictions.",
    "experiment": "mode = 0o750\nfor shift in (6, 3, 0):\n    print((mode >> shift) & 7)",
    "expected": "7\n5\n0",
    "explanation": "Each octal digit represents three permission bits. Shifts of 6, 3 and 0 select owner, group and other permissions. The mask 7 keeps the low three bits. Read contributes 4, write 2 and execute 1.",
    "review": [
      "What does 640 mean for a regular file?",
      "Owner can read and write, group can read, and others receive no permissions from these bits. Nobody has an execute bit."
    ],
    "notes": [
      "Inspect four possible permission digits.",
      "Mask one bit at a time and convert each nonzero result into True."
    ]
  },
  "cf-23": {
    "question": "When does buffering help and when does it only postpone failure?",
    "analogy": "A waiting room absorbs a short rush. If more people arrive than can leave every hour, extra chairs only postpone the moment the room fills.",
    "theory": "Choose the order of events before calculating. Here arrivals join at the start of a tick, up to three jobs finish, and remaining work waits. For unlimited space, next backlog is max(0, old backlog + arrivals − capacity). Unused service cannot be stored for the next tick. For limited space, specify whether the limit applies before or after service.",
    "table": [
      [
        "Tick",
        "Available work",
        "Waiting after service"
      ],
      [
        "1",
        "0 + 5",
        "2"
      ],
      [
        "2",
        "2 + 5",
        "4"
      ],
      [
        "3",
        "4 + 0",
        "1"
      ],
      [
        "4",
        "1 + 1",
        "0"
      ]
    ],
    "pitfall": "A bounded queue needs an explicit overflow policy. Rejecting tasks loses work. Asking producers to slow down can move the waiting upstream. Track both admission and completion.",
    "experiment": "waiting = lost = 0\nfor incoming in [5, 5, 0, 1]:\n    after = max(0, waiting + incoming - 3)\n    lost += max(0, after - 2)\n    waiting = min(after, 2)\nprint(waiting, lost)",
    "expected": "0 2",
    "explanation": "Only two waiting places are available after service. The second burst exceeds them by two jobs. An empty final queue hides that loss.",
    "review": [
      "Does a long-run average below capacity rule out drops?",
      "No. A single burst can overflow a small buffer even when later intervals are mostly idle."
    ],
    "notes": [
      "Begin with no waiting tasks.",
      "Supply two busy ticks followed by two quieter ones.",
      "Serve up to three tasks and prevent a negative backlog.",
      "Display the pending work after each tick."
    ]
  },
  "cf-24": {
    "question": "How does a time slice change who finishes first?",
    "analogy": "At a shared help desk each student gets at most two minutes. Anyone needing longer returns to the back of the line with the unfinished part of their question.",
    "theory": "All jobs here are ready at time zero. The quantum is the maximum service time per turn. Use a queue of pairs containing a stable job name and remaining work. Take the first job and spend the smaller of its remainder and the quantum. Record the finish time only when no work remains. Otherwise append the updated pair. Each turn decreases the total unfinished work, giving a termination argument when durations are positive integers and the quantum is positive.",
    "table": [
      [
        "A needs five and B needs three",
        "Elapsed interval",
        "Remaining queue"
      ],
      [
        "A runs two",
        "0 to 2",
        "B3, A3"
      ],
      [
        "B runs two",
        "2 to 4",
        "A3, B1"
      ],
      [
        "A runs two",
        "4 to 6",
        "B1, A1"
      ],
      [
        "B finishes",
        "6 to 7",
        "A1"
      ],
      [
        "A finishes",
        "7 to 8",
        "Empty"
      ]
    ],
    "pitfall": "A completed job may use only part of its last slice. Charging the entire quantum inflates the simulated time. Keep completion order separate from the caller’s original job order.",
    "experiment": "from collections import deque\nq = deque([(\"A\", 5), (\"B\", 3)])\nnow = 0\nwhile q:\n    job, left = q.popleft()\n    now += min(left, 2)\n    if left > 2:\n        q.append((job, left - 2))\n    else:\n        print(job, now)",
    "expected": "B 7\nA 8",
    "explanation": "The final clock equals eight units of requested service because this model includes no idle periods or switching costs.",
    "review": [
      "How would a quantum of five change the result?",
      "A completes at five and B at eight. The overall work is unchanged, but B first receives service later."
    ],
    "notes": [
      "Import a queue supporting efficient removal from the front.",
      "Place two named jobs in arrival order.",
      "Continue until the queue is empty.",
      "Take the front pair apart.",
      "Report the service consumed this turn.",
      "Check whether two units could finish the job.",
      "Return only unfinished work to the back."
    ]
  },
  "cf-25": {
    "question": "Why does a faster link still have a minimum delivery time?",
    "analogy": "A train needs time for its carriages to leave the station and time to reach the destination. The last carriage experiences both delays.",
    "theory": "Serialization is packet length in bits divided by link rate in bits per second. Propagation is distance divided by signal speed. For one link with no queuing, the final bit arrives after both intervals. Headers consume transmission time even though the application cannot use them as payload. With several store-and-forward links, each router must receive the packet before sending it onward in this model.",
    "table": [
      [
        "One 1,500-byte packet",
        "Operation",
        "Duration"
      ],
      [
        "Serialize at 12 Mb/s",
        "12,000 bits ÷ 12 million",
        "1 ms"
      ],
      [
        "Propagate 400 km",
        "400,000 m ÷ 200 million m/s",
        "2 ms"
      ],
      [
        "Receive final bit",
        "Add both delays",
        "3 ms"
      ]
    ],
    "pitfall": "A higher bit rate shortens serialization. The same cable still has the same propagation delay. An application measurement can include extra processing and waiting.",
    "experiment": "packet_bits = 1500 * 8\nfor mbps in (12, 24):\n    print(packet_bits / (mbps * 1000) + 2)",
    "expected": "3.0\n2.5",
    "explanation": "One megabit per second equals one thousand bits per millisecond. Doubling the rate saves half a millisecond here.",
    "review": [
      "What share of a 1,500-byte packet is useful if headers occupy 40 bytes?",
      "The payload fraction is 1,460 divided by 1,500, about 97.33%. This excludes other link overhead."
    ],
    "notes": [
      "Separate useful bytes from header bytes.",
      "Convert the full packet to bits.",
      "Divide by the bit rate and convert seconds to milliseconds."
    ]
  },
  "cf-26": {
    "question": "Which addresses belong to the same IPv4 block?",
    "analogy": "A prefix resembles a postal district. Addresses that share the district can still differ in the remaining positions. Each additional fixed bit halves the range.",
    "theory": "An IPv4 address contains 32 binary positions. A slash followed by p fixes the first p positions, leaving 32 − p free. A /26 block therefore spans 64 addresses. Boundaries follow multiples of 64 in the last octet. For 192.0.2.141/26 the last octet falls in the block starting at 128 and ending at 191.",
    "table": [
      [
        "Prefix",
        "Free bits",
        "Total addresses"
      ],
      [
        "/24",
        "8",
        "256"
      ],
      [
        "/26",
        "6",
        "64"
      ],
      [
        "/31",
        "1",
        "2"
      ],
      [
        "/32",
        "0",
        "1"
      ]
    ],
    "pitfall": "The total size and the number of assignable host addresses are different questions. Conventional broadcast networks reserve endpoints. A point-to-point /31 can use both endpoints under RFC 3021. A /32 identifies one address.",
    "experiment": "from ipaddress import ip_interface\naddress = ip_interface(\"192.0.2.141/26\")\nprint(address.network, address.network.num_addresses)",
    "expected": "192.0.2.128/26 64",
    "explanation": "The interface retains its individual address. The network property returns the aligned block that contains it.",
    "review": [
      "Are 192.0.2.127 and 192.0.2.128 in the same /26?",
      "No. Their final octets fall on opposite sides of the boundary between 64–127 and 128–191."
    ],
    "notes": [
      "Compare four prefix sizes including a single-address prefix.",
      "Raise two to the number of remaining, unfixed bits."
    ]
  },
  "cf-27": {
    "question": "Why might a second page request start returning data sooner?",
    "analogy": "Calling a colleague can involve finding the number, establishing a call and then asking a question. Asking a second question during that call skips earlier work.",
    "theory": "This example models HTTPS over TCP. DNS resolves the name to an address. A round trip (RTT) is the time for a message to travel to the peer and a reply to return. Allow one RTT for TCP setup, another for a full TLS 1.3 handshake and one for the request and initial reply. Add server processing and DNS separately. Assume no loss, early data or significant serialization delay. HTTP/3 uses QUIC and has a different timeline.",
    "table": [
      [
        "30 ms per round trip",
        "Additional time",
        "Running time"
      ],
      [
        "Resolve the name",
        "12 ms",
        "12 ms"
      ],
      [
        "Establish TCP",
        "30 ms",
        "42 ms"
      ],
      [
        "Complete TLS setup",
        "30 ms",
        "72 ms"
      ],
      [
        "Request and first reply",
        "30 ms plus 8 ms work",
        "110 ms"
      ]
    ],
    "pitfall": "A cache hit for DNS and an already-open connection eliminate different dependencies. Reusing a connection can also avoid doing a fresh lookup altogether. Downloading the response body takes additional time.",
    "experiment": "rtt, processing = 30, 8\ncold = 12 + 3 * rtt + processing\nwarm = rtt + processing\nprint(cold, warm, cold - warm)",
    "expected": "110 38 72",
    "explanation": "The warm path saves one name lookup and two round trips under the stated assumptions.",
    "review": [
      "Does reducing server work from eight to four milliseconds halve the cold latency?",
      "No. It saves four milliseconds out of 110. Most of this budget lies outside the server."
    ],
    "notes": [
      "Set the three timing inputs in milliseconds.",
      "Compare two explicit round-trip counts while keeping the same lookup charge.",
      "Add only the delays included in that scenario."
    ]
  },
  "cf-28": {
    "question": "Why can a pipeline finish an item every five seconds when one item takes ten?",
    "analogy": "A kitchen has separate preparation, cooking and packing stations. Once a dish reaches the stove, preparation can begin on another dish.",
    "theory": "For identical items moving through dedicated stages, the first completion takes the sum of stage times. With sufficient buffering and enough input to keep the bottleneck busy, the slowest stage limits the interval between further completions. Thus item n finishes at sum of stages + (n − 1) × largest stage time. This assumes each stage serves one item at a time and stages can operate simultaneously.",
    "table": [
      [
        "Stage times 2, 5 and 3 seconds",
        "First completion",
        "Fifth completion"
      ],
      [
        "Original",
        "10 s",
        "30 s"
      ],
      [
        "Reduce preparation to 1",
        "9 s",
        "29 s"
      ],
      [
        "Reduce cooking to 4",
        "9 s",
        "25 s"
      ]
    ],
    "pitfall": "Optimizing a fast stage can still improve first-item latency even if long-run throughput stays unchanged. If all stages share one worker, the overlap assumed by the formula disappears.",
    "experiment": "for stages in ([2, 5, 3], [1, 5, 3], [2, 4, 3]):\n    print(sum(stages) + 4 * max(stages))",
    "expected": "30\n29\n25",
    "explanation": "Both changes save one second on the first item. Only the cooking change saves time on every following interval.",
    "review": [
      "If packing slows to five seconds, will faster cooking alone increase steady throughput?",
      "No. Packing still takes five seconds per item, so it becomes the limiting stage."
    ],
    "notes": [
      "List durations in processing order.",
      "Try several positive batch sizes.",
      "Pay for the first item and then one bottleneck interval for every additional item."
    ]
  },
  "cf-29": {
    "question": "Why might adding eight times as many workers yield only a modest speedup?",
    "analogy": "Several editors can review different chapters together, but one editor must still merge the final changes. That last task can limit the whole project.",
    "theory": "Amdahl’s model fixes the workload and divides its original runtime into serial fraction s and parallel fraction 1 − s. With p ideal workers, the normalized time becomes s + (1 − s)/p. Take its reciprocal to get speedup. As p grows, the parallel term approaches zero. For positive s the limiting speedup is 1/s.",
    "table": [
      [
        "100-second job with 20 seconds serial",
        "Elapsed time",
        "Speedup"
      ],
      [
        "1 worker",
        "20 + 80 = 100 s",
        "1×"
      ],
      [
        "4 workers",
        "20 + 20 = 40 s",
        "2.5×"
      ],
      [
        "16 workers",
        "20 + 5 = 25 s",
        "4×"
      ],
      [
        "Ideal limit",
        "20 s",
        "5×"
      ]
    ],
    "pitfall": "A serial percentage describes the original run. After parallelization the serial part occupies a larger share of the remaining time. Synchronization and data transfers can make additional workers counterproductive.",
    "experiment": "for workers in (4, 8, 16):\n    overhead = workers - 1\n    print(workers, 20 + 80 / workers + overhead)",
    "expected": "4 43.0\n8 37.0\n16 40.0",
    "explanation": "Charging one second per extra worker makes eight faster than sixteen among these choices.",
    "review": [
      "Can eight ideal workers achieve fivefold speedup when 20% is serial?",
      "No. The time is 0.2 + 0.8/8 = 0.3 of the original, so the speedup is about 3.33."
    ],
    "notes": [
      "Assign one fifth of the original time to serial work.",
      "Try increasing worker counts on the same job.",
      "Divide the original normalized time by the estimated parallel runtime."
    ]
  },
  "cf-30": {
    "question": "When do two servers fail together more often than expected?",
    "analogy": "A spare lamp helps when a bulb burns out. It cannot light the room when both lamps use the same failed power strip.",
    "theory": "Define availability as the probability that the service is usable at a randomly chosen instant. Suppose either replica can handle the full load and failover works. With independent unavailability q for each, both are unavailable with probability q². Subtract from one. If a shared dependency is required, first condition on it working and then multiply by its availability.",
    "table": [
      [
        "Replicas each 90% available given power",
        "Calculation",
        "Availability"
      ],
      [
        "One with perfect power",
        "1 − 0.1",
        "90%"
      ],
      [
        "Two independent given power",
        "1 − 0.1²",
        "99%"
      ],
      [
        "Two with 98% power availability",
        "0.98 × 0.99",
        "97.02%"
      ]
    ],
    "pitfall": "A service that needs both replicas healthy has different logic from one that needs either. Applying the parallel formula to required components overstates availability.",
    "experiment": "power = 0.98\nfor copies in (1, 2, 3):\n    print(round(100 * power * (1 - 0.1**copies), 3))",
    "expected": "88.2\n97.02\n97.902",
    "explanation": "Each added replica helps less. The shared dependency sets an upper bound of 98% in this model.",
    "review": [
      "Can you multiply failure probabilities if every replica shares a software defect?",
      "Only with a justified conditional model. A bad deployment may disable all copies at once, so analyze the shared event explicitly."
    ],
    "notes": [
      "Set one replica’s chance of being unavailable at the observation time.",
      "Compare different replica counts.",
      "Subtract the probability that all independent copies are unavailable."
    ]
  },
  "cf-31": {
    "question": "Why can a service with a fast median still frustrate users?",
    "analogy": "Line up receipts by waiting time. The person in the middle tells you about a typical wait. The people near the end reveal a different experience.",
    "theory": "For the nearest-rank convention, sort a nonempty sample of n observations from smallest to largest and choose rank ceil(p × n), with 0 < p ≤ 1. The ceiling rounds up so at least fraction p of the sample is at or below that value. Python lists begin at zero, so subtract one to obtain the index. Interpolating percentile definitions can produce different results, especially in small samples.",
    "table": [
      [
        "Sorted times 4, 5, 6, 7, 100 ms",
        "Rank",
        "Threshold"
      ],
      [
        "p50",
        "ceil(2.5) = 3",
        "6 ms"
      ],
      [
        "p80",
        "ceil(4) = 4",
        "7 ms"
      ],
      [
        "p95",
        "ceil(4.75) = 5",
        "100 ms"
      ]
    ],
    "pitfall": "A percentile computed from five requests is a fragile estimate of future behavior. Averaging several machines’ p95 values generally fails to recover the pooled p95. Combine observations or compatible histograms.",
    "experiment": "from math import ceil\ntimes = [4, 5, 6, 7, 100]\nprint(sum(times) / len(times), times[ceil(.95 * len(times)) - 1])",
    "expected": "24.4 100",
    "explanation": "One long wait raises the mean to 24.4 ms. In this sample the nearest-rank p95 is the maximum.",
    "review": [
      "If the slowest time doubles, which reported thresholds change?",
      "Only p95 changes in this example. The median and p80 select earlier positions."
    ],
    "notes": [
      "Import the operation that rounds upward.",
      "Sort the observed latencies before indexing.",
      "Express three percentiles as fractions.",
      "Convert each one-based rank to a Python index."
    ]
  },
  "cf-32": {
    "question": "How can a short request break its latency budget?",
    "analogy": "A single ticket counter can be idle, busy or facing a backlog. A customer’s waiting time depends on the customers who arrived earlier.",
    "theory": "Process requests by increasing arrival time, breaking ties in input order. For each job, take the later of its arrival and the previous finish. That is the earliest legal start. Add service to obtain completion. Subtract arrival to measure end-to-end latency. Waiting equals latency minus service. Here a violation means strictly greater than the specified budget.",
    "table": [
      [
        "Arrival and service",
        "Start and finish",
        "Latency"
      ],
      [
        "0 and 5",
        "0 to 5",
        "5"
      ],
      [
        "2 and 4",
        "5 to 9",
        "7"
      ],
      [
        "3 and 2",
        "9 to 11",
        "8"
      ],
      [
        "15 and 1",
        "15 to 16",
        "1"
      ]
    ],
    "pitfall": "Carrying the previous finish forward without checking arrival allows service before a request exists. Starting every job at arrival instead creates accidental parallelism. Both mistakes can hide budget violations.",
    "experiment": "free = 0\ndelays = []\nfor arrival, service in [(0,5),(2,4),(3,2),(15,1)]:\n    free = max(arrival, free) + service\n    delays.append(free - arrival)\nprint(delays, sum(t > 7 for t in delays))",
    "expected": "[5, 7, 8, 1] 1",
    "explanation": "The third request waits six units for two units of service. The fourth encounters an idle server and pays only its own service time.",
    "review": [
      "How does the result change if seven also counts as a violation?",
      "Two requests now fail. The distinction between greater than and at least matters when a measurement lands on the boundary."
    ],
    "notes": [
      "The server is initially available at time zero.",
      "Read arrival and service together in queue order.",
      "Advance availability to the new finish time.",
      "Print completion and total latency for the current request."
    ]
  }
});
