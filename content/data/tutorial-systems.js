window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "mlops-01-tracking-registry-dvc",
    "title": "MLflow, DVC & Model Registry",
    "goal": "Reconstruct the inputs behind a deployed model.",
    "refs": [
      51,
      11,
      65
    ],
    "intro": "A training run produces metrics and files. A registry names model versions so a service can select one. The data and code behind that file also need stable identities.",
    "mechanism": "Record the source revision, versioned dataset, environment and parameters with the run. DVC can track a data revision while MLflow associates a model version with run information.",
    "example": "versions={1:'run-A',2:'run-B'}\nalias={'live':2}\nprint(versions[alias['live']])\nalias['live']=1\nprint(versions[alias['live']])",
    "trace": "The alias changes from run B to run A without editing either run.",
    "advanced": "Pinning inputs improves reproducibility. Some kernels still introduce numerical variation. Compare reruns within a stated tolerance and retain the original artifact for rollback.",
    "task": "Return the run for an alias using mappings alias to version and version to run, or None for missing links.",
    "starter": "def resolve(aliases,versions,name):\n    pass",
    "hint": "Check both lookups.",
    "answer": "def resolve(aliases,versions,name):\n    return versions.get(aliases[name]) if name in aliases else None",
    "tests": "resolve({'prod':1},{1:'A'},'prod') == 'A'\nresolve({},{},'a') == None\nresolve({'x':2},{},'x') == None",
    "question": "Which value best identifies what served yesterday?",
    "options": [
      "The resolved version logged yesterday",
      "Today’s live alias",
      "A mutable filename"
    ],
    "why": "The alias may have moved since then.",
    "stretch": "List the additional records needed if preprocessing is a separate service."
  },
  {
    "id": "mlops-02-docker-kubernetes-gpu",
    "title": "Docker & Kubernetes for AI",
    "goal": "Plan GPU capacity during a rolling update.",
    "refs": [
      48,
      2
    ],
    "intro": "A container image packages an application with its user-space dependencies. Kubernetes schedules pods onto suitable nodes. A GPU workload also depends on device support on the host.",
    "mechanism": "A deployment may start replacements before retiring old replicas. Each new replica must load its model before readiness allows traffic. Count peak device requests during the overlap.",
    "example": "replicas,surge,gpus=4,1,2\nprint(replicas*gpus,(replicas+surge)*gpus)",
    "trace": "Eight devices cover steady state. One extra replica raises nominal demand to ten.",
    "advanced": "Aggregate device count misses fragmentation. Four nodes with one free GPU each cannot satisfy a two-GPU pod on one node. Terminating pods may also hold resources during shutdown.",
    "task": "Return whether available devices cover all replicas plus surge at a fixed number per pod, ignoring placement.",
    "starter": "def fits(replicas,surge,per,available):\n    pass",
    "hint": "Multiply the peak pod count by per.",
    "answer": "def fits(replicas,surge,per,available):\n    return (replicas+surge)*per<=available",
    "tests": "fits(4,1,2,9) == False\nfits(3,1,2,8) == True\nfits(2,0,1,2) == True",
    "question": "Why delay readiness after process start?",
    "options": [
      "The model may still be loading",
      "To change the image tag",
      "To reduce model size"
    ],
    "why": "Accepting traffic before initialization can cause errors.",
    "stretch": "Draw a rollout with no spare GPUs and one allowed unavailable replica."
  },
  {
    "id": "mlops-03-monitoring-drift-otel",
    "title": "Monitoring, Drift & OTel",
    "goal": "Distinguish a distribution shift from a service failure.",
    "refs": [
      37,
      66
    ],
    "intro": "Metrics summarize behavior over time. A trace follows one request through spans. Logs describe individual events. A model can answer quickly while its incoming data changes.",
    "mechanism": "Compare a recent feature histogram to a reference. For normalized bins, half the sum of absolute differences gives total variation distance.",
    "example": "a=[0.8,0.2]\nb=[0.5,0.5]\nprint(sum(abs(x-y) for x,y in zip(a,b))/2)",
    "trace": "A 0.3 share moved between categories. This statistic alone says nothing about correctness.",
    "advanced": "Delayed labels complicate monitoring. Track data validity, distribution, service health and eventual prediction quality separately. Compare matching day-of-week windows to avoid seasonal alarms.",
    "task": "Compute total variation distance for two equal-length probability vectors.",
    "starter": "def tv(p,q):\n    pass",
    "hint": "Pair corresponding bins and divide the absolute difference sum by two.",
    "answer": "def tv(p,q):\n    return sum(abs(x-y) for x,y in zip(p,q))/2",
    "tests": "abs(tv([1,0],[0,1]) - (1.0)) < 1e-6\nabs(tv([1],[1]) - (0.0)) < 1e-6\nabs(tv([0.5,0.5],[0.25,0.75]) - (0.25)) < 1e-6",
    "question": "What directly checks a suspected accuracy drop?",
    "options": [
      "Fresh labeled outcomes",
      "A higher request count",
      "Faster traces"
    ],
    "why": "A changed input mix may leave predictions accurate.",
    "stretch": "Create a shift in traffic mix that leaves within-group accuracy unchanged."
  },
  {
    "id": "mlops-04-distributed-training",
    "title": "Distributed Training (DDP / FSDP)",
    "goal": "Combine gradients from uneven worker batches.",
    "refs": [
      46,
      2
    ],
    "intro": "Training workers can process different examples at once. Data parallelism keeps a model replica on each worker and combines gradients before updating.",
    "mechanism": "If each worker reports a mean, multiplying by its sample count recovers a sum. Divide the total by the global count to give every example equal weight.",
    "example": "g=[(2,1),(6,3)]\nprint(sum(v for v,n in g)/2)\nprint(sum(v*n for v,n in g)/sum(n for v,n in g))",
    "trace": "The worker mean is 4. The sample mean is 5 because three examples contributed to the larger value.",
    "advanced": "Standard DDP gradient averaging needs care with unequal local counts. FSDP can shard parameters, gradients and optimizer state, saving memory while adding gather and synchronization costs.",
    "task": "Return the sample-weighted mean of (gradient,count) pairs or None when the total count is zero.",
    "starter": "def combine(rows):\n    pass",
    "hint": "Accumulate numerator and denominator separately.",
    "answer": "def combine(rows):\n    n=sum(c for g,c in rows)\n    return sum(g*c for g,c in rows)/n if n else None",
    "tests": "combine([]) == None\ncombine([(2,1),(6,3)]) == 5\ncombine([(3,2),(1,2)]) == 2",
    "question": "When does the plain mean of worker means always work?",
    "options": [
      "Equal positive batch sizes",
      "One empty worker",
      "Arbitrarily unequal batch sizes"
    ],
    "why": "Equal sizes give each example the same coefficient.",
    "stretch": "Predict which worker dictates step time when one data loader stalls."
  },
  {
    "id": "gpu-01-architecture-memory-hierarchy",
    "title": "GPU Architecture & Memory",
    "goal": "Estimate how much memory a GPU operation moves.",
    "refs": [
      52,
      2
    ],
    "intro": "A GPU runs many threads. Threads can keep private values in registers and cooperate through memory shared within a block. Device memory holds larger arrays.",
    "mechanism": "Adjacent threads reading adjacent values can coalesce requests. For vector addition each result needs two inputs and one output. Count logical traffic before comparing measured traffic.",
    "example": "n=1024\nprint(3*n*4,'bytes')",
    "trace": "Two float32 reads and one write use 12 bytes per element, or 12,288 bytes in total.",
    "advanced": "Tiling reuses data loaded into shared memory. Larger tiles can reduce repeated loads but consume more resources per block, limiting resident blocks. Measure both bandwidth and occupancy.",
    "task": "Return logical bytes for n elements, r reads and w writes per element, each value b bytes.",
    "starter": "def traffic(n,r,w,b):\n    pass",
    "hint": "Add reads and writes.",
    "answer": "def traffic(n,r,w,b):\n    return n*(r+w)*b",
    "tests": "traffic(10,2,1,4) == 120\ntraffic(0,2,1,4) == 0\ntraffic(5,1,1,2) == 20",
    "question": "Which pattern favors coalescing?",
    "options": [
      "Neighboring threads reading neighboring aligned words",
      "Random scattered addresses",
      "One distant page per thread"
    ],
    "why": "Adjacent requests can share memory transactions.",
    "stretch": "Count logical bytes if the output is read again by a second kernel."
  },
  {
    "id": "gpu-02-roofline-model",
    "title": "The Roofline Model",
    "goal": "Identify a bandwidth or compute limit.",
    "refs": [
      52,
      2
    ],
    "intro": "Arithmetic intensity counts operations per byte moved at a chosen memory boundary. A device has a compute limit and a memory transfer limit.",
    "mechanism": "Multiply bytes per second by operations per byte. Take the smaller of that throughput and peak compute. The intersection occurs at peak compute divided by bandwidth.",
    "example": "for intensity in [2,10,20]:\n    print(min(1000,100*intensity),'GFLOP/s')",
    "trace": "With 100 GB/s and 1000 GFLOP/s, intensity 2 caps performance at 200. At 10 the ceilings meet.",
    "advanced": "The roof is an upper bound. Dependencies, launch overhead and insufficient parallelism can keep measured performance far below it. Match precision and memory level to the kernel being studied.",
    "task": "Return the ideal throughput bound given peak operations per second, bandwidth in bytes per second and operations per byte.",
    "starter": "def roof(peak,bw,intensity):\n    pass",
    "hint": "Use compatible units before taking the minimum.",
    "answer": "def roof(peak,bw,intensity):\n    return min(peak,bw*intensity)",
    "tests": "roof(100,4,2) == 8\nroof(10,5,3) == 10\nroof(7,4,0) == 0",
    "question": "What raises the bandwidth ceiling for a fixed operation count?",
    "options": [
      "Reuse data to transfer fewer bytes",
      "Increase arithmetic peak alone",
      "Store extra intermediates"
    ],
    "why": "Reducing transfer volume raises arithmetic intensity.",
    "stretch": "Find the intensity needed to reach 80% of a 2 TFLOP/s peak at 100 GB/s."
  },
  {
    "id": "gpu-03-kernel-opt-flashattention-quant",
    "title": "Fusion, FlashAttention & Quantization",
    "goal": "Count the transfers avoided by kernel fusion.",
    "refs": [
      52,
      2
    ],
    "intro": "Two consecutive operations can write a temporary array and read it back. A fused kernel may keep each intermediate on chip until the next operation consumes it.",
    "mechanism": "For a single-use temporary, eliminating one write and one read removes twice its byte size from logical global traffic.",
    "example": "n=4096\nprint('separate',4*n*2)\nprint('fused',2*n*2)",
    "trace": "For two unary operations on 16-bit values, 32,768 logical bytes become 16,384.",
    "advanced": "FlashAttention tiles attention and maintains running normalization to avoid materializing a full score matrix in device memory. Quantization instead changes representation size and can introduce error and conversion overhead.",
    "task": "Return bytes saved by avoiding a write and read for each of k temporary arrays of n values each, b bytes per value.",
    "starter": "def saved(k,n,b):\n    pass",
    "hint": "Each temporary crosses the boundary twice.",
    "answer": "def saved(k,n,b):\n    return 2*k*n*b",
    "tests": "saved(1,4,2) == 16\nsaved(0,5,4) == 0\nsaved(2,10,1) == 40",
    "question": "What can make fusion slower?",
    "options": [
      "Higher register pressure causing spills",
      "A shorter variable name",
      "Fewer unused comments"
    ],
    "why": "Extra live values can force transfers to slower memory.",
    "stretch": "Compare halving element size with eliminating one temporary. State what each changes."
  },
  {
    "id": "gpu-04-serving-vllm-trt-cpp",
    "title": "vLLM, TensorRT, Triton & C++",
    "goal": "Separate prompt processing from token generation.",
    "refs": [
      13,
      49
    ],
    "intro": "A serving engine processes the prompt during prefill and generates subsequent tokens during decode. Time to first token captures the initial wait. Inter-token time captures the pace afterward.",
    "mechanism": "For n positive output tokens, count n−1 gaps after the first. Prefix caching can reuse matching prompt computation across requests when supported.",
    "example": "first,gap,n=300,20,6\nprint(first+(n-1)*gap)",
    "trace": "Six tokens take 400 ms. Reducing prefill by 100 ms would remove one quarter of total time.",
    "advanced": "Compare vLLM and TensorRT-LLM on identical prompts, hardware and precision. Distinguish a serving layer such as Triton Inference Server from kernel code. Profile C++ integration overhead separately from GPU execution.",
    "task": "Return total milliseconds from first-token delay, constant gap and positive token count.",
    "starter": "def latency(first,gap,n):\n    pass",
    "hint": "Exclude the first token from the gap count.",
    "answer": "def latency(first,gap,n):\n    return first+(n-1)*gap",
    "tests": "latency(100,20,1) == 100\nlatency(300,20,6) == 400\nlatency(5,0,10) == 5",
    "question": "Which workload benefits most directly from prefix reuse?",
    "options": [
      "Many requests with a long identical opening",
      "Unrelated prompts with long outputs",
      "A single short prompt"
    ],
    "why": "Reuse avoids recomputing matching prompt tokens.",
    "stretch": "Explain why high aggregate tokens per second may coexist with a long queue."
  },
  {
    "id": "mojo-01-systems-ownership",
    "title": "Mojo Systems, Ownership & SIMD",
    "goal": "Handle the remainder of a vectorized loop.",
    "refs": [
      2,
      52,
      64
    ],
    "intro": "A scalar loop handles one value at a time. SIMD applies an operation to several lanes at once. A buffer also has a lifetime, so code must know who owns it and who can borrow it.",
    "mechanism": "Process complete groups of width w. Handle remaining entries with a scalar tail or masked operation. The Python example models indexing only.",
    "example": "data=list(range(10))\nfor i in range(0,len(data),4):\n    print(data[i:i+4])",
    "trace": "Two full groups and a tail of two appear. A native full-width load at the final offset could exceed the valid buffer.",
    "advanced": "In Mojo, ownership and borrowing help express when a buffer can be consumed or temporarily accessed. Keep mutable access unambiguous when vectorizing. Alignment, aliasing and memory bandwidth can limit gains.",
    "task": "Return (complete groups, leftover values) for n elements and positive width.",
    "starter": "def split(n,width):\n    pass",
    "hint": "Use quotient and remainder.",
    "answer": "def split(n,width):\n    return divmod(n,width)",
    "tests": "split(10,4) == (2,2)\nsplit(8,4) == (2,0)\nsplit(0,8) == (0,0)",
    "question": "Which input exercises the tail path for width eight?",
    "options": [
      "Nine values",
      "Sixteen values",
      "Eight values"
    ],
    "why": "Nine leaves one value after the first vector.",
    "stretch": "Design correctness tests at width minus one, width and width plus one."
  }
]);
