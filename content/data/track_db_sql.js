window.TECH_TRACKS = window.TECH_TRACKS || [];
window.TECH_TRACKS.push({
  id: "db-sql",
  order: 20,
  name: "Database Design & SQL Mastery",
  icon: "📐",
  category: "Backend & Data",
  roleTags: ["all", "backend", "ai", "interview"],
  sourceLabel: "PostgreSQL Official Docs + SQLite Docs",
  sourceUrl: "https://www.postgresql.org/docs/current/",
  description: "From SQL zero to production database engineering: logical execution order, NULL 3-valued logic, JOINs, production schema modeling & constraints, CTEs & Recursive SQL, Window Functions, composite/partial/covering indexes, EXPLAIN ANALYZE, row locking (SKIP LOCKED), and partitioning.",
  articles: [
    {
      id: "dbsql-01-sql-foundations-joins-filtering",
      order: 1,
      short: "SQL Foundations & JOINs",
      title: "SQL Foundations: Logical Execution Order, NULL Three-Valued Logic & All JOIN Types",
      level: "Foundation",
      readMin: 18,
      sources: [
        { label: "PostgreSQL Docs", url: "https://www.postgresql.org/docs/current/ddl-constraints.html" },
        { label: "Python SQLite", url: "https://docs.python.org/3/library/sqlite3.html" }
      ],
      summary: "Understand how SQL actually executes (FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT), why NULL != NULL breaks queries, and master INNER, LEFT, FULL, CROSS, and Anti-JOINs with worked tables.",
      markdown: `# SQL Foundations: Logical Execution Order, NULL Logic & JOINs

> [!NOTE]
> **Read the query in logical order.** Start with row sources and joins. Filter individual rows, form groups and calculate the output. PostgreSQL may rearrange physical operations when they produce the same result.

---

## 1. SQL Logical Execution Order (Why Aliases Fail in \`WHERE\`)

| Step | Clause | What It Does |
| --- | --- | --- |
| 1 | \`FROM\` / \`JOIN\` | Loads base tables and combines matching rows |
| 2 | \`WHERE\` | Filters **individual rows** before grouping |
| 3 | \`GROUP BY\` | Collapses rows sharing identical key values into groups |
| 4 | \`HAVING\` | Filters **groups** after aggregation (e.g., \`COUNT(*) > 5\`) |
| 5 | \`SELECT\` | Computes expressions, window functions, and column aliases |
| 6 | \`DISTINCT\` | Removes duplicate output rows |
| 7 | \`ORDER BY\` | Sorts the final result (can use \`SELECT\` aliases!) |
| 8 | \`LIMIT\` / \`OFFSET\` | Returns a slice of rows |

In PostgreSQL, \`WHERE\` cannot refer to an output alias defined in the same \`SELECT\`. If a source column already has that name, the filter may use that column instead. Repeat \`price * qty > 100\` or filter in an outer query.

---

## 2. Three-Valued Logic (\`TRUE\`, \`FALSE\`, \`UNKNOWN\`) & \`NULL\` Traps

In PostgreSQL, \`NULL\` represents missing information. Ordinary comparisons such as \`x = NULL\` or \`x <> NULL\` return \`UNKNOWN\`. \`WHERE\` retains only \`TRUE\`. Use \`IS NULL\` to test for missing values.

| Expression | Result | Explanation |
| --- | --- | --- |
| \`NULL = NULL\` | \`UNKNOWN\` | Two unknown values are not proven equal |
| \`NULL IS NULL\` | \`TRUE\` | Always use \`IS NULL\` / \`IS NOT NULL\` |
| \`col IS DISTINCT FROM 'x'\` | \`TRUE\` if \`col\` is \`NULL\` or \`!= 'x'\` | Null-safe inequality in PostgreSQL |
| x NOT IN (1, 2, NULL) | FALSE for 1 or 2, UNKNOWN otherwise | As a standalone WHERE condition neither result selects a row. |

> [!WARNING]
> **NULL in an exclusion list.** A match makes NOT IN false. With no match, a NULL in the list can make it unknown. A separate OR branch can still admit rows. Use a correlated NOT EXISTS for absence of matches and decide explicitly how to treat a NULL outer key. [PostgreSQL comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html)

---

## 3. JOIN Types Visualized & Worked Example

Use \`customers(id, name)\` with \`(1, 'Ada'), (2, 'Bo'), (3, 'Cy')\` and \`orders(id, customer_id, amount, status)\` with \`(10, 1, 50, 'paid'), (11, 1, 30, 'pending'), (12, 99, 20, 'paid')\`. This reconciliation example deliberately allows an unmatched customer ID. Assume order IDs cannot be null.

| JOIN Type | Rows Kept | Use Case |
| --- | --- | --- |
| \`INNER JOIN\` | Only matching pairs (\`Ada\` × 2) | Orders with valid customers |
| \`LEFT JOIN\` | All left rows + matched right (\`Bo\`, \`Cy\` get \`NULL\`) | Customers with or without orders |
| \`LEFT JOIN ... WHERE r.id IS NULL\` | **Anti-Join** (\`Bo\`, \`Cy\`) | Customers who have **never** ordered |
| \`FULL OUTER JOIN\` | All rows from both sides (\`Bo\`, \`Cy\`, orphan \`99\`) | Data reconciliation / diffing |
| \`CROSS JOIN\` | Cartesian product (M × N) | Generating date × store grids |

### Wrong vs. Right: Filtering the Right Table of a \`LEFT JOIN\`

\`\`\`sql
-- This comparison excludes unmatched customers because NULL = 'paid' is unknown.
SELECT c.name, o.amount
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'paid';   -- drops customers with NULL orders!

-- Filter matches in ON to keep Ada with 50 and both Bo and Cy with NULL.
SELECT c.name, o.amount
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id AND o.status = 'paid';
\`\`\`

---

## 4. Interview & Revision Q&As

:::qa
**Q: What is the difference between \`COUNT(*)\`, \`COUNT(col)\`, and \`COUNT(DISTINCT col)\`?**
\`COUNT(*)\` counts every row in the group including \`NULL\`s. \`COUNT(col)\` skips rows where \`col IS NULL\`. \`COUNT(DISTINCT col)\` counts unique non-null values of \`col\`.
:::

:::qa
**Q: Why is \`OFFSET 100000 LIMIT 20\` slow for deep pagination?**
PostgreSQL must still compute skipped rows. An index may provide the order without sorting. For non-null keys with a unique \`id\`, continue after the last pair with \`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20\`. A matching B-tree can seek to that position. Check the plan and remember that updates to sort keys can move rows between pages.
:::
`
    },
    {
      id: "dbsql-02-schema-design-constraints-modeling",
      order: 2,
      short: "Production Schema Design",
      title: "Production Database Design: Types, Constraints, Keys, Relationships & Modeling Patterns",
      level: "Foundation",
      readMin: 20,
      sources: [
        { label: "PostgreSQL Constraints", url: "https://www.postgresql.org/docs/current/ddl-constraints.html" },
        { label: "Normal Forms", url: "https://www.geeksforgeeks.org/dbms/normal-forms-in-dbms/" }
      ],
      summary: "Design schemas that make invalid states unrepresentable: choosing BIGINT vs UUIDv7, money in integer cents/NUMERIC, TIMESTAMPTZ, CHECK/UNIQUE/FK constraints, many-to-many join tables, soft deletes, and JSONB tradeoffs.",
      markdown: `# Production Database Design: Types, Constraints & Modeling Patterns

> [!NOTE]
> Constraints enforce the rules you express across all writers. A nonnegative balance check rejects negative amounts but still accepts a mistaken deposit. Pair database rules with application validation and reconciliation.

---

## 1. Choosing the Right Data Types (PostgreSQL Production Rules)

| Domain | Consider | Alternative | Decision |
| --- | --- | --- | --- |
| Prices | Binary floats approximate many decimal fractions | Integer minor units or \`NUMERIC(p,s)\` | Choose scale and rounding rules for the currency |
| Time | \`timestamp\` for a local wall clock value | \`timestamptz\` for an instant | Display follows the session time zone. Store the zone name separately if needed for scheduling. |
| Keys | UUIDv4 for random IDs | Identity keys or time-ordered UUIDv7 | Compare index locality, key size and ID generation needs |
| Strings | \`varchar(255)\` for a length limit | \`text\` with an optional length check | Choose a limit that reflects the business rule |
| **Semi-structured** | \`TEXT\` JSON string | \`JSONB\` (with GIN index if queried) | Binary parsed, indexable, validated JSON |

---

## 2. Making Invalid States Unrepresentable with Constraints

\`\`\`sql
CREATE TABLE accounts (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email         TEXT NOT NULL,
    balance_cents BIGINT NOT NULL DEFAULT 0 CHECK (balance_cents >= 0),
    status        TEXT NOT NULL CHECK (status IN ('active', 'suspended', 'closed')),
    deleted_at    TIMESTAMPTZ NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- All undeleted accounts participate, even suspended or closed ones.
CREATE UNIQUE INDEX uq_accounts_active_email
    ON accounts (LOWER(email))
    WHERE deleted_at IS NULL;
\`\`\`

### Foreign Key \`ON DELETE\` Policies
- PostgreSQL defaults to \`ON DELETE NO ACTION\`. With a deferrable constraint the check can wait until transaction end. \`RESTRICT\` rejects a referenced deletion without deferring that check.
- \`ON DELETE CASCADE\`: Good for child detail rows (\`order_items\` when \`order\` is deleted), **dangerous** on core audit/financial tables.
- \`ON DELETE SET NULL\` can preserve a ticket when the assignee is deleted. Make sure the referencing column allows nulls.

---

## 3. Real-World Modeling Patterns

### A. Many-to-Many (Junction Table with Payload)
Never store comma-separated IDs or JSON arrays for core relationships—create a junction table with a **composite primary key** and **reverse index**:

\`\`\`sql
CREATE TABLE teams (id BIGINT PRIMARY KEY);
CREATE TABLE team_members (
    team_id    BIGINT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    user_id    BIGINT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
    role       TEXT   NOT NULL CHECK (role IN ('owner', 'member')),
    joined_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (team_id, user_id)
);
-- PK covers lookups by team_id; add reverse index for "all teams for user_id"!
CREATE INDEX idx_team_members_user ON team_members (user_id, team_id);
\`\`\`

### B. Avoiding the Polymorphic Anti-Pattern (\`entity_type, entity_id\`)
Storing \`comments(entity_type, entity_id)\` prevents PostgreSQL from enforcing a Foreign Key—leading to orphaned comments. Better alternatives:
1. **Exclusive Arcs:** Separate nullable FKs (\`post_id\`, \`video_id\`) + \`CHECK ((post_id IS NOT NULL)::int + (video_id IS NOT NULL)::int = 1)\`.
2. **Separate join tables** can reference both the comment and its parent. Additional rules are needed to guarantee exactly one parent across the two tables.

### C. When to Normalize vs. Denormalize
- **Default to 3NF/BCNF** for OLTP writes so every fact lives in one place.
- **Record historical facts** such as the price agreed at checkout on the order line. A later catalog price change should leave that purchase amount unchanged.

---

## 4. Interview & Revision Q&As

:::qa
**Q: How can key choice affect B-tree inserts?**
Random UUIDv4 keys can scatter inserts across many leaf pages. Time-ordered keys such as UUIDv7 tend to group recent inserts. They do not guarantee insertion order or eliminate page splits. PostgreSQL 18 provides \`uuidv7()\`. Measure write throughput and index size under realistic load.
:::

:::qa
**Q: How do you enforce unique emails when using soft deletes (\`deleted_at\`)?**
A plain \`UNIQUE (email)\` constraint blocks re-registration after soft deletion. Use a **partial unique index**: \`CREATE UNIQUE INDEX ... ON users (LOWER(email)) WHERE deleted_at IS NULL\`.
:::
`
    },
    {
      id: "dbsql-03-aggregations-ctes-subqueries",
      order: 3,
      short: "Aggregations & CTEs",
      title: "Aggregations, Conditional Sums, Subqueries & Recursive CTEs",
      level: "Intermediate",
      readMin: 20,
      sources: [
        { label: "PostgreSQL CTEs", url: "https://www.postgresql.org/docs/current/queries-with.html" },
        { label: "Python SQLite", url: "https://docs.python.org/3/library/sqlite3.html" }
      ],
      summary: "Master GROUP BY, HAVING, conditional aggregation (FILTER / CASE), EXISTS vs IN, correlated subqueries, clean multi-step CTEs, and Recursive CTEs for org charts, category trees, and graph traversal.",
      markdown: `# Aggregations, Subqueries & Recursive CTEs

> [!NOTE]
> **Beginner Mental Model:** A **CTE (\`WITH ...\`)** is like naming intermediate variables in Python instead of nesting five function calls on one unreadable line. A **Recursive CTE** is a SQL \`while\` loop that walks trees and graphs (folders, org charts, bill of materials) one level at a time until no new rows appear.

---

## 1. \`GROUP BY\`, \`HAVING\` & Conditional Aggregation (Pivoting in SQL)

Count several categories in one query with conditional aggregation. This example uses \`orders(created_at, status, amount_cents)\` and the session time zone for day boundaries. The rolling cutoff may include partial days.

\`\`\`sql
SELECT
    DATE(created_at) AS order_day,
    COUNT(*)                                                AS total_orders,
    COUNT(*) FILTER (WHERE status = 'paid')                 AS paid_orders,
    SUM(CASE WHEN status = 'paid' THEN amount_cents ELSE 0 END) AS paid_revenue_cents,
    ROUND(100.0 * COUNT(*) FILTER (WHERE status = 'refunded') / COUNT(*), 2) AS refund_pct
FROM orders
WHERE created_at >= NOW() - INTERVAL '30 days' AND created_at < NOW()
GROUP BY DATE(created_at)
HAVING COUNT(*) >= 10
ORDER BY order_day DESC;
\`\`\`

\`CASE\` is widely supported. PostgreSQL and SQLite 3.30+ also support aggregate \`FILTER\`. The example uses PostgreSQL date syntax.

---

## 2. \`EXISTS\` vs. \`IN\` vs. \`JOIN\`

| Construct | Behavior on Duplicates | Behavior on \`NULL\` | Best Used For |
| --- | --- | --- | --- |
| \`INNER JOIN\` | One row per matching pair | Ordinary equality cannot match null keys. Other columns can be null. | Returning data from both sides |
| IN (subquery) | Duplicate matches do not duplicate outer rows | NOT IN with a NULL in the result cannot be TRUE | Membership tests |
| \`EXISTS\` | Returns true if any row qualifies | Even a row containing only NULL counts, but comparisons inside the subquery still use three-valued logic | Checking for related rows |

\`\`\`sql
-- Find customers who have at least one paid order > $100 without duplicating customer rows
SELECT c.id, c.email
FROM customers c
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.customer_id = c.id
      AND o.status = 'paid'
      AND o.amount_cents > 10000
);
\`\`\`

---

## 3. Recursive CTEs: Walking Trees & Hierarchies

Suppose \`categories(id, name, parent_id)\` stores a nested e-commerce tree (\`Electronics → Computers → Laptops\`). A Recursive CTE has two parts joined by \`UNION ALL\`:
1. **Anchor member:** Starting root row(s).
2. **Recursive member** joins the previous working set to the category table. Recursion ends when the next working set is empty.

\`\`\`sql
WITH RECURSIVE category_tree AS (
    -- 1. Anchor: root categories
    SELECT id, name, parent_id, 0 AS depth, name::text AS full_path
    FROM categories
    WHERE parent_id IS NULL

    UNION ALL

    -- 2. Recursive step: direct children of the previous level
    SELECT c.id, c.name, c.parent_id, t.depth + 1, t.full_path || ' / ' || c.name
    FROM categories c
    JOIN category_tree t ON c.parent_id = t.id
    WHERE t.depth < 20  -- also truncates legitimate branches below level 20
)
SELECT id, depth, full_path
FROM category_tree
ORDER BY full_path;
\`\`\`

> [!TIP]
> Since PostgreSQL 12, a nonrecursive, side-effect-free SELECT CTE referenced once is normally folded into its parent. This can let filters reach the base table. \`MATERIALIZED\` requests separate evaluation. Compare both plans when repeated work or filter placement matters.

---

## 4. Interview & Revision Q&As

:::qa
**Q: What is the difference between \`WHERE\` and \`HAVING\`?**
\`WHERE\` filters individual rows *before* \`GROUP BY\` (and can use indexes directly). \`HAVING\` filters aggregated groups *after* \`GROUP BY\` (e.g., \`HAVING SUM(amount) > 1000\`). Always put non-aggregate filters in \`WHERE\` so fewer rows reach the grouping stage.
:::

:::qa
**Q: How do you prevent an infinite loop in a Recursive CTE over a graph with cycles?**
Track visited node IDs in a path array/string and filter \`NOT (c.id = ANY(t.visited))\` (or use PostgreSQL 14+ \`CYCLE id SET is_cycle USING path\`) plus a hard \`depth < MAX_DEPTH\` cap.
:::
`
    },
    {
      id: "dbsql-04-window-functions-analytics",
      order: 4,
      short: "Window Functions Mastery",
      title: "Window Functions Mastery: Ranking, LAG/LEAD, Frames, Top-N per Group & Gaps-and-Islands",
      level: "Intermediate",
      readMin: 22,
      sources: [
        { label: "PostgreSQL Windows", url: "https://www.postgresql.org/docs/current/tutorial-window.html" },
        { label: "SQLite Windows", url: "https://www.sqlite.org/windowfunctions.html" }
      ],
      summary: "Solve real-world analytics and senior SQL interview problems cleanly: ROW_NUMBER vs RANK vs DENSE_RANK, LAG/LEAD deltas, ROWS vs RANGE frames, Top-N per group, retention cohorts, and sessionization.",
      markdown: `# Window Functions Mastery: Ranking, Frames & Analytics Patterns

> [!NOTE]
> An aggregate query can collapse 100 employee rows into five department totals. A window function can show each employee alongside their department total. It operates on rows left after filtering and grouping.

---

## 1. Anatomy of a Window Specification

\`\`\`sql
<window_fn>() OVER (
    PARTITION BY <group_cols>    -- optional: resets calculation per group
    ORDER BY     <sort_cols>     -- optional: defines row sequence inside partition
    ROWS BETWEEN <start> AND <end> -- optional: frame bounds relative to current row
)
\`\`\`

### \`ROW_NUMBER()\` vs. \`RANK()\` vs. \`DENSE_RANK()\`

For scores \`[100, 100, 90, 80]\` ordered descending, either tied row can receive row number 1. Add a unique secondary key to \`ROW_NUMBER\` for reproducibility. Keep the ranking functions ordered by score alone if equal scores should tie.

| Score | \`ROW_NUMBER()\` | \`RANK()\` | \`DENSE_RANK()\` |
| --- | --- | --- | --- |
| 100 | 1 | 1 | 1 |
| 100 | 2 | 1 | 1 |
| 90 | 3 | 3 (skips 2!) | 2 (no gap!) |
| 80 | 4 | 4 | 3 |

---

## 2. The 4 Essential Backend & Interview SQL Patterns

### Pattern 1. The three highest distinct salaries per department
\`DENSE_RANK\` includes everyone tied at each salary, so this can return more than three employees. Filter the ranks in an outer query because window functions are evaluated after \`WHERE\`. For at most three employees, use \`ROW_NUMBER\` with a unique tie-breaker.

\`\`\`sql
WITH ranked AS (
    SELECT
        dept, employee, salary,
        DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
    FROM employees WHERE salary IS NOT NULL
)
SELECT dept, employee, salary
FROM ranked
WHERE rnk <= 3;
\`\`\`

### Pattern 2: Deduplicating Rows (Keep Latest Event per Key)
\`\`\`sql
WITH numbered AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY updated_at DESC NULLS LAST, id DESC) AS rn
    FROM user_profiles
)
SELECT * FROM numbered WHERE rn = 1;
\`\`\`

### Pattern 3. Period-over-period growth with \`LAG()\`

Use one row per calendar month with numeric revenue. \`LAG\` finds the previous row. If February is missing, March will be compared with January. Join to a calendar first and decide how missing months should count.
\`\`\`sql
SELECT
    month,
    revenue,
    LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
    ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
          / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 2) AS mom_growth_pct
FROM monthly_revenue;
\`\`\`

### Pattern 4. Seven rows or seven days?

The next query includes up to seven rows. This covers seven calendar days only when each day has one row and there are no gaps. For timestamp keys use \`RANGE BETWEEN INTERVAL '6 days' PRECEDING AND CURRENT ROW\` to bound elapsed dates at daily granularity. Missing days still contribute no values.

\`\`\`sql
SELECT
    day,
    revenue,
    AVG(revenue) OVER (
        ORDER BY day
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS rolling_7row_avg
FROM daily_sales;
\`\`\`

> [!WARNING]
> **\`ROWS\` vs. \`RANGE\` Default Trap:** When you write \`SUM(x) OVER (ORDER BY day)\` *without* a frame clause, SQL defaults to \`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`. If two rows share the exact same \`day\`, \`RANGE\` sums **both tied peers at once**! Always specify \`ROWS BETWEEN ...\` when you want strict row-by-row accumulation, and include a unique tie-breaker (\`ORDER BY day, id\`).

---

## 3. Gaps & Islands (User Sessionization)

To group click events into sessions whenever the gap since the previous click exceeds 30 minutes:
1. In a CTE, use \`LAG(event_ts) OVER (PARTITION BY user_id ORDER BY event_ts, id)\` to get the previous timestamp. In a second step flag the first event or a gap longer than 30 minutes with 1, and other events with 0.
2. Compute \`SUM(is_new_session) OVER (PARTITION BY user_id ORDER BY event_ts, id ROWS UNBOUNDED PRECEDING)\`. The number restarts per user. Pair it with \`user_id\` to identify a session.

---

## 4. Interview & Revision Q&As

:::qa
**Q: Why use \`NULLIF(prev_revenue, 0)\` in growth-rate denominators?**
If \`prev_revenue\` is \`0\`, dividing by zero crashes the query with a runtime error. \`NULLIF(0, 0)\` returns \`NULL\`, making the ratio safely evaluate to \`NULL\` instead of failing.
:::

:::qa
**Q: Does \`ORDER BY\` inside \`OVER (...)\` guarantee the final output row order of the query?**
No! Window \`ORDER BY\` only controls the order inside the window calculation. Always add an outer \`ORDER BY\` at the end of the query to guarantee presentation order.
:::
`
    },
    {
      id: "dbsql-05-indexing-explain-query-tuning",
      order: 5,
      short: "Indexing & Query Tuning",
      title: "Indexing Mastery (Composite, Covering, Partial, GIN) & Reading EXPLAIN ANALYZE",
      level: "Advanced",
      readMin: 22,
      sources: [
        { label: "PostgreSQL Indexes", url: "https://www.postgresql.org/docs/current/indexes.html" },
        { label: "PostgreSQL EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html" },
        { label: "SQLite Query Plans", url: "https://www.sqlite.org/eqp.html" }
      ],
      summary: "Design indexes like a senior DB engineer: B-Tree leftmost prefix rule (Equality → Range → Sort), Index-Only Scans (INCLUDE), Partial Indexes, GIN for JSONB/Full-Text, BRIN for time-series, and diagnosing EXPLAIN (ANALYZE, BUFFERS).",
      markdown: `# Indexing Mastery & Reading EXPLAIN (ANALYZE, BUFFERS)

> [!NOTE]
> A B-tree is a sorted index. It helps locate a small number of matches without checking every table row. Scanning the table can be cheaper for broad queries. Indexes consume space and add maintenance work when rows change.

---

## 1. Ordering composite index columns for this query

For a query like:
\`\`\`sql
SELECT id, total_cents
FROM orders
WHERE tenant_id = 7          -- Equality (E)
  AND status = 'paid'        -- Equality (E)
  AND created_at >= '2026-01-01' -- Range (R)
ORDER BY created_at DESC;    -- Sort (S)
\`\`\`

Try equality columns first. Here the range and sort use the same column, so an ordered scan can support both.
\`\`\`sql
CREATE INDEX idx_orders_tenant_status_created
    ON orders (tenant_id, status, created_at DESC)
    INCLUDE (id, total_cents);  -- Both selected columns are available in the index.
\`\`\`

1. **Leading columns.** The index can narrow the search to one tenant and status before scanning the date range. A filter on a later column alone may still benefit from a [PostgreSQL 18 skip scan](https://www.postgresql.org/docs/18/indexes-multicolumn.html), especially with few distinct leading values.
2. **Coverage.** The index above stores both output columns. An [index-only scan](https://www.postgresql.org/docs/current/indexes-index-only-scans.html) can still check the heap for tuple visibility on pages without an all-visible bit. Inspect \`Heap Fetches\` in the actual plan.
3. **Partial indexes.** If only 5% of jobs are pending, an index restricted to pending jobs initially covers about five rows in every hundred. Its byte size depends on key sizes and page occupancy. A job leaving the pending state creates maintenance work. Measure size and cache use before promising a speedup. [Partial indexes](https://www.postgresql.org/docs/current/indexes-partial.html)

\`\`\`sql
CREATE INDEX idx_jobs_pending ON jobs (scheduled_at) WHERE status = 'pending';
\`\`\`

---

## 2. Choosing the Right PostgreSQL Index Type

| Index Type | Best For | Example |
| --- | --- | --- |
| **B-tree** | Equality, ranges and ordering. Prefix \`LIKE\` may require a pattern operator class depending on collation. | Keys and timestamps |
| **GIN** | \`JSONB\` containment (\`@>\`), arrays, Full-Text Search (\`tsvector\`) | \`CREATE INDEX ON docs USING GIN (metadata);\` |
| **GiST** | Geospatial (PostGIS), overlapping ranges (\`EXCLUDE USING GIST\`) | Hotel room booking non-overlap constraints |
| **BRIN** | Large tables where values correlate with physical row order | Summaries of page ranges can skip unrelated portions of a time-ordered log |

---

## 3. Reading \`EXPLAIN (ANALYZE, BUFFERS)\` Like a Senior Engineer

\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents FROM orders WHERE tenant_id = 7 AND status = 'paid';
\`\`\`

**Four questions for the plan.** \`ANALYZE\` actually executes the statement. Start with plain \`EXPLAIN\` when execution could have side effects.
1. **Sequential scan** — check table size, estimated selectivity and available indexes before deciding that a scan is expensive.
2. **Huge gap between estimated \`rows=10\` and \`actual rows=450000\`** → stale table statistics (run \`ANALYZE orders;\`) or correlated columns needing \`CREATE STATISTICS\`.
3. **Shared buffers** — a hit found the block in PostgreSQL shared buffers. A read loaded it into those buffers and may have been served from the operating system cache.
4. **Rows removed by filter** — the node discarded rows after checking a predicate. Inspect the node type and loop count. Repeated nodes report this count as a per-loop average.

### Common SARGability Mistakes (Breaking Index Usage!)

| Predicate that may limit ordinary B-tree access | Alternative to evaluate with \`EXPLAIN\` |
| --- | --- |
| \`WHERE EXTRACT(YEAR FROM created_at) = 2026\` | \`WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'\` |
| \`WHERE LOWER(email) = 'ada@ex.com'\` (on plain \`email\` index) | Create expression index \`ON users (LOWER(email))\` |
| \`WHERE name LIKE '%smith%'\` | Try a \`pg_trgm\` trigram index for substring search. Full-text search has different matching semantics. |
| \`WHERE amount + 10 > 100\` | \`WHERE amount > 90\` |

---

## 4. Interview & Revision Q&As

:::qa
**Q: Why might PostgreSQL choose a \`Seq Scan\` even when an index exists on the column?**
The planner compares estimated costs including table size, matching rows, physical order and page access. There is no universal percentage at which a sequential scan wins.
:::

:::qa
**Q: Why does a Foreign Key in PostgreSQL NOT automatically create an index on the child column?**
For an ordinary foreign key the parent key must be unique. On the child side, check for an existing suitable index before adding one. An index on \`orders(customer_id)\` can speed joins and checks during parent deletes, at the cost of storage and extra write work.
:::
`
    },
    {
      id: "dbsql-06-transactions-locking-migrations-scaling",
      order: 6,
      short: "Transactions, Locks & Scaling",
      title: "Transactions, Isolation Levels, Row Locking (SKIP LOCKED), Migrations & Partitioning",
      level: "Production",
      readMin: 22,
      sources: [
        { label: "PostgreSQL MVCC", url: "https://www.postgresql.org/docs/current/mvcc.html" },
        { label: "Transaction Isolation", url: "https://www.postgresql.org/docs/current/transaction-iso.html" },
        { label: "Write-Ahead Logging", url: "https://www.postgresql.org/docs/current/wal-intro.html" }
      ],
      summary: "Prevent race conditions and downtime in production databases: ACID & MVCC, Read Committed vs Repeatable Read vs Serializable, optimistic vs pessimistic locking (SELECT FOR UPDATE SKIP LOCKED), deadlocks, and table partitioning.",
      markdown: `# Transactions, Isolation Levels, Row Locking & Scaling Patterns

> [!NOTE]
> Suppose stock is 1. Two buyers both read 1 and both request an unconditional decrement. At Read Committed the second update can leave −1 if no constraint prevents it. A different bug, a lost update, occurs if both clients write back the same stale computed value 0. Use a conditional update and confirm the reservation only after it commits.

---

## 1. Isolation Levels & Concurrency Anomalies (PostgreSQL)

| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Serialization Anomaly (Write Skew) |
| --- | --- | --- | --- | --- |
| **Read Committed** (PG default) | Prevented | Possible | Possible | Possible |
| **Repeatable Read** (Snapshot) | Prevented | Prevented | Prevented (in PG!) | Possible (Write Skew!) |
| **Serializable** (SSI) | Prevented | Prevented | Prevented | **Prevented** (retries required) |

> [!IMPORTANT]
> After a PostgreSQL serialization failure (40001), retry the complete transaction, including the decisions that selected its statements. A deadlock (40P01) may also justify a retry at any isolation level. Roll back, limit retries, add jitter and avoid duplicating external side effects. See [PostgreSQL retry guidance](https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html).

---

## 2. Concurrency Control Patterns Every Backend Engineer Needs

### Pattern A. Conditional update
For a wallet with a unique \`user_id\`, subtract 5,000 cents only if enough remains. At Read Committed PostgreSQL rechecks the condition after waiting for a conflicting updater that commits.
\`\`\`sql
UPDATE wallets
SET balance_cents = balance_cents - 5000
WHERE user_id = 42 AND balance_cents >= 5000
RETURNING balance_cents;
-- No returned row can mean insufficient funds or a missing wallet.
\`\`\`

### Pattern B: Optimistic Concurrency Control (OCC) with \`version\`
Best when conflicts are rare (e.g., editing a profile or document):
\`\`\`sql
UPDATE documents
SET body = $1, version = version + 1
WHERE id = $2 AND version = $3;
-- Zero rows can indicate a stale version or a missing document. Check before reporting a conflict.
\`\`\`

### Pattern C: Pessimistic Row Locking & Queue Workers (\`FOR UPDATE SKIP LOCKED\`)
Workers can claim different available jobs by locking a candidate and changing its status inside the same transaction.
\`\`\`sql
WITH next_job AS (
    SELECT id
    FROM jobs
    WHERE status = 'pending' AND run_at <= NOW()
    ORDER BY run_at ASC, id ASC
    LIMIT 1
    FOR UPDATE SKIP LOCKED
)
UPDATE jobs
SET status = 'running', started_at = NOW()
FROM next_job
WHERE jobs.id = next_job.id
RETURNING jobs.*;
\`\`\`
\`SKIP LOCKED\` skips conflicting row locks. Table locks can still block the statement. Commit the claim promptly and design recovery for workers that crash after claiming a job. Make retries safe for jobs that already produced side effects.

---

## 3. Preventing Deadlocks & Lock Contention

- **Consistent lock ordering.** Lock both account rows in a shared order across all transfer paths. This prevents the simple two-row cycle, but other resources can still participate in a deadlock.
- **Never hold a DB transaction open across external HTTP/LLM calls:** Keep transactions short (milliseconds). Commit before calling Stripe or OpenAI, or use the **Transactional Outbox** pattern.
- **Bound lock waits.** Many forms of \`ALTER TABLE\` request \`ACCESS EXCLUSIVE\`, while others use weaker locks. For transactional DDL, \`SET LOCAL lock_timeout = '3s'\` inside the transaction is one example. Choose the wait budget for your workload and roll back on timeout.

---

## 4. Scaling Databases: Read Replicas, Partitioning & Sharding

1. **Measure first.** Identify expensive queries, connection pressure, CPU use and storage bottlenecks. Tune queries, pooling or hardware according to the measurements.
2. **Read Replicas:** Offload analytics/reporting reads—beware **replication lag** (a user updates their profile on Primary and immediately reads stale data from Replica!).
3. **Partitioning.** Monthly range partitions allow retiring old data as a unit. Dropping a partition can be much faster than deleting individual rows, but it still needs locks. Plan for concurrent traffic.
4. **Horizontal Sharding:** Last resort when write throughput or dataset size exceeds a single primary node; requires choosing a shard key carefully (e.g., \`tenant_id\`) because cross-shard joins and transactions are expensive.

---

## 5. Interview & Revision Q&As

:::qa
**Q: What is Write Skew, and why does Repeatable Read not stop it?**
With two doctors on call, two transactions can each see both doctors and update different rows to sign one off. Under PostgreSQL Repeatable Read, both can commit because they write separate rows. Use Serializable for every participating transaction, check the invariant in each, and retry complete transactions on serialization failure. Another approach at Read Committed is to lock a shared roster row first, then read the roster in a separate statement after acquiring the lock.
:::

:::qa
**Q: Why is \`VACUUM\` necessary in PostgreSQL?**
Because PostgreSQL uses MVCC, \`UPDATE\` and \`DELETE\` leave behind dead row versions (dead tuples) for older snapshots. Autovacuum reclaims dead tuple space to prevent table/index bloat and prevents **Transaction ID (XID) wraparound**.
:::
`
    }
  ]
});
