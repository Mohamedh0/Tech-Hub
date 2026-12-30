window.DataCourses = window.DataCourses || [];
window.DataCourses.push({
  "key": "language",
  "name": "NLP & LLMs",
  "icon": "Aa",
  "title": "NLP & LLMs",
  "summary": "Follow text from tokens and search features into a causal Transformer. Inspect attention, train on next-token targets and generate from a probability distribution.",
  "units": [
    {
      "title": "Text representation and retrieval",
      "level": "Beginner",
      "size": 4
    },
    {
      "title": "Transformer language models",
      "level": "Applied",
      "size": 4
    }
  ],
  "library": "scikit-learn & PyTorch",
  "docs": "https://huggingface.co/learn/llm-course/chapter1/1",
  "lessons": [
    {
      "id": "nlp-01",
      "title": "Text, tokens and vocabulary",
      "goal": "Convert a sentence into a sequence of IDs.",
      "intro": "Natural language processing starts with a choice of representation. A token is a unit the program recognizes. A vocabulary maps tokens to integer IDs. A word-level system may treat a whole word as one unit, while a language model may split it into smaller pieces.",
      "mechanism": "Here we lowercase text, split on whitespace and reserve zero for unknown words. This simple policy keeps punctuation attached. An ID is a lookup address. Two consecutive IDs need not describe related words.",
      "example": "vocab={'read':1,'books':2}\ntokens='Read more books'.lower().split()\nprint(tokens,[vocab.get(t,0) for t in tokens])",
      "trace": "Read becomes read. More has no entry and maps to zero. The sequence keeps its original order.",
      "task": "Lowercase and split text on whitespace. Return IDs using zero for unknown tokens.",
      "starter": "def encode(text,vocab):\n    pass",
      "hint": "Use get with a fallback for each token.",
      "answer": "def encode(text,vocab):\n    return [vocab.get(t,0) for t in text.lower().split()]",
      "tests": "encode('',{}) == []\nencode('Hi hi',{'hi':2}) == [2,2]\nencode('A new word',{'a':1,'word':3}) == [1,0,3]",
      "question": "Why can a larger ID fail to mean a stronger match?",
      "options": [
        "IDs name vocabulary entries",
        "IDs are probabilities",
        "IDs always encode word length"
      ],
      "why": "The numbering can be permuted if the lookup table is permuted with it.",
      "native": "from sklearn.feature_extraction.text import CountVectorizer\nv=CountVectorizer()\nx=v.fit_transform(['Read books','Read more books'])\nprint(v.get_feature_names_out(),x.toarray())\nprint(v.transform(['Read novels']).toarray())",
      "stretch": "Compare the ordered ID list with the count vector. What information does the count vector discard?"
    },
    {
      "id": "nlp-02",
      "title": "Subwords and context budgets",
      "goal": "Apply a learned merge rule and count positions.",
      "intro": "A word vocabulary struggles with unfamiliar spellings. Subword systems can reuse shorter pieces. Byte-pair encoding learns a sequence of adjacent-symbol merges from a corpus. At inference, the tokenizer applies the learned rules.",
      "mechanism": "Scan left to right for a selected pair and merge each non-overlapping occurrence. In this toy example each initial symbol is a character. Real tokenizers vary in their initial units, normalization and boundary handling.",
      "example": "pieces=list('banana')\nprint(pieces)\nprint(['b','an','an','a'])",
      "trace": "Merging a followed by n twice reduces six positions to four. The original characters are still recoverable.",
      "task": "Merge every non-overlapping occurrence of the ordered pair a,b in a list of strings. Preserve unmatched symbols.",
      "starter": "def merge(parts,a,b):\n    pass",
      "hint": "Advance by two on a match and by one otherwise.",
      "answer": "def merge(parts,a,b):\n    out=[]\n    i=0\n    while i<len(parts):\n        if parts[i:i+2]==[a,b]:\n            out.append(a+b)\n            i+=2\n        else:\n            out.append(parts[i])\n            i+=1\n    return out",
      "tests": "merge([],'a','b') == []\nmerge(list('banana'),'a','n') == ['b','an','an','a']\nmerge(list('aaa'),'a','a') == ['aa','a']",
      "question": "Why does a token budget differ from a word count?",
      "options": [
        "One word can use several pieces",
        "Every token is a sentence",
        "Spaces always cost zero"
      ],
      "why": "The tokenizer and exact input determine sequence length.",
      "native": "from collections import Counter\nwords=['low','low','lower','slow']\npairs=Counter((a,b) for word in words for a,b in zip(word,word[1:]))\nprint(pairs.most_common())\nprint([w.replace('lo','[lo]') for w in words])",
      "stretch": "Find the tied most frequent pairs. How could a tie-breaking rule change the first merge?"
    },
    {
      "id": "nlp-03",
      "title": "TF-IDF and document search",
      "goal": "Rank documents by the terms they share with a query.",
      "intro": "A bag of words counts terms but ignores order. Common terms may match nearly every document. Term frequency times inverse document frequency gives more weight to terms found in fewer documents.",
      "mechanism": "Use smoothed IDF = 1 + ln((1 + N)/(1 + df)). N counts documents and df counts documents containing the term at least once. Fit the vocabulary on the collection and transform queries with the same weights.",
      "example": "from math import log\nfor df in [1,2,4]: print(round(1+log(5/(1+df)),3))",
      "trace": "Across four documents, a term in only one gets about 1.916. A term present in every document gets 1.",
      "task": "Return how many token lists contain the requested term. Repeated occurrences in one document count once.",
      "starter": "def frequency(docs,term):\n    pass",
      "hint": "Check membership within each document.",
      "answer": "def frequency(docs,term):\n    return sum(term in d for d in docs)",
      "tests": "frequency([],'a') == 0\nfrequency([['x','x'],['b']],'x') == 1\nfrequency([['a'],['a','b']],'a') == 2",
      "question": "What increases IDF if the collection size stays fixed?",
      "options": [
        "Appearing in fewer documents",
        "Repeating in one document",
        "Changing the query order"
      ],
      "why": "Document frequency counts distinct documents with the term.",
      "native": "from sklearn.feature_extraction.text import TfidfVectorizer\nv=TfidfVectorizer()\ndocs=v.fit_transform(['red bike','blue bike','red apple'])\nquery=v.transform(['blue bike'])\nprint(v.get_feature_names_out())\nprint((docs@query.T).toarray().ravel())",
      "stretch": "Try the query bicycle. Why can a relevant document receive a zero lexical score?"
    },
    {
      "id": "nlp-04",
      "title": "Embeddings and cosine similarity",
      "goal": "Compare learned representations by direction.",
      "intro": "An embedding table maps each token ID to a vector of learned numbers. Training can bring words with similar uses closer together. A static lookup gives one vector per ID. A contextual model updates representations using nearby tokens.",
      "mechanism": "Cosine divides the dot product by both vector lengths. Parallel vectors score one, perpendicular vectors zero and opposite vectors negative one. The example uses hand-picked coordinates to show the geometry.",
      "example": "from math import hypot\nq=(1,0)\nfor x,y in [(3,0),(1,1),(0,2)]: print(x/hypot(x,y))",
      "trace": "The first vector points exactly along the query. The second scores about 0.707 and the third scores zero.",
      "task": "Return cosine similarity for two same-length nonzero vectors.",
      "starter": "def similarity(a,b):\n    pass",
      "hint": "Use math.hypot for length and zip for paired coordinates.",
      "answer": "def similarity(a,b):\n    from math import hypot\n    return sum(x*y for x,y in zip(a,b))/(hypot(*a)*hypot(*b))",
      "tests": "abs(similarity([1,0],[3,0]) - (1.0)) < 1e-6\nabs(similarity([1,1],[1,-1]) - (0.0)) < 1e-6\nabs(similarity([1,0],[1,1]) - (0.70710678)) < 1e-6",
      "question": "For a fixed nonzero query, how does doubling a nonzero document vector affect cosine similarity?",
      "options": [
        "Cosine with a fixed query stays the same",
        "Similarity doubles",
        "Its direction reverses"
      ],
      "why": "The scale cancels between numerator and denominator.",
      "native": "import torch\nfrom torch import nn\nweights=torch.tensor([[1.,0.],[3.,0.],[1.,1.],[0.,2.]])\nlookup=nn.Embedding.from_pretrained(weights)\nv=lookup(torch.arange(4))\nprint(torch.cosine_similarity(v[0:1],v,dim=1))",
      "stretch": "Explain why cosine alone cannot verify a factual claim in a retrieved document."
    },
    {
      "id": "nlp-05",
      "title": "Queries, keys and attention",
      "goal": "Trace a weighted mixture of values.",
      "intro": "Self-attention lets a token gather information from other positions. A query represents what the current position seeks. Each key affects the match score and its associated value carries information into the result.",
      "mechanism": "Compute dot products of queries and keys, divide by the square root of the key dimension, then apply softmax across available keys. Use these weights to sum the values. A Transformer typically learns different projections in several heads.",
      "example": "from math import exp\nscores=[0,1,0]\nw=[exp(s)/sum(map(exp,scores)) for s in scores]\nprint(w,sum(a*b for a,b in zip(w,[2,8,2])))",
      "trace": "The middle key receives about 57.6% of the weight. The output is roughly 5.46, between the smallest and largest values.",
      "task": "Given already normalized weights and scalar values, return the attention output.",
      "starter": "def attend(weights,values):\n    pass",
      "hint": "Multiply matching pairs and add.",
      "answer": "def attend(weights,values):\n    return sum(w*v for w,v in zip(weights,values))",
      "tests": "attend([1,0],[2,7]) == 2\nattend([0.25,0.75],[4,8]) == 7\nattend([0.5,0.5],[-3,3]) == 0",
      "question": "Which quantity is mixed into the final output?",
      "options": [
        "Values",
        "Vocabulary indices",
        "Sequence lengths"
      ],
      "why": "The query and keys determine the mixing coefficients.",
      "native": "import torch, math\nq=torch.tensor([[1.,0.]])\nk=torch.tensor([[0.,1.],[1.,0.],[0.,-1.]])\nv=torch.tensor([[2.],[8.],[2.]])\nw=torch.softmax(q@k.T/math.sqrt(2),dim=-1)\nprint(w,w@v)",
      "stretch": "Double the query. Does the larger score gap change the preferred key or only the concentration?"
    },
    {
      "id": "nlp-06",
      "title": "Causal masks and Transformer blocks",
      "goal": "Prevent a token from looking ahead.",
      "intro": "A decoder predicts what follows the visible prefix. During training many positions can be processed together. A causal mask stops a position from accessing future tokens, even when all positions are in memory.",
      "mechanism": "Token representations incorporate position information. Masked attention gathers context, a feed-forward network transforms each position, and residual connections and normalization support training. A final projection maps each position to vocabulary logits.",
      "example": "for i in range(4):\n    print([int(j<=i) for j in range(4)])",
      "trace": "Row zero can use only itself. Row two can use positions zero through two. The diagonal stays visible because the target is shifted forward.",
      "task": "Return the number of visible query-key pairs in a length n causal attention matrix including its diagonal.",
      "starter": "def visible(n):\n    pass",
      "hint": "Sum the counts 1 through n.",
      "answer": "def visible(n):\n    return n*(n+1)//2",
      "tests": "visible(0) == 0\nvisible(1) == 1\nvisible(4) == 10",
      "question": "Why hide later positions during training?",
      "options": [
        "They can reveal the target",
        "They contain only punctuation",
        "It changes the vocabulary"
      ],
      "why": "The model should work with the same information available at generation time.",
      "native": "import torch\nscores=torch.zeros(4,4)\nblocked=torch.ones(4,4,dtype=torch.bool).triu(1)\nweights=scores.masked_fill(blocked,float('-inf')).softmax(dim=-1)\nprint(weights)\nassert torch.all(weights[blocked]==0)",
      "stretch": "Compare masking before softmax with zeroing entries afterward. Which still sums to one without another normalization?"
    },
    {
      "id": "nlp-07",
      "title": "Next-token loss and perplexity",
      "goal": "Measure how much probability a model gives the correct continuation.",
      "intro": "Language modeling turns one sequence into many prediction tasks. For IDs [4,7,2,9], inputs [4,7,2] predict targets [7,2,9]. At each position we score the probability assigned to the true next token.",
      "mechanism": "Average the negative natural log of each true-token probability. Exponentiating that mean gives perplexity. Compare results on the same held-out text with the same tokenizer and masking policy. Lower perplexity alone does not establish factual correctness.",
      "example": "from math import log,exp\np=[0.5,0.25]\nloss=-sum(map(log,p))/len(p)\nprint(loss,exp(loss))",
      "trace": "The mean loss is about 1.04 and perplexity is about 2.83. A low-probability correct token increases the penalty.",
      "task": "Return perplexity for a nonempty list of strictly positive true-token probabilities.",
      "starter": "def perplexity(ps):\n    pass",
      "hint": "Exponentiate the mean negative logarithm.",
      "answer": "def perplexity(ps):\n    from math import exp,log\n    return exp(-sum(map(log,ps))/len(ps))",
      "tests": "abs(perplexity([1]) - (1.0)) < 1e-6\nabs(perplexity([0.5,0.5]) - (2.0)) < 1e-6\nabs(perplexity([0.5,0.25]) - (2.82842712)) < 1e-6",
      "question": "What should happen to padding in an ordinary next-token evaluation?",
      "options": [
        "Exclude it from the loss and count",
        "Score it as a correct word",
        "Duplicate it"
      ],
      "why": "Artificial padding should not contribute to the observed sequence score.",
      "native": "import torch\nimport torch.nn.functional as F\nlogits=torch.tensor([[2.,1.,0.],[0.,1.,2.]])\ntargets=torch.tensor([0,2])\nloss=F.cross_entropy(logits,targets)\nprint(loss.item(),loss.exp().item())",
      "stretch": "Change one target to the least likely class. How does the loss react?"
    },
    {
      "id": "nlp-08",
      "title": "Decoding and generation",
      "goal": "Control candidate selection without changing learned weights.",
      "intro": "A language model outputs a distribution for one next token. Greedy decoding takes the largest score. Sampling draws from a probability distribution, appends the chosen ID and repeats with the longer prefix.",
      "mechanism": "Temperature divides logits by a positive number before softmax. Top-k retains the highest k scores and renormalizes over them. Stop at an end token or a generation limit. These choices affect diversity and reproducibility.",
      "example": "from math import exp\nfor t in [.5,1,2]:\n    a=[exp((z-3)/t) for z in [3,2,1]]\n    print([round(x/sum(a),3) for x in a])",
      "trace": "The winner stays the same. Increasing temperature gives lower-scoring options more probability.",
      "task": "Return the indices of the k highest scores in descending order. Break ties by earlier index. Use 0 ≤ k ≤ length.",
      "starter": "def top_indices(scores,k):\n    pass",
      "hint": "Sort indices by descending score. Python sorting is stable.",
      "answer": "def top_indices(scores,k):\n    return sorted(range(len(scores)),key=lambda i:-scores[i])[:k]",
      "tests": "top_indices([1,4,3],2) == [1,2]\ntop_indices([2,2,2],2) == [0,1]\ntop_indices([7],0) == []",
      "question": "What does top-k equal to one do with a unique maximum?",
      "options": [
        "Always selects the highest logit",
        "Chooses uniformly from the vocabulary",
        "Retrains the output layer"
      ],
      "why": "Only one candidate remains after filtering.",
      "native": "import torch\nscores=torch.tensor([3.,2.,1.,0.])\nvalues,ids=scores.topk(2)\np=(values/.8).softmax(dim=0)\nrng=torch.Generator().manual_seed(7)\nprint(ids,p,ids[torch.multinomial(p,8,replacement=True,generator=rng)])",
      "stretch": "Compare the same prompt under two random seeds. Which settings make the next token deterministic?"
    }
  ],
  "packages": "scikit-learn and PyTorch"
});
