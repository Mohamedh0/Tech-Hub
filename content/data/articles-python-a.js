// Rich, self-contained Python tutorial articles (Part A: py-01..py-16, excluding py-05 & py-11).
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "py-01": `
## Your First Python Program — Complete Guide

In this first script Python executes statements in order. For \`print(2 + 3)\`, Python evaluates the argument first, then calls \`print\` with the integer \`5\`. The function writes text to standard output by default and returns \`None\`. Later, loops, functions and decisions will change which statement runs next.

> [!NOTE]
> A **function call** pairs a name with parentheses: \`print("Ready")\`. The value inside the parentheses is the **argument**. Surrounding characters with quotes (\`"..."\` or \`'...'\`) creates a **string**—literal text—whereas unquoted expressions like \`2 + 3\` are evaluated as math before \`print()\` displays the result.

### Strings vs. Expressions at a Glance

| Code | What Python Evaluates | Console Output | Argument Type |
| --- | --- | --- | --- |
| \`print("Ready")\` | String literal \`"Ready"\` | \`Ready\` | \`str\` |
| \`print(2 + 3)\` | Arithmetic addition \`5\` | \`5\` | \`int\` |
| \`print("2 + 3")\` | Literal characters \`2 + 3\` | \`2 + 3\` | \`str\` |
| \`print("3" + "4")\` | String concatenation \`"34"\` | \`34\` | \`str\` |

### Customizing \`print()\` with \`sep\` and \`end\`

\`print()\` accepts multiple arguments separated by commas. By default, it joins them with a single space (\`sep=" "\`) and finishes with a newline (\`end="\\n"\`).

\`\`\`python
print("Python", 3, "Ready")             # Python 3 Ready
print("2026", "12", "28", sep="-")      # 2026-12-28
print("Loading", end="... ")
print("Done!")                          # Loading... Done!

# Quotes inside strings: alternate single and double quotes
print("It's a sunny day")               # It's a sunny day
print('She said "Hello"')               # She said "Hello"
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: mismatched or missing quotes cause a SyntaxError before the program runs
# print("Python)
# print("Hello')

# WRONG: uppercase Print raises NameError (Python is case-sensitive)
# Print("Python")

# RIGHT: matching quotes and exact lowercase function name
print("Python")       # Python
print(6 * 7)          # 42
\`\`\`

> [!WARNING]
> **SyntaxError vs. Runtime Error:** A missing quote or unclosed parenthesis stops Python **before** line 1 executes. A \`NameError\` (such as writing \`Print\` instead of \`print\`) only triggers when execution reaches that line.

### Edge Cases & Execution Notes

- **Empty \`print()\`:** Calling \`print()\` with no arguments outputs a blank line (just \`\\n\`).
- **Comments:** Anything after \`#\` on a line (outside quotes) is ignored by Python and exists only for human readers.
- **String + Number:** \`"Age: " + 20\` raises \`TypeError\`. Pass them as separate arguments \`print("Age:", 20)\` or convert with \`str(20)\`.

> [!TIP]
> When a program prints something unexpected, read the exact line number in the error message and inspect the **line above it** too—unclosed parentheses or quotes often get reported on the following line.

### Quick Interview & Revision Q&A

:::qa Why does \`print("3" + "4")\` output \`34\` instead of \`7\`?
Because both operands are strings. For strings, \`+\` performs **concatenation** (joining text end-to-end) rather than numeric addition, and \`print()\` displays string contents without surrounding quotes.
:::

:::qa Does Python execute all lines if line 3 has a \`SyntaxError\`?
No. When you run a saved script, Python checks the syntax of the whole file before executing its statements. A syntax error on line 3 prevents even line 1 of that file from running. In an interactive session, earlier commands may already have run.
:::

:::qa When should I use single quotes vs. double quotes in Python?
Python treats \`'text'\` and \`"text"\` identically. Pick one style consistently and use the other when your string itself contains a quote character (e.g., \`"Don't panic"\`).
:::
`,

  "py-02": `
## Names, Variables and Numbers — Complete Guide

In Python, a **variable** is a name bound to a value using the assignment operator \`=\`. Reading \`x = 10\` as *"bind the name \`x\` to \`10\`"* rather than *"x equals 10"* makes reassignment and expression evaluation immediately clear.

> [!NOTE]
> Assignment evaluates the **entire right-hand side first**, then binds the resulting object to the name on the left. That is why \`x = x + 1\` works cleanly: Python reads the old \`x\`, adds \`1\`, and rebinds \`x\` to the new integer.

### Numeric Types & Arithmetic Operators

| Operator | Name | Example | Result | Result Type |
| --- | --- | --- | --- | --- |
| \`+\` / \`-\` | Addition / Subtraction | \`150 - 65\` | \`85\` | \`int\` |
| \`*\` | Multiplication | \`6 * 7\` | \`42\` | \`int\` |
| \`/\` | True division | \`85 / 2\` | \`42.5\` | \`float\` (for these integer inputs) |
| \`//\` | Floor division | \`85 // 2\` | \`42\` | \`int\` (rounds toward \`-∞\`) |
| \`%\` | Modulo (remainder) | \`85 % 2\` | \`1\` | \`int\` |
| \`**\` | Exponentiation | \`2 ** 5\` | \`32\` | \`int\` |

### Snapshot Semantics & Operator Precedence

Rebinding a variable does **not** retroactively update other variables that were computed from its earlier value.

\`\`\`python
hours = 2
minutes = hours * 60   # 120 — evaluated right now
hours = 3              # rebinds hours; minutes stays 120
print(minutes, hours)  # 120 3

# Precedence: ** > *, /, //, % > +, -
print(2 + 3 * 4)       # 14 (multiplication runs first)
print((2 + 3) * 4)     # 20 (parentheses override precedence)

# Dividing two built-in integers with / produces a float here
print(8 / 2, type(8 / 2))    # 4.0 <class 'float'>
print(8 // 2, type(8 // 2))  # 4 <class 'int'>
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: forgetting parentheses when averaging or splitting a difference
budget = 150
spent = 65
daily_wrong = budget - spent / 2    # 150 - 32.5 = 117.5!

# RIGHT: group the subtraction first
left = budget - spent               # 85
daily = left / 2                    # 42.5

# WRONG: comparing floating-point arithmetic with ==
print(0.1 + 0.2 == 0.3)             # False (0.30000000000000004)

# RIGHT: use math.isclose() or integer cents for money
import math
print(math.isclose(0.1 + 0.2, 0.3)) # True
\`\`\`

> [!WARNING]
> **Negative floor division.** \`-7 // 2\` gives \`-4\` because the quotient rounds down. The remainder is \`1\`. Check the result by hand with \`(-4) * 2 + 1 = -7\`. For integers \`a\` and \`b\` with \`b != 0\`, the identity is \`(a // b) * b + a % b == a\`.

### Naming Rules & Edge Cases

- **Valid names:** Letters, digits, and underscores (\`_\`), cannot start with a digit, and cannot be a reserved keyword (\`for\`, \`if\`, \`class\`, \`return\`).
- **Case sensitivity.** \`total\` and \`Total\` are different names. Reading an undefined name raises \`NameError\`. If both exist, a typo can silently select the wrong value.
- **Precision.** Built-in integers can grow as memory permits, so \`2 ** 200\` is exact. On most platforms a \`float\` uses IEEE 754 binary64 with 53 bits of precision, roughly 16 significant decimal digits.
- **Division by zero:** Both \`10 / 0\` and \`10 // 0\` raise \`ZeroDivisionError\`.

> [!TIP]
> Follow PEP 8 by using \`snake_case\` for variables (\`daily_budget\`, \`total_minutes\`) and underscores in large numbers (\`1_000_000\`) for readability.

### Quick Interview & Revision Q&A

:::qa Why does \`10 / 2\` return \`5.0\` instead of \`5\` in Python 3?
With two built-in integers, \`/\` produces a floating-point quotient even when division is exact. \`10 // 2\` gives the integer \`5\`. Changing the operands can change the type. For example, \`10.0 // 2\` gives \`5.0\`.
:::

:::qa What happens if you assign \`a = 5\`, \`b = a\`, then \`a = 9\`?
\`b\` remains \`5\`. Integers are immutable, and \`a = 9\` simply points the name \`a\` to a new integer object without touching what \`b\` references.
:::

:::qa Why does \`0.1 + 0.2\` equal \`0.30000000000000004\`?
Binary floating-point (\`float\`) cannot represent \`0.1\` or \`0.2\` exactly in base 2—just as \`1/3\` repeats forever in base 10. Use \`math.isclose()\` for comparisons or \`Decimal\` / integer cents for financial math.
:::
`,

  "py-03": `
## Strings, Cleaning and Type Conversion — Complete Guide

User input, CSV cells, and web form responses almost always arrive as **strings** (\`str\`), often padded with stray spaces or inconsistent capitalization. Cleaning text and explicitly converting it to numbers is one of the most frequent tasks in real Python code.

> [!NOTE]
> A string is **immutable**. Neither \`name.strip()\` nor \`name.lower()\` changes the original text. Store or use the returned value. If the text is already clean, the result can even be the original object.

### Essential String Methods & Conversions

| Expression | Input Example | Result | Notes |
| --- | --- | --- | --- |
| \`s.strip()\` | \`"  Ada  \\n"\` | \`"Ada"\` | Removes leading & trailing whitespace only |
| \`s.lower()\` / \`s.upper()\` | \`"Ada"\` | \`"ada"\` / \`"ADA"\` | Case normalization |
| \`s.replace("-", "_")\` | \`"a-b-c"\` | \`"a_b_c"\` | Replaces each hyphen with an underscore |
| \`int(s)\` | \`" 045 "\` | \`45\` | Strips whitespace; rejects decimals like \`"12.5"\` |
| \`float(s)\` | \`"12.5"\` | \`12.5\` | Accepts integer or decimal numeric strings |
| \`str(x)\` | \`45\` | \`"45"\` | Converts any value to its string form |

### Formatting with f-Strings

Introduced in Python 3.6, **f-strings** (\`f"..."\`) embed expressions directly inside \`{}\` and support concise format specifiers after a colon \`:\`.

\`\`\`python
raw = "  08 "
count = int(raw.strip())
print(f"Next ticket: {count + 1:03d}")  # Next ticket: 009

price = 19.5
ratio = 0.846
print(f"Price: {price:.2f}")            # Price: 19.50
print(f"Score: {ratio:.1%}")            # Score: 84.6%
print(f"{'Name':<10}|{'Min':>5}")       # Name      |  Min
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: ignoring the return value of strip() because strings are immutable
name = "  Ada  "
name.strip()
print(repr(name))         # '  Ada  '  — still has spaces!

# RIGHT: assign the returned cleaned string
name = name.strip()
print(repr(name))         # 'Ada'

# WRONG: passing a decimal string directly to int()
# int("12.5")             # ValueError: invalid literal for int() with base 10: '12.5'

# Convert through float only if truncation toward zero is intended here.
val = int(float("12.5"))  # 12. Likewise, int(-12.9) gives -12.
\`\`\`

> [!WARNING]
> \`strip()\` only removes characters from the **outer ends** of a string—it preserves spaces between words (\`"  Ada Lovelace  ".strip()\` becomes \`"Ada Lovelace"\`). To collapse inner spaces as well, use \`" ".join(s.split())\`.

### Edge Cases & Conversion Gotchas

- **Leading zeros:** \`int("045")\` works cleanly and returns \`45\` (base 10 by default).
- **Boolean trap:** \`bool("False")\` is \`True\`! Every non-empty string is truthy; compare explicitly like \`raw.strip().lower() == "true"\`.
- **\`ValueError\`:** Non-numeric strings like \`int("twelve")\` or \`int("")\` raise \`ValueError\`.
- **Unicode whitespace:** \`strip()\` removes spaces, tabs (\`\\t\`), newlines (\`\\n\`), and Unicode whitespace automatically.

> [!TIP]
> Use \`repr(s)\` while debugging strings—it wraps the output in quotes and reveals invisible spaces, tabs, and newlines (\`'  Ada\\n'\`).

### Quick Interview & Revision Q&A

:::qa Why does \`int("12.5")\` raise \`ValueError\` when \`int(12.5)\` returns \`12\`?
\`int()\` on a float explicitly truncates toward zero, whereas \`int()\` on a string expects valid base-10 integer syntax. Refusing \`"12.5"\` prevents silently discarding fractional data from messy text.
:::

:::qa What is the difference between \`s.strip()\` and \`s.replace(" ", "")\`?
\`s.strip()\` removes only leading and trailing whitespace (spaces, tabs, newlines) while keeping internal word spaces intact. \`s.replace(" ", "")\` deletes every space character everywhere in the string, including between words.
:::

:::qa How do you print a literal curly brace inside an f-string?
Double the brace: \`f"{{value}} = {42}"\` outputs \`{value} = 42\`.
:::
`,

  "py-04": `
## Decisions, Conditionals and Boundaries — Complete Guide

An \`if\` statement chooses a path by testing the truth value of an expression. The expression can be a comparison, such as \`score >= 60\`, or a value such as a list. An empty list counts as false. Indent a multiline block under the colon, conventionally by four spaces.

> [!NOTE]
> In an \`if / elif / else\` chain, Python checks conditions from top to bottom and executes **at most one branch**—the very first condition that evaluates to \`True\`. Every remaining branch in that chain is skipped.

### Comparison & Logical Operators

| Category | Operators | Meaning / Example |
| --- | --- | --- |
| Comparisons | \`==\`, \`!=\`, \`<\`, \`<=\`, \`>\`, \`>=\` | For these integer examples each comparison produces \`True\` or \`False\` |
| Chained range | \`10 <= temp < 25\` | Same as \`10 <= temp and temp < 25\` (evaluates \`temp\` once) |
| Logical | \`and\`, \`or\`, \`not\` | \`and\` and \`or\` can stop early and return an operand. \`not\` returns a Boolean. |
| Membership | \`in\`, \`not in\` | Check presence, e.g. \`mode in ("cold", "mild", "hot")\` |

### Branch Ordering & Boundary Analysis

Boundary bugs (\`<\` vs \`<=\`, or overlapping ranges) are among the most common defects in conditional logic. Always test the exact threshold values and their immediate neighbors.

\`\`\`python
def classify_temp(temp):
    if temp < 10:
        return "cold"
    elif temp < 25:        # Here we already know temp >= 10
        return "mild"
    else:                  # Here temp >= 25
        return "hot"

for t in (9, 10, 24, 25):
    print(f"{t:>2} -> {classify_temp(t)}")
#  9 -> cold
# 10 -> mild
# 24 -> mild
# 25 -> hot
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: broader threshold placed first shadows the stricter branch!
score = 95
if score >= 60:
    grade = "Pass"         # 95 matches here and stops!
elif score >= 90:
    grade = "Excellent"    # Unreachable dead code!

# With >=, test the highest threshold first. With <=, start at the lowest.
if score >= 90:
    grade = "Excellent"    # 95 -> "Excellent"
elif score >= 60:
    grade = "Pass"
else:
    grade = "Retry"

# WRONG: writing 'if x == 1 or 2:' (2 is always truthy!)
x = 5
if x == 1 or 2:
    print("Always runs!")  # Bug: parsed as (x == 1) or (2)

# RIGHT: compare explicitly or use membership
if x in (1, 2):
    print("Matched 1 or 2")
\`\`\`

> [!WARNING]
> **Assignment and equality.** Use \`=\` for assignment and \`==\` to compare. Writing \`if score = 90:\` raises \`SyntaxError\`. Use spaces consistently. Python raises \`TabError\` if mixed indentation would depend on how wide a tab is.

### Short-Circuiting & Truthiness

- **Short-circuiting:** In \`A and B\`, if \`A\` is \`False\`, Python never evaluates \`B\`—useful for guards like \`if count > 0 and total / count > 50:\`.
- **False values** include \`False\`, \`None\`, numeric zeros and empty containers such as \`[]\`, \`{}\`, \`()\`, \`set()\` and \`""\`. A nonempty string such as \`"False"\` counts as true. User-defined types can specify their own truth behavior.
- **Conditional expression (ternary):** \`label = "even" if n % 2 == 0 else "odd"\` is great for simple two-way assignments, but prefer full \`if/elif/else\` for multi-branch logic.

> [!TIP]
> Use **guard clauses** at the top of a function to reject invalid inputs early (e.g., \`if temp < -80 or temp > 60: return "invalid"\`). This keeps the main logic flat and easy to read.

### Quick Interview & Revision Q&A

:::qa What is the difference between two separate \`if\` statements and an \`if / elif\` chain?
Two separate \`if\` statements are evaluated independently, so **both** blocks can run. An \`if / elif\` chain is mutually exclusive: once a branch matches, all later \`elif\` and \`else\` branches are skipped.
:::

:::qa Why does \`10 <= x < 25\` work in Python when it fails in C or JavaScript?
Python tests both comparisons in order, evaluating \`x\` once and skipping the second comparison if the first fails. In C, the first comparison gives the integer 0 or 1. In JavaScript the Boolean result is converted to a number for the next comparison. Both 0 and 1 are below 25, so this expression fails to enforce the intended range in those languages.
:::

:::qa Why is \`if x == 1 or 2:\` a bug?
Because \`==\` binds tighter than \`or\`, so Python parses it as \`(x == 1) or 2\`. Since the non-zero integer \`2\` is always truthy, the condition is unconditionally \`True\`.
:::
`,

  "py-06": `
## Loops and Accumulation — Complete Guide

Loops repeat a block of code without duplicating lines. Python provides two loop constructs: **\`for\`** for iterating over a known sequence or iterable, and **\`while\`** for repeating as long as a condition remains \`True\`.

> [!NOTE]
> A \`for\` loop asks an iterable for its next item, so you do not need to know the count in advance. Use \`while\` when a condition such as a remaining balance determines whether to continue.

### \`for\` vs. \`while\` & \`range()\` Cheat Sheet

| Construct | Example | Values Produced | Typical Use |
| --- | --- | --- | --- |
| \`range(stop)\` | \`range(4)\` | \`0, 1, 2, 3\` | Repeat \`n\` times |
| \`range(start, stop)\` | \`range(1, 5)\` | \`1, 2, 3, 4\` | Inclusive start, excluded stop |
| \`range(start, stop, step)\` | \`range(2, 8, 2)\` | \`2, 4, 6\` | Stepped sequences or countdowns |
| \`enumerate(seq)\` | \`enumerate(["a", "b"])\` | \`(0, "a"), (1, "b")\` | Need both index and value |

### The Accumulator Pattern & Loop Controls

An **accumulator** (like \`total = 0\` or \`count = 0\`) is initialized **before** the loop and updated on each matching iteration.

\`\`\`python
readings = [3, -1, 0, 8, -2]
total = 0
count = 0

for idx, value in enumerate(readings):
    if value < 0:
        print(f"Skipping invalid reading at index {idx}: {value}")
        continue            # jump to next item
    total += value
    count += 1

print(f"Valid total={total}, count={count}")
# Skipping invalid reading at index 1: -1
# Skipping invalid reading at index 4: -2
# Valid total=11, count=3

# while loop with guaranteed progress toward termination
remaining = 10
while remaining > 0:
    remaining -= 5
print("Final remaining:", remaining)  # Final remaining: 0
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: resetting the accumulator INSIDE the loop wipes previous work
nums = [4, 5, 6]
for n in nums:
    total = 0          # BUG: resets to 0 on every pass!
    total += n
print(total)           # 6 (only the last item!)

# RIGHT: initialize once BEFORE the loop
total = 0
for n in nums:
    total += n
print(total)           # 15

# Removing items from the list being traversed can skip the next entry.
items = [1, -2, -3, 4]
for x in items:
    if x < 0:
        items.remove(x)  # skips -3 because indices shift!

# RIGHT: build a new filtered list
nonnegative = [x for x in [1, -2, -3, 4] if x >= 0]  # [1, 4]. Zero would also be kept.
\`\`\`

> [!WARNING]
> For a loop that should finish, identify the exit path. Here each pass reduces \`remaining\` by five. A loop such as \`while True\` can also exit through \`break\` or a function return. Check that \`continue\` cannot bypass a necessary update.

### Complexity & Edge Cases

- **Time and space.** For \`n\` readings and constant-cost work per item, this scan takes \`O(n)\` time and a fixed number of accumulators. This estimate treats the numbers as fixed-size and excludes logging. Building a filtered list instead can store up to \`n\` items.
- **Empty sequences:** Looping over \`[]\` runs **zero** times without error—make sure your initial accumulator values (\`0\`, \`[]\`, \`None\`) are sensible for empty inputs, and guard against \`total / count\` when \`count == 0\`.
- **\`break\` vs. \`continue\`:** \`break\` exits the entire loop immediately; \`continue\` skips only the rest of the current iteration.

> [!TIP]
> Prefer \`for item in items:\` over \`for i in range(len(items)):\`. If you also need the position, use \`for i, item in enumerate(items):\`.

### Quick Interview & Revision Q&A

:::qa How many iterations does \`range(2, 8, 2)\` run?
**3 iterations**, producing \`2\`, \`4\`, and \`6\`. The stop value \`8\` is always excluded in Python \`range()\`.
:::

:::qa What does an \`else\` block attached to a \`for\` or \`while\` loop do?
A loop's \`else\` clause runs **only if the loop finished normally without hitting \`break\`**. It is useful in search loops when no matching item was found.
:::

:::qa Why is \`0\` a tricky edge case in accumulation loops?
Because \`0\` is falsy in Python. Writing \`if value:\` instead of \`if value >= 0:\` silently drops valid zero readings from both \`count\` and averages.
:::
`,

  "py-07": `
## Functions, Parameters and Scope — Complete Guide

A **function** packages a reusable calculation under a name using \`def\`. Well-designed functions take inputs as **parameters**, compute a result using isolated **local variables**, and hand the answer back to the caller with \`return\`.

> [!NOTE]
> **\`return\` vs. \`print()\`:** \`print()\` writes to a text stream (standard output by default) and returns None. \`return\` exits the function immediately and hands a usable value to the calling expression. A function that finishes without hitting \`return\` implicitly returns \`None\`.

### Parameter Kinds & Argument Passing

| Pattern | Definition | Valid Calls | Notes |
| --- | --- | --- | --- |
| Required, positional or keyword | \`def area(w, h):\` | \`area(3, 4)\`, \`area(w=3, h=4)\` | Both values are required |
| Default parameter | \`def cost(qty, price=3):\` | \`cost(4)\`, \`cost(4, 5)\`, \`cost(4, price=5)\` | Within this positional parameter list, required parameters come first. Keyword-only parameters can follow different rules. |
| Keyword argument | \`def fare(km, base=5, per_km=2):\` | \`fare(2, base=0)\` | Names the argument so the call can skip other defaults |

### Local Scope & the LEGB Lookup Rule

Each function call creates its own fresh **local namespace**. When Python resolves a name, it searches in **LEGB** order: **L**ocal → **E**nclosing → **G**lobal → **B**uilt-in.

\`\`\`python
def fare(km, base=5, per_km=2):
    distance = max(km, 0)          # local variable — invisible outside fare()
    return base + per_km * distance

print(fare(3))                     # 11  (5 + 2*3)
print(fare(-3))                    # 5   (negative km clamped to 0)
print(fare(2, base=0, per_km=3))   # 6   (keyword overrides)

# Accessing 'distance' here raises NameError: name 'distance' is not defined
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: printing instead of returning makes the result unusable in math
def double_bad(x):
    print(x * 2)

# result = double_bad(5) + 1   # TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'

# RIGHT: return the value; let the caller decide whether to print it
def double(x):
    return x * 2

print(double(5) + 1)           # 11

# Calls that omit tags reuse the default list.
def add_tag_bad(tag, tags=[]):
    tags.append(tag)
    return tags

print(add_tag_bad("a"))        # ['a']
print(add_tag_bad("b"))        # ['a', 'b']  — leaked from previous call!

# RIGHT: default to None and create a fresh list inside
def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags
\`\`\`

> [!WARNING]
> **\`UnboundLocalError\`.** An assignment in a function normally makes that name local throughout the function, unless declared \`global\` or \`nonlocal\`. In \`count += 1\`, Python first reads the local \`count\`. If it has no value yet, this raises \`UnboundLocalError\` even if a global \`count\` exists. Passing the current count as a parameter supplies a starting value.

### Design Best Practices

- **Single responsibility:** Keep calculation functions pure (input → output, no hidden global mutations or forced \`print()\` calls).
- **Validate edge cases:** Clamp or reject invalid inputs (like negative distances) in one place inside the function rather than repeating checks at every call site.
- **Docstrings:** Add a short triple-quoted docstring on the first line of non-trivial functions describing inputs, outputs, and edge cases.

> [!TIP]
> If you find yourself copying and pasting the same 5 lines of logic with one number changed, extract a function and make that number a parameter.

### Quick Interview & Revision Q&A

:::qa What does a Python function return if it has no \`return\` statement?
An ordinary function that reaches the end of its body returns \`None\`. For example, \`double_bad(5)\` prints 10 but provides no numeric result for the caller to add to 1.
:::

:::qa Why is \`def f(items=[]):\` considered a classic Python bug?
Default argument values are evaluated **once at function definition time**, not on each call. Mutating the default list causes state to leak across all subsequent calls that omit that argument.
:::

:::qa Why should you avoid modifying global variables inside functions?
Hidden global state makes functions unpredictable, order-dependent, and hard to test. Passing inputs as parameters and returning outputs makes every call self-contained and reproducible.
:::
`,

  "py-08": `
## Project 1 · Study Timer & Progress Reports — Complete Guide

Moving from single-concept exercises to a real mini-project requires **decomposition**: deciding the function contract (inputs, outputs, edge cases) *before* writing the loop, and cleanly separating **data computation** from **text presentation**.

> [!NOTE]
> Returning raw structured values—like a **tuple** \`(minutes, hits)\`—instead of a formatted string keeps your core logic reusable. You can print it to the terminal, save it to a CSV, or feed it into a chart without rewriting the calculation.

### Tuples and Unpacking

A **tuple** is an ordered, **immutable** sequence written with commas (and usually parentheses). Functions naturally return multiple related metrics as a tuple, which callers unpack directly into named variables.

| Operation | Example | Result | Notes |
| --- | --- | --- | --- |
| Create tuple | \`pair = (40, 2)\` | \`(40, 2)\` | You can omit parentheses in this assignment. Use \`f((40, 2))\` to pass the pair as one argument. |
| Single-item tuple | \`single = (40,)\` | \`(40,)\` | Trailing comma is mandatory! |
| Unpack tuple | \`mins, hits = (75, 2)\` | \`mins=75, hits=2\` | With no starred target, the count must match or Python raises \`ValueError\` |
| Swap variables | \`a, b = b, a\` | Swaps in 1 line | Uses implicit tuple packing/unpacking |

### Complete Worked Project Pipeline

\`\`\`python
def report(sessions, goal=30):
    """Return (total_valid_minutes, goal_hits), ignoring negative entries."""
    minutes = 0
    hits = 0
    for duration in sessions:
        if duration < 0:
            continue          # ignore corrupted/negative logs
        minutes += duration
        if duration >= goal:  # exact boundary counts as meeting goal
            hits += 1
    return minutes, hits      # return AFTER the loop finishes

# Presentation layer stays separate from calculation
week = [20, -5, 30, 45, 0, 15]
total_min, goals_met = report(week, goal=30)
print(f"{total_min} minutes logged, {goals_met} sessions met the goal")
# Output: 110 minutes logged, 2 sessions met the goal
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: returning inside the loop exits on the VERY FIRST item!
def report_bad(sessions, goal=30):
    minutes = hits = 0
    for n in sessions:
        if n >= 0:
            minutes += n
            if n >= goal:
                hits += 1
        return minutes, hits  # BUG: indented inside the for loop!

# RIGHT: dedent return so it runs once after all sessions are processed
def report_good(sessions, goal=30):
    minutes = hits = 0
    for n in sessions:
        if n < 0:
            continue
        minutes += n
        if n >= goal:
            hits += 1
    return minutes, hits
\`\`\`

> [!WARNING]
> **Check the unit.** A hit is one session meeting the goal. Two 20-minute sessions on the same day add 40 minutes but produce zero hits at a 30-minute threshold. To measure daily goals instead, record dates and add the durations for each date before comparing with the goal.

### Edge-Case Verification Table

| Test Case | Input \`(sessions, goal)\` | Expected \`(minutes, hits)\` | Why It Matters |
| --- | --- | --- | --- |
| Empty week | \`([], 30)\` | \`(0, 0)\` | Confirms safe initialization |
| Mixed with invalid | \`([30, -1, 40, 5], 30)\` | \`(75, 2)\` | Verifies \`continue\` skips negatives & \`==\` counts |
| Zero goal | \`([-2, 0], 0)\` | \`(0, 1)\` | Ensures \`0\` is treated as valid, not falsy |
| All below goal | \`([10, 15], 30)\` | \`(25, 0)\` | Confirms minutes still accumulate when \`hits == 0\` |

> [!TIP]
> When designing a small project, sketch the **3-step plan** in comments first: (1) initialize state, (2) filter & accumulate per item, (3) return structured results. Then add a thin formatting wrapper at the bottom.

### Quick Interview & Revision Q&A

:::qa Why return \`(minutes, hits)\` as a tuple instead of returning a formatted string?
Returning numbers lets callers test the result, add totals or change the wording independently. An average per valid session would also need the count of valid sessions. The number of hits alone cannot supply that denominator.
:::

:::qa What happens if you unpack a 3-item tuple into 2 variables (\`a, b = (1, 2, 3)\`)?
Python raises \`ValueError: too many values to unpack\`. Use starred unpacking like \`first, *rest = (1, 2, 3)\` if you want to capture remaining elements.
:::

:::qa How is \`(42)\` different from \`(42,)\`?
\`(42)\` is just the integer \`42\` in grouping parentheses. The trailing comma in \`(42,)\` is what actually creates a 1-element tuple.
:::
`,

  "py-09": `
## Python Dictionaries and Sets — Complete Guide

A **dictionary** maps each distinct key to a value. A **set** stores distinct elements. CPython uses hash tables for both, so membership checks usually take constant time when hashing and comparison have fixed cost and collisions are uncommon. Building the collection still takes time.

> [!NOTE]
> Since Python 3.7, dictionaries preserve **insertion order** as a language guarantee. Sets, however, are **unordered**—never rely on the order in which a \`set\` prints or iterates.

### Dictionary & Set Operations Complexity

| Operation | Dictionary (\`d\`) | Set (\`s\`) | Average Time |
| --- | --- | --- | --- |
| Membership check | \`key in d\` (checks keys) | \`x in s\` | \`O(1)\` |
| Read with fallback | \`d.get(key, 0)\` | — | \`O(1)\` |
| Insert / Update | \`d[key] = val\` | \`s.add(x)\` | \`O(1)\` |
| Delete | \`d.pop(key, None)\` | \`s.discard(x)\` | \`O(1)\` |
| Iterate | \`for k, v in d.items():\` | \`for x in s:\` | \`O(n)\` |

### The Frequency Counting Pattern & Set Algebra

\`\`\`python
def frequency(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts

stats = frequency("Hi hi  YOU")
print(stats)                         # {'hi': 2, 'you': 1}

# Set operations: union (|), intersection (&), difference (-)
a = {"python", "sql", "git"}
b = {"python", "linux", "git"}
print(a & b)                         # {'python', 'git'}  — common items
print(a - b)                         # {'sql'}            — only in a
print(a | b)                         # {'python', 'sql', 'git', 'linux'}
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: indexing a missing key raises KeyError
counts = {"red": 1}
# counts["blue"] += 1              # KeyError: 'blue'

# RIGHT: use .get(key, 0) for safe counting
counts["blue"] = counts.get("blue", 0) + 1
print(counts)                      # {'red': 1, 'blue': 1}

# WRONG: {} creates an empty DICTIONARY, NOT an empty set!
empty_wrong = {}
print(type(empty_wrong))           # <class 'dict'>

# RIGHT: use set() for an empty set
empty_set = set()
print(type(empty_set))             # <class 'set'>
\`\`\`

> [!WARNING]
> A key needs a hash value that stays stable over its lifetime. Equal keys must have equal hashes. Lists and dictionaries are unhashable. A tuple is immutable but is hashable only if all its elements are hashable. Some mutable class instances are hashable by identity.

### Edge Cases & Idioms

- **\`.get()\` does not mutate:** \`{}.get("missing", 7)\` returns \`7\` without inserting \`"missing"\` into the dictionary.
- **\`text.split()\` vs. \`text.split(" ")\`:** Calling \`.split()\` with no argument collapses consecutive spaces and drops leading/trailing blanks (\`"  a   b ".split()\` → \`["a", "b"]\`), whereas \`.split(" ")\` produces empty strings \`""\`.
- **Iterating over a dict:** \`for x in d:\` yields **keys** only. Use \`d.items()\` when you need both keys and values, or \`d.values()\` for values alone.

> [!TIP]
> For the same counts, try \`from collections import Counter\` followed by \`Counter(text.lower().split())\`. Splitting first matters. Passing \`text\` directly counts characters, including spaces.

### Quick Interview & Revision Q&A

:::qa What is the difference between \`d[key]\` and \`d.get(key, default)\`?
\`d[key]\` raises \`KeyError\` if \`key\` is absent, which is good when a missing key indicates a bug. \`d.get(key, default)\` returns \`default\` (or \`None\` if omitted) without modifying \`d\`.
:::

:::qa Why is \`x in my_set\` faster than \`x in my_list\` for large collections?
A list may inspect all \`n\` entries. An existing set uses the hash of \`x\` to narrow the search, typically taking \`O(1)\` time for a fixed-size key. Collisions can require more comparisons. For one lookup in a small list, building a set may cost more than scanning.
:::

:::qa Can a tuple be used as a dictionary key?
Yes, **as long as all elements inside the tuple are also hashable** (e.g., \`(2026, "Q1")\`). A tuple containing a list like \`([1, 2], "a")\` is unhashable and raises \`TypeError\`.
:::
`,

  "py-10": `
## Comprehensions and Sorting — Complete Guide

**Comprehensions** build new lists, sets, or dictionaries in a single readable expression, while **\`sorted()\`** produces a newly ordered list using Python's **Timsort** algorithm (\`O(n log n)\` worst-case, stable).

> [!NOTE]
> Read a list comprehension \`[expr for item in iterable if condition]\` in three steps: (1) **loop** over \`iterable\`, (2) **filter** with the optional \`if\`, and (3) **transform** each surviving item with \`expr\`.

### Comprehension Forms & Sorting Comparison

| Construct | Syntax Example | Result | Mutates Original? |
| --- | --- | --- | --- |
| List comprehension | \`[n * n for n in range(1, 5) if n % 2 == 0]\` | \`[4, 16]\` | No (new \`list\`) |
| Set comprehension | \`{w.lower() for w in words}\` | Unique lowercase \`set\` | No (new \`set\`) |
| Dict comprehension | \`{w: len(w) for w in words}\` | Word → length \`dict\` | No (new \`dict\`) |
| \`sorted(items, ...)\` | \`sorted(scores, reverse=True)\` | New sorted \`list\` | **No** (works on any iterable) |
| \`items.sort(...)\` | \`scores.sort(reverse=True)\` | \`None\` | **Yes** (lists only, in-place) |

### Custom Ordering with \`key=\` and Stability

For \`key=len\`, pass the function itself so Python can call it for each word. A **stable** sort preserves the original order of words with the same length.

\`\`\`python
words = ["sun", "", "planet", "a", "cat"]
lengths = [len(w) for w in words if w]   # skips empty "" (falsy)
print(lengths)                            # [3, 6, 1, 3]

# Sort by word length; "sun" stays before "cat" (both length 3)
print(sorted(words, key=len))             # ['', 'a', 'sun', 'cat', 'planet']

# Top-3 nonnegative scores without mutating caller's list
def leaderboard(scores):
    valid = [s for s in scores if s >= 0]
    return sorted(valid, reverse=True)[:3]

raw = [5, -1, 8, 5, 4]
print(leaderboard(raw))                   # [8, 5, 5]
print(raw)                                # [5, -1, 8, 5, 4] (unchanged)
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: assigning the return value of list.sort() gives None!
nums = [3, 1, 2]
nums = nums.sort()
print(nums)                # None!

# RIGHT: use sorted() for a new list, or call .sort() without reassigning
nums = [3, 1, 2]
ordered = sorted(nums)     # [1, 2, 3], nums is still [3, 1, 2]

# WRONG: putting an if-else ternary AFTER 'for' causes a SyntaxError
# labels = [x for x in [1, -2] if x >= 0 else 0]

# RIGHT: filtering 'if' goes at the END; conditional 'if/else' goes at the FRONT
clamped = [x if x >= 0 else 0 for x in [1, -2, 3]]  # [1, 0, 3]
\`\`\`

> [!WARNING]
> **Avoid cleverness overload:** If a comprehension needs nested loops, multiple complex conditions, or side effects (like calling \`print()\` inside a list comprehension), write a normal \`for\` loop instead. Readability always beats line count.

### Complexity & Edge Cases

- **Sorting cost:** \`sorted()\` runs in \`O(n log n)\` comparisons and calls the \`key\` function exactly **once per element** (\`O(n)\` key calls—Decorate-Sort-Undecorate).
- **Mixed types.** Python cannot order \`1\` and \`"2"\` directly. Choose the intended order first. \`sorted([2, "10"], key=str)\` puts \`"10"\` first because it compares characters. With \`key=int\`, the number 2 comes first. The original items keep their types.
- **Multi-key sorting:** Return a tuple from \`key\`, e.g. \`sorted(students, key=lambda s: (-s["score"], s["name"]))\` to sort by score descending, then name ascending.

> [!TIP]
> Never use a list comprehension solely for side effects like \`[print(x) for x in items]\`—it allocates a throwaway list of \`None\` values. Use a plain \`for\` loop.

### Quick Interview & Revision Q&A

:::qa What is the difference between \`sorted(a)\` and \`a.sort()\`?
\`sorted(a)\` reads an iterable into a new sorted list. It leaves a source list unchanged, but reading a generator consumes it. For a list, \`a.sort()\` changes the list in place and returns \`None\`.
:::

:::qa What does it mean that Python's sort is "stable"?
When two items have the same sort key (e.g., \`"sun"\` and \`"cat"\` both have \`len == 3\`), stability guarantees they appear in the same relative order as in the original input.
:::

:::qa Why does \`[len(w) for w in words if w]\` skip \`""\`?
In a Boolean context, an empty string \`""\` is falsy while any non-empty string is truthy, so \`if w\` filters out empty strings before \`len(w)\` runs.
:::
`,

  "py-12": `
## Exceptions and Debugging — Complete Guide

An exception interrupts the normal flow of a program. A matching handler can recover. If an exception escapes the program, the standard Python interpreter normally displays a traceback showing the chain of calls that led to it.

> [!NOTE]
> In a simple traceback, start with the exception type and message near the end. Find the nearest line in your code, then check which inputs reached it. That line shows where the error surfaced. The cause can be earlier, such as a missing value returned by another function.

### Full \`try / except / else / finally\` Anatomy

| Clause | Runs When | Primary Purpose |
| --- | --- | --- |
| \`try:\` | Always entered | Wrap the **smallest** risky operation |
| \`except Err as e:\` | Matching exception raised in \`try\` | Recover, log, or translate the error |
| \`else:\` | Execution reaches the end of \`try\` normally | An exception raised here bypasses the preceding \`except\` clauses |
| \`finally:\` | Python leaves the protected block, including by exception or \`return\` | Attempt cleanup before control leaves |

### Defensive Parsing & Explicit \`raise\`

\`\`\`python
def parse_port(raw):
    """For text or None, return a port in 1..65535 or None for invalid input."""
    try:
        port = int(raw)
    except (TypeError, ValueError):
        return None
    if 1 <= port <= 65535:
        return port
    return None

for sample in (" 80 ", "65535", "0", "65536", "abc", None):
    print(f"{sample!r:>8} -> {parse_port(sample)}")
#   ' 80 ' -> 80
#  '65535' -> 65535
#      '0' -> None
#  '65536' -> None
#    'abc' -> None
#     None -> None

# Use raise to enforce a strict contract instead of returning silently
def require_positive(raw):
    n = int(raw)
    if n <= 0:
        raise ValueError(f"Expected positive integer, got {n}")
    return n
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: bare 'except:' swallows NameError, KeyboardInterrupt, and typos!
def bad_parse(raw):
    try:
        return int(raww)     # typo in variable name!
    except:
        return None          # silently hides NameError!

# RIGHT: catch ONLY the exact exception types expected from that operation
def good_parse(raw):
    try:
        return int(raw)
    except (TypeError, ValueError):
        return None
\`\`\`

> [!WARNING]
> Keep the \`try\` block focused on the conversion you expect might fail. If a different operation in the same block raises \`ValueError\`, the same handler could mistake a programming error for bad input.

### Common Built-in Exceptions Cheat Sheet

- **\`ValueError\`:** Right type, invalid value (e.g., \`int("abc")\`, \`int("3.5")\`).
- **\`TypeError\`:** Wrong type for the operation (e.g., \`int(None)\`, \`"a" + 1\`).
- **\`KeyError\` / \`IndexError\`:** Missing dictionary key or out-of-range sequence index.
- **\`ZeroDivisionError\`:** Dividing or taking modulo by \`0\`.
- **\`FileNotFoundError\`:** Trying to open a path that does not exist in read mode.

> [!TIP]
> Python favors **EAFP** (*"Easier to Ask for Forgiveness than Permission"*): try \`int(raw)\` and catch \`ValueError\` rather than writing fragile pre-checks like \`raw.isdigit()\` (which fails on \`"-5"\` and \`" 80 "\`).

### Quick Interview & Revision Q&A

:::qa Why does \`parse_port(None)\` need \`except (TypeError, ValueError):\` instead of just \`ValueError\`?
Because \`int("abc")\` receives a \`str\` with bad content (\`ValueError\`), whereas \`int(None)\` receives an unsupported type (\`TypeError\`). Catching a tuple of both handles both invalid inputs cleanly.
:::

:::qa When does the \`else\` block of a \`try\` statement run vs. \`finally\`?
\`else\` runs when control reaches the end of \`try\` without an exception, \`break\`, \`continue\` or \`return\`. Python runs \`finally\` on those exit paths too. An abrupt process termination or power loss can still prevent cleanup.
:::

:::qa Why is a bare \`except:\` clause considered an anti-pattern?
It catches \`BaseException\` subclasses like \`KeyboardInterrupt\` (Ctrl+C) and \`SystemExit\`, plus programming bugs like \`NameError\` and \`AttributeError\`, making failures invisible and hard to debug.
:::
`,

  "py-13": `
## Files and Paths with \`pathlib\` — Complete Guide

Programs persist data by reading and writing files on disk. Modern Python uses the **\`pathlib.Path\`** class to build cross-platform paths safely and the **\`with\` statement** (context manager) to guarantee files are always closed—even if an error occurs mid-read.

> [!NOTE]
> Specify the actual encoding of the input. These examples create UTF-8 files and read them back as UTF-8. Reading with a different encoding may produce garbled text or a decoding error. Defaults vary across Python versions and environments.

### File Modes & \`pathlib.Path\` Cheat Sheet

| Mode / Method | Behavior on Existing File | Behavior if File Missing | Best For |
| --- | --- | --- | --- |
| \`"r"\` (default) | Reads from start | Raises \`FileNotFoundError\` | Reading logs, configs, data |
| \`"w"\` | **Truncates (erases!)** contents | Creates new file | Writing fresh output |
| \`"a"\` | Keeps contents; writes at end | Creates new file | Appending log entries |
| \`"x"\` | Raises \`FileExistsError\` | Creates new file | Safe creation without overwrite |
| \`p.read_text(encoding="utf-8")\` | Returns full file as one \`str\` | Raises \`FileNotFoundError\` | Small files |
| \`p.write_text(s, encoding="utf-8")\` | Overwrites file with \`s\` | Creates new file | Small files |

### Streaming Line-by-Line with \`with\`

Reading one line at a time uses memory for buffering and the current line. The \`read_tasks\` function below also keeps all returned strings, so its memory grows with the result. To handle a large file with bounded memory, process each line and discard it before reading the next.

\`\`\`python
from pathlib import Path

# Compose portable paths with the / operator (works on Windows, macOS, Linux)
data_dir = Path("notes")
file_path = data_dir / "tasks.txt"

# Create a private directory so the example cannot overwrite your tasks.txt.
from tempfile import TemporaryDirectory
demo = TemporaryDirectory()
p = Path(demo.name) / "tasks.txt"
p.write_text("  Read \\n\\n Code\\n", encoding="utf-8")

def read_tasks(path):
    with path.open("r", encoding="utf-8") as stream:
        return [line.strip() for line in stream if line.strip()]

print(read_tasks(p))  # ['Read', 'Code']

# Inspect raw newlines with repr()
with p.open("r", encoding="utf-8") as stream:
    for line in stream:
        print(repr(line))
# '  Read \\n'
# '\\n'
# ' Code\\n'
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
from pathlib import Path

# Continue in the same session using the temporary file p from the example above.
# WRONG: opening a file without 'with' risks leaking file handles on exceptions
f = p.open(encoding="utf-8")
data = f.read()
f.close()  # skipped if an error happened above!

# RIGHT: 'with' automatically closes the file when leaving the block
with p.open("r", encoding="utf-8") as f:
    data = f.read()

# In an ordinary string literal, a backslash can start an escape sequence.
# bad_path = "data\\new_file.txt"   # \\n is interpreted as a newline!

# RIGHT: use pathlib.Path and /
good_path = Path("data") / "new_file.txt"
demo.cleanup()  # Remove only the temporary example directory after closing its files.
\`\`\`

> [!WARNING]
> **Opening a file in \`"w"\` mode immediately wipes its existing contents** to zero bytes, even before you call \`.write()\`. Never open a file with \`"w"\` just to inspect it!

### Useful \`Path\` Properties & Edge Cases

- **Inspection:** \`p.exists()\`, \`p.is_file()\`, \`p.name\` (\`"tasks.txt"\`), \`p.stem\` (\`"tasks"\`), \`p.suffix\` (\`".txt"\`), \`p.parent\`.
- **Creating directories:** \`p.parent.mkdir(parents=True, exist_ok=True)\` safely creates any missing parent folders before writing.
- **Blank lines:** A blank line in a text file is \`"\\n"\` (truthy!), not \`""\`. Always check \`if line.strip():\` to skip blank or whitespace-only lines.

> [!TIP]
> Distinguish a **missing file** (\`FileNotFoundError\`) from an **empty file** (\`[]\`): handle \`FileNotFoundError\` explicitly so users know whether their file path is wrong versus simply having zero entries.

### Quick Interview & Revision Q&A

:::qa Why is iterating \`for line in stream:\` preferred over \`stream.readlines()\`?
\`stream.readlines()\` loads every line into a list in RAM all at once (\`O(file size)\` memory). Iterating over \`stream\` lazily reads one line at a time (\`O(line length)\` memory), so it handles huge files smoothly.
:::

:::qa What is the difference between file modes \`"w"\` and \`"a"\`?
\`"w"\` (write) truncates an existing file to zero bytes before writing. \`"a"\` (append) preserves existing contents and writes new data at the end of the file.
:::

:::qa Why does \`Path("a") / "b.txt"\` work if \`/\` is normally division?
\`pathlib.Path\` overloads the \`/\` operator (\`__truediv__\`) to join path segments using the operating system's native separator (\`\\\` on Windows, \`/\` on POSIX).
:::
`,

  "py-14": `
## Modules, Standard Library and Virtual Environments — Complete Guide

A module is a unit of Python code with its own namespace. You can create one by saving functions in a \`.py\` file. Python also supports built-in and compiled modules. The standard library includes \`math\`, \`statistics\`, \`pathlib\`, \`json\` and \`datetime\`.

> [!NOTE]
> \`import math\` loads the module and binds the **module object** to the name \`math\`, so you access its members as \`math.ceil\` and \`math.pi\`. \`from math import ceil\` binds \`ceil\` directly in your current namespace.

### Import Styles Compared

| Syntax | How You Call It | Pros | Watch Out For |
| --- | --- | --- | --- |
| \`import math\` | \`math.ceil(x)\` | Makes the origin visible | A later assignment to \`math\` can hide the module |
| \`from math import ceil\` | \`ceil(x)\` | Concise for frequently used helpers | Can shadow local names |
| \`import statistics as stats\` | \`stats.median(xs)\` | Short alias for long module names | Stick to standard aliases (\`np\`, \`pd\`) |
| \`from math import *\` | \`ceil(x)\` | — | **Avoid!** Pollutes namespace & breaks linters |

### Using the Standard Library & Exact Integer Math

\`\`\`python
import math
import statistics

samples = [1, 2, 8]
print("Median:", statistics.median(samples))   # Median: 2
print("Mean ceil:", math.ceil(statistics.mean(samples)))  # Mean ceil: 4

def batches(items, size):
    """For small examples use a nonnegative integer count and positive integer batch size."""
    return math.ceil(items / size)

print(batches(9, 4))   # 3  (4 + 4 + 1)
print(batches(8, 4))   # 2  (4 + 4)
print(batches(0, 7))   # 0

# Exact integer ceiling division (avoids float precision loss on huge ints!)
def batches_exact(items, size):
    return (items + size - 1) // size
\`\`\`

### Virtual Environments (\`.venv\`) Workflow

When you install third-party libraries with \`pip\`, always isolate them inside a project-local virtual environment so two projects never fight over conflicting package versions.

\`\`\`powershell
# Windows PowerShell. Call the environment interpreter directly. No activation is needed.
py -m venv .venv
.\\.venv\\Scripts\\python.exe -m pip install requests
.\\.venv\\Scripts\\python.exe stats_demo.py  # Save the earlier example under this name first.
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: naming your own script 'json.py', 'math.py', or 'random.py'
# In a typical script invocation, the script directory appears early in sys.path.
# A local json.py may hide the library module. Built-ins and cached imports can behave differently.

# RIGHT: use descriptive filenames like 'parse_orders.py' or 'stats_demo.py'

# WRONG: forgetting the module prefix after 'import math'
import math
# print(pi)          # NameError: name 'pi' is not defined

# RIGHT: qualify with the module name
print(math.pi)       # 3.141592653589793
\`\`\`

> [!WARNING]
> **Integer precision.** The result of integer \`/\` is a float. On typical binary64 systems, \`(2 ** 53 + 1) / 1\` rounds to \`2 ** 53\` before \`ceil\` can act. For nonnegative integer counts and positive integer batch sizes, \`(items + size - 1) // size\` avoids this rounding.

### Module Execution Guard (\`__name__\`)

When you put reusable functions and demo code in the same \`.py\` file, wrap the demo in \`if __name__ == "__main__":\` so importing the module from another file does not trigger the demo output.

> [!TIP]
> Ignore \`.venv/\` in version control. Record the Python version and dependencies. \`python -m pip freeze > requirements.txt\` records installed package versions but does not capture the operating system, all build details or the interpreter itself.

### Quick Interview & Revision Q&A

:::qa What happens if you name your script \`random.py\` and write \`import random\` inside it?
A local \`random.py\` can hide the library module. During import, the local file may run a second time under the name \`random\` before its definitions are ready. Inspect \`random.__file__\` to see which file was loaded, then rename the conflicting script.
:::

:::qa Why should you use a virtual environment (\`.venv\`) instead of installing packages globally?
A virtual environment normally has its own installed packages. It uses the interpreter chosen when you create it. To use another Python version, create an environment with that interpreter.
:::

:::qa What is the purpose of \`if __name__ == "__main__":\`?
When Python runs a file directly or selects a module as the entry point with \`python -m\`, that top-level code gets the name \`__main__\`. An ordinary import gives the module its import name, so the guarded demo is skipped.
:::
`,

  "py-15": `
## JSON Parsing and Structural Validation — Complete Guide

**JSON (JavaScript Object Notation)** is a common text format for APIs, configuration and exports. Python’s \`json\` module converts between text and Python values. A document can be syntactically valid and still lack the fields you need.

> [!NOTE]
> Remember the **"s"** in the function names: \`json.loads(text)\` and \`json.dumps(obj)\` operate on **s**trings, whereas \`json.load(file)\` and \`json.dump(obj, file)\` operate directly on open file streams.

### JSON ↔ Python Type Mapping

| JSON Type | JSON Example | Python Type | Python Example |
| --- | --- | --- | --- |
| Object | \`{"name": "Ada"}\` | \`dict\` | \`{"name": "Ada"}\` |
| Array | \`[1, 2, 3]\` | \`list\` | \`[1, 2, 3]\` |
| String | \`"hello"\` | \`str\` | \`"hello"\` |
| Number | \`42\`, \`3.14\` | \`int\`, \`float\` | \`42\`, \`3.14\` |
| Boolean | \`true\`, \`false\` | \`bool\` | \`True\`, \`False\` |
| Null | \`null\` | \`NoneType\` | \`None\` |

### Defensive Parsing & Shape Validation

The helper accepts text. It returns an empty list for a decoding error or unexpected root type and skips invalid rows. This forgiving policy makes malformed input look like an empty result. If the distinction matters, report the error separately. The default decoder also accepts some extensions such as \`NaN\`, so parsing alone is insufficient for strict JSON validation.

\`\`\`python
import json

def extract_names(raw):
    """Return string 'name' fields from a JSON array of objects."""
    try:
        rows = json.loads(raw)
    except json.JSONDecodeError:
        return []
    if not isinstance(rows, list):
        return []
    return [
        row["name"]
        for row in rows
        if isinstance(row, dict) and isinstance(row.get("name"), str)
    ]

payload = '[{"name": "Ada"}, null, {}, {"name": 5}, {"name": "Grace"}]'
print(extract_names(payload))      # ['Ada', 'Grace']
print(extract_names("not json"))   # []
print(extract_names('{"a": 1}'))   # []

# Serializing Python objects back to formatted JSON text
print(json.dumps({"user": "Ada", "active": True, "note": None}, indent=2))
# {
#   "user": "Ada",
#   "active": true,
#   "note": null
# }
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
import json

# WRONG: single quotes and trailing commas are NOT valid JSON!
# json.loads("{'name': 'Ada',}")   # JSONDecodeError!

# RIGHT: JSON strictly requires double quotes and no trailing commas
user = json.loads('{"name": "Ada"}')
print(user["name"])                # Ada

# WRONG: calling .get() on an element without checking it is a dict
# rows = json.loads("[null]")
# rows[0].get("name")              # AttributeError: 'NoneType' object has no attribute 'get'

# RIGHT: guard with isinstance(row, dict) first
rows = json.loads("[null]")
safe = [r.get("name") for r in rows if isinstance(r, dict)]
print(safe)                        # []
\`\`\`

> [!WARNING]
> **JSON object keys are always strings.** When you serialize \`{1: "one"}\` with \`json.dumps()\`, the integer key \`1\` silently becomes the string \`"1"\`. Sets, tuples (converted to JSON arrays), and \`datetime\` objects are not natively round-tripped by JSON.

### Edge Cases & Practical Tips

- **\`json.loads("null")\`** returns Python \`None\`, whereas \`json.loads('"null"')\` returns the 4-character string \`"null"\`.
- **Non-ASCII characters.** \`json.dumps("München", ensure_ascii=False)\` keeps the letter ü in the returned Python string. To write UTF-8 bytes, specify \`encoding="utf-8"\` when opening the output text file.
- **Deterministic output:** Pass \`sort_keys=True\` to \`json.dumps()\` when comparing JSON snapshots in tests or version control.

> [!TIP]
> A JSON document can also consist of a number, Boolean or null value. For example, \`json.loads("42")\` produces the integer 42. Check the root against the contract for the specific input.

### Quick Interview & Revision Q&A

:::qa What is the difference between \`json.loads()\` and \`json.load()\`?
\`json.loads()\` accepts JSON in a string, bytes or bytearray. \`json.load()\` reads from a file-like object. Neither interface gives you a stream of individually decoded rows by default.
:::

:::qa Why does \`json.loads("{'a': 1}")\` fail with \`JSONDecodeError\`?
The JSON specification strictly requires **double quotes** (\`"\`) around all object keys and string values—single quotes are valid in Python literals, not in JSON.
:::

:::qa What happens if you try to \`json.dumps()\` a Python \`set\`?
\`json.dumps({1, 2})\` raises \`TypeError: Object of type set is not JSON serializable\`. Convert it to a \`list\` (e.g., \`sorted(my_set)\`) before serializing.
:::
`,

  "py-16": `
## Project 2 · Expense Ledger Pipeline — Complete Guide

This example decodes JSON, validates each row and groups amounts by tag. These are processing steps within a data pipeline. In a full ETL workflow, extract, transform and load describe reading from a source, changing the data and writing to a destination.

> [!NOTE]
> This example assumes one currency with 100 cents per unit. Use integer cents so addition is exact. When a calculation involves fractional cents, specify a rounding rule and when to apply it. Keep different currencies separate.

### The Three Pipeline Stages

| Stage | Responsibility | Failure Handling |
| --- | --- | --- |
| **1. Decode** | Parse JSON text with \`json.loads()\` and check root is a \`list\` | Return \`{}\` on \`JSONDecodeError\` or non-list root |
| **2. Validate** | Verify each row is a \`dict\`, \`tag\` is a nonblank \`str\`, \`cents\` is a nonnegative \`int\` (not \`bool\`) | \`continue\` (skip bad rows without crashing) |
| **3. Aggregate** | Normalize key (\`tag.strip()\`) and accumulate \`totals[key] = totals.get(key, 0) + cents\` | Exact integer addition; zero-cent rows still recorded |

### Complete Worked Ledger Implementation

\`\`\`python
import json

def ledger(raw):
    """Aggregate total cents per trimmed nonblank tag from a JSON array."""
    # Stage 1: Decode and verify root container
    try:
        rows = json.loads(raw)
    except json.JSONDecodeError:
        return {}
    if not isinstance(rows, list):
        return {}

    # Stage 2 & 3: Validate each record and accumulate exact cents
    totals = {}
    for row in rows:
        if not isinstance(row, dict):
            continue
        tag = row.get("tag")
        amount = row.get("cents")
        if not isinstance(tag, str) or not tag.strip():
            continue
        if type(amount) is int and amount >= 0:
            key = tag.strip()
            totals[key] = totals.get(key, 0) + amount
    return totals

sample = '[{"tag": " bus ", "cents": 150}, {"tag": "bus", "cents": 75}, {"tag": "bad", "cents": true}]'
summary = ledger(sample)
print(summary)  # {'bus': 225}

# Formatting belongs strictly at the display edge
for tag, cents in summary.items():
    print(f"{tag}: {cents // 100}.{cents % 100:02d}")
# bus: 2.25
\`\`\`

### Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: isinstance(True, int) is True because bool subclasses int in Python!
print(isinstance(True, int))     # True! JSON {"cents": true} would add 1 cent!

# RIGHT: check exact type with 'type(amount) is int' (or 'isinstance(x, int) and not isinstance(x, bool)')
amount = True
print(type(amount) is int)       # False — safely rejected!

# WRONG: checking truthiness of amount drops valid 0-cent entries!
# if amount and amount >= 0:     # BUG: 0 is falsy and gets skipped!

# RIGHT: explicitly check type and range
amount = 0
print(type(amount) is int and amount >= 0)  # True
\`\`\`

> [!WARNING]
> **The \`bool\`-is-an-\`int\` gotcha:** In Python, \`bool\` is a subclass of \`int\` (\`True == 1\`, \`False == 0\`). Whenever you validate JSON numbers that must be integers, always guard against booleans using \`type(x) is int\` or \`isinstance(x, int) and not isinstance(x, bool)\`.

### Edge-Case Audit Checklist

- **Malformed JSON or wrong root:** \`ledger("bad")\` and \`ledger("{}")\` both return \`{}\`.
- **Whitespace-only tags:** \`"   ".strip()\` is \`""\` (falsy), so blank tags are rejected.
- **Zero vs. negative amounts:** \`0\` is accepted (creates/keeps the category key with \`0\`), while \`-2\` is skipped.
- **Formatting cents:** Use \`f"{cents // 100}.{cents % 100:02d}"\` so \`205\` cents prints as \`2.05\` rather than \`2.5\`.

> [!TIP]
> Count rejected records and report why they failed. In production, explicitly check that accepted and rejected counts add up to the number of input rows. Python can omit \`assert\` statements under optimization. Report malformed input separately from a valid empty ledger.

### Quick Interview & Revision Q&A

:::qa Why does \`isinstance(True, int)\` return \`True\` in Python?
For historical compatibility, Python's \`bool\` type inherits from \`int\` (\`issubclass(bool, int)\` is \`True\`). Using \`type(x) is int\` excludes booleans when validating strict integer fields.
:::

:::qa Why keep financial totals in integer cents rather than floats?
A binary float cannot represent many decimal amounts exactly. The difference may be tiny, but repeated calculations or rounding at a boundary can expose it. Whole cents add exactly as integers. Use a defined decimal rounding policy for operations such as dividing a bill.
:::

:::qa Why does \`f"{total // 100}.{total % 100:02d}"\` need the \`:02d\` format specifier?
Without \`:02d\`, \`105\` cents (\`105 % 100 == 5\`) would display as \`1.5\` instead of \`1.05\`. Zero-padding to 2 digits guarantees correct cent formatting.
:::
`
});
