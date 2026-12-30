(()=>{
  const {register,seq,sum,plot,grid,table,bars,flow}=VisualLessons;
  register("pt-01",
    "Estimate tensor memory",
    "A batch of RGB images has four axes in the common channels-first layout. For 8 images of 32 × 32 pixels, the element count is 8 × 3 × 32 × 32 = 24,576. Float32 uses four bytes per value, so the input occupies 96 KiB. A device transfer can require another copy.",
    "This is the raw input size. Training also needs room for parameters, intermediate activations, gradients and optimizer state. Reserve space before selecting a batch size.",
    [["Images",1,16,4],["Side length (pixels)",16,64,32,16]],
    "Reach exactly 96 KiB of float32 input.",
    (n,s)=>{
     const k=n*3*s*s;
     return [flow(['Batch',n],['Channels',3],['Height × width',s+' × '+s],['Values',k]),{'Float32 KiB':k/256,'Float16 KiB':k/512},'Doubling both spatial dimensions multiplies the element count by four. Halving precision halves raw storage.',k===24576];
    });

  register("pt-02",
    "Reshape without changing the data",
    "Twelve entries can form three rows of four or four rows of three. Reshape preserves their sequence here. Transposition interchanges axes and changes which entries become neighbors in each row. Compare the first row after each operation to see why they are different.",
    "A reshape can be numerically valid while changing the meaning of a sample. Flatten only feature dimensions when the leading axis identifies examples.",
    [["Columns",2,6,3]],
    "Arrange the twelve entries into three full rows.",
    c=>{
     const n=Math.ceil(12/c),ok=12%c===0;
     return [grid(n,c,r=>r===0,(r,j)=>r*c+j<12?r*c+j:'–'),{Elements:12,'Shape':ok?n+' × '+c:'Invalid','Unused slots':n*c-12},ok?'The highlighted row contains the first '+c+' values. Reshape can infer the row count.':'Dashes show why this shape fails. Reshape cannot invent padding.',c===4];
    });

  register("pt-03",
    "Track accumulated gradients",
    "Take a parameter w and a sequence of losses w × 2, w × 3 and w × 4. Their derivatives with respect to w are 2, 3 and 4. Calling backward successively produces buffers of 2, 5 and 9. Clearing before each backward instead leaves 2, 3 and 4.",
    "When using micro-batches to approximate one large mean loss, account for the size of each micro-batch. Simply summing three equally sized mean gradients triples their scale.",
    [["Backward calls",1,5,2],["Clear before each (0 off · 1 on)",0,1,0]],
    "Accumulate a final gradient of 9.",
    (n,clear)=>{
     const a=seq(n,i=>i+2),g=a.map((x,i)=>clear?x:sum(a.slice(0,i+1)));
     return [bars(a.map((_,i)=>'Call '+(i+1)),g),{'Last derivative':a.at(-1),'Stored gradient':g.at(-1)},clear?'The buffer holds only the current derivative.':'The buffer contains '+a.join(' + ')+'.',g.at(-1)===9];
    });

  register("pt-04",
    "Inspect DataLoader sampling",
    "A dataset with ten examples and batch size four yields two full batches and one pair. Setting drop_last removes the last pair. Repeating this with a fixed order excludes exactly the same two examples each epoch. For validation that can systematically omit an entire subgroup.",
    "Shuffle changes ordering but must preserve the feature and label pair. Never shuffle the target array independently. For time-series forecasting check whether shuffling is appropriate.",
    [["Batch size",2,6,4],["Drop last (0 off · 1 on)",0,1,0]],
    "Produce three updates and omit exactly one example.",
    (b,d)=>{
     const k=d?Math.floor(10/b):Math.ceil(10/b),used=Math.min(10,b*k);
     return [grid(Math.ceil(10/b),b,(r,c)=>r*b+c<used,(r,c)=>r*b+c<10?r*b+c+1:'–'),{'Batches':k,'Used':used,'Omitted':10-used},'Highlighted sample IDs reach the model. '+(used<10?'The final incomplete batch is excluded.':'Every example is included.'),k===3&&used===9];
    });

  register("pt-05",
    "Inspect the weight layout",
    "PyTorch Linear stores one row of weights per output unit. For an input of width three and two output units the matrix shape is (2,3). The operation is xWᵀ + b. Keras Dense stores its corresponding kernel as (3,2). Transpose the kernel when transferring corresponding weights.",
    "Matching matrix shapes alone does not establish equivalent predictions. Match the order of input features, activation functions and biases too. Test with a fixed row.",
    [["Input width",1,6,3],["Output units",1,5,2]],
    "Match a Keras kernel of shape (2,4).",
    (f,h)=>[grid(h,f,r=>r===0,(r,c)=>'w'+(r+1)+(c+1)),{'PyTorch':h+' × '+f,'Keras':f+' × '+h,'With biases':(f+1)*h},'The first highlighted row contains all '+f+' weights feeding output one. Its bias is stored separately.',f===2&&h===4]);

  register("pt-06",
    "Debug a training step",
    "Use the same two examples as the TensorFlow lesson. The gradient of 2.5(w − 2)² is 5(w − 2). Starting at zero, the first gradient is −10. With learning rate 0.1, step moves the weight to 1. The next gradient is −5. If the previous value is still present, the buffer becomes −15 and the update overshoots to 2.5.",
    "For a fair framework comparison match the initial weights, loss reduction, bias settings, learning rate and batch order. Differences in those choices can dominate implementation differences.",
    [["Steps",1,6,2],["Clear gradients (0 off · 1 on)",0,1,0]],
    "Match Keras at step three with a final weight of 1.75.",
    (n,c)=>{
     const w=[0],ref=[0];let g=0;
     for(let i=0;i<n;i++){g=(c?0:g)+5*(w[i]-2);w.push(w[i]-.1*g);ref.push(ref[i]-.5*(ref[i]-2))}
     return [plot(seq(n+1),[['Keras reference',ref],['PyTorch loop',w]]),{Gradient:g,'Weight':w.at(-1),'Loss':2.5*(w.at(-1)-2)**2},c?'The curves overlap because both implementations apply the same update.':'Each new derivative adds to the previous buffer. Look at step two to see the first divergence.',n===3&&c===1];
    });

  register("pt-07",
    "Switch dropout into evaluation mode",
    "Consider four activations [1,2,3,4] and a dropout probability of 0.5. During training each retained activation is divided by 0.5 to preserve its expected value. For one example mask, [1,0,1,0], the output becomes [2,0,6,0]. During evaluation dropout passes every activation through unchanged.",
    "The mask here is fixed so you can compare the two modes. Real training draws a random mask. Disabling gradient tracking alone does not change a module’s training flag.",
    [["Evaluation mode (0 off · 1 on)",0,1,0],["Example mask",1,3,1]],
    "Restore every original activation without changing the input.",
    (e,m)=>{
     const a=[1,2,3,4],mask=[[1,0,1,0],[0,1,0,1],[1,0,0,1]][m-1],out=a.map((x,i)=>e?x:x*2*mask[i]);
     return [table(['Input','Keep','Output'],a.map((x,i)=>[x,e?'All':mask[i],out[i]])),{'Mode':e?'Evaluation':'Training','Output sum':sum(out)},e?'The mask has no effect in evaluation mode.':'Retained values are doubled. Equal sums can still hide different output vectors.',e===1];
    });

  register("pt-08",
    "Audit a checkpoint",
    "A linear layer with three inputs and two outputs expects a weight tensor shaped (2,3) and a bias shaped (2,). Saving the state dictionary captures both tensors. If you instantiate a layer with four inputs, the keys can still match while the saved weight cannot fit.",
    "Loading with strict=False can tolerate missing or unexpected keys, but a same-name tensor with an incompatible size still needs explicit handling. Rebuild the intended architecture before restoring a trusted checkpoint.",
    [["Restored inputs",1,6,4],["Restored outputs",1,5,3]],
    "Match both saved tensors.",
    (f,h)=>[table(['Key','Saved','Expected','Match'],[['weight','2 × 3',h+' × '+f,f===3&&h===2?'Yes':'No'],['bias','2',h,h===2?'Yes':'No']]),{'Saved values':8,'Model values':(f+1)*h,'Shapes':f===3&&h===2?'Match':'Mismatch'},'Bias length depends only on outputs. Weight shape depends on both inputs and outputs. Compare predictions after restoring.',f===3&&h===2]);
})();

