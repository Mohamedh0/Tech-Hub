window.PythonLessons = [
  {
    "id": "py-01",
    "title": "First program",
    "goal": "Print a two-line message",
    "intro": "A program is a list of instructions. Python reads this one from top to bottom. A function is a named action. Parentheses call it and the text inside is its argument. Quotes mark the beginning and end of a string, a sequence of characters.",
    "example": "print(\"Ready\")\nprint(2 + 3)\nprint(\"2 + 3\")",
    "lineNotes": [
      "Call print with the string \"Ready\" so it displays the text without quotes.",
      "Evaluate 2 + 3 first, then print the resulting integer 5.",
      "Because quotes surround 2 + 3, Python treats it as literal characters instead of math."
    ],
    "trace": "First you see Ready without quotes. Python calculates the second argument before printing 5. The third line preserves the spaces and plus sign. Delete a closing quote to see a SyntaxError, then put it back.",
    "task": "Make a study badge. Print Python on the first line and the result of 6 times 7 on the second. Match capitalization exactly.",
    "starter": "print(\"Python\")\n# Add the calculation",
    "hint": "Use * for multiplication. Each call ends its own line.",
    "answer": "print(\"Python\")\nprint(6 * 7)",
    "tests": "_output.splitlines() == [\"Python\", \"42\"]\nlen(_output.splitlines()) == 2",
    "question": "What does print(\"3\" + \"4\") display?",
    "options": [
      "34",
      "7",
      "\"34\" with quotes"
    ],
    "why": "The operands are strings. Plus joins them and print omits the surrounding quotes.",
    "stretch": "Print a third line that includes a quotation mark. Try enclosing the whole string in single quotes."
  },
  {
    "id": "py-02",
    "title": "Names and numbers",
    "goal": "Calculate a changing balance",
    "intro": "A name lets later instructions reuse a value. The equals sign assigns the value on its right to the name on its left. A whole number is an int. Division with / produces a float, a number that can represent a fractional part approximately.",
    "example": "hours = 2\nminutes = hours * 60\nhours = 3\nprint(minutes, hours)",
    "lineNotes": [
      "Bind the name hours to the integer 2.",
      "Read the current value of hours (2), multiply by 60, and bind minutes to 120.",
      "Rebind hours to 3; minutes keeps 120 because it already stored the earlier result.",
      "Display both values separated by a space: 120 3."
    ],
    "trace": "The first assignment binds hours to 2. Next, minutes receives 120. Reassigning hours leaves minutes at 120 because the multiplication already happened. A misspelled name raises NameError.",
    "task": "Set budget to 150 and spent to 65. Compute left from those names, then split it evenly between two days as daily.",
    "starter": "budget = 150\nspent = 65\n# Compute left and daily",
    "hint": "Compute the difference before dividing. Names are case sensitive.",
    "answer": "budget = 150\nspent = 65\nleft = budget - spent\ndaily = left / 2\nprint(daily)",
    "tests": "left == budget - spent == 85\ndaily == 42.5",
    "question": "After x = 4 and x = x + 1, what is x?",
    "options": [
      "5",
      "4",
      "A circular reference"
    ],
    "why": "The old binding supplies 4 on the right. Assignment then replaces it with 5.",
    "stretch": "Try a budget of 151. Compare / with //, which rounds the quotient down."
  },
  {
    "id": "py-03",
    "title": "Strings and conversion",
    "goal": "Clean a form response",
    "intro": "Text from a form or input() arrives as a string. A method is an action accessed through a value using a dot. strip removes surrounding whitespace. int converts valid whole-number text. An f-string inserts the values of expressions enclosed in braces.",
    "example": "raw = \"  08 \"\ncount = int(raw.strip())\nprint(f\"Next ticket: {count + 1:03d}\")",
    "lineNotes": [
      "Store a messy string with leading and trailing spaces.",
      "Remove outer whitespace with strip(), then convert \"08\" into the integer 8.",
      "Format count + 1 (9) as a three-digit zero-padded integer inside an f-string."
    ],
    "trace": "The cleaned text is 08, then the number is 8. Adding one gives 9. The format 03d pads an integer to three digits. Try replacing 08 with eight to trigger ValueError. The lab uses sample input values so runs are repeatable.",
    "task": "Clean the supplied name, convert the supplied minutes to an integer and store the message Ada studied 45 min in summary.",
    "starter": "name = \" Ada \"\nminutes = \"045\"\n# Create summary",
    "hint": "Place name.strip() inside the first pair of braces.",
    "answer": "name = \" Ada \"\nminutes = \"045\"\nsummary = f\"{name.strip()} studied {int(minutes)} min\"\nprint(summary)",
    "tests": "summary == \"Ada studied 45 min\"\nisinstance(summary, str)",
    "question": "Which conversion works directly?",
    "options": [
      "int(\"12\")",
      "int(\"12.5\")",
      "int(\"twelve\")"
    ],
    "why": "int accepts integer syntax in a string. A decimal point requires a different parsing decision.",
    "stretch": "Try a name with two words. Verify that strip preserves the space between them."
  },
  {
    "id": "py-04",
    "title": "Decisions and boundaries",
    "goal": "Classify a score",
    "intro": "A comparison produces a Boolean value, True or False. An if chain chooses the first true condition. A colon begins a block and leading spaces group its lines. Use four spaces per level. Equality uses == while assignment uses =.",
    "example": "score = 80\nif score >= 90:\n    print(\"Excellent\")\nelif score >= 60:\n    print(\"Pass\")\nelse:\n    print(\"Retry\")",
    "lineNotes": [
      "Store the test score 80.",
      "Check whether score is at least 90 (False for 80).",
      "Skipped because the if condition was False.",
      "Check the next threshold: 80 >= 60 is True.",
      "Runs this indented block and prints Pass.",
      "Fallback branch when every earlier condition fails.",
      "Skipped because the elif branch already matched."
    ],
    "trace": "80 misses the first threshold and passes the second. Python skips the remaining branch. Move the 60 test above the 90 test and a score of 95 will never reach Excellent.",
    "task": "For the supplied temperature set mode to cold below 10, mild from 10 through 24, or hot from 25. Try 9, 10, 24 and 25.",
    "starter": "temp = 10\n# Set mode",
    "hint": "Once the first branch fails, the temperature must be at least 10.",
    "answer": "temp = 10\nif temp < 10:\n    mode = \"cold\"\nelif temp < 25:\n    mode = \"mild\"\nelse:\n    mode = \"hot\"\nprint(mode)",
    "tests": "mode == (\"cold\" if temp < 10 else \"mild\" if temp < 25 else \"hot\")\nmode in (\"cold\",\"mild\",\"hot\")",
    "question": "Which test includes 10 but excludes 25?",
    "options": [
      "10 <= x < 25",
      "10 < x <= 25",
      "x < 10 and x >= 25"
    ],
    "why": "Both comparisons in the chain must hold. Equality belongs at the lower boundary.",
    "stretch": "Add an invalid branch for readings outside the range from -80 to 60."
  },
  {
    "id": "py-05",
    "title": "Lists and slices",
    "goal": "Select part of a sequence",
    "intro": "A list stores values in order. Positions start at zero. An index picks one item and a slice picks a range. The stop position is excluded. append changes a list in place and returns None. Use len to count its items.",
    "example": "topics = [\"SQL\", \"Git\", \"Python\"]\ntopics.append(\"Linux\")\nprint(topics[0], topics[-1])\nprint(topics[1:3])",
    "lineNotes": [
      "Create an ordered list of three strings at positions 0, 1 and 2.",
      "Mutate the list in place by adding \"Linux\" at the end (position 3).",
      "Index 0 reads the first item (SQL); index -1 reads the last item (Linux).",
      "Slice from index 1 up to, but not including, index 3: [\"Git\", \"Python\"]."
    ],
    "trace": "The list grows to four items. The first and last are SQL and Linux. The slice copies positions 1 and 2. Index 4 would be outside the list, but a slice can safely extend beyond the end.",
    "task": "Append 50 to scores. Save the last three scores as recent and store their average in mean.",
    "starter": "scores = [10, 20, 30, 40]",
    "hint": "Use [-3:] to take the tail. Divide sum(recent) by len(recent).",
    "answer": "scores = [10, 20, 30, 40]\nscores.append(50)\nrecent = scores[-3:]\nmean = sum(recent) / len(recent)\nprint(mean)",
    "tests": "scores == [10,20,30,40,50]\nrecent == [30,40,50]\nmean == 40",
    "question": "What does [4, 7, 9][1:2] return?",
    "options": [
      "[7]",
      "7",
      "[7, 9]"
    ],
    "why": "A slice returns another list even when it contains one item. Indexing with [1] returns the number.",
    "stretch": "Change one element of recent and inspect scores. Why are the outer lists independent?"
  },
  {
    "id": "py-06",
    "title": "Loops and accumulation",
    "goal": "Count matching events",
    "intro": "A for loop visits each item once. The loop variable receives a new value on every pass. An accumulator keeps a running result. A while loop instead repeats while a condition holds, so something must eventually change that condition.",
    "example": "total = 0\nfor n in range(1, 5):\n    total += n\n    print(n, total)\nwhile total > 0:\n    total -= 5\nprint(total)",
    "lineNotes": [
      "Initialize the running sum before the loop begins.",
      "Visit n = 1, 2, 3 and 4 in order (5 is excluded).",
      "Add the current n into total on each pass.",
      "Show the current item and updated running sum.",
      "Repeat as long as total stays strictly positive.",
      "Subtract 5 each pass so the loop makes progress toward stopping.",
      "Print the final value (0) once the while condition becomes False."
    ],
    "trace": "range stops before 5. The running sums are 1, 3, 6 and 10. The while loop then visits 5 and 0. Initializing total inside the for loop would discard earlier work.",
    "task": "For every nonnegative reading add its value to total and increment count. A zero is a valid reading.",
    "starter": "readings = [3, -1, 0, 8, -2]\ntotal = 0\ncount = 0",
    "hint": "Put both updates inside the same indented condition.",
    "answer": "readings = [3, -1, 0, 8, -2]\ntotal = 0\ncount = 0\nfor value in readings:\n    if value >= 0:\n        total += value\n        count += 1\nprint(total, count)",
    "tests": "total == 11\ncount == 3",
    "question": "How many passes does range(2, 8, 2) produce?",
    "options": [
      "3",
      "4",
      "6"
    ],
    "why": "The step is two. It produces 2, 4 and 6 before the excluded stop.",
    "stretch": "Use enumerate(readings) to print the position of each discarded reading."
  },
  {
    "id": "py-07",
    "title": "Functions and scope",
    "goal": "Write a reusable calculation",
    "intro": "Define a function with def. A parameter is a local name for an input. Calling the function creates a fresh set of local names. return ends the call and sends a value back to the caller. Printing alone leaves the caller with None.",
    "example": "def cost(qty, price=3):\n    subtotal = qty * price\n    return subtotal\n\nbill = cost(4) + cost(2, price=5)\nprint(bill)",
    "lineNotes": [
      "Define cost with required parameter qty and optional parameter price defaulting to 3.",
      "Compute the product inside the function's local scope.",
      "Send subtotal back to the caller and exit the function.",
      "Blank line separates the function definition from the code that calls it.",
      "Call cost(4) using price=3 (12) and cost(2, price=5) (10), then add them.",
      "Display the combined total: 22."
    ],
    "trace": "The first call uses the default price and returns 12. The second overrides price and returns 10. The caller adds them. Reading subtotal outside cost raises NameError because that binding is local.",
    "task": "Implement fare(km, base=5). Charge the base plus 2 per kilometre. Treat negative distances as zero.",
    "starter": "def fare(km, base=5):\n    pass",
    "hint": "max(km, 0) chooses the larger value. Return a number.",
    "answer": "def fare(km, base=5):\n    return base + 2 * max(km, 0)",
    "tests": "fare(3) == 11\nfare(0, 8) == 8\nfare(-3) == 5\nfare(2, base=0) == 4",
    "question": "What does a function return if it reaches the end without return?",
    "options": [
      "None",
      "The last printed value",
      "0"
    ],
    "why": "A side effect like printing can happen without producing a useful return value.",
    "stretch": "Add a per_km parameter and use a keyword argument to give a friend a discount."
  },
  {
    "id": "py-08",
    "title": "Project 1 · Study timer",
    "goal": "Build a weekly progress report",
    "intro": "Start with a list of minutes per session and a daily target. Decide on the output before writing the loop. A tuple groups several values in a fixed order. Python can unpack a pair of returned values into two names.",
    "example": "def totals(values):\n    return sum(values), len(values)\n\nminutes, sessions = totals([15, 25])\nprint(f\"{minutes} min across {sessions} sessions\")",
    "lineNotes": [
      "Define totals taking a sequence of session lengths.",
      "Return a two-item tuple containing the sum and the count.",
      "Blank line separates the function definition from the caller.",
      "Unpack the returned pair (40, 2) into minutes and sessions.",
      "Format both unpacked numbers into a readable summary."
    ],
    "trace": "The call returns (40, 2). Unpacking assigns minutes and sessions in that order. Returning raw numbers keeps the calculation reusable when the wording changes.",
    "task": "Build report(sessions, goal=30). Ignore negative entries. Return a pair containing total valid minutes and the number of sessions meeting the goal. Then print a formatted report for your own week.",
    "starter": "def report(sessions, goal=30):\n    # 1. Start two counters\n    # 2. Visit each session and update them\n    # 3. Return both values after the loop\n    pass",
    "hint": "Skip invalid entries with continue. A session exactly equal to the goal counts. Test an empty week.",
    "answer": "def report(sessions, goal=30):\n    minutes = hits = 0\n    for n in sessions:\n        if n < 0:\n            continue\n        minutes += n\n        if n >= goal:\n            hits += 1\n    return minutes, hits\n\nminutes, hits = report([20, 30, 45])\nprint(f\"{minutes} minutes, {hits} goals met\")",
    "tests": "report([]) == (0,0)\nreport([30,-1,40,5]) == (75,2)\nreport([0,10,11],10) == (21,2)\nreport([-2,0],0) == (0,1)",
    "question": "To process all study sessions before reporting the total, where should the final return go?",
    "options": [
      "After the loop",
      "Inside the first matching branch",
      "Before initialization"
    ],
    "why": "An early return would stop the function before all sessions were processed.",
    "stretch": "Add a longest streak metric. Write down how an invalid day should affect a streak before coding."
  },
  {
    "id": "py-09",
    "title": "Dictionaries and sets",
    "goal": "Count words by key",
    "intro": "A dictionary associates each unique key with a value. Looking up an absent key with square brackets raises KeyError. get lets you supply a fallback. A set keeps only unique elements and supports membership checks without promising a display order.",
    "example": "counts = {}\nfor color in [\"red\", \"blue\", \"red\"]:\n    counts[color] = counts.get(color, 0) + 1\nprint(counts)\nprint(\"red\" in set(counts))",
    "trace": "The first red uses the fallback zero. Blue creates another entry. The next red reads one and writes two. Iterating over a dictionary yields its keys.",
    "task": "Write frequency(text) to count whitespace-separated words ignoring case. Keep punctuation as part of a word.",
    "starter": "def frequency(text):\n    counts = {}\n    # Visit each word\n    return counts",
    "hint": "Use text.lower().split() to collapse runs of spaces and drop empty pieces.",
    "answer": "def frequency(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts",
    "tests": "frequency(\"Hi hi  YOU\") == {\"hi\":2,\"you\":1}\nfrequency(\"\") == {}\nfrequency(\"hi! hi\") == {\"hi!\":1,\"hi\":1}",
    "question": "What does {}.get(\"missing\", 7) do?",
    "options": [
      "Returns 7 without adding a key",
      "Adds a key",
      "Raises KeyError"
    ],
    "why": "get reads a value or supplies a default. Assignment is a separate operation.",
    "stretch": "Return a set of words appearing more than once. Compare the size with len(counts)."
  },
  {
    "id": "py-10",
    "title": "Comprehensions and ordering",
    "goal": "Transform a collection",
    "intro": "A list comprehension describes what to produce, where values come from and optionally which ones to keep. Read it as a loop. sorted builds a fresh list. A key function supplies a comparison value for each element.",
    "example": "words = [\"sun\", \"\", \"planet\", \"a\"]\nlengths = [len(w) for w in words if w]\nprint(lengths)\nprint(sorted(words, key=len))",
    "trace": "An empty string acts like False in a condition. The comprehension skips it, producing 3, 6 and 1. Sorting the original words by length still includes the empty string. Equal keys keep their input order.",
    "task": "Write leaderboard(scores) to return the three largest nonnegative scores, descending. Preserve duplicates and leave the input unchanged.",
    "starter": "def leaderboard(scores):\n    pass",
    "hint": "Filter first. Use sorted(..., reverse=True), then take [:3].",
    "answer": "def leaderboard(scores):\n    valid = [s for s in scores if s >= 0]\n    return sorted(valid, reverse=True)[:3]",
    "tests": "leaderboard([5,-1,8,5,4]) == [8,5,5]\nleaderboard([-2]) == []\nleaderboard([0,4]) == [4,0]\n(lambda a: (leaderboard(a),a))([1,3]) == ([3,1],[1,3])",
    "question": "Which expression builds only even squares from 1 through 4?",
    "options": [
      "[n*n for n in range(1,5) if n%2 == 0]",
      "[n for n in range(4)]",
      "[n*n for n in range(1,5)]"
    ],
    "why": "The remainder operator % checks divisibility. The filter runs before the square is produced.",
    "stretch": "Rewrite the comprehension as a loop. Compare which version you prefer when adding two more conditions."
  },
  {
    "id": "py-11",
    "title": "Identity and mutation",
    "goal": "Protect a caller’s data",
    "intro": "Assignment can make two names refer to one list. Mutating the list is visible through both names. Equality compares values and is compares identity. A shallow copy creates a new outer list but keeps references to its contained objects.",
    "example": "rows = [[1], [2]]\ncopy = rows[:]\ncopy[0].append(9)\nprint(rows, copy is rows)\nprint(copy[0] is rows[0])",
    "trace": "The outer lists are different. The inner list at position zero is shared, so both views show [1, 9]. This explains why copying a table with only rows[:] can surprise you.",
    "task": "Write add_column(rows, value) for a table of numbers. Return new rows with value appended. Never change the original table.",
    "starter": "def add_column(rows, value):\n    pass",
    "hint": "Adding two lists builds a new list. Do this once per row.",
    "answer": "def add_column(rows, value):\n    return [row + [value] for row in rows]",
    "tests": "add_column([[1],[2]],0) == [[1,0],[2,0]]\nadd_column([],5) == []\n(lambda a: (add_column(a,7),a))([[1]]) == ([[1,7]],[[1]])",
    "question": "When do two equal lists share an identity?",
    "options": [
      "When both names reference the same object",
      "Whenever their lengths match",
      "Whenever their values match"
    ],
    "why": "Two separately allocated lists can hold equal elements. Identity asks whether there is just one object.",
    "stretch": "Try rows = [[0]*3]*2 and change one cell. Rebuild it with a comprehension so each row is independent."
  },
  {
    "id": "py-12",
    "title": "Exceptions and debugging",
    "goal": "Recover from malformed input",
    "intro": "A traceback shows the calls leading to an error. Start at the final error type and message, then find the relevant line in your code. Put the smallest risky operation in try. Catch only the exception you can handle. Use raise to signal a broken contract.",
    "example": "def positive(raw):\n    n = int(raw)\n    if n <= 0:\n        raise ValueError(\"Expected a positive integer\")\n    return n\n\ntry:\n    print(positive(\"0\"))\nexcept ValueError as exc:\n    print(\"Check input:\", exc)",
    "trace": "Conversion succeeds for zero. The explicit check then raises ValueError. Control jumps straight to the matching handler. Returning a default for every exception could conceal programming errors.",
    "task": "Implement parse_port(raw). Return an integer from 1 to 65535 inclusive. Return None for malformed text, None input or out-of-range values. Inputs are strings or None.",
    "starter": "def parse_port(raw):\n    pass",
    "hint": "int(None) raises TypeError while int(\"x\") raises ValueError. Catch both as a tuple.",
    "answer": "def parse_port(raw):\n    try:\n        n = int(raw)\n    except (TypeError, ValueError):\n        return None\n    if 1 <= n <= 65535:\n        return n\n    return None",
    "tests": "parse_port(\" 80 \") == 80\nparse_port(\"65535\") == 65535\nall(parse_port(x) is None for x in (\"x\", None, \"0\", \"65536\", \"3.5\"))",
    "question": "Which block always runs as Python leaves a try statement normally or through an exception?",
    "options": [
      "finally",
      "except",
      "else"
    ],
    "why": "finally is for cleanup. else runs when the try block finishes without an exception or early exit.",
    "stretch": "Write a strict version that raises ValueError with the offending value. Test it with a malformed port."
  },
  {
    "id": "py-13",
    "title": "Files and paths",
    "goal": "Process text one line at a time",
    "intro": "A module groups reusable definitions. pathlib supplies Path objects for composing paths and opening files. A with block closes an opened file when execution leaves the block. The browser lab uses a temporary filesystem that resets on each run.",
    "example": "from pathlib import Path\nfrom tempfile import TemporaryDirectory\ndemo = TemporaryDirectory()\np = Path(demo.name) / \"log.txt\"\np.write_text(\"start\\n\\nstop\\n\", encoding=\"utf-8\")\nwith p.open(encoding=\"utf-8\") as stream:\n    for line in stream:\n        print(repr(line))",
    "trace": "The escape sequence backslash-n represents a newline. repr makes each newline visible, including the blank line. Iterating over a file lets you process records without loading the entire file into one string.",
    "task": "Write read_tasks(path) to open a Path, strip each line, discard blank lines and return the remaining tasks in order. Leave the file intact.",
    "starter": "from pathlib import Path\ndef read_tasks(path):\n    pass\n\nfrom tempfile import TemporaryDirectory\ndemo = TemporaryDirectory()\np = Path(demo.name) / \"tasks.txt\"\np.write_text(\"  Read \\n\\n Code\\n\", encoding=\"utf-8\")",
    "hint": "Use read mode, the default. A list comprehension can filter with if line.strip().",
    "answer": "from pathlib import Path\ndef read_tasks(path):\n    with path.open(encoding=\"utf-8\") as stream:\n        return [line.strip() for line in stream if line.strip()]\n\nfrom tempfile import TemporaryDirectory\ndemo = TemporaryDirectory()\np = Path(demo.name) / \"tasks.txt\"\np.write_text(\"  Read \\n\\n Code\\n\", encoding=\"utf-8\")",
    "tests": "read_tasks(p) == [\"Read\",\"Code\"]\np.read_text(encoding=\"utf-8\").startswith(\"  Read\")\n((p.parent / \"empty\").write_text(\"  \\n\") >= 0 and read_tasks((p.parent / \"empty\")) == [])",
    "question": "Which mode replaces the existing contents when a file is opened?",
    "options": [
      "w",
      "a",
      "r"
    ],
    "why": "Write mode truncates an existing file. Append mode adds to its end and read mode preserves it.",
    "stretch": "Handle a missing file separately from an empty file. Decide which case deserves a message."
  },
  {
    "id": "py-14",
    "title": "Modules and environments",
    "goal": "Reuse the standard library",
    "intro": "import loads a module and binds its name. from selects particular names. On a computer, keep related code in .py files and import it by module name. Avoid filenames like json.py that hide a library. A virtual environment gives a project its own installed packages.",
    "example": "import statistics\nfrom math import ceil\nsamples = [1, 2, 8]\nprint(statistics.median(samples))\nprint(ceil(statistics.mean(samples)))",
    "trace": "The median is the middle value 2. The mean is 11 divided by 3, rounded up to 4 by ceil. To repeat locally on Windows with Python installed, run py -m venv .venv in a project folder, save the example as stats_demo.py and run .venv\\Scripts\\python.exe stats_demo.py in PowerShell.",
    "task": "Write batches(items, size) using math.ceil. Return the number of batches needed for a nonnegative item count and a positive batch size. Return zero for no items.",
    "starter": "import math\ndef batches(items, size):\n    pass",
    "hint": "A final partial batch still needs a slot. Divide before rounding up.",
    "answer": "import math\ndef batches(items, size):\n    return math.ceil(items / size)",
    "tests": "batches(9,4) == 3\nbatches(8,4) == 2\nbatches(0,7) == 0",
    "question": "After import math, how do you access pi?",
    "options": [
      "math.pi",
      "pi",
      "math(pi)"
    ],
    "why": "The import binds the module name. Access its attributes through that name.",
    "stretch": "Use integer arithmetic to avoid rounding errors for extremely large inputs. Try (items + size - 1) // size."
  },
  {
    "id": "py-15",
    "title": "JSON and validation",
    "goal": "Translate between text and objects",
    "intro": "JSON carries structured data as text. json.loads parses a string into Python values and json.dumps serializes supported values. A valid JSON document can still have the wrong shape. Check the container before looking up its fields.",
    "example": "import json\nraw = '{\"name\":\"Ada\",\"active\":true}'\nuser = json.loads(raw)\nprint(user[\"active\"])\nprint(json.dumps([user[\"name\"], None]))",
    "trace": "JSON true becomes Python True and Python None becomes JSON null. The outer single quotes belong to the Python string. JSON requires double quotes around object keys.",
    "task": "Implement names(raw) for a JSON array of objects. Keep the name fields that are strings. Ignore other items and return [] for malformed JSON or a non-array root.",
    "starter": "import json\ndef names(raw):\n    pass",
    "hint": "Catch json.JSONDecodeError. Test isinstance(item, dict) before using item.get.",
    "answer": "import json\ndef names(raw):\n    try:\n        rows = json.loads(raw)\n    except json.JSONDecodeError:\n        return []\n    if not isinstance(rows, list):\n        return []\n    return [r[\"name\"] for r in rows if isinstance(r, dict) and isinstance(r.get(\"name\"), str)]",
    "tests": "names('[{\"name\":\"Ada\"},null,{},{\"name\":5}]') == [\"Ada\"]\nnames(\"bad\") == []\nnames('{\"name\":\"Joe\"}') == []",
    "question": "What does json.loads(\"null\") return?",
    "options": [
      "None",
      "\"null\"",
      "An empty dictionary"
    ],
    "why": "The parser converts a literal into its corresponding value. The string \"null\" inside JSON quotes would stay a string.",
    "stretch": "Accept only nonblank names and normalize surrounding spaces. Test a name containing Unicode."
  },
  {
    "id": "py-16",
    "title": "Project 2 · Expense ledger",
    "goal": "Aggregate a JSON export",
    "intro": "Design a pipeline with three stages. Decode the document, validate each record and update a total for its category. Use integer cents so additions are exact. Decide explicitly how to treat refunds, missing fields and invalid records.",
    "example": "import json\nrows = json.loads('[{\"tag\":\"bus\",\"cents\":150},{\"tag\":\"bus\",\"cents\":75}]')\ntotal = sum(row[\"cents\"] for row in rows)\nprint(f\"{total // 100}.{total % 100:02d}\")",
    "trace": "The two purchases total 225 cents. Floor division extracts whole units and the remainder gives 25 cents. Display formatting belongs at the edge of the program. The example assumes every row is valid.",
    "task": "Build ledger(raw). Return a dictionary of total cents per trimmed, nonblank tag. Accept only nonnegative integers, excluding booleans. Skip bad rows. Return {} for malformed JSON or a root other than a list.",
    "starter": "import json\ndef ledger(raw):\n    # Decode and check the root\n    # Validate each tag and amount\n    # Accumulate valid amounts\n    pass",
    "hint": "Use type(amount) is int because bool is a subclass of int. Never reject a valid zero by checking its truthiness.",
    "answer": "import json\ndef ledger(raw):\n    try:\n        rows = json.loads(raw)\n    except json.JSONDecodeError:\n        return {}\n    totals = {}\n    if not isinstance(rows, list):\n        return totals\n    for row in rows:\n        if not isinstance(row, dict):\n            continue\n        tag, amount = row.get(\"tag\"), row.get(\"cents\")\n        if not isinstance(tag, str) or not tag.strip():\n            continue\n        if type(amount) is int and amount >= 0:\n            key = tag.strip()\n            totals[key] = totals.get(key, 0) + amount\n    return totals",
    "tests": "ledger('[{\"tag\":\" a \",\"cents\":7},{\"tag\":\"a\",\"cents\":3}]') == {\"a\":10}\nledger('[null,{},{\"tag\":\"x\",\"cents\":true},{\"tag\":\"y\",\"cents\":-2},{\"tag\":\"z\",\"cents\":0}]') == {\"z\":0}\nledger(\"bad\") == ledger(\"{}\") == {}\nledger('[{\"tag\":\" \",\"cents\":5},{\"tag\":2,\"cents\":3}]') == {}",
    "question": "Why keep totals in cents?",
    "options": [
      "Whole cents can be added exactly",
      "JSON cannot carry decimals",
      "It automatically validates the currency"
    ],
    "why": "Integers preserve whole-unit counts exactly. You still need a policy for rounding and mixing currencies.",
    "stretch": "Extend the report to show the number of rejected rows. Check that accepted plus rejected equals the size of the input array."
  },
  {
    "id": "py-17",
    "title": "Classes and instances",
    "goal": "Keep related state together",
    "intro": "A class describes how to build objects and what they can do. Python calls __init__ to initialize a new instance. A method receives that instance as self. Store per-object values on self so two objects can evolve independently.",
    "example": "class Counter:\n    def __init__(self):\n        self.value = 0\n    def tick(self):\n        self.value += 1\n\na, b = Counter(), Counter()\na.tick()\nprint(a.value, b.value)",
    "trace": "Calling a.tick() passes a into tick. Only a.value becomes 1. If you set a mutable list on the class itself, instances could accidentally share its contents.",
    "task": "Implement Playlist with a fresh songs list per instance. add(title) appends a title and returns the new length.",
    "starter": "class Playlist:\n    def __init__(self):\n        pass\n    def add(self, title):\n        pass",
    "hint": "Create self.songs inside __init__. append returns None, so calculate the length afterward.",
    "answer": "class Playlist:\n    def __init__(self):\n        self.songs = []\n    def add(self, title):\n        self.songs.append(title)\n        return len(self.songs)",
    "tests": "Playlist().songs == []\n(lambda p: (p.add(\"A\"),p.add(\"B\"),p.songs))(Playlist()) == (1,2,[\"A\",\"B\"])\nPlaylist().songs is not Playlist().songs",
    "question": "What does self refer to during a.tick()?",
    "options": [
      "The instance a",
      "The Counter class",
      "The value returned by tick"
    ],
    "why": "The method is bound to a. Python supplies that object as its first argument.",
    "stretch": "Add remove(title) and decide how to report an absent song. Test duplicate titles."
  },
  {
    "id": "py-18",
    "title": "Dataclasses and type hints",
    "goal": "Describe a record",
    "intro": "A type hint describes an expected value for readers and checking tools. Python usually allows other types at runtime. The dataclass decorator generates initialization, representation and equality from annotated fields. frozen=True prevents ordinary field reassignment.",
    "example": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Point:\n    x: int\n    y: int = 0\n\nprint(Point(3), Point(3) == Point(3, 0))",
    "trace": "Point(3) uses the default y. Generated equality compares the two fields for instances of the same class. Frozen fields can still refer to mutable objects, so freezing alone does not make nested data immutable.",
    "task": "Create a frozen Product dataclass with name as str, cents as int and qty as int defaulting to 1. Include a total() method returning the price times quantity.",
    "starter": "from dataclasses import dataclass\n# Define Product here",
    "hint": "List required fields before fields with defaults. Access fields through self.",
    "answer": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Product:\n    name: str\n    cents: int\n    qty: int = 1\n\n    def total(self) -> int:\n        return self.cents * self.qty",
    "tests": "Product(\"Pen\",25).total() == 25\nProduct(\"Pad\",80,3).total() == 240\nProduct(\"Pen\",25) == Product(\"Pen\",25,1)\nProduct.__dataclass_params__.frozen",
    "question": "What does the annotation cents: int guarantee by itself?",
    "options": [
      "It documents the intended type",
      "It converts strings to integers",
      "It rejects negative numbers"
    ],
    "why": "Annotations express a contract. Add explicit checks when accepting untrusted or invalid data.",
    "stretch": "Validate quantities in __post_init__ and raise ValueError for zero or negative values."
  },
  {
    "id": "py-19",
    "title": "Composition and interfaces",
    "goal": "Swap a dependency",
    "intro": "Composition builds a larger operation from smaller objects. A caller can provide a function to customize one step. This is dependency injection. What matters here is the callable interface, meaning which arguments the function accepts and what it returns.",
    "example": "def send_greeting(name, send):\n    send(f\"Hi {name}\")\n\nmessages = []\nsend_greeting(\"Ada\", messages.append)\nprint(messages)",
    "trace": "Passing messages.append without parentheses hands over a callable. The greeting function invokes it with one string. A list captures the result for testing without contacting a service.",
    "task": "Build notify(values, send). Call send once per negative value in order with the text Alert followed by a space and that number. Return the number of calls.",
    "starter": "def notify(values, send):\n    pass",
    "hint": "Pass a list's append method while debugging. Only count actual calls.",
    "answer": "def notify(values, send):\n    count = 0\n    for n in values:\n        if n < 0:\n            send(f\"Alert {n}\")\n            count += 1\n    return count",
    "tests": "(lambda log: (notify([-1,2,-4],log.append),log))([]) == (2,[\"Alert -1\",\"Alert -4\"])\nnotify([], print) == 0\n(lambda log: (notify([0],log.append),log))([]) == (0,[])",
    "question": "How do you pass print for later use?",
    "options": [
      "notify(values, print)",
      "notify(values, print())",
      "notify(print(values), None)"
    ],
    "why": "The name refers to the callable. Parentheses execute it immediately and pass its return value onward.",
    "stretch": "Pass a function that records only the first occurrence of each alert. Keep notify unchanged."
  },
  {
    "id": "py-20",
    "title": "Automated tests",
    "goal": "Catch a faulty implementation",
    "intro": "A test prepares an input, performs an action and compares the observed result to a known expectation. An assert statement raises AssertionError when its condition is false. Use assertions in tests and explicit exceptions for required runtime validation.",
    "example": "def clamp(n):\n    return max(0, min(n, 100))\n\nfor x, expected in [(-1, 0), (0, 0), (50, 50), (101, 100)]:\n    assert clamp(x) == expected, f\"failed at {x}\"\nprint(\"4 cases passed\")",
    "trace": "The middle case detects a function that always returns a boundary. Change 100 in clamp to 101 and the last case fails. The smallest failing case makes the mistake easier to reproduce.",
    "task": "Write verify(fn) that tests whether fn(n) returns True for even integers and False otherwise. Raise AssertionError for wrong behavior. Cover zero, a negative even number, an odd number and a positive even number.",
    "starter": "def verify(fn):\n    # Assert specific expected values\n    pass",
    "hint": "Use assert fn(0) is True. The checks run your tests against intentionally broken functions.",
    "answer": "def verify(fn):\n    assert fn(0) is True\n    assert fn(-2) is True\n    assert fn(3) is False\n    assert fn(4) is True",
    "tests": "_rejects(verify, lambda n: True)\n_rejects(verify, lambda n: n != 0 and n%2 == 0)\n_rejects(verify, lambda n: n >= 0 and n%2 == 0)\nverify(lambda n: n%2 == 0) is None\n_rejects(verify, lambda n: n <= 0 and n%2 == 0)",
    "question": "Why include zero when testing a function that clamps values to the interval from 0 to 100?",
    "options": [
      "A faulty rule may exclude zero",
      "Zero is odd",
      "Zero always raises an error"
    ],
    "why": "A common faulty implementation checks truthiness before parity. Zero is false in a condition but divisible by two.",
    "stretch": "Turn the cases into a table and add an assertion message showing the failing input."
  },
  {
    "id": "py-21",
    "title": "Closures and defaults",
    "goal": "Remember a configuration",
    "intro": "Functions are values. An inner function can use a name from its surrounding function even after that outer call returns. This is a closure. Each outer call creates a separate environment. Default arguments are evaluated when the function is defined.",
    "example": "def multiplier(factor):\n    def apply(x):\n        return x * factor\n    return apply\n\ntwice = multiplier(2)\nprint(twice(6), multiplier(3)(6))",
    "trace": "The first call returns apply with access to factor equal to 2. The second multiplier creates a new binding of 3. Returning apply() would call the inner function too soon.",
    "task": "Implement make_counter(start=0). Each call of the returned function must increment its private count by one and return the new value.",
    "starter": "def make_counter(start=0):\n    def step():\n        pass\n    return step",
    "hint": "Use nonlocal start before assigning to the enclosing binding. Without it, assignment creates a local name.",
    "answer": "def make_counter(start=0):\n    def step():\n        nonlocal start\n        start += 1\n        return start\n    return step",
    "tests": "(lambda c: (c(),c(),c()))(make_counter(5)) == (6,7,8)\n(lambda a,b: (a(),a(),b()))(make_counter(),make_counter()) == (1,2,1)",
    "question": "Why can def collect(x, items=[]) leak state across calls?",
    "options": [
      "The default list is created once",
      "Lists cannot be parameters",
      "All local variables are global"
    ],
    "why": "Calls omitting items receive the same list. Use None as the default and create a fresh list inside when needed.",
    "stretch": "Write a closure with both a step size and a starting value. Test decreasing counters."
  },
  {
    "id": "py-22",
    "title": "Iterators and generators",
    "goal": "Stream results on demand",
    "intro": "An iterable can supply an iterator. next asks that iterator for one value. A generator function contains yield. Calling it makes an iterator whose body runs only as values are requested. Local state survives each pause.",
    "example": "def squares(n):\n    for i in range(n):\n        print(\"working\", i)\n        yield i*i\n\nstream = squares(3)\nprint(next(stream))\nprint(list(stream))\nprint(list(stream))",
    "trace": "The first next computes 0 and suspends execution. The first list consumes 1 and 4. The final list is empty because the iterator is exhausted. Laziness matters when the source could be larger than memory.",
    "task": "Write running(values) as a generator yielding the cumulative sum after each input. Accept an iterator without indexing or preloading it.",
    "starter": "def running(values):\n    pass",
    "hint": "Initialize a running total once. Yield after each addition. Empty input should produce nothing.",
    "answer": "def running(values):\n    total = 0\n    for n in values:\n        total += n\n        yield total",
    "tests": "list(running(iter([2,3,-1]))) == [2,5,4]\nlist(running([])) == []\nnext(running([9,8])) == 9\n(lambda it: (next(running(it)),next(it)))(iter([1,2,3])) == (1,2)",
    "question": "What happens on next of an exhausted iterator without a default?",
    "options": [
      "StopIteration is raised",
      "It restarts",
      "It yields None forever"
    ],
    "why": "Exhaustion is a signal that a for loop handles automatically. next(it, fallback) lets you choose a final value.",
    "stretch": "Stream a moving average over the last three inputs with collections.deque(maxlen=3)."
  },
  {
    "id": "py-23",
    "title": "Decorators and forwarding",
    "goal": "Wrap a function safely",
    "intro": "A decorator accepts a function and returns its replacement. The @name syntax applies that transformation at definition time. A wrapper receives positional arguments in *args and named arguments in **kwargs. Unpack both when forwarding the call.",
    "example": "from functools import wraps\ndef trace(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(\"calling\", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@trace\ndef area(w, h):\n    return w*h\nprint(area(3, h=4))",
    "trace": "Decorating area is equivalent to area = trace(area). The wrapper logs the call and returns 12 from the original function. wraps copies metadata such as the original name for inspection tools.",
    "task": "Write a counted decorator. Set wrapper.calls to zero before returning it. Increment it on each attempted call, preserve the return value and keep the original function name.",
    "starter": "from functools import wraps\ndef counted(fn):\n    pass",
    "hint": "Functions can hold attributes. Increment wrapper.calls inside the wrapper before calling fn.",
    "answer": "from functools import wraps\ndef counted(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        wrapper.calls += 1\n        return fn(*args, **kwargs)\n    wrapper.calls = 0\n    return wrapper",
    "tests": "counted(len).__name__ == \"len\"\ncounted(abs).calls == 0\n(lambda f: (f(2),f(x=4),f.calls))(counted(lambda x:x+1)) == (3,5,2)",
    "question": "What is lost if the wrapper calls fn but forgets return?",
    "options": [
      "The result seen by the caller",
      "All side effects",
      "The original arguments"
    ],
    "why": "The wrapped function still executes. Its result is discarded and the wrapper implicitly returns None.",
    "stretch": "Track successes and failures separately. Re-raise the original exception after updating the failure count."
  },
  {
    "id": "py-24",
    "title": "Project 3 · Log analyzer",
    "goal": "Build a streaming pipeline",
    "intro": "Split the problem into a parser and a reducer. The parser accepts messy text and yields normalized values. The reducer counts values without caring how the text was formatted. This separation makes it possible to test one stage in isolation.",
    "example": "from collections import Counter\ndef tags(lines):\n    for line in lines:\n        head, sep, body = line.partition(\":\")\n        if sep and body.strip():\n            yield head.strip().upper()\n\nprint(Counter(tags([\"info: start\", \"bad\", \"INFO: stop\"])))",
    "trace": "partition splits at the first colon. Missing separators produce an empty sep. Both valid rows become INFO and Counter records two occurrences. Memory grows with the number of distinct tags, independent of the number of repeated lines.",
    "task": "Implement levels(lines) as a generator. Accept only INFO, WARN or ERROR followed by a colon and a nonblank message. Normalize case and spaces. Implement summarize(lines) to return a plain dictionary of counts.",
    "starter": "from collections import Counter\ndef levels(lines):\n    # Parse and validate each line\n    pass\n\ndef summarize(lines):\n    # Consume the generator once\n    pass",
    "hint": "Use partition so a message may contain more colons. Convert Counter to dict for the final result.",
    "answer": "from collections import Counter\ndef levels(lines):\n    for line in lines:\n        name, sep, message = line.partition(\":\")\n        name = name.strip().upper()\n        if sep and message.strip() and name in {\"INFO\",\"WARN\",\"ERROR\"}:\n            yield name\n\ndef summarize(lines):\n    return dict(Counter(levels(lines)))",
    "tests": "next(levels([\"info: go\"])) == \"INFO\"\nsummarize(iter([\" warn : late\",\"WARN:x:y\",\"Error: no\"])) == {\"WARN\":2,\"ERROR\":1}\nsummarize([\"debug: x\",\"ERROR: \",\"INFO\",\"\"]) == {}\ntype(summarize([])) is dict",
    "question": "Why separate parsing from counting?",
    "options": [
      "Each stage can be tested with smaller inputs",
      "A generator always runs faster",
      "Counter requires files"
    ],
    "why": "A wrong total could come from malformed input or aggregation. An isolated parser test helps locate the fault.",
    "stretch": "Add line numbers to rejected records and send them to a callback. Keep the successful records lazy."
  },
  {
    "id": "py-25",
    "title": "Context managers",
    "goal": "Guarantee cleanup",
    "intro": "A with statement establishes a scope for a resource. A generator decorated with contextmanager runs setup before its single yield and cleanup when the block exits. An exception inside the block is raised back at the yield point. Use finally to restore state even on failure.",
    "example": "from contextlib import contextmanager\n@contextmanager\ndef session(log):\n    log.append(\"open\")\n    try:\n        yield log\n    finally:\n        log.append(\"close\")\n\nevents = []\nwith session(events) as active:\n    active.append(\"work\")\nprint(events)",
    "trace": "Entering the block appends open. The object yielded becomes active. Both names reference the same list. The final entry is close even if the body exits early.",
    "task": "Write temporary(config, key, value) as a context manager. Set a temporary key, yield the dictionary and restore its previous state on exit. Distinguish a missing key from one containing None.",
    "starter": "from contextlib import contextmanager\n@contextmanager\ndef temporary(config, key, value):\n    pass",
    "hint": "Save key in config before assignment. In finally, restore the old value or remove a newly introduced key with pop(key, None).",
    "answer": "from contextlib import contextmanager\n@contextmanager\ndef temporary(config, key, value):\n    existed = key in config\n    old = config.get(key)\n    config[key] = value\n    try:\n        yield config\n    finally:\n        if existed:\n            config[key] = old\n        else:\n            config.pop(key, None)",
    "tests": "_scope(temporary, {}, False)\n_scope(temporary, {\"x\":None}, True)\n_scope(temporary, {\"x\":9}, False)",
    "question": "Where does a contextmanager generator resume when the block exits?",
    "options": [
      "At the yield point",
      "At the function definition",
      "It never resumes"
    ],
    "why": "The context manager protocol resumes the generator, allowing finally to run on normal and exceptional paths.",
    "stretch": "Nest two overrides of the same key. Predict its value in the inner block, outer block and after both."
  },
  {
    "id": "py-26",
    "title": "Recursion and caching",
    "goal": "Eliminate repeated work",
    "intro": "A recursive function calls itself on a smaller problem. It needs a base case and a step that moves toward it. Memoization stores earlier answers by argument. It works best when the same arguments always produce the same result and the subproblems overlap.",
    "example": "from functools import lru_cache\n@lru_cache(maxsize=128)\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n-1) + fib(n-2)\n\nprint(fib(8))\nprint(fib.cache_info())",
    "trace": "fib(8) asks for fib(7) and fib(6). The first branch already computed fib(6), so the second can reuse it. A bounded cache drops older entries. It does not remove recursive call depth.",
    "task": "Write a cached ways(n) for climbing n stairs using steps of 1 or 2. There is one way to climb zero stairs and no way to climb a negative number. Support small integers up to 30.",
    "starter": "from functools import lru_cache\n# Decorate ways\ndef ways(n):\n    pass",
    "hint": "Group paths by their final step. Add ways(n-1) and ways(n-2). Put the base cases above this recursion.",
    "answer": "from functools import lru_cache\n@lru_cache(maxsize=128)\ndef ways(n):\n    if n < 0:\n        return 0\n    if n == 0:\n        return 1\n    return ways(n-1) + ways(n-2)",
    "tests": "ways(-1) == 0 and ways(0) == 1\nways(5) == 8\nways(20) == 10946\nways(5) == 8 and ways.cache_info().hits > 0",
    "question": "Why can caching a clock reading be misleading?",
    "options": [
      "The result changes with time",
      "Time is an integer",
      "Caches always round numbers"
    ],
    "why": "A cache key needs to capture everything that determines the answer, including any relevant external state.",
    "stretch": "Write an iterative solution using two running values and compare memory use conceptually for 10,000 stairs."
  },
  {
    "id": "py-27",
    "title": "Algorithms and measurement",
    "goal": "Replace a nested scan",
    "intro": "For every new value a scan of all earlier values can take roughly n squared comparisons. A set supports average constant-time membership for ordinary hashable keys. It trades extra memory for fewer comparisons. Measure with repeatable inputs before optimizing.",
    "example": "from timeit import timeit\nitems = list(range(1000))\nlookup = set(items)\nfor group in (items, lookup):\n    print(timeit(lambda: -1 in group, number=1000))",
    "trace": "The missing key forces a full list scan. The set has already been built, so this timing models repeated lookups. For a single query, include construction time. Timings fluctuate across machines and runs.",
    "task": "Write first_repeat(values) to return the first value encountered a second time, or None. Accept one-pass iterators of integers. Stop immediately at the first repeat.",
    "starter": "def first_repeat(values):\n    pass",
    "hint": "Check membership before inserting. The answer for [1,2,2,1] is 2.",
    "answer": "def first_repeat(values):\n    seen = set()\n    for n in values:\n        if n in seen:\n            return n\n        seen.add(n)\n    return None",
    "tests": "first_repeat(iter([1,2,2,1])) == 2\nfirst_repeat([]) is None\nfirst_repeat([0,0]) == 0\n(lambda it: (first_repeat(it),next(it)))(iter([3,3,9])) == (3,9)",
    "question": "How much extra space can a set of previously seen keys require when checking for duplicates?",
    "options": [
      "Linear in the number of distinct keys",
      "Constant",
      "Quadratic even with unique keys"
    ],
    "why": "When every item differs, the set retains each one until the input ends.",
    "stretch": "Measure both strategies for a repeat at the beginning and at the end. Explain why the position matters."
  },
  {
    "id": "py-28",
    "title": "Data model and protocols",
    "goal": "Make an object iterable",
    "intro": "Python operations dispatch through special methods. len(obj) uses __len__ and iter(obj) uses __iter__. An iterable can create a new iterator on every pass. An iterator itself keeps a position. Keeping the roles distinct prevents one loop from consuming another loop’s data.",
    "example": "class Shelf:\n    def __init__(self, books):\n        self.books = tuple(books)\n    def __len__(self):\n        return len(self.books)\n    def __iter__(self):\n        return iter(self.books)\n\ns = Shelf([\"A\",\"B\"])\nprint(len(s), list(s), list(s))",
    "trace": "The constructor materializes a snapshot. Each call to iter returns an independent tuple iterator, so both lists contain A and B. Storing a single iterator on Shelf would exhaust it after one pass.",
    "task": "Implement Countdown(n) with length max(n, 0). Each iteration must yield n down to 1 and work again on the next pass. Store only the starting number.",
    "starter": "class Countdown:\n    def __init__(self, n):\n        self.n = max(n, 0)\n    # Add two special methods",
    "hint": "Use a descending range with an excluded stop of zero. __iter__ must return an iterator.",
    "answer": "class Countdown:\n    def __init__(self, n):\n        self.n = max(n, 0)\n    def __len__(self):\n        return self.n\n    def __iter__(self):\n        return iter(range(self.n, 0, -1))",
    "tests": "len(Countdown(-1)) == 0\nlist(Countdown(4)) == [4,3,2,1]\n(lambda c: (list(c),list(c)))(Countdown(2)) == ([2,1],[2,1])\nlist(Countdown(0)) == []",
    "question": "Why can two loops over a range start independently?",
    "options": [
      "Each gets a fresh iterator",
      "range stores a list for each loop",
      "The first loop resets every object"
    ],
    "why": "A range describes a sequence. The position lives in each iterator created from that sequence.",
    "stretch": "Add a __contains__ method to answer integer membership with bounds checks. Try a very large n."
  },
  {
    "id": "py-29",
    "title": "Async and await",
    "goal": "Overlap waiting time",
    "intro": "Calling an async function creates a coroutine. Awaiting it lets the event loop run that work and switch to other tasks when it suspends. asyncio.gather schedules multiple awaitables and returns results in argument order. This lab already runs an event loop and accepts top-level await.",
    "example": "import asyncio\nasync def lookup(key):\n    await asyncio.sleep(0)\n    return key.upper()\n\nprint(await asyncio.gather(lookup(\"b\"), lookup(\"a\")))",
    "trace": "Each lookup yields control at sleep(0). The output stays in input order even if the completion order changes. In a standalone script put the await inside async def main() and call asyncio.run(main()) once at the entry point.",
    "task": "Write async load(keys, fetch) to schedule one fetch per key together and return results in input order. Preserve duplicates. The supplied fetch is an async function.",
    "starter": "import asyncio\nasync def load(keys, fetch):\n    pass",
    "hint": "Use * to unpack a list of coroutine objects into gather. Await the group once.",
    "answer": "import asyncio\nasync def load(keys, fetch):\n    jobs = [fetch(key) for key in keys]\n    return await asyncio.gather(*jobs)",
    "tests": "await load([2,1,2], _double) == [4,2,4]\nawait load([], _double) == []\nawait _peak(load, 3) == 3",
    "question": "Which action allows other tasks to run during a delay?",
    "options": [
      "await asyncio.sleep(1)",
      "time.sleep(1) on the event loop",
      "A long arithmetic loop"
    ],
    "why": "Cooperative scheduling requires a suspension point. Blocking the event loop delays every task sharing it.",
    "stretch": "Make one lookup slower and print completion order inside lookup. Compare it with the final list."
  },
  {
    "id": "py-30",
    "title": "Bounded concurrency",
    "goal": "Limit work in flight",
    "intro": "Starting every operation at once can overwhelm a resource. A semaphore holds a fixed number of permits. Entering async with acquires a permit and leaving releases it, including on exceptions. All workers competing for the same limit need the same semaphore.",
    "example": "import asyncio\nasync def demo():\n    gate = asyncio.Semaphore(1)\n    async def work(i):\n        async with gate:\n            print(\"start\", i)\n            await asyncio.sleep(0)\n            print(\"end\", i)\n    await asyncio.gather(work(1), work(2))\nawait demo()",
    "trace": "With one permit, the second start follows the first end. Change the count to two and observe both starts before either end. A semaphore limits active work but creating a task per input still uses memory.",
    "task": "Write async limited(keys, fetch, limit=2). Keep at most limit calls in flight, allow that many to overlap and return results in order. Raise ValueError if limit is below one.",
    "starter": "import asyncio\nasync def limited(keys, fetch, limit=2):\n    pass",
    "hint": "Create one gate inside limited and use it in a nested async worker. Acquire it around await fetch(key).",
    "answer": "import asyncio\nasync def limited(keys, fetch, limit=2):\n    if limit < 1:\n        raise ValueError(\"positive limit required\")\n    gate = asyncio.Semaphore(limit)\n    async def work(key):\n        async with gate:\n            return await fetch(key)\n    return await asyncio.gather(*(work(k) for k in keys))",
    "tests": "await limited([3,1,2], _double) == [6,2,4]\nawait _peak(limited, 5) == 2\nawait _peak(lambda k,f: limited(k,f,1), 4) == 1\nawait _invalid(limited)",
    "question": "What happens if every worker constructs its own semaphore?",
    "options": [
      "There is no shared limit",
      "All work becomes sequential",
      "The limit is always zero"
    ],
    "why": "Each private gate hands out permits independently. Coordination requires a shared object.",
    "stretch": "Sketch a worker queue that also limits the number of scheduled tasks when the input has a million keys."
  },
  {
    "id": "py-31",
    "title": "Failure handling",
    "goal": "Retry only transient errors",
    "intro": "Retries are useful for temporary failures of operations safe to repeat. Set a maximum number of attempts and re-raise the final exception. Catching every exception can hide a broken contract. A retry of a write may duplicate a side effect if the first response was lost.",
    "example": "attempts = 0\ndef read():\n    global attempts\n    attempts += 1\n    if attempts == 1:\n        raise TimeoutError(\"busy\")\n    return \"ok\"\n\ntry:\n    print(read())\nexcept TimeoutError:\n    print(read())",
    "trace": "The first read raises an exception before producing a value. The second read succeeds. This example retries immediately for illustration. Real remote services may need backoff, jitter and an overall deadline.",
    "task": "Write async retry(call, attempts=3) for a no-argument async callable. Retry TimeoutError only. Count the initial call as one attempt, propagate the last failure and reject nonpositive budgets with ValueError.",
    "starter": "async def retry(call, attempts=3):\n    pass",
    "hint": "Await a new call() inside each iteration. A bare raise inside except propagates the active exception.",
    "answer": "async def retry(call, attempts=3):\n    if attempts < 1:\n        raise ValueError(\"invalid budget\")\n    for i in range(attempts):\n        try:\n            return await call()\n        except TimeoutError:\n            if i + 1 == attempts:\n                raise",
    "tests": "await _attempts(retry, 1, TimeoutError) == (\"ok\",2)\nawait _attempts(retry, 5, TimeoutError) == (\"TimeoutError\",3)\nawait _attempts(retry, 1, TypeError) == (\"TypeError\",1)\nawait _attempts(retry, 0, TimeoutError, 0) == (\"ValueError\",0)",
    "question": "Why call the coroutine function again for a retry?",
    "options": [
      "An awaited coroutine cannot be reused",
      "It clears every global variable",
      "It resets the event loop"
    ],
    "why": "A coroutine object represents one execution. Call the function again to produce a fresh execution.",
    "stretch": "Add a delay function as an injected dependency. Verify increasing delays with a recording fake instead of real waiting."
  },
  {
    "id": "py-32",
    "title": "Capstone · Resilient data loader",
    "goal": "Combine ordering, caching and recovery",
    "intro": "Design a batch reader for a study dashboard. Several tiles may ask for the same record. Deduplicate keys within a batch, do bounded work for each distinct key and reconstruct the requested order. Keep failures local to the affected key. This temporary cache expires after each batch.",
    "example": "keys = [\"os\", \"db\", \"os\"]\nunique = list(dict.fromkeys(keys))\nvalues = [11, 22]\ncache = dict(zip(unique, values))\nprint([cache[k] for k in keys])",
    "trace": "The first occurrence of each key determines the order in unique. zip pairs each key with its result. Replaying the original keys yields 11, 22, 11. Use that example as a contract. Build and test the asynchronous stage yourself before consulting the solution.",
    "task": "Implement async batch(keys, fetch, limit=2) for a list of strings. Fetch each distinct key once concurrently within the limit. Retry each TimeoutError once and use None after two timeouts. Propagate other exceptions. Preserve order and duplicates. Reject limit below one.",
    "starter": "import asyncio\nasync def batch(keys, fetch, limit=2):\n    # 1. Validate and deduplicate\n    # 2. Write a bounded worker with a retry budget\n    # 3. Gather results and restore order\n    pass",
    "hint": "Start with a single worker. Test a success, then a permanent timeout. Use one shared semaphore. Assemble a dictionary only after gather finishes.",
    "answer": "import asyncio\nasync def batch(keys, fetch, limit=2):\n    if limit < 1:\n        raise ValueError(\"invalid limit\")\n    unique = list(dict.fromkeys(keys))\n    gate = asyncio.Semaphore(limit)\n    async def work(key):\n        for _ in range(2):\n            try:\n                async with gate:\n                    return await fetch(key)\n            except TimeoutError:\n                continue\n        return None\n    values = await asyncio.gather(*(work(k) for k in unique))\n    cache = dict(zip(unique, values))\n    return [cache[k] for k in keys]",
    "tests": "await _batch_case(batch)\nawait _peak(batch, 6) == 2\nawait _peak(lambda k,f: batch(k,f,1), 3) == 1\nawait batch([], _double) == []\nawait _invalid(batch)\nawait _propagates(batch)",
    "question": "What information is lost by returning None for a timeout?",
    "options": [
      "The distinction between a missing value and a failed request",
      "The order of every key",
      "The concurrency limit"
    ],
    "why": "A legitimate None is now indistinguishable from a timeout. A typed result with a status field can preserve that distinction.",
    "stretch": "Write a short design note covering memory growth, how you would handle cancellation, and which measurements would justify a persistent cache. Then add your own failing test before changing the design."
  }
];
