window.DataCourses = window.DataCourses || [];
window.DataCourses.push({
  "key": "pytorch",
  "name": "PyTorch basics",
  "icon": "◉",
  "title": "PyTorch basics",
  "summary": "Build a model with nn.Module and follow each training step explicitly. Use CPU tensors, autograd, DataLoader and checkpoints.",
  "units": [
    {
      "title": "Tensors and data",
      "level": "Beginner",
      "size": 4
    },
    {
      "title": "Modules and training",
      "level": "Applied",
      "size": 4
    }
  ],
  "library": "PyTorch",
  "docs": "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
  "lessons": [
    {
      "id": "pt-01",
      "title": "Tensors and devices",
      "goal": "Inspect shape, dtype and device.",
      "intro": "A PyTorch tensor holds numbers with a shared type on a device. A CPU is sufficient for all these examples. Tensor dimensions describe how samples and features are arranged.",
      "mechanism": "torch.tensor creates values. Use a floating type for learnable weights. Move the input and model to the same device. A transfer with to() can return a new tensor, so keep the result.",
      "example": "shape=[2,3,4]\nfrom math import prod\nprint(prod(shape))",
      "trace": "Two groups of three rows with four values contain 24 elements.",
      "task": "Return the element count from a shape. An empty shape represents a scalar.",
      "starter": "def numel(shape):\n    pass",
      "hint": "Multiply dimensions starting at one.",
      "answer": "def numel(shape):\n    from math import prod\n    return prod(shape)",
      "tests": "numel([]) == 1\nnumel([2,3,4]) == 24\nnumel([5,0]) == 0",
      "question": "Why inspect the device?",
      "options": [
        "Operations generally need compatible device placement",
        "It determines the class labels",
        "It sets the learning rate"
      ],
      "why": "The model and input should be placed together.",
      "native": "import torch\nx=torch.tensor([[1,2],[3,4]],dtype=torch.float32,device='cpu')\nprint(x.shape,x.dtype,x.device,x.numel())",
      "stretch": "Compare the shape of x[0] with x[0:1]."
    },
    {
      "id": "pt-02",
      "title": "Reshaping and matrix multiplication",
      "goal": "Separate elementwise products from dot products.",
      "intro": "Reshape changes dimensions while preserving the number of entries. A batch can flatten each image into a feature vector while keeping examples separate.",
      "mechanism": "The star operator multiplies corresponding entries. The @ operator performs matrix multiplication. Inner dimensions must agree for two matrices.",
      "example": "a=[1,2,3]\nb=[4,5,6]\nproducts=[x*y for x,y in zip(a,b)]\nprint(products,sum(products))",
      "trace": "The elementwise values are 4,10,18. Summing them produces the dot product 32.",
      "task": "Return the output shape for matrices (m,k) and (r,n), or None when incompatible.",
      "starter": "def matshape(m,k,r,n):\n    pass",
      "hint": "Compare inner dimensions and keep the outer ones.",
      "answer": "def matshape(m,k,r,n):\n    return (m,n) if k==r else None",
      "tests": "matshape(2,3,3,4) == (2,4)\nmatshape(1,2,3,1) == None\nmatshape(5,1,1,2) == (5,2)",
      "question": "What does reshape preserve?",
      "options": [
        "Element count",
        "Number of axes",
        "Every axis length"
      ],
      "why": "The entries are reorganized into a compatible shape.",
      "native": "import torch\nx=torch.arange(6,dtype=torch.float32).reshape(2,3)\nw=torch.ones(3,1)\nprint(x,x@w,x*2)",
      "stretch": "Transpose x and work out a compatible new weight shape."
    },
    {
      "id": "pt-03",
      "title": "Autograd and accumulated gradients",
      "goal": "Read a gradient after backward.",
      "intro": "When requires_grad is true, PyTorch tracks differentiable operations on a floating tensor. Calling backward on a scalar loss accumulates derivatives into leaf gradients.",
      "mechanism": "A second backward on a fresh computation adds to existing gradients. Clear them before a new independent training step. Intentional accumulation can simulate larger batches.",
      "example": "grad=0\nfor x in [2,3]:\n    grad+=2*x\n    print(grad)",
      "trace": "The running sum is 4 then 10. Clearing between calls would leave 6 for the second call.",
      "task": "For loss w*x on each sample, return the accumulated weight gradient without clearing.",
      "starter": "def accumulate(xs):\n    pass",
      "hint": "Each derivative with respect to w is x.",
      "answer": "def accumulate(xs):\n    return sum(xs)",
      "tests": "accumulate([]) == 0\naccumulate([2,3]) == 5\naccumulate([-1,1]) == 0",
      "question": "Why call zero_grad before an independent update?",
      "options": [
        "Old gradients accumulate",
        "It resets learned weights",
        "It removes labels"
      ],
      "why": "Gradients remain available until explicitly cleared or replaced.",
      "native": "import torch\nw=torch.tensor(2.,requires_grad=True)\nfor x in [2.,3.]:\n    (w*x).backward()\n    print(w.grad.item())\nassert w.grad.item()==5",
      "stretch": "Set w.grad=None at the start of each iteration and compare."
    },
    {
      "id": "pt-04",
      "title": "Dataset and DataLoader",
      "goal": "Keep features and targets paired across batches.",
      "intro": "A Dataset provides samples. TensorDataset pairs tensors by matching their first dimension. A DataLoader selects indices, collects samples and constructs batches.",
      "mechanism": "shuffle=True changes the sample order for training. Use a fixed order to trace results here. Unpacking each batch gives an input tensor and a target tensor.",
      "example": "x=['a','b','c']\ny=[0,1,0]\nprint([(x[i],y[i]) for i in [2,0,1]])",
      "trace": "The order changes but each letter keeps its target.",
      "task": "Return (feature,label) pairs selected by an ordered list of valid indices.",
      "starter": "def pairs(x,y,indices):\n    pass",
      "hint": "Use the same index on both lists.",
      "answer": "def pairs(x,y,indices):\n    return [(x[i],y[i]) for i in indices]",
      "tests": "pairs([],[],[]) == []\npairs([1,2],[3,4],[1,0]) == [(2,4),(1,3)]\npairs(['a'],[5],[0,0]) == [('a',5),('a',5)]",
      "question": "What defines one batch?",
      "options": [
        "Samples collected for one iteration",
        "All training epochs",
        "A single parameter"
      ],
      "why": "A loader groups samples before the training step.",
      "native": "import torch\nfrom torch.utils.data import TensorDataset,DataLoader\nx=torch.arange(5).float().reshape(-1,1)\nds=TensorDataset(x,2*x)\nfor a,b in DataLoader(ds,batch_size=2,shuffle=False):\n    print(a.shape,b.flatten().tolist())",
      "stretch": "Compare drop_last=True with the default for five examples."
    },
    {
      "id": "pt-05",
      "title": "Building an nn.Module",
      "goal": "Define layers and a forward pass.",
      "intro": "An nn.Module groups trainable parameters and computation. Initialize the parent first, store layers as attributes and define how forward uses them.",
      "mechanism": "nn.Linear(in_features,out_features) stores one weight row per output. Calling model(x) invokes the forward path and framework hooks. Reuse one layer across a batch.",
      "example": "x=[2,3]\nweights=[[1,0],[-1,2]]\nprint([sum(a*b for a,b in zip(row,x)) for row in weights])",
      "trace": "The two scores are 2 and 4 before adding biases.",
      "task": "For one input vector, return one weighted sum plus bias per output row. All dimensions match.",
      "starter": "def linear(x,weights,bias):\n    pass",
      "hint": "Pair each row of weights with its bias.",
      "answer": "def linear(x,weights,bias):\n    return [sum(a*b for a,b in zip(row,x))+c for row,c in zip(weights,bias)]",
      "tests": "linear([1],[[2]],[3]) == [5]\nlinear([2,3],[[1,0],[-1,2]],[0,0]) == [2,4]\nlinear([0],[[5],[6]],[1,2]) == [1,2]",
      "question": "Where should persistent trainable layers be created?",
      "options": [
        "During module initialization",
        "Fresh inside every forward call",
        "After training finishes"
      ],
      "why": "Registered layers retain the parameters an optimizer updates.",
      "native": "import torch\nfrom torch import nn\nclass Net(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.hidden=nn.Linear(2,4)\n        self.out=nn.Linear(4,1)\n    def forward(self,x):\n        return self.out(torch.relu(self.hidden(x)))\nmodel=Net()\nprint(model(torch.ones(3,2)).shape)\nassert sum(p.numel() for p in model.parameters())==17",
      "stretch": "Compare the stored weight shape with the equivalent Keras Dense layer."
    },
    {
      "id": "pt-06",
      "title": "The explicit training loop",
      "goal": "Train a linear regressor with SGD.",
      "intro": "Choose a loss and give the optimizer the model parameters. Each step clears gradients, predicts values, computes the loss, calls backward and applies the update.",
      "mechanism": "For a direct comparison with TensorFlow, start at weight zero, disable bias and train y=2x on the same two examples. Keep input and target shapes identical to avoid unexpected broadcasting.",
      "example": "w=0\nfor _ in range(3):\n    loss=sum((w*x-2*x)**2 for x in [1,2])/2\n    print(w,loss)\n    w-=.1*5*(w-2)",
      "trace": "The loss drops from 10 to 2.5 to 0.625 before the three updates. The final weight is 1.75.",
      "task": "Starting from zero, apply SGD with rate 0.1 and gradient 5*(w-2) for n steps. Return w.",
      "starter": "def train(n):\n    pass",
      "hint": "Recompute the gradient at each new weight.",
      "answer": "def train(n):\n    w=0.\n    for _ in range(n): w-=.1*5*(w-2)\n    return w",
      "tests": "train(0) == 0\nabs(train(1) - (1.0)) < 1e-6\nabs(train(3) - (1.75)) < 1e-6",
      "question": "In a standard PyTorch training loop, which operation applies the computed gradients to update the weights?",
      "options": [
        "optimizer.step()",
        "loss.backward() alone",
        "optimizer.zero_grad()"
      ],
      "why": "Backward computes gradients. The optimizer applies them.",
      "native": "import torch\nfrom torch import nn\nx=torch.tensor([[1.],[2.]])\nm=nn.Linear(1,1,bias=False)\nnn.init.zeros_(m.weight)\nopt=torch.optim.SGD(m.parameters(),lr=.1)\nfor _ in range(3):\n    opt.zero_grad()\n    loss=nn.MSELoss()(m(x),2*x)\n    loss.backward()\n    opt.step()\n    print(loss.item(),m.weight.item())\nassert abs(m.weight.item()-1.75)<1e-6",
      "stretch": "Remove zero_grad and explain the difference at the second update."
    },
    {
      "id": "pt-07",
      "title": "Evaluation and inference",
      "goal": "Predict classes without training side effects.",
      "intro": "A classifier produces one logit per class per row. The largest logit identifies the winning class. CrossEntropyLoss expects raw logits and can use integer class indices.",
      "mechanism": "Use model.eval() for evaluation behavior in layers such as dropout. Use torch.inference_mode() separately to avoid constructing gradient graphs. Restore train mode before resuming training.",
      "example": "rows=[[1,5,2],[4,3,1]]\nprint([row.index(max(row)) for row in rows])",
      "trace": "The winning class indices are 1 and 0. Softmax preserves this ordering.",
      "task": "Return the first maximum index per nonempty score row.",
      "starter": "def predict(rows):\n    pass",
      "hint": "Find each maximum within its own row.",
      "answer": "def predict(rows):\n    return [r.index(max(r)) for r in rows]",
      "tests": "predict([]) == []\npredict([[1,2],[3,0]]) == [1,0]\npredict([[4,4]]) == [0]",
      "question": "What does eval() change?",
      "options": [
        "Behavior of mode-sensitive modules",
        "All weight values",
        "Every input label"
      ],
      "why": "Dropout changes behavior between training and evaluation.",
      "native": "import torch\nfrom torch import nn\nmodel=nn.Sequential(nn.Dropout(.5))\nmodel.eval()\nwith torch.inference_mode():\n    scores=model(torch.tensor([[1.,5.,2.],[4.,3.,1.]]))\n    print(scores.argmax(dim=1))",
      "stretch": "Run the same input repeatedly in training mode and inspect the variation."
    },
    {
      "id": "pt-08",
      "title": "Weights and checkpoints",
      "goal": "Restore a state dictionary into a compatible model.",
      "intro": "A state dictionary maps parameter and persistent buffer names to tensors. Recreate a compatible architecture before loading weights. Keep preprocessing and class names with the model description.",
      "mechanism": "For inference, load trusted saved weights and switch to evaluation mode. To resume training faithfully also preserve optimizer state, training position and any relevant random state.",
      "example": "expected={'weight','bias'}\nsaved={'weight'}\nprint(expected-saved)",
      "trace": "The missing bias signals a mismatch. Matching keys alone cannot guarantee compatible tensor shapes.",
      "task": "Return sorted expected parameter names missing from a saved dictionary.",
      "starter": "def missing(expected,saved):\n    pass",
      "hint": "Subtract the saved keys from the expected set.",
      "answer": "def missing(expected,saved):\n    return sorted(set(expected)-set(saved))",
      "tests": "missing([],{}) == []\nmissing(['w','b'],{'w':1}) == ['b']\nmissing(['z','a'],{}) == ['a','z']",
      "question": "What else matters for resuming momentum SGD?",
      "options": [
        "Optimizer state",
        "Only the chart title",
        "The last printed prediction"
      ],
      "why": "Momentum depends on information from earlier updates.",
      "native": "import torch,io\nfrom torch import nn\noriginal=nn.Linear(2,1)\nbuf=io.BytesIO()\ntorch.save(original.state_dict(),buf)\nbuf.seek(0)\nrestored=nn.Linear(2,1)\nrestored.load_state_dict(torch.load(buf,map_location='cpu',weights_only=True))\nrestored.eval()\nx=torch.ones(1,2)\nwith torch.inference_mode():\n    torch.testing.assert_close(original(x),restored(x))\n    print(restored(x))",
      "stretch": "Inspect state_dict keys for a two-layer network."
    }
  ],
  "packages": "PyTorch",
  "nextCourse": "vision"
});
