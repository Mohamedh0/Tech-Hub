window.DataCourses = window.DataCourses || [];
window.DataCourses.push({
  "key": "deep",
  "name": "Deep learning",
  "icon": "◎",
  "title": "Deep learning",
  "summary": "Trace a prediction through a network and back through its gradients. Use NumPy to inspect the math before working in a framework.",
  "units": [
    {
      "title": "From vectors to loss",
      "level": "Beginner",
      "size": 4
    },
    {
      "title": "Training and generalization",
      "level": "Applied",
      "size": 4
    }
  ],
  "library": "NumPy",
  "docs": "https://numpy.org/doc/stable/user/absolute_beginners.html",
  "lessons": [
    {
      "id": "dln-01",
      "title": "Batches, features and weights",
      "goal": "Read the shape of a neural network input.",
      "intro": "A tensor stores numbers along axes. A table with three examples and two measurements has shape (3,2). The first axis often indexes the batch.",
      "mechanism": "A dense layer multiplies a batch of shape (B,F) by a weight matrix (F,H). Each of H output units receives all F features. One bias per output is reused across rows.",
      "example": "x=[[1,2],[3,4],[5,6]]\nw=[2,-1]\nprint([sum(a*b for a,b in zip(row,w)) for row in x])",
      "trace": "The same weights turn three rows into three scores, 0, 2 and 4.",
      "task": "Count trainable weights and biases in a dense layer with f inputs and h outputs.",
      "starter": "def params(f,h):\n    pass",
      "hint": "Each output needs f weights and one bias.",
      "answer": "def params(f,h):\n    return (f+1)*h",
      "tests": "params(2,3) == 9\nparams(1,1) == 2\nparams(8,4) == 36",
      "question": "What changes when batch size doubles?",
      "options": [
        "Number of outputs computed",
        "Number of trainable weights",
        "Feature width"
      ],
      "why": "The same layer processes more rows.",
      "native": "import numpy as np\nx=np.array([[1,2],[3,4],[5,6]])\nw=np.array([[2],[-1]])\nprint(x@w,(x@w).shape)",
      "stretch": "Add a second column of weights and predict the output shape."
    },
    {
      "id": "dln-02",
      "title": "Activations and hidden layers",
      "goal": "Explain what a nonlinear layer contributes.",
      "intro": "A neuron adds a bias to a weighted sum. An activation transforms that result. ReLU passes positive values and replaces negative values with zero.",
      "mechanism": "Two affine layers alone collapse into one affine transformation. A nonlinear step between them lets the model change slope in different regions.",
      "example": "for x in [-2,0,3]:\n    print(x,max(0,x)+max(0,-x))",
      "trace": "Two ReLU units together express absolute value, which bends at zero.",
      "task": "Apply ReLU element by element to a list.",
      "starter": "def relu(xs):\n    pass",
      "hint": "Compare each input to zero.",
      "answer": "def relu(xs):\n    return [max(0,x) for x in xs]",
      "tests": "relu([]) == []\nrelu([-4,0,2]) == [0,0,2]\nrelu([3,4]) == [3,4]",
      "question": "What happens to the local ReLU gradient below zero?",
      "options": [
        "It is zero",
        "It is always one",
        "It grows exponentially"
      ],
      "why": "The output is constant throughout that region.",
      "native": "import numpy as np\nx=np.array([-2.,0.,3.])\nprint(np.maximum(0,x)+np.maximum(0,-x))",
      "stretch": "Shift the bias and locate the new bend."
    },
    {
      "id": "dln-03",
      "title": "Softmax and logits",
      "goal": "Convert raw scores into a probability distribution.",
      "intro": "A classifier emits one raw score, or logit, per class. Softmax exponentiates scores and divides each result by their sum.",
      "mechanism": "Subtract the largest score first. This common shift cancels in the ratio and avoids overflow for large positive scores.",
      "example": "from math import exp\nz=[1000,1001]\ne=[exp(x-max(z)) for x in z]\nprint([v/sum(e) for v in e])",
      "trace": "The second score receives about 0.731. Adding a constant to both scores leaves the probabilities unchanged.",
      "task": "Return the first softmax probability for two finite scores a and b. Handle large logits.",
      "starter": "def first(a,b):\n    pass",
      "hint": "Subtract max(a,b) from both scores.",
      "answer": "def first(a,b):\n    from math import exp\n    m=max(a,b)\n    x,y=exp(a-m),exp(b-m)\n    return x/(x+y)",
      "tests": "abs(first(0,0) - (0.5)) < 1e-6\nabs(first(1000,1000) - (0.5)) < 1e-6\nabs(first(0,1) - (0.26894142)) < 1e-6",
      "question": "What does adding 10 to every logit do?",
      "options": [
        "Leaves probabilities unchanged",
        "Doubles confidence",
        "Selects the first class"
      ],
      "why": "The shared exponential factor divides out.",
      "native": "import numpy as np\nz=np.array([[1000.,1001.],[2.,2.]])\ne=np.exp(z-z.max(axis=1,keepdims=True))\nprint(e/e.sum(axis=1,keepdims=True))",
      "stretch": "Normalize over the other axis and inspect the row sums."
    },
    {
      "id": "dln-04",
      "title": "Loss and confidence",
      "goal": "Measure how confidently a model misses.",
      "intro": "Loss turns a prediction and target into a training signal. For a single true class, cross-entropy is the negative natural logarithm of its predicted probability.",
      "mechanism": "Assigning very little probability to the true class is expensive. Framework losses can work directly with logits for numerical stability.",
      "example": "from math import log\nfor p in [0.9,0.5,0.01]: print(round(-log(p),3))",
      "trace": "The penalty rises from about 0.105 to 4.605. Confident mistakes cost more than uncertain ones.",
      "task": "Return negative log probability for the correct class index. Probabilities are positive.",
      "starter": "def loss(probs,label):\n    pass",
      "hint": "Index the true class before taking the logarithm.",
      "answer": "def loss(probs,label):\n    from math import log\n    return -log(probs[label])",
      "tests": "abs(loss([1],0) - (0.0)) < 1e-6\nabs(loss([0.5,0.5],1) - (0.69314718)) < 1e-6\nabs(loss([0.1,0.9],0) - (2.30258509)) < 1e-6",
      "question": "What happens as the correct probability approaches one?",
      "options": [
        "Loss approaches zero",
        "Loss becomes infinite",
        "Loss stays fixed"
      ],
      "why": "The natural log of one is zero.",
      "native": "import numpy as np\np=np.array([[.1,.9],[.8,.2]])\nlabels=np.array([1,0])\nprint(-np.log(p[np.arange(2),labels]).mean())",
      "stretch": "Compare two models with identical accuracy but different confidence."
    },
    {
      "id": "dln-05",
      "title": "Backpropagation",
      "goal": "Follow one derivative through a computation.",
      "intro": "Let a prediction be w times x and loss be the squared difference from y. A gradient measures how quickly loss changes as a parameter changes.",
      "mechanism": "Work backward. The derivative of squared error with respect to the prediction is twice the error. Multiply by the derivative of prediction with respect to w, which is x.",
      "example": "w,x,y=1,3,5\nerror=w*x-y\nprint(error**2,2*error*x)",
      "trace": "The loss is 4 and the slope is −12. Increasing w a little lowers loss.",
      "task": "Return the gradient of squared error with respect to the bias for prediction w*x+b.",
      "starter": "def bias_grad(w,x,b,y):\n    pass",
      "hint": "The derivative of prediction with respect to b is one.",
      "answer": "def bias_grad(w,x,b,y):\n    return 2*(w*x+b-y)",
      "tests": "bias_grad(1,3,0,5) == -4\nbias_grad(2,1,1,3) == 0\nbias_grad(0,0,2,1) == 2",
      "question": "Why multiply local derivatives?",
      "options": [
        "The chain rule connects dependent operations",
        "The batch is always square",
        "Weights must be positive"
      ],
      "why": "Each derivative scales the effect passed to an earlier operation.",
      "native": "import numpy as np\nx=np.array([3.])\ndef f(w): return ((w*x-5)**2).mean()\nh=1e-5\nprint((f(1+h)-f(1-h))/(2*h))",
      "stretch": "Compare a numerical derivative at two different step sizes."
    },
    {
      "id": "dln-06",
      "title": "Mini-batches and learning rates",
      "goal": "Update weights while controlling step size.",
      "intro": "An optimizer uses gradients to update parameters. A mini-batch estimates a gradient from a subset. One epoch is one pass through the training data.",
      "mechanism": "Gradient descent subtracts learning rate times gradient. A very large rate can overshoot the minimum. For a mean loss, average gradients before taking the step.",
      "example": "w=0\nfor _ in range(4):\n    w-=0.25*2*(w-3)\n    print(w)",
      "trace": "Each update halves the distance to 3 for this quadratic.",
      "task": "Return the updated scalar weight given nonempty sample gradients and learning rate lr.",
      "starter": "def update(w,grads,lr):\n    pass",
      "hint": "Subtract lr times the arithmetic mean.",
      "answer": "def update(w,grads,lr):\n    return w-lr*sum(grads)/len(grads)",
      "tests": "abs(update(2,[2,4],0.5) - (0.5)) < 1e-6\nupdate(1,[-1,1],1) == 1\nabs(update(3,[-2],0.1) - (3.2)) < 1e-6",
      "question": "In w ← w − rate × gradient, what happens when the rate is zero and the gradient is finite?",
      "options": [
        "Keeps the weight fixed",
        "Resets the weight",
        "Doubles the gradient"
      ],
      "why": "The gradient contribution is multiplied by zero.",
      "native": "import numpy as np\nx=np.array([1.,2.])\ny=3*x\nw=0.\nfor _ in range(8):\n    w-=.1*np.mean(2*x*(w*x-y))\nprint(w)",
      "stretch": "Double the learning rate repeatedly and find the first unstable run."
    },
    {
      "id": "dln-07",
      "title": "Convolution and shared weights",
      "goal": "Slide one detector across a signal.",
      "intro": "A convolutional layer uses a small filter at many positions. Nearby inputs form a local window. The same learned weights can detect the same pattern elsewhere.",
      "mechanism": "Deep learning libraries commonly compute cross-correlation without reversing the filter. With stride one and no padding, a width-two filter on n values produces n−1 outputs.",
      "example": "x=[1,2,6,5]\nprint([b-a for a,b in zip(x,x[1:])])",
      "trace": "The filter [−1,1] highlights the jump from 2 to 6 with a response of 4.",
      "task": "Apply the two weights u,v to consecutive pairs with stride one and no padding.",
      "starter": "def filter2(xs,u,v):\n    pass",
      "hint": "Multiply adjacent values by u and v and add.",
      "answer": "def filter2(xs,u,v):\n    return [u*a+v*b for a,b in zip(xs,xs[1:])]",
      "tests": "filter2([1],1,1) == []\nfilter2([1,2,6],-1,1) == [1,4]\nfilter2([2,3,4],2,1) == [7,10]",
      "question": "Why share filter parameters?",
      "options": [
        "Recognize the same feature at multiple locations",
        "Make the input longer",
        "Eliminate the batch axis"
      ],
      "why": "Each window applies the same detector.",
      "native": "import numpy as np\nx=np.array([1,2,6,5])\nprint(np.correlate(x,[-1,1],mode='valid'))",
      "stretch": "Use a three-value smoothing filter and compare edge behavior."
    },
    {
      "id": "dln-08",
      "title": "Overfitting and checkpoints",
      "goal": "Select a model without consulting the test set.",
      "intro": "Training loss can keep improving as a network memorizes noise. A validation curve estimates how well each checkpoint transfers to unseen examples.",
      "mechanism": "Choose the lowest validation loss, allow some patience for noise and restore the corresponding weights. Keep the final test set untouched until selection is complete.",
      "example": "train=[.8,.5,.3,.1]\nvalid=[.9,.6,.5,.7]\nprint(list(enumerate(zip(train,valid),1)))",
      "trace": "Epoch three has the smallest validation loss. Epoch four improves only on the training sample.",
      "task": "Return the first one-based epoch attaining minimum validation loss in a nonempty sequence.",
      "starter": "def best(losses):\n    pass",
      "hint": "Use the first index of the minimum plus one.",
      "answer": "def best(losses):\n    return losses.index(min(losses))+1",
      "tests": "best([3]) == 1\nbest([3,1,2]) == 2\nbest([2,2,4]) == 1",
      "question": "Validation losses for epochs 1 through 4 are 0.9, 0.6, 0.5 and 0.7. Which checkpoint minimizes validation loss?",
      "options": [
        "Epoch three",
        "Always the final epoch",
        "Always the first epoch"
      ],
      "why": "The third epoch has the lowest validation loss, 0.5. Training loss continues to fall at epoch four, but validation loss rises to 0.7.",
      "native": "import numpy as np\nval=np.array([.9,.6,.5,.7])\nweights=np.array([.2,.4,.6,.9])\nprint(weights[val.argmin()])",
      "stretch": "Compare early stopping with dropout, which randomly suppresses activations during training."
    }
  ],
  "packages": "NumPy",
  "nextCourse": "tensorflow"
});
