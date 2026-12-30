(()=>{
  const {register,seq,sum,avg,fmt,plot,table,bars}=VisualLessons;
  register("mlc-01",
    "Find the best constant predictor",
    "For outcomes 10, 12 and 14, predicting 12 produces residuals −2, 0 and 2. Squaring and averaging gives 8/3. Predicting 11 produces 11/3. Squared error penalizes a large miss more heavily than several small misses of equal total magnitude.",
    "The best constant depends on the objective. For absolute error, a median is optimal. Always evaluate the baseline with the same metric and split as the candidate.",
    [["Constant prediction",8,16,10]],
    "Minimize mean squared error.",
    p=>{
     const a=[10,12,14],e=a.map(y=>y-p);
     return [plot(['A','B','C'],[['Observed',a],['Prediction',a.map(()=>p)]]),{MSE:avg(e.map(x=>x*x)),'Mean residual':avg(e)},avg(e)>0?'The predictions are low on average.':avg(e)<0?'The predictions are high on average.':'The signed residuals balance at the sample mean.',p===12];
    });

  register("mlc-02",
    "Choose the validation boundary",
    "Suppose you retrain a weekly demand forecast after week four. Only observations 1, 2, 3 and 6 are available, giving a mean of 3. Learning a scaling rule on all six observations also incorporates a later jump to 12 and 18. Even without using future labels directly, this changes the training representation.",
    "If the model predicts two weeks ahead, features and labels may cross the split boundary. Exclude training examples whose labels would still be unknown at prediction time.",
    [["Training weeks",2,5,3]],
    "Reserve the last two weeks and calculate the training mean.",
    n=>{
     const a=[1,2,3,6,12,18],m=avg(a.slice(0,n));
     return [table(['Week','Demand','Role'],a.map((x,i)=>[i+1,x,i<n?'Train':'Validate']),n),{'Train mean':m,'All weeks':avg(a),'Held out':6-n},'The first unseen week is '+(n+1)+'. A scaler fitted on all rows would learn a mean of '+avg(a)+'.',n===4];
    });

  register("mlc-03",
    "Fit a line by hand",
    "Use ŷ = mx + b. At x = 2, a slope of 2 and intercept of 1 predict 5. If the measured value is 6, the residual is +1. The vertical gap at each point contributes its square to the loss. Changing the intercept shifts every prediction equally, while changing the slope moves the rightmost points more.",
    "A low average error can coexist with a systematic curve in the residuals. Look for runs of consecutive overestimates or underestimates.",
    [["Slope",0,4,1,0.25],["Intercept",-2,4,2,0.25]],
    "Find the line with mean squared error at most 0.4.",
    (m,b)=>{
     const x=seq(5),y=[1,3,6,6,9],pred=x.map(i=>m*i+b),r=y.map((v,i)=>v-pred[i]),loss=avg(r.map(t=>t*t));
     return [plot(x,[['Observed y',y],['Predicted y',pred]]),{MSE:loss,MAE:avg(r.map(Math.abs)),'At x = 2':pred[2]},'Residuals from left to right are '+r.map(fmt).join(', ')+'. A straight line cannot pass through all five points.',loss<=.400001];
    });

  register("mlc-04",
    "Choose a decision threshold",
    "Six cases have estimated positive probabilities from 0.1 to 0.95. At a cutoff of 0.5, cases with scores of 0.55, 0.8 and 0.95 are flagged. One is a false alarm. The true positive at 0.4 is missed. Lowering the cutoff recovers it while leaving the model itself unchanged.",
    "Selecting a threshold on the final test set makes its result optimistic. Set the threshold on validation data using the cost of each error.",
    [["Cutoff",0.1,0.95,0.5,0.05]],
    "Catch every positive while flagging at most four cases.",
    t=>{
     const scores=[.1,.3,.4,.55,.8,.95],truth=[0,0,1,0,1,1],flag=scores.map(v=>+(v>=t)),tp=sum(flag.map((v,i)=>v*truth[i]));
     return [table(['Score','Actual','Decision'],scores.map((v,i)=>[v,truth[i],flag[i]?'Flag':'Skip'])),{'Flagged':sum(flag),'Missed':3-tp,'False alarms':sum(flag)-tp},'The decision includes scores equal to '+t+'. Lower cutoffs increase or preserve the number of flags.',tp===3&&sum(flag)<=4];
    });

  register("mlc-05",
    "Change the geometry of distance",
    "Two neighbors lie at offsets (1,100) and (4,0) from a query. Initially the second is closer. Dividing the vertical coordinate by 100 makes the first distance √2. The choice of units effectively sets how much each feature influences a prediction.",
    "Apply the same training-derived transformation to new queries. A different scale at prediction time changes the metric after training.",
    [["Vertical divisor",1,100,5]],
    "Make A closer than B with a distance below 2.",
    d=>{
     const a=Math.hypot(1,100/d);
     return [bars(['Distance A','Distance B'],[a,4]),{'Scaled height':100/d,'Nearest':a<4?'A':'B'},'Distance A = √(1 + ('+fmt(100/d)+')²). B has zero vertical difference, so its distance remains 4.',a<2];
    });

  register("mlc-06",
    "When tree votes disagree",
    "Imagine a forest with three trees. Two assign a probability of 0.51 to class one. The third assigns 0.01. Counting hard decisions gives class one a majority, while averaging probabilities gives about 0.343 and selects class zero. Each tree contributes equally to the mean.",
    "Trees trained on nearly identical data can make correlated errors. Adding more similar trees may deliver little improvement. Check the validation curve as the forest grows.",
    [["Third probability",0,1,0.8,0.01]],
    "Make the probability average choose zero while two trees vote one.",
    p=>{
     const m=(1.02+p)/3;
     return [bars(['Tree 1','Tree 2','Tree 3','Average'],[.51,.51,p,m],1),{'Votes for 1':2+Number(p>=.5),'Mean score':m,'Class at 0.5':Number(m>=.5)},'Each 0.03 increase in the third probability raises the mean by 0.01.',m<.5];
    });

  register("mlc-07",
    "Read a confusion matrix",
    "A screening model sees 20 positive and 80 negative examples. The rows hold true classes and the columns hold decisions. Read across the positive row to calculate recall. Read down the predicted-positive column for precision. F1 combines them as 2TP / (2TP + FP + FN).",
    "Precision changes with class prevalence even when the true-positive and false-positive rates stay fixed. Evaluate on a population resembling actual use.",
    [["True positives",0,20,12],["False positives",0,30,10]],
    "Reach at least 90% recall and 80% precision.",
    (tp,fp)=>{
     const p=tp+fp?tp/(tp+fp):0,r=tp/20;
     return [table(['Actual','Predict +','Predict −'],[['Positive',tp,20-tp],['Negative',fp,80-fp]],0),{'Precision %':tp+fp?p*100:'Undefined','Recall %':r*100,'F1':2*tp/(20+tp+fp)},'Of 20 positives, '+(20-tp)+' were missed. '+fp+' of 80 negatives triggered a false alarm.',p>=.8&&r>=.9];
    });

  register("mlc-08",
    "Place two cluster centers",
    "Six observations lie at 1, 2, 3, 8, 9 and 10. Assign each to its nearest center, then replace each center by the mean of its assigned values. With groups of three, the means are 2 and 9. The sum of squared distances within those groups is 4.",
    "A cluster can attract no samples. An implementation must handle an empty group, often by choosing a new center. This exercise separates the allowed centers so both groups stay populated.",
    [["Center A",0,5,1],["Center B",6,11,10]],
    "Minimize the sum of squared distances.",
    (a,b)=>{
     const xs=[1,2,3,8,9,10],A=xs.filter(x=>x<=(a+b)/2),B=xs.filter(x=>x>(a+b)/2),s=sum(xs.map(x=>Math.min((x-a)**2,(x-b)**2)));
     return [table(['Group','Assigned points','Next center'],[['A',A.join(', '),avg(A)],['B',B.join(', '),avg(B)]]),{Boundary:(a+b)/2,Inertia:s},'The halfway point divides the line. Ties go to A. Move each center to its group mean to reduce or preserve inertia.',s===4];
    });
})();
