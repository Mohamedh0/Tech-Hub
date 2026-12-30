// Rich, GeeksforGeeks-style Markdown tutorial articles for Data Analysis lessons.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "da-00": `
## What Counts as Data? — Complete Guide

**Data** is any recorded observation about the real world—whether a sensor reading, a customer checkout timestamp, a support ticket paragraph, or a server log line—captured in a form that can be stored, inspected, and compared systematically.

> [!NOTE]
> The number \`42\` is a data value, but it could count customers or measure minutes. Recording that a visitor waited 42 minutes at Clinic B on 2025-03-14 makes the value interpretable.

---

### 1. Types of Data & Measurement Scales

| Category | Subtype | Examples | Valid Operations |
| --- | --- | --- | --- |
| **Qualitative (Categorical)** | **Nominal** (unordered labels) | City (\`"Cairo"\`, \`"Lagos"\`), payment method, SKU | Equality (\`==\`), counts, mode |
| **Qualitative (Categorical)** | **Ordinal** (ranked labels) | Survey rating (\`Low < Med < High\`), T-shirt size | Order comparisons (\`<\`, \`>\`), median, percentiles |
| **Quantitative (Numerical)** | **Discrete** (countable) | Order count (\`0, 1, 2\`), clicks per session | Counts, sums, rates, mean |
| **Quantitative** | **Continuous** | Temperature in °C, latency in seconds, weight | Differences and histograms. Ratios need a meaningful zero. A wait of 20 seconds is twice 10 seconds, but 20 °C is not twice as hot as 10 °C. |
| **Data format** | Text, JSON, images, audio | Reviews, API responses, photographs | Format and measurement scale are separate. A JSON record can hold both labels and numbers. |

- **Structured data** has a defined arrangement of fields. A CSV file can represent rows and columns even though it does not, by itself, record their data types.
- **Semi-Structured Data:** Self-describing nested records (JSON, XML, log lines) whose keys may vary across records.
- **Metadata:** "Data about data"—schema definitions, units, timezone, collection script version, and data owner.

---

### 2. Core Data Quality Assumptions & How to Verify Them

Every downstream chart or model assumes the underlying measurements are trustworthy:

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Consistent Units** | Every value in a column uses the same unit | Inspect min/max, schema docs, and sudden jumps | Summing dollars and cents or km and miles ruins KPIs |
| **2. Clear grain** | Each row records one observation of the same kind, such as one order line | Check the business definition and the expected key, such as order ID plus line number | Unique row numbers alone cannot prevent duplicate sales |
| **3. Explicit Missingness** | Absent values are marked \`NaN\`/\`NULL\`, not \`0\` or \`-999\` | Inspect value counts and extreme values | Sentinel \`-999\` or \`0\` drags down averages and corrupts models |
| **4. Representativeness** | Sample reflects the population you care about | Compare demographics/segments against known totals | Survivorship or selection bias produces misleading conclusions |

---

### 3. Turning Raw Observations into a Structured Table (Worked Example)

Suppose a cafe records four unstructured notes:
1. *"Mon 08:15 – Espresso, 3.50 USD, card"*
2. *"Mon 08:22 – Latte, 4.75 USD, cash"*
3. *"Mon 08:30 – Tea, 3.00 USD, card (refunded)"*
4. *"Mon 08:41 – Espresso, 3.50 USD, mobile"*

Assume the notes were taken on Monday, March 10, 2025. Assign order IDs in time order. Here each order has one item, prices are in whole cents and the tea received a full refund.

| \`order_id\` | \`timestamp\` | \`item\` (nominal) | \`price_usd\` (cent increments) | \`payment\` (nominal) | \`is_refunded\` (Boolean) |
| --- | --- | --- | --- | --- | --- |
| \`101\` | \`2025-03-10 08:15\` | \`Espresso\` | \`3.50\` | \`card\` | \`False\` |
| \`102\` | \`2025-03-10 08:22\` | \`Latte\` | \`4.75\` | \`cash\` | \`False\` |
| \`103\` | \`2025-03-10 08:30\` | \`Tea\` | \`3.00\` | \`card\` | \`True\` |
| \`104\` | \`2025-03-10 08:41\` | \`Espresso\` | \`3.50\` | \`mobile\` | \`False\` |
| **Net Revenue** | — | — | **\`11.75 USD\`** (excl. refund) | — | **1 / 4 refunded** |

---

### 4. Structured vs. Semi-Structured vs. Unstructured Comparison

| Format | Storage example | Access pattern | Schema | Typical first step |
| --- | --- | --- | --- | --- |
| **Structured** | CSV, SQL tables, Parquet | CSV often needs a scan. Parquet supports selecting columns. | External or embedded | Verify row meaning and data types |
| **Semi-structured** | JSON, NDJSON, YAML | Access by key, sometimes with an index | Keys may vary | Inspect nested records before flattening |
| **Unstructured** | Text, images, audio | Search or process the content directly | Files still have formats and metadata | Define the features or questions of interest |

> [!WARNING]
> A numeric identifier labels a record. Arithmetic such as averaging postal codes does not describe the locations. Preserve leading zeros with a text type. Integer IDs can be appropriate when the source defines them as integers.

---

### 5. Complete End-to-End Python Implementation (Pandas)

\`\`\`python
import pandas as pd

raw_events = [
    {"order_id": "101", "item": "Espresso", "price_usd": 3.50, "rating": "High", "refunded": False},
    {"order_id": "102", "item": "Latte",    "price_usd": 4.75, "rating": "Med",  "refunded": False},
    {"order_id": "103", "item": "Tea",      "price_usd": 3.00, "rating": "Low",  "refunded": True},
    {"order_id": "104", "item": "Espresso", "price_usd": 3.50, "rating": "High", "refunded": False},
]

df = pd.DataFrame(raw_events)
df["rating"] = pd.Categorical(df["rating"], categories=["Low", "Med", "High"], ordered=True)

net_revenue = df.loc[~df["refunded"], "price_usd"].sum()
print(df.dtypes)
print(f"Gross revenue: {df['price_usd'].sum():.2f} USD")
print(f"Net revenue:   {net_revenue:.2f} USD")
ordered = df["rating"].dropna().sort_values()
print("Middle ratings:", ordered.iloc[1], ordered.iloc[2])  # Four ratings in this example
# Example output. Text dtypes and their display vary by pandas version.
# order_id       object
# item           object
# price_usd     float64
# rating       category
# refunded         bool
# dtype: object
# Gross revenue: 14.75 USD
# Net revenue:   11.75 USD
# Middle ratings: Med High
# The order is Low, Med, High, High. Report both middle categories or specify a convention.
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import pandas as pd

# WRONG: treating ZIP codes as integers strips leading zeros (02139 -> 2139)
bad_zips = pd.Series([int("02139"), 90210])  # The conversion loses the initial zero.

# Keep postal codes as text when their written digits matter.
good_zips = pd.Series(["02139", "90210"], dtype="string")
print(good_zips.tolist())  # ['02139', '90210']
\`\`\`

> [!TIP]
> Before analyzing any dataset, write a 4-line **data dictionary**: column name, measurement scale (nominal/ordinal/numeric), unit, and allowed values. It helps reviewers catch ambiguous units and incompatible categories before analysis.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Proper Data Typing | Limitations & Pitfalls |
| --- | --- |
| Prevents invalid operations (e.g., averaging IDs or sorting months alphabetically) | Collecting clean metadata takes upfront discipline |
| Categories can save memory when many labels repeat | Near-unique labels can use more memory as categories. Check actual use before and after. |
| Makes pipelines reproducible and auditable across teams | Measurement definitions drift over time if not versioned |

**Real-world uses:** Designing analytics event schemas, building clinical trial CRFs, logging web telemetry, auditing financial ledgers, and preparing clean feature tables for machine learning.

---

### 8. Quick Interview & Revision Q&A

:::qa Why is a 1–5 star rating considered ordinal rather than purely continuous?
The order is clear (\`5 > 4 > 3\`), but the psychological gap between 1 star and 2 stars is not guaranteed to equal the gap between 4 stars and 5 stars. Averages can still be informative as summaries, yet reporting the distribution (percentage of 5-star vs. 1-star) is much safer.
:::

:::qa What is survivorship bias, and why does it matter when deciding what counts as data?
If an analysis of customer satisfaction includes only active subscribers, it misses those who left. The estimate can be biased upward if unhappy customers leave more often. The direction depends on how selection relates to the outcome.
:::

:::qa What is the difference between a primary measurement and a proxy metric?
A primary measurement directly captures the outcome of interest (e.g., paid invoice amount). A proxy metric stands in when direct measurement is hard (e.g., time-on-page as a proxy for reading comprehension), and can break if users optimize for the proxy instead of the goal.
:::
`,

  "da-01": `
## Rows, Columns and CSV — Complete Guide

A **tabular dataset** organizes structured records into a 2D grid of **rows** (observations/records) and **columns** (variables/attributes). The **CSV (Comma-Separated Values)** format is the universal plain-text exchange format for tabular data because almost every spreadsheet, database, and programming language can read and write it.

> [!NOTE]
> A well-formed ("tidy") table obeys three rules: **each column is one variable**, **each row is one observation**, and **each cell holds one atomic value**.

---

### 1. Anatomy of a CSV File & Variants

| Component / Variant | Description | Example |
| --- | --- | --- |
| **Optional header** | Names the columns when present | \`order_id,city,amount_usd\` |
| **Records** | A quoted field may contain a newline, so one record can span several physical lines | \`101,Cairo,19.50\` |
| **Delimiter** | Character separating fields (comma, tab \`\\t\`, semicolon \`;\`) | CSV (\`,\`), TSV (\`\\t\`), European CSV (\`;\`) |
| **Quoting** | Wraps fields containing commas, quotes, or newlines | \`102,"Cairo, EG",25.00\` |
| **Encoding** | Byte-to-character mapping (prefer **UTF-8**) | Handles Arabic, accents, and currency symbols safely |

- **Long (Tidy) Format:** One row per measurement (\`date, product, sales\`)—ideal for pandas \`groupby\`, SQL, and plotting.
- **Wide Format:** One column per period or category (\`product, jan_sales, feb_sales\`)—compact for human reading, harder to aggregate programmatically.

---

### 2. Core CSV Parsing Assumptions & How to Verify Them

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Consistent field count** | Each parsed record should have the intended width | Compare each \`csv.reader\` row length with the header length | Short rows may be padded with missing values. Checking \`df.shape\` or \`on_bad_lines\` alone can miss them. |
| **2. Data types** | Parse amounts as numbers and preserve identifier text | Inspect \`df.dtypes\` and validate conversions | Unrecognized currency symbols may leave amounts as text. Default NA tokens such as \`N/A\` may become missing values. |
| **3. UTF-8 Encoding** | File bytes match parser encoding | Pass \`encoding="utf-8"\` (or \`"utf-8-sig"\` for Excel BOM) | \`UnicodeDecodeError\` or garbled text (\`Ã©\`) |
| **4. Explicit NA Tokens** | Custom blanks like \`"N/A"\`, \`"-"\`, \`"NULL"\` are recognized | Pass \`na_values=["N/A", "-"]\` | Strings stay in numeric columns and break math |

---

### 3. CSV Parsing Edge Cases (Worked Example)

Consider this realistic raw CSV snippet:

\`\`\`text
id,customer,city,amount
001,"Ali, Sara",Alexandria,120.50
002,Omar,"Giza, EG",N/A
003,Mona,Cairo,85.00
\`\`\`

| Parsing rule | Naive \`line.split(",")\` | \`pd.read_csv\` with default inference on this sample |
| --- | --- | --- |
| Row \`001\` | **5 fields** (\`"Ali\`, \` Sara"\` split!) | **4 fields** (\`Ali, Sara\` preserved) |
| Leading zero in \`001\` | String \`"001"\` | Inferred as integer 1. Specify a string dtype to retain \`"001"\`. Python’s default \`csv.reader\` already gives text fields. |
| \`N/A\` in \`amount\` | Literal string \`"N/A"\` | Automatically parsed as \`NaN\` (\`float64\`) |
| Mean \`amount\` | Crashes on \`float("N/A")\` | \`(120.50 + 85.00) / 2 = 102.75\` |

---

### 4. CSV vs. Other Tabular File Formats

| Format | Human-Readable? | Preserves Data Types? | File Size | Best For |
| --- | --- | --- | --- | --- |
| **CSV** | Yes | No (re-inferred on load) | Large | Sharing small tables, quick inspection, universal interchange |
| **TSV** | Yes | No | Large | Text-heavy data containing many commas |
| **Excel (\`.xlsx\`)** | Via spreadsheet app | Partially | Medium | Business reports with multiple sheets/formatting |
| **Parquet** | Binary columnar | Stores a schema. Verify mappings between tools. | Depends on encoding, compression and data | Repeated queries reading selected columns |

> [!WARNING]
> Never parse CSV files manually with \`line.split(",")\`. The moment a customer name, address, or product description contains a comma or newline, naive splitting silently shifts every subsequent column.

---

### 5. Complete End-to-End Python Implementation (Pandas)

\`\`\`python
import io
import pandas as pd

csv_text = """id,customer,city,amount
001,"Ali, Sara",Alexandria,120.50
002,Omar,"Giza, EG",N/A
003,Mona,Cairo,85.00
"""

df = pd.read_csv(
    io.StringIO(csv_text),
    dtype={"id": "string"},
    na_values=["N/A", "-", ""],
)

print("Shape (rows, cols):", df.shape)
print(df.dtypes)
print(df)
print(f"Average amount: {df['amount'].mean():.2f}")
# Example display. String dtypes vary across pandas versions and storage backends.
# Shape (rows, cols): (3, 4)
# id          string[python]
# customer            object
# city                object
# amount             float64
# dtype: object
#     id   customer        city  amount
# 0  001  Ali, Sara  Alexandria   120.5
# 1  002       Omar    Giza, EG     NaN
# 2  003       Mona       Cairo    85.0
# Average amount: 102.75
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import pandas as pd

# WRONG: saving with default index=True adds an unwanted "Unnamed: 0" column on reload
# df.to_csv("orders.csv")

# RIGHT: pass index=False when the DataFrame index is just 0..n-1 row numbers
csv_result = df.to_csv(index=False)  # Return text without overwriting a local file.
print(csv_result.splitlines()[0])  # id,customer,city,amount
\`\`\`

> [!TIP]
> Inspect \`df.shape\` for dimensions, \`df.head(3)\` for sample rows and \`df.info()\` for inferred types. Large tables may omit non-null counts. Use \`df.isna().sum()\` to count missing values in each column explicitly.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of CSV | Limitations of CSV |
| --- | --- |
| Universal support across Python, R, SQL, Excel, and CLI tools | Stores no schema (types, timezones, and leading zeros can be lost) |
| Easy to inspect with \`head\` or diff in Git for small lookup tables | Slow and bulky for millions of rows compared to Parquet |
| Zero proprietary lock-in | Dialect quirks (semicolon delimiters, BOM markers, Windows \`\\r\\n\`) |

**Real-world uses:** Exporting reports from CRM/ERP systems, ingesting public government datasets, storing small configuration/lookup tables, and exchanging hand-labeled evaluation sets.

---

### 8. Quick Interview & Revision Q&A

:::qa Why might an amount column be read as text?
An unrecognized value such as \`"TBD"\` may prevent numeric inference. The resulting dtype depends on the parser and version. Inspect the original values, specify valid missing tokens and use \`pd.to_numeric(df["amount"], errors="raise")\` to surface unexpected input.
:::

:::qa What is a UTF-8 BOM (\`\\ufeff\`), and how does it break column lookups?
A UTF-8 byte order mark is an optional signature at the start of the file. Some readers strip it automatically. Others can leave an invisible character before the first name. Inspect \`repr(df.columns[0])\` and use \`encoding="utf-8-sig"\` when appropriate.
:::

:::qa When should you switch from CSV to Parquet?
Consider Parquet when repeated reads need only some columns or when a stored schema matters. Compare file size, read time and type preservation on your actual data. Compression and speed depend on the data, engine and access pattern.
:::
`,

  "da-02": `
## Missing Values and Duplicates — Complete Guide

Real-world datasets are almost never complete or unique: sensors drop readings, users submit forms twice, and ETL jobs re-run without deduplication. Handling **missing values (\`NaN\` / \`None\` / \`NaT\`)** and **duplicate rows** deliberately—rather than blindly deleting everything—is the difference between a trustworthy analysis and a biased one.

> [!NOTE]
> Missing data is itself information. Before dropping or filling a \`NaN\`, always ask **why** it is missing: was it a random glitch, or did a specific subgroup skip the question?

---

### 1. Missingness Mechanisms & Duplicate Types

| Concept | Type | Definition | Concrete Example |
| --- | --- | --- | --- |
| **Missingness** | **MCAR** (Missing Completely at Random) | Missingness has no relation to any variable | A sensor randomly drops 1% of packets |
| **Missingness** | **MAR** | After conditioning on observed information, missingness no longer depends on the missing values | Device type explains response rates, and within each device group the hidden value adds no information about missingness |
| **Missingness** | **MNAR** | Missingness still depends on unseen information after accounting for observed variables | Even within comparable groups, people with higher incomes are less likely to disclose income |
| **Duplicates** | **Exact Duplicate** | All columns identical across two rows | Export script appended yesterday's batch twice |
| **Repeated key** | Multiple snapshots | An order ID can recur in a history table. It cannot be the unique primary key by itself there. | Pending and paid events for the same order |

---

### 2. Core Cleaning Assumptions & How to Verify Them

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Compare groups** | Check whether missingness varies across observed groups | \`df["col"].isna().groupby(df["segment"], dropna=False).mean()\` | Similar rates alone cannot establish MCAR or distinguish MAR from MNAR |
| **2. Imputation Does Not Distort Distribution** | Filling values preserves mean/spread reasonably | Compare histogram/mean before vs. after imputation | Mean-imputing 40% of rows creates an artificial spike and shrinks variance |
| **3. Deduplication Keeps the Right Record** | Keeping \`first\` vs. \`last\` matches business meaning | Sort by \`updated_at\` before \`drop_duplicates(subset=["id"], keep="last")\` | Keeping an arbitrary row preserves stale status or wrong price |
| **4. No Hidden Duplicates** | Whitespace/casing differences don't mask duplicates | Normalize \`str.strip().str.lower()\` before checking keys | \`"Cairo"\` and \`" cairo "\` stay separate and inflate unique counts |

---

### 3. Impact of Dropping vs. Imputing (Worked Example)

Suppose five daily delivery times (minutes) are recorded as \`[20, 22, NaN, 24, 90]\`:

| Strategy | Resulting Values | Count (\`n\`) | Mean | Median | Bias Risk |
| --- | --- | --- | --- | --- | --- |
| **Drop missing** | \`[20, 22, 24, 90]\` | \`4\` | \`39.0\` | \`23.0\` | Missing cases may differ systematically. Even MAR can bias an unadjusted mean. |
| **Fill with \`0\`** | \`[20, 22, 0, 24, 90]\` | \`5\` | \`31.2\` | \`22.0\` | **Severe error**—invents an impossible 0-minute delivery |
| **Fill with Mean (\`39.0\`)** | \`[20, 22, 39, 24, 90]\` | \`5\` | \`39.0\` | \`24.0\` | Pulled upward by the \`90\` outlier |
| **Fill with Median (\`23.0\`)** | \`[20, 22, 23, 24, 90]\` | \`5\` | \`35.8\` | \`23.0\` | Robust to the \`90\` outlier; pair with a \`was_missing\` flag |

---

### 4. Imputation & Deduplication Strategy Matrix

| Situation | Recommended Strategy | Pandas Pattern |
| --- | --- | --- |
| Skewed measurements | Compare alternatives using held-out data. Fit imputation values on training rows only for prediction. | \`median = train["x"].median()\` then \`filled = test["x"].fillna(median)\` |
| Missing city | Use a reserved label if appropriate. For a categorical dtype add the category first or convert to text. | \`df["city"].astype("string").fillna("Unknown")\` |
| Sensor gap | Carry a prior reading forward only if it remains valid. Sort within each sensor first. | \`df["temp"].ffill(limit=2)\` for one ordered stream |
| Identical rows | Remove only confirmed repeated records. Two real events can have the same measured fields. | \`df.drop_duplicates()\` |
| Multiple snapshots per \`order_id\` | Sort by timestamp, keep latest | \`df.sort_values("updated_at").drop_duplicates("order_id", keep="last")\` |

> [!WARNING]
> **Never fill missing numeric measurements with \`0\` unless \`0\` is genuinely what missing means** (for example, \`0\` add-on items purchased). Filling missing temperature, age, or delivery time with \`0\` silently corrupts averages and downstream ML models.

---

### 5. Complete End-to-End Python Implementation (Pandas)

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "order_id":   [101, 102, 102, 103, 104],
    "updated_at": ["2025-03-01", "2025-03-01", "2025-03-02", "2025-03-02", "2025-03-03"],
    "city":       ["Cairo", "Giza", "Giza", None, "Alex"],
    "minutes":    [20.0, 25.0, 22.0, None, 30.0],
})

# 1. Audit missingness and duplicate keys before changing anything
print("Null counts:\\n", df.isna().sum().to_dict())
print("Duplicate order_ids:", df["order_id"].duplicated().sum())

# 2. Deduplicate by keeping the latest update per order_id
clean = (
    df.sort_values("updated_at", kind="stable")
      .drop_duplicates(subset=["order_id"], keep="last")
      .copy()
)

# 3. Preserve missingness signal, then impute
clean["minutes_missing"] = clean["minutes"].isna()
clean["minutes"] = clean["minutes"].fillna(clean["minutes"].median())
clean["city"] = clean["city"].fillna("Unknown")

print(clean[["order_id", "city", "minutes", "minutes_missing"]])
# Output:
# Null counts:
#  {'order_id': 0, 'updated_at': 0, 'city': 1, 'minutes': 1}
# Duplicate order_ids: 1
#    order_id     city  minutes  minutes_missing
# 0       101    Cairo     20.0            False
# 2       102     Giza     22.0            False
# 3       103  Unknown     22.0             True
# 4       104     Alex     30.0            False
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np
import pandas as pd

# Float NaN is unequal to itself. Nullable pd.NA can propagate an unknown result.
s = pd.Series([1.0, np.nan, 3.0])
print((s == np.nan).sum())   # 0  <-- BUG!

# RIGHT: use .isna() or .notna()
print(s.isna().sum())        # 1
\`\`\`

> [!TIP]
> Always log row counts before and after deduplication (\`before - after\`) in your pipeline output. A sudden jump from 0% duplicates to 50% duplicates is an early warning that an upstream ingestion job ran twice.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Explicit Cleaning | Limitations & Trade-offs |
| --- | --- |
| Prevents silent double-counting of revenue and users | Simple median/mode imputation ignores feature relationships |
| Adding a \`*_missing\` flag lets analysts/models test if missingness is predictive | Aggressive \`dropna()\` can shrink sample size dramatically across many columns |
| Deterministic sort + \`keep="last"\` makes pipelines repeatable | Resolving conflicting duplicate records requires clear business rules |

**Real-world uses:** Deduplicating CRM leads and payment webhooks, cleaning IoT telemetry gaps, preparing survey responses for reporting, and building leak-free preprocessing pipelines for ML.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does \`np.nan == np.nan\` evaluate to \`False\` in Python and pandas?
Floating-point NaN compares unequal even to itself. Other missing markers behave differently. For example, \`pd.NA == pd.NA\` produces \`pd.NA\`. Use \`pd.isna\` to handle different markers consistently.
:::

:::qa When is it better to drop rows with missing values instead of imputing them?
First ask what the missing rows represent. Suppose only one of 100 customers has a missing spend value, but that customer is the largest account. Deleting just 1% of the rows could change the revenue estimate substantially. Compare missingness across groups and test how plausible missing values change the result. If the missing rows are effectively a random sample and enough observations remain, deletion can be reasonable. For supervised learning, keep rows without observed labels out of ordinary labeled training and evaluation. Check for selection bias before generalizing the results.
:::

:::qa Why should you sort before calling \`drop_duplicates(subset=["id"], keep="last")\`?
Sort by the timestamp and a unique sequence number before keeping the last row per ID. If timestamps tie, the sequence breaks the tie. Decide how to handle missing timestamps first. For example, reject them or sort them first so a known date takes precedence.
:::
`,

  "da-03": `
## Filtering and Derived Columns — Complete Guide

**Filtering** selects the subset of rows that satisfy explicit business criteria, while **derived columns** (feature engineering) compute new metrics—such as profit margin, unit price, or SLA status—from existing columns. Together, they turn a raw dump into an analysis-ready dataset.

> [!NOTE]
> Think of filtering as choosing **which records belong in your denominator**, and derived columns as defining **the exact quantities you want to measure** on each record.

---

### 1. Core Filtering & Derivation Operations

| Operation | Purpose | Pandas Syntax | Notes |
| --- | --- | --- | --- |
| **Boolean Mask** | Keep rows matching one condition | \`df[df["amount"] > 50]\` | Returns rows where mask is \`True\` |
| **Compound Mask** | Combine multiple rules (\`&\`, \`|\`, \`~\`) | \`df[(df["a"] > 0) & (df["b"] == "CA")]\` | **Parentheses required** around each clause |
| **Membership** | Keep a list of allowed values | \`df[df["status"].isin(["paid", "shipped"])]\` | Convenient for many labels |
| **Column arithmetic** | Compute a column from other columns | \`df["net"] = df["gross"] - df["tax"]\` | Check units and alignment first |
| **Conditional column** | Choose between values | \`np.where(cond, a, b)\` | The arguments are evaluated before the call. Mask unsafe divisors first. |

---

### 2. Core Assumptions & Safety Checks

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Denominator Non-Zero** | Ratios don't divide by \`0\` | Check \`(df["qty"] == 0).sum()\` | Division by \`0\` produces \`inf\` or \`NaN\` that poisons averages |
| **2. Filter Order Is Intentional** | Filtering before vs. after aggregation changes meaning | Document filter criteria and row counts | Filtering out refunds *after* computing share gives wrong percentages |
| **3. No Chained Assignment** | Edits target a real DataFrame, not a temporary slice | Use \`.loc[mask, "col"] = val\` or \`.copy()\` | Chained assignment cannot update the parent under Copy-on-Write |
| **4. Missing Values Handled in Masks** | \`NaN > 5\` evaluates to \`False\` | Check \`df["col"].isna().sum()\` before filtering | \`~(df["delay"] > 5)\` accidentally includes \`NaN\` rows as "on-time"! |

---

### 3. Worked Hand-Calculation Example (Filtering + Ratios)

Given four orders, compute \`unit_price = revenue / qty\` and \`is_bulk = qty >= 5\` for \`status == "paid"\`:

| \`order_id\` | \`status\` | \`revenue\` | \`qty\` | Passes Filter? | \`unit_price\` | \`is_bulk\` |
| --- | --- | --- | --- | --- | --- | --- |
| \`1\` | \`paid\` | \`100\` | \`4\` | Yes | \`25.00\` | \`False\` |
| \`2\` | \`paid\` | \`240\` | \`10\` | Yes | \`24.00\` | \`True\` |
| \`3\` | \`cancelled\` | \`50\` | \`2\` | **No** (excluded) | — | — |
| \`4\` | \`paid\` | \`60\` | \`2\` | Yes | \`30.00\` | \`False\` |

Notice an important distinction in **ratio of sums vs. mean of ratios**:
- **Average of \`unit_price\`** across paid orders: \`(25 + 24 + 30) / 3 = 26.33 USD\` (equal weight per order).
- **Weighted unit price** (\`sum(revenue) / sum(qty)\`): \`(100 + 240 + 60) / (4 + 10 + 2) = 400 / 16 = 25.00 USD\` (true per-unit average).

---

### 4. Conditional Column Methods Compared

| Method | Best For | Readability | Cost to consider |
| --- | --- | --- | --- |
| \`np.where(cond, a, b)\` | Simple 2-way if/else | High | Allocates an output array |
| \`np.select(conds, choices, default)\` | 3+ tiered rules (e.g., Bronze/Silver/Gold) | High | Computes condition arrays and selects the first match |
| \`pd.cut(s, bins, labels=labels)\` | Binning continuous numbers into intervals | Very high | Assigns values to intervals |
| \`df.apply(fn, axis=1)\` | Complex Python-only logic (last resort) | Medium | Typically calls Python once per row |

> [!WARNING]
> For a float Series, comparing a NaN delay with 5 gives False. Negating that mask could include a missing delay. Nullable comparisons can propagate \`pd.NA\` instead. Use \`delay.notna() & (delay <= 5)\` for known delays of at most five minutes.

---

### 5. Complete End-to-End Python Implementation (Pandas)

\`\`\`python
import numpy as np
import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4],
    "status":   ["paid", "paid", "cancelled", "paid"],
    "revenue":  [100.0, 240.0, 50.0, 60.0],
    "qty":      [4, 10, 2, 2],
})

# Filter to paid orders and make an explicit copy before adding columns
paid = orders.loc[(orders["status"] == "paid") & (orders["qty"] > 0)].copy()

# Derived columns (vectorized)
paid["unit_price"] = paid["revenue"] / paid["qty"]
paid["tier"] = np.where(paid["qty"] >= 5, "Bulk", "Standard")

if paid.empty or paid["revenue"].isna().any():
    raise ValueError("Require paid units with known revenue")
weighted_price = paid["revenue"].sum() / paid["qty"].sum()
print(paid[["order_id", "unit_price", "tier"]])
print(f"Mean unit price:     {paid['unit_price'].mean():.2f} USD")
print(f"Weighted unit price: {weighted_price:.2f} USD")
# Output:
#    order_id  unit_price      tier
# 0         1        25.0  Standard
# 1         2        24.0      Bulk
# 3         4        30.0  Standard
# Mean unit price:     26.33 USD
# Weighted unit price: 25.00 USD
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import pandas as pd

df = pd.DataFrame({"a": [1, 5, 10], "b": ["x", "y", "x"]})

# WRONG: Python 'and' raises ValueError on a Series; missing parentheses fails operator precedence
# df[df["a"] > 2 and df["b"] == "x"]
# df[df["a"] > 2 & df["b"] == "x"]

# RIGHT: use bitwise '&' with parentheses around each condition
filtered = df[(df["a"] > 2) & (df["b"] == "x")]
print(filtered.to_dict(orient="records"))  # [{'a': 10, 'b': 'x'}]
\`\`\`

> [!TIP]
> After selecting valid orders, \`paid.assign(unit_price=lambda d: d["revenue"] / d["qty"])\` creates a new table. The earlier positive-quantity filter ensures division is defined.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Vectorized Filtering & Derivation | Limitations & Pitfalls |
| --- | --- |
| Vectorized operations can reduce per-row Python overhead | Over-filtering can shrink the sample and bias conclusions |
| Declarative rules are easy to audit and unit-test | Derived ratios explode when denominators are zero or near-zero |
| Keeps raw columns intact while adding interpretable metrics | Chained slices without \`.copy()\` cause subtle mutation bugs |

**Real-world uses:** Computing gross margin and conversion rates, flagging SLA breaches, segmenting customers into RFM tiers, and engineering domain features before modeling.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does pandas require \`&\` and \`|\` instead of Python's \`and\` and \`or\` when filtering?
Python's \`and\` / \`or\` expect a single scalar truth value and cannot operate element-by-element on a Series. Pandas overrides the bitwise operators \`&\`, \`|\`, and \`~\` for element-wise Boolean logic, which have higher precedence than \`==\` / \`>\`, requiring parentheses.
:::

:::qa When should you compute \`sum(a) / sum(b)\` instead of \`mean(a / b)\`?
Use \`sum(a) / sum(b)\` whenever you want an overall rate weighted by volume (e.g., overall click-through rate = total clicks / total impressions, or overall unit price = total revenue / total units). Use \`mean(a / b)\` only when every row should carry equal weight regardless of size.
:::

:::qa What causes \`SettingWithCopyWarning\` in pandas, and how do you avoid it?
Older pandas releases could warn when assigning through a slice whose relationship to the original was unclear. With [pandas 3 Copy-on-Write](https://pandas.pydata.org/pandas-docs/stable/user_guide/copy_on_write.html), updating a derived object leaves the parent unchanged. To change the parent use one assignment such as \`df.loc[mask, "col"] = 1\`. Use an explicit copy when you intend to edit a separate table.
:::
`,

  "da-04": `
## Center and Spread — Complete Guide

When summarizing a numerical column, a single number is never enough: **measures of center** tell you where a typical value sits, while **measures of spread** tell you how tightly or wildly values scatter around that center.

> [!NOTE]
> Consider two samples with the same mean. One splits evenly between 195 and 205 ms, the other between 20 and 380 ms. Both average 200 ms but the second has much greater spread.

---

### 1. Measures of Center & Spread (Equations & Intuition)

| Category | Metric | Formula | Sensitive to Outliers? | Best For |
| --- | --- | --- | --- | --- |
| **Center** | **Mean (\`x̄\`)** | \`(1 / n) * Σ xᵢ\` | **High** | Symmetric data, totals & budgets |
| **Center** | Median | Middle of sorted numeric values. For an even count, average the two central values. | Low | Skewed data |
| **Center** | **Mode** | Most frequent value | **Low** | Categorical or discrete data |
| **Spread** | **Variance (\`s²\`)** | \`(1 / (n - 1)) * Σ (xᵢ - x̄)²\` | **High** | Statistical theory & modeling |
| **Spread** | **Std. Dev. (\`s\`)** | \`√s²\` | **High** | Spread in original units on bell-shaped data |
| **Spread** | **IQR** | \`Q3 (P75) - Q1 (P25)\` | **Low (robust)** | Spread of the middle 50% on skewed data |
| **Spread** | **Range** | \`max(x) - min(x)\` | **Extreme** | Quick sanity check for min/max bounds |

- For independent, identically distributed observations of finite variance, dividing by \`n - 1\` gives an unbiased variance estimate when n is at least two and we estimate the mean from these data. Taking its square root does not preserve unbiasedness. NumPy standard deviation defaults to \`ddof=0\`, pandas Series to \`ddof=1\`.

---

### 2. Core Assumptions & Shape Checks

| Possible shape | Common clue, not a definition | Useful summaries | How to check |
| --- | --- | --- | --- |
| **Symmetric (Bell-shaped)** | \`Mean ≈ Median\` | **Mean ± Std. Dev.** | Histogram looks symmetric; skewness near \`0\` |
| **Right-Skewed (Long High Tail)** | \`Mean > Median\` | **Median & IQR (or P50 / P95)** | Few huge values (salaries, web latency, order sizes) |
| **Left-Skewed (Long Low Tail)** | \`Mean < Median\` | **Median & IQR** | Few very low values (easy exam scores near 100%) |
| **Bimodal** | A center may lie between peaks | Investigate meaningful subgroups | Try several histogram bin widths |

---

### 3. Worked Hand-Calculation Example (Outlier Impact)

Compare five salaries (in thousands USD): \`[40, 45, 50, 55, 60]\` vs. replacing \`60\` with an executive salary \`310\`:

| Dataset | Sorted Values | Mean (\`x̄\`) | Median (P50) | Sample Std (\`s\`) | IQR (\`Q3 - Q1\`) |
| --- | --- | --- | --- | --- | --- |
| **Balanced** | \`40, 45, 50, 55, 60\` | \`50.0\` | \`50.0\` | \`7.91\` | \`55 - 45 = 10.0\` |
| **With 1 Outlier** | \`40, 45, 50, 55, 310\` | **\`100.0\`** (+100%!) | **\`50.0\`** (unchanged) | **\`117.53\`** (15×!) | **\`10.0\`** (unchanged) |

The squared deviations from 100 total 55,250. Dividing by four and taking the square root gives about 117.53. Here the median and IQR stay fixed with the linear quantiles used in the code. Quartile conventions matter for small samples.

---

### 4. Detecting Outliers: Z-Score vs. IQR Rule

| Method | Formula | Outlier Rule | Best When |
| --- | --- | --- | --- |
| **IQR Fence (Tukey)** | \`IQR = Q3 - Q1\` | \`x < Q1 - 1.5*IQR\` or \`x > Q3 + 1.5*IQR\` | Skewed or non-normal distributions |
| **Z-score** | \`z = (x − mean) / s\`, for positive s | \`abs(z) > 3\` is a heuristic | With five values, even 310 has a sample z-score of only about 1.79 because it inflates the spread |

> [!WARNING]
> **Never delete outliers automatically without investigating them!** An outlier could be a data-entry typo (\`age = 999\`, fix or drop) OR your most valuable real event (a Black Friday sales spike or a fraud attack, keep and analyze!).

---

### 5. Complete End-to-End Python Implementation (Pandas & NumPy)

\`\`\`python
import pandas as pd

salaries = pd.Series([40, 45, 50, 55, 310], name="salary_k")

mean_val = salaries.mean()
median_val = salaries.median()
std_val = salaries.std(ddof=1)           # sample std (n - 1)
q1, q3 = salaries.quantile([0.25, 0.75])
iqr = q3 - q1
upper_fence = q3 + 1.5 * iqr
outliers = salaries[salaries > upper_fence]

print(f"Mean: {mean_val:.1f}k | Median: {median_val:.1f}k")
print(f"Std:  {std_val:.2f}k | IQR: {iqr:.1f}k | Upper fence: {upper_fence:.1f}k")
print("Flagged outliers:", outliers.tolist())
# Output:
# Mean: 100.0k | Median: 50.0k
# Std:  117.53k | IQR: 10.0k | Upper fence: 70.0k
# Flagged outliers: [310]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np
import pandas as pd

vals = [10, 20, 30, 40]

# WATCH OUT: NumPy defaults to ddof=0 (population), Pandas defaults to ddof=1 (sample)
print("NumPy default std:", round(np.std(vals), 3))          # 11.18
print("Pandas default std:", round(pd.Series(vals).std(), 3)) # 12.91

# RIGHT: specify ddof explicitly when comparing across libraries
print("Explicit sample std:", round(np.std(vals, ddof=1), 3)) # 12.91
\`\`\`

> [!TIP]
> For latency, wait times, or delivery durations, report **P50 (median)** alongside **P95** (95th percentile). P50 shows the typical user experience; P95 exposes the painful tail that averages hide.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Paired Summaries | Limitations |
| --- | --- |
| Quickly reveals skewness, volatility, and data-entry errors | Summary numbers alone can hide bimodal or structured patterns (Anscombe's Quartet) |
| Median + IQR stays trustworthy even with heavy tails | Mean is still needed when total volume matters (e.g., total revenue = \`n * mean\`) |
| Standardizes anomaly thresholds across dashboards | Small samples (\`n < 10\`) have noisy quantiles and high variance |

**Real-world uses:** Monitoring API latency SLAs (P50/P95/P99), benchmarking salaries and housing prices, setting inventory safety stock using demand standard deviation, and detecting sensor drift.

---

### 8. Quick Interview & Revision Q&A

:::qa When is the mean actually MORE useful than the median, even on skewed data?
Whenever totals or budgets matter! For example, an insurer or cloud billing team needs the **mean** cost per user multiplied by user count to predict total spend—because rare expensive events still cost real money.
:::

:::qa Why does pandas divide variance by \`n - 1\` instead of \`n\`?
Because the sample mean \`x̄\` is estimated from the same data, residuals around \`x̄\` are slightly smaller than around the true population mean \`μ\`. Dividing by \`n - 1\` (Bessel's correction) corrects that downward bias.
:::

:::qa What does it mean if a dataset's mean is much larger than its median?
Look for large values pulling the mean upward. A gap can suggest right skew but cannot establish the shape on its own. Inspect the distribution before drawing conclusions.
:::
`,

  "da-05": `
## Group and Aggregate — Complete Guide

**Grouping and aggregating** (the **Split-Apply-Combine** pattern) breaks a table into buckets defined by one or more keys (such as \`region\` or \`month\`), computes summary statistics inside each bucket, and reassembles the results into a compact summary table.

> [!NOTE]
> Every \`groupby\` answers a structured question: *"For each **key** (group), what is the **metric** (sum, mean, count, nunique) of **column**?"*

---

### 1. The Split-Apply-Combine Pipeline & Aggregation Functions

| Stage | What Happens | Example (\`orders\` by \`city\`) |
| --- | --- | --- |
| **1. Split** | Partition rows by unique group keys | Separate rows into \`Cairo\`, \`Giza\`, \`Alex\` |
| **2. Apply** | Compute one or more functions per group | Compute \`sum(revenue)\`, \`count()\`, \`mean(revenue)\` |
| **3. Combine** | Stack group results into a new DataFrame | One summary row per city |

| Function | Counts \`NaN\`? | Use Case |
| --- | --- | --- |
| \`size\` | **Yes** (total rows in group) | Total records including rows with missing values |
| \`count\` | **No** (non-null entries only) | How many valid measurements exist in the column |
| \`sum\` / \`mean\` / \`median\` | No (skips \`NaN\`) | Total volume, average ticket, typical value |
| \`nunique\` | No (by default) | Unique customers or distinct products per group |

---

### 2. Core Assumptions & Pitfalls to Verify

| Pitfall | What Happens | How to Check | Fix |
| --- | --- | --- | --- |
| **1. Dropped \`NaN\` Group Keys** | By default, \`groupby\` **silently drops** rows where the key is \`NaN\`! | Compare \`grouped["n"].sum()\` vs. \`len(df)\` | Pass \`dropna=False\` so missing keys appear as their own group |
| **Small sample** | A single observation gives either 0% or 100% for a binary outcome | Report the number of observed outcomes | Flag small samples and show uncertainty |
| **3. Simpson's Paradox** | Aggregated trend reverses inside every subgroup | Break metrics down by key confounders (e.g., device, region) | Report both overall and segmented rates |
| **4. MultiIndex Columns** | Passing a list of aggs creates nested column tuples | Inspect \`summary.columns\` | Use **named aggregation** (\`.agg(total=("rev", "sum"))\`) + \`.reset_index()\` |

---

### 3. Worked Hand-Calculation Example (\`groupby\` vs. \`transform\`)

Given 5 orders across two cities:

| \`order_id\` | \`city\` | \`revenue\` | Group \`sum\` (\`groupby().agg()\`) | Group \`sum\` broadcast (\`transform\`) | Share of City Revenue |
| --- | --- | --- | --- | --- | --- |
| \`1\` | \`Cairo\` | \`100\` | — | \`300\` | \`33.3%\` |
| \`2\` | \`Cairo\` | \`200\` | — | \`300\` | \`66.7%\` |
| \`3\` | \`Alex\` | \`50\` | — | \`150\` | \`33.3%\` |
| \`4\` | \`Alex\` | \`100\` | — | \`150\` | \`66.7%\` |
| \`5\` | \`NaN\` | \`80\` | Dropped unless \`dropna=False\`! | \`80\` (with \`dropna=False\`) | \`100.0%\` |

- With \`dropna=False\`, aggregation gives three rows. Cairo totals 300, Alex totals 150 and unknown city totals 80. The default excludes that last group.
- **\`.transform()\`** keeps all **5 original rows**, attaching each row's group total so you can compute within-group shares or z-scores.

---

### 4. \`groupby().agg()\` vs. \`pivot_table()\` vs. \`transform()\`

| Method | Output Shape | Best For |
| --- | --- | --- |
| \`df.groupby("k", dropna=False).agg(...)\` | 1 row per unique key | Clean multi-metric summaries for pipelines & plots |
| \`df.groupby("k")["x"].transform("sum")\` | Same row count as \`df\` | Row-level shares, group-mean imputation, rankings |
| \`pd.pivot_table(df, index=..., columns=..., values=...)\` | 2D cross-tab matrix | Human-readable comparisons across 2 categorical dimensions |

> [!WARNING]
> Compare \`orders.groupby("city", dropna=False).size().sum()\` with \`len(orders)\`. A column count may be lower even when every row is assigned because \`count()\` excludes missing measurements.

---

### 5. Complete End-to-End Python Implementation (Pandas)

\`\`\`python
import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4, 5],
    "city":     ["Cairo", "Cairo", "Alex", "Alex", None],
    "customer": ["A", "B", "C", "C", "D"],
    "revenue":  [100.0, 200.0, 50.0, 100.0, 80.0],
})

summary = (
    orders.groupby("city", dropna=False)
          .agg(
              orders=("order_id", "size"),
              unique_customers=("customer", "nunique"),
              total_revenue=("revenue", "sum"),
              avg_order=("revenue", "mean"),
          )
          .reset_index()
          .sort_values("total_revenue", ascending=False)
)

# Attach within-city revenue share back onto each order using transform
orders["city_total"] = orders.groupby("city", dropna=False)["revenue"].transform("sum")
orders["share_of_city"] = (orders["revenue"] / orders["city_total"].replace(0, float("nan"))).round(3)

print(summary)
print("\\nRow-level shares:\\n", orders[["order_id", "city", "share_of_city"]])
# Output:
#     city  orders  unique_customers  total_revenue  avg_order
# 1  Cairo       2                 2          300.0      150.0
# 0   Alex       2                 1          150.0       75.0
# 2    NaN       1                 1           80.0       80.0
#
# Row-level shares:
#    order_id   city  share_of_city
# 0         1  Cairo          0.333
# 1         2  Cairo          0.667
# 2         3   Alex          0.333
# 3         4   Alex          0.667
# 4         5   None          1.000
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import pandas as pd

df = pd.DataFrame({"dept": ["Eng", "Eng", "Sales"], "bonus": [100, None, 200]})

# WRONG: count() skips NaN, so Eng looks like it has 1 employee instead of 2!
print(df.groupby("dept")["bonus"].count().to_dict())  # {'Eng': 1, 'Sales': 1}

# RIGHT: use size() for total rows, count() for non-null bonuses
print(df.groupby("dept").agg(headcount=("bonus", "size"), paid_bonus=("bonus", "count")))
\`\`\`

> [!TIP]
> Use **named aggregation** (\`.agg(new_col=("src_col", "func"))\`) followed by \`.reset_index()\`. You get flat, readable column names immediately—no messy MultiIndex tuples to flatten later.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages | Limitations |
| --- | --- |
| Compresses millions of rows into clear executive tables | Aggregating hides within-group variance and outliers |
| Named aggregations keep code readable and self-documenting | Grouping by high-cardinality keys (millions of IDs) uses significant RAM |
| \`transform()\` keeps the original row alignment | Group features can leak future or held-out values. Compute them only from records available at prediction time. |

**Real-world uses:** Regional revenue dashboards, cohort retention tables, A/B test variant comparisons, customer-level RFM aggregation, and SLA reporting by team or warehouse.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between \`groupby().size()\` and \`groupby().count()\`?
\`size()\` counts **all rows** in each group (including \`NaN\` values), returning a single Series. \`count()\` counts only **non-null values** per column.
:::

:::qa What is Simpson's Paradox in grouped analysis?
A trend that appears in several separate groups (e.g., Treatment A beats Treatment B for both mild and severe patients) can reverse when the groups are combined, because group sizes are unevenly balanced across a confounding variable.
:::

:::qa How do you recover an overall mean from group means?
Weight each group by its number of observed values. Two values averaging 10 and eight averaging 20 give (2 × 10 + 8 × 20) / 10 = 18. The simple average of 15 answers a question about equally weighted groups. Omit groups with zero measured values.
:::
`,

  "da-06": `
## Joining Tables Safely — Complete Guide

In real analytics systems, data lives across normalized tables—\`orders\`, \`customers\`, \`products\`, and \`payments\`. **Joining (merging)** combines two tables on shared key columns. A careless join is one of the fastest ways to silently **double-count revenue** or **drop records**.

> [!NOTE]
> Identify which side needs unique keys. For a many-to-one join validate the lookup side. Then check coverage. Having unique customer IDs is compatible with missing some customers entirely.

---

### 1. Join Types & Row Behavior

| Join Type (\`how=\`) | Rows Kept | Unmatched Left Keys | Unmatched Right Keys | Typical Use |
| --- | --- | --- | --- | --- |
| **\`"inner"\`** | Matching keys in **both** tables | Dropped | Dropped | Analyzing only matched pairs |
| **\`"left"\`** | All left rows + matched right columns | Kept (right cols = \`NaN\`) | Dropped | Enriching a fact table (\`orders\`) with dimensions (\`customers\`) |
| **\`"right"\`** | All right rows + matched left columns | Dropped | Kept (left cols = \`NaN\`) | Rarely needed; usually flip tables and use \`left\` |
| **\`"outer"\`** | All rows from **both** tables | Kept (\`NaN\` on right) | Kept (\`NaN\` on left) | Reconciliation & auditing missing keys on both sides |

---

### 2. Cardinality & Join Safety Checks

| Cardinality | Meaning | Row Count vs. Left Table | \`validate=\` Argument |
| --- | --- | --- | --- |
| **One-to-One (\`1:1\`)** | Key is unique in both tables | Same (for left join) | \`validate="one_to_one"\` |
| **Many-to-One (\`m:1\`)** | Many orders -> 1 customer | **Exact same** (for left join) | \`validate="many_to_one"\` |
| **One-to-many** | One order can have several items | Left join grows only if a left key matches multiple rows | \`validate="one_to_many"\` |
| **Many-to-many** | Repeated keys permitted on either side | A key with k left and m right matches contributes k × m pairs | \`validate="many_to_many"\` performs no uniqueness check |

---

### 3. Worked Hand-Calculation Example (The Fan-Out Bug!)

Suppose \`orders\` has 2 rows totaling **300 USD**, and \`customers\` accidentally has a duplicate row for \`cust_id = 10\`:

- **\`orders\`**: \`(ord=1, cust=10, amt=100)\`, \`(ord=2, cust=20, amt=200)\` -> True Revenue = **300 USD**
- **\`customers\` (buggy duplicate)**: \`(cust=10, city=Cairo)\`, \`(cust=10, city=Giza)\`, \`(cust=20, city=Alex)\`

| Join Output Row | \`ord\` | \`cust\` | \`amt\` | \`city\` | What Went Wrong? |
| --- | --- | --- | --- | --- | --- |
| 1 | \`1\` | \`10\` | \`100\` | \`Cairo\` | Order 1 duplicated! |
| 2 | \`1\` | \`10\` | \`100\` | \`Giza\` | Order 1 counted a **second time**! |
| 3 | \`2\` | \`20\` | \`200\` | \`Alex\` | OK |
| **Sum of \`amt\`** | — | — | **\`400 USD\`** | — | **+100 USD phantom revenue!** |

Passing \`validate="many_to_one"\` catches this immediately by raising \`MergeError\` before a single wrong number is reported.

---

### 4. Pre-Join & Post-Join Audit Checklist

| Step | What to Check | Pandas Command |
| --- | --- | --- |
| **Key meaning** | Check compatible types, padding and whitespace | Inspect actual values as well as dtypes |
| **2. Key Uniqueness** | Lookup table has zero duplicate keys | \`right["id"].is_unique\` |
| **3. Row-Count Guard** | Left join on \`m:1\` preserves exact row count | \`assert len(merged) == len(left)\` |
| **4. Match rate** | Count matched and unmatched left rows | \`left.merge(right, on="id", how="left", indicator=True)["_merge"].value_counts()\` |

> [!WARNING]
> **Missing join keys.** SQL equality gives UNKNOWN for \`NULL = NULL\`, so an ordinary equality join does not match that pair. A pandas merge can match missing keys on both sides. With a single key, 100 missing entries on the left and 50 on the right can generate 5,000 matched rows. Decide how to handle unknown IDs before merging.

---

### 5. Complete End-to-End Python Implementation (Pandas)

\`\`\`python
import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3],
    "cust_id":  ["C10", "C20", "C99"],
    "amount":   [100.0, 200.0, 50.0],
})

customers = pd.DataFrame({
    "cust_id": ["C10", "C20"],
    "segment": ["Enterprise", "SMB"],
})

# Enforce many-to-one cardinality and track match coverage with indicator=True
merged = pd.merge(
    orders,
    customers,
    on="cust_id",
    how="left",
    validate="many_to_one",
    indicator=True,
)

assert len(merged) == len(orders), "Unexpected row fan-out!"
print(merged)
print("\\nMatch audit:", merged["_merge"].value_counts().to_dict())
print(f"Total revenue preserved: {merged['amount'].sum():.2f} USD")
# Output:
#    order_id cust_id  amount     segment     _merge
# 0         1     C10   100.0  Enterprise       both
# 1         2     C20   200.0         SMB       both
# 2         3     C99    50.0         NaN  left_only
#
# Match audit: {'both': 2, 'left_only': 1, 'right_only': 0}
# Total revenue preserved: 350.00 USD
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import pandas as pd

# WRONG: merging int key with string key raises ValueError (or silently fails after bad casts)
# Also forgetting suffixes leaves confusing _x and _y column names!

# Continue with the earlier tables. Normalize both sides and reject ambiguous IDs.
orders["cust_id"] = orders["cust_id"].astype("string").str.strip()
customers_clean = customers.copy()
customers_clean["cust_id"] = customers_clean["cust_id"].astype("string").str.strip()
if customers_clean["cust_id"].isna().any() or customers_clean["cust_id"].eq("").any():
    raise ValueError("Missing lookup ID")
safe = pd.merge(
    orders, customers_clean, on="cust_id", how="left",
    validate="many_to_one", suffixes=("_order", "_cust")
)
\`\`\`

> [!TIP]
> For a many-to-one left join, use \`validate="many_to_one"\` to check the lookup keys. Verify row counts and compare totals at the same precision. Totals alone can hide duplicated zero amounts or offsetting values. A small floating-point difference can also come from summation order.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Validated Joins | Limitations & Trade-offs |
| --- | --- |
| Validation checks specified key uniqueness | An ID can be unique and have incorrect attributes |
| \`indicator=True\` quantifies orphan keys without extra queries | Requires clean, normalized keys (trimming spaces, casing, types) |
| A many-to-one left join preserves row count | Historical prices may need a time-aware lookup and explicit validity boundaries |

**Real-world uses:** Enriching clickstreams with user profiles, reconciling bank statements against order tables, joining product catalogs to inventory snapshots, and assembling ML feature tables from multiple data sources.

---

### 8. Quick Interview & Revision Q&A

:::qa How do you detect a silent many-to-many fan-out during a join?
For an intended many-to-one left join, validate uniqueness on the right and check copies of each left record. Check totals in integer minor units or use an appropriate tolerance for floating-point values.
:::

:::qa When should you use an \`outer\` join instead of a \`left\` join?
Use \`outer\` with \`indicator=True\` during **reconciliation**—when you want to find records present in Table A but missing in Table B (\`left_only\`) AND records in Table B missing in Table A (\`right_only\`).
:::

:::qa Why does \`pd.merge\` sometimes explode in size when keys contain \`NaN\`?
Pandas treats two \`NaN\` keys as matching during a merge. If both tables have many null keys, pandas forms their full Cartesian product. Drop or separate null keys before merging.
:::
`,

  "da-07": `
## Dates and Rolling Windows — Complete Guide

Time-ordered data—daily revenue, server latency, sensor readings, or weekly signups—carries **chronological structure** that ordinary tabular operations ignore. Parsing timestamps cleanly, resampling to a uniform calendar, and applying **rolling windows** reveal underlying trends while smoothing out daily noise.

> [!NOTE]
> Seven consecutive calendar dates include each weekday once. If there is one observation per date, a seven-row mean can smooth weekly variation. Seven transactions from a single busy afternoon tell a different story.

---

### 1. Core Time-Series Operations

| Operation | Purpose | Pandas Syntax | Typical Use |
| --- | --- | --- | --- |
| **Parse Dates** | Convert strings to \`datetime64\` | \`pd.to_datetime(df["date"], format="%Y-%m-%d")\` | Enable calendar math & sorting |
| **Calendar Parts** | Extract day of week, month, hour | \`df["date"].dt.day_name()\`, \`.dt.month\` | Seasonality & weekday vs. weekend splits |
| **Resample** | Aggregate to fixed time buckets | \`df.set_index("date").resample("W")["sales"].sum()\` | Daily -> weekly or monthly KPIs |
| **Lag / Shift** | Compare with earlier rows | \`df["sales"].shift(1)\`, \`df["sales"].pct_change(7)\` | On a complete daily grid these refer to yesterday and the same weekday last week. Multiply fractional change by 100 for percent. |
| **Rolling Window** | Moving summary over last \`k\` periods | \`df["sales"].rolling(window=7, min_periods=7).mean()\` | Smoothing noise to expose true trend |

---

### 2. Core Time-Series Assumptions & How to Verify Them

| Assumption | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **1. Ordered times** | Oldest first, one observation per date for daily data | Check \`is_monotonic_increasing\` and \`is_unique\` on the date column | A seven-row window uses the input order, including repeats |
| **2. Complete dates** | Check the expected daily calendar | Compare observed dates with \`pd.date_range(start, end, freq="D")\` | A seven-row window can span more than a week |
| **3. Explicit Timezone** | All timestamps share one timezone (prefer UTC) | Check \`df["ts"].dt.tz\` | Mixing local times and UTC shifts midnight cutoffs & DST hours |
| **4. Available information** | Use only values known at prediction time | To forecast today from prior days on a complete grid, use \`s.shift(1).rolling(7).mean()\` | A default trailing window includes the current row, which can leak the target |

---

### 3. Worked Hand-Calculation Example (3-Day Trailing Rolling Mean)

Given daily orders \`[10, 14, 12, 18, 24]\` over 5 consecutive days:

| Date | Daily Orders | 3-Day Window Values | \`rolling(3, min_periods=3).mean()\` | \`rolling(3, min_periods=1).mean()\` |
| --- | --- | --- | --- | --- |
| \`Mar 01\` | \`10\` | \`[10]\` | \`NaN\` (incomplete) | \`10.00\` |
| \`Mar 02\` | \`14\` | \`[10, 14]\` | \`NaN\` (incomplete) | \`12.00\` |
| \`Mar 03\` | \`12\` | \`[10, 14, 12]\` | \`12.00\` | \`12.00\` |
| \`Mar 04\` | \`18\` | \`[14, 12, 18]\` | \`14.67\` | \`14.67\` |
| \`Mar 05\` | \`24\` | \`[12, 18, 24]\` | \`18.00\` | \`18.00\` |

Notice how \`min_periods=3\` avoids misleading partial-window averages on the first two days, while \`min_periods=1\` produces numbers immediately at the cost of higher early variance.

---

### 4. Fixed-Count Rolling vs. Time-Based Rolling vs. Expanding

| Window Type | Pandas Syntax | Behavior with Missing Days | Best For |
| --- | --- | --- | --- |
| **Row-based \`rolling(7)\`** | \`s.rolling(7).mean()\` | Uses last 7 **rows** (even if 12 calendar days apart) | Guaranteed regular daily grids |
| **Time-based \`rolling("7D")\`** | \`s.rolling("7D").mean()\` on a sorted datetime index | By default includes timestamps after \`t − 168 hours\` through \`t\` | Irregular observations. Each included row has equal weight, even on busy days. |
| **Expanding** | \`s.expanding().mean()\` | Cumulative average from the start of the series | For year-to-date calculations restart the calculation for each year |
| **Exponential** | \`s.ewm(span=7).mean()\` | Emphasizes recent observations by position | The span sets the decay rate. Older rows still contribute. |

> [!WARNING]
> Sort first and combine transactions into one total per date. Fill a missing date with zero only when you know there were no sales. If a reporting job failed, preserve the missing value and flag the gap. In this next example March 3 is confirmed to have zero orders, unlike the hand calculation above.

---

### 5. Complete End-to-End Python Implementation (Pandas)

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "date":   ["2025-03-01", "2025-03-02", "2025-03-04", "2025-03-05"],
    "orders": [10, 14, 18, 24],
})

# 1. Parse dates, sort, and reindex to a complete daily calendar (Mar 03 had 0 orders)
df["date"] = pd.to_datetime(df["date"], format="%Y-%m-%d")
daily = (
    df.sort_values("date")
      .set_index("date")
      .asfreq("D", fill_value=0)
)

# 2. Compute trailing 3-day rolling mean and day-over-day change
daily["roll_3d"] = daily["orders"].rolling(window=3, min_periods=3).mean().round(2)
daily["dod_diff"] = daily["orders"].diff(1)

print(daily)
# Output:
#             orders  roll_3d  dod_diff
# date
# 2025-03-01      10      NaN       NaN
# 2025-03-02      14      NaN       4.0
# 2025-03-03       0     8.00     -14.0
# 2025-03-04      18    10.67      18.0
# 2025-03-05      24    14.00       6.0
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import pandas as pd

# WRONG: parsing ambiguous dates without specifying format ("03/04/2025" = Mar 4 or Apr 3?)
# pd.to_datetime(["03/04/2025"])

# RIGHT: pass explicit format= (or ISO-8601 YYYY-MM-DD) and errors="raise"
dates = pd.to_datetime(["2025-03-04", "2025-03-05"], format="%Y-%m-%d")
print(dates.tolist())
\`\`\`

> [!TIP]
> Calendar effects can change a monthly total. If Saturdays usually earn more than weekdays, two equally long months with different numbers of Saturdays may differ even when demand for each weekday stays stable.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Rolling Windows | Limitations |
| --- | --- |
| Can smooth a repeating weekly pattern | A trailing average responds slowly to sudden changes |
| Easy to explain to non-technical stakeholders | Early periods have \`NaN\` or noisier partial windows |
| Works cleanly with \`asfreq("D")\` for gap-free reporting | One extreme spike stays in a 7-day rolling mean for 7 days, then drops off suddenly ("echo effect") |

**Applications.** Track the seven-day average of daily active users, or smooth daily order counts. To count distinct weekly users, combine user IDs across the week and count each person once. Averaging daily counts cannot recover that number.

---

### 8. Quick Interview & Revision Q&A

:::qa When might a seven-day mean be more useful than a five-day mean?
For complete daily observations with a repeating weekly pattern, every full seven-day window includes five weekdays and two weekend days. A five-day window can include different numbers of weekend days. If the pattern changes quickly, a shorter window may be more useful.
:::

:::qa What is the "echo effect" in a simple moving average?
When a single massive outlier enters a 7-day window, the rolling average jumps up; 7 days later, when that outlier leaves the window, the average drops sharply even though nothing happened on day 8. Exponentially weighted averages (\`ewm\`) or rolling medians reduce this artifact.
:::

:::qa Why should you prefer ISO-8601 (\`YYYY-MM-DD\`) strings for dates in CSVs and logs?
Fixed-width \`YYYY-MM-DD\` dates sort by year, then month, then day. For example, \`2025-03-04\` precedes \`2025-04-03\`. For timestamps with different UTC offsets, convert to a common time basis before comparing.
:::
`,

  "da-08": `
## Visualizing a Fair Comparison — Complete Guide

A chart is not decoration—it is a **visual argument**. Good charts let a reader verify a comparison in two seconds; misleading charts (truncated y-axes, dual axes, cherry-picked date ranges, or unnormalized raw counts) can make a 1% difference look like a crisis or hide a real problem.

> [!NOTE]
> Ordinary bars encode magnitude by length from zero. With negative values, place zero inside the axis range. For small differences near a large value, try a dot plot with clearly labeled ticks.

---

### 1. Choosing the Right Chart for the Question

| Analytical Question | Best Chart Type | Avoid | Key Design Rule |
| --- | --- | --- | --- |
| **Compare categories** | Horizontal or vertical **Bar Chart** | Pie charts with >4 slices; 3D bars | Start axis at \`0\`; sort bars by value (unless ordinal) |
| **Trend over time** | **Line Chart** | Unordered bar charts for dense time series | Uniform time spacing; label key events |
| **Distribution of 1 variable** | **Histogram**, **Box Plot**, or **ECDF** | Bar chart of raw mean alone | Show spread, skew, and sample size \`n\` |
| **Relationship of 2 variables** | **Scatter Plot** (with alpha/trend) | Connected line plot on unsorted \`x\` | Show correlation and outliers honestly |
| **Part-to-whole composition** | 100% stacked bars | Exploded 3D slices | Choose mutually exclusive parts that add to the total. A slope chart shows change between two positions. |

---

### 2. Core Visual Fairness Rules & How to Audit Them

| Fairness Rule | What It Means | How to Check | What Happens If Violated |
| --- | --- | --- | --- |
| **Zero baseline** | Measure lengths from zero | Check the value axis, horizontal for horizontal bars | With a baseline of 97%, lengths for 98% and 99% have a misleading ratio of two |
| **2. Shared Scales Across Facets** | Side-by-side panels use the same y-axis range | Pass \`sharey=True\` in \`plt.subplots\` | A flat line on scale 0–1000 looks identical to a spike on scale 0–10 |
| **Match the denominator** | Compare rates over the same period | Verify the definition of active users | A larger population can produce more tickets with a lower rate |
| **Accessible encoding** | Use direct labels, markers or patterns as well as color | Inspect the chart without color | A color-only distinction can disappear |

---

### 3. Worked Comparison Example (Raw Counts vs. Fair Rates)

Compare support tickets across two regions:

| Region | Active Users | Support Tickets (Raw) | Tickets per 1,000 Users (Rate) | Fair Conclusion |
| --- | --- | --- | --- | --- |
| **North** | \`50,000\` | \`250\` | \`5.0 / 1k\` | **Lower** issue rate! |
| **South** | \`10,000\` | \`120\` | \`12.0 / 1k\` | 2.4 times the North ticket rate |

North has more total tickets, which matters for staffing. South has 12 / 5 = 2.4 times as many tickets per 1,000 users. This tells us ticket frequency. The share of users who experience issues is a different quantity because one person can submit multiple tickets.

---

### 4. Bar Charts vs. Line Charts: When Is a Non-Zero Baseline Allowed?

| Chart Type | Visual Encoding | Zero Baseline Required? | Why? |
| --- | --- | --- | --- |
| **Ordinary bars** | Length from baseline | Include zero | Readers compare lengths |
| **Line Chart** | Position along an axis | **Not always** (e.g., body temp \`36–40 °C\`) | Eyes judge slope and position; clearly label axis range! |
| **Scatter Plot** | \`(x, y)\` position | **Not required** | Focuses on correlation and cluster shape |

> [!WARNING]
> **Avoid dual y-axis charts** (two lines with different y-scales on left and right). By stretching one axis, you can make any two unrelated series appear to cross or move in lockstep. Use **two stacked subplots** (\`sharex=True\`) instead.

---

### 5. Complete End-to-End Python Implementation (Matplotlib & Pandas)

\`\`\`python
import pandas as pd
import matplotlib.pyplot as plt

data = pd.DataFrame({
    "region":  ["North", "South", "East", "West"],
    "users":   [50000, 10000, 25000, 15000],
    "tickets": [250, 120, 175, 90],
})
data["tickets_per_1k"] = (data["tickets"] / data["users"]) * 1000
data = data.sort_values("tickets_per_1k", ascending=True)

fig, ax = plt.subplots(figsize=(7, 3.8))
bars = ax.barh(data["region"], data["tickets_per_1k"], color="#2563eb")
ax.set_xlim(0, data["tickets_per_1k"].max() * 1.6)
ax.set_xlabel("Support tickets per 1,000 active users")
ax.set_title("South’s ticket rate is 2.4 times North’s")

for bar, (_, row) in zip(bars, data.iterrows()):
    ax.text(
        bar.get_width() + 0.3,
        bar.get_y() + bar.get_height() / 2,
        f"{row['tickets_per_1k']:.1f} ({row['users']:,} users)",
        va="center",
    )

plt.tight_layout()
# fig.savefig("fair_comparison.png", dpi=150)
print(data[["region", "tickets_per_1k"]].to_string(index=False))
# Output:
# region  tickets_per_1k
#   North             5.0
#    West             6.0
#    East             7.0
#   South            12.0
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import matplotlib.pyplot as plt

# Truncation exaggerates the two-percentage-point difference.
# ax.bar(["Model A", "Model B"], [91.0, 93.0])
# ax.set_ylim(90, 94)  # Makes Model B look 3x better than Model A!

# RIGHT: start bar axes at 0 (or switch to a dot/lollipop plot with explicit range note)
fig, ax = plt.subplots()
ax.bar(["Model A", "Model B"], [91.0, 93.0], color=["#64748b", "#2563eb"])
ax.set_ylim(0, 105)
ax.set_ylabel("Accuracy (%)")
\`\`\`

> [!TIP]
> Label the metric and time period. When plotting a rate per user, show the user count as the denominator. Label ticket counts separately.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Fair Visualizations | Limitations & Pitfalls |
| --- | --- |
| Surfaces patterns and anomalies tables hide | Overplotting on large scatter plots hides density (use \`alpha\` or hexbin) |
| Builds stakeholder trust through transparent scales and \`n\` | Too many series (>5 lines) creates "spaghetti charts" |
| Small multiples (\`sharey=True\`) scale cleanly across segments | Static charts cannot replace interactive drill-downs for huge dashboards |

**Real-world uses:** Executive KPI reviews, A/B test result readouts, model error-analysis plots, public health reporting, and financial variance presentations.

---

### 8. Quick Interview & Revision Q&A

:::qa Why are pie charts usually discouraged in data analysis?
Human eyes are poor at comparing angles and areas accurately, especially with more than 3–4 slices or close values. A sorted horizontal bar chart lets readers compare magnitudes precisely at a glance.
:::

:::qa When should regional comparisons use counts or rates?
Use counts to plan total workload and rates to compare events per unit of exposure. Customer mix and reporting behavior can still differ. Normalization alone cannot establish causes.
:::

:::qa What should you do instead of a dual y-axis line chart?
Use **two vertically stacked subplots** sharing the same x-axis (\`sharex=True\`), or index both series to \`100\` at the start date so they share a single relative-change y-axis.
:::
`,

  "da-90": `
## Freshness Checks for Daily Reports — Complete Guide

A freshness check measures how recent the data are. A completeness check asks whether the expected records arrived. A single new row can satisfy a recency rule while thousands of expected records are absent. Check both before publishing.

> [!NOTE]
> **Data freshness (lag)** is the elapsed time between the **report run timestamp (\`now\`)** and the **latest event or partition timestamp (\`max_date\`)** present in the table: \`lag = now - max_date\`.

---

### 1. Core Freshness & Completeness Gates

| Check Type | What It Measures | Formula / Condition | Catches |
| --- | --- | --- | --- |
| **Recency** | Age of newest record | \`0 <= (as_of_date - max_date).days <= max_lag_days\` | Stalled jobs and future dates |
| **Volume** | Count on the target date compared with seven prior dates | \`target_rows >= 0.5 * median_7d_rows\` | Large drops that warrant investigation |
| **3. Partition Coverage** | Every expected region/source arrived | \`expected_sources.issubset(today_sources)\` | One regional pipeline failed silently |
| **4. Future-Date Guard** | No timestamps beyond \`as_of_date\` | \`(df["date"] <= as_of_date).all()\` | Timezone bugs or corrupted clock dates (\`2099-01-01\`) |

---

### 2. Core Assumptions & Failure Modes

| Failure Mode | Why It Happens | How to Detect | Safe Mitigation |
| --- | --- | --- | --- |
| **1. Silent Partial Day** | Report runs at 06:00 UTC before all timezones finish | Compare \`today_rows\` against trailing 7-day median | Report on **complete yesterday (\`T - 1\`)** or label today as "Partial" |
| **2. False-Green Max Timestamp** | One stray future record (\`2030-01-01\`) makes \`max(date)\` look fresh! | Validate \`max_date <= as_of_date\` AND check row count for \`T - 1\` | Reject/quarantine future timestamps before computing freshness |
| **Weekend drop** | Demand can change by weekday | Compare with other Sundays for a Sunday target | Tune thresholds to the calendar |
| **4. Late-Arriving Events** | Mobile app uploads offline events 24–48h late | Track \`event_date\` vs. \`ingested_at\` separately | Re-run a 3-day rolling backfill window every night |

---

### 3. Worked Freshness Audit Example (\`as_of_date = 2025-03-10\`, SLA = \`1 day\`)

Suppose a daily pipeline expects \`T - 1\` (\`2025-03-09\`) to be present with at least 50% of the trailing median (\`1,000\` rows):

| Feed | \`max_date\` | Lag (Days) | Rows on \`max_date\` | Future Dates? | Gate Status | Action |
| --- | --- | --- | --- | --- | --- | --- |
| \`orders_web\` | \`2025-03-09\` | \`1\` | \`1,040\` | No | **PASS** | Publish report |
| \`orders_app\` | \`2025-03-07\` | \`3\` | \`980\` | No | **FAIL (Stale)** | Block report & page on-call |
| \`payments\` | \`2025-03-09\` | \`1\` | \`42\` (4% of normal!) | No | **FAIL (Partial)** | Halt; inspect partial load |
| \`clicks\` | \`2025-04-01\` | \`-22\` | \`5\` | **Yes** | **FAIL (Clock bug)** | Quarantine bad timestamps |

---

### 4. Event Time vs. Ingestion Time

| Timestamp Column | Meaning | Freshness Question It Answers |
| --- | --- | --- |
| **\`ingested_at\`** | When a row was received | Did any rows arrive recently? |
| **\`event_date\`** | Business date of the event | Which days have observations? Completeness needs additional checks. |

> [!WARNING]
> Checking **only** \`ingested_at\` can fool you when an upstream job re-uploads yesterday's stale CSV with a fresh \`ingested_at\` timestamp! Always verify **both** \`event_date\` recency and row-count volume.

---

### 5. One daily feed with seven complete baseline dates

This example expects one or more events every calendar day. Use one business time zone and pass dates as YYYY-MM-DD strings. The target is yesterday. Ignore any partial data for today when evaluating yesterday. A source with legitimate zero-volume days needs a separate record of completed partitions.

\`\`\`python
import pandas as pd

def check_freshness(df, date_col, as_of_date, max_lag_days=1, min_volume_ratio=0.5):
    dates = pd.to_datetime(df[date_col], format="%Y-%m-%d", errors="coerce")
    as_of = pd.to_datetime(as_of_date, format="%Y-%m-%d", errors="raise")
    if pd.isna(as_of) or max_lag_days < 0 or not 0 < min_volume_ratio <= 1:
        raise ValueError("Invalid reference date, lag or volume threshold")

    # 1. Guard against empty data or future-dated rows
    if len(dates) == 0:
        return {"status": "FAIL", "reason": "Empty dataset"}
    if dates.isna().any():
        return {"status": "FAIL", "reason": "Missing or invalid date"}
    future_count = int((dates > as_of).sum())
    if future_count > 0:
        return {"status": "FAIL", "reason": f"{future_count} future-dated rows found"}

    # 2. Check recency SLA
    target = as_of - pd.Timedelta(days=1)
    complete = dates[dates <= target]
    if complete.empty:
        return {"status": "FAIL", "reason": "No completed day"}
    max_date = complete.max()
    lag_days = (as_of - max_date).days
    if lag_days > max_lag_days:
        return {"status": "FAIL", "reason": f"Stale: lag={lag_days}d (max_date={max_date.date()})"}

    # 3. Confirm the target and seven prior dates exist before measuring volume.
    days = pd.date_range(end=target, periods=8, freq="D")
    daily_counts = complete.value_counts().reindex(days, fill_value=0)
    if (daily_counts == 0).any():
        return {"status": "FAIL", "reason": "Missing target or baseline date"}
    latest_rows = int(daily_counts.iloc[-1])
    baseline = daily_counts.iloc[:-1].median()
    if latest_rows < min_volume_ratio * baseline:
        return {"status": "FAIL", "reason": f"Low volume: {latest_rows} rows vs median {baseline:.0f}"}

    return {"status": "PASS", "max_date": str(max_date.date()), "lag_days": lag_days, "latest_rows": latest_rows}

sample = pd.DataFrame({
    "event_date": [f"2025-03-{day:02}" for day in range(2, 9) for _ in range(10)]
                  + ["2025-03-09"] * 11
})
print(check_freshness(sample, "event_date", as_of_date="2025-03-10"))
# Output: {'status': 'PASS', 'max_date': '2025-03-09', 'lag_days': 1, 'latest_rows': 11}
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: silently publishing a report with stale data and no visible timestamp
# send_email(summary_table)

# Continue with the previous function and sample. Check status before publishing.
result = check_freshness(sample, "event_date", as_of_date="2025-03-10")
if result["status"] != "PASS":
    raise RuntimeError(f"Freshness gate failed: {result['reason']}")
print(f"Report OK — data through {result['max_date']} ({result['latest_rows']} rows)")
\`\`\`

> [!TIP]
> Stamp every exported chart, CSV, and email with **"Data through: YYYY-MM-DD"** (the actual \`max_date\` in the data), not just *"Generated on: today"*. Readers immediately see if a feed is lagging.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Automated Freshness Gates | Limitations & Trade-offs |
| --- | --- |
| Flags stale or unexpectedly small daily partitions | Volume is a warning signal. Duplicates can hide missing records. |
| Can run as part of a scheduled pipeline | Runtime depends on input size. These checks miss incorrect values in otherwise fresh rows. |
| Creates an auditable SLA history for upstream data teams | Requires defining clear expectations per source table |

**Real-world uses:** Daily executive KPI emails, automated dbt/Airflow data-quality tests, financial close checks, ML feature-store freshness monitoring, and retail inventory replenishment pipelines.

---

### 8. Quick Interview & Revision Q&A

:::qa Why isn't checking \`max(event_date) == yesterday\` enough on its own?
A single row from yesterday could satisfy the equality check. A missing source or partial load could still go unnoticed. A future maximum would fail equality but can fool a one-sided lag check. Verify expected sources, volume, coverage and both bounds on lag.
:::

:::qa What should happen when a freshness check fails right before a scheduled morning email?
**Fail closed** for automated decisions: do not send misleading numbers. Send a short alert to the data owner (and optionally a status banner to stakeholders saying *"Today's report is delayed while feed X recovers"*).
:::

:::qa Why do daily analytics reports usually report through \`T - 1\` (yesterday) instead of \`T\` (today)?
Because \`T\` is still in progress—comparing a partial day against full prior days creates a fake "cliff" at the right end of every trend chart.
:::
`
});
