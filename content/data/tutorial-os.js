window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "os-01-processes-threads-scheduling",
    "title": "Processes, Threads & Scheduling",
    "goal": "Follow a program onto the CPU and measure how long it waits",
    "refs": [
      5,
      15
    ],
    "lab": "clock",
    "intro": "The operating system coordinates programs, memory and devices. The CPU is the processor that executes instructions. Open the same editor twice. The executable on disk describes the instructions. A process is one running instance with its own address space and resources. A thread is a stream of execution inside it. Threads in the same process share objects in memory, but each needs its own stack and saved position. A processor core can switch between runnable threads, so two tasks can make progress even with one core.",
    "mechanism": "When a thread requests data that has not arrived, it can block. The scheduler chooses a ready thread. The dispatcher restores its saved registers and instruction pointer. A timer can interrupt a long calculation and return it to the ready queue. Draw each job as intervals marked ready, running or blocked. Time spent waiting for a disk is different from time spent ready for a busy CPU.",
    "example": "jobs = [(\"A\",0,5),(\"B\",1,2),(\"C\",8,1)]\nclock = 0\nfor name,arrival,burst in jobs:\n    start = max(clock,arrival)\n    clock = start + burst\n    print(name, start, clock, start-arrival)",
    "trace": "In this first-come, first-served model A runs from 0 to 5. B arrives at 1, starts at 5 and finishes at 7. Its response delay is 4 and turnaround is 6. The processor is idle from 7 to 8. Removing max would let C start before it arrived. Increase A’s burst and see which later jobs suffer.",
    "advanced": "A short time slice can improve first response when a long job is ahead. Each switch also consumes time and can displace useful cached data. In a model with a full 4 ms slice and 0.2 ms of switching per turn, useful time is 4/4.2, about 95%. A real scheduler balances fairness and latency across cores and priorities. A teaching queue alone cannot predict a Linux trace.",
    "task": "Return (response, turnaround) for each pair of arrival and CPU duration in arrival order. Use one core, no preemption and no switching cost.",
    "starter": "def timings(jobs):\n    pass",
    "hint": "Keep a finish clock. Subtract arrival from the start for response and the finish for turnaround.",
    "answer": "def timings(jobs):\n    clock = 0\n    out = []\n    for arrival,burst in jobs:\n        start = max(clock,arrival)\n        clock = start + burst\n        out.append((start-arrival,clock-arrival))\n    return out",
    "tests": "timings([]) == []\ntimings([(0,5),(1,2),(8,1)]) == [(0,5),(4,6),(0,1)]\ntimings([(3,2),(3,1)]) == [(0,2),(2,3)]",
    "question": "A job starts immediately, runs for 2 ms, waits ready for 3 ms, then runs for 1 ms. What is its response time?",
    "options": [
      "0 ms",
      "3 ms",
      "6 ms"
    ],
    "why": "Response ends at the first dispatch. The later pause contributes to waiting and turnaround.",
    "stretch": "Reorder two simultaneous arrivals of lengths 8 and 1. Calculate mean waiting time for both orders. Then explain why choosing short jobs repeatedly can starve a long one."
  },
  {
    "id": "os-02-synchronization-deadlocks",
    "title": "Synchronization & Deadlocks",
    "goal": "Protect shared updates and detect a deadlock in a wait graph",
    "refs": [
      5,
      19,
      20
    ],
    "intro": "Two workers sell the last ticket. Both read a stock count of one, both issue a confirmation and both write zero. The final count looks legal but two buyers received the same seat. A race occurs when correctness depends on the order of concurrent operations. The invariant here is that every confirmed sale consumes one distinct seat. A deadlock is a different problem. Imagine A holds the printer and needs the scanner while B holds the scanner and needs the printer. Neither can finish and release its device.",
    "mechanism": "A mutex gives one worker at a time access to a critical section. Acquire it before checking availability, keep it through the reservation and release it even on failure. A semaphore instead counts permits for interchangeable capacity. A condition variable lets a worker sleep while a predicate is false. Recheck that predicate in a loop after waking because another worker may already have changed it.",
    "example": "stock = 1\nsnapshots = [stock,stock]\nsales = 0\nfor seen in snapshots:\n    if seen > 0:\n        stock = seen - 1\n        sales += 1\nprint(stock,sales)",
    "trace": "Both snapshots contain 1, so both checks pass. Replace the test with a check of current stock and decrement the current value inside the same serialized step. One sale remains. This trace selects a particular interleaving deliberately. Running threaded code until it fails would make the lesson nondeterministic.",
    "advanced": "A worker that holds lock A while waiting for B can block a second worker holding B and waiting for A. Mutual exclusion, holding while waiting, no forced release and a circular wait make deadlock possible. A global order breaks the circular wait. It does not guarantee fairness. Even with a fixed order, avoid holding a lock across an unpredictable network operation.",
    "task": "Model one outgoing wait per worker in a dictionary. Return True if following waits from start eventually repeats a worker. A missing key ends the path.",
    "starter": "def cycle(waits,start):\n    pass",
    "hint": "Remember workers on this path. Reaching one twice proves a cycle in this model.",
    "answer": "def cycle(waits,start):\n    seen = set()\n    while start in waits:\n        if start in seen:\n            return True\n        seen.add(start)\n        start = waits[start]\n    return False",
    "tests": "cycle({\"A\":\"B\",\"B\":\"A\"},\"A\") == True\ncycle({\"A\":\"B\"},\"A\") == False\ncycle({\"A\":\"B\",\"B\":\"C\",\"C\":\"B\"},\"A\") == True\ncycle({\"X\":\"X\"},\"A\") == False",
    "question": "Why is a lock around just the final stock write insufficient?",
    "options": [
      "Both decisions may already use stale data",
      "It automatically causes deadlock",
      "Writes cannot be serialized"
    ],
    "why": "The check and the state change together establish the invariant. Serializing stale decisions leaves the race intact.",
    "stretch": "Design a transfer between two accounts. Choose a stable order for both locks, handle equal account IDs and explain what should happen on insufficient funds."
  },
  {
    "id": "os-03-memory-virtual-memory",
    "title": "Memory & Virtual Memory",
    "goal": "Translate addresses and predict which page gets evicted",
    "refs": [
      5,
      21
    ],
    "lab": "cache",
    "intro": "RAM is short-term storage for instructions and data in use. An address identifies a byte. Each process addresses its own virtual memory. Divide that virtual space into equal pages and physical RAM into frames of the same size. A page table connects a virtual page to a frame and records permissions. Two programs can use the same virtual address for unrelated data because their mappings differ.",
    "mechanism": "Divide the address by page size. The quotient selects a virtual page, and the remainder selects a byte within it. With 16-byte pages, address 38 gives page 2 and offset 6. If page 2 maps to frame 7, the physical address is 7 × 16 + 6 = 118. A translation lookaside buffer (TLB) caches recent translations. A TLB miss can be resolved by a page-table lookup without reading storage.",
    "example": "table = {0:4, 2:7, 3:0}\nfor address in [38,16,49]:\n    page,offset = divmod(address,16)\n    if page in table:\n        print(address,table[page]*16+offset)\n    else:\n        print(address,\"check mapping\")",
    "trace": "Address 38 maps to 118. Page 1 is absent from this toy table. The OS must determine whether the access is valid. Address 49 maps to byte 1 because frame zero is valid. Checking the truth of table.get(page) would incorrectly reject it.",
    "advanced": "A page fault can allocate a zero-filled page, copy a shared page on a write, retrieve stored data or reject an invalid access. When the active set of pages exceeds available frames, repeated evictions can dominate useful work. Compare FIFO, which removes the oldest arrival, with least recently used (LRU), which updates recency on every hit. Exact LRU is a teaching model because tracking every access has a cost.",
    "task": "Count misses for an initially empty LRU cache of page numbers. Capacity is positive. A hit moves that page to the newest position.",
    "starter": "def faults(pages,capacity):\n    pass",
    "hint": "Store oldest first. Remove a hit before appending it again. On a full miss remove index zero.",
    "answer": "def faults(pages,capacity):\n    resident = []\n    misses = 0\n    for page in pages:\n        if page in resident:\n            resident.remove(page)\n        else:\n            misses += 1\n            if len(resident) == capacity:\n                resident.pop(0)\n        resident.append(page)\n    return misses",
    "tests": "faults([1,2,1,3,1],2) == 3\nfaults([],1) == 0\nfaults([0,0,1,0],1) == 3\nfaults([1,2,3,1],3) == 3",
    "question": "A translation misses in the TLB but a valid resident mapping exists. What is required?",
    "options": [
      "Look up the mapping and refill the translation cache",
      "Evict the oldest data page",
      "Read the page from disk"
    ],
    "why": "A missing cached translation does not imply missing physical data.",
    "stretch": "Trace [1, 2, 1, 3, 1] with two frames under FIFO and LRU. Explain which policy preserves page 1 and why."
  },
  {
    "id": "os-04-io-multiplexing-linux",
    "title": "I/O Multiplexing & Linux",
    "goal": "Handle many sockets without waiting on one slow sender",
    "refs": [
      5,
      30
    ],
    "intro": "A file descriptor is a small handle to an open resource. A blocking read can put the calling thread to sleep until data is available. That is convenient for one stream. With thousands of connections, a server can instead ask the operating system which handles are ready and do bounded work on each one.",
    "mechanism": "A readiness loop registers interest, waits, then attempts nonblocking operations. select and poll inspect the supplied sets of descriptors. Linux epoll keeps a registered interest set and reports ready events. Readiness only promises that an operation could make progress when reported. A receiver must still handle the case where no bytes are currently available.",
    "example": "buffers = {\"A\":\"\", \"B\":\"\"}\nfor key,chunk in [(\"A\",\"hel\"),(\"B\",\"ok;\"),(\"A\",\"lo;next\")]:\n    buffers[key] += chunk\n    while \";\" in buffers[key]:\n        msg,buffers[key] = buffers[key].split(\";\",1)\n        print(key,msg)\nprint(buffers)",
    "trace": "A’s first fragment has no delimiter, so it stays in A’s buffer. B finishes a complete message first. The next A fragment finishes hello and starts next. TCP delivers an ordered byte stream. One read can contain half a message or several messages. The protocol defines the boundary.",
    "advanced": "Level-triggered readiness can keep reporting a descriptor while data remains. With edge-triggered epoll, drain nonblocking input until it would block or explicitly arrange to resume draining. Waiting for another edge with unread data can stall a connection. Bound queued output and pause producers when consumers lag. An interface such as io_uring can report operation completions, which require tracking individual requests and partial results.",
    "task": "Split a list of text chunks on semicolons. Return (complete_messages, remainder). Preserve empty messages between consecutive separators.",
    "starter": "def frames(chunks):\n    pass",
    "hint": "Accumulate a tail, process all available separators and keep the last unfinished fragment.",
    "answer": "def frames(chunks):\n    out = []\n    tail = \"\"\n    for chunk in chunks:\n        parts = (tail+chunk).split(\";\")\n        out.extend(parts[:-1])\n        tail = parts[-1]\n    return out, tail",
    "tests": "frames([\"hel\",\"lo;a;b\"]) == ([\"hello\",\"a\"],\"b\")\nframes([\"a;;\"]) == ([\"a\",\"\"],\"\")\nframes([]) == ([],\"\")\nframes([\"xx\",\"y\"]) == ([],\"xxy\")",
    "question": "After a short read, why might a message still be incomplete?",
    "options": [
      "The byte stream does not preserve application message boundaries",
      "Every TCP read ends a message",
      "The file descriptor was renamed"
    ],
    "why": "The protocol needs a length, delimiter or other framing rule. Socket reads alone supply no message boundary.",
    "stretch": "Set an upper bound on unfinished messages. Decide how a server should handle a sender that never sends a delimiter, and how to avoid starving other connections."
  },
  {
    "id": "os-05-filesystems-storage",
    "title": "File Systems & Storage",
    "goal": "Follow a saved file from its name to durable storage",
    "refs": [
      5,
      22,
      31
    ],
    "lab": "transfer",
    "intro": "A path is a sequence of names. In a Unix-style filesystem a directory associates a name with an inode number. An inode records metadata and how to locate the file’s data. A process that opens the path receives a descriptor. The open file can remain usable after that particular name is removed.",
    "mechanism": "A hard link adds a directory entry for the same inode. A symbolic link stores a path to resolve later. If you rename the target, a symbolic link to the old path may stop resolving. A hard link still refers to the same inode. When all names disappear, an open descriptor may keep the data alive until the last reference is released.",
    "example": "names = {\"notes\":7,\"copy\":7}\ndata = {7:\"draft\"}\nhandle = names[\"notes\"]\ndel names[\"notes\"]\ndata[handle] = \"saved\"\nprint(data[names[\"copy\"]])",
    "trace": "The two names originally point to the same identifier. The handle retains that identifier after deleting notes. Updating through the handle therefore changes what copy sees. The dictionaries model naming and identity only. They do not simulate crash recovery.",
    "advanced": "A successful write may have updated only the page cache. For a local Linux filesystem supporting the required operations, a typical replacement sequence is to write a temporary file in the destination directory, flush user-space buffers, sync the file, rename it over the destination, then sync the containing directory. Atomic name replacement and durability are separate properties. Check failures at every step. Journaling protects selected filesystem changes and cannot replace application recovery logic.",
    "task": "Count distinct allocated data blocks for files listed as (inode, bytes). Ignore metadata and sparse files. Repeated inode numbers identify the same file. The block size is positive.",
    "starter": "def blocks(files,size):\n    pass",
    "hint": "Deduplicate by inode before rounding each byte length up to a block count.",
    "answer": "def blocks(files,size):\n    unique = dict(files)\n    return sum((n+size-1)//size for n in unique.values())",
    "tests": "blocks([(2,5),(2,5),(4,1)],4) == 3\nblocks([(9,0)],8) == 0\nblocks([(1,8),(2,8)],8) == 2\nblocks([],1) == 0",
    "question": "Why sync the parent directory after replacing a file?",
    "options": [
      "The mapping from name to inode also changed",
      "The CPU needs to clear every register",
      "A rename writes all pending user buffers"
    ],
    "why": "Syncing file data alone does not guarantee persistence of the new directory entry.",
    "stretch": "List possible visible states after a crash before the rename and after it. Distinguish what a running reader sees from what survives reboot."
  }
]);
