window.FoundationGuides = Object.assign(window.FoundationGuides || {}, {
  "ma-17": {
    "question": "Why is at least one success often easier to count backward?",
    "analogy": "To check whether any light is on, you can first ask whether every light is off. Exactly one of those statements holds.",
    "theory": "A sample space lists possible outcomes. An event groups outcomes that satisfy a condition. Its complement contains every remaining outcome, so the two probabilities sum to one. With two independent fair die rolls there are 36 equally likely ordered pairs. A roll avoids six in five ways. Both avoid six in 25 ways. Subtract those pairs from the total to get 36 − 25 = 11 pairs with at least one six. This includes (6, 6).",
    "table": [
      [
        "Event",
        "Pairs",
        "Probability"
      ],
      [
        "No six",
        "5 × 5",
        "25/36"
      ],
      [
        "Exactly one six",
        "5 + 5",
        "10/36"
      ],
      [
        "Two sixes",
        "1",
        "1/36"
      ],
      [
        "At least one",
        "10 + 1",
        "11/36"
      ]
    ],
    "pitfall": "Adding the two single-roll chances counts double six twice. Complementation always works, but multiplying the two single-roll failure probabilities assumes independence.",
    "experiment": "from itertools import product\nrolls = list(product(range(1, 7), repeat=2))\nprint(sum(6 in pair for pair in rolls), len(rolls))",
    "expected": "11 36",
    "explanation": "The Cartesian product lists ordered pairs including repeats. Membership contributes one even when both entries equal six.",
    "review": [
      "What is the chance of at least one head in three independent fair flips?",
      "All three tails have probability 1/8. The remaining seven equally likely sequences give 7/8."
    ],
    "notes": [
      "List the six faces from one through six.",
      "Keep the two faces meeting the threshold.",
      "Divide two winning outcomes by six equally likely possibilities."
    ]
  },
  "ma-18": {
    "question": "Which visitors belong in the denominator of a conversion rate?",
    "analogy": "Imagine covering every row in a spreadsheet except returning visitors. Only the visible rows can contribute to this particular rate.",
    "theory": "Conditional probability restricts the population to a known event B. The numerator counts cases satisfying both A and B. Dividing their probability by P(B) rescales the restricted population to one. In a frequency table use the intersection count divided by the B total. A store with 12 buyers among 30 returning visitors and 8 buyers among 70 new visitors has several valid rates, each answering a different question.",
    "table": [
      [
        "Question",
        "Numerator and denominator",
        "Rate"
      ],
      [
        "Purchase overall",
        "20/100",
        "20%"
      ],
      [
        "Purchase given returning",
        "12/30",
        "40%"
      ],
      [
        "Returning given purchase",
        "12/20",
        "60%"
      ]
    ],
    "pitfall": "An empty group makes the ratio undefined. Reporting zero would suggest observed failures. These sample rates also cannot establish that returning causes a purchase.",
    "experiment": "orders = {'returning': (12, 30), 'new': (8, 70)}\nfor group, (buyers, visitors) in orders.items():\n    print(group, round(100 * buyers / visitors, 1))",
    "expected": "returning 40.0\nnew 11.4",
    "explanation": "Each group supplies its own denominator. To recover the overall rate pool the counts first, since group sizes differ.",
    "review": [
      "Why does averaging 40% and about 11.4% miss the overall rate?",
      "An equal average gives both groups equal weight. Weighting by 30 and 70 visitors gives 20%."
    ],
    "notes": [
      "Record device and binary success for each visit.",
      "Select just the success flags from mobile visits.",
      "Count one success among two selected visits for a rate of 0.5."
    ]
  },
  "ma-19": {
    "question": "Why can most alerts be false even when a detector catches almost every fault?",
    "analogy": "Picture a conveyor carrying thousands of ordinary boxes and a handful of damaged ones. Even a small fraction of ordinary boxes can fill the inspection queue.",
    "theory": "Bayes’ rule updates a prior probability after observing evidence. Multiply the fault rate by the chance of an alert given a fault to find the joint probability of a true alert. Divide by the overall alert probability, including false alerts. For 2,000 boxes with 1% damaged, suppose the detector catches 90% of damaged boxes and flags 5% of intact ones. Expected counts expose the relative sizes of the two groups.",
    "table": [
      [
        "Condition",
        "Expected boxes",
        "Expected alerts"
      ],
      [
        "Damaged",
        "20",
        "18"
      ],
      [
        "Intact",
        "1980",
        "99"
      ],
      [
        "Total",
        "2000",
        "117"
      ]
    ],
    "pitfall": "The detection rate uses all damaged boxes as its denominator. The probability of damage after an alert uses all alerts. Even identical detector settings can give different answers at a warehouse with a different damage rate.",
    "experiment": "from fractions import Fraction\nhits = 20 * Fraction(9, 10)\nmistakes = 1980 * Fraction(5, 100)\nprint(hits, mistakes, hits / (hits + mistakes))",
    "expected": "18 99 2/13",
    "explanation": "Among 117 expected alerts, 18 come from damaged boxes. The simplified ratio is about 15.38%, far below the detection rate.",
    "review": [
      "What happens if the false alert rate falls to zero with the same detection rate?",
      "All alerts then come from damaged boxes. Some damaged boxes still pass through undetected."
    ],
    "notes": [
      "Split a thousand cases into ten affected and 990 unaffected.",
      "Apply sensitivity to the ten affected cases.",
      "Apply the false positive rate to the much larger unaffected group.",
      "Divide nine true alerts by 108 total alerts, approximately 8.33%."
    ]
  },
  "ma-20": {
    "question": "How can a system average four seconds when no job lasts four seconds?",
    "analogy": "A budget reserves a little for rare expensive repairs on every trip. An individual trip rarely spends that exact amount.",
    "theory": "A random variable assigns a number to each outcome. For a finite distribution, multiply each possible value by its probability and sum the contributions. The probabilities must be nonnegative and total one. If three quarters of jobs last two seconds and one quarter last ten, a group with three short jobs and one long job takes sixteen seconds in sequence. A random group of four could have a different mix. Dividing by four gives the same weighted mean as the probability formula.",
    "table": [
      [
        "Duration",
        "Probability",
        "Contribution"
      ],
      [
        "2 seconds",
        "3/4",
        "1.5 seconds"
      ],
      [
        "10 seconds",
        "1/4",
        "2.5 seconds"
      ],
      [
        "Total",
        "1",
        "4 seconds"
      ]
    ],
    "pitfall": "An expected duration gives no deadline guarantee. A quarter of jobs exceed four seconds here. For a service target report the chance of crossing the target alongside the mean.",
    "experiment": "jobs = [(2, 0.75), (10, 0.25)]\nmean = sum(t*p for t, p in jobs)\nprint(mean, sum(p for t, p in jobs if t > 5))",
    "expected": "4.0 0.25",
    "explanation": "The first sum weights durations. The second sums probabilities of qualifying outcomes only, so its units are probability rather than seconds.",
    "review": [
      "What is the expected total time for five such jobs run sequentially without overhead?",
      "Expectations add to twenty seconds even if durations are dependent, provided each has the stated distribution."
    ],
    "notes": [
      "Pair each possible reward with its probability.",
      "Add zero times 0.7 and ten times 0.3 to obtain an expected reward of three."
    ]
  },
  "ma-21": {
    "question": "How can two services have the same average and different reliability?",
    "analogy": "A bus arriving exactly every five minutes feels different from one alternating between one and nine minutes. The average hides the variation.",
    "theory": "Variance measures the mean squared distance from the mean. Ordinary signed deviations sum to zero, because positive and negative differences balance. Squaring prevents cancellation and gives larger deviations more influence. For the complete population of waits 1, 5 and 9 minutes the mean is five. Average the squared deviations to obtain variance in minutes squared. Its square root, the standard deviation, returns to minutes.",
    "table": [
      [
        "Wait",
        "Deviation",
        "Square"
      ],
      [
        "1",
        "−4",
        "16"
      ],
      [
        "5",
        "0",
        "0"
      ],
      [
        "9",
        "4",
        "16"
      ],
      [
        "Average",
        "0",
        "32/3"
      ]
    ],
    "pitfall": "Use the population denominator for the complete list. For an independent, identically distributed sample of at least two observations from a population with finite variance, dividing by n − 1 gives the usual unbiased estimate of population variance when the mean is estimated from that sample.",
    "experiment": "from statistics import pvariance, pstdev\nfor waits in ([1, 5, 9], [5, 5, 5]):\n    print(round(pvariance(waits), 2), round(pstdev(waits), 2))",
    "expected": "10.67 3.27\n0 0.0",
    "explanation": "Both lists have mean five. Only the first has observations away from that mean, yielding a positive spread.",
    "review": [
      "If every wait increases by three minutes, what happens to variance?",
      "The mean rises by three too. Every deviation stays the same, so variance is unchanged."
    ],
    "notes": [
      "Collect three observations.",
      "Compute their arithmetic mean of four.",
      "Square the deviations to obtain 4, 0 and 4.",
      "Divide their sum by three for the population variance 8/3."
    ]
  },
  "ma-22": {
    "question": "How likely are exactly two successes when success and failure differ in probability?",
    "analogy": "Think of inspecting four items and marking each pass or fail. Two passes can appear in several positions.",
    "theory": "A binomial count requires a fixed trial count n, independent binary outcomes and a common success probability p. For exactly k successes, any particular arrangement has probability p raised to k times (1 − p) raised to n − k. The number of ways to choose the success positions is the combination count. Independence lets us multiply trial probabilities within one arrangement. Distinct arrangements are mutually exclusive, so we add their probabilities. Since each has the same probability, this sum equals the count times the probability of one arrangement. For four trials with p = 1/4, calculate two successes in stages.",
    "table": [
      [
        "Stage",
        "Calculation",
        "Result"
      ],
      [
        "One order",
        "(1/4)² × (3/4)²",
        "9/256"
      ],
      [
        "Choose two positions",
        "4 × 3 ÷ 2",
        "6"
      ],
      [
        "All valid orders",
        "6 × 9/256",
        "54/256"
      ]
    ],
    "pitfall": "Exactly two excludes three and four. A shared outage also makes independent trials questionable. Matching the marginal success rate alone cannot justify the binomial formula.",
    "experiment": "from math import comb\np = 0.25\nprobs = [comb(4, k)*p**k*(1-p)**(4-k) for k in range(5)]\nprint(probs[2], sum(probs))",
    "expected": "0.2109375 1.0",
    "explanation": "The list index equals the success count. Summing all five possibilities checks that the distribution accounts for every outcome.",
    "review": [
      "What is the chance of zero successes here?",
      "All four trials must fail. The probability is (3/4)⁴ = 81/256."
    ],
    "notes": [
      "Import the function that counts choices of positions.",
      "Enumerate every possible head count for three flips.",
      "Every fair sequence weighs 1/8. Multiply by its count to obtain 1/8, 3/8, 3/8 and 1/8."
    ]
  },
  "ma-23": {
    "question": "Why does doubling sample size fail to halve uncertainty?",
    "analogy": "Imagine repeatedly drawing a fresh basket of apples and recording its average weight. Basket averages vary less than individual apples.",
    "theory": "The standard error of a mean is the standard deviation of that mean across repeated samples. For n independent observations with common variance σ², the variance of their sum is nσ². Dividing the sum by n scales variance by 1/n². The resulting variance is σ²/n and its square root is σ/√n. When the population spread is unknown, substitute a sample standard deviation to estimate the standard error.",
    "table": [
      [
        "Population spread 8",
        "Square root of sample size",
        "Standard error"
      ],
      [
        "n = 4",
        "2",
        "4"
      ],
      [
        "n = 16",
        "4",
        "2"
      ],
      [
        "n = 64",
        "8",
        "1"
      ]
    ],
    "pitfall": "Collecting the same measurement repeatedly from one person may produce correlated errors. A large biased sample can give a very precise estimate of the wrong population.",
    "experiment": "from math import sqrt\nsigma = 8\nn = 64\nprint(sigma / sqrt(n), sigma / sqrt(4*n))",
    "expected": "1.0 0.5",
    "explanation": "The first sample reaches a standard error of one. Four times as many independent observations halve it again.",
    "review": [
      "How many independent observations are needed for a standard error of at most two when σ is ten?",
      "Solve 10/√n ≤ 2. The square root must reach five, requiring at least 25 observations."
    ],
    "notes": [
      "Import the square root function.",
      "Quadruple the number of independent measurements at each step.",
      "Divide the population standard deviation by each square root, giving 12, 6, 3 and 1.5."
    ]
  },
  "ma-24": {
    "question": "When does a higher conversion rate justify a confident decision?",
    "analogy": "Two store layouts get separate groups of visitors. Even equally effective layouts can produce different counts by chance.",
    "theory": "Randomly assign each visitor once, choose a conversion window and measure one binary outcome per visitor. Estimate the effect as B’s conversion rate minus A’s. For independent groups the estimated variances of the proportions add when taking their difference. With enough successes and failures in each group, an approximate 95% interval extends 1.96 standard errors either side of the observed difference. Express both endpoints in percentage points. For a group with observed rate p and size n, estimate the variance of the sample proportion by p(1 − p)/n. Here A contributes 0.4 × 0.6 / 200 and B contributes 0.5 × 0.5 / 200. Take the square root of their sum to get the standard error.",
    "table": [
      [
        "Group",
        "Converted",
        "Rate"
      ],
      [
        "A",
        "80 of 200",
        "0.40"
      ],
      [
        "B",
        "100 of 200",
        "0.50"
      ],
      [
        "Difference",
        "0.50 − 0.40",
        "10 percentage points"
      ],
      [
        "Standard error",
        "√((0.24 + 0.25)/200)",
        "4.95 percentage points"
      ]
    ],
    "pitfall": "This normal approximation can perform poorly with rare outcomes or small groups. Repeatedly checking for a favorable result also changes the error rate. Set a stopping rule before collecting outcomes.",
    "experiment": "a, b = 0.4, 0.5\nse = ((a*(1-a) + b*(1-b)) / 200)**0.5\nprint([round(100*(b-a + z*se), 2) for z in (-1.96, 1.96)])",
    "expected": "[0.3, 19.7]",
    "explanation": "The approximate interval excludes zero narrowly but includes gains much smaller than five points. A business threshold can matter even when zero lies outside the interval.",
    "review": [
      "Does this interval establish an improvement of at least five percentage points?",
      "No. Its lower endpoint is about 0.3 points, so smaller improvements remain compatible with the data."
    ],
    "notes": [
      "Set two observed rates and the number of visitors in each arm.",
      "Add both estimated proportion variances and take the square root.",
      "Print the difference near 0.10 and standard error 0.07, both measured as proportions."
    ]
  },
  "ma-25": {
    "question": "Can a graph approach a value where its formula is undefined?",
    "analogy": "A missing tile on a straight path leaves a gap. The tiles on both sides still tell you where the path would pass.",
    "theory": "A limit describes what happens to outputs as inputs approach a target without needing to equal it. For (x² − 1)/(x − 1), direct substitution gives 0/0, which supplies no value. Factor the numerator into (x − 1)(x + 1). At every nearby input except one, cancellation leaves x + 1. Both sides therefore approach two. The simplified expression also reveals that output error equals input distance from one.",
    "table": [
      [
        "Input",
        "Simplified expression",
        "Output"
      ],
      [
        "0.9",
        "0.9 + 1",
        "1.9"
      ],
      [
        "0.99",
        "0.99 + 1",
        "1.99"
      ],
      [
        "1.01",
        "1.01 + 1",
        "2.01"
      ],
      [
        "1.1",
        "1.1 + 1",
        "2.1"
      ]
    ],
    "pitfall": "Cancellation is valid only where the divisor is nonzero. Numerical samples suggest a limit but cannot prove it. A jump can have two different one-sided limits.",
    "experiment": "from fractions import Fraction\nfor x in (Fraction(99, 100), Fraction(101, 100)):\n    print((x*x - 1) / (x - 1))",
    "expected": "199/100\n201/100",
    "explanation": "Exact fractions avoid rounding when subtracting close quantities. The results lie one hundredth below and above two.",
    "review": [
      "If we define the missing value at one to be 99, what happens to the limit?",
      "It stays two because all nearby values are unchanged. The resulting function is discontinuous at one."
    ],
    "notes": [
      "Sample points on both sides of two without dividing by zero.",
      "Evaluate the quotient, which equals x + 2 away from two and approaches four."
    ]
  },
  "ma-26": {
    "question": "How can a single point on a curve have a slope?",
    "analogy": "A speedometer describes the current rate of motion. A trip average over a long interval may hide a recent acceleration.",
    "theory": "For position s(t) = t² meters, average velocity over a nonzero time step h is the position change divided by h. Expand (t + h)² and subtract t². The difference is 2 × t × h + h². Dividing by h gives 2t + h. As h approaches zero this tends to 2t. At t = 2 the tangent has slope four and passes through (2, 4), so its nearby prediction is 4 + 4h.",
    "table": [
      [
        "Step h",
        "Tangent prediction",
        "Actual position"
      ],
      [
        "0.5",
        "6",
        "6.25"
      ],
      [
        "0.1",
        "4.4",
        "4.41"
      ],
      [
        "−0.1",
        "3.6",
        "3.61"
      ]
    ],
    "pitfall": "The tangent is a local approximation. Here the error is exactly h². Very small floating-point steps can lose precision when subtracting nearly equal positions.",
    "experiment": "t = 2\nfor h in (0.5, 0.25, 0.125):\n    print(h, (t+h)**2 - (t**2 + 2*t*h))",
    "expected": "0.5 0.25\n0.25 0.0625\n0.125 0.015625",
    "explanation": "Halving the step divides the prediction error by four. These binary fractions also have exact floating-point representations.",
    "review": [
      "What tangent approximates x² near x = −1?",
      "The point is (−1, 1) and the slope is −2. The tangent value is 1 − 2(x + 1)."
    ],
    "notes": [
      "Choose the point where the slope is sought.",
      "Shrink a positive step by a factor of ten each time.",
      "Compute the secant slope 6 + h, approaching six."
    ]
  },
  "ma-27": {
    "question": "Why must a derivative follow every stage of a calculation?",
    "analogy": "Two gears multiply speed in sequence. To find the total speed change, multiply their local ratios.",
    "theory": "A derivative measures output change per small change of input. For a composition, the chain rule multiplies the outer derivative evaluated at the inner value by the inner derivative. For a product of two changing factors, the product rule adds each factor’s contribution while holding the other fixed. Combine them for f(x) = x(2x + 1)². Set u = 2x + 1. The derivative is u² + x × 2u × 2.",
    "table": [
      [
        "At x = 2",
        "Calculation",
        "Result"
      ],
      [
        "Inner value",
        "2 × 2 + 1",
        "5"
      ],
      [
        "First factor contribution",
        "1 × 5²",
        "25"
      ],
      [
        "Second factor contribution",
        "2 × 2 × 5 × 2",
        "40"
      ],
      [
        "Total",
        "25 + 40",
        "65"
      ]
    ],
    "pitfall": "Multiplying the two factor derivatives misses both contributions. For a power of an expression, forgetting the inner derivative also changes the answer.",
    "experiment": "def f(x):\n    return x * (2*x + 1)**2\nx, h = 2, 0.001\nprint(round((f(x+h) - f(x-h)) / (2*h), 3))",
    "expected": "65.0",
    "explanation": "A centered difference estimates the derivative by sampling both sides. Its rounded agreement is a check on the algebra, not an exact symbolic derivation.",
    "review": [
      "How can expansion independently verify the derivative?",
      "Expand to 4x³ + 4x² + x. Differentiate term by term to obtain 12x² + 8x + 1, which gives 65 at two."
    ],
    "notes": [
      "Evaluate the composite function at two.",
      "Compute the inner value seven and retain it for reuse.",
      "Square seven to obtain 49 and multiply the outer slope fourteen by three to get 42."
    ]
  },
  "ma-28": {
    "question": "How much water enters a tank when the flow keeps changing?",
    "analogy": "Read a flow meter every few seconds and pretend its reading stays constant until the next check. Each interval contributes a small volume.",
    "theory": "A definite integral accumulates a signed rate across an interval. Divide time into narrow strips and multiply a representative rate by each width. For a continuous rate the sums approach the integral as the largest width shrinks. If flow is 2t liters per second from zero to three seconds, the area under the graph is a triangle with base three and height six. Its area is nine liters.",
    "table": [
      [
        "Three one-second strips",
        "Rates sampled",
        "Liters"
      ],
      [
        "Left endpoints",
        "0 + 2 + 4",
        "6"
      ],
      [
        "Right endpoints",
        "2 + 4 + 6",
        "12"
      ],
      [
        "Midpoints",
        "1 + 3 + 5",
        "9"
      ]
    ],
    "pitfall": "Multiplying by the interval width converts liters per second into liters. Negative flow subtracts from net volume. For total movement in either direction integrate the absolute rate.",
    "experiment": "for n in (3, 6, 12):\n    width = 3 / n\n    left = sum(2*i*width*width for i in range(n))\n    print(n, left)",
    "expected": "3 6.0\n6 7.5\n12 8.25",
    "explanation": "The increasing rate makes every left rectangle too short. Doubling the strip count halves the missing area for this particular straight line.",
    "review": [
      "If the tank starts with four liters and no water leaves, what is its final volume?",
      "Add the nine-liter change to the initial four liters to obtain thirteen liters."
    ],
    "notes": [
      "Increase the rectangle count over the same interval.",
      "Divide the interval length two by the count to find each width.",
      "Multiply each left endpoint rate by its width and sum. The estimates approach two from below."
    ]
  },
  "ma-29": {
    "question": "Which direction on a hillside increases height fastest?",
    "analogy": "Imagine measuring steepness first while walking east and then north. Combining those readings predicts the slope along a diagonal.",
    "theory": "A partial derivative varies one coordinate while holding the others fixed. For a differentiable function, the gradient collects these rates into a vector. Its dot product with a unit direction gives the instantaneous change per unit distance in that direction. For f(x, y) = x² + 2y² the partials are 2x and 4y. At (3, 2) they give (6, 8). In ordinary Euclidean coordinates the largest directional derivative is its length, ten.",
    "table": [
      [
        "Unit direction",
        "Dot product",
        "Rate"
      ],
      [
        "East (1, 0)",
        "6 + 0",
        "6"
      ],
      [
        "North (0, 1)",
        "0 + 8",
        "8"
      ],
      [
        "Along gradient (0.6, 0.8)",
        "3.6 + 6.4",
        "10"
      ],
      [
        "Across (−0.8, 0.6)",
        "−4.8 + 4.8",
        "0"
      ]
    ],
    "pitfall": "Normalize directions before comparing slopes per unit distance. A zero directional derivative means no first-order change. The surface can still curve upward in that direction. When the gradient is zero, every directional derivative is zero at that point. Dividing by its length would be undefined.",
    "experiment": "from math import hypot\ngx, gy = 6, 8\nlength = hypot(gx, gy)\nprint(gx / length, gy / length, length)",
    "expected": "0.6 0.8 10.0",
    "explanation": "Divide both components by the same nonzero length. The resulting unit vector gives the direction and the original length gives its slope.",
    "review": [
      "Which unit direction decreases the function most rapidly here?",
      "Reverse both components to (−0.6, −0.8). Its dot product with the gradient is −10."
    ],
    "notes": [
      "Choose the point (2, −1).",
      "Compute the function value seven.",
      "Evaluate the two partial derivatives at the point to obtain (4, −6)."
    ]
  },
  "ma-30": {
    "question": "Why can a larger learning rate keep a model from improving?",
    "analogy": "A hiker heads downhill in the local direction of steepest descent. A stride longer than the valley width can land higher on the opposite side.",
    "theory": "A loss measures how poorly a parameter fits the objective. Gradient descent subtracts a positive learning rate times the current derivative. For L(w) = (w − 3)², the derivative is 2(w − 3). Subtract three from both sides of the update to see the new error equals (1 − 2η) times the old error, where η is the learning rate. Repeated errors shrink when that factor has magnitude below one. For this loss, −1 < 1 − 2η < 1 means 0 < η < 1. At η = 0 there is no update. At η = 1 the iterates alternate unless they start at the minimum.",
    "table": [
      [
        "Start w = 0",
        "Error multiplier",
        "Next w"
      ],
      [
        "Rate 0.25",
        "0.5",
        "1.5"
      ],
      [
        "Rate 0.5",
        "0",
        "3"
      ],
      [
        "Rate 0.75",
        "−0.5",
        "4.5"
      ],
      [
        "Rate 1",
        "−1",
        "6"
      ]
    ],
    "pitfall": "Crossing the minimum can still reduce loss. At rate one the error reverses without shrinking. The stable range here depends on the curvature of this specific quadratic.",
    "experiment": "for rate in (0.25, 0.75, 1.0):\n    w = 0\n    for step in range(2):\n        w -= rate * 2 * (w - 3)\n    print(rate, w, (w - 3)**2)",
    "expected": "0.25 2.25 0.5625\n0.75 2.25 0.5625\n1.0 0.0 9.0",
    "explanation": "The two smaller rates take different first steps but have the same squared error multiplier after two updates. The third returns to its starting point.",
    "review": [
      "What happens at rate 1.1 from a nonoptimal start?",
      "The error multiplier is −1.2. Its magnitude grows by 20% per update and the iterates alternate sides."
    ],
    "notes": [
      "Initialize the parameter and a positive step size.",
      "Perform four updates.",
      "Subtract the scaled slope, halving the remaining gap each time.",
      "Display the updated parameter and its loss, which falls by a factor of four per step."
    ]
  },
  "ma-31": {
    "question": "Why can a line with zero average error still fit poorly?",
    "analogy": "A scale that underreads one parcel by two kilograms and overreads another by two has zero average bias across the pair. Both readings are wrong.",
    "theory": "A fitted line predicts wx + b. Use prediction minus observation as the signed error here. Least squares chooses parameters minimizing the sum of squared errors. Dividing by a fixed positive sample count gives mean squared error with the same minimizers. For inputs 0, 1 and 2 with observations 1, 3 and 5, a constant prediction of three balances signed errors but ignores the rising pattern.",
    "table": [
      [
        "Input",
        "Observed",
        "Constant error",
        "Squared error"
      ],
      [
        "0",
        "1",
        "2",
        "4"
      ],
      [
        "1",
        "3",
        "0",
        "0"
      ],
      [
        "2",
        "5",
        "−2",
        "4"
      ],
      [
        "Totals",
        "9",
        "0",
        "8"
      ]
    ],
    "pitfall": "A large error can dominate the square loss. Inspect residuals by input and evaluate on unseen data. A small training error alone cannot establish reliable predictions for future inputs.",
    "experiment": "data = [(0, 1), (1, 3), (2, 5)]\nfor w, b in [(0, 3), (2, 1)]:\n    errors = [w*x + b - y for x, y in data]\n    print(sum(errors), sum(e**2 for e in errors))",
    "expected": "0 8\n0 0",
    "explanation": "Both lines have zero signed sum. Only the second predicts every observed point, giving the smallest possible squared loss of zero.",
    "review": [
      "Which constant minimizes squared error for these three observations?",
      "The mean, three. Moving the constant by d increases the squared sum by 3d² because the original errors sum to zero."
    ],
    "notes": [
      "Pair each input with its observed response.",
      "Try a slope of one and an intercept of one.",
      "Subtract observations from predictions to obtain −1 and −2.",
      "Average their squared values to obtain 2.5."
    ]
  },
  "ma-32": {
    "question": "How can we verify a training loop with a solution we know by hand?",
    "analogy": "Before trusting a measuring instrument, try it on an object of known size. A two-point line provides the same kind of check for an optimizer.",
    "theory": "Use points (−1, −1) and (1, 5). The rise is six over a run of two, giving slope three. Substituting x = 1 gives intercept two. For mean squared error, each prediction error e contributes 2ex/n to the slope derivative and 2e/n to the intercept derivative. With n = 2 the factor 2/n equals one. Starting from zero, compute both derivatives before changing either parameter.",
    "table": [
      [
        "Point",
        "Error",
        "Slope contribution",
        "Intercept contribution"
      ],
      [
        "(−1, −1)",
        "1",
        "−1",
        "1"
      ],
      [
        "(1, 5)",
        "−5",
        "−5",
        "−5"
      ],
      [
        "Sum",
        "−4",
        "−6",
        "−4"
      ],
      [
        "Update at rate 0.25",
        "New parameters",
        "1.5",
        "1"
      ]
    ],
    "pitfall": "The simplified gradient sums depend on these inputs and sample count. Reusing them unchanged on larger datasets gives incorrect scaling. A generated test point checks arithmetic but cannot measure real-world generalization.",
    "experiment": "data = [(-1, -1), (1, 5)]\nw = b = 0\nfor step in range(10):\n    errors = [w*x + b - y for x, y in data]\n    dw = 2 * sum(e*x for e, (x, y) in zip(errors, data)) / len(data)\n    db = 2 * sum(errors) / len(data)\n    w, b = w - 0.25*dw, b - 0.25*db\nprint(round(w, 4), round(b, 4), round(4*w + b, 4))",
    "expected": "2.9971 1.998 13.9863",
    "explanation": "For these symmetric inputs each parameter gap halves per step. Ten steps leave one part in 1,024 of each initial gap. The prediction approaches fourteen.",
    "review": [
      "How can a test detect a reversed gradient sign on this dataset?",
      "Check the first loss. Correct descent reduces mean squared error from 13 to 3.25. Adding the gradient instead increases both parameter gaps."
    ],
    "notes": [
      "Load the two points defining the target line.",
      "Start both parameters at zero.",
      "Repeat three training steps.",
      "Compute all errors from the same current model.",
      "Weight errors by inputs −1 and 1 for the slope derivative.",
      "Sum errors for the intercept derivative because 2/n equals one.",
      "Update both parameters from the original gradient.",
      "Print each new pair. The third is (2.625, 1.75)."
    ]
  }
});
