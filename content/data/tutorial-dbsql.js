window.ArticleLessons = window.ArticleLessons || [];
window.ArticleLessons.push(...[
  {
    "id": "dbsql-01-sql-foundations-joins-filtering",
    "title": "SQL Foundations & JOINs",
    "goal": "Use LEFT JOIN with an ON filter and anti-join to avoid dropping unmatched rows.",
    "refs": [
      80,
      45
    ],
    "intro": "With a LEFT JOIN, WHERE o.status = 'paid' excludes unmatched customers because a comparison with NULL yields UNKNOWN. To keep every customer, filter orders in ON.",
    "mechanism": "SQL executes FROM and JOIN before WHERE. Filtering the right-hand table inside the ON clause keeps all left-hand customers and attaches only their paid orders (leaving NULL when none exist).",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE c(id INT, name TEXT)')\ndb.execute('CREATE TABLE o(cid INT, status TEXT, amt INT)')\ndb.executemany('INSERT INTO c VALUES (?,?)', [(1,'Ada'),(2,'Bo')])\ndb.executemany('INSERT INTO o VALUES (?,?,?)', [(1,'paid',50),(2,'void',20)])\nprint(db.execute(\"SELECT c.name, COALESCE(o.amt, 0) FROM c LEFT JOIN o ON o.cid=c.id AND o.status='paid' ORDER BY c.id\").fetchall())",
    "trace": "Ada matches her paid order (50). Bo's void order is filtered out in ON, so Bo still appears with 0 via COALESCE.",
    "advanced": "For x NOT IN (1, NULL), a matching 1 gives FALSE. A nonmatch or NULL gives UNKNOWN. Neither passes WHERE. Use NOT EXISTS for absence of matches and decide explicitly whether to exclude NULL outer keys.",
    "task": "In the SQLite query, select customers with no paid orders, including those with no orders. Sort by name. The supplied wrapper returns a list of names.",
    "starter": "def unpaid_customers(customers, orders):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE c(id INT, name TEXT)')\n    db.execute('CREATE TABLE o(cid INT, status TEXT)')\n    db.executemany('INSERT INTO c VALUES (?,?)', customers)\n    db.executemany('INSERT INTO o VALUES (?,?)', orders)\n    query = \"\"\"\n    SELECT name FROM c ORDER BY name\n    \"\"\"\n    return [r[0] for r in db.execute(query).fetchall()]",
    "hint": "Use LEFT JOIN o ON o.cid = c.id AND o.status = 'paid' WHERE o.cid IS NULL (or NOT EXISTS).",
    "answer": "def unpaid_customers(customers, orders):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE c(id INT, name TEXT)')\n    db.execute('CREATE TABLE o(cid INT, status TEXT)')\n    db.executemany('INSERT INTO c VALUES (?,?)', customers)\n    db.executemany('INSERT INTO o VALUES (?,?)', orders)\n    query = \"\"\"\n    SELECT c.name\n    FROM c\n    LEFT JOIN o ON o.cid = c.id AND o.status = 'paid'\n    WHERE o.cid IS NULL\n    ORDER BY c.name\n    \"\"\"\n    return [r[0] for r in db.execute(query).fetchall()]",
    "tests": "unpaid_customers([(1,'Ada'),(2,'Bo')], [(1,'paid')]) == ['Bo']\nunpaid_customers([(1,'Ada'),(2,'Bo')], [(1,'void'),(2,'paid')]) == ['Ada']\nunpaid_customers([(1,'Cy')], []) == ['Cy']",
    "question": "Why does WHERE id NOT IN (SELECT user_id FROM bans) return 0 rows if bans contains a NULL user_id?",
    "options": [
      "A match gives FALSE and the remaining rows give UNKNOWN. Neither passes WHERE.",
      "SQLite forbids subqueries inside NOT IN",
      "NULL matches every integer ID"
    ],
    "why": "NOT IN combines inequalities with AND. A false comparison wins even when another term is unknown. Without a match the comparison with NULL leaves UNKNOWN. WHERE selects only TRUE.",
    "stretch": "Rewrite the query using NOT EXISTS and verify both return identical results when orders contains NULL customer IDs."
  },
  {
    "id": "dbsql-02-schema-design-constraints-modeling",
    "title": "Production Schema Design",
    "goal": "Enforce business invariants directly in the database schema with CHECK and partial UNIQUE indexes.",
    "refs": [
      80,
      16,
      45
    ],
    "intro": "If your application forgets to validate a negative price or allows two active accounts with the same email, bad data silently enters your database. Constraints make invalid states impossible at the storage layer.",
    "mechanism": "CHECK rejects FALSE but accepts UNKNOWN. Add NOT NULL for required values. A partial unique index on undeleted accounts enforces email uniqueness even for suspended accounts.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE users(id INT PRIMARY KEY, email TEXT NOT NULL, deleted INT NOT NULL DEFAULT 0)')\ndb.execute('CREATE UNIQUE INDEX uq_active_email ON users(email) WHERE deleted = 0')\ndb.execute(\"INSERT INTO users VALUES (1, 'a@ex.com', 1)\")\ndb.execute(\"INSERT INTO users VALUES (2, 'a@ex.com', 0)\")\nprint(db.execute('SELECT id, email, deleted FROM users ORDER BY id').fetchall())",
    "trace": "Both rows share a@ex.com without conflict because row 1 is soft-deleted (deleted=1); inserting a second active row (deleted=0) with a@ex.com would raise sqlite3.IntegrityError.",
    "advanced": "Choose minor units or a decimal type for exact prices. PostgreSQL timestamptz records instants. Time-ordered keys can improve insertion locality but page splits remain possible.",
    "task": "Write insert_products(rows) that creates table p(id INT PRIMARY KEY, name TEXT NOT NULL, price_cents INT NOT NULL CHECK(price_cents >= 0)), tries inserting each (id, name, price_cents) tuple, skips any row raising sqlite3.IntegrityError, and returns the count of validly inserted rows.",
    "starter": "def insert_products(rows):\n    pass",
    "hint": "Loop over rows, wrap db.execute('INSERT INTO p VALUES (?,?,?)', r) in try / except sqlite3.IntegrityError, and return COUNT(*).",
    "answer": "def insert_products(rows):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE p(id INT PRIMARY KEY, name TEXT NOT NULL, price_cents INT NOT NULL CHECK(price_cents >= 0))')\n    for r in rows:\n        try:\n            db.execute('INSERT INTO p VALUES (?,?,?)', r)\n        except sqlite3.IntegrityError:\n            pass\n    return db.execute('SELECT COUNT(*) FROM p').fetchone()[0]",
    "tests": "insert_products([(1,'Pen',100),(2,'Book',-50),(1,'Dup',200)]) == 1\ninsert_products([(1,'Free',0),(2,None,10)]) == 1\ninsert_products([]) == 0",
    "question": "Why should monetary prices be stored as integer cents or NUMERIC instead of FLOAT?",
    "options": [
      "Binary floating-point cannot represent decimal fractions like 0.10 exactly, causing rounding drift",
      "SQL databases cannot sum FLOAT columns",
      "FLOAT columns cannot be indexed"
    ],
    "why": "IEEE-754 binary floats approximate base-10 decimals (0.1 + 0.2 != 0.3), which breaks financial reconciliation.",
    "stretch": "Add a partial UNIQUE index on active emails and write a test proving a second active user with the same email is rejected."
  },
  {
    "id": "dbsql-03-aggregations-ctes-subqueries",
    "title": "Aggregations & CTEs",
    "goal": "Compute conditional group summaries in a single scan and traverse hierarchies with a Recursive CTE.",
    "refs": [
      81,
      45
    ],
    "intro": "Instead of querying the database separately for paid totals and refunded totals, conditional aggregation computes multiple filtered metrics in one pass. When data is hierarchical (categories, folders, org charts), a Recursive CTE walks arbitrary depth cleanly.",
    "mechanism": "SUM(CASE WHEN cond THEN val ELSE 0 END) aggregates only matching rows inside each GROUP BY bucket. A WITH RECURSIVE CTE unions an anchor query with a recursive self-join until no new children remain.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE cat(id INT, name TEXT, pid INT)')\ndb.executemany('INSERT INTO cat VALUES (?,?,?)', [(1,'Root',None),(2,'Tech',1),(3,'AI',2)])\nq = '''WITH RECURSIVE t AS (\n  SELECT id, name, 0 AS d FROM cat WHERE pid IS NULL\n  UNION ALL\n  SELECT c.id, c.name, t.d + 1 FROM cat c JOIN t ON c.pid = t.id\n) SELECT name, d FROM t ORDER BY d'''\nprint(db.execute(q).fetchall())",
    "trace": "The anchor emits ('Root', 0); iteration 1 joins ('Tech', 1); iteration 2 joins ('AI', 2); iteration 3 finds no children and terminates.",
    "advanced": "Put non-aggregate predicates in WHERE (not HAVING) so rows are pruned before grouping. Guard Recursive CTEs over general graphs with a depth limit or visited-path check to prevent infinite loops on cycles.",
    "task": "Write dept_summary(rows) using SQLite. Given (dept, status, amount) rows, return sorted (dept, paid_sum, pending_count) tuples for each dept whose paid_sum >= 100.",
    "starter": "def dept_summary(rows):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE t(dept TEXT, status TEXT, amount INT)')\n    db.executemany('INSERT INTO t VALUES (?,?,?)', rows)\n    query = \"\"\"\n    SELECT dept, 0, 0 FROM t GROUP BY dept\n    \"\"\"\n    return db.execute(query).fetchall()",
    "hint": "Use SUM(CASE WHEN status='paid' THEN amount ELSE 0 END) and SUM(CASE WHEN status='pending' THEN 1 ELSE 0 END) with HAVING paid_sum >= 100.",
    "answer": "def dept_summary(rows):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE t(dept TEXT, status TEXT, amount INT)')\n    db.executemany('INSERT INTO t VALUES (?,?,?)', rows)\n    query = \"\"\"\n    SELECT\n        dept,\n        SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid_sum,\n        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_cnt\n    FROM t\n    GROUP BY dept\n    HAVING SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) >= 100\n    ORDER BY dept\n    \"\"\"\n    return db.execute(query).fetchall()",
    "tests": "dept_summary([('A','paid',60),('A','paid',50),('A','pending',20),('B','paid',40)]) == [('A', 110, 1)]\ndept_summary([('X','paid',100),('Y','paid',100),('Y','pending',5)]) == [('X', 100, 0), ('Y', 100, 1)]\ndept_summary([]) == []",
    "question": "Which clause filters aggregated groups after GROUP BY has run?",
    "options": [
      "HAVING",
      "WHERE",
      "ORDER BY"
    ],
    "why": "WHERE filters individual rows before grouping; HAVING filters groups after aggregate functions like SUM and COUNT are evaluated.",
    "stretch": "Write a Recursive CTE that returns the full slash-separated path ('Root / Tech / AI') for every node in a category tree."
  },
  {
    "id": "dbsql-04-window-functions-analytics",
    "title": "Window Functions Mastery",
    "goal": "Select the Top-N rows per group using a CTE and DENSE_RANK / ROW_NUMBER.",
    "refs": [
      32,
      59,
      45
    ],
    "intro": "One of the most frequent real-world and interview SQL tasks is 'find the top 2 highest-paid employees in each department' or 'keep only the latest event per user'. Window functions solve this cleanly in a single query without correlated subqueries.",
    "mechanism": "Assign a rank inside each PARTITION BY group ordered by the metric descending. Because window functions cannot be filtered directly inside WHERE, wrap the windowed query in a CTE and filter WHERE rnk <= N in the outer SELECT.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE emp(dept TEXT, name TEXT, sal INT)')\ndb.executemany('INSERT INTO emp VALUES (?,?,?)', [('Eng','Ada',120),('Eng','Bo',120),('Eng','Cy',90),('Ops','Di',80)])\nq = '''WITH r AS (\n  SELECT dept, name, sal, DENSE_RANK() OVER (PARTITION BY dept ORDER BY sal DESC) AS rnk\n  FROM emp\n) SELECT dept, name, sal FROM r WHERE rnk = 1 ORDER BY dept, name'''\nprint(db.execute(q).fetchall())",
    "trace": "Both Ada and Bo tie at 120 in Eng so both get rnk=1; Di gets rnk=1 in Ops.",
    "advanced": "Watch out for the default RANGE frame when using ORDER BY inside OVER(): tied sort keys are summed together unless you specify ROWS BETWEEN. Use NULLIF(denom, 0) to avoid divide-by-zero errors in growth calculations.",
    "task": "Write latest_per_user(rows) using SQLite. Given (user_id, ts, status) rows with unique (user_id, ts), return (user_id, status) for each user's highest ts, ordered by user_id.",
    "starter": "def latest_per_user(rows):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE ev(uid INT, ts INT, status TEXT)')\n    db.executemany('INSERT INTO ev VALUES (?,?,?)', rows)\n    query = \"\"\"\n    SELECT uid, status FROM ev ORDER BY uid\n    \"\"\"\n    return db.execute(query).fetchall()",
    "hint": "Use a CTE with ROW_NUMBER() OVER (PARTITION BY uid ORDER BY ts DESC) AS rn, then SELECT uid, status FROM cte WHERE rn = 1 ORDER BY uid.",
    "answer": "def latest_per_user(rows):\n    import sqlite3\n    db = sqlite3.connect(':memory:')\n    db.execute('CREATE TABLE ev(uid INT, ts INT, status TEXT)')\n    db.executemany('INSERT INTO ev VALUES (?,?,?)', rows)\n    query = \"\"\"\n    WITH ranked AS (\n        SELECT uid, status, ROW_NUMBER() OVER (PARTITION BY uid ORDER BY ts DESC) AS rn\n        FROM ev\n    )\n    SELECT uid, status FROM ranked WHERE rn = 1 ORDER BY uid\n    \"\"\"\n    return db.execute(query).fetchall()",
    "tests": "latest_per_user([(1,10,'init'),(1,20,'paid'),(2,5,'open')]) == [(1,'paid'),(2,'open')]\nlatest_per_user([(3,99,'done'),(3,10,'new')]) == [(3,'done')]\nlatest_per_user([]) == []",
    "question": "For scores [100, 100, 90] ordered descending, what DENSE_RANK() value does 90 receive?",
    "options": [
      "2",
      "3",
      "1"
    ],
    "why": "DENSE_RANK() assigns 1 to both 100s and does not skip numbers, so 90 receives rank 2 (whereas RANK() would skip to 3).",
    "stretch": "Compute a 3-row moving average over daily sales using ROWS BETWEEN 2 PRECEDING AND CURRENT ROW."
  },
  {
    "id": "dbsql-05-indexing-explain-query-tuning",
    "title": "Indexing & Query Tuning",
    "goal": "Design a composite covering index following the Equality-Range-Sort rule and verify with EXPLAIN QUERY PLAN.",
    "refs": [
      82,
      83,
      60
    ],
    "intro": "For a composite B-tree, try leading equality columns followed by the range or sort column. This exercise tests a column ordering heuristic. Actual plan choice depends on the workload.",
    "mechanism": "A covering index can supply every requested value. PostgreSQL may still visit the table to check visibility. An expression such as LOWER(email) can benefit from a matching expression index.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE ord(tenant INT, status TEXT, created INT, total INT)')\ndb.execute('CREATE INDEX idx_cov ON ord(tenant, status, created, total)')\nplan = db.execute(\"EXPLAIN QUERY PLAN SELECT total FROM ord WHERE tenant=1 AND status='paid' AND created>=100\").fetchall()\nprint(plan[0][3])",
    "trace": "Notice 'SEARCH ord USING COVERING INDEX idx_cov'—SQLite satisfies both the filter and SELECT total directly from the index.",
    "advanced": "Try a partial index when only a small fraction of rows qualify. GIN can support JSONB containment and text search. BRIN summarizes page ranges. Compare realistic plans and remember that EXPLAIN ANALYZE executes the query.",
    "task": "Write index_usable(index_cols, eq_cols, range_col) returning True if index_cols (a tuple of column names) starts with all columns in eq_cols (in any order) immediately followed by range_col (if range_col is not None); otherwise False.",
    "starter": "def index_usable(index_cols, eq_cols, range_col):\n    pass",
    "hint": "Check len(index_cols) >= len(eq_cols) + (1 if range_col else 0), set(index_cols[:len(eq_cols)]) == set(eq_cols), and if range_col, index_cols[len(eq_cols)] == range_col.",
    "answer": "def index_usable(index_cols, eq_cols, range_col):\n    k = len(eq_cols)\n    need = k + (1 if range_col is not None else 0)\n    if len(index_cols) < need:\n        return False\n    if set(index_cols[:k]) != set(eq_cols):\n        return False\n    if range_col is not None and index_cols[k] != range_col:\n        return False\n    return True",
    "tests": "index_usable(('tenant','status','created','total'), ['status','tenant'], 'created') == True\nindex_usable(('created','tenant','status'), ['tenant','status'], 'created') == False\nindex_usable(('tenant','status'), ['tenant'], None) == True",
    "question": "Why does WHERE EXTRACT(YEAR FROM created_at) = 2026 prevent a standard B-Tree index on created_at from being used for a range seek?",
    "options": [
      "Applying a function to the column makes the predicate non-SARGable unless an expression index exists",
      "B-Tree indexes cannot index timestamp columns",
      "EXTRACT always forces a table lock"
    ],
    "why": "A half-open range from the start of 2026 up to the start of 2027 permits a range scan on raw timestamps. Use the intended time zone. The planner can still choose a sequential scan.",
    "stretch": "Run EXPLAIN QUERY PLAN on a SQLite table with and without a partial index WHERE status='pending'."
  },
  {
    "id": "dbsql-06-transactions-locking-migrations-scaling",
    "title": "Transactions, Locks & Scaling",
    "goal": "Prevent overselling and lost updates using atomic conditional updates and optimistic version checks.",
    "refs": [
      84,
      34,
      33
    ],
    "intro": "If two clients both read 100, subtract 70 and write back 30, the final balance records only one withdrawal. This is a lost update.",
    "mechanism": "A conditional update checks funds and debits in one statement. A version check can protect document edits. The application decides how to report a version conflict.",
    "example": "import sqlite3\ndb = sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE wallet(id INT PRIMARY KEY, bal INT)')\ndb.execute('INSERT INTO wallet VALUES (1, 100)')\ncur = db.execute('UPDATE wallet SET bal = bal - 70 WHERE id = 1 AND bal >= 70')\nprint('first ok:', cur.rowcount == 1)\ncur2 = db.execute('UPDATE wallet SET bal = bal - 70 WHERE id = 1 AND bal >= 70')\nprint('second ok:', cur2.rowcount == 1)\nprint('final bal:', db.execute('SELECT bal FROM wallet WHERE id=1').fetchone()[0])",
    "trace": "The first withdrawal updates 1 row (balance becomes 30); the second sees bal < 70 and updates 0 rows, preventing negative balance without race conditions.",
    "advanced": "FOR UPDATE SKIP LOCKED skips rows held by other workers. Claim and mark the selected jobs in the same transaction before releasing locks. Table locks can still block, and repeatedly skipped jobs may wait. Use recovery and idempotency for interrupted work.",
    "task": "Write occ_update(db_rows, row_id, expected_version, new_val) simulating optimistic locking. db_rows is a dict {id: (val, version)}. If row_id exists and its version == expected_version, update it to (new_val, expected_version + 1) and return True; otherwise leave db_rows unchanged and return False.",
    "starter": "def occ_update(db_rows, row_id, expected_version, new_val):\n    pass",
    "hint": "Check row_id in db_rows and db_rows[row_id][1] == expected_version before mutating.",
    "answer": "def occ_update(db_rows, row_id, expected_version, new_val):\n    if row_id not in db_rows or db_rows[row_id][1] != expected_version:\n        return False\n    db_rows[row_id] = (new_val, expected_version + 1)\n    return True",
    "tests": "d={1:('a',1)}; occ_update(d,1,1,'b') == True and d[1] == ('b',2)\nd={1:('b',2)}; occ_update(d,1,1,'c') == False and d[1] == ('b',2)\nd={}; occ_update(d,9,1,'x') == False",
    "question": "What is the main advantage of SELECT ... FOR UPDATE SKIP LOCKED for a PostgreSQL job queue?",
    "options": [
      "Multiple workers claim different pending jobs concurrently without waiting on each other's row locks",
      "It disables MVCC snapshots for the entire database",
      "It automatically shards the jobs table across servers"
    ],
    "why": "SKIP LOCKED lets workers bypass conflicting row locks. They must still change the job state atomically and handle retries and failures.",
    "stretch": "Describe how transfers in both directions could lock accounts in the same order to avoid a two-account lock cycle."
  }
]);
