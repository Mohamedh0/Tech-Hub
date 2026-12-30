// Additional lessons retain permanent IDs independently of their syllabus position.
for(const {key,lesson,depth} of [
  {
    "key": "analysis",
    "lesson": {
      "id": "da-00",
      "title": "What counts as data?",
      "goal": "Turn a daily observation into a question you can answer.",
      "intro": "A café owner sees a queue and asks whether service is slow. A queue is a clue. To investigate, record how many minutes each customer waits between joining the line and placing an order. Data are those recorded observations. Analysis connects the observations to a question.",
      "mechanism": "Ask how many visits took longer than five minutes. Compare each measured time with five and add one for each true comparison. To find the share, divide that count by all measured visits. Multiplying by 100 expresses the share as a percentage. Keep the original times so another person can check your rule.",
      "example": "waits = [2, 5, 9]\nlimit = 5\nlate = [w for w in waits if w > limit]\nprint(len(late))",
      "lineNotes": [
        "The equals sign gives a name to a list of three times.",
        "Store the rule separately so it can change.",
        "Take each time w in turn and keep it only when the comparison is true.",
        "len counts the kept items and print displays the count."
      ],
      "trace": "The kept list is [9]. The displayed count is 1.",
      "native": "import pandas as pd\nwaits = pd.Series([2,5,9])\nprint((waits > 5).sum())",
      "task": "Count waits strictly above five minutes.",
      "starter": "def count_late(times):\n    pass",
      "hint": "Count the entries in a filtered list.",
      "answer": "def count_late(times):\n    return len([x for x in times if x > 5])",
      "tests": "count_late([2,5,9]) == 1\ncount_late([]) == 0\ncount_late([6,7]) == 2",
      "question": "In a list with one waiting time per café visit, what does one entry measure?",
      "options": [
        "One visit’s waiting time",
        "One unique person",
        "The entire day’s revenue"
      ],
      "why": "A person can make several visits. Define the event and unit before counting.",
      "stretch": "Replace the rule with at least five. Explain which observation changes status and recalculate the share."
    },
    "depth": {
      "terms": [
        [
          "Observation",
          "One event you chose to record, here a visit."
        ],
        [
          "Unit",
          "The scale of a measurement, here minutes."
        ]
      ],
      "guide": "Think of a stopwatch and a notebook. Start a fresh line each time someone joins. Write down the elapsed minutes even when the wait is zero. A customer who returns later creates a second visit. Counting visits answers a different question from counting distinct people.",
      "title": "How much could missing visits matter?",
      "theory": "A missing time might have been short or long. Count both extreme possibilities to bound the answer without guessing what happened.",
      "question": "Of five visits, one is known late and two have missing times. What is the maximum possible late percentage?",
      "result": 60,
      "reason": "At most three were late. Three divided by five is 0.6, or 60%.",
      "program": "answer = 100 * (1 + 2) / 5\nprint(answer)"
    }
  },
  {
    "key": "analysis",
    "lesson": {
      "id": "da-90",
      "title": "Freshness checks for daily reports",
      "goal": "Decide whether a report can safely refresh.",
      "intro": "A sales dashboard can load successfully and still show yesterday’s sales. Before releasing it, compare the latest complete source interval with the time readers expect. A green job status alone tells you only that a process finished.",
      "mechanism": "Use minutes on one UTC timeline. Lag equals check time minus the end of the last complete interval. Accept lag from zero through the agreed budget. Reject negative lag as a clock error. If a check fails, keep the last verified snapshot, display its age and alert the owner.",
      "example": "now = 60\ncutoff = 48\nlag = now - cutoff\nprint(0 <= lag <= 10)",
      "lineNotes": [
        "Use minutes since 09:00.",
        "Read the verified source cutoff.",
        "Subtract to measure elapsed minutes.",
        "The chained comparison requires both bounds to hold."
      ],
      "trace": "The lag is 12. The release check prints False.",
      "native": "import pandas as pd\ntimes = pd.to_datetime(['2025-01-01 10:00Z','2025-01-01 09:48Z'])\nprint((times[0]-times[1]).total_seconds()/60)",
      "task": "Accept a lag only when it is within the inclusive budget and nonnegative.",
      "starter": "def fresh(lag, budget):\n    pass",
      "hint": "Use a chained comparison.",
      "answer": "def fresh(lag, budget):\n    return 0 <= lag <= budget",
      "tests": "fresh(10,10) == True\nfresh(-1,10) == False\nfresh(11,10) == False",
      "question": "Which timestamp best protects a complete report?",
      "options": [
        "Verified complete cutoff",
        "Newest individual sale",
        "Job start time"
      ],
      "why": "The verified cutoff accounts for missing intervals. A single recent event cannot guarantee coverage.",
      "stretch": "Design a retry policy that distinguishes missing partitions from clock skew and specifies when to notify readers."
    },
    "depth": {
      "terms": [
        [
          "Watermark",
          "The time through which the source guarantees completeness."
        ],
        [
          "Freshness budget",
          "Maximum tolerated age at publication."
        ]
      ],
      "guide": "Treat the source like a newspaper delivery. A courier can arrive on time carrying an old edition. Check both the delivery receipt and the date printed on the paper. Store the verified cutoff with each published snapshot.",
      "title": "Multiple source dependencies",
      "theory": "A joined report needs both feeds through the same cutoff. The slower feed limits the common window. Restrict both inputs to that window for a consistent comparison.",
      "question": "At minute 100, feeds are complete through 96 and 83. What is the common lag in minutes?",
      "result": 17,
      "reason": "The common cutoff is 83. Subtracting it from 100 gives 17.",
      "program": "answer = 100 - min(96,83)\nprint(answer)"
    }
  },
  {
    "key": "classical",
    "lesson": {
      "id": "mlc-00",
      "title": "How can a machine learn from examples?",
      "goal": "Use past observations to predict a new outcome.",
      "intro": "Imagine sorting fruit by mass when the labels fall off. You have a few labeled apples and pears. A learning algorithm uses examples to make a prediction for an unfamiliar fruit. The prediction can be wrong even if the arithmetic is perfect.",
      "mechanism": "Distance on a number line is the absolute difference. Subtract the reference mass, then discard the sign. A smaller gap means a closer match. A tie needs a stated rule. This simple learning method stores examples during training and does most of its work at prediction time.",
      "example": "mass = 160\napple = abs(mass - 120)\npear = abs(mass - 180)\nprint('apple' if apple <= pear else 'pear')",
      "lineNotes": [
        "Store the new measurement.",
        "abs turns the first difference into a nonnegative gap.",
        "Measure the second gap with the same unit.",
        "Choose apple for a smaller gap or a tie, otherwise pear."
      ],
      "trace": "40 is greater than 20, so the condition fails and Python prints pear.",
      "native": "from sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=1)\nmodel.fit([[120],[180]], ['apple','pear'])\nprint(model.predict([[160]]))",
      "task": "Return the distance between two masses.",
      "starter": "def gap(a, b):\n    pass",
      "hint": "Distance is never negative.",
      "answer": "def gap(a, b):\n    return abs(a-b)",
      "tests": "gap(120,160) == 40\ngap(180,160) == 20\ngap(120,120) == 0",
      "question": "What does a small absolute difference in fruit mass tell us?",
      "options": [
        "The masses are similar",
        "The label is guaranteed",
        "The model knows the color"
      ],
      "why": "A distance describes only the features measured. Check errors on unseen examples.",
      "stretch": "Add a 155 g apple and predict again for 160 g. Explain why an extra example changes the boundary."
    },
    "depth": {
      "terms": [
        [
          "Feature",
          "A measured clue available when predicting."
        ],
        [
          "Label",
          "The outcome attached to a known example."
        ]
      ],
      "guide": "Think of matching a paint chip to the closest color on a sample card. Here the only clue is mass in grams. Keep a 120 g apple and a 180 g pear as reference examples. For a new fruit, compare both gaps and borrow the closer label.",
      "title": "Where predictions switch",
      "theory": "Between two references, the two gaps add to their separation. At equal distance each gap is half the separation. This defines a decision boundary.",
      "question": "With references at 100 and 170 grams, where is the tie in grams?",
      "result": 135,
      "reason": "The gap is 70. Move 35 from the lighter example to reach 135.",
      "program": "answer = (100 + 170) / 2\nprint(answer)"
    }
  },
  {
    "key": "classical",
    "lesson": {
      "id": "mlc-90",
      "title": "Choosing a decision threshold by cost",
      "goal": "Compare operating points using the consequences of errors.",
      "intro": "A support team flags likely urgent tickets. A missed urgent ticket costs ten staff minutes later. Reviewing a false alarm costs two minutes now. Equal accuracy can conceal very different workloads, so translate both errors into one unit before choosing a threshold.",
      "mechanism": "Multiply false alarms by their unit cost and missed cases by theirs. Add the two products and divide by ticket count for cost per ticket. Compare against current practice. Freeze the selected threshold before final testing and revisit the assumptions when staffing or traffic changes.",
      "example": "errors = [(12, 3), (20, 1)]\ncosts = [2*f + 10*m for f,m in errors]\nprint(min(costs))",
      "lineNotes": [
        "Pair false alarms with misses for each candidate.",
        "Unpack each pair and apply the two prices.",
        "Select the lowest total for this shared window."
      ],
      "trace": "The list contains 54 and 50. The minimum is 50 minutes.",
      "native": "import numpy as np\nerrors = np.array([[12,3],[20,1]])\nprint(errors @ np.array([2,10]))",
      "task": "Calculate the total staff minutes for false alarms and misses.",
      "starter": "def cost(false_alarms, misses):\n    pass",
      "hint": "Charge two and ten minutes respectively.",
      "answer": "def cost(false_alarms, misses):\n    return 2*false_alarms + 10*misses",
      "tests": "cost(12,3) == 54\ncost(20,1) == 50\ncost(0,0) == 0",
      "question": "With fixed error costs, when can two thresholds’ total costs be compared directly without adjusting for sample size?",
      "options": [
        "On the same set of tickets",
        "On arbitrary traffic volumes",
        "Only when accuracy is identical"
      ],
      "why": "Hold the population fixed to isolate the effect of changing the rule.",
      "stretch": "Evaluate both rules when review capacity is 15 false alarms. Explain the difference between a hard constraint and a price."
    },
    "depth": {
      "terms": [
        [
          "Operating point",
          "The pattern of errors at one threshold."
        ],
        [
          "Expected cost",
          "Average loss per decision under a stated mix of cases."
        ]
      ],
      "guide": "Think of setting a smoke alarm. Greater sensitivity catches more incidents and can also interrupt more people. Replay candidate thresholds on the same labeled validation period, preserving the real frequency of urgent cases.",
      "title": "Break-even analysis",
      "theory": "The decision can reverse when unit costs change. Express each rule’s cost as a function of the unknown miss price and find their intersection.",
      "question": "At two minutes per false alarm, what miss price in minutes makes A and B equally costly?",
      "result": 8,
      "reason": "B adds eight false alarms costing 16 minutes and prevents two misses. Each avoided miss must save eight minutes.",
      "program": "answer = (20-12)*2/(3-1)\nprint(answer)"
    }
  },
  {
    "key": "deep",
    "lesson": {
      "id": "dln-00",
      "title": "What does an artificial neuron do?",
      "goal": "Trace one input through a weight and a bias.",
      "intro": "A neural network is a collection of small calculations connected together. Start with one. Suppose a delivery service estimates travel time from distance. Some time is spent collecting the parcel before the vehicle moves. We need a rule that captures both parts.",
      "mechanism": "Write the score as w × x + b. The input x measures kilometers. The weight w measures minutes per kilometer. Their product is minutes, so adding a bias b measured in minutes makes sense. A later operation called an activation can change the score before it reaches the next neuron.",
      "example": "x = 4\nw = 3\nb = 5\nprint(w * x + b)",
      "lineNotes": [
        "Give the distance a name.",
        "Set the rate per kilometer.",
        "Store the fixed pickup time.",
        "The star multiplies first. Add pickup and display the result."
      ],
      "trace": "Python multiplies 3 by 4 before adding 5. The result is 17.",
      "native": "import numpy as np\ndistance = np.array([0,2,4])\nprint(3*distance + 5)",
      "task": "Return the score before activation.",
      "starter": "def score(x, w, b):\n    pass",
      "hint": "Multiply only the input by the weight.",
      "answer": "def score(x, w, b):\n    return w*x+b",
      "tests": "score(4,3,5) == 17\nscore(0,3,5) == 5\nscore(2,-1,3) == 1",
      "question": "In the linear estimate w × distance + b, which term determines the result at distance zero?",
      "options": [
        "Bias",
        "Distance multiplier alone",
        "Number of training examples alone"
      ],
      "why": "Multiplication by zero removes the weighted input. The bias remains.",
      "stretch": "Use two inputs for kilometers and traffic lights. Give each weight a unit and test a route with no lights."
    },
    "depth": {
      "terms": [
        [
          "Weight",
          "A multiplier controlling how strongly an input affects the score."
        ],
        [
          "Bias",
          "The score when the input is zero, before activation."
        ]
      ],
      "guide": "Imagine a taxi meter with a starting charge and a charge per kilometer. A neuron can combine a fixed starting amount with a scaled input in exactly this way. Learning adjusts those two numbers using examples with known answers.",
      "title": "Infer a weight from two examples",
      "theory": "If two deliveries share a pickup time, subtracting the shorter estimate cancels that fixed term. Divide the time difference by the distance difference to recover the rate.",
      "question": "Two kilometers take 11 minutes and six take 23. How many minutes does each extra kilometer add?",
      "result": 3,
      "reason": "The extra four kilometers take twelve minutes. Twelve divided by four gives three.",
      "program": "answer = (23-11)/(6-2)\nprint(answer)"
    }
  },
  {
    "key": "deep",
    "lesson": {
      "id": "dln-90",
      "title": "Plan memory for a training batch",
      "goal": "Estimate a safe batch size before a training run.",
      "intro": "A model can load successfully and still run out of memory on its first backward pass. During training, intermediate results must often survive until gradients are computed. Separate persistent allocations from those that grow with batch size.",
      "mechanism": "Approximate peak memory as fixed memory plus batch size times memory per example. Subtract a reserve from capacity before comparing. Use the largest integer batch that fits this estimate as a starting point. Variable sequence lengths and algorithm choices can change the slope.",
      "example": "usable = 12 - 2\nremaining = usable - 4\nprint(int(remaining // 0.75))",
      "lineNotes": [
        "Remove the reserve first.",
        "Subtract persistent allocations.",
        "Floor division counts whole examples and int formats the result."
      ],
      "trace": "Eight examples fit the simplified budget exactly.",
      "native": "import numpy as np\nsizes = np.arange(1,17)\nprint(sizes[4 + sizes*.75 <= 10])",
      "task": "Return whole examples that fit in nonnegative free MiB given a positive cost per example.",
      "starter": "def capacity(free, each):\n    pass",
      "hint": "Round down using //.",
      "answer": "def capacity(free, each):\n    return free // each",
      "tests": "capacity(600,75) == 8\ncapacity(601,75) == 8\ncapacity(10,20) == 0",
      "question": "What should the peak measurement include?",
      "options": [
        "A complete training update",
        "Only model loading",
        "Only inference"
      ],
      "why": "Training adds saved activations, gradients and optimizer state to the memory budget.",
      "stretch": "Measure peaks at three batch sizes. Use two to fit a line and the third to test the estimate."
    },
    "depth": {
      "terms": [
        [
          "Activation",
          "Intermediate layer output that may be needed for gradients."
        ],
        [
          "Reserve",
          "Capacity deliberately left available for fluctuations."
        ]
      ],
      "guide": "Pack a suitcase with fixed equipment first. Each example then adds a bundle of saved activations. Leave room for temporary workspaces and measure the actual peak across a full update, including the first optimizer step.",
      "title": "Estimate the marginal cost",
      "theory": "Measure the same workload at two batch sizes. The difference removes the fixed component if the execution strategy stays constant.",
      "question": "Batches of four and eight peak at 7000 and 9000 MiB. Estimate MiB per added example.",
      "result": 500,
      "reason": "The extra 2000 MiB covers four more examples. Divide by four.",
      "program": "answer = (9000-7000)/(8-4)\nprint(answer)"
    }
  },
  {
    "key": "tensorflow",
    "lesson": {
      "id": "tf-00",
      "title": "Why put numbers into tensors?",
      "goal": "Describe one number, a list and a rectangular grid.",
      "intro": "TensorFlow works with numbers arranged in regular groups called tensors. A single temperature can describe one room. A list can describe several rooms. To keep readings from several days together, put each day on a separate row.",
      "mechanism": "The shape lists the length of each direction, called an axis. Two days and three rooms give shape (2, 3). Multiply the lengths to count six readings. A single number has no axes. A list has one axis, even if it contains only one reading.",
      "example": "days = [[18,19,21], [20,22,23]]\ntuesday = days[1]\nprint(tuesday[1])",
      "lineNotes": [
        "Each inner pair of brackets groups one day. The outer list holds both days.",
        "Positions start at zero, so position one gives the second row.",
        "Choose the second room in that row and show its temperature."
      ],
      "trace": "The chosen row is [20, 22, 23]. Its second value is 22.",
      "native": "import tensorflow as tf\ndays = tf.constant([[18,19,21],[20,22,23]])\nprint(days.shape, days[1,1].numpy())",
      "task": "Count readings for a rectangular set of days and rooms.",
      "starter": "def readings(days, rooms):\n    pass",
      "hint": "Every day contributes the same number of rooms.",
      "answer": "def readings(days, rooms):\n    return days * rooms",
      "tests": "readings(2,3) == 6\nreadings(1,1) == 1\nreadings(4,3) == 12",
      "question": "In a temperature grid with one row per day and one column per room, what does the first dimension count?",
      "options": [
        "Number of days",
        "Temperature in room one",
        "Total readings"
      ],
      "why": "Shape describes the arrangement. The meaning of each axis comes from how you recorded the data.",
      "stretch": "Draw the same readings with rooms as rows. Find Tuesday’s second reading again and compare the shapes."
    },
    "depth": {
      "terms": [
        [
          "Tensor",
          "A regular arrangement of values with a known shape."
        ],
        [
          "Axis",
          "One direction along which positions can vary."
        ]
      ],
      "guide": "Picture a seating chart. A seat has a row number and a position within that row. To find a reading, choose a day first and a room second. The order is a convention you must remember when passing data between programs.",
      "title": "Add a measurement axis",
      "theory": "If each room reports both temperature and humidity, each former position now holds two numbers. A third axis identifies the measurement.",
      "question": "How many numbers describe four days, three rooms and two measurements?",
      "result": 24,
      "reason": "Each day needs six numbers and there are four days.",
      "program": "answer = 4 * 3 * 2\nprint(answer)"
    }
  },
  {
    "key": "tensorflow",
    "lesson": {
      "id": "tf-90",
      "title": "Detect input pipeline stalls",
      "goal": "Estimate how much training time input overlap can save.",
      "intro": "An accelerator may sit idle while a CPU decodes the next batch. Start by timing input preparation and model computation separately. Compare synthetic ready-made inputs against the real pipeline to check whether input work limits throughput.",
      "mechanism": "Sequential time per batch equals input time plus compute time. With ideal overlap, steady-state time approaches the slower stage. The first batch still needs preparation. Measure after warm-up, inspect a trace and keep validation data ordering deterministic when required.",
      "example": "prep = 8\ncompute = 12\ninterval = max(prep, compute)\nprint(round(1000 / interval, 1))",
      "lineNotes": [
        "Measure input in milliseconds.",
        "Use the same units for model time.",
        "Select the bottleneck under ideal overlap.",
        "Convert milliseconds into batches per second and round to one decimal."
      ],
      "trace": "The limiting time is 12 ms, giving 83.3 batches per second.",
      "native": "import tensorflow as tf\nds = tf.data.Dataset.range(8).batch(2).prefetch(1)\nprint([x.numpy().tolist() for x in ds])",
      "task": "Return the ideal steady-state interval for independent stages.",
      "starter": "def interval(prep, compute):\n    pass",
      "hint": "Only the slower stage limits the ideal rate.",
      "answer": "def interval(prep, compute):\n    return max(prep,compute)",
      "tests": "interval(8,12) == 12\ninterval(20,12) == 20\ninterval(5,5) == 5",
      "question": "What should you measure after adding prefetch?",
      "options": [
        "End-to-end throughput after warm-up",
        "Buffer length alone",
        "Model parameter count alone"
      ],
      "why": "Overlap is an assumption to verify with elapsed time and a trace.",
      "stretch": "Measure a real pipeline against a synthetic baseline. Explain how you would isolate storage from decoding."
    },
    "depth": {
      "terms": [
        [
          "Prefetch",
          "Prepare future batches while the current one runs."
        ],
        [
          "Throughput",
          "Completed batches per unit of time."
        ]
      ],
      "guide": "Think of a kitchen preparing the next order while a courier delivers the current one. A prefetch buffer holds prepared batches. Overlap helps when the two stages can run concurrently and have enough memory for their buffers.",
      "title": "Include startup cost",
      "theory": "The first batch traverses both stages. Each remaining batch costs one bottleneck interval in a perfectly overlapped two-stage pipeline.",
      "question": "With 8 ms input and 12 ms compute, how many ms for five batches from an empty pipeline?",
      "result": 68,
      "reason": "The first costs 20 ms. Four more intervals add 48.",
      "program": "answer = 8 + 12 + 4*max(8,12)\nprint(answer)"
    }
  },
  {
    "key": "pytorch",
    "lesson": {
      "id": "pt-00",
      "title": "From Python numbers to PyTorch",
      "goal": "Predict what happens when a whole group of numbers is scaled.",
      "intro": "Suppose a shop stores prices in dollars and needs cents for every item. You could multiply each price separately. PyTorch lets you collect numbers in a tensor and describe a calculation once for every position. The same idea later scales thousands of measurements at once.",
      "mechanism": "Take prices [2, 3, 5]. Multiplying each by 100 produces [200, 300, 500]. There are still three positions. In ordinary Python, multiplying a list repeats the entire list. The Python walkthrough makes the per-item rule explicit. Compare it with the shorter tensor expression.",
      "example": "prices = [2, 3, 5]\nscaled = [p * 4 for p in prices]\nprint(scaled)",
      "lineNotes": [
        "Give the three prices a name.",
        "Read each price as p and put its product into a new list.",
        "Show all three results in their original order."
      ],
      "trace": "The new list is [8, 12, 20]. The old list remains available.",
      "native": "import torch\nprices = torch.tensor([2,3,5])\nprint(prices * 4)",
      "task": "Multiply each entry by the supplied factor and return a list.",
      "starter": "def scale(values, factor):\n    pass",
      "hint": "Use a list comprehension to visit every entry.",
      "answer": "def scale(values, factor):\n    return [x*factor for x in values]",
      "tests": "scale([2,3],4) == [8,12]\nscale([],2) == []\nscale([5],0) == [0]",
      "question": "What stays fixed when a tensor is multiplied by a scalar?",
      "options": [
        "Its shape",
        "Its total in every case",
        "Its largest value in every case"
      ],
      "why": "Each position produces one output position. Values can change while the arrangement stays fixed.",
      "stretch": "Scale prices by 100 and then subtract a 25-cent discount per item. Explain why reversing the operations changes the units."
    },
    "depth": {
      "terms": [
        [
          "Element",
          "One value in a collection."
        ],
        [
          "Scalar",
          "A single number, such as the multiplier."
        ]
      ],
      "guide": "Imagine a rubber stamp applied to every box in a tray. The rule is the same in each box, but each result depends on the number already there. No boxes are added. This is called an elementwise operation.",
      "title": "Check the result using a total",
      "theory": "For exact arithmetic the sum of scaled values equals the original sum times the common multiplier. This catches some mistakes but cannot detect a permutation.",
      "question": "Three values sum to 17. What total should you expect after multiplying each by six?",
      "result": 102,
      "reason": "Distribute six across the sum to get six times seventeen.",
      "program": "answer = 17 * 6\nprint(answer)"
    }
  },
  {
    "key": "pytorch",
    "lesson": {
      "id": "pt-90",
      "title": "Gradient accumulation under a memory limit",
      "goal": "Reproduce an effective batch with smaller forward passes.",
      "intro": "When a full batch exceeds memory, divide it into smaller groups. PyTorch accumulates gradients into each parameter as backward runs. Clear them once before the group and step the optimizer once after all contributions have arrived.",
      "mechanism": "For a mean loss over N examples, each group contributes its summed loss divided by N. Differentiation distributes over addition. Backpropagate each scaled contribution immediately so its graph can be released. Batch-dependent layers and stochastic operations can still differ from a full batch.",
      "example": "sums = [8, 12]\ncounts = [4, 2]\nprint(sum(sums) / sum(counts))",
      "lineNotes": [
        "Record summed losses per group.",
        "Keep the actual counts including a short tail.",
        "Normalize once by the total population."
      ],
      "trace": "The calculation gives 20/6. Each individual loss has coefficient 1/6.",
      "native": "import torch\nw = torch.tensor(1., requires_grad=True)\nfor x in [torch.tensor([2.,2.,2.,2.]), torch.tensor([6.,6.])]:\n    ((w*x).sum()/6).backward()\nprint(w.grad.item())",
      "task": "Return the effective batch size from actual group sizes.",
      "starter": "def effective(sizes):\n    pass",
      "hint": "Include a short final group.",
      "answer": "def effective(sizes):\n    return sum(sizes)",
      "tests": "effective([4,2]) == 6\neffective([8,8,1]) == 17\neffective([3]) == 3",
      "question": "When should the optimizer step?",
      "options": [
        "After all contributions",
        "Before each backward call",
        "Once per individual loss"
      ],
      "why": "The weights must stay fixed while collecting gradients for one effective batch.",
      "stretch": "Compare gradients from one full batch and uneven microbatches using a linear layer. Repeat with batch normalization and explain any discrepancy."
    },
    "depth": {
      "terms": [
        [
          "Microbatch",
          "A subset processed in one forward and backward pass."
        ],
        [
          "Effective batch",
          "All examples contributing to one optimizer update."
        ]
      ],
      "guide": "Imagine merging exam scores from rooms of different sizes. A room mean needs a weight proportional to its population. Give each example equal influence by summing losses inside each group and dividing by the total number of examples.",
      "title": "Weighting a mean loss",
      "theory": "If a loss function returns a mean, rescale that mean by the fraction of all examples in its group before backward. This recovers the summed-loss formulation.",
      "question": "A group has three of twelve examples. What percentage of the total weight should its mean receive?",
      "result": 25,
      "reason": "Three divided by twelve is one quarter. Multiply by 100 for percent.",
      "program": "answer = 100*3/12\nprint(answer)"
    }
  },
  {
    "key": "vision",
    "lesson": {
      "id": "cv-00",
      "title": "What is a digital image?",
      "goal": "Read a tiny picture as a grid of brightness values.",
      "intro": "A camera turns incoming light into numbers. To see how numbers can represent a picture, imagine a black and white drawing on squared paper. Look at each square in order and record whether it is dark or light. Each position in this simplified picture is a pixel.",
      "mechanism": "Use zero for black and one for white. In a rectangular image, width counts columns across and height counts rows down. Multiply them to count positions. The proportion of white pixels measures coverage. Two patterns can have identical coverage even when the white tiles form different shapes.",
      "example": "image = [[1,0,1], [0,1,0]]\ntop = image[0]\nwhite = sum(top) + sum(image[1])\nprint(white)",
      "lineNotes": [
        "The outer brackets hold the picture and the inner brackets hold its rows.",
        "Python starts counting positions at zero. Select the top row.",
        "Add the ones in each row. Zeros add nothing.",
        "Display how many positions are white."
      ],
      "trace": "The top contributes two and the bottom contributes one. Python prints 3.",
      "native": "import numpy as np\nimage = np.array([[1,0,1],[0,1,0]])\nprint(image.shape, image.sum())",
      "task": "Count positions in a rectangular image.",
      "starter": "def pixels(width, height):\n    pass",
      "hint": "Each row has width positions.",
      "answer": "def pixels(width, height):\n    return width * height",
      "tests": "pixels(3,2) == 6\npixels(1,1) == 1\npixels(4,3) == 12",
      "question": "Which change can keep the white count fixed?",
      "options": [
        "Swapping two rows",
        "Turning a single zero into one",
        "Deleting a row with white cells"
      ],
      "why": "A rearrangement changes positions while preserving the values. Counting alone loses spatial information.",
      "stretch": "Draw two four-by-four patterns with four white cells. Invent a rule that distinguishes a horizontal line from a diagonal."
    },
    "depth": {
      "terms": [
        [
          "Pixel",
          "A single sample at one position in an image."
        ],
        [
          "Binary image",
          "An image whose pixels have two possible values."
        ]
      ],
      "guide": "Build a mosaic with black and white tiles. Keep a list of rows from top to bottom. Within each row, place tiles from left to right. Anyone following the same ordering and color rule can rebuild the picture from the numbers alone.",
      "title": "Recover an image dimension",
      "theory": "When every row is the same length, divide the number of positions by the width to recover height. A remainder signals that the proposed dimensions need checking.",
      "question": "A rectangular picture has 24 pixels and width six. How many rows does it have?",
      "result": 4,
      "reason": "Four complete rows of six account for all 24 positions.",
      "program": "answer = 24 // 6\nprint(answer)"
    }
  },
  {
    "key": "vision",
    "lesson": {
      "id": "cv-90",
      "title": "Real-time inference and frame budgets",
      "goal": "Check whether a serial video pipeline can keep up.",
      "intro": "A camera continues producing frames while a detector runs. If the pipeline completes frames more slowly than they arrive, queued work grows and the displayed boxes describe an increasingly old scene. Measure capture-to-display age alongside throughput.",
      "mechanism": "Divide 1000 by frames per second to get the interval in milliseconds. In a serial design add decode, preprocessing, inference and rendering time. Compare the sum with the interval. Measure slow frames as well as the median and choose a bounded queue policy appropriate for the application.",
      "example": "budget = 1000 / 25\ntotal = 12 + 32\nprint(budget - total)",
      "lineNotes": [
        "Convert the stream rate to milliseconds.",
        "Add all serial work including the detector.",
        "Subtract measured work to expose spare time or a deficit."
      ],
      "trace": "The result is −4 ms. The pipeline needs lower service time or a different frame policy.",
      "native": "import numpy as np\ntimes = np.array([29,31,33,46,52])\nprint(np.percentile(times,95))",
      "task": "Return spare milliseconds for a frame with a given budget and serial stage durations.",
      "starter": "def slack(budget, stages):\n    pass",
      "hint": "Subtract the sum of all stages.",
      "answer": "def slack(budget, stages):\n    return budget-sum(stages)",
      "tests": "slack(40,[12,32]) == -4\nslack(40,[12,28]) == 0\nslack(50,[10,20]) == 20",
      "question": "What reveals stale predictions most directly?",
      "options": [
        "Capture-to-display age",
        "Model file size",
        "Average confidence"
      ],
      "why": "A fast detector can still serve old frames from a queue. Measure the age of the result a person sees.",
      "stretch": "Compare dropping the oldest queued frame with retaining every frame for live preview and for offline inspection."
    },
    "depth": {
      "terms": [
        [
          "Frame budget",
          "Time available per incoming frame at the target rate."
        ],
        [
          "Latency",
          "Elapsed time between capture and a usable result."
        ]
      ],
      "guide": "Think of travelers arriving at one checkpoint every 40 milliseconds. If service takes 45 milliseconds each, every new arrival adds another five milliseconds of delay. An unbounded queue preserves frames at the cost of freshness.",
      "title": "Bound a backlog",
      "theory": "With constant arrivals, one serial worker and no drops, each overloaded interval adds the service deficit to unfinished work. A faster interval can reduce that backlog.",
      "question": "At 25 fps and 46 ms per frame, how many milliseconds of work remain after ten 40 ms intervals starting with the first arrival?",
      "result": 60,
      "reason": "Ten frames require 460 ms. Only 400 ms have elapsed.",
      "program": "answer = 10*(46-40)\nprint(answer)"
    }
  },
  {
    "key": "language",
    "lesson": {
      "id": "nlp-00",
      "title": "How can a computer compare sentences?",
      "goal": "Use shared words as a first measure of similarity.",
      "intro": "Natural language processing uses computers to work with human language. Imagine searching your notes for blue sky. A simple search can look for words that occur in both your request and a note. It gives a useful first signal even before you train a model.",
      "mechanism": "For this experiment use lowercase English words separated by spaces. Split the sentence into words, then collect distinct words in a set. The intersection of two sets contains their shared members. Divide the shared count by the number of distinct request words to measure coverage for a nonempty request.",
      "example": "query = set('blue sky'.split())\nnote = set('blue blue sea'.split())\nshared = query.intersection(note)\nprint(len(shared))",
      "lineNotes": [
        "Quotes mark text. split separates words and set keeps one copy of each.",
        "Apply the same rule to the note, collapsing the repeated blue.",
        "Keep only words found in both collections.",
        "Display the number of distinct matches."
      ],
      "trace": "The shared set contains only blue. Python prints 1.",
      "native": "from collections import Counter\nprint(Counter('blue blue sea'.split()))",
      "task": "Count distinct words in a space-separated string.",
      "starter": "def distinct(text):\n    pass",
      "hint": "Split the text, remove repetitions with set and count with len.",
      "answer": "def distinct(text):\n    return len(set(text.split()))",
      "tests": "distinct('blue blue sea') == 2\ndistinct('') == 0\ndistinct('a b c') == 3",
      "question": "What information disappears in a set of words?",
      "options": [
        "Word order",
        "Whether blue appears",
        "The distinct words"
      ],
      "why": "Sets preserve membership while discarding repetitions and sequence. Meaning often depends on both.",
      "stretch": "Find a sentence that covers every query word but contradicts the query. Explain what a stronger search method would need."
    },
    "depth": {
      "terms": [
        [
          "Query",
          "The words someone searches for."
        ],
        [
          "Set",
          "A collection that keeps each distinct item once."
        ]
      ],
      "guide": "Make a card for each distinct word in the request. Lay the cards next to a sentence. Turn over a card whenever its word appears. Repeating a word does not turn over a second card. Count the cards you turned over.",
      "title": "Penalize extra words",
      "theory": "Coverage ignores how many unrelated terms appear. Jaccard similarity divides the shared count by the number of distinct words across both texts. Each shared word counts once in that union.",
      "question": "For blue sky and blue sea sky today, what is the Jaccard similarity as a percentage?",
      "result": 50,
      "reason": "Two shared words divided by four distinct words gives one half.",
      "program": "answer = 100*2/4\nprint(answer)"
    }
  },
  {
    "key": "language",
    "lesson": {
      "id": "nlp-90",
      "title": "Plan a context budget for an LLM",
      "goal": "Reserve space for the answer before retrieving passages.",
      "intro": "A language model request competes for a finite context window. Instructions, chat history, retrieved text and the generated reply may all draw on that window. If a long document displaces the question, a fluent response can miss the task entirely.",
      "mechanism": "For a shared window subtract fixed input, reserved output and a safety margin. A negative remainder means the required parts already exceed capacity. Rebuild the request before sending it. Log token counts separately from private text and monitor truncation and answer quality together.",
      "example": "window = 4096\nreserved = 800 + 500 + 100\nroom = window - reserved\nprint(room // 500)",
      "lineNotes": [
        "Set the assumed shared capacity.",
        "Include all three reserved components.",
        "Calculate what remains for evidence.",
        "Floor division counts only complete equal-size passages."
      ],
      "trace": "Five passages fit. A sixth would exceed capacity by 304 tokens.",
      "native": "lengths = [480,520,600,700,550]\nfrom itertools import accumulate\nprint([n for n in accumulate(lengths) if n <= 2696])",
      "task": "Return signed room after fixed input and reply reserve, with a 100-token margin.",
      "starter": "def room(window, fixed, reply):\n    pass",
      "hint": "Keep negative values to reveal overflow.",
      "answer": "def room(window, fixed, reply):\n    return window-fixed-reply-100",
      "tests": "room(4096,800,500) == 2696\nroom(500,300,100) == 0\nroom(500,400,100) == -100",
      "question": "What should you verify before sending?",
      "options": [
        "Token count of the final formatted request plus output allowance",
        "Only passage count",
        "Only character count"
      ],
      "why": "Formatting and history consume space. Verify the full request against the chosen model’s limits.",
      "stretch": "Design a policy for unequal passage lengths that respects relevance, rejects overflow and keeps the original question intact."
    },
    "depth": {
      "terms": [
        [
          "Context window",
          "The combined token capacity assumed in this example."
        ],
        [
          "Token",
          "A text unit used by a particular model, sometimes part of a word."
        ]
      ],
      "guide": "Pack a suitcase by placing essentials first. Reserve instructions, the current question and room for the reply. Add the most relevant passages that fit, including their labels. Validate the final serialized request with the tokenizer for the actual model.",
      "title": "Account for repeated wrappers",
      "theory": "A heading or citation repeated before every passage adds a per-passage cost. Count it before rounding down to a whole number of passages.",
      "question": "With 2100 available tokens, how many 500-token passages fit if each requires 40 additional tokens?",
      "result": 3,
      "reason": "Each formatted passage takes 540. Four would need 2160, which exceeds 2100.",
      "program": "answer = 2100 // (500+40)\nprint(answer)"
    }
  },
  {
    "key": "analysis",
    "lesson": {
      "id": "da-10",
      "title": "Questions and measurable variables",
      "goal": "Turn a vague question into a metric with a clear unit and rule.",
      "intro": "Asking whether a bus route is reliable is too vague to test. Turn it into a measurable question: what percentage of trips arrive more than five minutes after schedule? Like timing a runner with a stopwatch, you define the start, finish and unit before collecting numbers. Unlike a single race, a route has many stops, so measuring only one stop can miss delays earlier on the trip.",
      "mechanism": "Choose one measurable variable (delay in minutes), one unit (minutes) and one explicit rule (strictly greater than five). Count how many trips satisfy the rule, divide by the total number of trips, and multiply by 100 for a percentage. Guard against dividing by zero when no trips were recorded.",
      "example": "delays = [0, 3, 7, 12]\ncutoff = 5\nlate_trips = [d for d in delays if d > cutoff]\nprint(len(late_trips), 100 * len(late_trips) / len(delays))",
      "lineNotes": [
        "Store four recorded arrival delays in minutes.",
        "Keep the five-minute threshold in its own named variable.",
        "Collect every delay strictly greater than the cutoff.",
        "Display the late count (2) and the late percentage (50.0)."
      ],
      "trace": "Only 7 and 12 exceed 5. Two out of four trips are late, so the output is 2 50.0.",
      "native": "import pandas as pd\ndelays = pd.Series([0, 3, 7, 12], name='delay_min')\nprint('Late count:', (delays > 5).sum())\nprint('Late %:', (delays > 5).mean() * 100)",
      "task": "Return the percentage of delays strictly greater than cutoff. Return 0.0 when the list is empty.",
      "starter": "def late_rate(delays, cutoff):\n    pass",
      "hint": "Check if delays is empty first, then divide the matching count by len(delays) and multiply by 100.",
      "answer": "def late_rate(delays, cutoff):\n    if not delays:\n        return 0.0\n    late = [d for d in delays if d > cutoff]\n    return 100 * len(late) / len(delays)",
      "tests": "late_rate([0, 3, 7, 12], 5) == 50.0\nlate_rate([], 5) == 0.0\nlate_rate([5, 5], 5) == 0.0",
      "question": "What makes a question measurable before you write code?",
      "options": [
        "A defined variable, unit and decision rule",
        "A large spreadsheet with many columns",
        "Choosing a chart color scheme first"
      ],
      "why": "Without a clear variable, unit and cutoff, two analysts can measure different things from the same file.",
      "stretch": "Change the rule from strictly greater than 5 to at least 5 on [0, 3, 5, 7, 12]. Explain how the percentage shifts."
    },
    "depth": {
      "terms": [
        [
          "Metric",
          "A calculated summary, such as late percentage, used to answer a specific question."
        ],
        [
          "Operational definition",
          "The exact rule specifying how a concept like 'late' is measured in practice."
        ]
      ],
      "guide": "Write the question on paper first: 'Are morning buses late?' Replace 'late' with 'arrived more than 5 minutes after schedule'. Check each number in [0, 3, 7, 12]: 0 (no), 3 (no), 7 (yes), 12 (yes). Two yeses out of four trips equals 50%.",
      "title": "Boundary sensitivity in a metric",
      "theory": "A metric can jump sharply when several observations sit right on the cutoff. Always inspect values equal to the boundary and state whether equality counts as a pass or a failure.",
      "question": "Eight trips have delays 0, 2, 5, 6, 8, 10, 1 and 4 minutes. Using strictly greater than 5 minutes, what percentage are late?",
      "result": 37.5,
      "reason": "Only 6, 8 and 10 are strictly greater than 5. Three divided by eight is 0.375, or 37.5%.",
      "program": "delays = [0, 2, 5, 6, 8, 10, 1, 4]\nanswer = 100 * sum(d > 5 for d in delays) / len(delays)\nprint(answer)"
    }
  },
  {
    "key": "classical",
    "lesson": {
      "id": "mlc-10",
      "title": "Examples and labels",
      "goal": "Separate input clues from the outcome a model must predict.",
      "intro": "Supervised learning trains on past cases where both the clues and the answer are known. Think of flashcards: the front shows the clues (features) and the back holds the answer (label). Unlike neat flashcards, real datasets can contain noisy labels, missing clues, or fields that accidentally reveal the answer too early.",
      "mechanism": "Each row is one example. Place the input features in X and the target labels in y, keeping the exact same row order so index i in X always matches index i in y. Never include a column in X that is only available after the prediction is needed.",
      "example": "records = [(0, 0), (4, 1), (3, 1)]\nfeatures = [links for links, spam in records]\nlabels = [spam for links, spam in records]\nprint(features, labels)",
      "lineNotes": [
        "Store three emails as (link_count, is_spam) pairs.",
        "Extract the first value of each pair into the feature list.",
        "Extract the second value of each pair into the aligned label list.",
        "Display both lists to confirm their positions still match."
      ],
      "trace": "features is [0, 4, 3] and labels is [0, 1, 1]. Position 1 still pairs 4 links with label 1.",
      "native": "from sklearn.dummy import DummyClassifier\nX = [[0], [4], [3]]\ny = [0, 1, 1]\nclf = DummyClassifier(strategy='most_frequent').fit(X, y)\nprint(clf.predict([[2]]))",
      "task": "Given a list of (feature, label) pairs, return a tuple containing the list of features and the list of labels.",
      "starter": "def split_xy(rows):\n    pass",
      "hint": "Build two list comprehensions in the same row order and return them as a pair.",
      "answer": "def split_xy(rows):\n    return [x for x, _ in rows], [y for _, y in rows]",
      "tests": "split_xy([(0, 0), (4, 1)]) == ([0, 4], [0, 1])\nsplit_xy([]) == ([], [])\nsplit_xy([(2, 'yes')]) == ([2], ['yes'])",
      "question": "Why must features and labels keep the same row order?",
      "options": [
        "Each feature row must stay paired with its own outcome",
        "Python requires lists to be sorted",
        "Labels must always be larger than features"
      ],
      "why": "Shuffling one list without the other destroys the link between clues and outcomes.",
      "stretch": "Suppose an email table includes a 'marked_spam_by_user' column. Explain why putting it into X would cause target leakage."
    },
    "depth": {
      "terms": [
        [
          "Example",
          "One complete instance consisting of input features and, in supervised learning, a label."
        ],
        [
          "Target leakage",
          "Using an input feature that contains information unavailable at prediction time."
        ]
      ],
      "guide": "Draw a two-column table with 'Links' on the left and 'Spam?' on the right. Cover the right column with your hand: that is what the model sees at prediction time. Anything on the left must genuinely exist before you ask the model for a prediction.",
      "title": "Class balance in labeled data",
      "theory": "Before fitting any model, count how often each label appears. If 95% of emails are not spam, a trivial rule that always predicts 'not spam' gets 95% accuracy while catching zero spam.",
      "question": "A dataset has 120 labeled examples. 30 have label 1 and the rest have label 0. What percentage have label 1?",
      "result": 25,
      "reason": "Divide 30 positive examples by 120 total examples to get 0.25, or 25%.",
      "program": "answer = 100 * 30 / 120\nprint(answer)"
    }
  },
  {
    "key": "deep",
    "lesson": {
      "id": "dln-10",
      "title": "Vectors and dot products",
      "goal": "Combine several numerical inputs using weights in a single sum.",
      "intro": "A neuron rarely looks at just one number. It receives a list of numbers called a vector—such as brightness, size and weight—and blends them into one score. Picture a grocery receipt: multiply each item’s quantity by its unit price and add the line totals. Unlike grocery prices, neural weights can be negative, allowing an input to push the score down.",
      "mechanism": "Pair each input x_i with its matching weight w_i, multiply every pair, and add all products together. Both vectors must have the same length. A positive weight rewards a large input, a negative weight penalizes it, and a zero weight ignores it.",
      "example": "inputs = [2, 3]\nweights = [4, -1]\nproducts = [x * w for x, w in zip(inputs, weights)]\nprint(products, sum(products))",
      "lineNotes": [
        "Store two input measurements as a vector.",
        "Assign a positive weight to the first input and a negative weight to the second.",
        "Use zip to pair matching positions and multiply each pair.",
        "Print the individual products [8, -3] and their dot product 5."
      ],
      "trace": "2 × 4 gives 8 and 3 × (−1) gives −3. Adding them yields 5.",
      "native": "import torch\nx = torch.tensor([2.0, 3.0])\nw = torch.tensor([4.0, -1.0])\nprint(torch.dot(x, w).item())",
      "task": "Return the dot product of two equal-length lists of numbers.",
      "starter": "def dot(a, b):\n    pass",
      "hint": "Use sum(...) over x * y for x, y in zip(a, b).",
      "answer": "def dot(a, b):\n    return sum(x * y for x, y in zip(a, b))",
      "tests": "dot([2, 3], [4, -1]) == 5\ndot([0, 5], [7, 2]) == 10\ndot([], []) == 0",
      "question": "What happens to a feature’s contribution when its weight is 0?",
      "options": [
        "It adds zero to the dot product",
        "It forces the whole dot product to zero",
        "It reverses the sign of all other inputs"
      ],
      "why": "Multiplying by zero cancels only that single term in the sum.",
      "stretch": "Negate every weight in [4, -1] and recalculate the dot product with [2, 3]. Explain what happens to the sign."
    },
    "depth": {
      "terms": [
        [
          "Vector",
          "An ordered list of numbers representing coordinates or features."
        ],
        [
          "Dot product",
          "The sum of elementwise products of two equal-length vectors."
        ]
      ],
      "guide": "Line up the two vectors vertically: 2 over 4, and 3 over −1. Multiply each column (8 and −3), then add across the row to get 5. Every linear layer in a neural network repeats this exact operation many times in parallel.",
      "title": "Three-feature weighted score",
      "theory": "The dot product scales linearly: doubling every input doubles the output, and adding two input vectors adds their dot products. This linearity is why neural networks need nonlinear activations in later layers.",
      "question": "Compute the dot product of inputs [3, 2, 1] and weights [2, -1, 4].",
      "result": 8,
      "reason": "The products are 3×2 = 6, 2×(−1) = −2 and 1×4 = 4. Their sum is 6 − 2 + 4 = 8.",
      "program": "x = [3, 2, 1]\nw = [2, -1, 4]\nanswer = sum(a * b for a, b in zip(x, w))\nprint(answer)"
    }
  },
  {
    "key": "tensorflow",
    "lesson": {
      "id": "tf-10",
      "title": "Running TensorFlow locally",
      "goal": "Verify your Python environment, TensorFlow version and compute device.",
      "intro": "Before building a model on your own machine, confirm that TensorFlow imports cleanly and sees the hardware you expect. Think of preheating an oven and checking the rack before mixing batter. Unlike an oven that stays visibly cold, a misconfigured TensorFlow install can quietly fall back to CPU and run ten times slower without raising an error.",
      "mechanism": "Create an isolated virtual environment, install TensorFlow, print its version string, list visible physical devices, and run one tiny tensor operation. Checking version and device first saves hours of debugging later.",
      "example": "version = (2, 16)\ndevices = ['CPU']\nready = version >= (2, 15)\nprint(ready, 'GPU' if 'GPU' in devices else 'CPU')",
      "lineNotes": [
        "Represent a major.minor TensorFlow version as a tuple for safe comparison.",
        "List the compute devices reported by the runtime.",
        "Check whether the installed version meets the minimum requirement.",
        "Report readiness and choose GPU when available, otherwise CPU."
      ],
      "trace": "(2, 16) is at least (2, 15), so ready is True. Because 'GPU' is absent, the fallback device is CPU.",
      "native": "import tensorflow as tf\nprint('TensorFlow:', tf.__version__)\nprint('Devices:', tf.config.list_physical_devices())\nprint('Check:', tf.add(2, 3).numpy())",
      "task": "Return 'GPU' if 'GPU' is present in devices, otherwise return 'CPU'.",
      "starter": "def pick_device(devices):\n    pass",
      "hint": "Check membership with 'GPU' in devices.",
      "answer": "def pick_device(devices):\n    return 'GPU' if 'GPU' in devices else 'CPU'",
      "tests": "pick_device(['CPU', 'GPU']) == 'GPU'\npick_device(['CPU']) == 'CPU'\npick_device([]) == 'CPU'",
      "question": "Why run a tiny tensor check right after installing TensorFlow?",
      "options": [
        "To confirm imports, version and hardware visibility before writing training code",
        "To train a full image classifier immediately",
        "To permanently lock your CPU clock speed"
      ],
      "why": "A fast smoke test catches broken drivers or silent CPU fallbacks before long runs begin.",
      "stretch": "Compare comparing version strings like '2.9' > '2.16' versus tuples (2, 9) > (2, 16). Why are tuples safer?"
    },
    "depth": {
      "terms": [
        [
          "Virtual environment",
          "An isolated Python installation keeping project packages from conflicting."
        ],
        [
          "Physical device",
          "A hardware processor such as a CPU or GPU visible to TensorFlow."
        ]
      ],
      "guide": "Follow a three-step preflight checklist every time you switch machines: activate your virtual environment, print tf.__version__ and tf.config.list_physical_devices(), and add two small tensors. Keep that output in your project notes.",
      "title": "Measuring device speedup",
      "theory": "Speedup equals baseline time divided by accelerated time on the exact same workload. Always include data transfer overhead when deciding whether a tiny workload actually benefits from a GPU.",
      "question": "A test matrix multiplication takes 120 ms on CPU and 15 ms on GPU. How many times faster is the GPU run?",
      "result": 8,
      "reason": "Divide 120 ms by 15 ms to get a speedup factor of 8.",
      "program": "answer = 120 / 15\nprint(answer)"
    }
  },
  {
    "key": "pytorch",
    "lesson": {
      "id": "pt-10",
      "title": "Installing PyTorch",
      "goal": "Match a PyTorch build to your hardware and run a startup check.",
      "intro": "PyTorch ships different builds for CPU-only laptops, NVIDIA CUDA GPUs and Apple Silicon. Picking the right build is like matching fuel to an engine before a trip. Unlike an engine that refuses the wrong fuel, a CPU build of PyTorch still runs your Python code—it just leaves your GPU idle.",
      "mechanism": "Install the wheel matching your platform inside a virtual environment, then verify torch.__version__, check torch.cuda.is_available() (or MPS on Apple Silicon), and run a tiny tensor sum. Writing device-agnostic code lets the same script run on a laptop and a GPU server.",
      "example": "has_cuda = False\ndevice = 'cuda' if has_cuda else 'cpu'\nvalues = [1.0, 2.0, 3.0]\nprint(device, sum(values))",
      "lineNotes": [
        "Record whether a CUDA GPU is available in this environment.",
        "Select 'cuda' when available and fall back safely to 'cpu'.",
        "Create a small list of floats for a quick sanity check.",
        "Display the chosen device and confirm the sum equals 6.0."
      ],
      "trace": "With has_cuda set to False, device resolves to cpu and the sanity sum prints 6.0.",
      "native": "import torch\nprint('PyTorch:', torch.__version__)\ndevice = 'cuda' if torch.cuda.is_available() else 'cpu'\nprint('Device:', device, 'Sum:', torch.tensor([1.0, 2.0, 3.0], device=device).sum().item())",
      "task": "Return 'cuda' if cuda_ready is true, else 'mps' if mps_ready is true, otherwise 'cpu'.",
      "starter": "def select_device(cuda_ready, mps_ready):\n    pass",
      "hint": "Check cuda_ready first, then mps_ready, then fall back to 'cpu'.",
      "answer": "def select_device(cuda_ready, mps_ready):\n    if cuda_ready:\n        return 'cuda'\n    if mps_ready:\n        return 'mps'\n    return 'cpu'",
      "tests": "select_device(True, False) == 'cuda'\nselect_device(False, True) == 'mps'\nselect_device(False, False) == 'cpu'",
      "question": "What does torch.cuda.is_available() check?",
      "options": [
        "Whether PyTorch can use a compatible NVIDIA CUDA GPU",
        "Whether Python is installed",
        "Whether your dataset has already been downloaded"
      ],
      "why": "It reports whether both the CUDA-enabled PyTorch build and a usable NVIDIA driver/GPU are ready.",
      "stretch": "Explain why a script that hardcodes .to('cuda') will fail on a CPU-only laptop and how a device variable fixes it."
    },
    "depth": {
      "terms": [
        [
          "CUDA",
          "NVIDIA’s parallel computing platform used by PyTorch on supported GPUs."
        ],
        [
          "Sanity check",
          "A minimal test confirming an environment works before starting real work."
        ]
      ],
      "guide": "Treat setup as code, not guesswork. Pin your PyTorch version in a requirements file, run a three-line import-and-sum check, and verify which device name your script prints before loading any dataset.",
      "title": "Estimating tensor memory size",
      "theory": "Every tensor element occupies a fixed number of bytes determined by its dtype: float32 uses 4 bytes, float16 uses 2 bytes. Multiply element count by bytes per element to estimate raw memory.",
      "question": "A 1000-element float32 tensor uses 4 bytes per number. How many bytes does it use in total?",
      "result": 4000,
      "reason": "Multiply 1000 elements by 4 bytes per element to get 4000 bytes.",
      "program": "answer = 1000 * 4\nprint(answer)"
    }
  },
  {
    "key": "vision",
    "lesson": {
      "id": "cv-10",
      "title": "Pixels and resolution",
      "goal": "Calculate total pixels and scaling cost from image width and height.",
      "intro": "A digital image is a rectangular grid of tiny colored squares called pixels. Resolution states how many columns wide and rows tall that grid is. Think of tiling a floor: doubling both width and length requires four times as many tiles, not twice as many. Unlike floor tiles, digital images also store multiple color channels and can be compressed on disk.",
      "mechanism": "Multiply width by height to get total pixel count. Scaling both dimensions by a factor k multiplies total pixels—and therefore uncompressed memory and per-pixel work—by k squared.",
      "example": "width, height = 4, 3\npixels = width * height\ndoubled = (width * 2) * (height * 2)\nprint(pixels, doubled, doubled // pixels)",
      "lineNotes": [
        "Set the starting resolution to 4 columns wide by 3 rows tall.",
        "Multiply width by height to count the 12 pixels.",
        "Double both dimensions to 8 by 6 and count the new grid (48).",
        "Display both counts and their ratio (4)."
      ],
      "trace": "A 4 × 3 image has 12 pixels. Doubling both sides gives 8 × 6 = 48 pixels, which is 4 times larger.",
      "native": "import numpy as np\nimg = np.zeros((3, 4), dtype=np.uint8)\nprint('shape (H, W):', img.shape, 'pixels:', img.size, 'bytes:', img.nbytes)",
      "task": "Return the total number of pixels for nonnegative integer width and height.",
      "starter": "def pixel_count(width, height):\n    pass",
      "hint": "Multiply width and height.",
      "answer": "def pixel_count(width, height):\n    return width * height",
      "tests": "pixel_count(4, 3) == 12\npixel_count(1920, 1080) == 2073600\npixel_count(0, 5) == 0",
      "question": "What happens to total pixel count when both width and height triple?",
      "options": [
        "It becomes 9 times the original pixel count",
        "It becomes 3 times larger",
        "It becomes 6 times larger"
      ],
      "why": "Area grows with the square of the linear scale factor: 3 × 3 = 9.",
      "stretch": "Compare the pixel count of 640 × 480 with 1280 × 960 and explain why vision models often resize large photos first."
    },
    "depth": {
      "terms": [
        [
          "Resolution",
          "The pixel dimensions of an image, commonly written as width × height."
        ],
        [
          "Aspect ratio",
          "The proportional relationship between an image’s width and height."
        ]
      ],
      "guide": "Sketch a 4 × 3 grid on paper and count 12 boxes. Now draw an 8 × 6 grid beside it: you can fit four copies of the original 4 × 3 grid inside it. Notice also that NumPy and PyTorch usually store shape as (height, width) rather than (width, height).",
      "title": "Uncompressed grayscale memory",
      "theory": "An 8-bit grayscale pixel stores a brightness from 0 to 255 in 1 byte. An uncompressed RGB image triples that to 3 bytes per pixel. File formats like PNG and JPEG compress on disk, but models still unpack full arrays in memory.",
      "question": "An uncompressed 8-bit grayscale image is 200 pixels wide by 150 pixels tall. How many bytes does it occupy?",
      "result": 30000,
      "reason": "200 × 150 gives 30,000 pixels, and at 1 byte per pixel that is 30,000 bytes.",
      "program": "answer = 200 * 150 * 1\nprint(answer)"
    }
  },
  {
    "key": "language",
    "lesson": {
      "id": "nlp-10",
      "title": "Documents and sentences",
      "goal": "Split raw text into clean sentence units before tokenizing.",
      "intro": "Before a program can search or summarize text, it must decide where one unit ends and the next begins. Picture cutting a printed page into individual sentences with scissors before sorting them. Unlike neat printed lines, real text uses periods inside abbreviations like 'Dr.' and numbers like '3.5', so simple punctuation rules can cut in the wrong place.",
      "mechanism": "A baseline splitter breaks a document on sentence-ending punctuation, strips outer whitespace from each piece, and discards empty strings caused by trailing punctuation. Always inspect edge cases like abbreviations and decimals before trusting a simple rule.",
      "example": "doc = \"Cats sleep. Dogs run. \"\nparts = [s.strip() for s in doc.split('.') if s.strip()]\nprint(len(parts))\nprint(parts)",
      "lineNotes": [
        "Store a short document containing two sentences and a trailing space.",
        "Split on '.', remove outer whitespace, and keep only non-empty strings.",
        "Display the number of cleaned sentences (2).",
        "Display the resulting list ['Cats sleep', 'Dogs run']."
      ],
      "trace": "Splitting on '.' leaves a trailing space piece, which if s.strip() drops. Two clean sentences remain.",
      "native": "import re\ndoc = \"Cats sleep. Dogs run! Ready?\"\nsentences = [s.strip() for s in re.split(r'[.!?]+', doc) if s.strip()]\nprint(len(sentences), sentences)",
      "task": "Split text on '.', strip surrounding whitespace from each piece, and drop empty pieces.",
      "starter": "def split_sentences(text):\n    pass",
      "hint": "Use text.split('.') and filter with if part.strip().",
      "answer": "def split_sentences(text):\n    return [s.strip() for s in text.split('.') if s.strip()]",
      "tests": "split_sentences(\"One. Two. \") == [\"One\", \"Two\"]\nsplit_sentences(\"\") == []\nsplit_sentences(\"  Solo  \") == [\"Solo\"]",
      "question": "Why can splitting only on '.' break real English text?",
      "options": [
        "Periods also appear in abbreviations and decimal numbers",
        "Python cannot split strings on punctuation",
        "Periods only occur at the end of a file"
      ],
      "why": "Text like 'Dr. Lee spent 3.50.' contains periods that do not end a sentence.",
      "stretch": "Test your function on 'Dr. Lee paid 3.50 today.' and explain what additional rules a real sentence segmenter needs."
    },
    "depth": {
      "terms": [
        [
          "Document",
          "A single text record, such as an email, article or support ticket."
        ],
        [
          "Sentence boundary",
          "The position where one sentence ends and the next begins."
        ]
      ],
      "guide": "Read the raw string character by character: 'Cats sleep. Dogs run. '. Splitting on '.' produces three pieces: 'Cats sleep', ' Dogs run', and ' '. Stripping whitespace cleans the second piece and reveals that the third is empty.",
      "title": "Counting false sentence splits",
      "theory": "Every period inside an abbreviation or decimal creates an extra false split under a naive rule. Measuring error rate on real text shows when you need a dedicated sentence tokenizer.",
      "question": "How many non-empty pieces does naive splitting on '.' produce for 'Dr. Lee paid 3.50 today.'?",
      "result": 3,
      "reason": "The three periods split the text into 'Dr', 'Lee paid 3', and '50 today' (dropping the trailing empty string).",
      "program": "text = 'Dr. Lee paid 3.50 today.'\nanswer = len([s.strip() for s in text.split('.') if s.strip()])\nprint(answer)"
    }
  }
]){
  window.DataCourses.find(course=>course.key===key).lessons.push(lesson);
  window.LessonDepth[lesson.id]=depth;
}
