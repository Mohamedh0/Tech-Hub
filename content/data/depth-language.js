window.LessonDepth = window.LessonDepth || {};
Object.assign(window.LessonDepth, {
  "nlp-01": {
    "terms": [["Token","A unit of text recognized by a tokenizer, from a partial word to an entire word or symbol."],["Vocabulary","The fixed mapping between recognized pieces and their numeric IDs."]],
    "guide": "Compare “Dogs chase cats” with “Cats chase dogs.” A word-count representation is identical for these two sentences, but the ordered token lists differ. To preserve the distinction, store one ID per position. A tokenizer also decides what to do with case, punctuation and spaces. Write down those decisions and apply them consistently when processing new text.",
    "title": "Audit vocabulary coverage at two levels",
    "ref": "https://scikit-learn.org/stable/modules/feature_extraction.html",
    "theory": "Unknown-token rate counts missing occurrences. Unknown-type rate counts distinct missing forms. A single unfamiliar product name repeated many times can dominate the first measure. A collection of rare names can instead dominate the second. Break the report down by language and source. If the vocabulary is fitted on training text, measure coverage on untouched examples and keep the original text available for error analysis.",
    "question": "The input is “red red red blue green” and only red is known. What percentage of token occurrences are unknown?",
    "result": 40,
    "reason": "Two of five occurrences are missing. Counting distinct forms would produce two unknown types out of three, about 66.7%. One rate describes how often the model loses an input position. The other describes how much vocabulary variety is missing.",
    "program": "words='red red red blue green'.split()\nknown={'red'}\nprint('Unknown types',sorted(set(words)-known))\nanswer=100*sum(w not in known for w in words)/len(words)\nprint(answer)"
  },
  "nlp-02": {
    "terms": [["BPE","Byte-pair encoding, a way to build reusable symbols by repeatedly merging adjacent pairs."],["Context window","The number of token positions available to a model in one context."]],
    "guide": "Think of a word as a sequence of small pieces. With tokens for play, ing and er, the words playing and player can share play. Keeping frequent pieces together shortens sequences. Splitting rare strings lets the same vocabulary cover more inputs. A merge is applied only where its pieces are adjacent and in the specified order.",
    "title": "Budget the entire conversation",
    "theory": "A chat model may receive role markers, instructions, previous turns, tool responses and retrieved passages before your latest question. Count the final serialized prompt with the intended tokenizer. For models sharing a single limit between input and output, reserve generation space before selecting documents. Truncating blindly at a fixed character position may remove the question or a key exception. Record which passages were excluded and check retrieval quality.",
    "question": "A model has a shared capacity of 4,096 tokens. Instructions and conversation take 1,100, the question takes 180 and the response needs 768. How many complete 320-token passages fit if all framing costs are included?",
    "result": 6,
    "reason": "Subtract the three reservations to leave 2,048. Six passages occupy 1,920 and leave 128 tokens. A seventh would exceed the limit. If each passage needs a separate title, include its cost before dividing.",
    "program": "available=4096-1100-180-768\nanswer,remainder=divmod(available,320)\nprint('Unused tokens',remainder)\nprint(answer)"
  },
  "nlp-03": {
    "terms": [["Document frequency","The count of distinct documents that contain a term."],["Sparse vector","A vector with many zero entries, often represented by storing only nonzero values and their positions."]],
    "guide": "Build a tiny dictionary with the words blue, bike and apple. The document “blue bike” gets one count in each of the first two columns. “Blue apple” shares a color but misses the requested object. TF-IDF reduces the influence of terms that occur throughout the collection. A query must use exactly the same column ordering and learned weights as the documents.",
    "title": "Normalize document length before ranking",
    "ref": "https://scikit-learn.org/stable/modules/feature_extraction.html",
    "theory": "A dot product rewards a large coordinate even when many other coordinates point away from the query. L2 normalization divides each vector by its Euclidean length. The resulting dot product of two unit vectors is cosine similarity. For sparse text, compute only matching term contributions rather than materializing a dense vocabulary-sized table for each pair. Handle an all-unknown query separately because it has no direction.",
    "question": "A unit query is [1,0]. Document A is [3,4] and B is [2,0]. By how much does B’s normalized score exceed A’s?",
    "result": 0.4,
    "reason": "The raw scores are 3 and 2. Dividing by document lengths 5 and 2 yields 0.6 and 1. The ranking reverses because B lies entirely on the query axis. This illustrates normalization with fixed weights, independent of the particular IDF formula.",
    "program": "from math import hypot\na,b=[3,4],[2,0]\ndef score(v): return v[0]/hypot(*v)\nprint('Scores',score(a),score(b))\nanswer=score(b)-score(a)\nprint(answer)"
  },
  "nlp-04": {
    "terms": [["Embedding","A learned list of coordinates representing an item such as a token."],["Cosine similarity","A comparison of vector directions that divides the dot product by the product of their lengths."]],
    "guide": "An embedding lookup takes an ID and returns a row from a learned table. A sequence of five IDs produces five rows. To build a simple sentence representation, average the rows for real tokens. The result loses order. A Transformer can first adjust each token using the others, so the representation of “bank” can differ between a river and a loan.",
    "title": "Pool variable-length sequences with a mask",
    "theory": "Padding makes sentence lengths uniform for batching. Multiply each vector by a mask that is one for content and zero for padding. Sum along the sequence axis and divide by the count of real tokens. Padding embeddings can be nonzero, and contextual layers may produce nonzero outputs at padded positions. Decide how to handle an empty sentence. A zero result cannot be normalized to a direction for cosine retrieval.",
    "question": "The vectors are [2,4], [6,8] and [9,9]. The final position is padding. What is the second coordinate of the masked mean?",
    "result": 6,
    "reason": "The valid second coordinates are 4 and 8. Their sum is 12 and the correct denominator is 2. Zeroing the padded vector but still dividing by three would give 4, shrinking the representation. For a pure uniform rescaling, cosine stays unchanged while a raw dot product changes.",
    "program": "vectors=[[2,4],[6,8],[9,9]]\nmask=[1,1,0]\npooled=[sum(v*m for v,m in zip(col,mask))/sum(mask) for col in zip(*vectors)]\nprint(pooled)\nanswer=pooled[1]\nprint(answer)"
  },
  "nlp-05": {
    "terms": [["Dot product","Multiply corresponding entries and add the products to get one score."],["Attention head","One set of learned projections and attention calculations operating on a sequence."]],
    "guide": "Imagine resolving the word “it” in a short sentence. A query represents the information sought at that position. Every visible position supplies a key to compare and a value to contribute. First calculate one score per key, then turn those scores into weights that sum to one. Finally mix the values. The example illustrates the operation and does not assume a particular head specializes in pronouns.",
    "title": "Why attention scales by the square root",
    "theory": "Suppose query and key components are independent, centered and have variance one. Their dot product adds d products, each with variance one under these assumptions. The variance of the sum grows like d, so its standard deviation grows like √d. Dividing by √d keeps typical logits on a comparable scale across head widths. Very large score gaps can make softmax concentrate almost entirely on one key and weaken gradients.",
    "question": "A head has dimension 64. Its dot products are 16 and 8. After scaling, what is the probability of the first key? Round to three decimals.",
    "result": 0.731,
    "reason": "Divide both scores by 8, giving 2 and 1. Subtract the common maximum and the weights are proportional to 1 and exp(−1). The unscaled gap of 8 would yield roughly 0.9997 for the first key.",
    "program": "from math import sqrt,exp\na,b=[s/sqrt(64) for s in [16,8]]\nprint('Scaled scores',a,b)\nanswer=round(1/(1+exp(b-a)),3)\nprint(answer)"
  },
  "nlp-06": {
    "terms": [["Causal mask","A rule preventing a position from reading later positions."],["KV cache","Previously computed key and value tensors retained for reuse during generation."]],
    "guide": "Place the tokens “we read books” above three columns and beside three rows. Row two represents the position of read. It can look at we and read to predict books. Blocking later columns prevents it from reading books directly. During generation the same rule holds naturally because the next word has not been generated yet.",
    "title": "Estimate key-value cache memory",
    "ref": "https://huggingface.co/docs/transformers/en/kv_cache",
    "theory": "During autoregressive decoding, previously computed keys and values can be retained for each layer. A new query attends to those stored vectors instead of recomputing all earlier projections. For a dense cache, multiply batch size, sequence length, layer count, key-value head count, head dimension, two tensors and bytes per element. Grouped-query attention can use fewer key-value heads than query heads. Allocation overhead and temporary attention buffers are extra.",
    "question": "For one sequence of 1,024 tokens, 12 layers, 4 key-value heads per layer, dimension 64 and 2 bytes per element, how many MiB are needed for keys and values together?",
    "result": 12,
    "reason": "There are 12 × 4 × 64 = 3,072 elements for one token across layers for keys alone. Double for values and multiply by 2 bytes, giving 12,288 bytes per token. Multiplying by 1,024 and dividing by 1,048,576 gives 12 MiB.",
    "program": "layers,heads,width=12,4,64\nbytes_per_token=2*layers*heads*width*2\nprint('Bytes per token',bytes_per_token)\nanswer=bytes_per_token*1024/2**20\nprint(answer)"
  },
  "nlp-07": {
    "terms": [["Likelihood","The probability assigned by a model to the observed data for fixed model settings."],["Perplexity","The exponential of the average negative log probability, using natural logs."]],
    "guide": "Read the sentence one token at a time. Before revealing each next token, write down the probability the model gave it. A correct next token assigned 0.9 contributes a small penalty. At 0.01 it contributes a large one. The model receives credit for probability assigned to the actual continuation even when a different token would have won greedy decoding.",
    "title": "Aggregate perplexity across uneven sequences",
    "ref": "https://huggingface.co/docs/transformers/en/perplexity",
    "theory": "Perplexity is exponential in the mean negative log probability. To score a corpus, add total negative log likelihood across every scored token and divide by the total number of scored tokens before exponentiating. When a sliding context window overlaps previous text, use the overlap as context and mask labels that were already scored. Otherwise some tokens receive extra weight. Record context length and stride with the score.",
    "question": "One sequence has two scored tokens with perplexity 2. Another has six with perplexity 8. What is the combined token-weighted corpus perplexity? Round to three decimals.",
    "result": 5.657,
    "reason": "Convert the scores back to mean log losses using natural logs. The weighted mean is (2 ln 2 + 6 ln 8) / 8. Exponentiating gives about 5.657. Taking the arithmetic mean of the two perplexities would give 5 and ignores both the weights and the nonlinear transformation.",
    "program": "from math import log,exp\nsegments=[(2,2),(6,8)]\nloss=sum(n*log(p) for n,p in segments)\ncount=sum(n for n,p in segments)\nanswer=round(exp(loss/count),3)\nprint(answer)"
  },
  "nlp-08": {
    "terms": [["Temperature","A positive divisor applied to scores before softmax to control concentration."],["Nucleus sampling","Choosing among a high-probability set whose cumulative mass reaches a selected threshold."]],
    "guide": "Think of the probability distribution as a wheel divided into slices. A token with probability 0.5 occupies half the wheel. Greedy decoding always takes the largest slice. Sampling chooses a point on the wheel. Once a token is selected, the next distribution is recomputed from the new prefix. A small early change can therefore produce a very different continuation.",
    "title": "Compare fixed top-k with nucleus sampling",
    "ref": "https://huggingface.co/docs/transformers/en/generation_strategies",
    "theory": "Top-k keeps a fixed number of candidates. Nucleus sampling, or top-p, sorts candidates by descending probability and keeps the smallest prefix whose cumulative probability reaches the threshold. Renormalize the retained probabilities before drawing. A peaked distribution can leave just one token, while a flat distribution retains many. Temperature affects the probabilities used to choose that prefix, so the order of these operations matters.",
    "question": "Sorted probabilities are [0.50, 0.25, 0.15, 0.10]. With top-p = 0.8, what is the first token’s renormalized probability? Round to three decimals.",
    "result": 0.556,
    "reason": "The first two reach only 0.75. Adding the third reaches 0.90. The first token now receives 0.50/0.90. A fixed top-k of two would instead assign it 0.50/0.75. Both policies change the distribution even though they keep the same winner.",
    "program": "probs=[.50,.25,.15,.10]\nkept=[]\nfor p in probs:\n    kept.append(p)\n    if sum(kept)>=.8: break\nprint('Kept',kept)\nanswer=round(kept[0]/sum(kept),3)\nprint(answer)"
  }
});
