window.LessonDepth = window.LessonDepth || {};
Object.assign(window.LessonDepth, {
  "tf-01": {
    "terms": [["Tensor","A collection of values arranged along zero or more axes. A scalar has zero axes."],["Dtype","How each entry is represented, such as a 32-bit float or a 64-bit integer."]],
    "guide": "Read shape from the outside inward. A single temperature is a scalar. A list of temperatures for three hours is a vector. Put two days side by side as rows and the shape becomes (2,3). The values may all be numbers, but a type still determines whether fractional degrees can be represented. Decide on the units and precision before creating the tensor.",
    "title": "Distinguish static shapes from runtime dimensions",
    "theory": "A reusable model may accept any batch size but require exactly three features. A shape signature of (None,3) leaves the number of rows open. During graph construction the leading dimension may be unknown. At execution tf.shape reads the actual dimensions. To create a per-example buffer inside a traced function, use the runtime batch size. Reshaping must preserve the actual number of elements regardless of the signature.",
    "question": "An input with signature (None,3) arrives with 24 values. You reshape it into a matrix with six columns. How many rows remain?",
    "result": 4,
    "reason": "The original batch had eight rows. The new matrix has four. The reshape is legal because it preserves all 24 values, but each new row now mixes two samples. A valid shape can still have the wrong meaning.",
    "program": "elements=24\nprint('Original batch',elements//3)\nanswer=elements//6\nprint(answer)"
  },
  "tf-02": {
    "terms": [["Broadcasting","Applying an operation across compatible shapes by conceptually repeating smaller dimensions."],["Reduction","Combining several entries along an axis into one value, such as their sum."]],
    "guide": "Imagine a receipt with one row per item and one column per currency. A vector with one adjustment per currency can be applied to every row. Start by writing its shape beneath the matrix shape and line up the right edges. Two aligned dimensions can combine when equal or when one is 1. A missing leading dimension behaves like 1.",
    "title": "Detect accidental pairwise errors",
    "theory": "A prediction column shaped (B,1) and a target vector shaped (B,) can broadcast to (B,B) under ordinary subtraction. Each prediction is compared with every target. A final reduce_mean still returns a scalar and may hide the mistake. Check shapes before subtracting or explicitly expand the target’s trailing dimension. This matters especially in custom losses where you control the raw tensor operations.",
    "question": "Predictions are [[1],[3]] and targets are [1,3]. What is the mean squared error from directly subtracting them with broadcasting?",
    "result": 2,
    "reason": "The resulting differences are [[0,−2],[2,0]]. Squaring produces four entries summing to 8. The accidental mean is 2. With aligned target shape (2,1), both intended differences are zero.",
    "program": "p=[1,3]\ny=[1,3]\nerrors=[(a-b)**2 for a in p for b in y]\nprint('Pairwise errors',errors)\nanswer=sum(errors)/len(errors)\nprint(answer)"
  },
  "tf-03": {
    "terms": [["Gradient","The collection of partial derivatives of a scalar result with respect to its inputs."],["Jacobian","A table of derivatives with one row for each output component and one column for each input component."]],
    "guide": "A trainable variable stores the value you want to improve. A tape records how a calculation uses that variable. Perform a forward calculation inside the tape and ask for the gradient of one output with respect to the variable. Read the number before applying it. A zero gradient means a recorded path gave zero sensitivity. A missing gradient calls for a different diagnosis.",
    "title": "Differentiate a vector of losses",
    "ref": "https://www.tensorflow.org/guide/autodiff",
    "theory": "When GradientTape.gradient receives multiple target values, the default upstream weights are ones. The result corresponds to differentiating their sum. An explicit mean divides by the number of losses. A Jacobian instead keeps the derivatives of separate outputs. Choose the reduction before tuning your learning rate because changing batch size changes the scale of summed gradients.",
    "question": "Two sample losses are (w − 1)² and (w − 5)². At w = 2, what is the derivative of their mean?",
    "result": -2,
    "reason": "The individual derivatives are 2 and −6. Calling for their summed effect gives −4. Differentiating the mean gives −2. If batch size doubles by repeating the same two samples, the mean gradient stays fixed.",
    "program": "w=2\ngrads=[2*(w-y) for y in [1,5]]\nprint('Sum gradient',sum(grads))\nanswer=sum(grads)/len(grads)\nprint(answer)"
  },
  "tf-04": {
    "terms": [["Prefetch","Preparing upcoming data before the current training step has finished."],["Throughput","The amount of work completed per unit time, such as batches per second."]],
    "guide": "Treat a dataset as a recipe for producing the next example. A map operation transforms one element, batch groups examples, and prefetch prepares upcoming elements while the model works. The order changes the unit of work. For instance, shuffling after batching rearranges complete batches and preserves the pairs of examples inside each batch.",
    "title": "Place caching and prefetch deliberately",
    "ref": "https://www.tensorflow.org/guide/data_performance",
    "theory": "Cache an expensive deterministic decode before a random augmentation if you want fresh augmentation every epoch. Caching afterward can freeze the first random results. Prefetch improves throughput by overlapping stages. Under ideal overlap the slowest stage sets the steady-state interval, while the first batch still pays startup cost. Estimate the gain before increasing buffer sizes and measure memory as well as speed.",
    "question": "Preparing each batch takes 30 ms and training takes 50 ms. With perfect overlap after startup, how many milliseconds does processing five batches take?",
    "result": 280,
    "reason": "The first batch finishes after 80 ms. Four more finish 50 ms apart because training is slower. Sequential execution would take 400 ms. The gain comes from overlapping independent work, not reducing the cost of either operation.",
    "program": "ready=finished=0\nfor i in range(5):\n    ready+=30\n    finished=max(ready,finished)+50\n    print(i+1,finished)\nanswer=finished\nprint(answer)"
  },
  "tf-05": {
    "terms": [["Dense layer","A layer where each output unit receives every input feature."],["Concatenation","Joining tensors along one axis while keeping the other dimensions aligned."]],
    "guide": "Follow one input row through the network. Two features enter the first Dense layer. Each of its four neurons combines both features with a separate bias, producing four numbers. ReLU clips negative values. The last neuron reads all four results and produces a score. The final score still needs an interpretation determined by the training objective.",
    "title": "When a sequential stack becomes a graph",
    "theory": "Separate inputs sometimes need the same transformation. A shared encoder can process two descriptions before a comparison layer combines their outputs. In the Keras Functional API, calling the same layer instance twice reuses its variables. Creating two layers with identical settings produces independent parameters. Sharing imposes a common representation while still computing distinct activations for each input.",
    "question": "Two branches call the same Dense layer with 3 inputs, 5 outputs and bias. Their outputs are concatenated and passed to a one-unit Dense head with bias. How many distinct trainable scalars are there?",
    "result": 31,
    "reason": "The shared layer has (3 + 1) × 5 = 20 parameters. Concatenating creates ten features without adding trainable weights. The head adds 10 + 1 = 11. Two independent encoders would instead bring the total to 51.",
    "program": "def dense(n,m): return (n+1)*m\nencoder=dense(3,5)\nhead=dense(10,1)\nprint('Independent',2*encoder+head)\nanswer=encoder+head\nprint(answer)"
  },
  "tf-06": {
    "terms": [["Optimizer","The rule and stored state used to turn gradients into changes to parameters."],["Metric","A quantity used to monitor performance, such as accuracy or mean absolute error."]],
    "guide": "Think of compile as specifying three decisions. The loss tells the optimizer what to minimize. The optimizer tells it how to change weights. Metrics tell you what to watch. Adding an accuracy metric to a model trained on cross-entropy does not make the optimizer differentiate accuracy. During fit, read both training and validation values before deciding whether another epoch is worthwhile.",
    "title": "Reconcile a training log with final evaluation",
    "theory": "During an epoch, training batches are evaluated at successive parameter values. After the epoch, evaluate uses the final weights, usually with training-only effects disabled. Even on the identical examples, the resulting metric can differ. To isolate a logging discrepancy, fix the order, disable stochastic behavior and compute per-example errors at the final weights.",
    "question": "Two single-sample batches both target 4. At the time each batch runs, the predictions are 0 and 2. After both updates, the final model predicts 3 on both samples. How much higher is the mean training squared error than the final evaluation error?",
    "result": 9,
    "reason": "During training the squared errors are 16 and 4, averaging 10. With the final weights both errors are 1. The gap of 9 reflects when the predictions were made. This example assumes equal weights and no additional loss terms.",
    "program": "y=4\ndef mse(pred):\n    return sum((v-y)**2 for v in pred)/len(pred)\nanswer=mse([0,2])-mse([3,3])\nprint(answer)"
  },
  "tf-07": {
    "terms": [["Odds","Probability divided by one minus probability. A probability of 0.8 means odds of four to one."],["Sigmoid","A smooth function that maps a real score into the interval between zero and one."]],
    "guide": "A logit can be any real number. The sigmoid maps it into a value between zero and one. If a model already includes sigmoid as its last activation, the returned number is on the probability scale. If the final Dense layer has no activation, it returns a raw score. Look at the model definition and loss settings together before choosing a decision rule.",
    "title": "Prior shifts and calibrated odds",
    "ref": "https://scikit-learn.org/stable/modules/calibration.html",
    "theory": "Suppose a classifier was trained on a balanced sample while positives are rare in deployment. Under pure prior shift, the feature distribution within each class stays fixed. Bayes’ rule then adjusts posterior odds by the ratio of deployment prior odds to training prior odds. This correction assumes calibrated training probabilities and stable class-conditional distributions. Verify both assumptions on deployment data.",
    "question": "A balanced training sample yields a calibrated probability of 0.8 for one case. Deployment prevalence is 0.2. Under pure prior shift what is the adjusted probability?",
    "result": 0.5,
    "reason": "The original odds are 4 to 1. Training prior odds are 1, while deployment prior odds are 0.2/0.8 = 0.25. Multiplying gives adjusted odds of 1, corresponding to probability 0.5.",
    "program": "def odds(p): return p/(1-p)\nadjusted=odds(.8)*odds(.2)/odds(.5)\nanswer=round(adjusted/(1+adjusted),6)\nprint(answer)"
  },
  "tf-08": {
    "terms": [["Serialization","Converting model structure and values to a representation that can be stored and loaded."],["Tolerance","The maximum numerical discrepancy allowed by a comparison rule."]],
    "guide": "Save a model after a known prediction. Reload it in a fresh process and repeat the prediction from the original raw input. If training divided every value by 255, the restored workflow must do that exactly once. Store the class names in their original order. Otherwise the same scores may be displayed under different labels.",
    "title": "Compare outputs at several scales",
    "ref": "https://www.tensorflow.org/guide/keras/serialization_and_saving",
    "theory": "An absolute tolerance is useful near zero. A relative tolerance grows with the size of the reference. One common rule accepts an entry when its absolute error is no greater than atol + rtol × abs(reference). Apply it per entry and log both the largest error and the first failing case. Check predicted labels too, especially when two class scores are nearly tied.",
    "question": "Use absolute tolerance 0.01 and relative tolerance 0.001. References are [0,100,1000]. The restored outputs are [0.02,100.08,1000.9]. How many entries pass?",
    "result": 2,
    "reason": "Allowed differences are 0.01, 0.11 and 1.01. The first observed difference of 0.02 fails. The remaining two fit their scale-dependent limits. Passing this numerical check still leaves preprocessing and label ordering to verify.",
    "program": "ref=[0,100,1000]\nrestored=[.02,100.08,1000.9]\nok=[abs(x-y)<=.01+.001*abs(x) for x,y in zip(ref,restored)]\nprint(ok)\nanswer=sum(ok)\nprint(answer)"
  }
});
