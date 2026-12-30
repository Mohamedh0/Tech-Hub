window.MathLessons = [
  {
    "id": "ma-01",
    "title": "Numbers and operations",
    "goal": "Read a calculation in the right order",
    "intro": "Think of integers as steps on a number line. Adding a positive number moves right. Subtracting it moves left, even past zero. Multiplication counts equal groups and division shares a total. Parentheses group work first, then powers, multiplication and division, then addition and subtraction. Work left to right within the last two pairs.",
    "example": "print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(3 - 7)",
    "trace": "Three groups of four plus two give 14. Grouping the addition first gives five groups of four, or 20. Starting at three and moving seven places left lands on −4. In Python use the keyboard minus sign for negative numbers.",
    "practice": {
      "prompt": "A balance starts at 5 and loses 4 on each of three days. What remains?",
      "result": -7,
      "solution": "The losses total 3 × 4 = 12. Subtract 12 from 5 and move seven below zero."
    },
    "task": "Return the balance after n equal withdrawals.",
    "starter": "def balance(start,n,amount):\n    pass",
    "hint": "Multiply n by amount before subtracting the total from start.",
    "answer": "def balance(start,n,amount):\n    return start - n * amount",
    "tests": "balance(5,3,4) == -7\nbalance(8,0,2) == 8\nbalance(0,2,5) == -10",
    "question": "Which expression gives 18?",
    "options": [
      "2 × (4 + 5)",
      "2 × 4 + 5",
      "4 + 5 × 2"
    ],
    "why": "The parentheses turn 4 + 5 into a single group of nine.",
    "stretch": "Write two expressions using 2, 3 and 5 in that order whose answers change when you move parentheses."
  },
  {
    "id": "ma-02",
    "title": "Fractions and percentages",
    "goal": "Compare parts using a common whole",
    "lab": "fraction",
    "intro": "A fraction a/b divides a whole into b equal pieces and takes a of them. The denominator b cannot be zero. Equivalent fractions scale both numbers by the same factor. A percentage expresses a fraction out of 100. To add fractions first give the pieces the same size.",
    "example": "from fractions import Fraction\na = Fraction(1,2)\nb = Fraction(1,4)\nprint(a+b, float(a+b)*100)",
    "trace": "One half is two quarters. Adding one more quarter gives three quarters. Dividing 3 by 4 gives 0.75. Multiplying by 100 converts this proportion to 75 percent.",
    "practice": {
      "prompt": "What percentage is 18 out of 24? Enter the number without the percent sign.",
      "result": 75,
      "solution": "Divide both numbers by six to get 3/4. Multiply by 100 to get 75."
    },
    "task": "Return the percentage represented by part of a positive total.",
    "starter": "def percent(part,total):\n    pass",
    "hint": "Divide the part by the total and scale the resulting proportion to a percentage.",
    "answer": "def percent(part,total):\n    return 100 * part / total",
    "tests": "abs(percent(18,24) - (75.0)) < 1e-6\nabs(percent(0,5) - (0.0)) < 1e-6\nabs(percent(3,2) - (150.0)) < 1e-6",
    "question": "Which fraction equals 0.2?",
    "options": [
      "1/5",
      "1/2",
      "2/5"
    ],
    "why": "Two tenths simplifies to one fifth.",
    "stretch": "A value rises by 20 percent then falls by 20 percent. Start with 100 and explain the final difference."
  },
  {
    "id": "ma-03",
    "title": "Variables and equations",
    "goal": "Undo operations to find an unknown",
    "lab": "line",
    "intro": "A variable is a name for a number. An equation says that two expressions have equal value. Preserve equality by doing the same operation to both sides. To solve ax + b = y, subtract b, then divide by a when a is nonzero. Check by substitution.",
    "example": "a,b,y = 3,4,19\nx = (y-b)/a\nprint(x, a*x+b)",
    "trace": "Remove four from both sides to obtain 3x = 15. Divide both sides by three to get x = 5. Substituting 5 gives 19. A zero coefficient would leave an equation independent of x.",
    "practice": {
      "prompt": "Solve 4x − 3 = 17. What is x?",
      "result": 5,
      "solution": "Add three to both sides and divide 20 by four."
    },
    "task": "Solve a*x + b = y for nonzero a.",
    "starter": "def solve(a,b,y):\n    pass",
    "hint": "Subtract the intercept before dividing. Keep the subtraction inside parentheses.",
    "answer": "def solve(a,b,y):\n    return (y-b)/a",
    "tests": "abs(solve(4,-3,17) - (5.0)) < 1e-6\nabs(solve(-2,1,7) - (-3.0)) < 1e-6\nabs(solve(2,0,1) - (0.5)) < 1e-6",
    "question": "What happens to an inequality when both sides are multiplied by a negative number?",
    "options": [
      "The direction reverses",
      "The direction never changes",
      "It becomes equality"
    ],
    "why": "For example 2 < 3 becomes −2 > −3.",
    "stretch": "Compare 0x + 2 = 2 with 0x + 2 = 4. Describe the set of solutions for each."
  },
  {
    "id": "ma-04",
    "title": "Powers, roots and logarithms",
    "goal": "Reverse exponential growth",
    "intro": "A power counts repeated factors. Two to the third power is 2 × 2 × 2. The square root of 9 is the nonnegative number whose square is 9. A logarithm asks for the exponent. For example log₂(8) asks how many doublings take one to eight.",
    "example": "from math import sqrt, log2\nprint(2**5, sqrt(25), log2(32))\nprint(2**-2)",
    "trace": "Five doublings produce 32. The logarithm recovers 5. A negative exponent gives a reciprocal, so 2 raised to −2 means 1/4. Zero doublings leave the starting value at one.",
    "practice": {
      "prompt": "How many doublings take 3 to 96?",
      "result": 5,
      "solution": "First divide 96 by 3 to get a growth factor of 32. Count five doublings."
    },
    "task": "Return the fewest doublings needed to reach at least n starting at one. Assume positive integer n.",
    "starter": "def doublings(n):\n    pass",
    "hint": "Double the running value until it reaches or exceeds n. Count the passes rather than returning the value.",
    "answer": "def doublings(n):\n    count = 0\n    value = 1\n    while value < n:\n        value *= 2\n        count += 1\n    return count",
    "tests": "doublings(1) == 0\ndoublings(8) == 3\ndoublings(9) == 4\ndoublings(1024) == 10",
    "question": "What is log₂(1)?",
    "options": [
      "0",
      "1",
      "2"
    ],
    "why": "Two to the power zero is one.",
    "stretch": "Graph repeated doubling against repeated addition for ten steps. Find the first step where doubling wins."
  },
  {
    "id": "ma-05",
    "title": "Functions and graphs",
    "goal": "Read slope and intercept on a line",
    "lab": "line",
    "intro": "A function assigns one output to each permitted input. Plot the input x horizontally and the output y vertically. For y = mx + b, the intercept b is the height at zero. The slope m tells how much y changes for a one-unit increase in x.",
    "example": "for x in (-1,0,1,2):\n    print(x, 2*x - 3)",
    "trace": "The outputs are −5, −3, −1 and 1. Each step right raises the output by two. Between any two distinct x values, divide change in y by change in x to recover the slope.",
    "practice": {
      "prompt": "What is the slope between (2, 7) and (6, 19)?",
      "result": 3,
      "solution": "Rise = 19 − 7 = 12. Run = 6 − 2 = 4. Divide 12 by 4."
    },
    "task": "Return the slope through two points. Return None for a vertical line.",
    "starter": "def slope(x1,y1,x2,y2):\n    pass",
    "hint": "Check for equal horizontal coordinates before dividing rise by run.",
    "answer": "def slope(x1,y1,x2,y2):\n    if x1 == x2:\n        return None\n    return (y2-y1)/(x2-x1)",
    "tests": "abs(slope(2,7,6,19) - (3.0)) < 1e-6\nabs(slope(0,2,2,-2) - (-2.0)) < 1e-6\nslope(2,0,2,4) == None",
    "question": "Which term moves a line vertically without changing its slope?",
    "options": [
      "Intercept",
      "Input variable",
      "Coefficient of x"
    ],
    "why": "Changing b adds the same amount to every output.",
    "stretch": "Plot y = x² at five integer inputs. Compare the slopes between consecutive samples."
  },
  {
    "id": "ma-06",
    "title": "Sets and counting",
    "goal": "Count a union without duplicates",
    "intro": "A set is a collection of distinct values. The intersection contains values common to both sets. The union contains anything in either. Adding the two set sizes counts shared items twice, so subtract the intersection size once.",
    "example": "a = {1,2,3,4}\nb = {3,4,5}\nprint(a.intersection(b))\nprint(len(a.union(b)))",
    "trace": "The two common items are 3 and 4. Four members plus three members minus the two shared ones leaves five distinct members. Drawing two overlapping circles helps account for each region.",
    "practice": {
      "prompt": "Of 18 students taking Python and 12 taking mathematics, 7 take both. How many take at least one?",
      "result": 23,
      "solution": "The two counts sum to 30. Subtract the seven counted twice."
    },
    "task": "Count values that appear in exactly one of two lists. Ignore repeated entries within a list.",
    "starter": "def exclusive(a,b):\n    pass",
    "hint": "Convert both lists to sets and count their symmetric difference.",
    "answer": "def exclusive(a,b):\n    return len(set(a).symmetric_difference(b))",
    "tests": "exclusive([1,2],[2,3]) == 2\nexclusive([1,1],[1]) == 0\nexclusive([],[2,3]) == 2",
    "question": "Which set represents students studying both subjects?",
    "options": [
      "Intersection",
      "Union",
      "Empty set by definition"
    ],
    "why": "Intersection requires membership in each group.",
    "stretch": "If the class has 30 students, count how many study neither subject in the practice problem."
  },
  {
    "id": "ma-07",
    "title": "Combinations and order",
    "goal": "Count selections without listing them",
    "intro": "Independent choices multiply. Three shirts and two hats make six outfits. Without replacement, the available choices shrink after each pick. Choosing two distinct people from n in order gives n(n−1). If the pair has no roles, reversing it produces the same team, so divide by two.",
    "example": "from math import comb, perm\nprint(perm(5,2), comb(5,2))",
    "trace": "Five choices for captain and four for assistant make 20 assignments. A two-person team has two orderings and therefore only 10 distinct selections. In general divide ordered selections by k factorial, the product from one through k.",
    "practice": {
      "prompt": "How many different pairs can you form from eight people?",
      "result": 28,
      "solution": "Eight times seven counts 56 ordered pairs. Divide by two."
    },
    "task": "Return the number of unordered pairs of distinct people for nonnegative n.",
    "starter": "def pairs(n):\n    pass",
    "hint": "Each pair is counted twice by n times n−1. Use // to keep an integer result.",
    "answer": "def pairs(n):\n    return n*(n-1)//2",
    "tests": "pairs(8) == 28\npairs(0) == 0\npairs(1) == 0\npairs(4) == 6",
    "question": "When does order matter?",
    "options": [
      "Gold and silver medals",
      "An unlabeled pair",
      "Choosing a subset of books"
    ],
    "why": "Swapping the recipients changes who earned each medal.",
    "stretch": "Count teams of three from six people by first counting ordered selections and then removing equivalent orders."
  },
  {
    "id": "ma-08",
    "title": "Project · Break-even planner",
    "goal": "Compare two linear cost models",
    "lab": "line",
    "intro": "A subscription can combine a fixed charge with a price per use. Draw each plan as a line with usage on the horizontal axis. The intersection is the usage where costs tie. A lower slope helps at high usage, but a higher starting charge can delay the benefit.",
    "example": "for n in (0,5,10,15):\n    print(n, 10+3*n, 30+n)",
    "trace": "At zero uses the first plan saves 20. Each use erodes two of that advantage. At ten both cost 40. With whole units, the second plan first becomes strictly cheaper at eleven.",
    "practice": {
      "prompt": "Plan A costs 8 + 5x. Plan B costs 32 + 2x. At what usage do they tie?",
      "result": 8,
      "solution": "The extra fixed fee is 24 and each use saves 3. Divide 24 by 3 to get eight."
    },
    "task": "Find the first nonnegative whole usage where B is strictly cheaper. A costs a + r*n and B costs b + s*n. Assume integer costs, b ≥ a and r > s.",
    "starter": "def switch(a,r,b,s):\n    pass",
    "hint": "Divide the fixed cost gap by the per-use saving using floor division, then advance one whole step.",
    "answer": "def switch(a,r,b,s):\n    return (b-a)//(r-s)+1",
    "tests": "switch(8,5,32,2) == 9\nswitch(10,3,30,1) == 11\nswitch(0,5,7,2) == 3\nswitch(4,3,4,1) == 1",
    "question": "Why does rounding the intersection upward sometimes give the wrong answer?",
    "options": [
      "An integer tie is not strictly cheaper",
      "Usage can never be zero",
      "The lines must be parallel"
    ],
    "why": "At an exact whole-number intersection both costs match. One additional use is required.",
    "stretch": "Add a free allowance for the first five uses. Sketch the resulting pieces and verify your answer by enumerating integer usage."
  },
  {
    "id": "ma-09",
    "title": "Vectors and distance",
    "goal": "Represent movement by components",
    "lab": "vector",
    "intro": "A point describes a location. A vector describes a displacement, such as three units east and four north. Add vectors by adding corresponding components. The straight-line length follows from a right triangle whose squared hypotenuse equals the sum of squared legs.",
    "example": "from math import hypot\na,b = (1,2),(4,6)\ndx,dy = b[0]-a[0],b[1]-a[1]\nprint(dx,dy,hypot(dx,dy))",
    "trace": "Moving from a to b needs a change of 3 horizontally and 4 vertically. Squaring and adding gives 25. The square root gives distance 5, shorter than walking the two legs separately.",
    "practice": {
      "prompt": "How long is a vector with components −5 and 12?",
      "result": 13,
      "solution": "Square each component. The sum is 25 + 144 = 169 and its square root is 13."
    },
    "task": "Return Euclidean distance between two points supplied as pairs.",
    "starter": "def distance(a,b):\n    pass",
    "hint": "Subtract matching coordinates and square the differences. Raise their sum to the power 0.5.",
    "answer": "def distance(a,b):\n    return ((a[0]-b[0])**2+(a[1]-b[1])**2)**0.5",
    "tests": "abs(distance((1,2),(4,6)) - (5.0)) < 1e-6\nabs(distance((0,0),(-5,12)) - (13.0)) < 1e-6\nabs(distance((3,1),(3,1)) - (0.0)) < 1e-6",
    "question": "What changes when you reverse a nonzero displacement?",
    "options": [
      "Direction",
      "Length",
      "Number of dimensions"
    ],
    "why": "Negating each component reverses direction and preserves squared length.",
    "stretch": "Compare Euclidean distance and city-block distance for a diagonal trip. When are they equal?"
  },
  {
    "id": "ma-10",
    "title": "Dot products and angles",
    "goal": "Measure agreement between two directions",
    "lab": "vector",
    "intro": "The dot product pairs corresponding components, multiplies each pair and adds the results. It also equals the product of the two lengths times the cosine of their angle. For nonzero vectors a positive dot means an acute angle or the same direction. A negative one indicates opposing components dominate.",
    "example": "a = [2,1]\nfor b in ([2,1],[-1,2],[-2,-1]):\n    print(sum(x*y for x,y in zip(a,b)))",
    "trace": "The first result is 5, the squared length of a. The second is −2 + 2 = 0, signaling perpendicular directions. The third is −5. Divide by both lengths to remove scale when comparing nonzero vectors.",
    "practice": {
      "prompt": "Compute the dot product of (3, −2) and (4, 5).",
      "result": 2,
      "solution": "Multiply aligned entries and add 3 × 4 + (−2) × 5 = 12 − 10."
    },
    "task": "Return the dot product for equal-length lists.",
    "starter": "def dot(a,b):\n    pass",
    "hint": "Use zip to pair entries before multiplying. Sum the resulting products.",
    "answer": "def dot(a,b):\n    return sum(x*y for x,y in zip(a,b))",
    "tests": "dot([3,-2],[4,5]) == 2\ndot([1,0],[0,2]) == 0\ndot([1,2,3],[1,1,1]) == 6",
    "question": "For two nonzero perpendicular vectors, what is the dot product?",
    "options": [
      "Zero",
      "One",
      "Always negative"
    ],
    "why": "The cosine of a right angle is zero.",
    "stretch": "Build cosine similarity from this dot product and two lengths. Decide how to handle a zero vector."
  },
  {
    "id": "ma-11",
    "title": "Matrices as transformations",
    "goal": "Apply a grid of weights to an input",
    "lab": "matrix",
    "intro": "A matrix is a rectangular array. Its shape is rows by columns. Multiplying a matrix by a vector takes one dot product per row. Each row describes how to make one output component from all input components. Two columns therefore require two inputs.",
    "example": "A = [[2,1],[0,3]]\nx = [4,2]\nprint([sum(a*b for a,b in zip(row,x)) for row in A])",
    "trace": "The first row gives 2 × 4 + 1 × 2 = 10. The second gives 0 × 4 + 3 × 2 = 6. A useful alternate view is to take four copies of the first column and two of the second, then add.",
    "practice": {
      "prompt": "For rows (3, 2) and (1, 4), what is the first output on input (2, 5)?",
      "result": 16,
      "solution": "Only the first row is needed. Multiply 3 by 2 and 2 by 5, then add 6 and 10."
    },
    "task": "Apply a rectangular matrix to a vector of matching length. Return one number per row.",
    "starter": "def apply(A,x):\n    pass",
    "hint": "For each row compute a dot product with x. Collect each scalar into a list.",
    "answer": "def apply(A,x):\n    return [sum(a*b for a,b in zip(row,x)) for row in A]",
    "tests": "apply([[2,1],[0,3]],[4,2]) == [10,6]\napply([[1,2,3]],[3,2,1]) == [10]\napply([[0],[2]],[4]) == [0,8]",
    "question": "A 3 by 2 matrix applied to a two-component vector produces how many outputs?",
    "options": [
      "3",
      "2",
      "6"
    ],
    "why": "Each of three rows contributes one scalar.",
    "stretch": "Apply a matrix to (1, 0) and (0, 1). Explain how the results reveal the two columns."
  },
  {
    "id": "ma-12",
    "title": "Matrix multiplication",
    "goal": "Compose two transformations",
    "intro": "Applying B and then A gives the product AB on column vectors. Each entry in AB is a dot product of a row from A with a column from B. Inner dimensions must agree. The outer dimensions give the result shape.",
    "example": "A = [[1,2],[0,1]]\nB = [[2,0],[0,3]]\nfor row in A:\n    print([sum(x*y for x,y in zip(row,col)) for col in zip(*B)])",
    "trace": "The upper right entry uses (1, 2) and (0, 3), giving 6. The first row of AB is (2, 6). Reversing the order gives a first row of (2, 4), because scaling after a shear changes its effect.",
    "practice": {
      "prompt": "Multiply row (2, 3, 1) by column (4, 0, 5). What entry results?",
      "result": 13,
      "solution": "Add 2 × 4, 3 × 0 and 1 × 5 to obtain 13."
    },
    "task": "Implement matrix multiplication for compatible nonempty rectangular matrices.",
    "starter": "def multiply(A,B):\n    pass",
    "hint": "Build columns once with list(zip(*B)). For each row, produce one result per column.",
    "answer": "def multiply(A,B):\n    columns = list(zip(*B))\n    return [[sum(x*y for x,y in zip(row,col)) for col in columns] for row in A]",
    "tests": "multiply([[1,2]],[[3],[4]]) == [[11]]\nmultiply([[1,0],[0,1]],[[2],[5]]) == [[2],[5]]\nmultiply([[2],[3]],[[1,2]]) == [[2,4],[3,6]]",
    "question": "What shape results from (2 by 3) times (3 by 4)?",
    "options": [
      "2 by 4",
      "3 by 3",
      "4 by 2"
    ],
    "why": "The common inner dimension is summed over and the outer dimensions remain.",
    "stretch": "Create two square matrices that commute. Change one entry and check whether they still commute."
  },
  {
    "id": "ma-13",
    "title": "Determinants and rank",
    "goal": "Detect when a plane collapses",
    "lab": "matrix",
    "intro": "A two by two matrix with rows (a,b) and (c,d) has determinant ad − bc. Its absolute value scales area. Its sign tracks orientation when nonzero. A zero determinant means the column directions fail to span the plane. Rank counts the number of independent output directions.",
    "example": "for a,b,c,d in [(2,0,0,3),(0,1,1,0),(1,2,2,4)]:\n    print(a*d-b*c)",
    "trace": "Scaling the axes by two and three multiplies area by six. Swapping the axes flips orientation. In the last case the second column is twice the first, so every result lies on one line.",
    "practice": {
      "prompt": "Find the determinant for rows (3, 2) and (5, 4).",
      "result": 2,
      "solution": "The main product is 12 and the other diagonal product is 10. Subtract to get 2."
    },
    "task": "Return the rank of a two by two integer matrix. Distinguish the zero matrix from a nonzero singular matrix.",
    "starter": "def rank(a,b,c,d):\n    pass",
    "hint": "If the determinant is nonzero the rank is two. Otherwise check whether any entry is nonzero.",
    "answer": "def rank(a,b,c,d):\n    if a*d != b*c:\n        return 2\n    return int(any([a,b,c,d]))",
    "tests": "rank(1,2,2,4) == 1\nrank(0,0,0,0) == 0\nrank(0,1,1,0) == 2",
    "question": "What does a determinant of −3 mean for area?",
    "options": [
      "It triples and orientation reverses",
      "Area becomes negative",
      "The plane collapses"
    ],
    "why": "The magnitude gives the factor while the sign records orientation.",
    "stretch": "Draw the image of a unit square using the column vectors as edges. Check its area against the determinant."
  },
  {
    "id": "ma-14",
    "title": "Linear systems",
    "goal": "Find the intersection of two constraints",
    "lab": "line",
    "intro": "Solving two equations means finding one point satisfying both. To remove y from ax + by = u and cx + dy = v, multiply the first equation by d and the second by b, then subtract. This gives (ad − bc)x = du − bv. A zero determinant prevents a unique solution.",
    "example": "a,b,u = 2,1,7\nc,d,v = 1,-1,2\ndet = a*d-b*c\nprint((u*d-b*v)/det,(a*v-u*c)/det)",
    "trace": "The equations are 2x + y = 7 and x − y = 2. Adding them gives 3x = 9. With x = 3 the second gives y = 1. Verify both before accepting the intersection.",
    "practice": {
      "prompt": "Given x + y = 10 and x − y = 4, what is x?",
      "result": 7,
      "solution": "Add the equations to cancel y. Divide 14 by 2."
    },
    "task": "Return the pair (x,y) for rows (a,b,u) and (c,d,v). Return None without a unique solution. Use integer coefficients in the exercise.",
    "starter": "def intersection(first,second):\n    pass",
    "hint": "Unpack the two rows and check the determinant first. Derive y by eliminating x.",
    "answer": "def intersection(first,second):\n    a,b,u = first\n    c,d,v = second\n    det = a*d-b*c\n    if det == 0:\n        return None\n    return (u*d-b*v)/det,(a*v-u*c)/det",
    "tests": "intersection((2,1,7),(1,-1,2)) == (3,1)\nintersection((1,1,10),(1,-1,4)) == (7,3)\nintersection((1,2,3),(2,4,6)) == None",
    "question": "What can two distinct parallel lines have in common?",
    "options": [
      "No points",
      "One point",
      "Every point"
    ],
    "why": "Equal slopes with different intercepts never meet.",
    "stretch": "Compare two identical equations with two inconsistent parallel equations. Both produce zero determinants. How can you tell them apart?"
  },
  {
    "id": "ma-15",
    "title": "Eigenvectors and repeated transforms",
    "goal": "Identify a direction that stays on its line",
    "lab": "matrix",
    "intro": "For a square matrix A, an eigenvector is a nonzero vector v such that Av equals λv for a scalar λ. The eigenvalue λ says how the direction scales. Negative values reverse orientation. Repeating the transformation k times multiplies that component by λ raised to k.",
    "example": "x,y = 1,1\nfor step in range(4):\n    print(x,y)\n    x,y = 3*x,y",
    "trace": "The horizontal direction has eigenvalue 3 and the vertical one has eigenvalue 1. The initial diagonal is not an eigenvector. Its horizontal component grows from 1 to 27 while the vertical component stays 1.",
    "practice": {
      "prompt": "An eigenvector has eigenvalue −2. What scalar multiplies it after three applications?",
      "result": -8,
      "solution": "Multiply −2 by itself three times. The odd number of sign reversals leaves a negative multiplier."
    },
    "task": "For a two by two diagonal matrix with diagonal a,b return the transformed pair after n nonnegative steps.",
    "starter": "def repeat(a,b,x,y,n):\n    pass",
    "hint": "Each axis has its own repeated scale. Use the exponent n for both.",
    "answer": "def repeat(a,b,x,y,n):\n    return x*a**n,y*b**n",
    "tests": "repeat(3,1,1,1,3) == (27,1)\nrepeat(-2,2,1,0,3) == (-8,0)\nrepeat(2,4,3,5,0) == (3,5)",
    "question": "Why exclude the zero vector from eigenvectors?",
    "options": [
      "It satisfies the equation for every scalar",
      "Its length is one",
      "It always changes direction"
    ],
    "why": "Multiplying zero by any linear map or scalar returns zero, giving no information.",
    "stretch": "Normalize after every iteration. Predict what happens with equal-magnitude eigenvalues of opposite sign."
  },
  {
    "id": "ma-16",
    "title": "Project · Nearest point on a line",
    "goal": "Find a best approximation by projection",
    "lab": "vector",
    "intro": "Represent a point v by a multiple t of a nonzero direction u. At the nearest point the residual v − tu is perpendicular to u. Taking a dot product gives v·u − t(u·u) = 0. Solve this for t to get the projection coefficient. The projected point itself is tu.",
    "example": "v,u = [3,1],[1,1]\nt = sum(a*b for a,b in zip(v,u))/sum(x*x for x in u)\nprint(t,[t*x for x in u])",
    "trace": "The numerator is four and the denominator is two. The nearest point is (2, 2). The error vector (1, −1) has dot product zero with (1, 1), which checks the result independently.",
    "practice": {
      "prompt": "Project (6, 2) onto direction (2, 0). What is the scalar coefficient t?",
      "result": 3,
      "solution": "The dot product is 12 and the squared direction length is 4. Divide to get 3. The actual projected point is (6, 0)."
    },
    "task": "Return the projected vector for two equal-length lists. Return None for zero direction. Handle negative coefficients.",
    "starter": "def project(v,u):\n    pass",
    "hint": "Check the squared direction length before dividing. Scale each component of u by the resulting coefficient.",
    "answer": "def project(v,u):\n    den = sum(x*x for x in u)\n    if not den:\n        return None\n    t = sum(a*b for a,b in zip(v,u))/den\n    return [t*x for x in u]",
    "tests": "project([3,1],[1,1]) == [2,2]\nproject([-2,5],[1,0]) == [-2,0]\nproject([3,4],[0,0]) == None\nproject([1,2,3],[0,0,1]) == [0,0,3]",
    "question": "If the direction vector doubles, what happens to the projected point?",
    "options": [
      "It stays put",
      "It doubles",
      "It vanishes"
    ],
    "why": "The coefficient halves while the direction doubles. Their product is unchanged.",
    "stretch": "Write a check that the residual is perpendicular within a small tolerance. Use three-dimensional test cases."
  },
  {
    "id": "ma-17",
    "title": "Probability and complements",
    "goal": "Choose the right sample space",
    "lab": "fraction",
    "intro": "A sample space lists possible outcomes. An event is a subset. For equally likely outcomes divide the favorable count by the total. A probability lies between zero and one. The complement contains every outcome where the event does not occur.",
    "example": "faces = range(1,7)\nwins = [x for x in faces if x >= 5]\nprint(wins, len(wins)/len(faces))",
    "trace": "A fair die has six equally likely faces. Two meet the threshold, so success has probability one third. The other four form the complement. This counting rule requires equal likelihood.",
    "practice": {
      "prompt": "A fair eight-sided die is labeled 1 through 8. What fraction of rolls exceed 6? Enter a decimal.",
      "result": 0.25,
      "solution": "Two faces out of eight qualify. Divide 2 by 8."
    },
    "task": "Return the probability of a roll strictly above integer k on a fair n-sided die labeled 1 through n.",
    "starter": "def above(n,k):\n    pass",
    "hint": "Clamp the number of winning faces to the interval from zero through n before dividing.",
    "answer": "def above(n,k):\n    return max(0,min(n,n-k))/n",
    "tests": "abs(above(8,6) - (0.25)) < 1e-6\nabs(above(6,7) - (0.0)) < 1e-6\nabs(above(4,-2) - (1.0)) < 1e-6",
    "question": "What is the complement of at least one success?",
    "options": [
      "No successes",
      "Exactly one success",
      "Every trial succeeds"
    ],
    "why": "Zero is the only count outside the range of one or more.",
    "stretch": "List the 36 equally likely outcomes for two fair dice. Explain why their sums are not equally likely."
  },
  {
    "id": "ma-18",
    "title": "Conditional probability",
    "goal": "Update the denominator when given evidence",
    "lab": "fraction",
    "intro": "A condition narrows the population under consideration. P(A given B) divides the count satisfying both A and B by the count satisfying B, provided that B occurs. Independence means that learning B leaves the probability of A unchanged.",
    "example": "rows = [(\"mobile\",1),(\"mobile\",0),(\"desktop\",1)]\ngroup = [ok for device,ok in rows if device==\"mobile\"]\nprint(sum(group)/len(group))",
    "trace": "Two of three visits succeed overall. Among mobile visits only one of two succeeds. Reversing the condition asks a different question, even when the two numerical answers happen to match.",
    "practice": {
      "prompt": "Among 40 returning visitors, 10 buy something. What is the probability of purchase given a returning visitor?",
      "result": 0.25,
      "solution": "Restrict attention to the 40 returners. Ten divided by forty is one quarter."
    },
    "task": "Return the fraction of successes among matching labels for rows of (label,0 or 1). Return None for an absent group.",
    "starter": "def conditional(rows,label):\n    pass",
    "hint": "Keep outcomes only from the target label. Check for an empty selection before averaging.",
    "answer": "def conditional(rows,label):\n    group = [v for k,v in rows if k == label]\n    return sum(group)/len(group) if group else None",
    "tests": "abs(conditional([(\"a\",1),(\"a\",0),(\"b\",1)],\"a\") - (0.5)) < 1e-6\nconditional([],\"a\") == None\nabs(conditional([(\"x\",0)],\"x\") - (0.0)) < 1e-6",
    "question": "What if the conditioning event has probability zero in this finite model?",
    "options": [
      "The ratio is undefined",
      "The answer must be zero",
      "The answer must be one"
    ],
    "why": "There are no qualifying cases to divide by.",
    "stretch": "Build a two-way table in which P(A given B) and P(B given A) differ. Identify both denominators."
  },
  {
    "id": "ma-19",
    "title": "Bayes’ rule",
    "goal": "Estimate the reliability of an alert",
    "intro": "Suppose a detector flags some defective items and some good items. The fraction of flagged items that are defective depends on the original defect rate. Multiply the defect fraction by the detection rate for true alerts. Multiply the remaining fraction by the false alert rate for false alerts.",
    "example": "bad,good = 10,990\ntrue = bad * 0.9\nfalse = good * 0.1\nprint(true,false,true/(true+false))",
    "trace": "Among 1,000 items, nine true alerts compete with 99 false ones. Only 9 of 108 alerts correspond to defects. A high detection probability among defective items can coexist with a low defect probability among alerts.",
    "practice": {
      "prompt": "A filter flags 16 relevant and 24 irrelevant messages. What fraction of flagged messages is relevant?",
      "result": 0.4,
      "solution": "Use 16 divided by all 40 flags. This is the probability of relevance conditioned on a flag."
    },
    "task": "Return the probability of a defect given an alert using prior defect probability, detection rate and false alert rate. Return None if alerts never occur.",
    "starter": "def posterior(prior,detect,false_rate):\n    pass",
    "hint": "Use two weighted paths to reach an alert. The true path is the numerator and both together form the denominator.",
    "answer": "def posterior(prior,detect,false_rate):\n    good = prior * detect\n    total = good + (1-prior)*false_rate\n    return good/total if total else None",
    "tests": "abs(posterior(0.5,0.8,0.2) - (0.8)) < 1e-6\nabs(posterior(0.2,1,0.25) - (0.5)) < 1e-6\nposterior(0.3,0,0) == None",
    "question": "Which population is the denominator for precision?",
    "options": [
      "All flagged items",
      "All defective items",
      "All items"
    ],
    "why": "Precision measures how trustworthy a positive flag is.",
    "stretch": "Keep detection and false alert rates fixed while changing the prior from one percent to fifty percent. Explain the difference.",
    "lab": "bayes"
  },
  {
    "id": "ma-20",
    "title": "Random variables and expectation",
    "goal": "Compute a probability-weighted average",
    "intro": "A random variable assigns a numerical value to each outcome. Its expectation is the sum of each value times its probability. Imagine repeating a process many times. Common outcomes contribute more to its long-run average than rare outcomes.",
    "example": "outcomes = [(0,0.7),(10,0.3)]\nprint(sum(x*p for x,p in outcomes))",
    "trace": "Seven tenths of trials contribute zero and three tenths contribute ten. The average is three even though no individual trial returns three. The probabilities must be nonnegative and sum to one.",
    "practice": {
      "prompt": "A job takes 2 ms with probability 0.75 and 10 ms otherwise. What is its expected duration in ms?",
      "result": 4,
      "solution": "Multiply 2 by 0.75 and 10 by 0.25. Add 1.5 and 2.5."
    },
    "task": "Compute an expected value from valid pairs of value and probability.",
    "starter": "def expected(rows):\n    pass",
    "hint": "Multiply each outcome by its own probability and sum across pairs.",
    "answer": "def expected(rows):\n    return sum(x*p for x,p in rows)",
    "tests": "abs(expected([(2,0.75),(10,0.25)]) - (4.0)) < 1e-6\nabs(expected([(-1,0.5),(1,0.5)]) - (0.0)) < 1e-6\nabs(expected([(7,1)]) - (7.0)) < 1e-6",
    "question": "Must the expectation be a possible individual outcome?",
    "options": [
      "No",
      "Always",
      "Only for two outcomes"
    ],
    "why": "Weighted averaging can land between all the possible values.",
    "stretch": "Construct two different duration distributions with mean 10 ms. Which one would you prefer for interactive use?"
  },
  {
    "id": "ma-21",
    "title": "Variance and standard deviation",
    "goal": "Measure spread around a mean",
    "intro": "The arithmetic mean is the sum divided by the count. Deviations from it sum to zero so averaging signed deviations hides spread. Square each deviation first. Their average is population variance. Its square root is standard deviation in the original units.",
    "example": "xs = [2,4,6]\nmean = sum(xs)/len(xs)\nsq = [(x-mean)**2 for x in xs]\nprint(mean,sq,sum(sq)/len(xs))",
    "trace": "The mean is four. Deviations are −2, 0 and 2. Their squares sum to eight, so population variance is 8/3. Estimating population variance from an independent sample often uses n−1 instead. State the convention before comparing numbers.",
    "practice": {
      "prompt": "What is the population variance of 2 and 8?",
      "result": 9,
      "solution": "Mean five gives deviations −3 and 3. Both squares are nine, so their average is nine."
    },
    "task": "Return population variance for a nonempty list.",
    "starter": "def variance(xs):\n    pass",
    "hint": "First compute the mean. Square every deviation separately before averaging them.",
    "answer": "def variance(xs):\n    mean = sum(xs)/len(xs)\n    return sum((x-mean)**2 for x in xs)/len(xs)",
    "tests": "abs(variance([2,8]) - (9.0)) < 1e-6\nabs(variance([3]) - (0.0)) < 1e-6\nabs(variance([1,1,3,3]) - (1.0)) < 1e-6",
    "question": "What happens to variance if every observation increases by five?",
    "options": [
      "It stays the same",
      "It rises by five",
      "It doubles"
    ],
    "why": "The mean rises by five too, so all deviations are unchanged.",
    "stretch": "Double each observation instead. Derive why the variance becomes four times as large."
  },
  {
    "id": "ma-22",
    "title": "Binomial trials",
    "goal": "Compute a probability of exactly k successes",
    "intro": "For n independent trials each with success probability p, one fixed sequence of k successes has probability p raised to k times (1−p) raised to n−k. Multiply by the number of positions for those successes. This gives the binomial distribution.",
    "example": "from math import comb\nfor k in range(4):\n    print(k,comb(3,k)*0.5**3)",
    "trace": "Three fair flips have eight equally likely sequences. The counts by number of heads are 1, 3, 3 and 1. Adding the probabilities gives one, which provides a useful check.",
    "practice": {
      "prompt": "What is the probability of exactly two heads in three independent fair flips?",
      "result": 0.375,
      "solution": "Choose the position of the one tail in three ways. Each sequence has probability one eighth."
    },
    "task": "Return the probability of exactly k successes for valid n and p. Return zero for k outside 0 through n.",
    "starter": "def binomial(n,k,p):\n    pass",
    "hint": "Use math.comb(n,k) for the number of placements. Handle impossible k before exponentiation.",
    "answer": "def binomial(n,k,p):\n    from math import comb\n    if not 0 <= k <= n:\n        return 0\n    return comb(n,k)*p**k*(1-p)**(n-k)",
    "tests": "abs(binomial(3,2,0.5) - (0.375)) < 1e-6\nabs(binomial(2,2,0.2) - (0.04)) < 1e-6\nabs(binomial(4,5,0.5) - (0.0)) < 1e-6\nabs(binomial(0,0,0.5) - (1.0)) < 1e-6",
    "question": "Which assumption can fail when drawing cards without replacement?",
    "options": [
      "A constant success probability",
      "A finite number of draws",
      "The ability to count successes"
    ],
    "why": "Removing a card changes the composition of the deck.",
    "stretch": "Compare the probability of at least one success by summing positive counts and by subtracting the probability of zero."
  },
  {
    "id": "ma-23",
    "title": "Sampling uncertainty",
    "goal": "Estimate the standard error of an average",
    "intro": "Different random samples produce different averages. If observations are independent with common variance σ², the sum of n has variance nσ². Dividing by n to form a mean divides variance by n². The standard deviation of the mean is therefore σ divided by the square root of n.",
    "example": "from math import sqrt\nfor n in (1,4,16,64):\n    print(n,12/sqrt(n))",
    "trace": "An underlying standard deviation of 12 gives standard errors 12, 6, 3 and 1.5. Four times the observations halve this uncertainty. More observations collected with the same biased procedure can still miss the target.",
    "practice": {
      "prompt": "With population standard deviation 20 and 25 independent observations, what is the standard error of their mean?",
      "result": 4,
      "solution": "Divide 20 by the square root of 25. That root is five."
    },
    "task": "Return the standard error for supplied population standard deviation and positive sample size.",
    "starter": "def se(sd,n):\n    pass",
    "hint": "Divide by n raised to the power 0.5. Keep fractional precision.",
    "answer": "def se(sd,n):\n    return sd/n**0.5",
    "tests": "abs(se(20,25) - (4.0)) < 1e-6\nabs(se(5,1) - (5.0)) < 1e-6\nabs(se(0,16) - (0.0)) < 1e-6",
    "question": "What happens to standard error when sample size is multiplied by nine?",
    "options": [
      "It becomes a third",
      "It becomes a ninth",
      "It triples"
    ],
    "why": "The square root of nine is three.",
    "stretch": "Explain why copying each row of a dataset four times does not provide four times the independent information."
  },
  {
    "id": "ma-24",
    "title": "Project · Experiment report",
    "goal": "Quantify a difference in conversion rates",
    "intro": "In a randomized two-group experiment estimate each conversion probability as successes divided by trials. Compare B minus A. With independent groups, estimated variances of the proportions add for a difference. Use p(1−p)/n for each estimated variance. This approximation can be unreliable with sparse counts.",
    "example": "a,b,n = 0.4,0.5,100\nerror = (a*(1-a)/n + b*(1-b)/n)**0.5\nprint(b-a,error)",
    "trace": "The estimated change is 0.10, or ten percentage points. The standard error is 0.07. An approximate interval extending 1.96 standard errors on each side crosses zero, so this sample does not clearly establish a positive effect.",
    "practice": {
      "prompt": "A converts 40 of 100 and B converts 55 of 100. What is B minus A in percentage points?",
      "result": 15,
      "solution": "Subtract the rates 0.55 − 0.40 = 0.15, then multiply by 100."
    },
    "task": "Return a pair of rate difference and estimated standard error, each as a fraction rounded to four decimal places. Both group sizes are positive.",
    "starter": "def report(sa,na,sb,nb):\n    pass",
    "hint": "Use the two observed proportions separately in the variance formula. Take one square root after adding the variance terms.",
    "answer": "def report(sa,na,sb,nb):\n    a,b = sa/na,sb/nb\n    error = (a*(1-a)/na+b*(1-b)/nb)**0.5\n    return round(b-a,4),round(error,4)",
    "tests": "report(40,100,50,100) == (0.1,0.07)\nreport(50,100,50,100) == (0,0.0707)\nreport(50,100,40,100) == (-0.1,0.07)\nreport(20,50,50,100) == (0.1,0.0854)",
    "question": "Which change improves precision under comparable independent sampling?",
    "options": [
      "Larger groups",
      "Duplicating each row",
      "Rounding before computing rates"
    ],
    "why": "More independent observations reduce both variance contributions.",
    "stretch": "Report the interval for the worked example in percentage points and list two sources of bias a larger sample would not fix."
  },
  {
    "id": "ma-25",
    "title": "Limits and nearby values",
    "goal": "Investigate a function near a missing point",
    "lab": "limit",
    "intro": "A limit describes what outputs approach as inputs get close to a target. The function value at that target can be missing. For x different from 2, factor x² − 4 as (x − 2)(x + 2). Dividing by x − 2 leaves x + 2 only where the original denominator is nonzero.",
    "example": "for x in (1.9,1.99,2.01,2.1):\n    print(x,(x*x-4)/(x-2))",
    "trace": "From below and above the results approach four. At two the original expression has zero divided by zero. Algebra establishes the limit here. A finite sample of nearby values alone cannot prove a limit.",
    "practice": {
      "prompt": "As x approaches 3, what does (x² − 9)/(x − 3) approach?",
      "result": 6,
      "solution": "For nearby x other than three, cancel the common factor to get x + 3. Its limit is six."
    },
    "task": "Return the continuous extension of (x² − a²)/(x − a), including at x = a.",
    "starter": "def extend(x,a):\n    pass",
    "hint": "Factor the numerator before evaluating. The simplified expression works even when x equals a.",
    "answer": "def extend(x,a):\n    return x+a",
    "tests": "extend(3,3) == 6\nextend(2,5) == 7\nextend(-2,-2) == -4",
    "question": "Can a limit exist at an undefined point?",
    "options": [
      "Yes",
      "Never",
      "Only at zero"
    ],
    "why": "The definition concerns neighboring inputs.",
    "stretch": "Examine x divided by its absolute value near zero from both sides. Explain why a single limit fails."
  },
  {
    "id": "ma-26",
    "title": "Derivatives and tangent lines",
    "goal": "Approach an instantaneous rate of change",
    "lab": "tangent",
    "intro": "A secant line joins two points of a curve. Its slope is the output change divided by the input step h. The derivative is the limit as h approaches zero when it exists. For f(x) = x² the numerator (x+h)² − x² expands to 2xh + h². Dividing by h leaves 2x + h.",
    "example": "x = 3\nfor h in (1,0.1,0.01,0.001):\n    print(h,((x+h)**2-x**2)/h)",
    "trace": "The slopes approach six. At x = 3 the tangent therefore rises six units per horizontal unit locally. Tiny steps on a computer can lose precision when subtracting nearly equal values.",
    "practice": {
      "prompt": "What is the derivative of x² at x = −4?",
      "result": -8,
      "solution": "The limiting slope is 2x. Substitute −4 to obtain −8."
    },
    "task": "Compute the forward secant slope of x² for nonzero h using the simplified expression.",
    "starter": "def secant(x,h):\n    pass",
    "hint": "Expand (x+h) squared. Remove the old square and divide the remaining terms by h.",
    "answer": "def secant(x,h):\n    return 2*x+h",
    "tests": "abs(secant(3,1) - (7.0)) < 1e-6\nabs(secant(2,0.25) - (4.25)) < 1e-6\nabs(secant(-2,-0.5) - (-4.5)) < 1e-6",
    "question": "At which input does x² have a horizontal tangent?",
    "options": [
      "0",
      "1",
      "−1"
    ],
    "why": "A horizontal tangent has slope zero. Solve 2x = 0.",
    "stretch": "Compare a symmetric secant using x−h and x+h with the forward secant. Simplify both on paper."
  },
  {
    "id": "ma-27",
    "title": "Derivative rules",
    "goal": "Combine slopes through a chain",
    "intro": "For positive integer n the derivative of x to the power n is n times x to the power n−1. A sum differentiates term by term. For a product uv use u′v + uv′. A composition needs the chain rule, multiplying the outer slope at the inner value by the inner slope.",
    "example": "x = 2\ninside = 3*x+1\nprint(inside**2,2*inside*3)",
    "trace": "For (3x+1)² the inner value at two is seven and the outer slope there is fourteen. The inner function changes three times as fast as x, giving 42. Expanding the square first provides an independent check.",
    "practice": {
      "prompt": "For f(x) = (2x + 1)², what is f′(3)?",
      "result": 28,
      "solution": "Twice the inner value seven gives 14. Multiply by inner slope two for 28."
    },
    "task": "Return the derivative of (a*x+b) squared at x.",
    "starter": "def chain(a,b,x):\n    pass",
    "hint": "Compute the inside first. Multiply the outer derivative evaluated there by the inner slope.",
    "answer": "def chain(a,b,x):\n    return 2*(a*x+b)*a",
    "tests": "chain(2,1,3) == 28\nchain(0,9,1) == 0\nchain(-1,0,3) == 6",
    "question": "What is missing from the incorrect derivative 2(5x+2) of (5x+2)²?",
    "options": [
      "A factor of 5",
      "Another square",
      "A factor of x"
    ],
    "why": "The inner slope is five. The outer slope alone omits it.",
    "stretch": "Differentiate x(x+1)² twice, first by expanding and then by using the product and chain rules."
  },
  {
    "id": "ma-28",
    "title": "Integrals and accumulation",
    "goal": "Estimate total change from small intervals",
    "intro": "An integral adds many small contributions. For a changing rate, multiply the rate on a short interval by its width to estimate accumulated change. Add the rectangles and refine the width. A signed integral counts portions below the horizontal axis negatively.",
    "example": "for n in (2,10,100):\n    h = 2/n\n    print(sum((i*h)*h for i in range(n)))",
    "trace": "For rate f(t) = t from zero to two, left-endpoint sums rise toward two. The exact region is a triangle with base two and height two. Its area is two. The antiderivative t²/2 evaluated at the endpoints agrees.",
    "practice": {
      "prompt": "A rate rises linearly from zero to 8 units per second over 3 seconds. How many units accumulate?",
      "result": 12,
      "solution": "Take half the product of base three and height eight, or multiply the average rate four by three seconds."
    },
    "task": "Approximate the integral of t from zero to end using n equally spaced left rectangles. Assume n is positive.",
    "starter": "def left_sum(end,n):\n    pass",
    "hint": "Use the left positions 0, h, 2h and so on. Each position also needs multiplication by the rectangle width.",
    "answer": "def left_sum(end,n):\n    h = end/n\n    return sum(i*h*h for i in range(n))",
    "tests": "abs(left_sum(2,2) - (1.0)) < 1e-6\nabs(left_sum(2,10) - (1.8)) < 1e-6\nabs(left_sum(4,1) - (0.0)) < 1e-6",
    "question": "For an increasing positive function, what do left rectangles do?",
    "options": [
      "Underestimate the integral",
      "Always overestimate",
      "Always match exactly"
    ],
    "why": "The chosen height is the lowest on each interval.",
    "stretch": "Replace each left endpoint by a midpoint. Explain why the midpoint rule is exact for a straight line."
  },
  {
    "id": "ma-29",
    "title": "Partial derivatives and gradients",
    "goal": "Find a direction of steepest ascent",
    "intro": "A function of several variables has one partial derivative per coordinate. Change one input while keeping the others fixed. Collect the slopes into a vector called the gradient. At a point with nonzero gradient it points along the fastest local increase per unit Euclidean distance.",
    "example": "x,y = 2,-1\nprint(x*x+3*y*y)\nprint(2*x,6*y)",
    "trace": "For f = x² + 3y² differentiate x² while treating the y term as constant. This gives 2x. Reversing the roles gives 6y. At (2, −1) the gradient is (4, −6). A small step in the opposite direction lowers f.",
    "practice": {
      "prompt": "For f = x² + 3y², what is the y partial derivative at (5, 2)?",
      "result": 12,
      "solution": "Differentiate 3y² to get 6y. At y = 2 that equals 12."
    },
    "task": "Return both partial derivatives of x² + 3y² as a pair.",
    "starter": "def gradient(x,y):\n    pass",
    "hint": "Differentiate one coordinate at a time. Return the x component before the y component.",
    "answer": "def gradient(x,y):\n    return 2*x,6*y",
    "tests": "gradient(2,-1) == (4,-6)\ngradient(0,0) == (0,0)\ngradient(-3,2) == (-6,12)",
    "question": "What does a zero gradient guarantee at an interior differentiable point?",
    "options": [
      "All first partials vanish",
      "A strict minimum",
      "A strict maximum"
    ],
    "why": "A stationary point can also be a saddle. Check the surrounding values.",
    "stretch": "Evaluate x² − y² along each axis near zero. Explain the different signs despite the zero gradient."
  },
  {
    "id": "ma-30",
    "title": "Gradient descent",
    "goal": "Tune the size of each update",
    "lab": "descent",
    "intro": "To minimize a smooth loss, subtract a positive learning rate times the current gradient. For L(w) = (w−3)², the derivative is 2(w−3). After one update the distance with sign from the optimum is multiplied by 1−2η, where η is the learning rate.",
    "example": "w,rate = 0,0.25\nfor _ in range(4):\n    w -= rate*2*(w-3)\n    print(w,(w-3)**2)",
    "trace": "The first update goes from zero to 1.5. The next reaches 2.25. Each step halves the distance and quarters the squared loss. At rate one the error changes sign without shrinking. Larger rates diverge for this particular loss.",
    "practice": {
      "prompt": "Starting at w = 1 with rate 0.25, what is w after one update toward 3?",
      "result": 2,
      "solution": "The gradient is 2(1−3) = −4. Subtract one quarter of −4 to move from one to two."
    },
    "task": "Repeat gradient descent on (w−3)² for n steps. Return the final weight.",
    "starter": "def descend(w,rate,n):\n    pass",
    "hint": "Recompute the gradient from the current weight at every step. The learning rate multiplies the gradient.",
    "answer": "def descend(w,rate,n):\n    for _ in range(n):\n        w -= rate*2*(w-3)\n    return w",
    "tests": "abs(descend(0,0.25,2) - (2.25)) < 1e-6\nabs(descend(8,0.5,1) - (3.0)) < 1e-6\nabs(descend(0,1,2) - (0.0)) < 1e-6\nabs(descend(5,0.1,0) - (5.0)) < 1e-6",
    "question": "Starting at w = 0, which constant learning rate reaches the minimum of (w − 3)² in one gradient descent step?",
    "options": [
      "0.5",
      "1",
      "0"
    ],
    "why": "At one half the error multiplier 1−2η becomes zero.",
    "stretch": "Change the curvature by multiplying the loss by five. Derive a new stable range of learning rates."
  },
  {
    "id": "ma-31",
    "title": "Least squares",
    "goal": "Derive a gradient from residuals",
    "lab": "line",
    "intro": "A line predicts y using wx + b. Its residual here is prediction minus observed value. Squaring makes opposite errors contribute positively. Average the squares for mean squared error. Differentiating each square by the chain rule gives 2 times the residual times x for the slope and 2 times the residual for the intercept.",
    "example": "data = [(1,3),(2,5)]\nw,b = 1,1\nerrors = [w*x+b-y for x,y in data]\nprint(errors,sum(e*e for e in errors)/len(data))",
    "trace": "Predictions two and three miss by −1 and −2. The mean squared error is (1+4)/2 = 2.5. The slope derivative averages −2 and −8 to obtain −5. The intercept derivative averages −2 and −4 to obtain −3.",
    "practice": {
      "prompt": "For residuals −2, 0 and 4, what is the sum of squared errors?",
      "result": 20,
      "solution": "Square before adding. Four plus zero plus sixteen equals twenty. The mean would divide by three."
    },
    "task": "Return the mean squared error gradients (dw, db) for a nonempty list of (x,y) observations.",
    "starter": "def grad(data,w,b):\n    pass",
    "hint": "Use two accumulators. Only the slope component receives an extra factor of x.",
    "answer": "def grad(data,w,b):\n    dw = db = 0\n    for x,y in data:\n        error = w*x+b-y\n        dw += 2*error*x\n        db += 2*error\n    return dw/len(data),db/len(data)",
    "tests": "grad([(1,3),(2,5)],1,1) == (-5,-3)\ngrad([(0,2)],3,1) == (0,-2)\ngrad([(1,3),(2,5)],2,1) == (0,0)",
    "question": "Why does the slope gradient include x?",
    "options": [
      "The prediction changes by x per unit of w",
      "The intercept always equals x",
      "Squaring removes the input"
    ],
    "why": "Holding b fixed, differentiating wx+b with respect to w gives x.",
    "stretch": "Compare the analytical slope gradient with a central difference of the mean squared loss. Try several step sizes."
  },
  {
    "id": "ma-32",
    "title": "Capstone · Fit a line from scratch",
    "goal": "Train and validate a two-parameter model",
    "lab": "fit",
    "intro": "Combine a linear model, a loss and an update rule. Start with zero weight and bias. At each step predict all training outputs using the same old parameters. Average the two gradient components separately, then update both. Keep evaluation points outside training to measure how the resulting line behaves on new inputs.",
    "example": "data = [(-1,-1),(1,5)]\nw = b = 0\nfor step in range(3):\n    e = [w*x+b-y for x,y in data]\n    dw = -e[0]+e[1]\n    db = sum(e)\n    w,b = w-0.25*dw,b-0.25*db\n    print(w,b)",
    "trace": "At zero the errors are 1 and −5. Because 2/n equals one, the gradients are −6 and −4. The first step gives (1.5, 1). Repeating approaches (3, 2), the line through both points. The convenient symmetry here does not hold for arbitrary datasets.",
    "practice": {
      "prompt": "For the fitted line y = 3x + 2, what prediction should a held-out input x = 4 receive?",
      "result": 14,
      "solution": "Evaluate the fitted rule at the new point. Three times four plus two yields fourteen."
    },
    "task": "Implement full-batch descent from w = b = 0 for a nonempty list of pairs. Return (w,b) after n steps rounded to six decimal places. Use gradients of mean squared error and update both together.",
    "starter": "def fit(data,rate,n):\n    pass",
    "hint": "Reset both gradient sums at the start of each step. Keep w and b fixed inside the data loop. Round only at the end.",
    "answer": "def fit(data,rate,n):\n    w = b = 0.0\n    for _ in range(n):\n        dw = db = 0.0\n        for x,y in data:\n            error = w*x+b-y\n            dw += 2*error*x\n            db += 2*error\n        w -= rate*dw/len(data)\n        b -= rate*db/len(data)\n    return round(w,6),round(b,6)",
    "tests": "fit([(-1,-1),(1,5)],0.25,1) == (1.5,1)\nfit([(-1,-1),(1,5)],0.25,30) == (3,2)\nfit([(1,3),(2,5)],0.1,1) == (1.3,0.8)\nfit([(0,4)],0.25,0) == (0,0)",
    "question": "Why reserve a test set?",
    "options": [
      "To evaluate performance on unseen examples",
      "To force zero training error",
      "To make the gradient larger"
    ],
    "why": "Repeatedly fitting to evaluation points removes their independence as evidence of generalization.",
    "stretch": "Create noisy samples, set aside every fifth point and plot training and held-out errors over time. Explain why a perfect fit to two points says little about noisier data."
  }
];
