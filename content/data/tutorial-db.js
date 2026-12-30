window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "dbms-01-modeling-normalization",
    "title": "ER Modeling & Normalization",
    "goal": "Separate facts about students from facts about enrollment.",
    "refs": [
      6,
      16
    ],
    "intro": "A relational database stores facts in tables. Each column describes a property such as a name. A primary key uniquely identifies a row. A foreign key points to a matching key in a related table. A row is one observation. In a roster, Ada appears twice because she takes two classes. If Ada changes her name, should you need to find both rows?",
    "mechanism": "Give each student a stable ID. A course has its own ID. Enrollment links the two, and the pair identifies one registration. The name depends on only the student part, so storing it alongside each registration creates a partial dependency.",
    "example": "rows = [(1,'Ada','CS'),(1,'Ada','Art'),(2,'Bo','Art')]\nstudents = {i:name for i,name,c in rows}\nprint(students)\nprint([(i,c) for i,name,c in rows])",
    "trace": "Three registrations describe only two students. Joining each pair back to its unique student restores the names. A conflicting name would silently overwrite another in this dictionary.",
    "advanced": "Second normal form removes partial dependencies of non-key attributes on candidate keys. Even a single-column key can leave a transitive dependency, as when a student ID determines a department ID which determines an office. Move the office to Departments. Check that joining the split tables reconstructs exactly the original facts.",
    "task": "Return a mapping from student ID to name for triples (id,name,course). Return None on a conflicting name.",
    "starter": "def roster(rows):\n    pass",
    "hint": "Check for disagreement before assigning.",
    "answer": "def roster(rows):\n    out = {}\n    for i,name,c in rows:\n        if i in out and out[i] != name:\n            return None\n        out[i] = name\n    return out",
    "tests": "roster([]) == {}\nroster([(1,'A',2),(1,'A',3)]) == {1:'A'}\nroster([(1,'A',2),(1,'B',3)]) == None",
    "question": "Where does a grade for a particular registration belong?",
    "options": [
      "On the enrollment",
      "On the student",
      "On the course"
    ],
    "why": "Both identities are needed to find that grade.",
    "stretch": "Allow a student to retake a class. How does adding a term change the key?"
  },
  {
    "id": "dbms-02-advanced-sql",
    "title": "Advanced SQL Mastery",
    "goal": "Keep individual rows while computing a running total.",
    "refs": [
      6,
      32,
      45,
      59
    ],
    "intro": "SQL describes which rows you want. Read SELECT id, amount FROM sale WHERE amount > 0 as “from sale, keep positive amounts and show their IDs and amounts.” ORDER BY sorts the output. SUM adds values. A shop needs the balance after each sale. GROUP BY gives one total per shop, losing the individual sales. A window gives each sale a view of related rows.",
    "mechanism": "PARTITION BY starts a separate calculation per shop. ORDER BY establishes the sequence. ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW includes the first row through the current one. Use a unique sequence to break ties. In the editor, CREATE TABLE defines the columns and executemany inserts one row per tuple. The question marks are placeholders for values. Edit the SQL inside the quoted string.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE sale(id INTEGER PRIMARY KEY, shop TEXT, amount INT)')\ndb.executemany('INSERT INTO sale VALUES (?,?,?)', [(1,'A',5),(2,'B',7),(3,'A',-2)])\nprint(db.execute('''SELECT id, SUM(amount) OVER (\n  PARTITION BY shop ORDER BY id ROWS UNBOUNDED PRECEDING\n) FROM sale ORDER BY id''').fetchall())",
    "trace": "A starts at 5. B starts its own balance at 7. The return in row 3 takes A to 3. The outer ORDER BY controls display independently of the window.",
    "advanced": "A join can duplicate a sale before a window runs. Joining two tags to one sale doubles its contribution. Compute at the intended grain first. A default range frame can also include tied peers at once, so test duplicate timestamps.",
    "task": "Write SQLite in the query string. For (id,shop,amount) rows with unique IDs return (id, previous amount in that shop) ordered by ID. Use 0 for the first sale.",
    "starter": "def previous(rows):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE sale(id INTEGER PRIMARY KEY, shop TEXT, amount INT)')\n    db.executemany('INSERT INTO sale VALUES (?,?,?)', rows)\n    query = \"\"\"\n    SELECT id, NULL\n    FROM sale ORDER BY id\n    \"\"\"\n    return db.execute(query).fetchall()",
    "hint": "Use LAG(amount, 1, 0) OVER (PARTITION BY shop ORDER BY id).",
    "answer": "def previous(rows):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE sale(id INTEGER PRIMARY KEY, shop TEXT, amount INT)')\n    db.executemany('INSERT INTO sale VALUES (?,?,?)', rows)\n    query = \"\"\"\n    SELECT id, LAG(amount,1,0) OVER (PARTITION BY shop ORDER BY id)\n    FROM sale ORDER BY id\n    \"\"\"\n    return db.execute(query).fetchall()",
    "tests": "previous([]) == []\nprevious([(2,'A',9),(1,'A',4)]) == [(1,0),(2,4)]\nprevious([(1,'A',2),(2,'B',5),(3,'A',8)]) == [(1,0),(2,0),(3,2)]",
    "question": "Which clause guarantees the order of the returned rows?",
    "options": [
      "Outer ORDER BY",
      "PARTITION BY",
      "Window ORDER BY alone"
    ],
    "why": "The window determines calculation order. Presentation requires its own ordering.",
    "stretch": "Replace SUM with a three-sale moving average. Predict the denominator on the second row."
  },
  {
    "id": "dbms-03-indexing-query-opt",
    "title": "Indexing & Query Tuning",
    "goal": "Choose an index for equality followed by a range.",
    "refs": [
      6,
      23,
      25,
      60
    ],
    "intro": "An index is an extra structure that helps locate rows without inspecting the entire table. Imagine a library sorted by author and then year. All books by one author sit together, already sorted by year. A request for a year across every author is harder.",
    "mechanism": "A B+ tree descends through separator keys to ordered leaves. For a fixed author and a lower year bound, seek to the start of the matching range and scan forward. Inspect the plan before assuming that the optimizer will use it.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE book(author TEXT, yr INT)')\nq = \"EXPLAIN QUERY PLAN SELECT yr FROM book WHERE author='A' AND yr>=2020\"\nprint(db.execute(q).fetchall())\ndb.execute('CREATE INDEX by_author ON book(author,yr)')\nprint(db.execute(q).fetchall())",
    "trace": "Look for SCAN before the index and SEARCH afterward. A covering index supplies every requested column. This tiny empty table illustrates a plan change, not a measured speedup.",
    "advanced": "Every additional index costs storage and write work. A common author may match enough rows for a scan to win. Compare representative inputs and current statistics. A function around the indexed year can also prevent an ordinary range lookup.",
    "task": "Model an index seek. For sorted (author,year) pairs return the zero-based position of the first pair at least (author,start), or the list length.",
    "starter": "def seek(keys, author, start):\n    pass",
    "hint": "Use bisect_left on a tuple. Look at the returned author before treating a position as a hit.",
    "answer": "def seek(keys, author, start):\n    from bisect import bisect_left\n    return bisect_left(keys, (author,start))",
    "tests": "seek([],'A',2) == 0\nseek([('A',1),('A',3),('B',2)],'A',2) == 1\nseek([('A',3)],'B',1) == 1",
    "question": "Which lookup matches a contiguous range of this index?",
    "options": [
      "A single author after 2020",
      "All authors after 2020 in year order",
      "Every title containing a word"
    ],
    "why": "Equal leading keys make the following year values adjacent.",
    "stretch": "Add a title column to the SELECT list and inspect what changes in the plan."
  },
  {
    "id": "dbms-04-acid-mvcc-wal",
    "title": "ACID, MVCC & WAL",
    "goal": "Explain what rollback, snapshots and recovery protect.",
    "refs": [
      6,
      33,
      34,
      45
    ],
    "intro": "A transfer removes 3 credits from one account and adds 3 to another. A crash in between must never leave a committed half-transfer. A transaction groups the two statements into one decision.",
    "mechanism": "Atomicity makes the changes succeed or fail together. Constraints help preserve consistency. Isolation governs concurrent observations. Durability protects acknowledged commits under the configured failure assumptions.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE acct(balance INT CHECK(balance >= 0))')\ndb.executemany('INSERT INTO acct VALUES (?)', [(8,),(1,)])\ndb.commit()\ntry:\n    with db:\n        db.execute('UPDATE acct SET balance=balance+3 WHERE rowid=1')\n        db.execute('UPDATE acct SET balance=balance-3 WHERE rowid=2')\nexcept sqlite3.IntegrityError:\n    print(db.execute('SELECT balance FROM acct ORDER BY rowid').fetchall())",
    "trace": "The second statement violates the constraint. The exception exits the transaction block and rolls back the earlier credit too. The setup was committed separately.",
    "advanced": "The in-memory demo tests atomicity only. In PostgreSQL, MVCC lets readers see versions selected by a snapshot. Write-ahead logging makes recovery records durable before corresponding data pages. Snapshot-based transactions can still make conflicting decisions across different rows. Serializable transactions may need a full retry.",
    "task": "Model snapshot visibility. Given ascending (commit number,value) pairs, return the newest value committed at or before snapshot, or None.",
    "starter": "def visible(versions, snapshot):\n    pass",
    "hint": "Scan backward until the first eligible commit.",
    "answer": "def visible(versions, snapshot):\n    for t,v in reversed(versions):\n        if t <= snapshot:\n            return v\n    return None",
    "tests": "visible([],4) == None\nvisible([(2,5),(6,9)],2) == 5\nvisible([(2,5),(6,9)],7) == 9\nvisible([(2,5)],1) == None",
    "question": "What does a successful rollback demonstration establish?",
    "options": [
      "The changes can be undone together",
      "Every crash is recoverable",
      "Readers always see the latest write"
    ],
    "why": "An in-memory rollback does not test persistent storage or concurrent snapshots.",
    "stretch": "Sketch two on-call doctors who each see the other on duty and both leave. Which invariant spans both rows?"
  },
  {
    "id": "dbms-05-nosql-distributed-db",
    "title": "NoSQL & Distributed DBs",
    "goal": "Reason about partition keys and overlapping replica sets.",
    "refs": [
      6,
      24
    ],
    "intro": "A shard owns part of the data. A replica holds another copy. Splitting users by region changes where a profile lives. Copying each region to three machines changes how many failures it can tolerate.",
    "mechanism": "A document can keep a profile and its preferences together. Choose a key around the requests you serve. A single celebrity account can overload one partition even when every partition owns the same number of accounts.",
    "example": "from itertools import combinations\npairs = list(combinations('ABC',2))\nprint([(r,w,set(r)&set(w)) for r in pairs for w in pairs])",
    "trace": "Each two-node read touches at least one member of each two-node write set. With a one-node read, C could miss an update stored on A and B.",
    "advanced": "With fixed membership, R + W greater than N forces overlap. That arithmetic alone cannot order concurrent writes, resolve stale versions or ensure linearizability. Sloppy quorums can use different replica sets. Ask how conflicts are reconciled and what happens during a partition.",
    "task": "Given valid read and write sizes on the same n replicas, return their minimum possible overlap.",
    "starter": "def overlap(n, r, w):\n    pass",
    "hint": "At most n distinct machines can appear across both sets.",
    "answer": "def overlap(n, r, w):\n    return max(0, r+w-n)",
    "tests": "overlap(3,2,2) == 1\noverlap(5,2,3) == 0\noverlap(5,5,3) == 3",
    "question": "Which change spreads writes for one very busy account?",
    "options": [
      "Partition events by account and a varying bucket",
      "Add a constant prefix",
      "Rename the account key"
    ],
    "why": "Varying a component can distribute one account across shards, at the cost of merging reads.",
    "stretch": "For five replicas, compare reads of four and writes of two with reads of two and writes of four during two outages."
  }
]);
