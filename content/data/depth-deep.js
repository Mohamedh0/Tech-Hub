window.LessonDepth = window.LessonDepth || {};
Object.assign(window.LessonDepth, {
  "dln-01": {
    "terms": [["Parameter","A value the model can learn, such as a weight or bias."],["Activation","A value produced inside the network for a particular input."]],
    "guide": "Picture one row as a house described by area and age. One neuron reads both numbers, multiplies them by two learned weights, adds the products and includes a bias. A second neuron reads the same house with different weights. Stacking the two results creates two learned features. Adding more houses adds rows. Adding more neurons adds columns.",
    "title": "Separate training memory from model size",
    "theory": "Parameters stay fixed in number when you change the batch size. Activations, the intermediate values produced for each example, generally grow with it. During training the backward pass often needs saved inputs or activations. Parameter gradients and optimizer state take additional memory. Estimate each category separately. A small weight file can still describe a network that uses considerable working memory on a large batch.",
    "question": "A dense layer emits 512 float32 features per example for 64 examples. How many KiB does that one output tensor occupy, using 4 bytes per value and 1,024 bytes per KiB?",
    "result": 128,
    "reason": "Multiply 64 by 512 to get 32,768 values. Four bytes per value gives 131,072 bytes. Dividing by 1,024 yields 128 KiB. Doubling the batch doubles this output even if the parameter count is unchanged.",
    "program": "batch,width=64,512\nelements=batch*width\nprint('Values',elements)\nanswer=elements*4/1024\nprint(answer)"
  },
  "dln-02": {
    "terms": [["Affine transformation","A weighted linear combination followed by adding a bias."],["ReLU","Rectified linear unit. Its output is the larger of zero and its input."]],
    "guide": "Try two simple rules in sequence. First double a number and add one. Then triple that result and subtract four. The combined result is 6x − 1, still a straight line. Insert a ReLU between the rules and every negative intermediate result becomes zero. The final response can now be flat in one region and sloped in another.",
    "title": "Construct a bounded response from two ReLUs",
    "theory": "Define f(x) = ReLU(x − 1) − ReLU(x − 4). Below 1 both units are silent. Between 1 and 4 only the first responds, giving slope one. Above 4 both units grow at the same rate, so subtraction cancels their slopes and leaves a plateau. A network can assemble a piecewise linear response by learning where these bends occur and how much each contributes.",
    "question": "For this function, what is f(7) − f(2)?",
    "result": 2,
    "reason": "At 7 the units produce 6 and 3, leaving 3. At 2 they produce 1 and 0, leaving 1. The difference is 2. The plateau also means that changing an already large input slightly has no effect on this output.",
    "program": "def f(x):\n    return max(0,x-1)-max(0,x-4)\nprint([(x,f(x)) for x in range(8)])\nanswer=f(7)-f(2)\nprint(answer)"
  },
  "dln-03": {
    "terms": [["Logit","A raw class score before conversion to probabilities."],["Softmax","A function that turns a set of scores into positive shares summing to one."]],
    "guide": "Suppose three classes receive scores 2, 1 and 0. The largest score identifies the winner, but the values do not yet describe shares of a whole. Exponentiation makes every value positive. Dividing each by their common sum makes the shares add to one. The classes compete, so raising one score reduces the other shares even when their raw scores stay fixed.",
    "title": "Read score differences as log odds",
    "theory": "For two softmax outputs i and j, their common denominator cancels when you divide them. The resulting probability ratio is exp(zᵢ − zⱼ). This makes score differences interpretable. Adding another class reduces the probability mass available to these two, but it cannot change their ratio if their scores stay fixed. This property also explains why subtracting the largest logit is safe.",
    "question": "If class A’s logit exceeds class B’s by ln(3), how many times as probable is A as B?",
    "result": 3,
    "reason": "Exponentiation reverses the natural logarithm. The ratio is three even when other classes exist. A has probability 0.75 only when A and B are the sole candidates. Add another class with B’s score and A receives 3/5 instead.",
    "program": "from math import log,exp\nz=[log(3),0,0]\np=[exp(x)/sum(map(exp,z)) for x in z]\nprint(p)\nanswer=round(p[0]/p[1],6)\nprint(answer)"
  },
  "dln-04": {
    "terms": [["Natural logarithm","The inverse of the exponential function with base e. Written ln in formulas and math.log in Python."],["Target indicator","A number equal to one for the correct class and zero for other classes."]],
    "guide": "Consider a photo whose true label is cat. The model assigns 0.6 to cat, 0.3 to dog and 0.1 to bird. Select the probability at the correct label before applying the negative logarithm. Only that entry appears explicitly in the loss. The other scores still matter because all the probabilities share a softmax denominator.",
    "title": "Connect cross-entropy to the gradient",
    "theory": "With softmax and one correct label, the derivative of loss with respect to each logit is its probability minus its target indicator. One way to see this is to rewrite loss as log(sum(exp(scores))) minus the true score. The first term contributes every probability. The second subtracts one only at the true class. The gradients sum to zero because shifting all logits together changes nothing.",
    "question": "For probabilities [0.6, 0.3, 0.1] and true class dog at index 1, what is the gradient of loss with respect to the dog logit?",
    "result": -0.7,
    "reason": "The target vector is [0,1,0]. Subtracting it gives [0.6,−0.7,0.1]. A descent step on the logits directly would raise the dog score. In a real model, this gradient propagates into the shared parameters.",
    "program": "p=[.6,.3,.1]\ntarget=[0,1,0]\ng=[a-b for a,b in zip(p,target)]\nprint('Gradient sum',round(sum(g),8))\nanswer=g[1]\nprint(answer)"
  },
  "dln-05": {
    "terms": [["Derivative","The local rate of change of one quantity with respect to another."],["Chain rule","The rule for multiplying local derivatives along a path of dependent operations."]],
    "guide": "Draw one arrow for each operation from input to prediction to error. First compute the values going forward and keep them. Then ask how much a tiny change to each earlier value would affect the loss. A derivative of 3 means that a sufficiently small change of 0.01 should change the output by about 0.03 locally. Follow the arrows backward, multiplying those local effects.",
    "title": "Check a derivative with finite differences",
    "theory": "Evaluate the loss at two nearby weights, w + h and w − h. Divide their difference by 2h. This estimates the local slope without using the backward implementation. Compare it against your analytic derivative with all random behavior fixed. A large h mixes behavior from far away. A tiny h can lose significant digits when subtracting almost equal numbers. Avoid testing at a ReLU bend where a unique derivative does not exist.",
    "question": "For L(w) = (2w − 5)², estimate the gradient at w = 1 using h = 0.1.",
    "result": -12,
    "reason": "The losses at 1.1 and 0.9 are 7.84 and 10.24. Their difference is −2.4 over a width of 0.2. The result matches 4(2w − 5). The centered estimate is exact for this quadratic in exact arithmetic.",
    "program": "def loss(w): return (2*w-5)**2\nw,h=1.,.1\nanswer=round((loss(w+h)-loss(w-h))/(2*h),6)\nprint(answer)"
  },
  "dln-06": {
    "terms": [["Epoch","One pass through the training examples under the chosen sampling scheme."],["Learning rate","The scale controlling how far an optimizer moves along its update direction."]],
    "guide": "Take ten examples and group them into batches of four. One pass through the data contains batches of four, four and two. Each update uses the gradient computed at the current weights. After the first update the weights have changed, so three sequential mini-batch updates generally differ from one full-batch update even if every example was used once.",
    "title": "Why one learning rate can fail across directions",
    "theory": "For a quadratic loss L = a(w − c)²/2 with positive curvature a, the gradient is a(w − c). After one update, the distance with sign becomes (1 − ηa) times its previous value. Convergence from any starting point requires the absolute value of this multiplier to be below one. A steep direction can therefore force a small global rate even if another direction learns slowly.",
    "question": "A direction has curvature 8 and learning rate 0.3. By what factor does the absolute distance from the optimum change in one step?",
    "result": 1.4,
    "reason": "The signed multiplier is 1 − 0.3 × 8 = −1.4. Its negative sign means the update crosses the minimum. Its magnitude exceeds one, so the error grows by 40% per step. The rate must be strictly below 0.25 and above zero here.",
    "program": "a,rate=8,.3\nw=1.\nfor _ in range(4):\n    w-=rate*a*w\n    print(round(w,4))\nanswer=round(abs(1-rate*a),6)\nprint(answer)"
  },
  "dln-07": {
    "terms": [["Stride","The number of input positions moved between neighboring filter applications."],["Dilation","The spacing between kernel samples. A dilation of one uses adjacent positions."]],
    "guide": "Read the signal four samples at a time. A filter is a short list of multipliers aligned with that window. Multiply each value by its aligned weight and add the products to produce one output. Move the same list over by one position and repeat. A feature map records how strongly the pattern matched at different locations.",
    "title": "Calculate a stack’s receptive field",
    "ref": "https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html",
    "theory": "The receptive field is the span of original inputs that can influence one output. Track two numbers, the current span and the distance between adjacent outputs measured in input positions. Begin with both equal to one. A kernel of width k increases the span by (k − 1) times the old distance. Then multiply the distance by the stride. The order matters when you downsample early.",
    "question": "Two layers each have width three and dilation one. The first has stride two and the second stride one. How many original positions can affect one interior output of the second layer?",
    "result": 7,
    "reason": "The first layer sees three inputs, and adjacent outputs begin two inputs apart. The next layer combines three such windows, starting at offsets 0, 2 and 4. Their union covers positions 0 through 6. A boundary output may also depend on padding.",
    "program": "span=jump=1\nfor kernel,stride in [(3,2),(3,1)]:\n    span+=(kernel-1)*jump\n    jump*=stride\n    print('Span and jump',span,jump)\nanswer=span\nprint(answer)"
  },
  "dln-08": {
    "terms": [["Checkpoint","A saved snapshot of the model and potentially the optimizer and other training state."],["Patience","How long a stopping rule waits for a sufficient improvement."]],
    "guide": "Imagine a learner memorizing answers to a practice sheet. Training performance measures that sheet. Validation performance measures a different sheet used to decide when to stop. Save a checkpoint whenever validation improves. The best checkpoint can occur several epochs before training ends, so record the epoch number alongside the weights.",
    "title": "Define patience and minimum improvement",
    "theory": "Tiny fluctuations can keep resetting an early-stopping counter. Set a minimum improvement and compare each epoch against the last accepted best, using the correct direction for the metric. Track the raw minimum separately if you want to know which epoch scored lowest. A stopping rule and a checkpoint rule may intentionally disagree. State which rule governs restoration.",
    "question": "Losses are 0.60, 0.50, 0.49, 0.48 and 0.43. Require a decrease of at least 0.03 from the last accepted best. Stop after two consecutive misses. At which one-based epoch do you stop?",
    "result": 4,
    "reason": "Epoch two establishes 0.50. Epochs three and four improve by only 0.01 and 0.02 against that reference, so neither resets patience. Training stops before the hypothetical 0.43. The rule saves time but can miss delayed gains.",
    "program": "best=float('inf')\nmisses=0\nfor epoch,v in enumerate([.60,.50,.49,.48,.43],1):\n    if best-v>=.03:\n        best,misses=v,0\n    else:\n        misses+=1\n    if misses==2: break\nanswer=epoch\nprint(answer)"
  }
});
