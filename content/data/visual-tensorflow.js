(()=>{
  const {register,seq,fmt,plot,grid,table,bars,flow}=VisualLessons;
  register("tf-01",
    "Inspect a batch one axis at a time",
    "A sensor sends temperature, humidity and pressure for each reading. A tensor with four readings has shape (4, 3). Indexing x[0] selects the first reading and drops the batch axis. Slicing x[:1] keeps a leading dimension of one. A layer expecting a batch may reject the first representation.",
    "Converting measurements to integers discards fractional values. Choose a floating type before scaling. Check the shape again after each reshape or slice.",
    [["Readings",1,6,3],["Features",1,5,2]],
    "Represent four readings with three measurements each.",
    (n,f)=>[grid(n,f,r=>r===0),{Shape:n+' × '+f,Rank:2,Elements:n*f},'The first row has shape ('+f+',) after indexing. Keeping it as a batch gives (1, '+f+').',n===4&&f===3]);

  register("tf-02",
    "Broadcast a feature offset",
    "The input is [[1,2],[3,4]]. Adding [10,20] aligns the two offsets with the columns. The result is [[11,22],[13,24]]. Reducing over the rows yields column means of 12 and 23. Reducing across columns instead gives one summary for each example.",
    "A vector of length two can silently apply to the wrong axis of a square table. To add one scalar per row, reshape that vector to (2,1).",
    [["First offset",0,20,10],["Second offset",0,20,20]],
    "Equalize column means at 10.",
    (a,b)=>[table(['Example','Feature A','Feature B'],[['Row 1',1+a,2+b],['Row 2',3+a,4+b],['Column means',2+a,3+b]],2),{'Mean A':2+a,'Mean B':3+b},'Each column mean moves exactly as far as its offset. The within-column differences stay fixed.',a===8&&b===7]);

  register("tf-03",
    "Inspect one GradientTape update",
    "A tape records how the loss depends on the current variable value. For (w − 5)² at w = 2 it returns −6. assign_sub subtracts the scaled derivative from the variable. At rate 0.1 this adds 0.6. The next iteration must recompute the loss at the updated weight.",
    "A tape records the forward computation inside its context. Computing the relevant loss before entering the context can leave no recorded path to differentiate.",
    [["Starting weight",0,10,2],["Step size",0.1,1,0.1,0.1]],
    "Reach weight 5 in one step from any other weight.",
    (w,r)=>{
     const g=2*(w-5),v=w-r*g;
     return [flow(['Variable',w],['Gradient',g],['Subtract',r*g],['Updated',v]),{'Loss before':(w-5)**2,'Loss after':(v-5)**2},'The tape computes '+g+'. The update is '+w+' − ('+fmt(r*g)+').',w!==5&&v===5];
    });

  register("tf-04",
    "Build a tf.data batch",
    "Seven samples become batches of sizes 3, 3 and 1 with batch size three. A loss averaged over each batch gives the last single example a full batch vote if you average the three numbers directly. Weight each batch mean by its actual sample count when calculating an epoch mean.",
    "A fixed batch size can simplify compiled shapes, but dropping the final partial batch during validation changes which observations contribute.",
    [["Samples",5,12,7],["Batch size",2,5,3]],
    "Create three full batches and no leftovers.",
    (n,b)=>{
     const k=Math.ceil(n/b),sizes=seq(k,i=>Math.min(b,n-b*i));
     return [grid(k,b,(r,c)=>r*b+c<n,(r,c)=>r*b+c<n?r*b+c+1:'–'),{'Batches':k,'Final size':sizes.at(-1),'Dropped if strict':n%b},'Each row is a batch. Its size is '+sizes.join(' → ')+' in sequence. Dashes are unused slots.',k===3&&n%b===0];
    });

  register("tf-05",
    "Design a Keras layer stack",
    "Two inputs connect to h hidden units. Each hidden unit owns two weights and a bias. The output has h incoming weights and one bias. This gives 3h + h + 1 parameters. Widening this network by one unit adds four parameters independently of batch size.",
    "Keras may build weights on the first call when no input shape is supplied. Declare the feature shape explicitly before inspecting the parameter count.",
    [["Hidden width",1,7,4]],
    "Build a network with exactly 25 trainable parameters.",
    h=>[VisualLessons.network(h),{'Hidden layer':3*h,'Output layer':h+1,'Total':4*h+1},'The lines represent '+(3*h)+' weights. Add '+h+' hidden biases and one final bias.',h===6]);

  register("tf-06",
    "Replay Keras fit",
    "For training rows x = [1,2] with y = 2x, the mean squared loss is 2.5(w − 2)². Its derivative is 5(w − 2). A full batch gives one update per epoch. Starting at zero with learning rate 0.1, the weights after three updates are 1, 1.5 and 1.75.",
    "The loss recorded by fit here is evaluated before that epoch’s single weight update. To check the final result directly, run another forward pass with the updated model.",
    [["Epochs",1,7,2],["Learning rate",0.05,0.35,0.1,0.05]],
    "Reproduce the notebook’s weight of 1.75 after three epochs.",
    (n,r)=>{
     const w=[0];for(let i=0;i<n;i++)w.push(w[i]-r*5*(w[i]-2));
     return [plot(seq(n+1),[['Weight after epoch',w],['Target',w.map(()=>2)]]),{'Weight':w[n],'Logged loss':2.5*(w[n-1]-2)**2,'New loss':2.5*(w[n]-2)**2},'The last epoch starts with weight '+fmt(w[n-1])+'. The optimizer changes it once.',n===3&&Math.abs(w[n]-1.75)<1e-6];
    });

  register("tf-07",
    "Decode binary logits",
    "A binary logit of 2 gives a sigmoid probability of roughly 0.881. A cutoff of 0.9 still rejects it. To decide directly in logit space use ln(t / (1 − t)) for threshold t. At t = 0.5 the boundary is zero, but at 0.9 it is about 2.197.",
    "Applying sigmoid twice compresses the score range. Pair a raw logit with a loss configured for logits and convert once when reporting probabilities.",
    [["Logit",-4,4,1,0.5],["Probability cutoff",0.1,0.9,0.5,0.1]],
    "Reject a positive logit greater than or equal to 2.",
    (z,t)=>{
     const p=1/(1+Math.exp(-z)),boundary=Math.log(t/(1-t));
     return [bars(['Probability','Cutoff'],[p,t],1),{'Logit cutoff':boundary,'Decision':Number(p>=t)},'Compare the raw score '+z+' against '+fmt(boundary)+' or compare its probability against '+t+'. Both give the same decision.',z>=2&&p<t];
    });

  register("tf-08",
    "Validate an exported model",
    "Use fixed reference inputs before saving. Run the same inputs through the restored model and compare each result. With absolute tolerance 0.001, a deviation of 0.0005 passes while 0.002 fails. Also inspect final decisions when outputs are near a threshold.",
    "A small numerical difference can flip a class at the decision boundary. Test both numerical closeness and the business outcome. This demonstration uses absolute tolerance only.",
    [["Change (thousandths)",0,8,4],["Tolerance (thousandths)",0,8,1]],
    "Pass the numeric check while changing a decision at 0.5.",
    (d,t)=>{
     const y=.499+d/1000;
     return [table(['Model','Score','Decision'],[['Original',.499,0],['Restored',y,Number(y>=.5)]],1),{'Max error':d/1000,'Numeric check':d<=t?'Pass':'Fail','Same class':d<1?'Yes':'No'},'A difference of '+fmt(d/1000)+' is compared to '+fmt(t/1000)+'. The original score is only 0.001 below the boundary.',d>=1&&d<=t];
    });
})();
