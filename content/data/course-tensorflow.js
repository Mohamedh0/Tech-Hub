window.DataCourses = window.DataCourses || [];
window.DataCourses.push({
  "key": "tensorflow",
  "name": "TensorFlow basics",
  "icon": "◆",
  "title": "TensorFlow basics",
  "summary": "Build a small Keras model, inspect its gradients and save a trained model. Each TensorFlow example is self-contained.",
  "units": [
    {
      "title": "Tensors and automatic differentiation",
      "level": "Beginner",
      "size": 4
    },
    {
      "title": "Keras training and inference",
      "level": "Applied",
      "size": 4
    }
  ],
  "library": "TensorFlow",
  "docs": "https://www.tensorflow.org/tutorials/quickstart/beginner",
  "lessons": [
    {
      "id": "tf-01",
      "title": "Tensors and data types",
      "goal": "Create a TensorFlow constant and inspect its axes.",
      "intro": "A TensorFlow tensor has a shape and a data type. A scalar has no axes. A vector has one. A batch of rows usually has two.",
      "mechanism": "tf.constant creates a tensor from values. Use tf.float32 for these measurements. tf.shape gives runtime dimensions. In eager execution, numpy() exposes the computed values.",
      "example": "x=[[1.,2.],[3.,4.],[5.,6.]]\nprint(len(x),len(x[0]))",
      "trace": "Three examples each contain two features. There are six scalar values and two axes.",
      "task": "Return (rows,columns) for a nonempty rectangular nested list.",
      "starter": "def shape(x):\n    pass",
      "hint": "Inspect the outer list and first row.",
      "answer": "def shape(x):\n    return len(x),len(x[0])",
      "tests": "shape([[1]]) == (1,1)\nshape([[1,2,3]]) == (1,3)\nshape([[1],[2]]) == (2,1)",
      "question": "What does the rank of a tensor count?",
      "options": [
        "Axes",
        "Total values",
        "Training steps"
      ],
      "why": "A 3 by 2 matrix has rank two in tensor terminology.",
      "native": "import tensorflow as tf\nx=tf.constant([[1,2],[3,4],[5,6]],dtype=tf.float32)\nprint(x.shape,x.dtype,tf.rank(x).numpy())\ntf.debugging.assert_equal(tf.shape(x),[3,2])",
      "stretch": "Change the dtype to int32 and inspect the output."
    },
    {
      "id": "tf-02",
      "title": "Broadcasting and reduction",
      "goal": "Add a feature bias and summarize a batch.",
      "intro": "TensorFlow can reuse a smaller compatible tensor across a larger one. A bias of shape (2,) lines up with the last axis of a (3,2) input.",
      "mechanism": "tf.reduce_mean removes the axis it aggregates unless keepdims is enabled. Axis zero combines rows to obtain one statistic per feature.",
      "example": "x=[[1,2],[3,4]]\nprint([[a+10,b+20] for a,b in x])",
      "trace": "The bias [10,20] is added to each row independently.",
      "task": "Return column means for a nonempty rectangular list of numbers.",
      "starter": "def means(x):\n    pass",
      "hint": "zip(*x) groups entries by column.",
      "answer": "def means(x):\n    return [sum(c)/len(c) for c in zip(*x)]",
      "tests": "means([[2]]) == [2]\nmeans([[1,2],[3,4]]) == [2,3]\nmeans([[1],[2]]) == [1.5]",
      "question": "Which reduction gives one value per row for a matrix?",
      "options": [
        "Axis 1",
        "Axis 0",
        "All axes"
      ],
      "why": "Averaging across columns preserves the batch axis.",
      "native": "import tensorflow as tf\nx=tf.constant([[1.,2.],[3.,4.]])\nz=x+tf.constant([10.,20.])\nprint(z.numpy(),tf.reduce_mean(z,axis=0).numpy())",
      "stretch": "Set keepdims=True and predict the output shape."
    },
    {
      "id": "tf-03",
      "title": "Variables and GradientTape",
      "goal": "Differentiate a scalar loss with TensorFlow.",
      "intro": "A constant holds a value. A tf.Variable stores mutable state such as a trainable weight. GradientTape records operations involving watched values inside its scope.",
      "mechanism": "Trainable variables are watched automatically. Compute the loss inside the tape, request the gradient and apply it afterward. A regular tensor needs explicit watching when differentiating with respect to it.",
      "example": "w=2.\nprint((w-5)**2,2*(w-5))",
      "trace": "At 2 the loss is 9 and its derivative is −6. A small positive weight change reduces the loss.",
      "task": "Return the derivative of (w-target) squared.",
      "starter": "def grad(w,target):\n    pass",
      "hint": "Differentiate the square.",
      "answer": "def grad(w,target):\n    return 2*(w-target)",
      "tests": "grad(2,5) == -6\ngrad(4,4) == 0\ngrad(3,1) == 4",
      "question": "Why can a gradient be None?",
      "options": [
        "The target is disconnected from the watched value",
        "The gradient equals zero",
        "Every variable is frozen by default"
      ],
      "why": "An unrecorded path differs from a recorded derivative of zero.",
      "native": "import tensorflow as tf\nw=tf.Variable(2.)\nwith tf.GradientTape() as tape:\n    loss=(w-5.)**2\ng=tape.gradient(loss,w)\nw.assign_sub(.1*g)\nprint(g.numpy(),w.numpy())\ntf.debugging.assert_near(w,2.6)",
      "stretch": "Try a tf.constant with tape.watch and compare its gradient."
    },
    {
      "id": "tf-04",
      "title": "Input pipelines with tf.data",
      "goal": "Form mini-batches without losing targets.",
      "intro": "A dataset describes a stream of elements. from_tensor_slices pairs corresponding features and labels along their first axis. Shuffle pairs together for training when order is unimportant.",
      "mechanism": "batch groups examples. The last batch can be smaller unless drop_remainder is enabled. Prefetch can overlap preparation with computation.",
      "example": "x=list(range(7))\nprint([x[i:i+3] for i in range(0,len(x),3)])",
      "trace": "The final batch contains one sample. Dropping it would exclude an example from this pass.",
      "task": "Return batch lengths for n samples and positive size, retaining the last partial batch.",
      "starter": "def sizes(n,size):\n    pass",
      "hint": "Calculate the remaining length at each start.",
      "answer": "def sizes(n,size):\n    return [min(size,n-i) for i in range(0,n,size)]",
      "tests": "sizes(0,3) == []\nsizes(7,3) == [3,3,1]\nsizes(4,2) == [2,2]",
      "question": "What preserves label alignment?",
      "options": [
        "Shuffle paired examples",
        "Shuffle only targets",
        "Shuffle each column separately"
      ],
      "why": "Each feature row must travel with its target.",
      "native": "import tensorflow as tf\nx=tf.range(7)\nds=tf.data.Dataset.from_tensor_slices((x,2*x)).batch(3)\nfor features,labels in ds:\n    print(features.numpy(),labels.numpy())",
      "stretch": "Set drop_remainder=True and count how many examples are seen."
    },
    {
      "id": "tf-05",
      "title": "Keras Sequential and Dense",
      "goal": "Build a two-layer classifier.",
      "intro": "Sequential sends one layer’s output directly to the next. Input(shape=(2,)) specifies two features per example. Keras adds the batch dimension.",
      "mechanism": "Dense(4, activation='relu') learns four hidden features. A final Dense(1) with no activation returns one raw logit per example for binary classification.",
      "example": "first=(2+1)*4\nsecond=(4+1)*1\nprint(first,second,first+second)",
      "trace": "The first layer owns twelve parameters. The second adds five.",
      "task": "Count trainable parameters for input width d, hidden width h and one output, with both biases.",
      "starter": "def network(d,h):\n    pass",
      "hint": "Add the counts of both dense layers.",
      "answer": "def network(d,h):\n    return (d+1)*h+h+1",
      "tests": "network(2,4) == 17\nnetwork(1,1) == 4\nnetwork(3,2) == 11",
      "question": "For a Keras dense network with one feature vector per sample, what belongs in Input(shape=...)?",
      "options": [
        "Feature dimensions only",
        "Batch size and labels",
        "Optimizer state"
      ],
      "why": "The batch dimension is handled separately.",
      "native": "import tensorflow as tf\nk=tf.keras\nmodel=k.Sequential([k.Input(shape=(2,)),k.layers.Dense(4,activation='relu'),k.layers.Dense(1)])\nmodel.summary()\nassert model.count_params()==17",
      "stretch": "Change the final layer to three outputs and calculate the new count."
    },
    {
      "id": "tf-06",
      "title": "Compile and fit",
      "goal": "Train a small regression model.",
      "intro": "compile selects the optimizer, loss and optional metrics. fit runs training for the requested epochs. A batch produces a gradient update under the standard training loop.",
      "mechanism": "Use a one-weight model to learn y=2x. With zero initialization, a full batch and no bias, you can compare each update to a hand calculation.",
      "example": "w=0\nfor _ in range(3):\n    grad=sum(2*x*(w*x-2*x) for x in [1,2])/2\n    w-=.1*grad\n    print(w)",
      "trace": "The weight moves from zero to 1, 1.5 and 1.75. Its distance from 2 halves each epoch.",
      "task": "Return updates across epochs for n samples, positive batch size b and no dropped samples.",
      "starter": "def updates(n,b,epochs):\n    pass",
      "hint": "Round batches per epoch upward.",
      "answer": "def updates(n,b,epochs):\n    return ((n+b-1)//b)*epochs",
      "tests": "updates(5,2,3) == 9\nupdates(4,2,2) == 4\nupdates(1,8,1) == 1",
      "question": "What does compile configure?",
      "options": [
        "Training rules such as loss and optimizer",
        "The observed target values",
        "The test split automatically"
      ],
      "why": "fit consumes the data using the configured rules.",
      "native": "import tensorflow as tf\nk=tf.keras\nx=tf.constant([[1.],[2.]])\nm=k.Sequential([k.Input(shape=(1,)),k.layers.Dense(1,use_bias=False,kernel_initializer='zeros')])\nm.compile(optimizer=k.optimizers.SGD(learning_rate=.1),loss='mse')\nhistory=m.fit(x,2*x,batch_size=2,epochs=3,verbose=0)\nprint(history.history['loss'],m.get_weights())\ntf.debugging.assert_near(m.weights[0],[[1.75]])",
      "stretch": "Try a smaller learning rate and compare loss after three epochs."
    },
    {
      "id": "tf-07",
      "title": "From logits to decisions",
      "goal": "Match a binary loss to its output.",
      "intro": "A binary model may output logits or probabilities. BinaryCrossentropy(from_logits=True) expects raw scores. Apply sigmoid when you want a probability for reporting.",
      "mechanism": "A probability threshold of 0.5 corresponds to logit zero. Check which representation a metric expects before passing predictions to it.",
      "example": "from math import exp\nprint([1/(1+exp(-x)) for x in [-2,0,2]])",
      "trace": "The scores straddle 0.5 exactly where logits cross zero.",
      "task": "Return binary labels using a probability threshold of at least 0.5 directly on logits.",
      "starter": "def labels(logits):\n    pass",
      "hint": "Compare each raw score against zero.",
      "answer": "def labels(logits):\n    return [int(x>=0) for x in logits]",
      "tests": "labels([]) == []\nlabels([-1,0,1]) == [0,1,1]\nlabels([0.1]) == [1]",
      "question": "Which loss fits an unactivated binary output?",
      "options": [
        "Binary cross-entropy with from_logits=True",
        "A probability loss after no conversion",
        "Mean label count"
      ],
      "why": "The logits-aware loss includes the appropriate conversion.",
      "native": "import tensorflow as tf\nz=tf.constant([[-2.],[0.],[2.]])\ny=tf.constant([[0.],[1.],[1.]])\nloss=tf.keras.losses.BinaryCrossentropy(from_logits=True)\nprint(tf.sigmoid(z).numpy(),loss(y,z).numpy())",
      "stretch": "Compare the logits-aware result with a probability loss on sigmoid outputs."
    },
    {
      "id": "tf-08",
      "title": "Saving and restoring Keras models",
      "goal": "Check that restored predictions agree.",
      "intro": "A .keras file can store model configuration, weights and training state. Use a trusted artifact you created. Keep input preprocessing and class order documented alongside it.",
      "mechanism": "Test a round trip on a fixed input. Compare numerical outputs with a tolerance. A successful file read alone does not establish identical behavior.",
      "example": "a=[1.,2.]\nb=[1.00001,2.]\nprint(max(abs(x-y) for x,y in zip(a,b)))",
      "trace": "The largest difference is about 0.00001. Compare it against a tolerance chosen for the application.",
      "task": "Return True when lengths match and all absolute differences are at most tol.",
      "starter": "def close(a,b,tol):\n    pass",
      "hint": "Check lengths before using zip.",
      "answer": "def close(a,b,tol):\n    return len(a)==len(b) and all(abs(x-y)<=tol for x,y in zip(a,b))",
      "tests": "close([1],[1.001],0.01) == True\nclose([1],[1,2],0.1) == False\nclose([1],[2],0.1) == False",
      "question": "What detects a changed prediction after reload?",
      "options": [
        "Comparing both outputs on the same input",
        "Checking only file size",
        "Counting epochs"
      ],
      "why": "Equivalent inference is directly observable.",
      "native": "import tensorflow as tf\nimport tempfile, pathlib\nk=tf.keras\nm=k.Sequential([k.Input(shape=(1,)),k.layers.Dense(1,kernel_initializer='ones')])\nx=tf.constant([[3.]])\nwith tempfile.TemporaryDirectory() as tmp:\n    path=str(pathlib.Path(tmp)/'demo.keras')\n    m.save(path)\n    restored=k.models.load_model(path)\n    tf.debugging.assert_near(m(x),restored(x))\n    print(restored(x).numpy())",
      "stretch": "Add a preprocessing layer and verify it survives the round trip."
    }
  ],
  "packages": "TensorFlow",
  "nextCourse": "pytorch"
});
