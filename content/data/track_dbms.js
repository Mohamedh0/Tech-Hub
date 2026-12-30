window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "dbms",
  order: 2,
  name: "Databases & DBMS",
  icon: "🗄️",
  category: "Core CS",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "GeeksforGeeks DBMS + Postgres Internals",
  sourceUrl: "https://www.geeksforgeeks.org/dbms/dbms/",
  description: "From zero SQL & schema design to senior database internals: 1NF–BCNF, Window Functions, B+Tree vs LSM-Tree, EXPLAIN ANALYZE, ACID, MVCC, WAL, and Sharding.",
  articles: [
    {
      id: "dbms-01-modeling-normalization",
      order: 1,
      short: "ER Modeling & Normalization",
      title: "Relational Schema Design, Keys & Normalization (1NF → BCNF Step-by-Step)",
      level: "Foundation",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks DBMS", url: "https://www.geeksforgeeks.org/dbms/dbms/" }],
      summary: "Complete guide to relational schema design: six common key terms, ER modeling diagram, step-by-step 1NF→2NF→3NF→BCNF transformation with a worked BCNF example, SQL DDL, and strategic denormalization.",
      markdown: `# Relational Schema Design, Keys & Normalization (1NF → BCNF)

> [!NOTE]
> **Beginner Mental Model:** Imagine storing your entire company's orders in one giant Excel spreadsheet where every row repeats the customer's name, address, email, and comma-separated product list. When a customer moves houses, you have to hunt down 47 rows—miss 1 row, and your database now contradicts itself (**Update Anomaly**)! **Normalization** is the disciplined art of splitting data so every fact lives in **exactly one place**.

---

## 1. The 6 Key Types (With Concrete Examples)

Consider \`users(id, email, ssn, name, country)\`. For this exercise assume each of \`id\`, \`email\` and \`ssn\` is individually unique, mandatory and minimal. Verify real identifiers against your own business rules.
1. **Super Key:** Any combination of columns that uniquely identifies a row — e.g. \`(id)\`, \`(email)\`, \`(id, name)\`, \`(email, country)\`.
2. **Candidate Key:** A **minimal** Super Key (dropping any column breaks uniqueness) — \`(id)\`, \`(email)\`, \`(ssn)\`.
3. **Primary key** — one chosen candidate key. A table has at most one primary key, which can contain multiple columns.
4. **Alternate keys** — other candidate keys. Use \`UNIQUE\` and \`NOT NULL\` for each in this example.
5. **Foreign key** — one or more columns referencing a key in the same or another table. For example, \`orders.user_id\` can reference \`users.id\`. Use \`NOT NULL\` if each order must identify a user.
6. **Composite key.** Two or more columns jointly identify a row. For example, an enrolment table can have a single-column primary key \`id\` and an alternate key \`(student_id, course_id)\` enforced by a unique constraint and two non-null columns. Either candidate key could be chosen as primary. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)

---

## 2. Step-by-Step Normalization Walkthrough (1NF → 2NF → 3NF)

Start with a messy unnormalized table storing orders, items, customers, and fulfillment departments together:
\`OrdersRaw(order_id, customer_id, customer_email, items_csv, dept_name, dept_manager)\`
where \`items_csv\` packs repeating groups like \`"101:Laptop:1, 205:Mouse:2"\` (each item containing \`product_id\`, \`product_name\`, and \`qty\`).

### Step 1 → First Normal Form (1NF): Atomic Values Only
- **Bug:** \`items_csv\` stores multiple products inside one text cell—you cannot index, join, or sum quantities cleanly!
- **Fix:** Split repeating items into separate rows, introducing explicit atomic columns \`product_id\`, \`product_name\`, and \`qty\`:
  - \`orders(order_id, customer_id, customer_email, dept_name, dept_manager)\`
  - \`order_items(order_id, product_id, product_name, qty)\` with primary key \`(order_id, product_id)\`. Assume one line per product per order. Use a line number if the product can appear on multiple lines.

### Step 2 → Second Normal Form (2NF): No Partial Dependencies
- **Rule** — In 2NF the table is already in 1NF and no attribute outside all candidate keys depends on a proper subset of any candidate key.
- **Example** — the whole line key determines \`product_name\`, but \`product_id\` alone already determines it. This makes the dependency partial.
- **Fix:** Move \`product_name\` into \`products(product_id, product_name)\`, leaving \`order_items(order_id, product_id, qty)\`.

### Step 3 → Third Normal Form (3NF): No Transitive Dependencies
- **Rule** — A functional dependency \`X → A\` means that equal values of X always imply equal A. For 3NF, whenever A is outside X, either X must identify a whole row or A must belong to some candidate key. The next example assumes one current email per customer and one current manager per department.
- **Bugs in \`orders\`:** Two transitive chains exist: (1) \`order_id → customer_id → customer_email\`, and (2) \`order_id → dept_name → dept_manager\`! If a department changes managers, you would have to update thousands of historical orders.
- **Fix:** Extract both entities cleanly into \`customers(customer_id, email)\` and \`departments(dept_id, dept_name, dept_manager)\`, referencing \`customer_id\` and \`dept_id\` as Foreign Keys on \`orders\`.

### Normalized ER Diagram (3NF Schema)

\`\`\`mermaid
erDiagram
    CUSTOMERS ||--o{ ORDERS : places
    DEPARTMENTS ||--o{ ORDERS : fulfills
    ORDERS ||--o{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : referenced_in

    CUSTOMERS {
        bigint customer_id PK
        text email UK
    }
    DEPARTMENTS {
        bigint dept_id PK
        text dept_name UK
        text dept_manager
    }
    ORDERS {
        bigint order_id PK
        bigint customer_id FK
        bigint dept_id FK
        timestamptz created_at
    }
    PRODUCTS {
        bigint product_id PK
        text product_name
        int price_cents
    }
    ORDER_ITEMS {
        bigint order_id PK, FK
        bigint product_id PK, FK
        int qty
        int unit_price_cents
    }
\`\`\`

---

## 3. Worked BCNF Example (3NF That Still Has an Anomaly!)

**Boyce-Codd Normal Form (BCNF):** For *every* non-trivial Functional Dependency \`X → Y\`, \`X\` must be a **Super Key**.

Consider \`CourseEnrollment(student_id, course, instructor)\` with two business rules:
1. Each \`(student_id, course)\` has exactly one \`instructor\` → \`(student_id, course) → instructor\`.
2. Each \`instructor\` teaches **only one** \`course\` → \`instructor → course\`.

| \`student_id\` | \`course\` | \`instructor\` |
| --- | --- | --- |
| \`S1\` | \`DBMS\` | \`Dr. Stone\` |
| \`S2\` | \`DBMS\` | \`Dr. Stone\` |
| \`S3\` | \`OS\` | \`Dr. Tanenbaum\` |

- **Why is this in 3NF?** The candidate keys are \`(student_id, course)\` and \`(student_id, instructor)\`. In \`instructor → course\`, \`course\` is a **prime attribute** (part of a candidate key), which 3NF allows!
- **Why does it violate BCNF?** The determinant \`instructor\` is **not a Super Key**! So we still have a **Deletion Anomaly** (if S3 drops out, we lose the fact that Dr. Tanenbaum teaches OS).
- **BCNF decomposition** — use \`InstructorCourse(instructor, course)\` keyed by instructor and \`StudentInstructor(student_id, instructor)\` keyed by the pair. Joining on instructor recovers the original rows. There is a trade-off. Two instructors might teach the same course, so the two local keys alone cannot prevent a student from taking that course twice. Enforce that rule separately or keep the 3NF design.

---

## 4. Production SQL DDL (Normalized Schema with Constraints)

\`\`\`sql
CREATE TABLE customers (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email       TEXT NOT NULL UNIQUE
);

CREATE TABLE departments (
    dept_id      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    dept_name    TEXT NOT NULL UNIQUE,
    dept_manager TEXT NOT NULL
);

CREATE TABLE products (
    product_id   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name TEXT NOT NULL,
    price_cents  INT  NOT NULL CHECK (price_cents >= 0)
);

CREATE TABLE orders (
    order_id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL REFERENCES customers(customer_id),
    dept_id     BIGINT NOT NULL REFERENCES departments(dept_id),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
    order_id         BIGINT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
    product_id       BIGINT NOT NULL REFERENCES products(product_id),
    qty              INT    NOT NULL CHECK (qty > 0),
    unit_price_cents INT    NOT NULL CHECK (unit_price_cents >= 0), -- Intentional historical snapshot!
    PRIMARY KEY (order_id, product_id)
);
\`\`\`

---

## 5. Normalization vs. Strategic Denormalization

> [!TIP]
> **Normalize by meaning.** A sale price fixed at checkout describes that order line, while the current catalog price describes a product. Keeping both preserves two different facts and need not violate normalization. A cached comment count is a derived value and needs a consistency policy.

| Approach | Advantages | Limitations |
| --- | --- | --- |
| **Normalized** | Reduces anomalies associated with redundant dependencies | Some reports require multiple joins |
| **Denormalized** | Precomputed values can simplify frequent queries | Duplicated values need a refresh policy |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa How does a primary key influence MySQL InnoDB storage?
The clustered index stores row data in its leaves. Inserting randomly distributed keys can touch more pages than inserting increasing keys. A time-ordered UUID can improve locality, but page splits and ordering still depend on the workload.
:::

:::qa Why store the agreed unit price on the order line?
A product's catalog price changes over time, whereas a past invoice is an **immutable historical fact**. Storing \`unit_price_cents\` at checkout time prevents a future \`UPDATE products SET price_cents = ...\` from silently altering last year's accounting records.
:::
`
    },
    {
      id: "dbms-02-advanced-sql",
      order: 2,
      short: "Advanced SQL Mastery",
      title: "SQL from Beginner to Senior: Execution Order, Joins, CTEs & Window Functions",
      level: "Intermediate",
      readMin: 18,
      sources: [
        { label: "GeeksforGeeks DBMS", url: "https://www.geeksforgeeks.org/dbms/dbms/" },
        { label: "LeetCode SQL 50", url: "https://leetcode.com/studyplan/" }
      ],
      summary: "Learn logical query order, JOIN pitfalls (INNER vs LEFT + WHERE trap), Recursive CTEs, Window Functions (ROW_NUMBER, DENSE_RANK, LAG/LEAD, moving averages), and fixing N+1 & OFFSET bugs.",
      markdown: `# SQL from Beginner to Senior: Execution Order, CTEs & Window Functions

> [!NOTE]
> SQL describes a result. The logical order below explains which values are available to each clause. The optimizer can choose a different physical order. These PostgreSQL examples use independent sample schemas.

---

## 1. Logical order for a simple SELECT

\`\`\`text
1. FROM / JOIN       ← Assemble source tables
2. WHERE             ← Filter individual rows BEFORE grouping
3. GROUP BY          ← Collapse rows into buckets
4. HAVING            ← Filter buckets AFTER aggregation (e.g. HAVING COUNT(*) >= 5)
5. WINDOW FUNCTIONS  ← Compute OVER (...) across remaining rows WITHOUT collapsing them!
6. SELECT            ← Evaluate expressions & assign column aliases
7. DISTINCT          ← Remove duplicates
8. ORDER BY          ← Sort final output
9. LIMIT / OFFSET    ← Return final page
\`\`\`

### Classic Beginner Bug: The \`LEFT JOIN\` + \`WHERE\` Trap!

\`\`\`sql
-- Mistake 1. Grouping only by name merges different users named Alex.
-- PostgreSQL would reject selecting u.id here without grouping by it.
SELECT u.name, COUNT(o.id)
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.name;

-- Mistake 2. This WHERE condition rejects the NULLs from unmatched rows.
SELECT u.id, u.name, COUNT(o.id)
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.status = 'paid'        -- Drops users with 0 orders because o.status is NULL!
GROUP BY u.id, u.name;

-- Count paid orders for each user, including users who have none.
SELECT u.id, u.name, COUNT(o.id) AS paid_orders
FROM users u
LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'paid'
GROUP BY u.id, u.name;
\`\`\`

---

## 2. Window Functions & Moving Averages

With \`GROUP BY\`, 100 employee rows collapse into 5 department rows—you lose individual names. **Window Functions** compute aggregates/ranks *while keeping every single row intact*!

| Function | Scores \`100, 100, 90\` → | Real Interview Question |
| --- | --- | --- |
| \`ROW_NUMBER()\` | \`1, 2, 3\` (strictly unique) | "Keep only the latest login row per user (deduplication)" |
| \`RANK()\` | \`1, 1, 3\` (skips 2) | "Olympic-style leaderboard rankings" |
| \`DENSE_RANK()\` | \`1, 1, 2\` (no gaps!) | "LeetCode 185: Top 3 distinct salaries per department" |
| \`LAG(x, 1)\` / \`LEAD(x, 1)\` | Previous / Next row | "Find 3 consecutive identical numbers" / Day-over-Day growth |
| \`AVG(x) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)\` | Up to three rows | Three-day mean with one row per calendar day |

### Example A: Top 3 Distinct Salaries per Department

\`\`\`sql
WITH ranked AS (
    SELECT
        d.name AS department,
        e.name AS employee,
        e.salary,
        DENSE_RANK() OVER (PARTITION BY e.department_id ORDER BY e.salary DESC) AS rnk,
        ROUND(100.0 * e.salary / NULLIF(SUM(e.salary) OVER (PARTITION BY e.department_id), 0), 1) AS pct_of_dept
    FROM employees e
    JOIN departments d ON d.id = e.department_id
    WHERE e.salary IS NOT NULL
)
SELECT department, employee, salary, pct_of_dept
FROM ranked
WHERE rnk <= 3
ORDER BY department, salary DESC;
\`\`\`

### Example B. Three-day moving average

Assume one row per day with no gaps and a numeric revenue value. The first two averages use partial windows. With missing dates this query would average the latest three recorded rows.

\`\`\`sql
SELECT
    sale_date,
    revenue,
    ROUND(
        AVG(revenue) OVER (
            ORDER BY sale_date
            ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
        ), 2
    ) AS rolling_3d_avg
FROM daily_sales
ORDER BY sale_date;
\`\`\`

**Sample Result:**

| \`sale_date\` | \`revenue\` | \`rolling_3d_avg\` | Window Included |
| --- | --- | --- | --- |
| \`2026-12-01\` | \`100\` | \`100.00\` | \`[100]\` |
| \`2026-12-02\` | \`160\` | \`130.00\` | \`[100, 160]\` |
| \`2026-12-03\` | \`190\` | \`150.00\` | \`[100, 160, 190]\` |
| \`2026-12-04\` | \`250\` | \`200.00\` | \`[160, 190, 250]\` |

---

## 3. Recursive CTEs (Hierarchies, Org Charts & Graphs)

A **Recursive CTE** (\`WITH RECURSIVE\`) starts with an **anchor query** (the root) and repeatedly joins against itself until no new rows are produced—perfect for org charts, category trees, and bill-of-materials queries!

\`\`\`sql
WITH RECURSIVE org_tree AS (
    -- Anchor member: CEO (no manager)
    SELECT id, name, manager_id, 0 AS depth, name::TEXT AS path
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive member: join direct reports
    SELECT e.id, e.name, e.manager_id, t.depth + 1, t.path || ' -> ' || e.name
    FROM employees e
    JOIN org_tree t ON e.manager_id = t.id
)
SELECT id, name, depth, path
FROM org_tree
ORDER BY depth, id;
\`\`\`

**Sample Result:**

| \`id\` | \`name\` | \`depth\` | \`path\` |
| --- | --- | --- | --- |
| \`1\` | \`Maya\` | \`0\` | \`Maya\` |
| \`2\` | \`Omar\` | \`1\` | \`Maya -> Omar\` |
| \`3\` | \`Sara\` | \`1\` | \`Maya -> Sara\` |
| \`4\` | \`Liam\` | \`2\` | \`Maya -> Omar -> Liam\` |

---

## 4. Production SQL Anti-Patterns That Kill Latency

### Anti-Pattern 1: N+1 Queries
Fetching 100 orders (1 query), then looping in Python/JS to fetch each user (100 more queries!). **Fix:** Use a SQL \`JOIN\` or a single batched query (\`WHERE id = ANY($1)\`).

### Anti-Pattern 2: Deep \`OFFSET\` Pagination
A large offset can require computing many discarded rows. For a next-page query, use a non-null timestamp and a unique ID. Bind the last returned timestamp and ID as \`$1\` and \`$2\` and try an index on \`(created_at DESC, id DESC)\`.

\`\`\`sql
SELECT id, created_at, title
FROM posts
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 20;
\`\`\`

### Anti-Pattern 3: Non-SARGable Filters
A predicate like \`EXTRACT(YEAR FROM created_at) = 2026\` can prevent a direct range lookup on the original timestamp. Try \`created_at >= '2026-01-01' AND created_at < '2027-01-01'\` with the intended time zone. For \`LOWER(email)\` consider an expression index on \`LOWER(email)\`.

---

## 5. CTEs vs. Subqueries vs. Window Functions

| Construct | Advantages | Limitations |
| --- | --- | --- |
| **CTEs** | Name intermediate results and express recursive queries | Materialization can limit filter pushdown |
| **Window functions** | Compute ranks without collapsing the input rows | May need sorting. Filter results in an outer query. |
| **Correlated Subqueries** | Concise for simple \`EXISTS\` checks | Can degrade to \`O(N × M)\` nested loops if the planner cannot rewrite to a join |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why can't you write \`WHERE ROW_NUMBER() OVER (...) <= 3\` directly in PostgreSQL/MySQL?
Because \`WHERE\` executes at **Step 2**, *before* Window Functions are computed at **Step 5**! Wrap the window query in a **CTE (\`WITH ranked AS (...)\`)** and filter \`WHERE rnk <= 3\` in the outer query.
:::

:::qa What is the difference between \`ROWS BETWEEN\` and \`RANGE BETWEEN\` in a Window Function?
\`ROWS\` counts positions in the ordered partition, stopping at its edges. \`RANGE\` uses the ordering values, so ties may include more rows. For deterministic row numbering break ties with a unique key.
:::
`
    },
    {
      id: "dbms-03-indexing-query-opt",
      order: 3,
      short: "Indexing & Query Tuning",
      title: "Storage Engines, B+Trees, LSM-Trees & Reading EXPLAIN ANALYZE",
      level: "Senior",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks DBMS", url: "https://www.geeksforgeeks.org/dbms/dbms/" }],
      summary: "How fanout affects tree height and page reads, Composite Leftmost-Prefix rule, Covering & Partial indexes, B+Tree vs LSM-Tree comparison table, and annotated EXPLAIN (ANALYZE, BUFFERS) output.",
      markdown: `# Storage Engines, B+Trees, LSM-Trees & Query Optimization

> [!NOTE]
> An unindexed lookup may scan the entire table. A tree index narrows a search by choosing a child at each level. Time depends on cache hits, matching rows and storage, so measure it using your own query plan.

---

## 1. A simplified B+ tree

- PostgreSQL commonly uses 8 KiB database pages and InnoDB defaults to 16 KiB. These are logical storage units. A cached page may need no disk read.
- **Fanout** is the number of children of an internal node. Wider keys generally leave space for fewer entries.
- PostgreSQL B-tree leaves point to table tuples. InnoDB clustered index leaves hold row data. Linked leaves support ordered range scans.
- Suppose a root has 500 children, each points to 500 leaves, and each leaf holds 500 entries. These three levels can hold \`500³ = 125,000,000\` entries. Actual occupancy, cached levels and table lookups determine the reads.

---

## 2. Mastering Composite Indexes (The Leftmost-Prefix Rule)

Think of a composite index \`(tenant_id, status, created_at DESC)\` as a phonebook sorted first by **Last Name**, then **First Name**, then **Age**:
- Looking up \`Last Name = Smith\`? **Fast!**
- Looking up \`Last Name = Smith AND First Name = Alice\`? **Fast!**
- Searching for \`First Name = Alice\` alone can require scanning many entries. With few distinct surnames, PostgreSQL 18 may instead use a [skip scan](https://www.postgresql.org/docs/18/indexes-multicolumn.html) and look for Alice within each surname. Compare plans on representative data.

\`\`\`sql
-- This query fixes tenant and status, then reads the newest timestamps.
CREATE INDEX idx_orders_tenant_status_created
ON orders (tenant_id, status, created_at DESC)
INCLUDE (id, total_cents);
\`\`\`

This index includes \`total_cents\` for this query and \`id\` for the later plan example. Use it on a representative test database.

\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT total_cents FROM orders
WHERE tenant_id = 42 AND status = 'paid'
ORDER BY created_at DESC LIMIT 20;
\`\`\`

If PostgreSQL chooses an **index-only scan**, inspect \`Heap Fetches\`. PostgreSQL checks a visibility map to decide whether the tuples on a heap page are visible to every relevant transaction. A recently changed page may still require a heap visit. [Index-only scans](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)

### Trade-Off: Why Not Index Every Column?
Indexes use storage and add maintenance work. PostgreSQL can skip ordinary index updates for some same-page updates that leave indexed columns unchanged. Cleanup of obsolete entries can happen later. A partial index stores only rows satisfying its predicate.

\`\`\`sql
-- Indexes only the 0.5% pending jobs instead of 50 million completed jobs!
CREATE INDEX idx_jobs_pending ON jobs (run_at) WHERE status = 'pending';
\`\`\`

---

## 3. LSM-Trees vs. B+Trees (Complete Storage Engine Comparison)

A log-structured merge tree (LSM) batches changes in memory and writes sorted files. This can improve ingestion throughput, while later merges consume I/O. A typical RocksDB-style path works as follows.
1. Incoming write appends to an on-disk **WAL** (for durability) and inserts into an in-memory sorted tree (**MemTable**).
2. A flush writes buffered entries to an immutable sorted file called an SSTable. Buffer size and flush triggers are configurable.
3. Compaction merges files and can discard obsolete versions and deletion markers once safe for readers.
4. **Bloom Filters** (tiny probabilistic bitsets in RAM) tell point-reads *"Key X is definitely NOT in SSTable #4"* — avoiding wasted disk reads!

| Dimension | B+Tree (In-Place Update) | LSM-Tree (Append-Only + Compaction) |
| --- | --- | --- |
| **Write pattern** | Modify tree pages and occasionally split nodes | Flush batches to sorted files and rewrite data during compaction |
| **Write throughput** | Sensitive to page locality and caching | Sensitive to write buffering and compaction bandwidth |
| **Point reads** | Traverse the tree and possibly fetch a table row | May check multiple files, assisted by indexes and filters |
| **Range Scans** | **Excellent** (linked leaf pages) | Good, but must merge-iterate across multiple SSTable levels |
| **Space use** | Depends on page occupancy and obsolete entries | Depends on compression, retained versions and compaction policy |
| **Main Bottleneck** | Random write I/O & page fragmentation | Background **Compaction** I/O spikes (write amplification) |
| **Representative Engines** | PostgreSQL, MySQL InnoDB, SQLite, Oracle | RocksDB, Cassandra, ScyllaDB, LevelDB, Pebble |

---

## 4. Reading \`EXPLAIN (ANALYZE, BUFFERS)\` Like a Senior DBA

\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents FROM orders
WHERE tenant_id = 42 AND status = 'paid'
ORDER BY created_at DESC LIMIT 20;
\`\`\`

### Illustrative plan with both output columns in the index

\`\`\`text
Limit  (cost=0.43..1.92 rows=20 width=16) (actual time=0.041..0.058 rows=20 loops=1)
  Buffers: shared hit=5
  ->  Index Only Scan using idx_orders_tenant_status_created on orders
        (cost=0.43..482.10 rows=6480 width=16) (actual time=0.039..0.052 rows=20 loops=1)
        Index Cond: ((tenant_id = 42) AND (status = 'paid'::text))
        Heap Fetches: 0                 <-- No heap visibility checks needed for this scan
        Buffers: shared hit=5           <-- Five buffer hits, possibly including repeat visits
Planning Time: 0.142 ms
Execution Time: 0.089 ms                <-- Sub-millisecond query!
\`\`\`

**4 Things to Inspect Immediately:**
1. **Scan node.** A sequential scan can be the cheapest plan when the query needs much of a table. Compare the amount of work for each plan on representative inputs.
2. **Estimated and actual rows.** If the estimates differ greatly from measured rows per loop, check for stale statistics, skew and correlations. Refresh statistics where appropriate.
3. **Buffers.** A shared hit found the page in PostgreSQL’s buffer cache. A shared read may still come from the operating system cache. Inspect heap fetches separately to understand visibility checks.
4. **Sort method.** An external merge used temporary disk space. Check the number and width of rows and whether an index can provide the ordering before changing memory settings.

---

## 5. Check Your Understanding (Interview Q&A)

:::qa Can a Bloom Filter ever produce a False Negative?
A standard insert-only Bloom filter queried with the same hash functions has no false negatives for inserted keys. A positive result still requires a lookup because other keys may have set the same bits. Clearing shared bits on deletion would break the guarantee.
:::

:::qa When should I put \`total_cents\` in INCLUDE instead of the index key?
Use it as payload when the query only returns it. Included columns are stored in leaf tuples and do not determine index order or uniqueness. Consider a key column if you need to search or order by it. Wider leaf tuples still cost storage and write work. Check the actual plan for heap visits.
:::
`
    },
    {
      id: "dbms-04-acid-mvcc-wal",
      order: 4,
      short: "ACID, MVCC & WAL",
      title: "Transactions, ACID, Isolation Levels, MVCC & WAL Crash Recovery",
      level: "Senior",
      readMin: 18,
      sources: [{ label: "GeeksforGeeks DBMS", url: "https://www.geeksforgeeks.org/dbms/dbms/" }],
      summary: "ACID from first principles, step-by-step T1/T2 isolation anomaly traces, PostgreSQL MVCC internals, and why PostgreSQL WAL recovery is Redo-only compared to classic 3-phase ARIES.",
      markdown: `# Transactions, ACID, Isolation Levels, MVCC & WAL

> [!NOTE]
> A transfer debits Alice and credits Bob. Put both statements in one transaction, check that each affected the intended row, and roll back if either fails. Atomicity alone cannot detect a missing recipient if an update silently affects zero rows.

---

## 1. ACID Explained Simply
- **Atomicity (All or Nothing):** Either *both* Alice's debit and Bob's credit succeed, or *neither* does.
- **Consistency** — correct transaction logic and database constraints preserve the rules of the application at commit.
- **Isolation** determines which concurrent changes a transaction can observe. The guarantees depend on the isolation level.
- **Durability** protects committed work within configured failure assumptions. Asynchronous commit can acknowledge a change before its log records reach durable storage.

---

## 2. The 4 Concurrency Anomalies (With T1 / T2 Traces)

| Anomaly | Concrete Example | Prevented At |
| --- | --- | --- |
| **Dirty Read** | T1 reads T2's *uncommitted* balance; T2 rolls back! | \`Read Committed\`+ |
| **Non-Repeatable Read** | T1 reads \`price = \$10\`, T2 commits \`\$20\`, T1 re-reads and sees \`\$20\` in the same tx! | \`Repeatable Read\`+ |
| **Phantom Read** | T1 counts 5 rows matching \`WHERE status='open'\`; T2 inserts a 6th row; T1 re-counts and sees 6! | \`Serializable\` (and PG \`Repeatable Read\`) |
| **Write skew** | Both doctors see two people on duty and each removes a different row | Serializable with invariant checks and retries, or a shared locking protocol |

*Engine Defaults:* **PostgreSQL** defaults to \`Read Committed\`; **MySQL InnoDB** defaults to \`Repeatable Read\`.

### Step-by-Step T1 / T2 Anomaly Timelines

\`\`\`text
1) DIRTY READ (hypothetical Read Uncommitted engine, PostgreSQL prevents this):
   T1: BEGIN;                              T2: BEGIN; UPDATE acct SET bal=500; (uncommitted)
   T1: SELECT bal -> sees 500!             T2: ROLLBACK;  <-- T1 acted on phantom money!

2) NON-REPEATABLE READ (Read Committed):
   T1: BEGIN; SELECT price -> $10
                                           T2: BEGIN; UPDATE items SET price=$20; COMMIT;
   T1: SELECT price -> $20! (changed mid-tx!)

3) PHANTOM READ (Standard Repeatable Read without Snapshot/Gap Locks):
   T1: BEGIN; SELECT COUNT(*) WHERE open -> 5
                                           T2: BEGIN; INSERT INTO tickets(open); COMMIT;
   T1: SELECT COUNT(*) WHERE open -> 6! (new "phantom" row appeared!)

4) WRITE SKEW (Snapshot Isolation / PG Repeatable Read):
   Initial: Alice (on_call=true), Bob (on_call=true). Rule: >= 1 doctor must be on call.
   T1: COUNT(*) WHERE on_call -> 2      T2: COUNT(*) WHERE on_call -> 2
   T1: UPDATE Alice SET on_call=false      T2: UPDATE Bob SET on_call=false
   T1: COMMIT;                             T2: COMMIT;  <-- 0 doctors on call!
\`\`\`

### Single-row safeguards for stock and document edits

\`\`\`sql
-- Approach 1: Pessimistic Row Lock (Best for high contention: bank balance, flash-sale inventory)
BEGIN;
SELECT stock FROM products WHERE id = 99 FOR UPDATE;  -- Locks row until COMMIT!
UPDATE products SET stock = stock - 1 WHERE id = 99 AND stock > 0 RETURNING stock;
-- No returned row means no reservation. Confirm only after commit.
COMMIT;

-- Approach 2: Optimistic Concurrency Control (Best for low contention: profile edits)
UPDATE documents
SET body = $1, version = version + 1
WHERE id = $2 AND version = $3;  -- If no row matches, check for deletion or a stale edit.
\`\`\`

---

## 3. Snapshot reads under PostgreSQL MVCC

With lock-based concurrency control, a long read can delay writes that need conflicting locks on the same data. Lock granularity and isolation level matter. **Multi-version concurrency control (MVCC)** lets ordinary readers use a snapshot while other transactions update rows.
1. \`xmin\` identifies the inserting transaction for a row version. \`xmax\` can reflect a delete, an update or row locking. A nonzero value alone does not establish that the row has disappeared.
2. A normal update creates a replacement tuple version. Older snapshots may still need the previous version.
3. At Read Committed, each ordinary SELECT takes a fresh statement snapshot. At Repeatable Read, later reads share the snapshot established by the first non-transaction-control statement. A transaction also sees its own prior writes.
4. **\`AUTOVACUUM\`** runs in the background to reclaim dead tuples (and freeze old tx IDs to prevent Transaction ID Wraparound!).

---

## 4. Write-ahead logging and crash recovery

PostgreSQL makes the log records describing a change durable before writing the changed data page to persistent storage. With ordinary synchronous commit and reliable storage, commit waits for the required WAL flush. Modified table pages can reach disk later.

> [!WARNING]
> **Crucial Internals Distinction (Common Interview Misconception!):**
> - **Classic ARIES** uses analysis to reconstruct recovery state, redo to repeat logged history, and undo to reverse incomplete transactions.
> - **PostgreSQL** replays WAL from the checkpoint’s redo position. Ordinary heap versions created by transactions that never committed stay invisible after recovery. Later cleanup can reclaim them without a separate row-by-row undo phase.

---

## 5. Concurrency Control Trade-Offs

| Strategy | Advantages | Limitations |
| --- | --- | --- |
| **Pessimistic locking** | Coordinates competing writers before dependent changes | Writers can wait or deadlock |
| **Optimistic version check** | Avoids holding a row lock while a user edits a form | The update still locks rows. A conflict requires resolution. |
| **Serializable** | Committed transactions behave like a serial execution when all participate | Check the business rule in the transaction and retry the whole transaction after a serialization failure |

---

## 6. Check Your Understanding (Interview Q&A)

:::qa Why can a long-running idle-in-transaction session (\`BEGIN;\` left open for hours) severely hurt PostgreSQL performance?
An open transaction can retain a snapshot or locks that delay cleanup. A bare BEGIN does not necessarily acquire a snapshot. Check transaction age, active snapshots and blocking locks before setting an idle-in-transaction timeout.
:::

:::qa Why doesn't PostgreSQL need an ARIES Undo phase during crash recovery?
After redo, heap visibility rules prevent readers from treating an aborted insert as committed. An aborted deletion likewise leaves the previous version visible where appropriate. Vacuum can later reclaim unnecessary versions.
:::
`
    },
    {
      id: "dbms-05-nosql-distributed-db",
      order: 5,
      short: "NoSQL & Distributed DBs",
      title: "Scaling Databases as Traffic Grows: Pooling, Replicas, Sharding & NoSQL",
      level: "Senior",
      readMin: 18,
      sources: [
        { label: "GeeksforGeeks DBMS", url: "https://www.geeksforgeeks.org/dbms/dbms/" },
        { label: "Designed to Scale", url: "https://designed-to-scale.vercel.app/#/request-lifecycle/1" }
      ],
      summary: "Seven database scaling options, PgBouncer connection pooling config & sharding architecture diagram, replication lag, 2PC vs Saga, and choosing among seven database families.",
      markdown: `# Scaling a database as traffic grows

> [!NOTE]
> **Start with the workload.** Ten million registered users tell you little about simultaneous queries, writes per second, or how much data must stay in memory.
> Measure peak concurrency, request latency and storage use. Choose a change that addresses the observed bottleneck and measure again.

---

## 1. Seven options for different bottlenecks

1. **Query tuning.** Replace repeated lookups with joins or batches and compare query plans before and after indexing.
2. **Pooling.** PgBouncer can reuse server connections across many clients. Size the pool for active transactions and measure queueing under peak load.
3. **Caching.** Repeated reads can benefit from Redis. Define acceptable staleness and invalidation before relying on cache hits.
4. **Vertical Scaling:** Upgrade RAM, NVMe IOPS, and CPU cores—keeps joins and local ACID dead simple!
5. **Read replicas.** Asynchronous replicas can lag. When a caller must observe its own commit, read from the primary or verify replay through the required log position. A fixed delay cannot ensure freshness.
6. **Partitioning.** Monthly partitions allow retiring old rows as a unit. Plan for the locks required by detach and drop operations.
7. **Sharding.** Split rows across servers using a key that keeps related requests together. Measure traffic skew as well as the number of keys.

---

## 2. PgBouncer Connection Pooling & Sharding Architecture

\`\`\`mermaid
flowchart LR
    A["2,000 App / Serverless Workers"] --> PB["PgBouncer Pooler<br/>(Transaction Mode)"]
    PB -->|"~60 pooled conns"| R["Shard Router / Citus"]
    R -->|"bucket 0"| S1["Shard 1 Primary"]
    R -->|"bucket 1"| S2["Shard 2 Primary"]
    S1 -.->|"Async WAL"| S1R["Shard 1 Read Replica"]
    S2 -.->|"Async WAL"| S2R["Shard 2 Read Replica"]
\`\`\`

### Example PgBouncer settings for one database and user

The diagram illustrates a possible client count. These settings are a sizing example. Configure authentication, network access, file descriptor limits and transport protection separately. The loopback listener accepts local clients only.

\`\`\`ini
[databases]
app_prod = host=10.0.2.15 port=5432 dbname=app_prod

[pgbouncer]
listen_addr = 127.0.0.1
listen_port = 6432
auth_type = scram-sha-256
pool_mode = transaction
max_client_conn = 5000
default_pool_size = 50
reserve_pool_size = 10
server_idle_timeout = 300
\`\`\`

> [!WARNING]
> In transaction mode, do not rely on session settings or \`LISTEN\` surviving reassignment. \`SET LOCAL\` applies within its transaction. A nonzero \`max_prepared_statements\` in supported versions enables protocol-level named prepared statements. SQL \`PREPARE\` and \`DEALLOCATE\` remain session-specific.

---

## 3. Database Selection Cheat Sheet (7 Families)

| Family | Examples | Typical use | Considerations |
| --- | --- | --- | --- |
| **Relational** | PostgreSQL, MySQL | Transactions, joins and constraints | Cross-region writes introduce coordination and latency costs |
| **In-memory key-value** | Redis, Valkey | Caching, sessions, rankings and pub/sub | Check persistence, replication and acceptable data loss before relying on durable recovery. |
| **Document** | MongoDB, Firestore | Nested records accessed together | Evaluate costs when operations span many documents |
| **Wide-Column** | Cassandra, ScyllaDB | Chat history, IoT telemetry, massive write throughput | Ad-hoc queries on non-key columns |
| **Full-Text Search** | OpenSearch, Elasticsearch | BM25 search, autocomplete, faceting, log analytics | Primary transactional storage |
| **Vector DB** | \`pgvector\`, Qdrant, Pinecone | Semantic RAG embeddings, image/audio similarity | Exact transactional accounting |
| **Columnar OLAP** | ClickHouse, BigQuery, DuckDB | Real-time analytics across billions of rows | Single-row OLTP updates |

---

## 4. Distributed Transactions: 2PC vs. Saga Pattern

| Pattern | How It Works | Advantages | Limitations |
| --- | --- | --- | --- |
| **Two-phase commit** | Participants prepare. A coordinator records the commit decision only if all agree. | Coordinates an atomic outcome across participants | In-doubt transactions can hold locks. Isolation still requires concurrency control. |
| **Saga** | A sequence of local transactions with compensating actions on failure | Can coordinate independent services | Intermediate states can be visible. Compensation itself may fail and need retries. |

---

## 5. Check Your Understanding (Interview Q&A)

:::qa You shard a multi-tenant SaaS database by \`tenant_id\`, and Enterprise Tenant #7 grows to 40% of all traffic, overloading Shard 2. How do you fix this Celebrity/Hot-Shard problem?
Move Tenant #7 onto its own **dedicated isolated shard** (stored in a lightweight shard-directory routing map in Redis/config), or sub-shard Tenant #7 by \`(tenant_id, hash(entity_id) % K)\`!
:::

:::qa How can 5,000 clients share fewer database connections?
In transaction pooling a client borrows a server connection for one transaction. The example allows 50 regular connections per database and user pair, plus up to 10 reserve connections under configured conditions. If demand exceeds capacity, clients can queue or time out. Long transactions reduce reuse.
:::
`
    }
  ]
});
