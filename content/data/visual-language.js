(()=>{
  const {register,seq,sum,avg,fmt,grid,table,bars,flow}=VisualLessons;
  register("nlp-01",
    "Build a vocabulary from text",
    "The example corpus ranks words by frequency. The first four vocabulary slots contain read, books, we and daily. A rare word outside the vocabulary is assigned zero. Increasing the number of entries improves coverage here, but does not teach the model anything about what an unfamiliar word means.",
    "Freezing vocabulary entries before evaluation avoids accidental changes to the ID mapping. Save the tokenizer together with the model that learned those IDs.",
    [["Vocabulary entries",1,6,2],["Words in the prompt",3,6,6]],
    "Encode all six words with no unknowns using the smallest possible vocabulary.",
    (n,m)=>{
     const vocab=['read','books','we','daily','new','stories'],words='we read new books daily daily'.split(' ').slice(0,m),ids=words.map(w=>vocab.slice(0,n).indexOf(w)+1),count=ids.filter(x=>!x).length;
     return [table(['Position','Token','ID'],words.map((w,i)=>[i,w,ids[i]||'0 · unknown'])),{'Unknowns':count,'Coverage %':100*(m-count)/m},'Available vocabulary · '+vocab.slice(0,n).join(', ')+'. Each repeated token uses the same ID.',m===6&&n===5];
    });

  register("nlp-02",
    "Watch subword merges",
    "Start with banana split into characters. Merge a and n wherever they occur together. Next merge an with the following an to form anan. Finally combine b with anan. These are illustrative rules. A trained tokenizer learns its merge ordering across a much larger corpus.",
    "The lab reserves one slot per token in a shared context window. Real requests may also include framing tokens and extra instructions. Leave room for the response when planning the input.",
    [["Applied merge rules",0,3,0],["Total token budget",4,10,6]],
    "Use two merge rules and leave exactly four slots for generation.",
    (m,n)=>{
     const a=[['b','a','n','a','n','a'],['b','an','an','a'],['b','anan','a'],['banan','a']][m];
     return [flow(...a.map((s,i)=>['Token '+(i+1),s])),{'Input tokens':a.length,'Free slots':Math.max(0,n-a.length),'Over budget':Math.max(0,a.length-n)},'Join the pieces and the text is still banana. '+(n<a.length?'The current input does not fit.':'The remaining slots can hold generated tokens.'),m===2&&n-a.length===4];
    });

  register("nlp-03",
    "When a rare term wins",
    "Search for a part number in a catalog of ten documents. The common word manual appears once in every document, so its smoothed IDF is 1. A part number in just one document has a multiplier of 1 + ln(11/2). With raw term counts, a common term repeated three times can still outweigh it.",
    "This visualization compares unnormalized TF-IDF weights within a document. Search systems can also normalize whole vectors before comparing documents. That changes the contribution of document length.",
    [["Documents with part number",1,10,7],["Occurrences of manual",1,4,2]],
    "Keep two occurrences of manual and make one part number outweigh both.",
    (d,n)=>{
     const w=1+Math.log(11/(1+d));
     return [bars(['Part number','Manual'],[w,n],4),{'Rare term IDF':w,'Common IDF':1,'Difference':w-n},'One occurrence of the part number contributes '+fmt(w)+'. Repeating manual contributes '+n+' before normalization.',n===2&&w>n];
    });

  register("nlp-04",
    "Rotate an embedding",
    "Let the query point right along the horizontal axis. A candidate vector at 60 degrees has cosine 0.5 regardless of its length. At 90 degrees the dot product becomes zero. Past 90 degrees the direction is opposed and cosine becomes negative.",
    "These are illustrative coordinates. Real embeddings have many dimensions. Apparent distances in a two-dimensional projection can misrepresent their original relationships.",
    [["Angle in degrees",0,180,45,15],["Candidate length",1,4,3]],
    "Find cosine 0.5 with a candidate vector twice as long as the unit query.",
    (a,n)=>{
     const rad=a*Math.PI/180,c=Math.cos(rad),x=200+n*37*c,y=175-n*37*Math.sin(rad);
     const svg='<svg viewBox="0 0 400 212" role="img" aria-label="Candidate at '+a+' degrees"><path d="M30 175H370M200 12V194" stroke="var(--border-strong)" stroke-width="2"/><path d="M200 175H237" stroke="var(--accent)" stroke-width="7"/><path d="M200 175L'+x+' '+y+'" stroke="var(--contrast)" stroke-width="4"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="var(--contrast)"/><circle cx="200" cy="175" r="5" fill="currentColor"/><text x="252" y="201" fill="var(--accent)" font-size="15">Query →</text><text x="'+x+'" y="'+(y-10)+'" text-anchor="middle" fill="var(--contrast)" font-size="15">Candidate</text></svg>';
     return [svg,{'Angle':a+'°','Dot product':n*c,Cosine:c},'Dot product = length × cosine. Dividing by length cancels the scale of the green vector.',a===60&&n===2];
    });

  register("nlp-05",
    "Direct attention toward a token",
    "Consider the phrase cats chase mice. Imagine the current query scores these keys as [0, 1, 0] after scaling. The associated scalar values are 2, 8 and 2. Equal scores would give one third of the mass to each position, so the output would be 4. Increasing the middle score moves the result toward 8.",
    "This is one head and a single query with illustrative scores. An attention weight describes one mixing operation. It cannot by itself establish why the entire model made a prediction.",
    [["Middle score",-2,4,1,0.25],["Middle value",2,10,8]],
    "Give chase over 80% of the weight while making the mixed result exactly 2.",
    (s,v)=>{
     const d=Math.exp(s)+2,w=Math.exp(s)/d;
     return [bars(['cats','chase','mice'],[100/d,100*w,100/d],100),{'Middle weight %':100*w,'Mixed result':2+(v-2)*w},'The middle score sets its share of attention. Its value determines what that share contributes to the output.',w>.8&&v===2];
    });

  register("nlp-06",
    "Reveal the causal triangle",
    "Read the row as the position making a query and the column as a position supplying a key. For the third token, columns one through three are visible. The hidden upper triangle blocks all future positions. When the scores are equal, the available entries receive equal probability.",
    "The diagonal is allowed because the prediction target starts one position later. A padding mask solves a separate problem and may also be required for batches containing sequences of different lengths.",
    [["Sequence length",3,7,5],["Query position",1,7,2]],
    "Use six tokens and select the row with four visible positions.",
    (n,q)=>{
     const pos=Math.min(n,q);
     return [grid(n,n,(r,c)=>r===pos-1&&c<=r,(r,c)=>c>r?'×':r===pos-1?'1/'+pos:'·'),{'Visible keys':pos,'Blocked here':n-pos,'Total allowed':n*(n+1)/2},(q>n?'The query is clamped to the final row. ':'')+'The highlighted row predicts token '+(pos+1)+'. Each × blocks a future key before normalization.',n===6&&q===4];
    });

  register("nlp-07",
    "Score a sequence one token at a time",
    "The model reads a start marker and predicts we, then read, then books. Their assigned probabilities are 0.8, 0.5 and a value you control. Multiplying them gives the sequence probability. Averaging the negative logs gives a length-normalized loss, so one surprising token can drive a noticeable increase.",
    "Perplexity depends on how text is tokenized. Also exclude any prompt positions that are outside the evaluation task. A language model can give high probability to a false claim.",
    [["Probability of books",0.05,1,0.2,0.05]],
    "Reduce perplexity below 1.5.",
    p=>{
     const a=[.8,.5,p],loss=a.map(x=>-Math.log(x)),pp=Math.exp(avg(loss));
     return [bars(['we','read','books'],loss,3),{'Sequence P':.4*p,'Mean loss':avg(loss),Perplexity:pp},'Each bar is a negative log probability. A shorter bar means the model assigned more probability to the observed token.',pp<1.5];
    });

  register("nlp-08",
    "Tune the next-token distribution",
    "After the prefix the sky is, four illustrative logits are 3 for blue, 2 for clear, 1 for dark and 0 for green. At temperature one, filtering to two choices first gives blue about 73% of the probability. Changing temperature adjusts the odds of the retained choices.",
    "A sampling distribution describes possible next tokens. One sampled sentence cannot establish the underlying probabilities. Inspect many draws with the same prompt and a fixed model.",
    [["Temperature",0.25,2,1,0.25],["Top k",1,4,4]],
    "Keep exactly two candidates and give blue between 85% and 90% probability.",
    (t,k)=>{
     const a=seq(4,i=>i<k?Math.exp(-i/t):0),p=a.map(v=>100*v/sum(a));
     return [bars(['blue','clear','dark','green'],p,100),{'Candidates':k,'Blue %':p[0],'Other %':100-p[0]},k===1?'The distribution collapses to the highest-scoring token.':'After filtering, the remaining probabilities sum to 100%. The highest score still belongs to blue.',k===2&&p[0]>85&&p[0]<90];
    });
})();
