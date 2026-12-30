// Rich, self-contained tutorial articles for Python lessons py-17 through py-32.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "py-17": `
## Python Classes and Instances — Complete Guide

A **class** defines a type that groups data and behavior. Calling \`Playlist("Focus")\` makes an instance. Two playlists can hold separate song lists or share one. Where you create and assign the list determines which happens.

> [!NOTE]
> When you call \`a.tick()\`, Python automatically passes the instance \`a\` as the first argument (\`self\`). That is why every regular instance method declares \`self\` as its first parameter even though callers do not pass it explicitly.

### 1. Class Attributes vs. Instance Attributes

| Attribute Kind | Where Defined | Stored On | Shared Across Instances? | Typical Use |
| --- | --- | --- | --- | --- |
| **Instance attribute** | Typically assigned with \`self.x = ...\` | Often the instance dictionary, or a slot | Each instance can hold its own reference | State such as \`songs\` |
| **Class attribute** | Directly in the class body | The class object itself | Yes (shared by all instances) | Constants, defaults, shared counters |

### 2. Complete Working Example

\`\`\`python
class Playlist:
    platform = "TechHub Audio"      # class attribute (shared constant)

    def __init__(self, name):
        self.name = name            # instance attribute
        self.songs = []             # fresh list per instance

    def add(self, title):
        self.songs.append(title)
        return len(self.songs)

    def summary(self):
        return f"{self.name}: {len(self.songs)} track(s)"

rock = Playlist("Focus")
jazz = Playlist("Late Night")
print(rock.add("Track A"))          # 1
print(rock.add("Track B"))          # 2
print(rock.summary())               # Focus: 2 track(s)
print(jazz.summary())               # Late Night: 0 track(s)
print(rock.songs is jazz.songs)     # False
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: mutable list defined on the class is shared by EVERY instance
class BrokenPlaylist:
    songs = []
    def add(self, title):
        self.songs.append(title)

a, b = BrokenPlaylist(), BrokenPlaylist()
a.add("Intro")
print(b.songs)                      # ['Intro'] — leaked into b!

# RIGHT: initialize mutable attributes inside __init__
class SafePlaylist:
    def __init__(self):
        self.songs = []
    def add(self, title):
        self.songs.append(title)
        return len(self.songs)

c, d = SafePlaylist(), SafePlaylist()
c.add("Intro")
print(d.songs)                      # [] — isolated per instance
\`\`\`

> [!WARNING]
> \`__init__\` must return \`None\` (never return a value). Its job is to initialize an already-created object, not to construct and return a different one.

### 4. Complexity & Edge Cases

- **Attribute lookup.** For ordinary fields in this playlist, Python looks for the instance value before the class default. A property can take precedence over an instance dictionary entry. Accessing a property can even run code, so a constant-time estimate does not cover every attribute.
- **Method return values:** \`list.append()\` returns \`None\`, so methods like \`add()\` must compute and return \`len(self.songs)\` explicitly if callers expect the updated count.
- **Shadowing:** Assigning \`obj.platform = "Custom"\` creates an instance attribute that shadows the class attribute on \`obj\` without mutating the class for other instances.

### 5. Quick Interview & Revision Q&A

:::qa What is the difference between \`__new__\` and \`__init__\`?
\`__new__\` allocates and returns the new object instance; \`__init__\` receives that newly created instance as \`self\` and populates its initial attributes. In everyday Python you only write \`__init__\`.
:::

:::qa Why is \`self\` just a convention rather than a reserved keyword?
Python passes the receiver as the first positional argument regardless of parameter name, so \`self\` is a strong community convention (PEP 8) rather than a syntax keyword. Always name it \`self\` so readers and linters recognize instance methods immediately.
:::

:::qa How do you check whether two instances accidentally share the same list?
Use identity comparison: \`a.songs is b.songs\`. It should evaluate to \`False\` for per-instance collections.
:::
`,

  "py-18": `
## Dataclasses and Type Hints — Complete Guide

Python **type hints** document the expected types of variables, parameters, and return values for humans, editors, and static type checkers like \`mypy\` or \`pyright\`. The \`@dataclass\` decorator uses those field annotations to auto-generate \`__init__\`, \`__repr__\`, and value-based \`__eq__\`—eliminating boilerplate for data-holding classes.

> [!NOTE]
> Type hints alone do not check the arguments. In the example below \`Product("Pen", "free")\` still raises \`TypeError\` because \`__post_init__\` explicitly checks the types before comparing the values with zero. A static checker can warn before you run it. Range checks alone would allow a positive fractional price, so validate integer types separately when required.

### 1. Standard Class vs. \`@dataclass\` vs. \`@dataclass(frozen=True)\`

| Feature | Plain \`class\` | \`@dataclass\` | \`@dataclass(frozen=True)\` |
| --- | --- | --- | --- |
| Auto \`__init__\` & \`__repr__\` | No (manual) | Yes | Yes |
| Value-based \`==\` | No (defaults to identity \`is\`) | Yes | Yes |
| Reassign fields (\`p.qty = 2\`) | Allowed | Allowed | Raises \`FrozenInstanceError\` |
| Hashable (usable as \`dict\` key / \`set\` item) | By identity | No (unhashable) | Yes (if all fields are hashable) |

### 2. Complete Working Example

\`\`\`python
from dataclasses import dataclass, field

@dataclass(frozen=True)
class Product:
    name: str
    cents: int
    qty: int = 1
    tags: tuple[str, ...] = ()

    def __post_init__(self) -> None:
        if type(self.cents) is not int or type(self.qty) is not int:
            raise TypeError("cents and qty must be integers")
        if self.cents < 0 or self.qty < 1:
            raise ValueError("cents must be >= 0 and qty must be >= 1")

    def total(self) -> int:
        return self.cents * self.qty

pen = Product("Pen", 25)
pad = Product("Pad", 80, qty=3, tags=("office", "paper"))
print(pen)                          # Product(name='Pen', cents=25, qty=1, tags=())
print(pad.total())                  # 240
print(pen == Product("Pen", 25, 1)) # True
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
from dataclasses import dataclass, field

# WRONG: mutable default list raises ValueError at class definition time!
# @dataclass
# class Cart:
#     items: list[str] = []

# RIGHT: use default_factory so each instance gets a fresh list
@dataclass
class Cart:
    items: list[str] = field(default_factory=list)

a, b = Cart(), Cart()
a.items.append("Book")
print(a.items, b.items)             # ['Book'] []
\`\`\`

> [!WARNING]
> \`frozen=True\` blocks ordinary field reassignment and deletion. It does not freeze the objects inside the fields. A tuple can still contain a mutable list. The example uses a tuple of strings to avoid that problem.

### 4. Ordering Rules & Edge Cases

- **Field order.** For positional initializer parameters, put required fields before defaulted ones, including inherited fields. Keyword-only fields can follow a different order.
- **\`__post_init__\` on frozen classes:** Validation works normally; if you need to normalize a field inside \`__post_init__\` on a frozen class, use \`object.__setattr__(self, "name", self.name.strip())\`.
- **Slots.** \`slots=True\` can reduce per-instance memory by storing fields in slots. Instances can still have a dictionary if a base class provides one.

### 5. Quick Interview & Revision Q&A

:::qa What methods does \`@dataclass\` generate by default?
It generates \`__init__\`, \`__repr__\`, and \`__eq__\`. Setting \`order=True\` also generates \`__lt__\`, \`__le__\`, \`__gt__\`, and \`__ge__\` comparing fields in declaration order.
:::

:::qa Why does \`@dataclass\` forbid \`items: list[str] = []\`?
Because a default value in the class body would be evaluated once and shared across every instance. \`field(default_factory=list)\` calls \`list()\` fresh for each new object.
:::

:::qa When should you use \`frozen=True\`?
Use it for value objects (coordinates, money amounts, configuration snapshots, cache keys) that should never silently mutate after creation and may need to live inside a \`set\` or \`dict\`.
:::
`,

  "py-19": `
## Composition and Interfaces — Complete Guide

**Composition** builds complex behavior by combining small, focused collaborators instead of inheriting from deep class hierarchies. Passing a collaborator (such as a function or object) into another function or class is called **dependency injection**—and in Python, the required shape of that collaborator is its **interface** (often just a callable or a \`typing.Protocol\`).

> [!NOTE]
> Think of power outlets and plugs: a lamp does not care whether electricity comes from solar panels, a wall socket, or a test battery—only that the plug matches the interface. Passing \`send\` into \`notify(values, send)\` works the same way.

### 1. Inheritance vs. Composition

| Dimension | Inheritance (\`"is-a"\`) | Composition (\`"has-a"\` / Dependency Injection) |
| --- | --- | --- |
| Coupling | A subclass depends on the behavior promised by its base | A client can depend on a small interface |
| Changing behavior | Choose another implementation of the base type | Supply a different collaborator |
| Unit testing | Test inherited behavior and overridden methods together | Supply a fake such as \`log.append\` |
| Best suited for | Genuine subtype hierarchies | Pipelines, notifications, storage backends, loggers |

### 2. Complete Working Example (Callable & Protocol Interfaces)

\`\`\`python
from typing import Callable, Protocol

def notify(values: list[int], send: Callable[[str], None]) -> int:
    count = 0
    for n in values:
        if n < 0:
            send(f"Alert {n}")
            count += 1
    return count

# Production: print or push to a webhook
# Test: inject list.append to capture messages without network calls
captured = []
sent = notify([-1, 4, -7, 0], captured.append)
print(sent, captured)               # 2 ['Alert -1', 'Alert -7']

# Structural interface with Protocol (duck typing with static checks)
class Notifier(Protocol):
    def send(self, msg: str) -> None: ...

class MemoryNotifier:
    def __init__(self) -> None:
        self.outbox: list[str] = []
    def send(self, msg: str) -> None:
        self.outbox.append(msg)

inbox = MemoryNotifier()
sink: Notifier = inbox  # A type checker can verify that MemoryNotifier provides send.
notify([-3], sink.send)
print(inbox.outbox)                 # ['Alert -3']
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: parentheses call print() immediately and pass None instead of the function!
# notify([-1, -2], print())   # TypeError: 'NoneType' object is not callable

# RIGHT: pass the function object itself without parentheses
notify([-1, -2], print)
# Output:
# Alert -1
# Alert -2
\`\`\`

> [!TIP]
> Bound methods like \`captured.append\` are first-class callables in Python. Passing \`captured.append\` as a test double avoids writing throwaway wrapper functions.

### 4. Design Edge Cases

- **External dependencies.** A network call can slow tests or fail independently of the logic. A clock makes tests sensitive to timing. Accept a small callable when you need control over these effects.
- **Over-abstracting:** You do not need an abstract base class for a single-method dependency—a plain function or \`Callable\` is simpler and more Pythonic.
- **Boundary values:** In \`notify\`, \`0\` is not negative (\`n < 0\`), so verify boundary inputs like \`0\` and \`[]\` explicitly.

### 5. Quick Interview & Revision Q&A

:::qa What is duck typing, and how does \`typing.Protocol\` relate to it?
Duck typing checks behavior at call time ("if it has \`.send()\`, use it") rather than requiring inheritance from a common base class. \`typing.Protocol\` brings that exact structural check to static type checkers without forcing runtime inheritance.
:::

:::qa Why does \`notify(values, send)\` make testing easier than calling \`print\` inside \`notify\`?
Because tests can pass \`captured.append\` and assert directly on the \`captured\` list without redirecting \`stdout\` or touching external services.
:::
`,

  "py-20": `
## Automated Tests in Python — Complete Guide

Automated tests run examples and check results against expectations. A test can catch a regression when it exercises the affected behavior and checks the right outcome. Run these examples without \`-O\` so the assertions execute.

> [!NOTE]
> A useful pattern is **Arrange → Act → Assert**. Set up an input, run the function and check the outcome. You might compare an exact value, allow a numerical tolerance or check for an exception.

### 1. What Makes a Strong Test Suite?

| Test category | Example for \`is_even\` or \`clamp\` | Possible failure |
| --- | --- | --- |
| **Happy path** | \`is_even(4) is True\`, \`is_even(3) is False\` | Inverted condition or constant return |
| **Zero / identity** | \`is_even(0) is True\` | Truthiness bug (\`if n and n % 2 == 0\`) |
| **Negative numbers** | \`is_even(-2) is True\`, \`is_even(-3) is False\` | Sign bug (\`n >= 0 and n % 2 == 0\`) |
| **Boundaries** | \`clamp(0)\`, \`clamp(100)\`, \`clamp(-1)\`, \`clamp(101)\` | Off-by-one (\`<\` vs \`<=\`) |
| **Error path** | Call \`clamp(10, lo=50, hi=10)\` and expect \`ValueError\` | Missing input validation |

### 2. Complete Working Example (Table-Driven Tests)

\`\`\`python
def clamp(n: int, lo: int = 0, hi: int = 100) -> int:
    if lo > hi:
        raise ValueError("lo must be <= hi")
    return max(lo, min(n, hi))

def test_clamp():
    cases = [
        (-5, 0),    # below lower bound
        (0, 0),     # exact lower bound
        (42, 42),   # interior value
        (100, 100), # exact upper bound
        (150, 100), # above upper bound
    ]
    for raw, expected in cases:
        actual = clamp(raw)
        assert actual == expected, f"clamp({raw}) returned {actual}, expected {expected}"

    try:
        clamp(10, lo=50, hi=10)
        assert False, "expected ValueError when lo > hi"
    except ValueError:
        pass

test_clamp()
print("All clamp tests passed!")    # All clamp tests passed!
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG 1: using assert for runtime input validation (can be stripped with python -O!)
def withdraw_bad(balance, amount):
    assert amount > 0
    return balance - amount

# RIGHT 1: raise explicit ValueError in production code; reserve assert for tests
def withdraw_good(balance, amount):
    if amount <= 0:
        raise ValueError("amount must be positive")
    return balance - amount

# WRONG 2: assert (condition, "msg") is a non-empty tuple — ALWAYS Truthy!
# assert (1 == 2, "math broke")     # Never fails!

# RIGHT 2: no parentheses around the assert expression and message
assert 1 + 1 == 2, "addition failed"
\`\`\`

> [!WARNING]
> Checking \`assert fn(0)\` passes if \`fn(0)\` returns \`1\` or \`"yes"\`! When testing boolean functions, use \`assert fn(0) is True\` and \`assert fn(3) is False\` so non-boolean truthy values cannot slip through.

### 4. Testing Principles & Edge Cases

- **Mutation testing mindset:** Ask yourself, *"If I subtly break one operator (\`<=\` → \`<\`, remove \`0\` handling), does at least one test fail?"*
- **Smallest failing case:** Keep test inputs tiny (e.g., 3-element lists) so failures are immediately obvious without debugging a 500-row fixture.
- **Isolation:** Tests must not depend on execution order or mutate shared global state.

### 5. Quick Interview & Revision Q&A

:::qa Why should you never use \`assert\` to validate user input in production code?
Running Python with the optimize flag (\`python -O\`) strips all \`assert\` statements completely, silently disabling your checks. Use \`if ...: raise ValueError(...)\` instead.
:::

:::qa Why does \`assert fn(0) is True\` catch more bugs than \`assert fn(0) == True\`?
In Python, \`1 == True\` evaluates to \`True\` because \`bool\` is a subclass of \`int\`. Checking \`is True\` verifies both the value and the exact \`bool\` type.
:::

:::qa What is the advantage of table-driven (parametrized) tests?
They keep input/output pairs compact and readable, make adding new edge cases a one-line change, and avoid copy-pasting identical test logic.
:::
`,

  "py-21": `
## Closures and Default Arguments — Complete Guide

In Python, functions are **first-class objects**: you can create them inside other functions, pass them around, and return them. When an inner function remembers variables from its enclosing function's scope even after the outer function has returned, that combination of function + captured environment is a **closure**.

> [!NOTE]
> Python resolves names using the **LEGB** rule: **L**ocal → **E**nclosing → **G**lobal → **B**uilt-in. A closure captures variables from the **Enclosing** scope in cell objects (\`fn.__closure__\`).

### 1. Reading vs. Rebinding Enclosing Variables

| Operation Inside Inner Function | Keyword Needed? | Behavior |
| --- | --- | --- |
| Read enclosing variable (\`return x * factor\`) | None | Reads the captured cell value |
| Mutate enclosing mutable (\`items.append(x)\`) | None | Modifies the object in place (no rebinding) |
| Reassign enclosing variable (\`count += 1\`) | \`nonlocal count\` | Rebinds the variable in the enclosing scope |
| Assign without \`nonlocal\` | No keyword | \`count = 1\` creates a local binding. \`count += 1\` first reads that local name and fails if it is still unbound. |

### 2. Complete Working Example

\`\`\`python
def make_counter(start: int = 0, step: int = 1):
    count = start

    def next_value() -> int:
        nonlocal count
        count += step
        return count

    return next_value

a = make_counter(5)
b = make_counter(0, step=10)
print(a(), a(), a())                # 6 7 8
print(b(), b())                     # 10 20
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

#### Mistake A: Mutable Default Argument
Default argument expressions are evaluated **once at function definition time**, not on each call.

\`\`\`python
# WRONG: the same list is reused across every call that omits items
def collect_bad(x, items=[]):
    items.append(x)
    return items

print(collect_bad(1))               # [1]
print(collect_bad(2))               # [1, 2] — unexpected state leak!

# RIGHT: use None as sentinel and allocate a fresh list inside
def collect_good(x, items=None):
    if items is None:
        items = []
    items.append(x)
    return items

print(collect_good(1))              # [1]
print(collect_good(2))              # [2]
\`\`\`

#### Mistake B: Late Binding in Loops
\`\`\`python
# WRONG: every lambda captures the SAME loop variable i (final value 2)
funcs_bad = [lambda: i for i in range(3)]
print([f() for f in funcs_bad])     # [2, 2, 2]

# RIGHT: freeze the current value using a default argument
funcs_good = [lambda i=i: i for i in range(3)]
print([f() for f in funcs_good])    # [0, 1, 2]
\`\`\`

> [!TIP]
> Returning \`apply\` returns the function object; returning \`apply()\` invokes it immediately and returns its result. Double-check parentheses when building function factories.

### 4. Quick Interview & Revision Q&A

:::qa When does Python evaluate default parameter values?
Exactly once, when the \`def\` statement executes—not when the function is called. That is why mutable defaults (\`[]\`, \`{}\`) persist mutations across calls.
:::

:::qa What is the difference between \`global\` and \`nonlocal\`?
\`global\` refers to the module namespace. \`nonlocal\` refers to the nearest enclosing function that already binds the name. If no such binding exists, the declaration raises \`SyntaxError\`.
:::

:::qa When should you use a closure vs. a small class?
Use a closure for a single-action stateful helper (counter, rate limiter, configured formatter). Switch to a class when you need multiple related methods or inspectable public attributes.
:::
`,

  "py-22": `
## Iterators and Generators — Complete Guide

An **iterable** is any object you can loop over (like a \`list\`, \`str\`, or \`range\`); calling \`iter(obj)\` returns an **iterator** that produces items one at a time via \`next(it)\` until it raises \`StopIteration\`. A **generator function** uses \`yield\` to build an iterator automatically, pausing execution and preserving local variables between steps.

> [!NOTE]
> A generator can deliver one item at a time. It still keeps local variables alive between yields. A running sum needs only the current total and iterator state, while a generator remembering every distinct value needs an expanding collection.

### 1. Iterable vs. Iterator vs. Generator

| Concept | Protocol / Syntax | Reusable Across Multiple Loops? | Memory for \`N\` Items |
| --- | --- | --- | --- |
| **Reusable iterable** such as \`list\` or \`range\` | \`iter(obj)\` makes a fresh iterator | Yes for these types | A list stores references for all items. A range stores its start, stop and step. |
| **Iterator** | \`__iter__()\` returns itself and \`__next__()\` advances it | Usually one pass | Depends on the retained state and source |
| **Generator function** | \`def f(): yield 1\` | Call again for a new generator | Each generator retains its suspended state |
| **Generator expression** | \`(x * x for x in data)\` | The resulting iterator is single-pass | Keeps the input iterator without materializing all the squares |

### 2. Complete Working Example

\`\`\`python
def running_sum(values):
    total = 0
    for n in values:
        total += n
        yield total

stream = running_sum(iter([2, 3, -1, 4]))
print(next(stream))                 # 2  (paused after first yield)
print(list(stream))                 # [5, 4, 8]  (consumes remaining items)
print(list(stream))                 # [] (exhausted!)

# Safe next() with a fallback default
empty = iter([])
print(next(empty, "DONE"))          # DONE
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: converting an iterator to a list destroys laziness and can OOM on huge files
def first_two_bad(values):
    data = list(values)             # loads ALL items into memory!
    return data[:2]

# RIGHT: pull only what you need with islice or next()
from itertools import islice
def first_two_good(values):
    return list(islice(values, 2))

big_stream = (x * 10 for x in range(10_000_000))
print(first_two_good(big_stream))   # [0, 10] — instant, O(1) memory
\`\`\`

> [!WARNING]
> Never iterate over the same generator twice expecting the same data. If you pass a generator into \`sum(gen)\` and then \`len(list(gen))\`, the second pass sees an empty stream.

### 4. Complexity & Edge Cases

- **Time and space.** With fixed-cost additions, computing all \`N\` running totals takes linear time. Streaming avoids saving all the results unless you call \`list()\` or collect them elsewhere. The original source list still occupies memory.
- **Empty input:** A generator whose loop never executes simply returns immediately, raising \`StopIteration\` on the first \`next()\` and yielding \`[]\` when passed to \`list()\`.
- **\`yield from\`:** Delegates cleanly to a sub-iterable: \`yield from sub_gen\`.

### 5. Quick Interview & Revision Q&A

:::qa What happens when you call a generator function \`g = running_sum([1, 2])\`?
None of the function body runs yet! Python immediately returns a generator object suspended at the top of the function. Execution begins only on the first \`next(g)\`.
:::

:::qa What does \`next(it)\` do when an iterator is exhausted?
It raises \`StopIteration\`. A \`for\` loop catches \`StopIteration\` silently to end the loop; calling \`next(it, default)\` returns \`default\` instead of raising.
:::

:::qa Why does \`list(gen)\` followed by \`list(gen)\` return an empty list the second time?
Because a generator is a single-pass iterator that tracks its execution position and does not buffer or rewind previously yielded values.
:::
`,

  "py-23": `
## Decorators and Argument Forwarding — Complete Guide

A function decorator receives a function and returns the object that will be bound to its name. In this lesson that object is a wrapper. Writing \`@trace\` above a definition works much like assigning \`area = trace(area)\` when the definition executes.

> [!NOTE]
> Always accept \`*args, **kwargs\` in your wrapper and forward them with \`return fn(*args, **kwargs)\`. That lets one decorator wrap functions with any signature—positional, keyword, default, or variable arguments—without losing the return value.

### 1. Anatomy of a Safe Decorator

| Piece | Role | What Breaks If You Omit It |
| --- | --- | --- |
| \`@functools.wraps(fn)\` | Preserves metadata such as the name and documentation and sets \`__wrapped__\` to the original | Introspection may show the wrapper instead |
| \`def wrapper(*args, **kwargs):\` | Accepts any call signature | Fails with \`TypeError\` on keyword or multi-arg functions |
| \`return fn(*args, **kwargs)\` | Forwards arguments **and** returns the result | Original return value is silently replaced by \`None\` |
| \`return wrapper\` | Replaces the decorated function | Decorated name becomes \`None\` |

### 2. Complete Working Example (Call Counter + Parameterized Decorator)

\`\`\`python
from functools import wraps

def counted(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return fn(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@counted
def area(w, h):
    """Compute rectangle area."""
    return w * h

print(area(3, h=4))                 # 12
print(area(5, 2))                   # 10
print(area.__name__, area.calls)    # area 2
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
from functools import wraps

# WRONG: forgets return (silently returns None) and omits @wraps
def trace_bad(fn):
    def wrapper(*args, **kwargs):
        print("calling", fn.__name__)
        fn(*args, **kwargs)         # return value thrown away!
    return wrapper

# RIGHT: preserve metadata with @wraps and return the inner result
def trace_good(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print("calling", fn.__name__)
        return fn(*args, **kwargs)
    return wrapper

@trace_good
def double(x):
    return x * 2

print(double(7))                    # prints "calling double", then 14
print(double.__name__)              # double
\`\`\`

> [!TIP]
> For a configurable decorator, \`@retry(attempts=3)\` first calls a factory that returns a decorator. Python then passes the function to that decorator. The decorator returns a wrapper that remembers the configured number of attempts. Only retry operations that are safe to repeat.

### 4. Stacking Order & Edge Cases

- **Stacking order.** Python evaluates decorator expressions from the top down and applies them from the bottom up. Calling \`f\` reaches the outer wrapper first. It reaches the inner one only if the outer wrapper calls it.

\`\`\`python
from functools import wraps

def announce(label):
    def decorate(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            print(label)
            return fn(*args, **kwargs)
        return wrapper
    return decorate

@announce("outer")
@announce("inner")
def f():
    return 42

print(f())  # Prints outer, then inner, then 42 on separate lines.
\`\`\`

- **Exception transparency:** Unless your decorator is specifically meant to handle errors, let exceptions propagate naturally—or update metrics in \`except\` / \`finally\` and re-raise with bare \`raise\`.

### 5. Quick Interview & Revision Q&A

:::qa When does a decorator function execute—when the function is defined or when it is called?
The decorator itself runs once at **definition time** (when \`def\` executes) to build and return \`wrapper\`. The \`wrapper\` function runs on every **call**.
:::

:::qa What does \`@functools.wraps(fn)\` actually do?
It preserves metadata such as the name, module and docstring. It also sets \`__wrapped__\` so tools such as \`inspect.signature\` can find the original callable. This does not enforce that signature at runtime.
:::

:::qa Why can we attach \`wrapper.calls = 0\` to a function?
User-defined Python functions have an attribute dictionary. This example stores the count there and increments it before the call, so failed attempts count too. Built-in callables do not necessarily allow custom attributes.
:::
`,

  "py-24": `
## Project 3 · Streaming Log Analyzer — Complete Guide

Real production logs can span gigabytes—far too large to load into a single Python \`list\`. A clean **streaming pipeline** splits the problem into two independent stages: a **lazy parser** (generator) that normalizes and validates one line at a time, and a **reducer** (\`collections.Counter\`) that aggregates counts in bounded memory.

> [!NOTE]
> Streaming separates the memory for the current line from the memory for counters. If \`L\` is the longest line and \`K\` the number of allowed labels, budget \`O(L + K)\` additional space assuming fixed-size counters. The example input list is already in memory.

### 1. Pipeline Architecture

| Stage | Input | Output | Responsibility | Memory |
| --- | --- | --- | --- | --- |
| **1. Source** | File or iterator of lines | Raw strings | Read one line at a time | Buffer plus current line |
| **2. Parser (\`levels\`)** | Iterable of lines | Generator of accepted levels | Split, trim and validate | Up to \`O(L)\` for temporary strings |
| **3. Reducer (\`summarize\`)** | Validated stream | Plain \`dict[str, int]\` | Count occurrences via \`Counter\` | \`O(K)\` distinct keys |

### 2. Complete Working Example

\`\`\`python
from collections import Counter

VALID_LEVELS = {"INFO", "WARN", "ERROR"}

def levels(lines):
    for line in lines:
        head, sep, message = line.partition(":")
        level = head.strip().upper()
        if sep and message.strip() and level in VALID_LEVELS:
            yield level

def summarize(lines):
    return dict(Counter(levels(lines)))

raw_logs = iter([
    " info : server started",
    "WARN: disk at 85%: /var",
    "debug: verbose trace",
    "ERROR:   ",
    "malformed line without colon",
    "Error: timeout contacting db",
])

print(summarize(raw_logs))          # {'INFO': 1, 'WARN': 1, 'ERROR': 1}
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
line = "WARN: connection failed: port 5432"

# split itself succeeds, but unpacking more than two parts into two variables fails.
# level, msg = line.split(":")      # ValueError: too many values to unpack (expected 2)

# RIGHT: partition(":") ALWAYS splits into exactly 3 parts at the FIRST colon
head, sep, msg = line.partition(":")
print(head, repr(sep), msg.strip()) # WARN ':' connection failed: port 5432
\`\`\`

> [!TIP]
> \`str.partition(":")\` never raises an unpacking error: if \`":"\` is missing, \`sep\` is \`""\` and \`msg\` is \`""\`, making missing-separator validation a single \`if sep:\` check.

### 4. Complexity & Edge Cases

- **Time complexity.** Processing the text takes linear time in the characters scanned plus a fixed amount per line. The set has only three labels here. Computing the hash of a newly created label still involves reading its characters.
- **Space complexity:** \`O(K)\` for the \`Counter\` (here at most 3 keys!), even when streaming 50 million lines.
- **Blank messages:** \`"ERROR:   "\` has a colon (\`sep == ":"\`) but \`message.strip()\` is empty, so checking \`message.strip()\` rejects it cleanly.
- **Return type contract:** Converting \`Counter\` to \`dict(Counter(...))\` ensures callers receive a standard \`dict\` (raising \`KeyError\` on missing keys instead of silently returning \`0\`).

### 5. Quick Interview & Revision Q&A

:::qa Why use \`str.partition(":")\` instead of \`str.split(":", 1)\`?
\`split(":", 1)\` returns a 1-element list when no colon is present, forcing you to check \`len(parts) == 2\` before unpacking. \`partition(":")\` always returns a 3-tuple \`(head, sep, tail)\`.
:::

:::qa What makes a generator-based log pipeline testable?
Try \`assert list(levels([" warn : x"])) == ["WARN"]\`. An iterator also tests whether counting works without indexing. An exhausted iterator can silently yield nothing on a second pass, so compare the final counts with known expectations too.
:::
`,

  "py-25": `
## Context Managers in Python — Complete Guide

A **context manager** calls the exit method on normal or exceptional block exit after successful entry—even when the code inside a \`with\` block raises an exception or exits early via \`return\`. Files, database transactions, locks, and temporary config overrides all rely on context managers to prevent resource leaks.

> [!NOTE]
> With \`@contextlib.contextmanager\`, everything **before** \`yield\` runs on \`__enter__\`, the yielded value binds to the \`as\` target, and everything in \`finally\` **after** \`yield\` runs on \`__exit__\`.

### 1. Two Ways to Write a Context Manager

| Style | How It Works | Best For |
| --- | --- | --- |
| **Generator (\`@contextmanager\`)** | Yield once inside \`try\` and put cleanup in \`finally\` | Short setup and cleanup routines |
| **Class (\`__enter__\` / \`__exit__\`)** | Implements \`__enter__(self)\` and \`__exit__(self, exc_type, exc, tb)\` | Reusable stateful objects or custom exception suppression |

### 2. Complete Working Example (Restoring Dictionary State)

\`\`\`python
from contextlib import contextmanager

@contextmanager
def temporary(config: dict, key: str, value):
    existed = key in config
    old_value = config.get(key)
    config[key] = value
    try:
        yield config
    finally:
        if existed:
            config[key] = old_value
        else:
            config.pop(key, None)

cfg = {"mode": "prod", "debug": None}
with temporary(cfg, "debug", True):
    print("inside:", cfg)           # inside: {'mode': 'prod', 'debug': True}
print("after:", cfg)                # after: {'mode': 'prod', 'debug': None}

with temporary(cfg, "temp_flag", 1):
    print("added:", cfg["temp_flag"]) # added: 1
print("temp_flag" in cfg)           # False — cleanly removed
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
from contextlib import contextmanager

# WRONG 1: no try/finally around yield — cleanup is SKIPPED if the with-body raises!
@contextmanager
def leaky_session(log):
    log.append("open")
    yield log
    log.append("close")             # never runs on exception!

# WRONG 2: checking old_value is not None fails when the key existed with value None!
    # If an existing value was None, skipping restoration leaves the override in place.

# RIGHT: wrap yield in try/finally and track membership with (key in config)
@contextmanager
def safe_session(log):
    log.append("open")
    try:
        yield log
    finally:
        log.append("close")         # ALWAYS runs
\`\`\`

> [!WARNING]
> A block exception is raised back at the generator’s \`yield\`. Code immediately after it can be skipped. Use \`finally\` for cleanup. If you catch an exception just to log it, re-raise it so the caller sees the failure.

### 4. Nesting & Edge Cases

- **Multiple managers in one \`with\`:** Python lets you combine managers cleanly: \`with open("in.txt") as src, open("out.txt", "w") as dst:\`.
- **Nested overrides:** Two nested \`temporary(cfg, "k", ...)\` blocks automatically unwind in LIFO (stack) order, restoring the outer override first and the original value last.
- **\`__exit__\` return value:** Returning a truthy value from \`__exit__\` **suppresses** the exception; returning \`False\` or \`None\` (the default) lets the exception propagate.

### 5. Quick Interview & Revision Q&A

:::qa What happens if a \`@contextmanager\` generator yields more than once or zero times?
Returning normally before the first yield or yielding again during exit raises \`RuntimeError\`. An exception raised during setup before the first yield can instead propagate directly. Put cleanup for partially acquired resources inside the setup logic.
:::

:::qa Why must \`temporary()\` check \`existed = key in config\` instead of \`old = config.get(key); if old is not None\`?
Because \`config\` might already contain \`{"x": None}\`. Using \`key in config\` distinguishes a key whose stored value is \`None\` from a key that was absent before entering the \`with\` block.
:::
`,

  "py-26": `
## Recursion and Memoization (Caching) — Complete Guide

A recursive function can solve a smaller version of its own problem. For the staircase example, each path ends with a step of one or two. That gives \`ways(n) = ways(n - 1) + ways(n - 2)\`. If you draw the tree for four stairs, \`ways(2)\` appears twice. Memoization stores that answer. The speedup depends on how many different subproblems there are and the work per subproblem.

> [!NOTE]
> Every correct recursive function needs two guarantees: (1) at least one **base case** that stops recursion, and (2) every recursive step must make strict progress toward a base case.

### 1. Plain Recursion vs. Memoized Recursion vs. Iterative DP

| Staircase approach | Time with unit-cost addition | Stack depth | Extra storage in numbers | At 10,000 stairs |
| --- | --- | --- | --- | --- |
| **Plain recursion** | Exponential, bounded above by \`O(2^n)\` | \`O(n)\` | \`O(n)\` frames | Repeats work and risks exceeding the recursion limit |
| **Cached recursion** | \`O(n)\` when needed results stay cached | \`O(n)\` | Up to \`O(n)\` results and stack frames | Still risks exceeding the recursion limit on a cold cache |
| **Iterative** | \`O(n)\` additions | \`O(1)\` | A constant number of growing integers | Avoids recursive calls. Larger integers require more bytes and more work per addition. |

### 2. Complete Working Example (Climbing Stairs with \`@lru_cache\`)

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=128)
def ways(n: int) -> int:
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(5))                      # 8
print(ways(20))                     # 10946
print(ways.cache_info())
# CacheInfo(hits=20, misses=22, maxsize=128, currsize=22)
# The 22 distinct inputs run from -1 through 20, including both base cases.

# Iteration keeps two running values. Their bit lengths grow with n.
def ways_iterative(n: int) -> int:
    if n < 0:
        return 0
    prev, curr = 0, 1
    for _ in range(n):
        prev, curr = curr, prev + curr
    return curr

print(ways_iterative(20))           # 10946
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
from functools import lru_cache

# Without a negative base case the calls descend until Python raises RecursionError.
def ways_bad(n):
    if n == 0:
        return 1
    return ways_bad(n - 1) + ways_bad(n - 2)   # ways_bad(1) calls ways_bad(-1) -> -2 -> ...

# WRONG 2: caching an impure function (depends on clock, randomness, or mutable global)
# @lru_cache
# def current_second():
#     return time.time()            # stale timestamp forever!

# RIGHT: handle n < 0 cleanly and only memoize pure functions with hashable arguments
@lru_cache(maxsize=None)            # or @functools.cache in Python 3.9+
def ways_good(n: int) -> int:
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways_good(n - 1) + ways_good(n - 2)
\`\`\`

> [!WARNING]
> Cache arguments must be hashable. A list fails this requirement. Converting it to a tuple works only when every element is hashable. For example, \`tuple([[1]])\` still contains a list.

### 4. Complexity & Edge Cases

- **Recursion limit.** Check \`sys.getrecursionlimit()\` in your environment. The usable depth depends on the existing stack and implementation. Memoization avoids repeated work but the first descent can still be deep.
- **Bounded cache.** \`maxsize=128\` limits the number of entries, not the bytes held by their arguments and results. An unbounded cache can keep growing. Clear it or choose a bound appropriate to the workload.
- **Inspecting & clearing:** Call \`fn.cache_info()\` to verify hits > 0 and \`fn.cache_clear()\` to reset between tests.

### 5. Quick Interview & Revision Q&A

:::qa Why does \`@lru_cache\` not prevent \`RecursionError\` for \`ways(5000)\`?
Because computing \`ways(5000)\` on a cold cache still descends \`5000 -> 4999 -> ... -> 0\` on the call stack before any base case returns. Use an iterative loop (or warm the cache bottom-up) for deep inputs.
:::

:::qa When is memoization unsafe or misleading?
Whenever a function is **impure**—meaning its output depends on external mutable state, wall-clock time, random numbers, or side effects—because the cache returns the old result without re-running the body.
:::
`,

  "py-27": `
## Algorithms and Performance Measurement — Complete Guide

If you have 1,000 distinct values, a full scan of all earlier items for each new value can make 999 × 1,000 / 2 = 499,500 comparisons. A set lets you check each value against a table instead. With fixed-cost keys and average constant-time membership, the scan takes linear time. Measure elapsed time separately from counting operations.

> [!NOTE]
> Always measure before and after optimizing using repeatable inputs (\`timeit.timeit\`), and remember to include **construction cost** if you only perform a single lookup.

### 1. Membership & Lookup Complexity Cheat Sheet

| Structure and lookup method | Average lookup | Worst lookup | Typical construction cost | Storage |
| --- | --- | --- | --- | --- |
| \`list\` / \`tuple\` | \`O(n)\` | \`O(n)\` | \`O(n)\` | \`O(n)\` |
| \`set\` / \`dict\` | \`O(1)\` | \`O(n)\` (hash collisions) | \`O(n)\` | \`O(n)\` (higher constant factor) |
| Sorted list with \`bisect_left\` and an equality check at the returned index if in bounds | \`O(log n)\` | \`O(log n)\` | \`O(n log n)\` to sort | \`O(n)\` |

### 2. Complete Working Example (Early-Exit \`first_repeat\` + Timing)

\`\`\`python
from timeit import timeit

def first_repeat(values):
    seen = set()
    for item in values:
        if item in seen:
            return item             # stop immediately on first duplicate!
        seen.add(item)
    return None

# Works on one-pass iterators and stops without consuming the rest
stream = iter([4, 1, 2, 2, 9, 9])
print(first_repeat(stream))         # 2
print(next(stream))                 # 9 (stream paused right after the second 2)

# Measure repeated membership checks on 5,000 items
items = list(range(5000))
lookup = set(items)
t_list = timeit(lambda: -1 in items, number=1000)
t_set  = timeit(lambda: -1 in lookup, number=1000)
print(f"list: {t_list:.4f}s | set: {t_set:.4f}s")
# Example Output: list: 0.0412s | set: 0.0001s
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: checking membership in a list inside a loop is O(n^2)!
def first_repeat_slow(values):
    seen = []
    for n in values:
        if n in seen:               # O(len(seen)) scan on EVERY item!
            return n
        seen.append(n)
    return None

# RIGHT: O(1) average lookup in a set -> O(n) total time
def first_repeat_fast(values):
    seen = set()
    for n in values:
        if n in seen:
            return n
        seen.add(n)
    return None
\`\`\`

> [!TIP]
> A single lookup may not justify constructing a set, especially if the item occurs near the start of a list. The benchmark above measures repeated misses on already built collections. Time the construction too when the application cannot reuse the set. Ordinary \`in\` still scans a sorted list unless you explicitly use a binary search.

### 4. Complexity & Edge Cases

- **Worst-case space of \`first_repeat\`:** \`O(k)\` where \`k\` is the number of distinct elements seen before the first repeat (up to \`O(n)\` when all inputs are unique).
- **Position of repeat matters:** If a duplicate appears at index 1 (\`[5, 5, ...]\`), both list and set exit in \`O(1)\`; the huge gap appears when duplicates are late or absent.
- **Missing results.** For numeric input, \`0\` can be a repeated value. Test \`result is None\` for absence. If \`None\` is also a valid input item, use a distinct sentinel or return a separate found flag.

### 5. Quick Interview & Revision Q&A

:::qa Why does \`first_repeat\` check \`if item in seen\` before \`seen.add(item)\`?
Checking first detects the duplicate on its second occurrence and returns immediately. Adding before checking would make every item appear already seen.
:::

:::qa When does converting a list to a set NOT pay off?
When you only run a single membership query and discard the set, or when the elements are unhashable (like \`list\` or \`dict\`) and cannot be placed in a \`set\`.
:::

:::qa Why can benchmark timings vary between runs?
OS scheduling, CPU frequency scaling, cache warmth, and background processes all introduce noise. Compare relative ratios over repeated trials (\`timeit.repeat\`) and take the minimum.
:::
`,

  "py-28": `
## Python Data Model and Protocols — Complete Guide

A protocol is a set of operations an object supports. Implementing \`__len__\` gives your type a length. Supporting iteration also requires an iterator or the sequence fallback. Each operation has its own contract.

> [!NOTE]
> An iterator is also iterable. Calling \`iter()\` on an iterator returns that same object. To make \`Countdown\` reusable, have each call to \`iter(countdown)\` create a separate cursor. This lets two loops advance independently.

### 1. Core Data Model Protocols Cheat Sheet

| Python Syntax | Special Method | Protocol / Contract |
| --- | --- | --- |
| \`len(obj)\` | \`__len__(self)\` | Must return a non-negative \`int\` (\`>= 0\`) |
| \`iter(obj)\` | \`__iter__(self)\` | Returns an iterator. Without this method, Python can try integer indexing from zero until \`IndexError\`. |
| \`x in obj\` | \`__contains__(self, x)\` | Without it, Python tries iteration and then the sequence fallback. The cost depends on the implementation. |
| \`obj[i]\` | \`__getitem__(self, key)\` | Indexing / slicing (Sequence or Mapping) |
| \`bool(obj)\` | \`__bool__(self)\` | Otherwise use length if available. With neither method, objects are true by default. |
| \`repr(obj)\` | \`__repr__(self)\` | Unambiguous developer representation |

### 2. Complete Working Example (Reusable \`Countdown\` Iterable)

\`\`\`python
class Countdown:
    def __init__(self, n: int):
        self.n = max(n, 0)

    def __len__(self) -> int:
        return self.n

    def __iter__(self):
        return iter(range(self.n, 0, -1))

    def __contains__(self, item) -> bool:
        return isinstance(item, int) and not isinstance(item, bool) and 1 <= item <= self.n

    def __repr__(self) -> str:
        return f"Countdown({self.n})"

c = Countdown(4)
print(len(c))                       # 4
print(list(c))                      # [4, 3, 2, 1]
print(list(c))                      # [4, 3, 2, 1] — reusable on every pass!
print(3 in c, 99 in c)              # True False  — O(1) bounds check!
print(bool(Countdown(0)))           # False (via __len__)
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# This is a valid iterator, but it fails the requirement for a reusable countdown.
class BrokenCountdown:
    def __init__(self, n):
        self.n = max(n, 0)
    def __iter__(self):
        return self                 # returns self as its own iterator
    def __next__(self):
        if self.n <= 0:
            raise StopIteration
        val = self.n
        self.n -= 1                 # destroys object state!
        return val

b = BrokenCountdown(3)
print(list(b), list(b))             # [3, 2, 1] [] — second loop is empty!

# RIGHT: return a fresh iterator (or generator) from __iter__ without mutating self
class GoodCountdown:
    def __init__(self, n):
        self.n = max(n, 0)
    def __len__(self):
        return self.n
    def __iter__(self):
        return iter(range(self.n, 0, -1))

g = GoodCountdown(3)
print(list(g), list(g))             # [3, 2, 1] [3, 2, 1]
\`\`\`

> [!TIP]
> You can also implement \`__iter__\` as a generator method. Use \`yield from range(self.n, 0, -1)\` in the body. Each call creates a fresh generator without decrementing \`self.n\`.

### 4. Complexity & Edge Cases

- **\`O(1)\` memory & membership:** \`Countdown(10_000_000)\` stores only a single integer \`self.n\`. Adding \`__contains__\` turns \`5_000_000 in Countdown(10_000_000)\` from \`O(n)\` linear scan into \`O(1)\` arithmetic.
- **Negative \`__len__\`:** Python raises \`ValueError: __len__() should return >= 0\` if \`__len__\` returns a negative number, which is why \`max(n, 0)\` is essential.
- **Boolean trap in \`__contains__\`:** Because \`isinstance(True, int)\` is \`True\`, guard against \`bool\` if you want \`True in Countdown(3)\` to be \`False\`.

### 5. Quick Interview & Revision Q&A

:::qa Why can two \`for\` loops iterate over the same \`range(5)\` simultaneously without clashing?
Because \`range\` is an **iterable**, not an iterator. Each \`for\` loop calls \`iter(r)\`, creating a separate \`range_iterator\` with its own independent cursor.
:::

:::qa What happens if a class defines \`__len__\` but does not define \`__bool__\`?
Python automatically uses \`len(obj) != 0\` to determine truthiness, so \`Countdown(0)\` is falsy and \`Countdown(2)\` is truthy.
:::
`,

  "py-29": `
## Async and Await (\`asyncio\`) — Complete Guide

An event loop can run other work while a task waits for asynchronous I/O. Calling an \`async def\` function without \`yield\` creates a coroutine object. Awaiting it runs that work and can suspend the caller. Ordinary blocking file reads still occupy the thread, even inside \`async def\`.

> [!NOTE]
> An asyncio event loop schedules tasks cooperatively. Another task can run when the current task suspends or finishes. Awaiting an already completed future may continue immediately without yielding control.

### 1. Synchronous vs. Sequential \`await\` vs. Concurrent \`asyncio.gather\`

| Pattern | Total Wall Time for 3 × 1s I/O Calls | Result Order | Event Loop Blocked? |
| --- | --- | --- | --- |
| Three calls to \`time.sleep(1)\` on the loop thread | About 3 seconds | Sequential | Yes, other tasks on this loop must wait |
| \`await f(a); await f(b); await f(c)\` | ~3.0 s (no overlap!) | Input order | No, but runs sequentially |
| \`await asyncio.gather(f(a), f(b), f(c))\` | **~1.0 s** (overlapped!) | **Input order** (even if finish order differs) | No |

### 2. Complete Working Example

\`\`\`python
import asyncio

async def fetch_upper(key: str, delay: float) -> str:
    await asyncio.sleep(delay)      # yields control to the event loop
    return key.upper()

async def load(keys: list[str], fetch):
    jobs = [fetch(k) for k in keys] # build coroutines first
    return await asyncio.gather(*jobs)

async def main():
    delays = {"slow": 0.05, "fast": 0.01}
    results = await load(
        ["slow", "fast", "slow"],
        lambda k: fetch_upper(k, delays[k]),
    )
    print(results)                  # ['SLOW', 'FAST', 'SLOW'] — input order preserved!

asyncio.run(main())
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
import asyncio

# WRONG 1: awaiting inside a list comprehension runs tasks ONE BY ONE (zero concurrency!)
async def load_sequential(keys, fetch):
    return [await fetch(k) for k in keys]

# WRONG 2: calling time.sleep() blocks the entire event loop so NO other task can run
# time.sleep(1)

# WRONG 3: forgetting await returns a coroutine object instead of running it
# res = fetch_upper("a", 0.1)       # RuntimeWarning: coroutine was never awaited

# RIGHT: schedule all coroutines together and await once
async def load_concurrent(keys, fetch):
    return await asyncio.gather(*(fetch(k) for k in keys))
\`\`\`

> [!WARNING]
> In a script, normally call \`asyncio.run(main())\` at the entry point. You cannot call it while another event loop runs in the same thread. In a notebook that supports top-level await, use \`await main()\` instead.

### 4. Complexity & Edge Cases

- **Empty input:** \`await asyncio.gather()\` (from \`load([], fetch)\`) cleanly returns \`[]\`.
- **Duplicates preserved:** \`gather\` returns one result per input coroutine in positional order, preserving duplicates.
- **CPU-bound work** can block the event loop. On a standard GIL-enabled CPython build, a process pool can run pure Python computations in parallel. asyncio.to_thread is useful for blocking I/O and native operations that release the GIL.

### 5. Quick Interview & Revision Q&A

:::qa If \`task_b\` finishes before \`task_a\`, what order does \`asyncio.gather(task_a, task_b)\` return?
If both succeed, the result list is \`[result_a, result_b]\` in argument order. With the default settings, an exception can be propagated instead of returning a list.
:::

:::qa Why does \`time.sleep(1)\` break concurrency inside an \`async def\` function?
\`time.sleep(1)\` blocks the thread running the event loop. Tasks on that loop cannot resume while it sleeps. \`await asyncio.sleep(1)\` suspends the current task so the loop can run others. A different thread or process can continue in either case.
:::

:::qa What is the difference between calling \`fetch(k)\` and \`await fetch(k)\`?
Calling \`fetch(k)\` only creates a **coroutine object** without executing its body. \`await\` (or scheduling via \`gather\` / \`create_task\`) actually drives it on the event loop.
:::
`,

  "py-30": `
## Bounded Concurrency with \`asyncio.Semaphore\` — Complete Guide

Passing 10,000 coroutines to \`gather\` schedules all of them. The number of actual simultaneous requests depends on client and connection limits. A shared semaphore puts an explicit upper bound on the operations inside its protected block.

> [!NOTE]
> Picture a parking garage with \`limit\` spots (\`asyncio.Semaphore(limit)\`). Entering \`async with gate:\` takes one permit; if all permits are taken, the task suspends cleanly until another task exits \`async with gate:\` and returns its permit—even on exceptions.

### 1. Concurrency Control Strategies

| Strategy | Max Active Calls | Task Memory for \`N\` Keys | Best For |
| --- | --- | --- | --- |
| Unbounded \`gather\` | Up to \`N\` | \`O(N)\` | Small batches where all operations can safely overlap |
| Shared \`asyncio.Semaphore(limit)\` + \`gather\` | \`limit\` | \`O(N)\` coroutines | Medium batches (hundreds to a few thousand) |
| Fixed workers with a bounded queue | Number of workers | Workers plus buffered items | Long streams if the producer waits for space and results are drained incrementally |

### 2. Complete Working Example

\`\`\`python
import asyncio

async def limited(keys, fetch, limit: int = 2):
    if limit < 1:
        raise ValueError("limit must be at least 1")

    gate = asyncio.Semaphore(limit) # ONE shared semaphore for all workers

    async def worker(key):
        async with gate:            # acquires permit, releases even on error
            return await fetch(key)

    return await asyncio.gather(*(worker(k) for k in keys))

async def demo():
    in_flight = 0
    peak = 0

    async def tracked_fetch(k):
        nonlocal in_flight, peak
        in_flight += 1
        peak = max(peak, in_flight)
        try:
            await asyncio.sleep(0.01)
        finally:
            in_flight -= 1
        return k * 2

    results = await limited([3, 1, 2, 4, 5], tracked_fetch, limit=2)
    print(results, "peak:", peak)   # [6, 2, 4, 8, 10] peak: 2

asyncio.run(demo())
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
import asyncio

# WRONG 1: creating a semaphore INSIDE worker gives every task its own private gate!
async def broken_limited(keys, fetch, limit=2):
    async def worker(key):
        gate = asyncio.Semaphore(limit)  # NO shared limit at all!
        async with gate:
            return await fetch(key)
    return await asyncio.gather(*(worker(k) for k in keys))

# WRONG 2: manual acquire()/release() without try/finally leaks permits on exception!
# await gate.acquire()
# res = await fetch(key)            # An exception here can permanently lose a permit.
# gate.release()

# RIGHT: create ONE semaphore outside worker and always use async with gate:
async def safe_limited(keys, fetch, limit=2):
    if limit < 1:
        raise ValueError("positive limit required")
    gate = asyncio.Semaphore(limit)
    async def worker(key):
        async with gate:
            return await fetch(key)
    return await asyncio.gather(*(worker(k) for k in keys))
\`\`\`

> [!WARNING]
> Reject a concurrency limit below one in this worker pool. A semaphore initialized to zero is legal. Acquirers wait until a release, and in this design no worker can reach its release without acquiring first.

### 4. Complexity & Edge Cases

- **Order preservation:** Even though tasks finish in arbitrary order as permits rotate, \`asyncio.gather\` still returns results in the exact order of \`keys\`.
- **\`limit = 1\`** allows one operation at a time. A fast call could still finish every millisecond. For a requests-per-second limit, also control when new calls may start.
- **Memory note:** \`gather(*(worker(k) for k in keys))\` still schedules \`len(keys)\` coroutines in memory; for millions of items, switch to a bounded \`asyncio.Queue\` with \`limit\` long-lived worker tasks.

### 5. Quick Interview & Revision Q&A

:::qa What happens if a coroutine raises an exception inside \`async with gate:\`?
The context manager releases the acquired permit before the exception leaves the block. Other tasks can then acquire it. This avoids one cause of stalled workers but cannot prevent unrelated deadlocks.
:::

:::qa Why does \`asyncio.Semaphore(0)\` cause a hang instead of an immediate error?
\`Semaphore(0)\` is legal in \`asyncio\` (used when another task will later call \`release()\` to signal readiness). In a concurrency limiter where nobody calls \`release()\` externally, \`0\` means all workers wait forever.
:::
`,

  "py-31": `
## Failure Handling and Retries — Complete Guide

A timeout tells you the caller stopped waiting. It does not tell you whether the server completed the request. Before retrying, decide whether the failure could clear, whether repeating the operation is safe and how much time remains. The example assumes a read operation that can be repeated safely.

> [!NOTE]
> Every retry policy needs three boundaries: **which** exceptions are retryable, **how many** attempts are allowed (including the first try), and whether the operation is **idempotent** (safe to run more than once).

### 1. Transient vs. Non-Retryable Failures

| Failure Type | Example | Should Retry? | Why |
| --- | --- | --- | --- |
| **Transient read error** | \`TimeoutError\`, HTTP 503 | Yes (bounded) | Often resolves on the next attempt |
| **Programming / contract bug** | \`TypeError\`, \`KeyError\`, HTTP 400 | **No** (fail fast) | Retrying wastes time and hides real bugs |
| **Write with uncertain outcome** | Creating an order after losing the reply | Verify the result or use a supported deduplication mechanism first | A key helps only when the service recognizes repeated requests and applies the promised policy |

### 2. Complete Working Example (Async Retry Helper)

\`\`\`python
import asyncio

async def retry(call, attempts: int = 3):
    if attempts < 1:
        raise ValueError("attempts must be at least 1")

    for i in range(attempts):
        try:
            return await call()     # fresh coroutine on every attempt
        except TimeoutError:
            if i + 1 == attempts:
                raise               # bare raise preserves original traceback

async def demo():
    tries = 0
    async def flaky_read():
        nonlocal tries
        tries += 1
        if tries < 2:
            raise TimeoutError("server busy")
        return "payload-ok"

    result = await retry(flaky_read, attempts=3)
    print(result, "in", tries, "attempts")
    # payload-ok in 2 attempts

asyncio.run(demo())
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# Inside demo, passing a coroutine object instead of a callable fails immediately.
# coro = flaky_read()  # Creates one coroutine object.
# await retry(coro)     # TypeError when retry tries to call the object.
# A different error occurs if you actually await the same coroutine twice.

# WRONG 2: catching bare Exception hides TypeError / KeyError bugs!
async def retry_too_broad(call, attempts=3):
    for i in range(attempts):
        try:
            return await call()
        except Exception:           # silently retries programming bugs!
            if i + 1 == attempts:
                raise

# RIGHT: accept a zero-arg callable call() and catch ONLY the transient exception class
async def retry_clean(call, attempts=3):
    if attempts < 1:
        raise ValueError("invalid budget")
    for i in range(attempts):
        try:
            return await call()
        except TimeoutError:
            if i + 1 == attempts:
                raise
\`\`\`

> [!TIP]
> In production, cap the total duration as well as the attempt count. A retry loop does not interrupt a call that never returns. For Python 3.11 and later, \`asyncio.timeout\` can bound cooperative work. Add backoff and random jitter to reduce synchronized retries.

### 4. Edge Cases & Testing

- **Off-by-one budgets:** \`attempts=1\` means **one total call** (zero retries); \`attempts=3\` means 1 initial call + up to 2 retries.
- **Traceback preservation:** Use bare \`raise\` inside \`except\` so the stack trace points to the original failure line, not a newly constructed exception.
- **Deterministic tests:** Inject the sleep/backoff function (e.g., \`sleep=asyncio.sleep\`) so unit tests can pass a fake recorder and verify delays without waiting real seconds.

### 5. Quick Interview & Revision Q&A

:::qa Why must \`retry(call)\` accept an async function \`call\` rather than a coroutine \`call()\`?
A coroutine object represents a single execution and cannot be rewound once awaited. Calling \`call()\` inside the loop produces a fresh coroutine for each attempt.
:::

:::qa What is an idempotent operation, and why does it matter for retries?
For an idempotent operation, repeating the same request has the same intended effect on the server as doing it once. The responses can differ. A second DELETE might report that the resource is already absent. For POST, verify the service’s deduplication contract before retrying.
:::

:::qa Why is \`except Exception:\` dangerous in a retry loop?
It masks logic bugs like \`TypeError\`, \`AttributeError\`, or bad credentials behind repeated retries and can even accidentally interfere with debugging.
:::
`,

  "py-32": `
## Capstone · Resilient Async Data Loader — Complete Guide

This batch loader groups repeated keys, bounds simultaneous work, retries a timeout once and restores the requested order. It assumes that \`fetch\` is safe to repeat and enforces its own timeout. A coroutine that never finishes or raises could otherwise hold a permit indefinitely.

> [!NOTE]
> Think of the pipeline in three clear phases:
> 1. **Validate & Deduplicate** — reject invalid limits and collapse repeated keys in first-seen order.
> 2. **Bounded Resilient Fetch** — run one worker per unique key under a shared \`Semaphore\`, retrying \`TimeoutError\` within budget and isolating permanent timeouts.
> 3. **Reconstruct** — map unique results into a per-batch dictionary and replay the caller's original key list (preserving order and duplicates).

### 1. Stage-by-Stage Data Flow

| Stage | Input | Output | Guarantee |
| --- | --- | --- | --- |
| **1. Deduplicate** | \`["os", "db", "os"]\` | \`unique = ["os", "db"]\` | One worker per distinct key. Each worker can make up to two attempts. |
| **2. Bounded worker** | \`unique\` + \`Semaphore(limit)\` | \`values = [11, 22]\` | \`<= limit\` calls in flight; 1 retry on \`TimeoutError\` |
| **3. Cache & replay** | \`dict(zip(unique, values))\` | \`[11, 22, 11]\` | Exact caller order and duplicates preserved |

### 2. Complete Working Example

\`\`\`python
import asyncio

async def batch(keys: list[str], fetch, limit: int = 2):
    if limit < 1:
        raise ValueError("limit must be at least 1")

    unique = list(dict.fromkeys(keys))      # O(n) order-preserving deduplication
    gate = asyncio.Semaphore(limit)

    async def work(key: str):
        for _ in range(2):                  # 1 initial try + 1 retry on TimeoutError
            try:
                async with gate:
                    return await fetch(key)
            except TimeoutError:
                continue
        return None                         # isolate permanent timeout to this key

    values = await asyncio.gather(*(work(k) for k in unique))
    cache = dict(zip(unique, values))
    return [cache[k] for k in keys]

async def demo():
    seen = {}
    async def fetch(k):
        seen[k] = seen.get(k, 0) + 1
        if k == "flaky" and seen[k] == 1:
            raise TimeoutError("first try timed out")
        if k == "dead":
            raise TimeoutError("always times out")
        await asyncio.sleep(0.01)
        return f"val:{k}"

    out = await batch(["os", "flaky", "os", "dead"], fetch, limit=2)
    print(out)          # ['val:os', 'val:flaky', 'val:os', None]
    print(seen)         # {'os': 1, 'flaky': 2, 'dead': 2}

asyncio.run(demo())
\`\`\`

### 3. Common Mistakes (Wrong vs. Right)

\`\`\`python
# Holding a permit during backoff delays other keys.
# async with gate:
#     for _ in range(2):
#         try: return await fetch(key)
#         except TimeoutError: await asyncio.sleep(0.5)  # blocks slot while waiting!

# RIGHT 1: acquire gate per attempt so other keys use the slot between retries
# for _ in range(2):
#     try:
#         async with gate:
#             return await fetch(key)
#     except TimeoutError:
#         continue

# WRONG 2: deduplicating with set(keys) scrambles first-seen order (and is unneeded)
# unique = list(set(keys))

# RIGHT 2: dict.fromkeys(keys) deduplicates in O(n) while keeping deterministic order
unique = list(dict.fromkeys(["os", "db", "os"]))
print(unique)                       # ['os', 'db']
\`\`\`

> [!WARNING]
> If \`None\` could mean either a missing record or a timeout, return a result with separate status and value fields. For example, use \`("missing", None)\` for a confirmed absence and \`("timeout", None)\` when the request failed. The simple implementation above intentionally uses \`None\` for both.

### 4. Complexity & Architectural Trade-offs

- **Calls.** With \`U\` unique keys and no cancellation or unexpected error, the loader makes \`U\` through \`2U\` calls. In the example there are three distinct keys, two retries and five calls. Reconstruction requires one lookup per input position.
- **Failures.** After two timeouts a worker returns \`None\`. Other exceptions propagate through \`gather\`. By default, that first exception does not automatically cancel the remaining workers. Decide separately whether those should finish or be cancelled.
- **Short-lived vs. persistent cache:** Because \`cache\` lives only inside \`batch()\`, stale data cannot leak across requests. Add a persistent TTL/LRU cache only after measurements show high cross-batch key repetition.

### 5. Quick Interview & Revision Q&A

:::qa Why does \`list(dict.fromkeys(keys))\` beat \`list(set(keys))\` for deduplicating keys?
Since Python 3.7, \`dict\` guarantees insertion order, so \`dict.fromkeys(keys)\` deduplicates in \`O(n)\` time while preserving deterministic first-seen order.
:::

:::qa What information is lost when a permanent timeout returns \`None\`?
Callers can no longer distinguish between a **missing record** (legitimate \`None\`) and a **failed request** (timeout). A structured result object with a status field solves that cleanly.
:::

:::qa Why should the semaphore be acquired *inside* the retry loop rather than outside it?
Acquiring per attempt releases the concurrency slot between retries (especially important when backoff delays are added), allowing healthy keys to make progress instead of waiting behind a stalled retry.
:::
`
});
