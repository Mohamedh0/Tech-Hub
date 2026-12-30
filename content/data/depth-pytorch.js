window.LessonDepth = window.LessonDepth || {};
Object.assign(window.LessonDepth, {
  "pt-01": {
    "terms": [["Device","The processor and associated memory where a tensor is placed, such as CPU or GPU."],["View","A different way of indexing data that shares underlying storage with another tensor."]],
    "guide": "A tensor has a logical shape, a type describing each value and a location in memory. Imagine a batch of two pictures, each with three color channels. The leading dimension distinguishes the pictures. A device transfer moves data to another processor’s memory. Use a small CPU tensor first and inspect its shape, type and values before transferring larger batches.",
    "title": "Storage sharing and the cost of a copy",
    "theory": "A slice can be a view into an existing allocation. Its logical element count may be tiny while its underlying storage still contains a large original tensor. Keeping a small view alive can therefore retain the original storage. An explicit clone makes an independent copy. Detaching a tensor from autograd alone can still leave shared storage. Inspect both storage lifetime and gradient requirements when saving intermediate results.",
    "question": "A 1,024 by 1,024 float32 tensor is held alive only by a view of its first row. If you clone the row and release all references to the original storage, how many KiB of live tensor data are saved? Ignore allocator overhead.",
    "result": 4092,
    "reason": "The full storage uses 4,096 KiB. The independent row uses 4 KiB. The difference is 4,092 KiB. A caching allocator may keep freed memory available for reuse, so a process monitor need not show an immediate decrease.",
    "program": "n=1024\nfull=n*n*4\nrow=n*4\nanswer=(full-row)/1024\nprint(answer)"
  },
  "pt-02": {
    "terms": [["Storage offset","The location in the underlying element buffer where a tensor begins."],["Contiguous layout","A layout in which the logical traversal follows adjacent storage in the specified memory order."]],
    "guide": "Write six values on cards, numbered 0 through 5. Arrange them into two rows of three. Reshaping to three rows of two keeps their reading order. Transposing instead takes each old column as a new row. The shapes now match, yet the second item of the first row differs. Inspect actual values alongside dimensions whenever you change axes.",
    "title": "Use strides to understand a view",
    "theory": "A stride tells you how many storage elements to move when an index increases by one. A contiguous 2 × 3 matrix has strides (3,1). Transposing gives shape (3,2) and strides (1,3). The new order can be represented without rearranging storage. A later reshape may need a copy if the desired traversal cannot be expressed by appropriate strides. Avoid relying on reshape to preserve aliasing.",
    "question": "A transposed view has strides (1,3) and storage offset zero. Which zero-based storage index does its coordinate [2,1] access?",
    "result": 5,
    "reason": "Multiply each coordinate by its stride and add the storage offset. Two steps along the first axis move two positions. One step along the second moves three more. The result points at the last entry of the original six-element allocation.",
    "program": "shape=(3,2)\nstride=(1,3)\nindex=(2,1)\nanswer=sum(i*s for i,s in zip(index,stride))\nprint(answer)"
  },
  "pt-03": {
    "terms": [["Leaf tensor","A tensor created directly rather than as the result of another recorded operation, such as a model parameter."],["Micro-batch","A smaller group processed separately to build the gradient of a larger effective batch."]],
    "guide": "Read backward() as a request to trace a result back to its trainable inputs. If a weight contributes along two branches, both branches contribute to its derivative. A leaf parameter keeps that derivative in its grad field. A later backward call can add more. Clearing gradients and changing parameter values are two separate operations.",
    "title": "Accumulate uneven micro-batches correctly",
    "ref": "https://docs.pytorch.org/docs/stable/notes/autograd.html",
    "theory": "When a full batch does not fit in memory, process smaller pieces before one optimizer step. If each piece returns a mean loss, multiply it by that piece’s fraction of the total examples before backward. With an incomplete last piece, dividing every loss by the number of pieces gives the wrong weighting. Batch-dependent operations such as training-mode batch normalization can still behave differently from one full batch.",
    "question": "Two micro-batches contain 6 and 2 examples. Their mean gradients are 2 and 10. What gradient corresponds to the mean over all eight examples?",
    "result": 4,
    "reason": "The first group contributes 6 × 2 = 12 and the second 2 × 10 = 20. Divide by eight for 4. The unweighted average would be 6. Accumulate all contributions before stepping and clear once per effective batch.",
    "program": "parts=[(6,2),(2,10)]\nn=sum(k for k,g in parts)\nanswer=sum(k*g for k,g in parts)/n\nprint(answer)"
  },
  "pt-04": {
    "terms": [["Sampler","The component that selects dataset indices and their order."],["Collation","Combining individual samples into a batch, possibly adding padding."]],
    "guide": "An index selects one example and its label together. A sampler decides which index comes next. The loader collects several examples and combines them into a batch. For equal-size vectors this usually means stacking them into a new leading dimension. For sentences with different lengths you must choose how to represent the missing positions.",
    "title": "Reduce padding waste with length buckets",
    "ref": "https://docs.pytorch.org/docs/stable/data.html",
    "theory": "When each sentence is padded to the longest in its batch, one long example can dominate the computation. Grouping similar lengths reduces padding. A custom collate function can produce padded tokens and a mask indicating real positions. Maintain randomness within buckets and vary batch order to avoid training through a fixed progression of lengths. Measure tokens per second alongside examples per second.",
    "question": "Lengths are 2, 9, 3 and 8. With batch size two, how many padded token slots are saved by switching from pairs (2,9) and (3,8) to (2,3) and (8,9)?",
    "result": 10,
    "reason": "The first ordering allocates 18 + 16 = 34 positions. The grouped ordering allocates 6 + 18 = 24. Real tokens total 22 in either order. The change saves ten padding positions without dropping examples.",
    "program": "def slots(groups):\n    return sum(len(g)*max(g) for g in groups)\nanswer=slots([[2,9],[3,8]])-slots([[2,3],[8,9]])\nprint(answer)"
  },
  "pt-05": {
    "terms": [["Module","A reusable model component that can own parameters and other components."],["Registration","Making a layer or parameter discoverable by its parent module for training, device moves and saving."]],
    "guide": "A module is a Python object that owns layers and describes how to connect them. The constructor creates the parts once. Each call receives a fresh input, but the same parameter objects take part again. You can inspect named_parameters() to match each trainable tensor to the component that owns it. This is a useful check before constructing the optimizer.",
    "title": "Register every layer that must be trained",
    "theory": "A plain Python list can hold modules and still produce a valid forward pass. The parent may not discover those modules when collecting parameters, moving devices or saving its state. ModuleList registers the elements and lets you control the order in forward. Sequential additionally defines a direct chain of calls. Compare the registered parameter count with an independent calculation before training.",
    "question": "Three independent Linear(4,4) layers with biases are stored only inside a plain list. The output layer is registered normally. How many trainable scalars would be missing from an optimizer built solely from the parent’s parameters?",
    "result": 60,
    "reason": "Each hidden layer contains 16 weights and 4 biases. The missing three layers contain 60 values. A pre-existing optimizer also needs to be updated if layers are added after its construction.",
    "program": "hidden_layers=3\nweights=4*4\nbiases=4\nanswer=hidden_layers*(weights+biases)\nprint(answer)"
  },
  "pt-06": {
    "terms": [["Gradient norm","A single number measuring the size of the combined gradient vector."],["SGD","Stochastic gradient descent, which updates weights using a gradient estimated from selected training examples."]],
    "guide": "Trace a single update with a notebook and write down the weight before prediction, the loss, the gradient and the weight after step(). If loss changes but the weight does not, check whether the gradient exists, whether the optimizer owns the parameter and whether the rate is nonzero. Test on a tiny fixed batch before diagnosing a large run.",
    "title": "Clip a gradient without changing its direction",
    "theory": "Global norm clipping treats all parameter gradients as a single vector. If its Euclidean length exceeds a threshold, multiply every component by the same factor to bring the length to the threshold. This limits a single extreme update under plain SGD while preserving component ratios. Clip after accumulating the intended gradients and before stepping. Momentum and adaptive scaling can still change the final update.",
    "question": "A gradient is [6,8]. Clip its global norm to 5 and use plain SGD with learning rate 0.2. What is the absolute change in the second weight?",
    "result": 0.8,
    "reason": "The original norm is 10. Scaling by 5/10 gives [3,4]. The second update has magnitude 0.2 × 4. Clipping each component independently to 5 would produce [5,5] and rotate the gradient.",
    "program": "from math import hypot\ng=[6,8]\nscale=min(1,5/hypot(*g))\nclipped=[v*scale for v in g]\nprint(clipped)\nanswer=.2*abs(clipped[1])\nprint(answer)"
  },
  "pt-07": {
    "terms": [["Running statistics","Estimates updated across training batches and retained for later use."],["Inference","Using a trained model to produce outputs for inputs."]],
    "guide": "During evaluation, first set the model’s mode. Then choose whether gradient tracking is needed. An ordinary prediction can run with inference_mode. An explanation that differentiates a class score with respect to its input still needs gradients, even with the model in evaluation mode. These choices control different behavior.",
    "title": "Understand batch normalization at inference",
    "ref": "https://docs.pytorch.org/docs/stable/notes/autograd.html",
    "theory": "With running statistics enabled, a batch normalization layer updates estimates during training and uses those stored statistics in evaluation. An incoming batch from a different population may be far from the stored mean. A batch of one can also behave very differently from a large training batch. When debugging unexpected outputs, inspect the running statistics, preprocessing and mode before assuming the weights are corrupt.",
    "question": "A layer in evaluation uses running mean 10 and variance 4. Its learned scale is 3 and shift is −1. Ignoring epsilon for this calculation, what output does input 14 produce?",
    "result": 5,
    "reason": "Subtract 10 and divide by the standard deviation of 2. The normalized value is 2. Multiply by 3 and add −1. A real layer adds a small epsilon inside the square root for numerical stability.",
    "program": "from math import sqrt\nx,mu,var=14,10,4\nscale,shift=3,-1\nanswer=scale*(x-mu)/sqrt(var)+shift\nprint(answer)"
  },
  "pt-08": {
    "terms": [["State dictionary","A mapping from names to model tensors or other state needed to restore a component."],["Momentum","A running contribution from previous gradients that influences future updates."]],
    "guide": "A saved weight dictionary describes values indexed by names. It needs matching model code to explain what those values do. For inference, first recreate the layers, load the trusted state and check a fixed input. For training, also ask where the optimizer and learning-rate schedule were when the run paused.",
    "title": "Verify the first update after a restart",
    "ref": "https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html",
    "theory": "A momentum optimizer carries an accumulated direction across updates. Restoring weights alone can reproduce an immediate prediction while the next update differs. Save the optimizer, schedule, training position and relevant random states. To test recovery, compare the next loss and parameter update on the same batch against an uninterrupted run. A deep copy or immediate serialization also prevents a saved best state from following later mutations.",
    "question": "Use the momentum rule v = 0.9 × previous v + gradient, with previous v = 4, gradient = 2 and rate 0.1. How much larger is the update magnitude than after restarting with velocity zero?",
    "result": 0.36,
    "reason": "Restored velocity becomes 5.6, giving an update of 0.56. Starting from zero gives 2 and an update of 0.2. The difference comes entirely from missing optimizer history.",
    "program": "def update(v):\n    return .1*(.9*v+2)\nanswer=round(update(4)-update(0),6)\nprint(answer)"
  }
});
