window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "ml-01-classical-ml-eval-shap",
    "title": "Production ML, Bias-Variance & SHAP",
    "goal": "Detect overfitting before trusting a prediction.",
    "refs": [
      11,
      37
    ],
    "intro": "A classifier learns from labeled examples. Training error measures familiar cases. Hold out unseen cases to estimate how often the learned rule transfers.",
    "mechanism": "High error on both sets can indicate bias from an overly simple rule. A strong training score and weak validation score suggest overfitting. Split before learning averages or scaling features.",
    "example": "for train,valid in [(0.70,0.69),(0.98,0.77),(0.91,0.86)]:\n    print(round(train-valid,2))",
    "trace": "The middle gap is 21 percentage points. The last model has the best validation score. A tiny gap alone would select the weakest model.",
    "advanced": "SHAP attributes a prediction relative to a baseline to features. Correlation and the choice of background affect the explanation. An attribution cannot establish that changing a feature will cause the outcome.",
    "task": "Return precision, the fraction of flagged examples that are correct, given true and false positive counts. Use zero if nothing is flagged.",
    "starter": "def precision(tp,fp):\n    pass",
    "hint": "Divide by all flagged examples.",
    "answer": "def precision(tp,fp):\n    return tp/(tp+fp) if tp+fp else 0",
    "tests": "abs(precision(3,1) - (0.75)) < 1e-6\nprecision(0,0) == 0\nprecision(7,0) == 1",
    "question": "Where should a scaler learn its mean during validation?",
    "options": [
      "On the training fold",
      "On all data",
      "On the validation fold"
    ],
    "why": "Held-out information can leak through preprocessing.",
    "stretch": "Choose a split for repeat customers. Explain what a random row split could reveal."
  },
  {
    "id": "dl-02-deep-learning-internals",
    "title": "Deep Learning Internals & PyTorch",
    "goal": "Trace a weight through one training step.",
    "refs": [
      11,
      46
    ],
    "intro": "A neuron multiplies an input by a weight and adds a bias. Training changes parameters so predictions approach targets.",
    "mechanism": "For prediction wx and squared error (wx−y)², the derivative with respect to w is 2x(wx−y). Subtract a small multiple of this slope. PyTorch autograd obtains slopes by tracing tensor operations.",
    "example": "w,x,y = 1,2,6\nfor _ in range(3):\n    error=w*x-y\n    print(w,error**2)\n    w-=0.1*2*x*error",
    "trace": "The first prediction is 2. The slope is −16, so the weight rises to 2.6. The next squared error drops from 16 to 0.64.",
    "advanced": "Layers compose derivatives via the chain rule. Repeated small factors can shrink gradients. Residual paths provide shorter routes for gradients. Gradients accumulate in PyTorch unless cleared, useful for deliberate microbatching.",
    "task": "Return the new scalar weight after one step on squared error with learning rate lr.",
    "starter": "def step(w,x,y,lr):\n    pass",
    "hint": "The input multiplies the error in the derivative.",
    "answer": "def step(w,x,y,lr):\n    return w-lr*2*x*(w*x-y)",
    "tests": "abs(step(1,2,6,0.1) - (2.6)) < 1e-6\nstep(4,0,2,0.1) == 4\nstep(3,1,1,0.5) == 1",
    "question": "If a loss depends on w only through the prediction w × x + b, what happens to its gradient with respect to w at x = 0?",
    "options": [
      "It vanishes",
      "It equals the target",
      "It doubles"
    ],
    "why": "The prediction is then independent of w.",
    "stretch": "Change the rate to 0.3 and explain the oscillation."
  },
  {
    "id": "cv-03-computer-vision-production",
    "title": "Modern Computer Vision & Real-Time CV",
    "goal": "Evaluate a detector under a frame deadline.",
    "refs": [
      11,
      13
    ],
    "intro": "An image is a grid of numbers. A classifier labels the image. A detector also predicts where an object appears, often with a rectangle and a score.",
    "mechanism": "Intersection over union compares shared area with total covered area. Count overlap once. Use consistent coordinates after resizing or padding.",
    "example": "a,b,shared=100,100,50\nprint(shared/(a+b-shared))\nprint(1000/30)",
    "trace": "Half of each box overlaps, yet the score is only one third. A 30 fps serial pipeline has about 33 ms per frame.",
    "advanced": "Non-maximum suppression removes lower-scoring overlapping detections. A strict overlap threshold can merge distinct objects in crowds. Measure precision and missed objects separately on busy scenes and track queue growth.",
    "task": "Return intersection over union from two areas and their intersection, using zero for an empty union.",
    "starter": "def iou(a,b,shared):\n    pass",
    "hint": "Subtract the shared area once.",
    "answer": "def iou(a,b,shared):\n    u=a+b-shared\n    return shared/u if u else 0",
    "tests": "iou(4,4,4) == 1\nabs(iou(3,3,2) - (0.5)) < 1e-6\niou(0,0,0) == 0",
    "question": "Which delay belongs in camera-to-screen latency?",
    "options": [
      "Capture, preprocessing, inference and display",
      "Only model execution",
      "Only resizing"
    ],
    "why": "Users experience every stage along the path.",
    "stretch": "Compare dropping old frames and buffering them when processing takes 50 ms."
  },
  {
    "id": "nlp-04-nlp-bert-ir",
    "title": "NLP, BERT & Information Retrieval",
    "goal": "Distinguish keyword matching from contextual ranking.",
    "refs": [
      11,
      38,
      47
    ],
    "intro": "Search starts with a query and a collection. A lexical index maps terms to documents. Matching exact identifiers is easy, while synonyms can share no words.",
    "mechanism": "A contextual encoder such as BERT produces token representations influenced by surrounding text. A cross-encoder reads query and document together to score each pair. First retrieve candidates cheaply.",
    "example": "query=set('bank loan'.split())\nfor doc in ['river bank','bank loan rates','credit terms']:\n    print(len(query.intersection(doc.split())))",
    "trace": "Overlap favors the second text. The first uses another sense of bank. The third may be relevant despite zero overlap.",
    "advanced": "A bi-encoder can precompute document vectors. Joint encoding instead allows token interactions for each pair at query time. Compare ranking gains against the cost of scoring more candidates.",
    "task": "Return reciprocal rank of the first relevant result in a list of booleans. Use 0 when absent.",
    "starter": "def rr(hits):\n    pass",
    "hint": "Start ranks at one.",
    "answer": "def rr(hits):\n    return next((1/i for i,v in enumerate(hits,1) if v),0)",
    "tests": "rr([]) == 0\nabs(rr([False,True]) - (0.5)) < 1e-6\nrr([True,True]) == 1",
    "question": "Can reranking recover a missing candidate?",
    "options": [
      "No, it only reorders its input",
      "Yes, by sorting twice",
      "Yes, by changing rank labels"
    ],
    "why": "Candidate recall bounds downstream retrieval.",
    "stretch": "Construct two meanings of “port” and a query that disambiguates them."
  },
  {
    "id": "ai-01-transformers-tokenization-attention",
    "title": "Transformers, BPE & Attention",
    "goal": "Follow tokens into attention weights.",
    "refs": [
      38,
      2
    ],
    "intro": "A token may be part of a word. Byte-pair encoding learns merges of frequent adjacent units. Each resulting token ID selects a vector, and position information helps distinguish order.",
    "mechanism": "Attention compares a query with keys. Softmax turns scores into weights summing to one. A weighted sum mixes value vectors. In causal generation, future positions are masked.",
    "example": "from math import exp\nscores=[0,1]\nweights=[exp(s)/sum(map(exp,scores)) for s in scores]\nprint(weights,sum(w*v for w,v in zip(weights,[2,6])))",
    "trace": "The second value receives roughly 73% of the weight. The mixture is near 4.92, between the two values.",
    "advanced": "Scaled dot-product attention divides scores by the square root of the key dimension to control their scale. Multiple heads learn separate projections. Caching keys and values saves recomputation during decoding but consumes memory per sequence.",
    "task": "Return the scalar mixture of equal-length values and already normalized weights.",
    "starter": "def mix(values,weights):\n    pass",
    "hint": "Multiply corresponding entries before summing.",
    "answer": "def mix(values,weights):\n    return sum(x*w for x,w in zip(values,weights))",
    "tests": "mix([2,6],[0.25,0.75]) == 5\nmix([9],[1]) == 9\nmix([2,3],[1,0]) == 2",
    "question": "Why mask later tokens during next-token training?",
    "options": [
      "They reveal future answers",
      "They have no positions",
      "It increases vocabulary size"
    ],
    "why": "Training should reflect what will be visible when generating.",
    "stretch": "Swap the scores and predict the new mixture."
  },
  {
    "id": "ai-02-prompting-structured-outputs",
    "title": "Prompting & Structured Outputs",
    "goal": "Validate model output before using it.",
    "refs": [
      1,
      11
    ],
    "intro": "A prompt gives instructions and context. A program consuming the reply needs a contract. For ticket routing, allow only known routes and define how to represent uncertainty.",
    "mechanism": "Parsing JSON checks syntax. Schema checks constrain fields and types. A separate rule must decide whether the proposed action is allowed.",
    "example": "import json\nitem=json.loads('{\"route\":\"billing\",\"priority\":\"2\"}')\nprint(item['priority'], type(item['priority']))",
    "trace": "The printed 2 looks numeric, but its type is str. Equality with integer 2 fails.",
    "advanced": "Constrained generation can reduce malformed replies. It cannot supply missing evidence. Provide an abstain option and evaluate how often valid responses route incorrectly before automating work.",
    "task": "Accept dictionaries with exactly one key route whose value is billing or support. Reject other types.",
    "starter": "def valid(item):\n    pass",
    "hint": "Check the container, keys and value in order.",
    "answer": "def valid(item):\n    return isinstance(item,dict) and set(item)=={'route'} and item['route'] in ('billing','support')",
    "tests": "valid({'route':'billing'}) == True\nvalid({'route':'other'}) == False\nvalid({'route':'support','x':1}) == False\nvalid([]) == False",
    "question": "What can a valid schema still contain?",
    "options": [
      "A factually wrong answer",
      "Malformed JSON after parsing",
      "A guaranteed correct route"
    ],
    "why": "Shape and factual accuracy need separate checks.",
    "stretch": "Design a fallback for an unknown category without silently escalating its privileges."
  },
  {
    "id": "ai-04-finetuning-lora-dpo",
    "title": "Fine-Tuning: LoRA, QLoRA & DPO",
    "goal": "Estimate the size of an adapter before training.",
    "refs": [
      11,
      53
    ],
    "intro": "Fine-tuning changes a model using examples. LoRA freezes an existing weight matrix and learns a change expressed through two smaller matrices.",
    "mechanism": "A layer with m outputs and n inputs has mn weights. A rank r update uses m by r and r by n factors. Ignoring bias, only r(m+n) values need training for that update.",
    "example": "m=n=1024\nr=8\nprint(m*n,r*(m+n))",
    "trace": "16,384 adapter parameters replace a full trainable block of 1,048,576. The frozen base still occupies memory.",
    "advanced": "QLoRA holds the frozen base in a low-precision representation. DPO addresses a different decision, using preferred and rejected responses to train relative preferences against a reference. An adapter can be trained with a preference objective.",
    "task": "Return the two-factor parameter count for one projection.",
    "starter": "def params(m,n,r):\n    pass",
    "hint": "Add both rectangular areas.",
    "answer": "def params(m,n,r):\n    return r*(m+n)",
    "tests": "params(4,8,2) == 24\nparams(10,10,1) == 20\nparams(1024,1024,8) == 16384",
    "question": "Which change increases adapter capacity and parameter count?",
    "options": [
      "Increasing rank",
      "Shortening a file name",
      "Changing batch order"
    ],
    "why": "A higher rank adds columns and rows to the factors.",
    "stretch": "Find a square matrix size and rank where the adapter saves no parameters."
  },
  {
    "id": "llm-exp-01-decoding-speculative",
    "title": "Decoding & Speculative Decoding",
    "goal": "Compare token selection with draft verification.",
    "refs": [
      2,
      54
    ],
    "intro": "A generator assigns a score to each next token. Greedy decoding takes the largest score. Sampling draws from a distribution. Temperature changes how concentrated that distribution is.",
    "mechanism": "A smaller draft model can propose several tokens. The target checks them together. For greedy decoding, keep the matching prefix and use the target choice at the first disagreement.",
    "example": "draft=['a','red','bus']\ntarget=['a','blue','car']\nfor a,b in zip(draft,target):\n    print(a,b)\n    if a!=b: break",
    "trace": "Only a is accepted from the draft. After blue, later predictions conditioned on red no longer apply.",
    "advanced": "Sampling requires a probability-aware acceptance and correction rule to preserve the target distribution. Comparing greedy tokens demonstrates prefix reuse only. Benchmark with real prompts and concurrency.",
    "task": "Return the number of matching leading items in two sequences, stopping at the shorter length.",
    "starter": "def prefix(a,b):\n    pass",
    "hint": "Stop at the first mismatch.",
    "answer": "def prefix(a,b):\n    for i,(x,y) in enumerate(zip(a,b)):\n        if x!=y: return i\n    return min(len(a),len(b))",
    "tests": "prefix('aba','aca') == 1\nprefix('abc','ab') == 2\nprefix('','x') == 0",
    "question": "When can speculation slow generation?",
    "options": [
      "Draft cost is high and matches are rare",
      "Every draft is free and accepted",
      "The prompt is spelled correctly"
    ],
    "why": "Verification gains must exceed proposal overhead.",
    "stretch": "Add a fourth token agreeing after a mismatch and explain why it cannot be counted."
  },
  {
    "id": "llm-exp-02-multimodal-vlms",
    "title": "Multimodal LLMs & VLMs",
    "goal": "Budget visual tokens alongside text.",
    "refs": [
      11,
      2
    ],
    "intro": "A vision-language model needs a representation of pixels it can combine with words. A vision encoder can divide an image into patches and project their features into the language model’s input space.",
    "mechanism": "In a simple grid model each patch contributes one token. Pad partial edges upward. Count image tokens before adding the question and reserving space for the answer.",
    "example": "for side in [224,448]:\n    print((side//16)**2)",
    "trace": "Doubling both dimensions produces four times as many patches, from 196 to 784.",
    "advanced": "Some models pool or resample features, so grid size need not equal billed tokens. A small crop may retain fine labels better than shrinking a whole chart. Evaluate visual evidence separately from fluent text.",
    "task": "Return the number of square patches of side p needed to cover a positive w by h image with edge padding.",
    "starter": "def patches(w,h,p):\n    pass",
    "hint": "Round each axis up separately using integer division.",
    "answer": "def patches(w,h,p):\n    return ((w+p-1)//p)*((h+p-1)//p)",
    "tests": "patches(16,16,16) == 1\npatches(17,17,16) == 4\npatches(32,8,16) == 2",
    "question": "What does a larger patch usually reduce at fixed resolution?",
    "options": [
      "Grid length",
      "Number of source pixels",
      "Text vocabulary"
    ],
    "why": "Each patch covers more area.",
    "stretch": "Design a test where swapping two chart labels changes the correct answer."
  },
  {
    "id": "llm-exp-03-benchmarks-hallucination",
    "title": "Benchmarks & Hallucination Control",
    "goal": "Measure both accuracy and willingness to answer.",
    "refs": [
      0,
      40
    ],
    "intro": "A benchmark pairs tasks with a scoring rule. A model can look accurate by declining hard cases. Count correct, incorrect and unanswered cases separately.",
    "mechanism": "Coverage divides attempted cases by all cases. Selective accuracy divides correct cases by attempts. Compare the pair at several confidence thresholds.",
    "example": "correct,wrong,skip=8,2,10\nprint(correct/(correct+wrong),(correct+wrong)/(correct+wrong+skip))",
    "trace": "80% accuracy among attempts covers only half the questions. Just 8 of 20 received correct answers.",
    "advanced": "A judge model can favor confident wording. Blind the order, inspect disagreements with human reviewers and report scores by topic. Keep a held-out set separate from examples used to adjust prompts.",
    "task": "Return coverage as a fraction for outcomes 'ok', 'wrong' or 'skip'. Use 0 for an empty set.",
    "starter": "def coverage(rows):\n    pass",
    "hint": "Both good and bad attempts count.",
    "answer": "def coverage(rows):\n    return sum(x!='skip' for x in rows)/len(rows) if rows else 0",
    "tests": "coverage([]) == 0\nabs(coverage(['ok','skip']) - (0.5)) < 1e-6\ncoverage(['wrong']) == 1",
    "question": "Which case checks appropriate abstention?",
    "options": [
      "A question whose evidence is missing",
      "A duplicate training answer",
      "A longer system prompt"
    ],
    "why": "The system must recognize when it lacks support.",
    "stretch": "Construct a system with perfect selective accuracy and 1% coverage."
  }
]);
