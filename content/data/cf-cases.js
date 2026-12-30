window.FoundationCases = Object.assign(window.FoundationCases || {}, {
  "cf-01": {
    "title": "When a checkout retries",
    "lesson": "The receipt is saved, but the display goes blank before the cashier sees confirmation. Pressing Save again might record two sales. Assign a sale number before the first attempt and let the store recognize a repeat of that number. A second attempt can then return the recorded receipt. This property, called idempotence, concerns the effect of repeating an operation.",
    "question": "How can two identical baskets still be separate sales?",
    "answer": "A sale identifier belongs to one transaction. Two customers each buying the same three items receive different identifiers. Comparing just the totals would incorrectly merge them."
  },
  "cf-02": {
    "title": "Packing flags into a status byte",
    "lesson": "Eight binary switches can record 256 combinations. If a device uses the first four bits for a floor and the remaining four as independent flags, it still has 256 patterns. Suppose only ten floors are allowed. For each valid floor all sixteen flag combinations work, giving 160 valid patterns. A decoder should specify how to handle the other 96.",
    "question": "How many binary digits does a lift controller need to distinguish ten floors?",
    "answer": "Ten floors times 32 flag states requires 320 distinct codes. Even a clever reassignment cannot fit those states into eight bits. Nine bits suffice."
  },
  "cf-03": {
    "title": "Reading a stream in chunks",
    "lesson": "A sensor sends 101 followed by 011. The first chunk has value five. Appending three positions shifts every existing place value by a factor of eight. The second chunk has value three, giving 5 × 8 + 3 = 43. The zero at the start of 011 still consumes a position. Discarding that width information changes how the pieces join.",
    "question": "How can you split 43 back into the same chunks?",
    "answer": "Divide by eight. The quotient five is the upper chunk. Write the remainder three as 011 to recover all three lower positions."
  },
  "cf-04": {
    "title": "Reading bytes in the correct order",
    "lesson": "A device reports two bytes, 12 and 34 in hexadecimal. If the first byte carries the high part, the value is 18 × 256 + 52 = 4660. If it carries the low part, the value is 52 × 256 + 18 = 13330. These conventions are called big endian and little endian. The device format determines which interpretation is valid.",
    "question": "Does little endian reverse every digit?",
    "answer": "No. It changes the order of bytes in this integer. The two digits inside each byte stay together. A text color already specifies its own channel order."
  },
  "cf-05": {
    "title": "Estimating a transfer deadline",
    "lesson": "Suppose a camera uploads 12 decimal MB in ten seconds. That requires an average payload rate of 96 million bits divided by ten, or 9.6 Mb/s. If only 80% of the line rate carries application data, solve 0.8 × rate = 9.6. The line must sustain at least 12 Mb/s under those assumptions. A separate setup delay would reduce the time left for transfer.",
    "question": "What if two seconds are spent connecting?",
    "answer": "Eight seconds remain, so payload must arrive at 12 Mb/s. Divide by 0.8 to get a required line rate of 15 Mb/s."
  },
  "cf-06": {
    "title": "Splitting a message across packets",
    "lesson": "The UTF-8 representation of 猫 consists of three bytes, E7 8C AB in hexadecimal. A read might return E7 8C and leave AB for the next read. Those first two bytes are an incomplete sequence. An incremental decoder holds them until more arrive. At the end of the stream it must distinguish an unfinished sequence from a complete character.",
    "question": "Is normalizing the text enough to repair the missing final byte?",
    "answer": "No. Decoding needs the byte sequence first. Normalization works on decoded Unicode and cannot infer which continuation byte the sender intended."
  },
  "cf-07": {
    "title": "Many tiny files",
    "lesson": "A directory contains 1,000 one-byte files. With one dedicated 4,096-byte data block per file and no inline storage, their payload totals 1,000 bytes while allocated data occupies 4,096,000 bytes. Concatenating the payloads would fit in a single block but would require an index or a way to recover record boundaries. Actual filesystems can use different allocation policies.",
    "question": "Why can two tools report different disk usage for the same folder?",
    "answer": "One may add logical lengths while another counts allocated blocks. Metadata, shared blocks and sparse regions can further change the comparison."
  },
  "cf-08": {
    "title": "Budgeting a video stream",
    "lesson": "A 640 by 480 frame with three eight-bit color channels has 307,200 pixels. At three bytes each, one tightly packed frame needs 921,600 bytes. Processing thirty such frames per second moves 27,648,000 bytes every second for one pass. Reading and writing a full frame once each doubles the basic traffic estimate. A compressed stream can still expand to these buffers when decoded.",
    "question": "How much space does a second frame buffer add?",
    "answer": "Another 921,600 bytes before alignment or metadata. Double buffering lets one frame be displayed while another is prepared."
  },
  "cf-09": {
    "title": "Building a full adder",
    "lesson": "First add bits A and B with a half adder. Its low bit is A XOR B and its carry is A AND B. Add the incoming carry to that low bit using a second half adder. Either stage can create an outgoing carry, so combine their carries with OR. For A = 1, B = 0 and carry-in = 1, the first stage yields one and the second generates a carry.",
    "question": "How do you check a full adder exhaustively?",
    "answer": "Try all eight input triples. For each, verify that twice the outgoing carry plus the low bit equals the arithmetic sum of all three inputs."
  },
  "cf-10": {
    "title": "Widening a signed field",
    "lesson": "The eight-bit pattern 11111010 means −6 in two’s complement. Copy the sign bit into the new upper positions when widening to sixteen bits. The result 11111111 11111010 has unsigned value 65530. Subtract 65536 to recover −6. Filling those upper positions with zero instead produces positive 250. Decide whether the source is signed before changing its width.",
    "question": "Can 255 be stored in a signed eight-bit field by masking?",
    "answer": "Masking leaves eight ones. Interpreting those bits as signed gives −1. Use a wider signed field if the mathematical value 255 must survive."
  },
  "cf-11": {
    "title": "Choosing a tolerance near zero",
    "lesson": "A reading expected to be zero comes back as 0.00000003. A relative tolerance of one percent compares the difference against one percent of the larger magnitude, which is far smaller than the difference itself. If the instrument resolves only millionths, an absolute tolerance of 0.000001 may make sense. Choose this threshold in the same units as the reading.",
    "question": "Should every calculation use the same absolute tolerance?",
    "answer": "No. A millionth of a meter and a millionth of a kilometer differ by a factor of a thousand. Changing units requires scaling the absolute threshold too."
  },
  "cf-12": {
    "title": "Counting executed instructions",
    "lesson": "A toy program loads 3 once, subtracts one, then branches back to the subtraction while the result is positive. A final store writes zero. The subtraction executes three times. The branch is also tested three times, including its final unsuccessful test. One load plus six loop instructions plus one store gives eight executed instructions from only four written instructions.",
    "question": "Would starting at zero skip the loop?",
    "answer": "With the test after the subtraction, the body runs once and writes −1 in this signed model. To skip the body for zero, check the condition before entering."
  },
  "cf-13": {
    "title": "Separating CPU and wall time",
    "lesson": "A job spends 40 ms computing and 60 ms waiting for storage, with no overlap. A processor twice as fast reduces computation to 20 ms. Waiting stays at 60 ms, giving 80 ms overall and a speedup of 100/80 = 1.25. If storage and computation overlap, draw their start and finish times before adding durations. Only delays on the critical path extend the finish time.",
    "question": "What is the best possible speedup from improving computation alone here?",
    "answer": "With the 60 ms wait unchanged, even negligible computation leaves 60 ms. The limiting speedup is 100/60, about 1.67."
  },
  "cf-14": {
    "title": "Recovering coordinates from an address",
    "lesson": "With base 1000, stride 20 and four-byte elements, an address of 1044 lies 44 bytes beyond the base. Divide by 20. The quotient two selects row two and the remainder four selects column one. Check the remainder before treating it as an element. In a four-column row only offsets zero through fifteen hold element data. Only offsets 0, 4, 8 and 12 start an element in this four-column row.",
    "question": "Does address 1036 start an element in the padded layout?",
    "answer": "Its row offset is sixteen, the first padding byte of row one. The same address would start row two, column one in the packed layout."
  },
  "cf-15": {
    "title": "Deciding whether a larger cache pays off",
    "lesson": "A small cache takes two units to check and misses on 10% of accesses. A larger cache takes three units and misses on 5%. With a 60-unit additional penalty the averages are 2 + 0.10 × 60 = 8 and 3 + 0.05 × 60 = 6. A better hit rate is valuable only in relation to the cost of checking and refilling.",
    "question": "What extra miss penalty makes these choices tie?",
    "answer": "Set 2 + 0.10p equal to 3 + 0.05p. The extra unit of lookup time is balanced when 0.05p = 1, so p = 20."
  },
  "cf-16": {
    "title": "Separating first visits from evictions",
    "lesson": "Replay 0, 2, 0, 2 from an empty two-slot direct-mapped cache. The first references to 0 and 2 are compulsory misses because neither block has been seen. Both map to slot zero. The last two misses are avoidable with two freely chosen slots, so they are conflict misses. Distinguishing the cause tells you whether changing placement could help.",
    "question": "Would three slots eliminate all four misses in this trace?",
    "answer": "Modulo three puts 0 and 2 in different slots. The first two misses remain, followed by two hits. No placement rule can remove a first demand fetch from an empty cache without prefetching."
  },
  "cf-17": {
    "title": "Accounting for shared pages",
    "lesson": "Two processes each report that 9 MiB is resident. Each count includes the same 6 MiB of read-only code. Adding resident sizes gives 18 MiB and counts those pages twice. Charge half the shared code to each process instead. Each receives 3 MiB of shared cost plus 3 MiB of private cost, producing a combined estimate of 12 MiB in this model.",
    "question": "What happens if one process exits?",
    "answer": "The surviving process still uses all the code. Only 3 MiB of private pages are released immediately under the assumptions here."
  },
  "cf-18": {
    "title": "Waiting after a first response",
    "lesson": "A runs from zero to two, waits while B runs from two to five and then runs again until seven. A arrived at zero. Its first response is immediate, its turnaround is seven and its CPU service totals four. With no blocking, the three remaining units are ready-queue waiting. Measuring only the first start would miss this entire delay.",
    "question": "How does a separate one-unit disk wait affect the calculation?",
    "answer": "If turnaround stays seven and CPU service stays four, only two units can be ready-queue waiting. Account for blocked time separately."
  },
  "cf-19": {
    "title": "A read that crosses a page boundary",
    "lesson": "A two-byte value starts at virtual address 31 in a system with eight-byte pages. The first byte lies at offset seven of page three. The second lies at offset zero of page four. With the two mappings in the experiment, their physical addresses are 63 and 8. Translating just the first byte and adding one would read from the wrong frame.",
    "question": "What if page four is absent?",
    "answer": "The second translation may trigger a page fault. The operating system must resolve it or report an invalid access, even though the first byte was mapped."
  },
  "cf-20": {
    "title": "Protecting a check and a change",
    "lesson": "One seat remains. Two buyers each inspect the count, see one and try to reserve it. Locking only the decrement still lets both buyers pass the earlier check. Put the availability test and reservation inside one critical section, with every buyer using the same lock. The second buyer then checks the updated count and receives a sold-out result.",
    "question": "Does a lock in one process protect a second independent server?",
    "answer": "Only if both share the same synchronization mechanism. A shared database can instead enforce the reservation through an atomic conditional update."
  },
  "cf-21": {
    "title": "Balancing batch size and delay",
    "lesson": "Ten records arrive one millisecond apart at times zero through nine. A batch sent when the tenth arrives saves nine setup operations. The first record waits nine milliseconds before transmission and the last waits zero. The mean wait to form the batch is 4.5 milliseconds. A timer can cap that delay by flushing a partial batch when traffic is light.",
    "question": "Why measure both throughput and response time?",
    "answer": "A batch can move more records per second while making early records wait longer. An interactive service needs a limit on acceptable waiting as well as a throughput target."
  },
  "cf-22": {
    "title": "Following a path one directory at a time",
    "lesson": "To read a known file inside a reports directory, a process needs search permission on every directory in the path and read permission on the file under ordinary mode checks. Read permission on a directory allows listing its names. Removing search permission can leave a name visible while preventing the process from opening that child through the path.",
    "question": "Can a read-only file still be removed?",
    "answer": "Often yes. Removal changes a directory entry, so write and search permission on the parent matter. Sticky directories, access controls and filesystem policy may impose additional restrictions."
  },
  "cf-23": {
    "title": "How long recovery takes",
    "lesson": "A worker can finish three tasks per tick. After a burst, six tasks are waiting and two new tasks arrive each tick. Only one slot per tick is available to drain the old backlog in net terms. The successive queue sizes are five, four, three, two, one and zero. Capacity must exceed continuing arrivals to shrink the queue.",
    "question": "What if new work arrives at exactly three per tick?",
    "answer": "The waiting count stays six. Individual jobs may still finish in arrival order while the backlog remains constant."
  },
  "cf-24": {
    "title": "Charging for a context switch",
    "lesson": "The two-unit schedule runs A, B, A, B, A. Charge one extra time unit each time the CPU changes jobs and nothing for the initial dispatch. Four changes add four units to eight units of service. B finishes after the first three changes, at time ten. A finishes at twelve. Short slices can improve first response while increasing the total overhead.",
    "question": "What does a five-unit quantum cost with the same switch rule?",
    "answer": "A runs once, then the CPU switches once to B. The total becomes nine units. B begins at six and finishes at nine."
  },
  "cf-25": {
    "title": "Adding a second link",
    "lesson": "A store-and-forward router waits for the whole packet. Suppose each link takes one millisecond to serialize and two to propagate, and the router adds no other delay. The packet reaches the router at three milliseconds. The router sends it over the second link and the final bit arrives at six milliseconds. The second packet starts on the first link at time one while the first is still propagating. It reaches the router at time four, just as the second link finishes transmitting the first packet.",
    "question": "When does a second back-to-back packet finish?",
    "answer": "It starts one millisecond later on the first link. With equal rates and no extra queueing it also finishes one millisecond later, at seven."
  },
  "cf-26": {
    "title": "Finding a subnet by hand",
    "lesson": "A /26 leaves six host bits, so blocks start every 64 addresses in the last octet. For 192.0.2.141, dividing 141 by 64 gives quotient two and remainder thirteen. The start is 2 × 64 = 128. The block ends immediately before 192, at 191. In an ordinary broadcast subnet the network and broadcast addresses leave 62 conventional host addresses.",
    "question": "Why avoid subtracting two from every block size?",
    "answer": "On a /31 point-to-point link both addresses can identify endpoints. A /32 identifies one address. Count the block first, then apply the rules for its use."
  },
  "cf-27": {
    "title": "Finding the critical path",
    "lesson": "Two independent resources take 80 ms and 50 ms to fetch after a 20 ms document request. If both start immediately after the document and do not compete, completion takes 20 + max(80, 50) = 100 ms. If the second URL is discovered only after the first resource arrives, the chain takes 150 ms. The difference comes entirely from dependencies.",
    "question": "Which request should you optimize first in the parallel case?",
    "answer": "Reducing the 80 ms branch saves time until it meets the 50 ms branch. Making only the shorter branch faster leaves completion unchanged."
  },
  "cf-28": {
    "title": "Throughput versus the first item",
    "lesson": "A three-stage line with durations two, five and three seconds takes ten seconds for one item. Ten items in sequence on one worker would take 100 seconds. Dedicated stages that can overlap finish ten in 10 + 9 × 5 = 55 seconds. The first item receives no latency benefit. Later items benefit from work already in progress at other stages.",
    "question": "How many items finish by time 31 in this model?",
    "answer": "Completions occur at 10, 15, 20, 25 and 30. Five are ready. A sixth is still in the line."
  },
  "cf-29": {
    "title": "Deciding when to stop adding workers",
    "lesson": "Add one second of coordination for each worker beyond the first. Going from four to eight workers reduces the parallel section from twenty to ten seconds while overhead increases from three to seven. The net saving is six. Going from eight to sixteen saves only five seconds of parallel work and adds eight seconds of overhead. The larger pool takes three seconds longer.",
    "question": "Is eight necessarily the best integer worker count?",
    "answer": "No. Testing nine gives 20 + 80/9 + 8, about 36.89 seconds, slightly faster than eight. Comparing powers of two can miss a better intermediate count."
  },
  "cf-30": {
    "title": "Trading more copies for independent infrastructure",
    "lesson": "Suppose two replicas share power that works 98% of the time. Given power, each independently works 90% of the time. Adding a third replica lifts availability from 97.02% to 97.902%. The improvement is 0.882 percentage points. Even infinitely many such replicas cannot serve during the 2% power outage. A separate power domain targets a different cause of failure.",
    "question": "What if the two original replicas instead have independent power and independent hardware?",
    "answer": "Each path works with probability 0.98 × 0.9 = 0.882. Under full independence at least one works with probability 1 − 0.118² = 0.986076."
  },
  "cf-31": {
    "title": "Why percentiles do not average",
    "lesson": "One region serves 100 requests in ten milliseconds each. A second serves one request in 500 milliseconds. Their individual p95 values are ten and 500. Averaging gives 255, but the pooled sample contains 101 observations. Its nearest-rank p95 is observation 96, still ten milliseconds. Pool observations or merge compatible distributions before computing a global percentile.",
    "question": "Does a low global p95 prove both regions are healthy?",
    "answer": "No. A small region can be entirely slow and barely affect the aggregate. Report regional distributions as well as the combined result."
  },
  "cf-32": {
    "title": "Separating queue delay from service",
    "lesson": "The third request arrives at time three and starts at nine. It waits six units before its two units of work. To meet a seven-unit latency budget without changing service, it must start by eight. Saving one unit on either earlier job can achieve this if the server stays busy. Speeding the final request at time fifteen cannot affect this earlier delay.",
    "question": "What if the first job takes four units instead of five?",
    "answer": "The second now finishes at eight. The third finishes at ten, exactly seven units after arrival. Under a strictly greater-than-seven rule it passes."
  }
});
