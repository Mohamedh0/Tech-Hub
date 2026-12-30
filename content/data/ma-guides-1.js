window.FoundationGuides = Object.assign(window.FoundationGuides || {}, {
  "ma-01": {
    "question": "Why can the same numbers give two different totals?",
    "analogy": "A café sells three boxes of four pastries plus two loose pastries. Packing two extra boxes instead changes what the four multiplies.",
    "theory": "An expression describes a calculation. Grouping tells you which numbers belong to each operation. Evaluate parentheses first, then powers, then products and divisions, then additions and subtractions. Work left to right within the last two groups. Think of subtraction as adding a signed change. Starting at 2 and moving five units left passes through zero and ends at −3. A negative result can represent a debt. For example, 12 ÷ 3 × 2 gives 4 × 2 = 8. In Python, powers group from the right, so 2 ** 3 ** 2 means 2 ** (3 ** 2).",
    "table": [
      [
        "Order",
        "Calculation",
        "Total"
      ],
      [
        "Three boxes plus two loose",
        "3 × 4 + 2",
        "14"
      ],
      [
        "Five boxes",
        "(3 + 2) × 4",
        "20"
      ],
      [
        "Return seventeen from fourteen",
        "14 − 17",
        "−3"
      ]
    ],
    "pitfall": "Division and multiplication have equal priority. Reading 12 ÷ 3 × 2 as 12 ÷ 6 changes the grouping without permission.",
    "experiment": "boxes = 3\nloose = 2\ntotal = boxes * 4 + loose\nprint(total, total - 17)",
    "expected": "14 -3",
    "explanation": "The product counts packaged items. Add the loose items once. A request for seventeen leaves a shortfall of three.",
    "review": [
      "How would you charge 2 per item for three boxes of four plus two loose items?",
      "Group the entire count first. (3 × 4 + 2) × 2 gives 28."
    ],
    "notes": [
      "Multiply 3 by 4 before adding 2, giving 14.",
      "Add 2 and 3 first, then multiply by 4 to get 20.",
      "Move seven places left from 3 to reach −4."
    ]
  },
  "ma-02": {
    "question": "Why does a 20% increase followed by a 20% decrease leave a loss?",
    "analogy": "A discount sticker refers to the price on the shelf today. Replace the sticker after a price rise and its base has changed.",
    "theory": "A fraction compares a count with a whole divided into equal parts. The denominator specifies the partition and the numerator counts parts. Multiplying both by the same nonzero number preserves the ratio. To express a ratio as a percentage, scale it to a denominator of 100. For a relative change divide the signed difference by the original amount. A rate of 20% is one fifth, so increasing a price multiplies it by 1.2.",
    "table": [
      [
        "Stage",
        "Change",
        "Price"
      ],
      [
        "Start",
        "None",
        "50"
      ],
      [
        "Increase",
        "50 × 1/5 = 10",
        "60"
      ],
      [
        "Decrease",
        "60 × 1/5 = 12",
        "48"
      ],
      [
        "Overall",
        "−2 divided by 50",
        "−4%"
      ]
    ],
    "pitfall": "A rate rising from 20% to 25% gains five percentage points. Relative to the old rate the increase is 5/20, or 25%. Relative change from zero is undefined.",
    "experiment": "from fractions import Fraction\nrate = Fraction(1, 5)\nfinal = 50 * (1 + rate) * (1 - rate)\nprint(final, (final - 50) * 100 / 50)",
    "expected": "48 -4",
    "explanation": "Fraction carries the exact ratio through both multiplications. The last division measures the loss against the starting price.",
    "review": [
      "What percentage increase restores 48 to 50?",
      "The missing 2 is measured against 48. The rate is 2/48, approximately 4.17%."
    ],
    "notes": [
      "Import exact rational arithmetic.",
      "Represent one half as a ratio of integers.",
      "Represent one quarter using the same type.",
      "Add in quarters to get 3/4, then convert to 75.0 percent."
    ]
  },
  "ma-03": {
    "question": "How can a bill tell you how many kilometers a taxi traveled?",
    "analogy": "Imagine a balance scale with identical loads. Removing equal weights from both pans preserves the balance.",
    "theory": "A variable names a quantity whose value can vary or is unknown. An equation says two expressions are equal. Suppose a taxi charges a fixed 5 plus 3 per kilometer. A bill of 26 gives 5 + 3x = 26. Undo the fixed fee first, leaving only the distance charge. Divide both sides by the nonzero rate. Substitution checks the candidate against the original relationship, including the units.",
    "table": [
      [
        "Action",
        "Left side",
        "Right side"
      ],
      [
        "Write bill",
        "5 + 3x",
        "26"
      ],
      [
        "Subtract 5",
        "3x",
        "21"
      ],
      [
        "Divide by 3",
        "x",
        "7"
      ],
      [
        "Check",
        "5 + 3 × 7",
        "26"
      ]
    ],
    "pitfall": "If the rate is zero, every distance costs 5. A bill of 5 then admits many distances and a bill of 26 admits none. Division by zero would conceal that distinction.",
    "experiment": "fee, rate, bill = 5, 3, 26\ndistance = (bill - fee) / rate\nprint(distance, fee + rate * distance == bill)",
    "expected": "7.0 True",
    "explanation": "The parentheses isolate the variable charge. The equality test verifies the reconstructed bill for these exactly represented values.",
    "review": [
      "If only whole kilometers are billed, can a bill of 25 fit this model?",
      "No. The equation yields 20/3 kilometers, outside the allowed whole-number domain."
    ],
    "notes": [
      "Assign the slope, constant and measured result in order.",
      "Undo the constant before dividing by the slope.",
      "Print the solution 5.0 and the reconstructed value 19.0."
    ]
  },
  "ma-04": {
    "question": "How many rounds of doubling are needed to store 70 items?",
    "analogy": "A tray starts with one slot. Each expansion replaces it with two trays of equal capacity.",
    "theory": "A positive integer exponent counts repeated factors. In 2⁶ the factor 2 appears six times. The principal real square root of a nonnegative number asks which nonnegative number squared gives a specified value. A logarithm instead fixes the base and asks for the exponent. For positive x, log₂(x) answers 2 raised to what power gives x. Capacity can only double in whole rounds, so use the smallest integer at least as large as the logarithm.",
    "table": [
      [
        "Rounds",
        "Capacity",
        "Fits 70"
      ],
      [
        "5",
        "32",
        "No"
      ],
      [
        "6",
        "64",
        "No"
      ],
      [
        "7",
        "128",
        "Yes"
      ]
    ],
    "pitfall": "Rounding to the nearest exponent can leave too few slots. Also distinguish the principal square root of 25, which is 5, from the two real solutions of x² = 25.",
    "experiment": "from math import ceil, log2\nitems = 70\nrounds = ceil(log2(items))\nprint(rounds, 2 ** rounds)",
    "expected": "7 128",
    "explanation": "The logarithm is a little above six. Rounding upward allows one more doubling. For positive integers, (items − 1).bit_length() avoids floating-point rounding.",
    "review": [
      "What if the initial capacity is eight slots?",
      "Divide the target by eight before taking the logarithm. Three rounds reach 64 and four reach 128."
    ],
    "notes": [
      "Import the principal square root and base-two logarithm.",
      "Evaluate a power and two inverse questions, yielding 32, 5.0 and 5.0.",
      "A negative exponent takes the reciprocal, so the result is 1/4."
    ]
  },
  "ma-05": {
    "question": "How do two measurements reveal the rate on a straight-line graph?",
    "analogy": "A parking meter charges an entry fee and then adds the same amount each hour. The height of the graph is the bill.",
    "theory": "A function assigns exactly one output to every allowed input. Plot an input on the horizontal axis and its output on the vertical axis. On a straight line, equal input steps cause equal output changes. The slope divides vertical change by horizontal change. With bills of 9 at two hours and 17 at six, the slope is 8/4 = 2 per hour. Subtract two hours of charges from 9 to recover the initial fee of 5.",
    "table": [
      [
        "Hours",
        "Formula",
        "Bill"
      ],
      [
        "0",
        "5 + 2 × 0",
        "5"
      ],
      [
        "2",
        "5 + 2 × 2",
        "9"
      ],
      [
        "4",
        "5 + 2 × 4",
        "13"
      ],
      [
        "6",
        "5 + 2 × 6",
        "17"
      ]
    ],
    "pitfall": "Two points determine a straight line when their inputs differ. They cannot establish that a real tariff stays linear beyond those observations. A daily cap would flatten the graph.",
    "experiment": "slope = (17 - 9) / (6 - 2)\nfee = 9 - slope * 2\nprint(slope, fee, fee + slope * 4)",
    "expected": "2.0 5.0 13.0",
    "explanation": "Compute the rate in cost per hour, recover the fee and use both to interpolate halfway between the observed times.",
    "review": [
      "Can two different bills at exactly two hours be a function of hours alone?",
      "No. Add an input such as parking zone or specify a single tariff."
    ],
    "notes": [
      "Visit four input coordinates in increasing order.",
      "Print each coordinate and its output. Every step right increases the output by two."
    ]
  },
  "ma-06": {
    "question": "How many unique readers opened either of two newsletters?",
    "analogy": "Two guest lists may contain the same person. Checking names at the door gives a count of people even when invitations overlap.",
    "theory": "A set keeps distinct members. A union accepts anyone in either set, including those in both. An intersection keeps only members in both. Adding two set sizes counts each shared member twice. Subtract the intersection once to give every person exactly one contribution. A difference is directional. A minus B keeps members of A who are absent from B. These operations depend on a consistent definition of identity.",
    "table": [
      [
        "Region",
        "IDs",
        "Count"
      ],
      [
        "A only",
        "1 and 2",
        "2"
      ],
      [
        "Both",
        "3 and 4",
        "2"
      ],
      [
        "B only",
        "5",
        "1"
      ],
      [
        "Union",
        "2 + 2 + 1",
        "5"
      ]
    ],
    "pitfall": "Duplicate rows within one list also inflate raw totals. Deduplicate each list by a stable identifier before applying the counting rule.",
    "experiment": "a = set([1, 1, 2, 3, 4])\nb = {3, 4, 5}\nprint(sorted(a - b), len(a | b), len(a & b))",
    "expected": "[1, 2] 5 2",
    "explanation": "The repeated 1 contributes once. Sorting makes the difference readable in a predictable order. The union counts five people and the intersection counts two.",
    "review": [
      "Out of eight eligible readers, how many opened neither letter?",
      "Subtract the five distinct readers from the eligible population of eight to get three, assuming both lists are subsets of it."
    ],
    "notes": [
      "Create a set of four distinct members.",
      "Create a second set containing two shared members.",
      "Keep the shared values 3 and 4.",
      "Count each member once across both sets, giving five."
    ]
  },
  "ma-07": {
    "question": "When do four volunteers give twelve choices and when do they give six?",
    "analogy": "A captain and a deputy have different responsibilities. Two people carrying the same banner can swap ends and remain the same team.",
    "theory": "Count ordered choices one position at a time. Four people can fill the first role. Without replacement only three remain for the second. The product rule gives twelve assignments. To forget order, count how many assignments describe each pair. Each occurs twice, once in each direction. In general k distinct people can be rearranged in k factorial ways, the product of integers from 1 through k. Divide the ordered count by that factor to count groups. For n people and 0 ≤ k ≤ n, this gives n! ÷ (k! × (n − k)!). The convention 0! = 1 counts the one way to choose nobody.",
    "table": [
      [
        "Choice",
        "Calculation",
        "Count"
      ],
      [
        "First role",
        "4",
        "4"
      ],
      [
        "Two distinct roles",
        "4 × 3",
        "12"
      ],
      [
        "Two equal roles",
        "12 ÷ 2",
        "6"
      ]
    ],
    "pitfall": "The division works because every group has the same number of orderings. Allowing repeated people changes the model. A two-character code drawn from four symbols with repetition has sixteen possibilities.",
    "experiment": "from itertools import combinations, permutations\npeople = 'ABCD'\nprint(len(list(permutations(people, 2))), len(list(combinations(people, 2))))",
    "expected": "12 6",
    "explanation": "Enumerating small cases lets you check the formula. For large sets use counting functions directly to avoid materializing every assignment.",
    "review": [
      "How many three-person committees can four people form?",
      "There are 4 × 3 × 2 ordered choices. Divide by six arrangements per committee to get four, one for each person left out."
    ],
    "notes": [
      "Import functions for unordered and ordered selections.",
      "Count 5 × 4 role assignments, then divide by two for the ten distinct pairs."
    ]
  },
  "ma-08": {
    "question": "Which subscription is cheaper if usage comes in whole units?",
    "analogy": "A prepaid pass costs more at the door but charges less per ride. Each extra trip recovers a little of the difference.",
    "theory": "Write each cost as a fixed fee plus a rate times usage. Compare them by subtracting one from the other. For A = 4 + 5x and B = 21 + 2x the difference A − B equals 3x − 17. A negative value favors A. Zero marks a tie. A positive value favors B. Solving 3x = 17 gives a crossing between five and six, so inspect the adjacent allowed counts.",
    "table": [
      [
        "Usage",
        "A",
        "B",
        "Cheaper"
      ],
      [
        "0",
        "4",
        "21",
        "A"
      ],
      [
        "5",
        "29",
        "31",
        "A"
      ],
      [
        "6",
        "34",
        "33",
        "B"
      ],
      [
        "7",
        "39",
        "35",
        "B"
      ]
    ],
    "pitfall": "The first whole usage at which B wins can differ from a tie. Equal rates produce parallel cost lines, with either no tie or a tie at every usage.",
    "experiment": "for x in (5, 6):\n    a, b = 4 + 5*x, 21 + 2*x\n    print(x, a - b)",
    "expected": "5 -2\n6 1",
    "explanation": "The sign changes between consecutive counts. Because the difference increases by three per unit, B stays cheaper at every larger usage under these assumptions. The first strict win is the whole-number part of 17/3 plus one. If the crossing is already an integer, still add one to skip the tie.",
    "review": [
      "If B raises its fixed fee to 22, when does it first win strictly?",
      "The new difference is 3x − 18. Six units give a tie and seven give the first win."
    ],
    "notes": [
      "Choose representative nonnegative usage counts.",
      "Evaluate both bills at each count. At ten units both cost 40."
    ]
  },
  "ma-09": {
    "question": "How far apart are two points when one coordinate decreases?",
    "analogy": "A map records east and north separately. Walking west changes the sign of the eastward displacement while still adding distance.",
    "theory": "A vector is an ordered list of components. Subtract the starting coordinates from the ending coordinates to obtain a displacement. In perpendicular axes measured in the same units, these components form the legs of a right triangle. Its straight-line length is the square root of the sum of their squares. Squaring removes signs. Reversing direction therefore changes the displacement but preserves its length.",
    "table": [
      [
        "Move from (5, 1) to (2, 5)",
        "Difference",
        "Squared"
      ],
      [
        "Horizontal",
        "2 − 5 = −3",
        "9"
      ],
      [
        "Vertical",
        "5 − 1 = 4",
        "16"
      ],
      [
        "Combined",
        "√(9 + 16)",
        "Length 5"
      ]
    ],
    "pitfall": "A route constrained to horizontal and vertical streets costs seven units here. Distance depends on the permitted movement. Combining years and dollars as raw perpendicular coordinates also needs a defensible choice of scale.",
    "experiment": "from math import dist\nstart, end = (5, 1), (2, 5)\nprint(dist(start, end), dist(end, start))",
    "expected": "5.0 5.0",
    "explanation": "Python computes Euclidean distance in both orders. Both have squared length 25 even though the component signs reverse.",
    "review": [
      "What happens if every coordinate doubles?",
      "Differences double and the squared sum quadruples. Taking the square root doubles the distance to ten."
    ],
    "notes": [
      "Import the Euclidean length function.",
      "Label the start and end points.",
      "Subtract matching coordinates to obtain 3 and 4.",
      "Print both signed changes and the straight-line length of five."
    ]
  },
  "ma-10": {
    "question": "How much of a push helps a cart move along its track?",
    "analogy": "A sideways push on a guided cart can press against the rail without moving the cart forward.",
    "theory": "The dot product multiplies corresponding coordinates and adds the products. Geometrically it equals the product of both lengths times the cosine of the angle between nonzero vectors. For a unit direction, the dot product gives the signed length along that direction. For a longer direction the result also scales by its length. To compare angles independent of size, divide by both lengths.",
    "table": [
      [
        "Push",
        "Track direction",
        "Dot product"
      ],
      [
        "(3, 4)",
        "(1, 0)",
        "3"
      ],
      [
        "(3, 4)",
        "(0, 1)",
        "4"
      ],
      [
        "(3, 4)",
        "(4, −3)",
        "12 − 12 = 0"
      ]
    ],
    "pitfall": "The zero vector has zero dot product with everything but no defined direction. A cosine calculation must handle zero lengths before dividing. Check equal dimensions because ordinary zip stops at the shorter input.",
    "experiment": "from math import hypot\na, b = (3, 4), (1, 0)\ndot = sum(x*y for x, y in zip(a, b))\nprint(dot, dot / (hypot(*a) * hypot(*b)))",
    "expected": "3 0.6",
    "explanation": "The push has length five and the track vector length one. Dividing the forward component by five gives a cosine of 0.6.",
    "review": [
      "If the track vector becomes (2, 0), what changes?",
      "The dot product doubles to six. Its length also doubles, leaving cosine similarity at 0.6."
    ],
    "notes": [
      "Fix a reference direction.",
      "Try a matching, a perpendicular and an opposite direction.",
      "Multiply matching entries and add them to obtain 5, 0 and −5."
    ]
  },
  "ma-11": {
    "question": "How can one table describe where every point moves?",
    "analogy": "Imagine moving the two unit arrows on graph paper. A linear rule carries all combinations of those arrows along with them.",
    "theory": "A matrix is a rectangular array. When multiplying a column vector, each row produces one output coordinate through a dot product. A complementary view reads each column as the destination of a unit input arrow. With rows (2, 1) and (0, 1), a horizontal step becomes (2, 0) and a vertical step becomes (1, 1). Three horizontal steps and two vertical steps therefore land at (8, 2).",
    "table": [
      [
        "Input",
        "Column combination",
        "Output"
      ],
      [
        "(1, 0)",
        "First column",
        "(2, 0)"
      ],
      [
        "(0, 1)",
        "Second column",
        "(1, 1)"
      ],
      [
        "(3, 2)",
        "3 × (2, 0) + 2 × (1, 1)",
        "(8, 2)"
      ]
    ],
    "pitfall": "A matrix acting on ordinary coordinates sends zero to zero. A fixed translation requires an added offset or an extra homogeneous coordinate. Check input length against the number of columns.",
    "experiment": "matrix = [[2, 1], [0, 1]]\nfor x, y in [(1, 0), (0, 1), (3, 2)]:\n    print([a*x + b*y for a, b in matrix])",
    "expected": "[2, 0]\n[1, 1]\n[8, 2]",
    "explanation": "Each iteration tests a different point. The first two outputs recover the columns, which predict the third by linear combination.",
    "review": [
      "What does the same rule do to (0, −2)?",
      "Take negative two times the second column. The result is (−2, −2)."
    ],
    "notes": [
      "Define two rows that compute two outputs.",
      "Supply four horizontal units and two vertical units.",
      "Take each row’s dot product with the input to get [10, 6]."
    ]
  },
  "ma-12": {
    "question": "Why does stretching before a turn change the result?",
    "analogy": "Stretch a photograph horizontally, then rotate it. Reversing the steps stretches a different feature of the photograph.",
    "theory": "With column vectors, the product AB means apply B first, then A. Each column of B tells where an input unit arrow lands after step one. Apply A to that column to get the corresponding column of AB. Every entry thus pairs a row of A with a column of B. An m by n matrix times an n by p matrix produces an m by p result because each pair has n terms.",
    "table": [
      [
        "Start at (1, 2)",
        "First step",
        "Second step"
      ],
      [
        "Double x then turn 90° left",
        "(2, 2)",
        "(−2, 2)"
      ],
      [
        "Turn left then double x",
        "(−2, 1)",
        "(−4, 1)"
      ],
      [
        "Double x twice",
        "(2, 2)",
        "(4, 2)"
      ]
    ],
    "pitfall": "Entrywise multiplication pairs positions directly and does not generally compose transformations. Compatible square shapes allow either order but give no guarantee that the products agree.",
    "experiment": "def stretch(x, y):\n    return 2*x, y\ndef turn(x, y):\n    return -y, x\npoint = (1, 2)\nprint(turn(*stretch(*point)), stretch(*turn(*point)))",
    "expected": "(-2, 2) (-4, 1)",
    "explanation": "The inner function acts first. The star unpacks a pair of coordinates into the two arguments expected by the next function.",
    "review": [
      "Can a 2 by 3 matrix multiply a 3 by 4 matrix in reverse order?",
      "The forward product has shape 2 by 4. The reverse would pair length four with length two and is undefined."
    ],
    "notes": [
      "Define a horizontal shear.",
      "Set up independent axis scaling.",
      "Choose a row from the left factor.",
      "Transpose the right factor into columns and compute each dot product. The result has rows [2, 6] and [0, 3]."
    ]
  },
  "ma-13": {
    "question": "Can a flat image be recovered after a transformation?",
    "analogy": "A rubber stamp stretched in two directions still covers an area. A stamp pressed into a single line loses an entire direction of detail.",
    "theory": "The columns of a two-dimensional transform form adjacent sides of a possibly flattened parallelogram. For rows (a, b) and (c, d), the determinant ad − bc gives its signed area relative to the unit square. Magnitude measures area scaling and the sign indicates whether orientation reverses. Rank counts independent output directions. In two dimensions a nonzero determinant means rank two and a unique inverse. Zero means at least one input direction disappears.",
    "table": [
      [
        "Rows",
        "Determinant",
        "Rank"
      ],
      [
        "(2, 0) and (0, 3)",
        "6",
        "2"
      ],
      [
        "(1, 2) and (2, 4)",
        "4 − 4 = 0",
        "1"
      ],
      [
        "(0, 0) and (0, 0)",
        "0",
        "0"
      ]
    ],
    "pitfall": "A zero determinant alone cannot distinguish a line from a point. For floating-point data, estimate numerical rank using singular values and a tolerance appropriate to the scale.",
    "experiment": "def transform(x, y):\n    return x + 2*y, 2*x + 4*y\nprint(transform(2, 0), transform(0, 1))",
    "expected": "(2, 4) (2, 4)",
    "explanation": "Both inputs have the same value of x + 2y. The second output always doubles the first, so the original pair cannot be uniquely reconstructed.",
    "review": [
      "Does determinant −1 mean information was lost?",
      "No. The map reverses orientation but preserves area magnitude and remains invertible."
    ],
    "notes": [
      "Unpack scaling, coordinate exchange and collapse examples.",
      "Evaluate the signed area factor for each, giving 6, −1 and 0."
    ]
  },
  "ma-14": {
    "question": "How can two totals reveal the prices of two items?",
    "analogy": "Two shopping receipts contain the same products in different quantities. Subtracting matching items removes one unknown price.",
    "theory": "A linear system asks for values satisfying all equations at once. Suppose two teas and one cake cost 11 and one tea and one cake cost 7. Subtract the second equality from the first. Both cake terms cancel, leaving the tea price. Substitute it back to recover the cake price. Geometrically each receipt describes a line in the space of possible prices and a shared solution is an intersection.",
    "table": [
      [
        "Step",
        "Equation",
        "Conclusion"
      ],
      [
        "First receipt",
        "2t + c = 11",
        "Two unknowns"
      ],
      [
        "Second receipt",
        "t + c = 7",
        "Same cake count"
      ],
      [
        "Subtract",
        "t = 11 − 7",
        "Tea costs 4"
      ],
      [
        "Substitute",
        "c = 7 − 4",
        "Cake costs 3"
      ]
    ],
    "pitfall": "When one equation’s coefficients are multiples of the other’s by a common factor, compare the constants too. Proportional constants can leave the same line and infinitely many solutions. A conflicting constant gives distinct parallel lines and a contradiction such as 0 = 2.",
    "experiment": "tea = 11 - 7\ncake = 7 - tea\nprint(tea, cake, 2*tea + cake, tea + cake)",
    "expected": "4 3 11 7",
    "explanation": "The first two outputs are candidate prices. Rebuilding both receipts checks every constraint, including the equation used for elimination.",
    "review": [
      "What if the second receipt instead says four teas and two cakes cost 23?",
      "Doubling the first predicts 22. The two statements conflict, so no exact price pair exists."
    ],
    "notes": [
      "Encode the coefficients and total of the first equation.",
      "Encode the second equation in the same order.",
      "Compute the determinant −3, confirming a unique solution.",
      "Use the two determinant ratios to obtain x = 3 and y = 1."
    ]
  },
  "ma-15": {
    "question": "Which directions survive repeated transformations?",
    "analogy": "An elastic sheet stretches threefold horizontally while keeping its height. Arrows along either axis stay on their original line.",
    "theory": "An eigenvector is a nonzero vector v for which Av = λv. The scalar λ is its eigenvalue. When λ is negative the arrow reverses, and when it is zero the arrow collapses. Applying the same linear transformation again multiplies the result by λ once more. After k applications the scale is λ raised to k. A mixture of two eigenvectors can change direction as their components grow at different rates.",
    "table": [
      [
        "Step",
        "Horizontal component",
        "Vertical component"
      ],
      [
        "0",
        "1",
        "1"
      ],
      [
        "1",
        "3",
        "1"
      ],
      [
        "2",
        "9",
        "1"
      ],
      [
        "3",
        "27",
        "1"
      ]
    ],
    "pitfall": "The mixed vector (1, 1) changes direction, so it is not itself an eigenvector here. A purely vertical starting point never develops a horizontal component in this example.",
    "experiment": "x, y = 1, 1\nfor k in range(4):\n    print(k, x, y)\n    x, y = -2*x, y",
    "expected": "0 1 1\n1 -2 1\n2 4 1\n3 -8 1",
    "explanation": "The table triples x. This experiment changes the horizontal eigenvalue to −2. That reverses the sign of x and doubles its magnitude each step. Both maps leave y unchanged.",
    "review": [
      "For the same map, what happens to (0, 5) after ten steps?",
      "It remains (0, 5). This vector lies entirely in the eigendirection with eigenvalue one."
    ],
    "notes": [
      "Begin with a component on each axis.",
      "Visit four states starting at step zero.",
      "Display the state before applying the next transformation.",
      "Triple only the first coordinate. The last displayed pair is (27, 1)."
    ]
  },
  "ma-16": {
    "question": "How can we locate the nearest point on a sloping line?",
    "analogy": "A lamp directly above a ruler casts a perpendicular shadow. The foot of that perpendicular marks the shortest route to the ruler’s line.",
    "theory": "Every point on a line through the origin is t times a nonzero direction u. The error from the candidate point to v is v − tu. At the closest point the error has zero component along u. Taking its dot product with u gives v·u − t(u·u) = 0. Solve for t by dividing by the squared length of u. Moving a distance d along the line from this point increases squared error by d². The old error and the movement meet at a right angle, so the Pythagorean theorem applies.",
    "table": [
      [
        "For v = (4, 2), u = (1, 1)",
        "Calculation",
        "Result"
      ],
      [
        "Dot product",
        "4 + 2",
        "6"
      ],
      [
        "Squared length",
        "1 + 1",
        "2"
      ],
      [
        "Coefficient",
        "6 ÷ 2",
        "3"
      ],
      [
        "Residual",
        "(4, 2) − (3, 3)",
        "(1, −1)"
      ]
    ],
    "pitfall": "The coefficient depends on how the direction is scaled. The projected point stays the same. For a line through another point, first subtract that anchor, project and then add it back.",
    "experiment": "v = (4, 2)\nfor t in (2, 3, 4):\n    print(t, sum((x - t)**2 for x in v))",
    "expected": "2 4\n3 2\n4 4",
    "explanation": "The squared error is smallest at three among the tested values. Perpendicularity proves this candidate also wins against every real coefficient.",
    "review": [
      "If the direction changes to (2, 2), what is the new coefficient?",
      "Divide 12 by 8 to get 1.5. Multiplying by (2, 2) still yields (3, 3)."
    ],
    "notes": [
      "Choose the target point and a nonzero line direction.",
      "Divide the dot product 4 by squared length 2.",
      "Scale each direction coordinate by 2 to recover [2.0, 2.0]."
    ]
  }
});
