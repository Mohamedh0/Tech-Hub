// Rich, self-contained tutorial articles for NLP & LLMs lessons.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "nlp-00": `
## How Can a Computer Compare Sentences? — Complete Guide

Humans instantly recognize that *"The train was delayed"* and *"The rail service arrived late"* mean almost the same thing, even though they share almost no words. Computers, however, only see sequences of character codes—so **sentence comparison** requires converting text into **numeric representations** where similarity can be measured mathematically.

> [!NOTE]
> Every NLP similarity method sits on a spectrum from **surface lexical overlap** (counting shared characters or words) to **semantic vector similarity** (comparing learned dense embeddings that capture meaning even without shared words).

---

### 1. Four Levels of Sentence Comparison

| Level | Representation | Similarity Formula | Catches Synonyms? | Speed |
| --- | --- | --- | --- | --- |
| Exact comparison or edit distance | Characters | Equality or minimum edit count | No | Standard edit-distance dynamic programming takes \`O(mn)\` time for lengths m and n |
| Jaccard | Unique word sets | Intersection size divided by union size | No | Fast for small sets |
| Bag of words or TF-IDF | Sparse vectors | Dot product divided by both lengths | No | Depends on nonzero entries |
| Dense embeddings | Learned vectors | Compare using a metric supported by the encoder | Sometimes | Indexing can amortize encoding costs |

- **Lexical similarity** checks whether two sentences use the *same words*.
- **Semantic similarity** checks whether two sentences express the *same idea*.

---

### 2. Core Pitfalls of Naive Text Comparison

| Pitfall | Example Pair | What Naive Word Overlap Says | Reality |
| --- | --- | --- | --- |
| **Synonyms** | *"buy a car"* vs. *"purchase an automobile"* | \`0.00\` (zero shared words!) | Almost identical meaning |
| **Word Order / Negation** | *"dog bites man"* vs. *"man bites dog"* | \`1.00\` (identical word sets!) | Opposite meaning |
| Common words | “the cat is on the mat” and “the dog is in the car” | Two shared terms out of eight distinct terms give Jaccard 0.25 | Shared function words add overlap |
| **Casing & Punctuation** | *"Python!"* vs. *"python"* | \`0.00\` without normalization | Identical word |

---

### 3. Worked Calculation: Jaccard vs. Bag-of-Words Cosine

Compare three short sentences after lowercasing:
- **S1:** \`"cats sleep on mats"\` → \`{cats, sleep, on, mats}\`
- **S2:** \`"cats rest on mats"\` → \`{cats, rest, on, mats}\`
- **S3:** \`"felines nap on rugs"\` → \`{felines, nap, on, rugs}\`

| Pair | Shared words | Union size | Jaccard | Interpretation |
| --- | --- | --- | --- | --- |
| **S1 vs. S2** | \`{cats, on, mats}\` (3) | \`5\` | \`3 / 5 = 0.60\` | Very similar |
| **S1 vs. S3** | \`{on}\` (1) | \`7\` | \`1 / 7 = 0.14\` | **Very similar** (missed by lexical overlap!) |

For count-vector cosine, all three vectors have length \`√4 = 2\` because the four terms in each sentence are distinct. S1 and S2 share three terms, giving \`3/4 = 0.75\`. S1 and S3 share one, giving \`1/4 = 0.25\`. Synonym expansion or a trained encoder may help retrieve the paraphrase.

---

### 4. Choosing the Right Comparison Method

| Use Case | Recommended Baseline | Upgraded Production Approach |
| --- | --- | --- |
| Spellcheck / typo matching | Levenshtein edit distance | Phonetic + edit distance |
| Exact SKU or ID | Equality on the canonical identifier | Add a separate approximate search for typos |
| FAQ / semantic Q&A search | TF-IDF + cosine | Sentence-Transformer embeddings + reranker |
| Duplicate detection | MinHash / Jaccard on n-grams | Bi-encoder + cross-encoder verification |

---

### 5. Python comparison for English toy sentences

The tokenizer retains only ASCII letters and digits. Two empty sets receive Jaccard 1 by convention. Cosine is undefined for zero length, so this search example gives empty vectors score 0. Revisit both choices on multilingual input.

\`\`\`python
import re
from collections import Counter
import math

def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())

def jaccard(a, b):
    sa, sb = set(tokenize(a)), set(tokenize(b))
    return len(sa & sb) / len(sa | sb) if (sa or sb) else 1.0

def bow_cosine(a, b):
    ca, cb = Counter(tokenize(a)), Counter(tokenize(b))
    dot = sum(ca[w] * cb[w] for w in ca.keys() & cb.keys())
    na = math.sqrt(sum(v * v for v in ca.values()))
    nb = math.sqrt(sum(v * v for v in cb.values()))
    return dot / (na * nb) if na and nb else 0.0

s1 = "Cats sleep on mats."
s2 = "Cats rest on mats."
s3 = "Felines nap on rugs."

print(f"S1 vs S2 -> Jaccard: {jaccard(s1, s2):.2f} | BoW Cosine: {bow_cosine(s1, s2):.2f}")
print(f"S1 vs S3 -> Jaccard: {jaccard(s1, s3):.2f} | BoW Cosine: {bow_cosine(s1, s3):.2f}")
# Output:
# S1 vs S2 -> Jaccard: 0.60 | BoW Cosine: 0.75
# S1 vs S3 -> Jaccard: 0.14 | BoW Cosine: 0.25
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: comparing raw .split() tokens keeps punctuation & casing attached
a = set("Python!".split())    # {'Python!'}
b = set("python".split())     # {'python'}
print("Raw overlap:", len(a & b))  # 0  (false mismatch!)

# RIGHT: normalize case and strip punctuation consistently on BOTH inputs
import re
norm = lambda s: set(re.findall(r"[a-z0-9]+", s.lower()))
print("Normalized overlap:", len(norm("Python!") & norm("python")))  # 1
\`\`\`

> [!TIP]
> Always build a **lexical baseline** (Jaccard or TF-IDF) before deploying neural embeddings. Lexical search often beats pure embeddings on rare product codes, error messages, and proper nouns—which is why modern search combines both (**hybrid search**).

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Numeric Text Comparison | Limitations |
| --- | --- |
| Turns unstructured language into sortable, searchable scores | Simple word overlap is blind to synonyms, sarcasm, and negation |
| Scales to millions of documents with inverted or vector indexes | Similarity score is task-dependent ("opposite" words like *hot* and *cold* often share context!) |
| Forms the core of RAG, deduplication, and clustering | Cross-lingual comparison requires multilingual encoders |

**Real-world uses:** Plagiarism detection, customer support ticket deduplication, Retrieval-Augmented Generation (RAG), resume-to-job matching, and semantic search engines.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does Bag-of-Words fail on *"not good"* vs. *"good"*?
Bag-of-words retains “not” unless preprocessing removes it, but cannot express which word it modifies. These two sentences have count cosine \`1/√2\`. A bigram feature for “not good” or a contextual model can help.
:::

:::qa When is Jaccard similarity preferred over Cosine similarity?
Jaccard works on binary sets (presence/absence) and is ideal for fast near-duplicate web page detection (via MinHash) where word repetition counts matter less than shared shingles.
:::

:::qa Why do production search engines use Hybrid Search (BM25 + Embeddings)?
Keyword scoring can reward rare terms if the tokenizer preserves them. Embeddings may capture paraphrases. Compare the combined ranking with each method separately on labeled queries.
:::
`,

  "nlp-01": `
## Text, Tokens and Vocabulary — Complete Guide

A common language-model pipeline splits text into units called **tokens** and looks up each token’s integer ID in a **vocabulary**. An embedding layer can then select one row of learned values per ID.

> [!NOTE]
> A model never reads letters or words directly—it reads a sequence of integers like \`[101, 2023, 2003, 102]\`. How you define **tokens** determines vocabulary size, handling of unknown words, and sequence length.

---

### 1. Three Tokenization Granularities

| Strategy | Unit | Typical Vocab Size | Sequence Length | Handles Unknown Words (OOV)? |
| --- | --- | --- | --- | --- |
| **Word-Level** | Whole words (\`"running"\`) | Huge (\`100k–1M+\`) | Shortest | **No** (maps unseen words to \`<UNK>\`) |
| Character | Individual symbols | Depends on scripts covered | Often long | Unseen characters may still require a fallback |
| Subword | Whole words or smaller pieces | Model-specific | Varies | Unknowns are possible without complete symbol coverage or byte fallback |

#### Common special tokens and their roles

| Token | Role | Example Usage |
| --- | --- | --- |
| \`<PAD>\` | Fills shorter sequences in a batch to equal length | Ignored via \`attention_mask = 0\` |
| \`<UNK>\` | Placeholder for out-of-vocabulary tokens | Word-level models on typos/slang |
| \`<BOS>\` / \`<EOS>\` | Marks Beginning / End of Sequence | Tells an LLM when to stop generating |
| \`<MASK>\` | Replaces hidden tokens during MLM pretraining | BERT-style encoders |

---

### 2. Core Rules of Vocabulary & Encoding

| Rule | Why It Matters |
| --- | --- |
| **Fit vocabulary on TRAINING data only** | Building vocab from test data leaks test-set statistics |
| **Freeze ID mapping (\`token → id\`)** | Changing an ID shifts which embedding row the model looks up—breaking saved weights |
| **Apply identical normalization at train & inference** | Lowercasing during training but not inference turns capitalized words into \`<UNK>\` |
| **Check special IDs** | This toy vocabulary uses zero for padding. Read the actual padding ID from a pretrained tokenizer. |

---

### 3. Worked Calculation: Building a Vocabulary & Encoding a Batch

Corpus:
- Doc 1: \`"cats sleep"\`
- Doc 2: \`"dogs sleep well"\`
- Test query: \`"cats run"\`

**Step 1 — Vocabulary (special tokens first, then sorted training words):**
\`{ "<PAD>": 0, "<UNK>": 1, "cats": 2, "dogs": 3, "sleep": 4, "well": 5 }\` → \`|V| = 6\`.

**Step 2 — Encode & Pad to \`max_len = 3\`:**

| Input Text | Tokens | Raw IDs | Padded IDs (\`len=3\`) | Attention Mask |
| --- | --- | --- | --- | --- |
| \`"cats sleep"\` | \`["cats", "sleep"]\` | \`[2, 4]\` | \`[2, 4, 0]\` | \`[1, 1, 0]\` |
| \`"dogs sleep well"\` | \`["dogs", "sleep", "well"]\` | \`[3, 4, 5]\` | \`[3, 4, 5]\` | \`[1, 1, 1]\` |
| \`"cats run"\` (test) | \`["cats", "run"]\` | \`[2, 1]\` (\`run → <UNK>\`) | \`[2, 1, 0]\` | \`[1, 1, 0]\` |

The toy vocabulary cannot distinguish “run” from other unknown words by ID. Surrounding words can still provide clues.

---

### 4. Vocabulary Size vs. Embedding Memory

An embedding table of vocabulary size \`|V|\` and dimension \`d\` requires \`|V| × d\` parameters:

| Vocabulary Size \`\\|V\\|\` | Embedding Dim \`d\` | Parameters | FP16 Memory |
| --- | --- | --- | --- |
| \`10,000\` | \`256\` | \`2.56M\` | \`5.1 MB\` |
| \`50,257\` (GPT-2) | \`768\` | \`38.6M\` | \`77.2 MB\` |
| \`128,256\` (Llama 3) | \`4,096\` | \`525.3M\` | \`1.05 GB\` |

A larger vocabulary can shorten sequences but increases embedding storage at fixed dimension. The output projection may share weights with the input table. The memory column counts a single FP16 table.

---

### 5. Building a small English vocabulary

The regular expression keeps ASCII letters and digits only. Try an accented word or Arabic text to see why multilingual data needs a different tokenizer.

\`\`\`python
import re
from collections import Counter

class SimpleVocab:
    def __init__(self, min_freq=1):
        self.min_freq = min_freq
        self.stoi = {"<PAD>": 0, "<UNK>": 1}
        self.itos = {0: "<PAD>", 1: "<UNK>"}

    @staticmethod
    def tokenize(text):
        return re.findall(r"[a-z0-9]+", text.lower())

    def fit(self, texts):
        counts = Counter(tok for t in texts for tok in self.tokenize(t))
        for tok in sorted(counts):
            if counts[tok] >= self.min_freq and tok not in self.stoi:
                idx = len(self.stoi)
                self.stoi[tok] = idx
                self.itos[idx] = tok
        return self

    def encode(self, text, max_len=None):
        ids = [self.stoi.get(tok, 1) for tok in self.tokenize(text)]
        if max_len is not None:
            if max_len < 0:
                raise ValueError("max_len must be nonnegative")
            ids = ids[:max_len] + [0] * max(0, max_len - len(ids))
        return ids

vocab = SimpleVocab().fit(["Cats sleep.", "Dogs sleep well!"])
print("Vocab:", vocab.stoi)
print("Encode 'Cats sleep.':", vocab.encode("Cats sleep.", max_len=3))
print("Encode 'Cats run':   ", vocab.encode("Cats run", max_len=3))
# Output:
# Vocab: {'<PAD>': 0, '<UNK>': 1, 'cats': 2, 'dogs': 3, 'sleep': 4, 'well': 5}
# Encode 'Cats sleep.': [2, 4, 0]
# Encode 'Cats run':    [2, 1, 0]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: relying on Python set() order to assign token IDs!
# Python randomizes hash seeds per process, so set(["cats", "dogs"]) can give
# DIFFERENT IDs every time you restart your script!
# vocab = {w: i for i, w in enumerate(set(words))}  # NON-DETERMINISTIC!

# RIGHT: sort tokens deterministically (or by frequency descending, then alphabetically)
words = ["sleep", "cats", "dogs", "sleep"]
vocab = {w: i + 2 for i, w in enumerate(sorted(set(words)))}
print("Deterministic vocab:", vocab)  # {'cats': 2, 'dogs': 3, 'sleep': 4}
\`\`\`

> [!WARNING]
> Never build a vocabulary from an unsorted \`set\`. Always sort deterministically and save \`vocab.json\` alongside your model checkpoint so inference uses the exact same \`token → id\` mapping.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Discrete Tokenization | Limitations |
| --- | --- |
| Cleanly bridges arbitrary strings and integer tensor indices | Word-level vocabularies explode in size on morphologically rich languages |
| Special tokens enable batching, prompting, and stop-control | Naive whitespace splitting fails on Chinese, Japanese, Thai, and code |
| A fixed tokenizer gives repeatable IDs | Lowercasing, unknown symbols and truncation can prevent exact text reconstruction |

**Real-world uses:** Text classification preprocessing, search engine indexing, LLM prompt formatting (chat templates with \`<|user|>\` / \`<|assistant|>\`), and speech-to-text decoding.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the Out-of-Vocabulary (OOV) problem and how do modern LLMs solve it?
A word outside the vocabulary can map to an unknown ID. Subwords can often represent it as familiar pieces. Byte-level models with all 256 byte values can represent arbitrary UTF-8 sequences, but many subword vocabularies lack that fallback.
:::

:::qa Why do we need an \`attention_mask\` alongside padded token IDs?
An attention mask commonly marks real keys with 1 and padding with 0. Loss masking is a separate concern. For PyTorch token classification you can set padded labels to the loss function’s ignore index, commonly \`−100\`.
:::

:::qa Why is \`"don't"\` tricky for naive whitespace or regex tokenizers?
Splitting on punctuation turns \`"don't"\` into \`["don", "t"]\`, whereas keeping apostrophes keeps \`"don't"\` intact. Consistent rules (or learned subword tokenizers) prevent vocabulary fragmentation.
:::
`,

  "nlp-02": `
## Subwords and Context Budgets — Complete Guide

Many language models use **subword tokenization** such as BPE, WordPiece or Unigram. Common words can stay intact while other words split into pieces that need not have independent meanings. Some models use characters or bytes. Use the tokenizer and supported context length of the deployed model to estimate how much text fits.

> [!NOTE]
> English prose sometimes averages around four characters per token. Code, numbers, other languages and chat formatting can change this considerably. Count a representative sample with the actual tokenizer.

---

### 1. Subword Algorithms Compared

| Algorithm | How It Builds the Vocabulary | Representative Models |
| --- | --- | --- |
| **BPE (Byte-Pair Encoding)** | Starts with characters/bytes; greedily **merges** the most frequent adjacent pair repeatedly | GPT-2, GPT-4 (\`tiktoken\`), Llama 3, RoBERTa |
| WordPiece | A common reconstruction scores a pair by \`freq(AB)/(freq(A) × freq(B))\`. The original training implementation was not released. | BERT, DistilBERT |
| Unigram | Starts with many candidate pieces and prunes those whose removal changes the objective least | T5 and ALBERT use SentencePiece, a toolkit that also supports BPE |

#### Context Window Budget Equation
\`\`\`text
Total_Tokens = System_Prompt + Conversation_History + Retrieved_RAG_Chunks + User_Query + Reserved_Output
Constraint:    Total_Tokens <= Model_Context_Limit   (e.g. 8,192 / 32,768 / 128,000)
\`\`\`

---

### 2. Why Subword Fertility Matters

**Token fertility** is the average number of tokens needed to represent one word:
\`\`\`text
Fertility = Total_Tokens / Total_Words
\`\`\`

| Example input | What to count | Why estimates vary |
| --- | --- | --- |
| Prose | Tokens per word under a stated word-splitting rule | Common phrases may be stored compactly |
| Python, JSON and URLs | Tokens per snippet | Spaces and punctuation affect segmentation |
| Multilingual text | Tokens per representative sentence | Vocabulary coverage and word boundaries vary by language |
| \`98472103\` | Tokens for the digit string | Tokenizers group digits differently |

---

### 3. Worked Calculation: Byte-Pair Encoding (BPE) Merge Steps

Suppose our tiny training corpus has word frequencies:
\`"low": 5\`, \`"lower": 2\`, \`"newest": 6\`, \`"widest": 3\` (with end-of-word marker \`</w>\`).

| Iteration | Most Frequent Adjacent Pair | Count | New Merged Token | Resulting Representation of \`"newest"\` |
| --- | --- | --- | --- | --- |
| Start | Characters only | — | — | \`n e w e s t </w>\` (7 tokens) |
| Merge 1 | \`(e, s)\` | \`6 + 3 = 9\` | \`es\` | \`n e w es t </w>\` (6 tokens) |
| Merge 2 | \`(es, t)\` | \`6 + 3 = 9\` | \`est\` | \`n e w est </w>\` (5 tokens) |
| Merge 3 | \`(est, </w>)\` | \`6 + 3 = 9\` | \`est</w>\` | \`n e w est</w>\` (4 tokens) |
| Merge 4 | \`(l, o)\` | \`5 + 2 = 7\` | \`lo\` | \`n e w est</w>\` (4 tokens) |

Several pairs occur nine times. This code chooses the first encountered among ties. After three merges the suffix \`est</w>\` is available wherever those symbols occur together. Encoding a new word also requires coverage of its other characters.

---

### 4. Context Budget & Cost Estimation Table

Assume a shared 8,192-token limit and an illustrative price of $2.50 per million input tokens. The 6,400 input tokens below cost $0.016 before any output charges.

| Component | Allocated Tokens | Share of 8k Window | Notes |
| --- | --- | --- | --- |
| System instructions + tool schemas | \`800\` | \`9.8%\` | Fixed overhead every request |
| Retrieved RAG chunks (5 × 600) | \`3,000\` | \`36.6%\` | Trimmed by relevance rank |
| Chat history (last turns) | \`2,200\` | \`26.9%\` | Summarized or sliding-windowed |
| Current user message | \`400\` | \`4.9%\` | Variable |
| **Reserved output (\`max_tokens\`)** | **\`1,500\`** | **\`18.3%\`** | Must reserve BEFORE sending prompt! |
| Safety buffer | 292 | 3.6% | Covers some additional formatting. Percentages are rounded. |
| **Total** | **\`8,192\`** | **\`100%\`** | Safe fit |

---

### 5. Complete Python BPE Toy Implementation

\`\`\`python
from collections import Counter

def get_pair_counts(vocab):
    pairs = Counter()
    for word, freq in vocab.items():
        syms = word.split()
        for a, b in zip(syms, syms[1:]):
            pairs[(a, b)] += freq
    return pairs

def merge_pair(pair, vocab):
    result = Counter()
    for word, freq in vocab.items():
        symbols, out, i = word.split(), [], 0
        while i < len(symbols):
            if tuple(symbols[i:i+2]) == pair:
                out.append("".join(pair))
                i += 2
            else:
                out.append(symbols[i])
                i += 1
        result[" ".join(out)] += freq
    return dict(result)

vocab = {
    "l o w </w>": 5,
    "l o w e r </w>": 2,
    "n e w e s t </w>": 6,
    "w i d e s t </w>": 3,
}

for step in range(1, 5):
    pairs = get_pair_counts(vocab)
    best = pairs.most_common(1)[0]
    vocab = merge_pair(best[0], vocab)
    print(f"Step {step}: merge {best[0]} (count={best[1]}) -> {list(vocab.keys())}")
# Output:
# Step 1: merge ('e', 's') (count=9) -> ['l o w </w>', 'l o w e r </w>', 'n e w es t </w>', 'w i d es t </w>']
# Step 2: merge ('es', 't') (count=9) -> ['l o w </w>', 'l o w e r </w>', 'n e w est </w>', 'w i d est </w>']
# Step 3: merge ('est', '</w>') (count=9) -> ['l o w </w>', 'l o w e r </w>', 'n e w est</w>', 'w i d est</w>']
# Step 4: merge ('l', 'o') (count=7) -> ['lo w </w>', 'lo w e r </w>', 'n e w est</w>', 'w i d est</w>']
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: assuming 1 word == 1 token when checking a 4096-token context limit
text = "def compute_loss(y_true, y_pred): return ((y_true - y_pred) ** 2).mean()"
word_count = len(text.split())  # 9 whitespace-separated pieces

# Compare two counts. Neither is a deployed model token count.
# Use the tokenizer for the actual model and include chat formatting.
byte_count = len(text.encode("utf-8"))
print("Whitespace pieces:", word_count, "UTF-8 bytes:", byte_count)
\`\`\`

> [!WARNING]
> Never assume \`words == tokens\`, and never forget to reserve space for **output tokens (\`max_tokens\`)** inside the context window. Filling 100% of a \`4,096\`-token window with input leaves \`0\` tokens for the model's answer!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Subword Tokenization | Limitations |
| --- | --- |
| Zero \`<UNK>\` tokens with byte-level fallback | Sensitive to leading spaces (\`"apple"\` ≠ \`" apple"\` in GPT BPE!) |
| Balances compact vocabulary size with short sequences | Poor at character-level tasks (counting \`"r"\`s in \`"strawberry"\`) |
| Frequent pieces may correspond to roots or suffixes | Merges optimize a statistical objective and need not follow linguistic boundaries |

**Real-world uses:** Every modern LLM (GPT, Claude, Gemini, Llama, Mistral), code completion models, multilingual translation, and API billing/context-window budgeting.

---

### 8. Quick Interview & Revision Q&A

:::qa Why do LLMs struggle with questions like *"How many 'r's are in 'strawberry'?"*?
Subword IDs can hide the number of individual characters. The exact segmentation depends on the tokenizer. For a verifiable answer, Python evaluates \`"strawberry".count("r")\` to 3.
:::

:::qa Why does \`" hello"\` (with a leading space) have a different token ID than \`"hello"\` in GPT-style BPE?
Some byte-level tokenizers learn pieces that include a leading space. Check the actual IDs with the model tokenizer because other tokenizers may normalize or split whitespace.
:::

:::qa What happens if a prompt exceeds a model's context window?
Either the API rejects the request with a context-length error, or the runtime truncates tokens (often silently cutting off early instructions or the latest user question).
:::
`,

  "nlp-03": `
## TF-IDF and Document Search — Complete Guide

When searching a collection of documents for *"python memory leak"*, common words like *"the"* or *"is"* appear everywhere and tell you nothing, while rare, specific words like *"leak"* pinpoint the exact right pages. **TF-IDF (Term Frequency – Inverse Document Frequency)** weights every word by how **frequent it is in one document** multiplied by how **rare it is across the entire corpus**.

> [!NOTE]
> In the scikit-learn formula below, a term found in every document has IDF 1. Its frequency still contributes to the vector. A rare term gets a larger multiplier. Contrast this with the unshifted \`ln(N/df)\` formula, which gives a ubiquitous term zero.

---

### 1. TF-IDF Equations & Variants

For term \`t\` in document \`d\` within a corpus of \`N\` documents, where \`df(t)\` is the number of documents containing \`t\`:

\`\`\`text
TF(t, d)   = count(t in d) / total_words(d)          (or raw count, or 1 + log(count))
IDF(t)     = log( (1 + N) / (1 + df(t)) ) + 1        (scikit-learn smooth IDF)
TF-IDF(t,d)= TF(t, d) * IDF(t)
\`\`\`

#### Document Ranking via Cosine Similarity
Represent query \`q\` and each document \`d\` as L2-normalized TF-IDF vectors:
\`\`\`text
score(q, d) = (v_q · v_d) / (||v_q|| * ||v_d||)
\`\`\`

| Component | Standard Formula | Scikit-Learn Default (\`smooth_idf=True\`) | Why Smoothing Matters |
| --- | --- | --- | --- |
| **TF** | \`count(t, d)\` | Raw count (then L2-normalized row) | \`sublinear_tf=True\` uses \`1 + log(tf)\` to dampen spam |
| **IDF** | \`log(N / df(t))\` | \`ln((1 + N) / (1 + df(t))) + 1\` | Prevents division by zero and avoids zeroing words in all docs |
| BM25 | Saturating frequency and length adjustment | A separate ranking function | Test against TF-IDF on your own queries |

---

### 2. Core Assumptions & Rules of TF-IDF Search

| Rule | Meaning | Practical Consequence |
| --- | --- | --- |
| **Bag-of-Words Independence** | Word order is ignored (unless using \`ngram_range=(1, 2)\`) | *"not working"* vs. *"working"* benefit from bigrams |
| L2 normalization | Scales each nonzero vector to unit length | Repeating the entire document no longer increases its cosine score |
| **Fit on Index/Train Only** | Compute \`df(t)\` on the training corpus, then \`.transform()\` queries | Never call \`.fit_transform()\` on test data or single queries! |
| **Sparse Matrix Storage** | Most entries in \`(N_docs × \\|V\\|)\` are \`0\` | Store as CSR sparse matrix—dense arrays blow up RAM instantly |

---

### 3. Worked Calculation: 3-Document Corpus

Corpus (\`N = 3\` documents):
- **D1:** \`"python data science"\`
- **D2:** \`"python web server"\`
- **D3:** \`"java web server"\`

Compute \`IDF(t) = ln((1 + 3) / (1 + df(t))) + 1\`:

| Term \`t\` | Appears In | \`df(t)\` | \`IDF(t) = ln(4 / (1 + df)) + 1\` | Interpretation |
| --- | --- | --- | --- | --- |
| \`"python"\` | D1, D2 | \`2\` | \`ln(4/3) + 1 = 1.288\` | Moderate specificity |
| \`"web"\` | D2, D3 | \`2\` | \`ln(4/3) + 1 = 1.288\` | Moderate specificity |
| \`"science"\` | D1 only | \`1\` | \`ln(4/2) + 1 = 1.693\` | **High specificity** (unique to D1!) |
| \`"java"\` | D3 only | \`1\` | \`ln(4/2) + 1 = 1.693\` | **High specificity** (unique to D3!) |

For \`q = "python science"\` let \`a = 1.288\` and \`b = 1.693\`. The query norm is \`√(a²+b²)\`. D1 also contains “data” with weight b. Its cosine is \`√(a²+b²)/√(a²+2b²) ≈ 0.7824\` using unrounded weights.
- **D1** matches **both** \`"python"\` (\`1.288\`) and the high-IDF rare term \`"science"\` (\`1.693\`) → **Rank #1**!
- **D2** matches only \`"python"\` → **Rank #2**.
- **D3** matches neither → \`score = 0.00\` (**Rank #3**).

---

### 4. TF-IDF vs. BM25 vs. Dense Embeddings

| Method | Exact Keyword / ID Match | Synonym / Paraphrase Match | Index Speed | Explainability |
| --- | --- | --- | --- | --- |
| **TF-IDF** | High | Poor | Very Fast | **100% transparent** (exact term weights) |
| **BM25** | **Very High** | Poor | Very Fast | High |
| **Dense Embeddings** | Medium (misses rare SKUs) | **Very High** | Medium (ANN index) | Low (opaque floats) |

---

### 5. Complete Python & Scikit-Learn Implementation

\`\`\`python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = [
    "python data science",
    "python web server",
    "java web server",
]

vec = TfidfVectorizer()
X_docs = vec.fit_transform(docs)          # Sparse matrix (3, 6)
X_query = vec.transform(["python science"])

scores = cosine_similarity(X_query, X_docs)[0]
ranked = sorted(enumerate(scores), key=lambda pair: pair[1], reverse=True)

for idx, score in ranked:
    print(f"Doc {idx + 1} (score={score:.4f}): {docs[idx]}")
# Output:
# Doc 1 (score=0.7824): python data science
# Doc 2 (score=0.3495): python web server
# Doc 3 (score=0.0000): java web server
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
from sklearn.feature_extraction.text import TfidfVectorizer

train_docs = ["python data science", "python web server"]
test_query = ["python science"]

vec = TfidfVectorizer()
X_train = vec.fit_transform(train_docs)

# WRONG: calling fit_transform on the query overwrites the vocabulary & IDF!
# X_test_wrong = vec.fit_transform(test_query)  # Shapes won't even match X_train!

# RIGHT: always call .transform() on queries and validation/test sets
X_test_right = vec.transform(test_query)
print("Aligned feature columns:", X_train.shape[1], "==", X_test_right.shape[1])
# Output: Aligned feature columns: 5 == 5
\`\`\`

> [!TIP]
> For real-world text classification (spam, support routing, sentiment), \`TfidfVectorizer(ngram_range=(1, 2), sublinear_tf=True) + LogisticRegression\` is a blazing-fast baseline that often rivals much heavier neural models on small-to-medium datasets.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of TF-IDF | Limitations |
| --- | --- |
| Works on CPU with sparse matrices | A vocabulary without synonym expansion can miss a paraphrase |
| Excels at exact jargon, error codes, and proper nouns | Ignores syntax, word order, and polysemy (*"bank"* river vs. money) |
| Fully interpretable feature importance for linear classifiers | High-dimensional sparse vectors require sparse-aware models |

**Real-world uses:** Full-text search engines, hybrid RAG retrieval (paired with embeddings), spam filtering, customer support ticket routing, and keyword extraction.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does TF-IDF take the **logarithm** of \`N / df(t)\` instead of using \`N / df(t)\` directly?
For one million documents, the unsmoothed ratios for document frequencies 1 and 100 are 1,000,000 and 10,000. The first is 100 times larger. Taking natural logs gives about 13.82 and 9.21, so a rare typo has a smaller relative advantage.
:::

:::qa How does BM25 improve on standard TF-IDF?
BM25 adds **term-frequency saturation** (repeating a word 50 times doesn't give 50× the score of 1 occurrence) and tunable **document-length normalization** (\`b\`) so short titles and long articles compete fairly.
:::

:::qa What does \`sublinear_tf=True\` do in scikit-learn's \`TfidfVectorizer\`?
It replaces each positive count with \`1 + ln(count)\` and leaves zeros absent. Ten occurrences now contribute about 3.30 before IDF weighting and normalization.
:::
`,

  "nlp-04": `
## Embeddings and Cosine Similarity — Complete Guide

A **word or sentence embedding** maps text into a compact, **dense vector of real numbers** (for example, \`384\` or \`1,536\` floats) learned so that texts with **similar meaning** land near each other in vector space. To measure how close two embeddings are in meaning, we compute their **cosine similarity**.

> [!NOTE]
> An encoder trained for search may place “puppy” near “dog”. Check its behavior on your own examples, including negation and rare names. A location in the vector space depends on the encoder and its training objective.

---

### 1. Similarity & Distance Equations

For real vectors \`u\` and \`v\` of equal dimension, cosine and cosine distance below require both lengths to be nonzero.

\`\`\`text
Dot Product:        u · v = Σ uᵢ * vᵢ
L2 Norm (Length):   ||u|| = √(Σ uᵢ²)
Cosine Similarity:  cos(u, v) = (u · v) / (||u|| * ||v||)    ∈ [-1, +1]
Cosine Distance:    dist_cos  = 1 - cos(u, v)                ∈ [0, 2]
Euclidean (L2):     dist_L2   = √(Σ (uᵢ - vᵢ)²)              ∈ [0, ∞)
\`\`\`

| Cosine Score | Angle \`θ\` | Geometric Meaning |
| --- | --- | --- |
| **\`+1.0\`** | \`0°\` | Identical direction (strongest similarity) |
| \`0.0\` | \`90°\` | Geometrically orthogonal. The semantic interpretation depends on the model. |
| **\`-1.0\`** | \`180°\` | Opposite direction |

---

### 2. Static vs. Contextual vs. Sentence Embeddings

| Generation | Examples | Handles Polysemy (*"apple"* fruit vs. company)? | Output Unit |
| --- | --- | --- | --- |
| **Static Word Embeddings** | Word2Vec, GloVe, FastText | **No** (one fixed vector per word) | Single word |
| **Contextual Token Embeddings** | BERT, RoBERTa, GPT hidden states | **Yes** (vector shifts based on surrounding sentence) | Each token |
| Sentence bi-encoders | Sentence-BERT, BGE and E5 | Can encode context. Check the model’s instructions for queries and passages. | Sentence or passage |

---

### 3. Worked Calculation: Cosine Similarity of 3 Embedding Vectors

Suppose a toy 3D semantic space has dimensions \`[animal, tech, royalty]\`:
- **\`u\` ("puppy"):** \`[0.9, 0.0, 0.1]\`
- **\`v\` ("dog"):** \`[1.8, 0.0, 0.2]\` (same direction as \`u\`, twice as long!)
- **\`w\` ("laptop"):** \`[0.0, 1.0, 0.0]\`

| Pair | Dot Product \`a · b\` | Norms \`\\|\\|a\\|\\| × \\|\\|b\\|\\|\` | Cosine Similarity | Euclidean Distance |
| --- | --- | --- | --- | --- |
| **\`u\` vs. \`v\`** | \`1.62 + 0 + 0.02 = 1.64\` | \`0.9055 × 1.8111 = 1.64\` | **\`1.000\`** | \`0.906\` (large!) |
| **\`u\` vs. \`w\`** | \`0 + 0 + 0 = 0.00\` | \`0.9055 × 1.0000 = 0.9055\` | **\`0.000\`** | \`1.349\` |

Doubling a vector preserves its direction and cosine but changes Euclidean distance. Use cosine when magnitude is uninformative. A model trained for raw inner products may rely on magnitude.

---

### 4. Vector Normalization & Retrieval Speedup

If you **L2-normalize** every embedding once at indexing time (\`û = u / ||u||\`), then \`||û|| = ||v̂|| = 1\`, so:
\`\`\`text
cos(u, v) == û · v̂     (plain dot product!)
\`\`\`
And Euclidean distance becomes a monotonic function of cosine similarity:
\`\`\`text
||û - v̂||² = 2 * (1 - cos(u, v))
\`\`\`
With normalized vectors, exact dot-product and cosine searches give the same ranking. Check whether your index normalizes automatically and choose the metric expected by the model.

---

### 5. Complete Python & NumPy Implementation

\`\`\`python
import numpy as np

# Toy 3D embeddings for 3 documents and 1 query
docs = np.array([
    [0.9, 0.0, 0.1],   # Doc 0: "puppy adoption guide"
    [0.0, 1.0, 0.0],   # Doc 1: "laptop battery specs"
    [0.1, 0.1, 0.95],  # Doc 2: "medieval king history"
], dtype=np.float32)

query = np.array([1.8, 0.0, 0.2], dtype=np.float32)  # "dog care"

# L2-normalize all vectors so cosine similarity == dot product
docs_norm  = docs / np.linalg.norm(docs, axis=1, keepdims=True)
query_norm = query / np.linalg.norm(query)

sims = docs_norm @ query_norm
for idx in np.argsort(sims)[::-1]:
    print(f"Doc {idx}: cosine = {sims[idx]:.4f}")
# Output:
# Doc 0: cosine = 1.0000
# Doc 2: cosine = 0.2127
# Doc 1: cosine = 0.0000
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np

# WRONG: dividing by zero when an embedding is all zeros (e.g. empty text)
zero_vec = np.zeros(3, dtype=np.float32)
# bad = zero_vec / np.linalg.norm(zero_vec)  -> [nan, nan, nan] poisons every search!

# A fallback vector prevents division by zero. It is still not a unit vector.
eps = 1e-12
safe = zero_vec / max(float(np.linalg.norm(zero_vec)), eps)
print("Safe normalized zero vector:", safe.tolist())  # [0.0, 0.0, 0.0]
\`\`\`

> [!WARNING]
> Use query and document encoders designed to share a space. Matching vector dimensions alone do not imply compatibility. Re-embed documents when moving to an incompatible space.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Dense Embeddings | Limitations |
| --- | --- |
| Captures synonyms, paraphrases, and cross-lingual meaning | Struggles with exact IDs, rare acronyms, and negations (*"not valid"*) |
| Fixed compact size regardless of document length (up to context limit) | Similarity scores are anisotropic (unrelated pairs may still score \`0.5–0.7\`!) |
| Powers fast Approximate Nearest Neighbor (HNSW) search at billion scale | Requires re-indexing whenever the embedding model changes |

**Real-world uses:** Semantic search, Retrieval-Augmented Generation (RAG), recommendation systems, clustering customer feedback, and semantic caching for LLMs.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can two completely unrelated sentences still have a cosine similarity of \`0.60\` in some embedding models?
Many neural encoders suffer from **anisotropy**—all vectors cluster inside a narrow cone of the high-dimensional space. Always judge similarity by **relative ranking** or calibrated thresholds on your own validation set, not universal cutoffs like \`0.5\`.
:::

:::qa When is dot product identical to cosine similarity?
Whenever both vectors are **unit-normalized** (\`||u|| = ||v|| = 1\`). Pre-normalizing vectors lets vector databases replace divisions and square roots with pure matrix multiplication.
:::

:::qa What is the difference between a Bi-Encoder and a Cross-Encoder for semantic search?
A bi-encoder can cache passage embeddings. A cross-encoder scores each query–passage pair jointly. Try reranking a short candidate list and measure whether the improvement justifies the additional latency.
:::
`,

  "nlp-05": `
## Queries, Keys and Attention — Complete Guide

Early sequence-to-sequence systems sometimes compressed a sentence into one vector. Attention was also used with recurrent models. In a Transformer, each query assigns weights to the keys it is allowed to see and combines their values. A causal mask prevents access to future tokens.

> [!NOTE]
> Think of **Query (\`Q\`), Key (\`K\`), and Value (\`V\`)** as a **soft dictionary lookup**:
> - **Query (\`Q\`):** *"What information am I looking for right now?"*
> - **Key (\`K\`):** *"What topic or role do I advertise to others?"*
> - **Value (\`V\`):** *"What actual content do I pass along if you attend to me?"*

---

### 1. Scaled Dot-Product Attention & Multi-Head Attention Equations

Given matrices \`Q\` (\`T × d_k\`), \`K\` (\`T × d_k\`), and \`V\` (\`T × d_v\`), produced by linear projections \`Q = XW_Q\`, \`K = XW_K\`, \`V = XW_V\`:

\`\`\`text
Attention(Q, K, V) = softmax( (Q · Kᵀ) / √d_k ) · V
\`\`\`

#### Why Divide by \`√d_k\`?
Suppose query and key components are independent, centered and have variance one. Each product then has variance one. With independent products, summing \`d_k\` terms gives variance \`d_k\`. Dividing by \`√d_k\` gives unit variance under these assumptions and helps avoid saturated softmax scores. Actual learned vectors need not follow this model.

#### Multi-Head Attention (MHA)
Instead of one attention map, split \`d_model\` into \`h\` parallel heads (each of dimension \`d_k = d_model / h\`):
\`\`\`text
MultiHead(X) = Concat(head₁, ..., headₕ) · W_O
\`\`\`
One head can track **syntax** (verb → subject), another **pronoun coreference** (*"it"* → *"animal"*), and another **local adjacency**.

---

### 2. Complexity & Shape Rules

| Single-head operation | Shape | Work per sequence, excluding the batch factor |
| --- | --- | --- |
| Projections Q, K and V | Q and K have shape \`(B,T,d_k)\`, V has shape \`(B,T,d_v)\` | \`O(T × d_model × (2d_k + d_v))\` |
| Score matrix \`Q Kᵀ / √d_k\` | \`(B, T, T)\` | **\`O(T² · d_k)\`** (quadratic in \`T\`!) |
| Attention weights \`A = softmax(scores)\` | \`(B, T, T)\` (each row sums to \`1.0\`) | \`O(T²)\` |
| Weighted output \`A · V\` | \`(B, T, d_v)\` | \`O(T² · d_v)\` |

---

### 3. Worked Calculation: 2-Token Attention Step-by-Step

Let \`T = 2\` tokens (\`d_k = 4\`, so \`√d_k = 2.0\`):
- Query for token 0: \`q₀ = [1, 0, 1, 0]\`
- Keys: \`k₀ = [1, 0, 1, 0]\`, \`k₁ = [0, 1, 0, 1]\`
- Values: \`v₀ = [10, 0]\`, \`v₁ = [0, 20]\`

| Step | Formula | Token 0 | Token 1 |
| --- | --- | --- | --- |
| 1. Raw dot product \`q₀ · kⱼ\` | \`Σ q₀[i] * kⱼ[i]\` | \`1+0+1+0 = 2.0\` | \`0+0+0+0 = 0.0\` |
| 2. Scale by \`1 / √4 = 0.5\` | \`score / 2.0\` | \`1.0\` | \`0.0\` |
| 3. Exponentiate \`exp(s)\` | \`e^s\` | \`2.7183\` | \`1.0000\` |
| 4. Softmax weight \`αⱼ\` | \`e^s / (2.7183 + 1.0)\` | **\`0.7311\`** | **\`0.2689\`** |
| 5. Weighted Value \`αⱼ · vⱼ\` | \`αⱼ × vⱼ\` | \`[7.311, 0]\` | \`[0, 5.379]\` |

**Final output for token 0:** \`[7.311, 5.379]\` — a \`73.1% / 26.9%\` contextual blend of \`v₀\` and \`v₁\`!

---

### 4. Attention Variants in Modern LLMs

| Variant | Key Idea | Main Benefit |
| --- | --- | --- |
| **Multi-Head Attention (MHA)** | Each head has its own \`Q, K, V\` | Maximum expressiveness |
| **Multi-Query Attention (MQA)** | All query heads share **1** \`K, V\` head | Huge KV-cache memory savings |
| Grouped-query attention | Groups of query heads share key and value projections | Reduces cache storage relative to the same number of separate key and value heads |
| FlashAttention | Computes attention in tiles without writing the complete score matrix to device memory | Reduces memory traffic. Dense attention still performs quadratic work in sequence length. |

---

### 5. Complete PyTorch Implementation

\`\`\`python
import math
import torch

Q = torch.tensor([[1.0, 0.0, 1.0, 0.0]])  # (T_q=1, d_k=4)
K = torch.tensor([[1.0, 0.0, 1.0, 0.0],
                  [0.0, 1.0, 0.0, 1.0]])  # (T_k=2, d_k=4)
V = torch.tensor([[10.0, 0.0],
                  [0.0, 20.0]])           # (T_k=2, d_v=2)

d_k = Q.size(-1)
scores = (Q @ K.T) / math.sqrt(d_k)       # (1, 2)
weights = torch.softmax(scores, dim=-1)   # (1, 2)
output = weights @ V                      # (1, 2)

print("Scaled scores:", scores.tolist())
print("Attn weights: ", [round(w, 4) for w in weights[0].tolist()])
print("Output vector:", [round(x, 3) for x in output[0].tolist()])
# Output:
# Scaled scores: [[1.0, 0.0]]
# Attn weights:  [0.7311, 0.2689]
# Output vector: [7.311, 5.379]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

scores = torch.tensor([[1.0, 0.0], [0.5, 2.5]])  # shape (T_q=2, T_k=2)

# WRONG: applying softmax along dim=0 normalizes COLUMNS instead of each query's row!
wrong_w = torch.softmax(scores, dim=0)

# RIGHT: always apply softmax along dim=-1 (across keys for each query)
right_w = torch.softmax(scores, dim=-1)

print("Row sums (dim=0 WRONG):", wrong_w.sum(dim=-1).tolist())  # Not 1.0!
print("Row sums (dim=-1 RIGHT):", right_w.sum(dim=-1).tolist())  # Approximately [1, 1]
\`\`\`

> [!TIP]
> If you permute the input rows of unrestricted self-attention without position signals, the output rows permute the same way. Positional representations and order-dependent masks change this symmetry.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Self-Attention | Limitations |
| --- | --- |
| \`O(1)\` path length between any two tokens (no vanishing RNN memory) | \`O(T²)\` compute & naive memory makes very long contexts expensive |
| Known input positions can be processed in parallel | Position information can come from encodings, relative biases or masks |
| Dynamic, input-dependent routing of information | Attention weights alone are not always faithful "explanations" |

**Real-world uses:** Every Transformer LLM (GPT, Gemini, Claude, Llama), Vision Transformers (ViT), speech recognition (Whisper), and protein folding (AlphaFold).

---

### 8. Quick Interview & Revision Q&A

:::qa Why does scaled dot-product attention divide by \`√d_k\` instead of \`d_k\`?
Because the variance of a sum of \`d_k\` independent unit-variance products is \`d_k\`, so its **standard deviation** is \`√d_k\`. Dividing by \`√d_k\` normalizes the standard deviation back to \`1\`.
:::

:::qa What is the difference between Self-Attention and Cross-Attention?
In **self-attention**, \`Q, K, V\` all come from the same sequence. In **cross-attention** (e.g., encoder-decoder translation or vision-language models), \`Q\` comes from the decoder while \`K\` and \`V\` come from the encoder's output.
:::

:::qa What flexibility do multiple attention heads add?
A single softmax averages all values using one probability distribution per query. Multiple heads let the model simultaneously attend to different positions for different linguistic reasons (grammar, coreference, entity facts) in parallel.
:::
`,

  "nlp-06": `
## Causal Masks and Transformer Blocks — Complete Guide

During training, a decoder-only LLM receives an entire sentence at once (\`"The cat sat on the mat"\`) so GPUs can train on every position in parallel. Without a **causal mask**, position 2 (\`"sat"\`) could peek ahead at position 5 (\`"mat"\`) and cheat! A **Transformer block** combines **masked multi-head self-attention**, a **position-wise feed-forward network (MLP)**, **residual connections**, and **layer normalization** into one repeatable building block.

> [!NOTE]
> In this decoder, position \`i\` uses tokens through \`i\` to predict token \`i+1\`. Masking scores above the diagonal before softmax blocks future keys. Training computes many positions at once. Successive layers still depend on the previous layer.

---

### 1. Anatomy of a Modern Pre-Norm Transformer Block

\`\`\`text
# Sublayer 1: Masked Multi-Head Self-Attention (Token Mixing)
x = x + MultiHeadAttention(LayerNorm(x), causal_mask=True)

# Sublayer 2: Feed-Forward Network / MLP (Channel Mixing)
x = x + FFN(LayerNorm(x))
\`\`\`

| Component | Role in the Block | Modern LLM Choice |
| --- | --- | --- |
| **Causal Mask** | Blocks \`j > i\` by adding \`-∞\` before softmax | Upper-triangular boolean mask |
| Pre-normalization | Normalize before each sublayer | RMSNorm omits mean subtraction. Compare speed on the target system. |
| **Residual Connection (\`x + f(x)\`)** | Creates an uninterrupted gradient highway across 32–128 layers | Standard in all deep Transformers |
| **Feed-Forward Network (FFN)** | Expands \`d_model → 4·d_model\` (or \`~2.7·d_model\` for SwiGLU), applies nonlinearity, projects back | **SwiGLU** or **GELU** |

---

### 2. Pre-Norm vs. Post-Norm & Encoder vs. Decoder

| Architecture | Masking | Primary Use | Examples |
| --- | --- | --- | --- |
| **Encoder-Only** | Bidirectional (no causal mask) | Embeddings, classification, NER | BERT, RoBERTa, ModernBERT |
| Decoder-only | Causal attention | Autoregressive generation | GPT-2 and Llama |
| **Encoder-Decoder** | Bidirectional encoder + causal decoder + cross-attention | Translation, seq2seq summarization | T5, BART |

- **Post-norm** applies normalization after adding the residual. The original Transformer used a learning-rate warmup.
- **Pre-norm** normalizes the input to each sublayer and leaves an identity path across the addition. This can help optimization.

---

### 3. Worked Calculation: Causal Mask on a 3-Token Sequence

Suppose raw scaled scores \`S = QKᵀ / √d_k\` for \`T = 3\` tokens (\`["The", "cat", "sat"]\`) are all \`1.0\`:

| Query Row \`i\` | Unmasked Scores \`[j=0, j=1, j=2]\` | Causal Masked Scores | Softmax Weights \`[j=0, j=1, j=2]\` | Visible Tokens |
| --- | --- | --- | --- | --- |
| \`0 ("The")\` | \`[1.0, 1.0, 1.0]\` | \`[1.0, -∞, -∞]\` | **\`[1.00, 0.00, 0.00]\`** | \`"The"\` only |
| \`1 ("cat")\` | \`[1.0, 1.0, 1.0]\` | \`[1.0, 1.0, -∞]\` | **\`[0.50, 0.50, 0.00]\`** | \`"The", "cat"\` |
| \`2 ("sat")\` | \`[1.0, 1.0, 1.0]\` | \`[1.0, 1.0, 1.0]\` | **\`[0.33, 0.33, 0.33]\`** | \`"The", "cat", "sat"\` |

The last three weights are exactly one third each before rounding. A valid row needs at least one visible key for this softmax calculation.

---

### 4. Where Do a Transformer's Parameters Live?

In a standard block of width \`d\` (with \`FFN\` hidden size \`4d\`):
- **Attention (\`W_Q, W_K, W_V, W_O\`):** \`4 · d²\` parameters (**\`~33%\`** of block)
- **Feed-Forward MLP (\`d → 4d → d\`):** \`8 · d²\` parameters (**\`~67%\`** of block!)
- **Total per block:** \`~12 · d²\` parameters.

For this particular block the feed-forward matrices hold about two thirds of the projection weights. This excludes biases, normalization, token embeddings and the output layer. Gated or grouped-query designs can change the ratio.

---

### 5. Complete PyTorch Causal Transformer Block

\`\`\`python
import math
import torch
import torch.nn as nn

class CausalTransformerBlock(nn.Module):
    def __init__(self, d_model=16, n_heads=2):
        super().__init__()
        self.ln1 = nn.LayerNorm(d_model)
        self.attn = nn.MultiheadAttention(d_model, n_heads, batch_first=True)
        self.ln2 = nn.LayerNorm(d_model)
        self.ffn = nn.Sequential(
            nn.Linear(d_model, 4 * d_model),
            nn.GELU(),
            nn.Linear(4 * d_model, d_model),
        )

    def forward(self, x):
        T = x.size(1)
        # Upper-triangular mask: True entries are blocked (-inf before softmax)
        causal_mask = torch.triu(torch.ones(T, T, dtype=torch.bool, device=x.device), diagonal=1)
        h = self.ln1(x)
        attn_out, attn_w = self.attn(h, h, h, attn_mask=causal_mask, need_weights=True)
        x = x + attn_out
        x = x + self.ffn(self.ln2(x))
        return x, attn_w

torch.manual_seed(0)
block = CausalTransformerBlock(d_model=16, n_heads=2)
x = torch.randn(1, 3, 16)  # (batch=1, seq_len=3, d_model=16)
out, weights = block(x)

print("Output shape:", tuple(out.shape))
print("Causal attention weights (future upper triangle is 0.0):\\n", weights[0].detach().round(decimals=3).numpy())
# Output:
# Output shape: (1, 3, 16)
# Causal attention weights (future upper triangle is 0.0):
#  [[1.    0.    0.   ]
#   [0.411 0.589 0.   ]
#   [0.229 0.256 0.515]]
# Values are averaged across heads. Check causality and approximate row sums.
assert torch.count_nonzero(weights.triu(diagonal=1)) == 0
torch.testing.assert_close(weights.sum(dim=-1), torch.ones(1, 3))
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch

scores = torch.tensor([[1.0, 2.0, 3.0],
                       [1.0, 2.0, 3.0],
                       [1.0, 2.0, 3.0]])
mask = torch.triu(torch.ones(3, 3, dtype=torch.bool), diagonal=1)

# WRONG: setting masked scores to 0.0 BEFORE softmax!
# exp(0.0) = 1.0, so future tokens STILL get large nonzero attention weights!
bad_w = torch.softmax(scores.masked_fill(mask, 0.0), dim=-1)

# Block future positions with negative infinity. Keep at least one valid key per row.
good_w = torch.softmax(scores.masked_fill(mask, float("-inf")), dim=-1)

print("Row 0 with 0.0 fill (WRONG):", [round(v, 3) for v in bad_w[0].tolist()])
print("Row 0 with -inf fill (RIGHT):", [round(v, 3) for v in good_w[0].tolist()])
# Output:
# Row 0 with 0.0 fill (WRONG): [0.576, 0.212, 0.212]
# Row 0 with -inf fill (RIGHT): [1.0, 0.0, 0.0]
\`\`\`

> [!WARNING]
> Zero scores still contribute \`exp(0) = 1\`. A finite sentinel such as \`−1e9\` lies outside float16’s finite range. Use negative infinity here. In \`nn.MultiheadAttention\`, boolean True blocks a position. In \`scaled_dot_product_attention\`, boolean True allows it.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Causal Transformer Blocks | Limitations |
| --- | --- |
| Computes many shifted targets in parallel | A sequence of T tokens gives T−1 next-token pairs without an additional target |
| Residuals provide a direct path for gradients | Caching prior keys and values uses memory during generation |
| Uniform modular design maps cleanly onto GPU Tensor Cores | Fixed context limit unless using RoPE scaling / sliding-window attention |

**Real-world uses:** Autoregressive LLMs, code copilots, reasoning models, multimodal decoder backbones, and real-time streaming generation with KV caching.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the KV Cache and why does it speed up LLM generation?
During generation, previous tokens' Key and Value vectors never change because of causal masking. Caching them avoids recomputing \`K\` and \`V\` for the entire prompt at every new token, reducing each generation step from \`O(T²)\` to \`O(T)\`.
:::

:::qa Why does a Transformer block need the Feed-Forward Network (MLP) in addition to Attention?
Attention blends values across positions, with weights that depend nonlinearly on inputs. The feed-forward network applies a separate nonlinear transformation to each position using shared parameters.
:::

:::qa Why did modern LLMs switch from Post-Norm to Pre-Norm?
Pre-norm gives a direct path through the residual addition without passing through normalization at each block. This may make deeper stacks easier to optimize. Warmup needs depend on the architecture and training recipe.
:::
`,

  "nlp-07": `
## Next-Token Loss and Perplexity — Complete Guide

A common pretraining objective for autoregressive language models is next-token prediction: **given all previous tokens \`x₁, ..., x_{t-1}\`, predict the probability distribution over the next token \`x_t\`**. We measure how surprised the model is by the true next token using **Cross-Entropy Loss**, and report its human-readable exponentiated form: **Perplexity (PPL)**.

> [!NOTE]
> **Interpreting perplexity.** A score of ten corresponds to a geometric mean probability of 0.1 for the observed tokens. Compare scores on the same evaluation text with matched tokenization, context and masking. It does not imply exactly ten plausible choices per position.

---

### 1. Core Equations: Cross-Entropy Loss & Perplexity

At step \`t\`, the model outputs logits over vocabulary \`V\`, converted via softmax to probability \`p_t = P(x_t | x_{<t})\`:

\`\`\`text
Per-token Negative Log-Likelihood (NLL):   L_t = -ln(p_t)
Sequence Cross-Entropy Loss (nats):        L   = (1 / T) * Σ_{t=1..T} (-ln(p_t))
Perplexity (PPL):                          PPL = exp(L)
\`\`\`

*(If you use base-2 logarithms \`-log₂(p_t)\`, loss is measured in **bits per token** and \`PPL = 2^L\`—giving the exact same PPL value!)*

| True Token Prob \`p_t\` | Loss \`-ln(p_t)\` (nats) | Perplexity \`exp(L)\` | Interpretation |
| --- | --- | --- | --- |
| \`1.00\` | \`0.000\` | \`1.00\` | 100% certain & correct |
| \`0.50\` | \`0.693\` | \`2.00\` | The observed token received half the probability mass |
| \`0.10\` | \`2.303\` | \`10.00\` | 1-in-10 uncertainty |
| \`0.01\` | \`4.605\` | \`100.00\` | A low probability for the observed token. It might still rank first. |
| \`1 / 50,000\` | \`10.820\` | \`50,000\` | Uniform distribution over 50,000 tokens |

---

### 2. Core Rules for Evaluating Perplexity Fairly

| Rule | Why It Matters |
| --- | --- |
| Compare matched tokenizations | Changing the token unit changes the denominator. The direction of the change is not guaranteed. |
| Bits per byte | Divide total negative log likelihood in nats by \`ln(2)\` and the number of scored UTF-8 bytes. Match text, preprocessing, context and scoring boundaries. |
| Shift exactly once | Use \`x[:-1]\` to predict \`x[1:]\` here. Some libraries perform the shift internally. |
| Ignore padding in the loss | Replace padded target positions with the chosen ignore index. An attention mask alone need not do this. |

---

### 3. Four predictions from five tokens

Starting with “The”, score the four following tokens in “The cat sat on mats”.

| Step \`t\` | Context | True Next Token | Model Prob \`p_t\` | Loss \`-ln(p_t)\` |
| --- | --- | --- | --- | --- |
| \`1\` | \`"The"\` | \`"cat"\` | \`0.25\` | \`-ln(0.25) = 1.3863\` |
| \`2\` | \`"The cat"\` | \`"sat"\` | \`0.50\` | \`-ln(0.50) = 0.6931\` |
| \`3\` | \`"The cat sat"\` | \`"on"\` | \`0.80\` | \`-ln(0.80) = 0.2231\` |
| \`4\` | \`"The cat sat on"\` | \`"mats"\` | \`0.10\` | \`-ln(0.10) = 2.3026\` |
| **Mean** | — | — | Geom. mean \`= 0.316\` | **\`L = 4.6052 / 4 = 1.1513\`** |

- **Perplexity:** \`PPL = exp(1.1513) = 3.162\` (Notice: \`1 / 0.3162 = 3.162\`—Perplexity is the **inverse geometric mean probability** of the true tokens!)

---

### 4. Loss Curves & Diagnostic Signals

| Training Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Initial loss far from the uniform baseline | Initial logits need not be equal | Inspect logits, labels and masking before diagnosing a bug |
| Train loss drops, Val PPL rises | Overfitting or data repetition | More unique data, dropout, weight decay |
| Nonfinite loss | Overflow or invalid inputs | Locate the first nonfinite operation. Clipping cannot repair NaNs. |
| Low Val PPL, poor chat quality | Pretraining alone ≠ instruction following | Apply SFT + RLHF / DPO post-training |

---

### 5. Complete PyTorch Next-Token Loss Implementation

\`\`\`python
import math
import torch
import torch.nn.functional as F

# Sequence of 5 token IDs -> 4 next-token predictions
token_ids = torch.tensor([[2, 5, 8, 1, 9]])  # (B=1, T=5), vocab_size=10
inputs  = token_ids[:, :-1]                 # [2, 5, 8, 1]  -> shape (1, 4)
targets = token_ids[:, 1:]                  # [5, 8, 1, 9]  -> shape (1, 4)

# Simulated model logits of shape (B=1, T-1=4, V=10)
torch.manual_seed(7)
logits = torch.randn(1, 4, 10)

# Flatten to (B*(T-1), V) and (B*(T-1),) for cross_entropy
loss = F.cross_entropy(logits.reshape(-1, logits.size(-1)), targets.reshape(-1))
ppl  = math.exp(loss.item())

print(f"Cross-Entropy Loss: {loss.item():.4f} nats")
print(f"Perplexity (PPL):   {ppl:.2f}")
print(f"Uniform baseline:   ln(10) = {math.log(10):.4f} nats (PPL = 10.00)")
# Example output on PyTorch 2.6 CPU. Verify PPL = exp(loss) for your own draw.
# Cross-Entropy Loss: 2.0473 nats
# Perplexity (PPL):   7.75
# Uniform baseline:   ln(10) = 2.3026 nats (PPL = 10.00)
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import math

# WRONG: averaging perplexity per batch instead of exponentiating the average loss!
# Both batches contain the same number of scored tokens. Otherwise weight each loss by its token count.
wrong_ppl = (math.exp(1.0) + math.exp(3.0)) / 2   # 11.40  <-- MATHEMATICALLY WRONG!

# RIGHT: average the cross-entropy LOSS across all tokens, THEN call exp() once!
right_ppl = math.exp((1.0 + 3.0) / 2)             # 7.39   <-- Exact corpus perplexity
print(f"Wrong mean(PPL): {wrong_ppl:.2f} | Right exp(mean(loss)): {right_ppl:.2f}")
\`\`\`

> [!WARNING]
> Average the negative log likelihood over all scored tokens and exponentiate once. With different batch means, averaging batch perplexities gives a different result even for equal batch sizes.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Next-Token Loss & PPL | Limitations |
| --- | --- |
| Self-supervised—requires zero manual labels, scales to trillions of tokens | Low perplexity does not guarantee factual accuracy or reasoning |
| Smooth, dense gradient signal at every single token position | Cannot be compared directly across models with different tokenizers |
| Useful for comparing likelihood on matched test data | Evaluate task performance separately. A low-probability token can dominate a short sequence. |

**Real-world uses:** Pretraining foundation LLMs, monitoring quantization degradation (FP16 vs. INT4 PPL drift), evaluating domain adaptation, and detecting anomalous or synthetic text.

---

### 8. Quick Interview & Revision Q&A

:::qa What should the initial cross-entropy loss be at step 0 for an untrained LLM with a \`32,000\`-token vocabulary?
Roughly \`ln(32,000) ≈ 10.37\` nats (perplexity \`≈ 32,000\`). If step-0 loss is much higher or lower, check your initialization, target shift, or padding mask!
:::

:::qa Why can't you compare GPT-2's perplexity (50k vocab) directly to Llama 3's perplexity (128k vocab) on the same text?
Tokenizers can split the same text differently, so per-token losses use different units. Bits per byte offers a common denominator when the scored text and protocol match.
:::

:::qa Why do we pass \`ignore_index = -100\` to \`F.cross_entropy\` during SFT (instruction tuning)?
The ignore index excludes selected targets from loss and the mean denominator for ordinary class-index cross-entropy. In reply-only training, assign that index to prompt and padding labels. Prompt tokens still provide context.
:::
`,

  "nlp-08": `
## Decoding and Generation — Complete Guide

A trained LLM does not directly output a finished paragraph—at every step, it outputs a vector of **logits** over the entire vocabulary for the next token. **Decoding** is the strategy that turns those probability distributions into actual generated text, balancing **accuracy, determinism, fluency, and creativity**.

> [!NOTE]
> Try greedy decoding and sampling on the same prompt. They choose tokens differently. Even a repeatable answer can contain a factual or syntax error.

---

### 1. Core Decoding Strategies & Equations

#### Temperature Scaling
Before applying softmax to logits \`z = [z₁, ..., z_V]\`, divide by **temperature \`T > 0\`**:
\`\`\`text
P_T(i) = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)
\`\`\`
- As \`T\` approaches zero from above, probability concentrates on the largest logit. Tied maxima share the mass. Use argmax directly for greedy decoding.
- **\`T = 1.0\`:** Unmodified model probabilities.
- **\`T > 1.0\`:** Flattens distribution (more random, higher risk of nonsense).

| Strategy | How Next Token Is Chosen | Deterministic? | Best For |
| --- | --- | --- | --- |
| Greedy | Choose a maximum logit directly | For fixed logits and tie handling | A repeatable baseline |
| **Beam Search (\`k\` beams)** | Track top \`k\` cumulative log-prob sequences | Yes | Machine translation, speech recognition |
| **Top-k Sampling** | Keep only the \`k\` highest-prob tokens, renormalize, sample | No | Simple bounded randomness |
| **Top-p (Nucleus) Sampling** | Keep smallest set of top tokens whose cumulative prob \`≥ p\` (e.g. \`0.9\`) | No | **General chat & creative writing** (adapts to certainty!) |

---

### 2. Why Top-p (Nucleus) Adapts Better Than Fixed Top-k

| Context Certainty | Example Prompt | Fixed \`top_k = 50\` Behavior | Adaptive \`top_p = 0.90\` Behavior |
| --- | --- | --- | --- |
| Concentrated | Suppose one token has probability 0.93 | Keeps up to 50 | Only the leading token is needed |
| Spread out | Suppose 100 tokens each have probability 0.01 | Keeps 50 by the tie rule | 90 tokens cover the required mass |

---

### 3. Worked Calculation: Temperature & Top-p on 4 Candidate Tokens

Suppose logits for 4 vocabulary tokens are \`[3.0, 2.0, 1.0, 0.0]\`:

| Token | Logit \`z\` | Prob at \`T = 0.5\` (Sharp) | Prob at \`T = 1.0\` (Normal) | Prob at \`T = 2.0\` (Flat) |
| --- | --- | --- | --- | --- |
| A | \`3.0\` | \`0.865\` | \`0.644\` | \`0.455\` |
| B | \`2.0\` | \`0.117\` | \`0.237\` | \`0.276\` |
| C | \`1.0\` | \`0.016\` | \`0.087\` | \`0.167\` |
| D | \`0.0\` | \`0.002\` | \`0.032\` | \`0.102\` |

Now apply **Top-p (\`p = 0.85\`)** at \`T = 1.0\`:
- Cumulative prob of \`[A]\` = \`0.644 < 0.85\` → keep **A** and continue.
- Cumulative prob of \`[A, B]\` = \`0.644 + 0.237 = 0.881 ≥ 0.85\` → **STOP!** Truncate **C** and **D** to \`0\`.
- Renormalized sampling probs: \`A = 0.644 / 0.881 = 0.731\`, \`B = 0.237 / 0.881 = 0.269\`.

---

### 4. Practical Decoding Presets by Task

| Task | Temperature | Top-p | Extra Controls |
| --- | --- | --- | --- |
| Structured extraction | Greedy or low positive sampling temperature | Omit for greedy | Validate against the schema |
| General Q&A / RAG Assistant | \`0.2 – 0.5\` | \`0.9\` | Stop sequences, \`max_tokens\` |
| Brainstorming / Creative Writing | \`0.7 – 1.0\` | \`0.9 – 0.95\` | Mild frequency/presence penalty |

---

### 5. Complete Python & NumPy Implementation (Temperature + Top-p)

\`\`\`python
import numpy as np

def softmax_temp(logits, temperature=1.0):
    z = np.asarray(logits, dtype=np.float64)
    if z.ndim != 1 or not z.size or not np.isfinite(z).all():
        raise ValueError("Expected a finite, nonempty vector")
    if not np.isfinite(temperature) or temperature <= 0:
        raise ValueError("Use positive temperature or select argmax directly")
    z = (z - np.max(z)) / temperature
    exp_z = np.exp(z)
    return exp_z / np.sum(exp_z)

def top_p_filter(probs, p=0.85):
    probs = np.asarray(probs, dtype=float)
    if not 0 < p <= 1 or probs.ndim != 1 or not np.isfinite(probs).all() or (probs < 0).any() or not np.isclose(probs.sum(), 1):
        raise ValueError("Expected probabilities summing to one and 0 < p <= 1")
    order = np.argsort(-probs, kind="stable")
    sorted_p = probs[order]
    cum_p = np.cumsum(sorted_p)
    # Keep tokens until cumulative prob reaches p (always include first token crossing p)
    cutoff = int(np.searchsorted(cum_p, p)) + 1
    kept = order[:cutoff]
    filtered = np.zeros_like(probs)
    filtered[kept] = probs[kept]
    return filtered / filtered.sum()

logits = [3.0, 2.0, 1.0, 0.0]
for T in [0.5, 1.0, 2.0]:
    print(f"T={T:<3} probs:", np.round(softmax_temp(logits, T), 3).tolist())

p_norm = softmax_temp(logits, 1.0)
p_nuc  = top_p_filter(p_norm, p=0.85)
print("Top-p (0.85) at T=1.0:", np.round(p_nuc, 3).tolist())
# Output:
# T=0.5 probs: [0.865, 0.117, 0.016, 0.002]
# T=1.0 probs: [0.644, 0.237, 0.087, 0.032]
# T=2.0 probs: [0.455, 0.276, 0.167, 0.102]
# Top-p (0.85) at T=1.0: [0.731, 0.269, 0.0, 0.0]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np

logits = np.array([1000.0, 999.0, 998.0])

# WRONG: np.exp(1000.0) overflows float64 -> inf / inf = NaN!
# bad = np.exp(logits) / np.sum(np.exp(logits))  # [nan, nan, nan]

# RIGHT: subtract max(logits) before exp() — mathematically identical, zero overflow!
shifted = logits - np.max(logits)
good = np.exp(shifted) / np.sum(np.exp(shifted))
print("Stable softmax:", np.round(good, 4).tolist())
# Output: Stable softmax: [0.6652, 0.2447, 0.09]
\`\`\`

> [!TIP]
> Start with greedy selection or a positive sampling temperature. Change one setting at a time. Some APIs interpret zero as a request for greedy selection. Never divide logits by zero in the formula above.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Tunable Decoding | Limitations |
| --- | --- |
| Controls creativity vs. reliability without retraining the model | Greedy/beam search often falls into repetitive loops on open-ended prose |
| A grammar or schema can restrict the form of a completed answer | A valid SQL statement can refer to a missing column. Check names, values, permissions, refusals and incomplete outputs before use. |
| Speculative decoding can save time by verifying multiple proposals together | Speed depends on acceptance rate and verification cost. Exact sampling requires the correct acceptance and correction rule. |

**Real-world uses:** Structured API/JSON extraction, code generation, creative assistants, machine translation (beam search), and test-time compute (Best-of-N sampling + verifier).

---

### 8. Quick Interview & Revision Q&A

:::qa Why does greedy decoding sometimes produce worse sentences than beam search or sampling?
Greedy decoding commits irreversibly to the highest-probability token at step \`t\`, missing higher-probability multi-word phrases that start with a slightly lower-probability first word. On long prose, greedy also gets trapped in repetitive loops.
:::

:::qa How can speculative decoding preserve the target distribution?
A draft model proposes tokens for parallel verification. For sampling, accept a proposal with probability \`min(1, target_probability / draft_probability)\`. At the first rejection sample from the normalized positive part of target minus draft probabilities and discard the remaining draft. This correction preserves the target distribution under the algorithm’s assumptions.
:::

:::qa Why can \`temperature = 0\` still occasionally produce slightly different outputs across API calls?
Floating-point addition on GPUs is not strictly associative across different dynamic batch sizes or Mixture-of-Experts routing, which can flip near-tied top-2 logits.
:::
`,

  "nlp-90": `
## Plan a Context Budget for an LLM — Complete Guide

For models with a shared context window, plan space for the formatted request and generated reply. Check any separate input or output limits. Longer prompts can add cost and delay, and extra text may distract the model. Test representative requests.

> [!NOTE]
> **Context engineering** treats tokens like RAM in a systems budget: every section—system instructions, tool schemas, chat history, retrieved RAG chunks, and reserved output—gets an explicit **token cap**, **priority tier**, and **trimming policy**.

---

### 1. The LLM Context Budget Equation

\`\`\`text
Input_Tokens = System + Tool_Schemas + Few_Shot + Chat_History + RAG_Context + User_Query
Total_Budget = Input_Tokens + Reserved_Output + Safety_Margin  <=  Model_Context_Limit
\`\`\`

#### Cost & Latency Formulas
\`\`\`text
Request_Cost = (Input_Tokens / 1e6) * Price_In + (Output_Tokens / 1e6) * Price_Out
Time to first token includes queueing, processing the prompt and producing the first token.
\`\`\`
This simplified cost formula assumes one input and one output rate per million tokens. Use the current rates for the deployed model and account for cached tokens, extra services and other billable usage separately.

---

### 2. Priority Tiers & Trimming Policies

When a request exceeds the budget, trim **lowest-priority** sections first—never silently truncate system rules or the current user question!

| Priority | Section | Trimming Policy When Over Budget |
| --- | --- | --- |
| **P0 (Never Trim)** | System prompt + current user query + \`Reserved_Output\` | Hard-reserved first; reject/warn if user query alone exceeds remaining space |
| **P1 (Keep High-Signal)** | Active tool schemas & top-ranked RAG chunks | Drop lowest-relevance chunks or dynamically select only relevant tools |
| **P2 (Compressible)** | Older conversation turns | Rolling summary of old turns + keep last \`N\` turns verbatim |
| **P3 (Drop First)** | Few-shot examples / verbose metadata / HTML boilerplate | Strip formatting noise, drop extra examples first |

---

### 3. Worked Calculation: Designing a Production RAG Chat Budget

Suppose a model accepts 16,384 tokens but we choose a smaller total budget of 8,192. That budget alone guarantees neither cost nor latency.

| Component | Token Cap | Share | Calculation / Basis |
| --- | --- | --- | --- |
| System prompt & policy | \`600\` | \`7.3%\` | Fixed instructions |
| Tool definitions (3 tools) | \`450\` | \`5.5%\` | \`~150\` tokens per JSON schema |
| Current user query | \`500\` | \`6.1%\` | Validated max user input |
| Reserved output (\`max_tokens\`) | \`1,200\` | \`14.6%\` | Detailed answer + citations |
| Safety margin (\`5%\`) | \`410\` | \`5.0%\` | Chat template special tokens & variance |
| **Fixed / Reserved Subtotal** | **\`3,160\`** | **\`38.6%\`** | Always protected first |
| **Remaining Flexible Pool** | **\`5,032\`** | **\`61.4%\`** | Split between RAG & History |
| ↳ Retrieved RAG chunks (top 8 × 400) | \`3,200\` | \`39.1%\` | Dropped from bottom rank if overflow |
| ↳ Chat history (summary + recent turns) | \`1,832\` | \`22.4%\` | Oldest turns summarized first |
| **Total Planned Budget** | **\`8,192\`** | **\`100.0%\`** | Fits this example. Measure queueing and prompt processing time separately. |

---

### 4. Long-Context Engineering Strategies Compared

| Strategy | How It Works | Pros | Cons |
| --- | --- | --- | --- |
| Sliding window | Keep recent turns | Simple. A token cap bounds prompt length. | A fixed number of turns alone can vary widely in length |
| **Rolling Summary** | Periodically summarize older turns into \`~300\` tokens | Preserves long-term intent cheaply | Extra summarization call; can lose exact numbers |
| **RAG + Reranking** | Retrieve top-50, rerank to top-6 clean chunks | High precision, low token waste | Depends on chunking & retrieval recall |
| Prefix caching | Reuse an identical eligible prefix when supported | May reduce repeated work | Depends on routing, prefix length and retention |

---

### 5. Python planner for a smaller 4,096-token request

Include tool definitions, templates and examples in \`system_toks\` for this simplified planner. Treat each history item as a complete exchange. The planner keeps a contiguous suffix of recent exchanges. Count the fully formatted prompt again before sending.

\`\`\`python
def pack_context_budget(
    window_limit,
    system_toks,
    user_toks,
    output_reserve,
    rag_chunks,      # list of (chunk_id, token_count) sorted by relevance desc
    history_turns,   # list of (turn_id, token_count) oldest -> newest
    safety_margin=200,
    rag_share=0.65,
):
    counts = [window_limit, system_toks, user_toks, output_reserve, safety_margin]
    counts += [n for _, n in rag_chunks] + [n for _, n in history_turns]
    if any(type(n) is not int or n < 0 for n in counts) or not window_limit or not 0 <= rag_share <= 1:
        raise ValueError("Invalid token budget or retrieval share")
    fixed = system_toks + user_toks + output_reserve + safety_margin
    if fixed > window_limit:
        raise ValueError(f"Fixed tokens ({fixed}) exceed window ({window_limit})!")

    flexible = window_limit - fixed
    rag_cap  = int(flexible * rag_share)

    kept_rag, used_rag = [], 0
    for cid, toks in rag_chunks:
        if used_rag + toks <= rag_cap:
            kept_rag.append(cid)
            used_rag += toks

    # Unused RAG tokens roll over into chat history!
    hist_cap = flexible - used_rag
    kept_hist, used_hist = [], 0
    for tid, toks in reversed(history_turns):  # keep most recent turns first
        if used_hist + toks <= hist_cap:
            kept_hist.append(tid)
            used_hist += toks
        else:
            break
    kept_hist.reverse()

    total_used = fixed + used_rag + used_hist
    return {
        "total_allocated": total_used,
        "headroom": window_limit - total_used,
        "kept_rag": kept_rag,
        "kept_history": kept_hist,
    }

plan = pack_context_budget(
    window_limit=4096,
    system_toks=500,
    user_toks=250,
    output_reserve=800,
    rag_chunks=[("docA", 600), ("docB", 550), ("docC", 500), ("docD", 450)],
    history_turns=[("t1", 400), ("t2", 450), ("t3", 350), ("t4", 300)],
)
for k, v in plan.items():
    print(f"{k:16s}: {v}")
# Output:
# total_allocated : 4000
# headroom        : 96
# kept_rag        : ['docA', 'docB']
# kept_history    : ['t2', 't3', 't4']
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: putting dynamic timestamp or user_id at line 1 of the system prompt!
# system_prompt = f"Current time: {now}. You are a helpful assistant... [5000 tokens of docs]"
# Early differences shorten the common prefix and may reduce reuse.

# RIGHT: keep the static prefix (instructions + static docs/tools) FIRST,
# and place dynamic per-request variables (timestamp, user query) at the END.
static_prefix = "You are a helpful assistant... [5000 tokens of static policy & tools]"
dynamic_suffix = "Current time: 2026-05-01T10:00Z | User question: How do I reset?"
print("Prefix characters, not tokens:", len(static_prefix))
\`\`\`

> [!WARNING]
> Keep reusable instructions stable when the serving system supports prefix caching. Preserve message roles and required ordering. Compare measured cache hits, latency and cost on representative traffic.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Explicit Context Budgeting | Limitations |
| --- | --- |
| Prevents sudden production 400/overflow crashes on long sessions | Over-aggressive trimming can drop a critical earlier user constraint |
| Cuts token costs and improves Time-to-First-Token latency | Exact token counting requires matching each provider's tokenizer |
| Keeps signal-to-noise ratio high (avoids "lost in the middle") | Summarization steps add minor extra latency and engineering state |

**Real-world uses:** Enterprise RAG assistants, coding agents navigating large repositories, multi-turn customer support bots, and cost-controlled high-volume document pipelines.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can sending \`100k\` tokens to a \`128k\`-window model still hurt answer quality?
The Lost in the Middle study found that changing the position of relevant information could change answer accuracy in the tasks tested. Check retrieval and answer quality at several positions with your own model and prompts.
:::

:::qa Why should you reserve \`output_reserve\` BEFORE filling RAG chunks and chat history?
With a shared limit, the output must fit alongside the formatted prompt. Allocate space before adding optional passages and verify the provider’s behavior if the request is too long.
:::

:::qa How do you structure a prompt to maximize LLM Prompt Caching?
Place completely **static** content first (system instructions, tool definitions, shared knowledge base), followed by **session-level** content (conversation history), and put **per-turn dynamic** content (timestamps, retrieved snippets, user query) last.
:::
`
});
