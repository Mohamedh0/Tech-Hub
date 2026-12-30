(()=>{
  const {register,seq,sum,fmt,plot,grid,bars,flow}=VisualLessons;
  register("dln-01",
    "Trace a dense layer",
    "A batch of three rows with two features enters a layer of four neurons. Multiply the 3 × 2 inputs by a 2 × 4 matrix and add four shared biases. The output contains twelve activations, while the layer owns only twelve parameters. These equal counts are a coincidence. Double the batch and only the activation count doubles.",
    "One input row still needs a batch axis in many training pipelines. Inspect shape before flattening because merging examples can silently mix their features.",
    [["Batch size",1,6,3],["Hidden units",1,6,4]],
    "Produce 20 activations using only 12 parameters.",
    (b,h)=>[flow(['Input',b+' × 2'],['Weights','2 × '+h],['Output',b+' × '+h])+grid(b,h,(_r,c)=>c===0),{Activations:b*h,Parameters:3*h},'Each highlighted cell uses the same two weights and bias of the first unit. Rows represent separate samples.',b*h===20&&3*h===12]);

  register("dln-02",
    "Move the bend in a ReLU",
    "Consider h = max(0, 2x − 4). For x below 2 the preactivation is negative and the output stays zero. Above 2 the slope is 2. The bias moves the turning point while the weight controls the slope. Adding several units lets a network assemble a piecewise linear function.",
    "A unit that receives only negative preactivations has no local ReLU gradient on those samples. Inspect the fraction of active units when training stalls.",
    [["Weight",1,3,1],["Bias",-6,2,-1]],
    "Make the bend occur at x = 2 and the output at x = 4 equal 4.",
    (w,b)=>{
     const xs=seq(9,i=>i-4),z=xs.map(x=>x*w+b),h=z.map(x=>Math.max(0,x));
     return [plot(xs,[['Before activation',z],['ReLU',h]]),{'Bend x':-b/w,'Active values':h.filter(x=>x>0).length,'At x = 4':h[8]},'The preactivation crosses zero at −bias / weight. Negative values are clipped to zero.',-b/w===2&&h[8]===4];
    });

  register("dln-03",
    "Redistribute probability with temperature",
    "Divide each logit by a positive temperature before applying softmax. At temperature 1, logits [2, 1, 0] give the first class about 66.5%. At 0.5 the gap doubles and its probability rises to roughly 86.7%. A positive scale preserves the winning class.",
    "A sharper distribution expresses greater confidence without adding evidence. Evaluate calibration separately by comparing predicted confidence with observed frequencies.",
    [["Temperature",0.25,3,1,0.25]],
    "Give class A more than 85% but less than 95%.",
    t=>{
     const a=[0,-1,-2].map(x=>Math.exp(x/t)),p=a.map(x=>100*x/sum(a));
     return [bars(['A (%)','B (%)','C (%)'],p,100),{'Winner':'A','A (%)':p[0],'Total (%)':sum(p)},'After subtracting the maximum, the scores are 0, '+fmt(-1/t)+' and '+fmt(-2/t)+'. Their exponentials are normalized together.',p[0]>85&&p[0]<95];
    });

  register("dln-04",
    "Measure the price of confidence",
    "Cross-entropy for the correct class is −ln(p). When p falls from 0.8 to 0.4, the penalty rises by ln(2). Halving it again adds the same amount. A few predictions near zero can dominate the average even with high accuracy.",
    "For very small probabilities, taking a logarithm after a rounded softmax can produce infinities. Prefer the combined logits-aware loss when available.",
    [["True-class probability",0.1,1,0.5,0.1]],
    "Get below 0.25 loss while keeping the probability below 1.",
    p=>{
     const x=seq(10,i=>(i+1)/10),loss=-Math.log(p);
     return [plot(x,[['Negative log probability',x.map(v=>-Math.log(v))]],Math.round(10*p)-1),{Probability:p,Loss:loss},'A perfect prediction approaches zero loss. Halving this probability would add about 0.693.',loss<.25&&p<1];
    });

  register("dln-05",
    "Trace the chain rule",
    "Let x = 3, y = 5 and prediction = wx. At w = 1 the error is −2. The squared loss sends a derivative of −4 back to the prediction. Multiplying by the input 3 gives a weight gradient of −12. At a learning rate of 0.1 the weight becomes 2.2, crossing the minimum but still reducing loss.",
    "A negative gradient means the loss decreases locally as the weight increases. It does not guarantee that a large step in that direction improves the model.",
    [["Weight",0,3,1,0.1]],
    "Find a weight with positive gradient and loss below 0.1.",
    w=>{
     const e=w*3-5;
     return [flow(['Weight',w],['Multiply by 3',w*3],['Subtract 5',e],['Square',e*e]),{'∂L / ∂ŷ':2*e,'∂ŷ / ∂w':3,'∂L / ∂w':6*e},'Backward pass · '+fmt(2*e)+' × 3 = '+fmt(6*e)+'. A small descent step moves '+(e>0?'left.':'right.'),e>0&&e*e<.1];
    });

  register("dln-06",
    "Follow gradient descent",
    "For L = (w − 3)², update w by subtracting 2η(w − 3). This multiplies the distance from the optimum by 1 − 2η each step. A rate of 0.5 reaches the target immediately. Rates between 0.5 and 1 alternate sides and converge. Above 1 the error grows.",
    "A learning rate that works for this quadratic may fail on a sharper loss surface. Check both the loss curve and the size of parameter changes.",
    [["Learning rate",0.1,1.2,0.2,0.1]],
    "Cross the optimum on step one and finish within 0.1 of it after six steps.",
    lr=>{
     const w=[0];for(let i=0;i<6;i++)w.push(w[i]-2*lr*(w[i]-3));
     return [plot(seq(7),[['Weight by step',w],['Target',seq(7,()=>3)]]),{'First step':w[1],'Final weight':w[6],'Final loss':(w[6]-3)**2},lr>1?'The oscillations grow with each update.':lr===1?'The weight alternates without improving.':lr>.5?'The weight overshoots but the error shrinks.':'The weight approaches the target from below or lands on it.',w[1]>3&&Math.abs(w[6]-3)<.1];
    });

  register("dln-07",
    "Slide an edge detector",
    "The two weights [−1, 1] calculate the second value minus the first. A positive result marks a rise and a negative result marks a fall. Sliding this detector one position at a time produces five responses from six observations. Only two weights are used across all windows.",
    "Changing stride changes which windows are examined. A stride of two here skips the rise between positions two and three.",
    [["Window start",1,5,1]],
    "Locate the largest upward jump.",
    i=>{
     const a=[1,2,8,7,4,6],v=a[i]-a[i-1];
     return [grid(1,6,(_,c)=>c===i-1||c===i,(_,c)=>a[c])+flow(['First × −1',-a[i-1]],['Add second',a[i]],['Response',v]),{'Start':i,'End':i+1,'Change':v},'The selected pair gives '+a[i]+' − '+a[i-1]+' = '+v+'. The filter is reused unchanged.',v===6];
    });

  register("dln-08",
    "Choose the checkpoint",
    "After each epoch, record losses on the training and validation sets. At epoch four the validation loss bottoms out. Two subsequent epochs reduce the training objective but worsen validation. With patience two and no minimum improvement threshold, stop after the second miss and restore the best checkpoint.",
    "Small validation sets produce noisy curves. Avoid selecting the stopping rule by repeatedly inspecting the final test set.",
    [["Epoch",1,8,2]],
    "Select the checkpoint that should be restored.",
    n=>{
     const a=[.95,.68,.48,.34,.25,.17,.12,.08],v=[1,.75,.62,.5,.53,.59,.68,.8];
     return [plot(seq(8,i=>i+1),[['Training',a],['Validation',v]],n-1),{Epoch:n,'Validation loss':v[n-1],Gap:v[n-1]-a[n-1]},n>4?'Training loss keeps falling while validation loss rises.':n===4?'This is the lowest validation loss in the run.':'Both losses still have room to fall.',n===4];
    });
})();
