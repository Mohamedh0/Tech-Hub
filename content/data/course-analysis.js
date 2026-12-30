window.DataCourses = window.DataCourses || [];
window.DataCourses.push({
  "key": "analysis",
  "name": "Data analysis with Python",
  "icon": "▥",
  "title": "Data analysis with Python",
  "summary": "Turn messy sales records into a defensible report. Explore tables, dates and charts, then repeat the analysis in pandas.",
  "units": [
    {
      "title": "Read and clean tables",
      "level": "Beginner",
      "size": 4
    },
    {
      "title": "Analyze and communicate",
      "level": "Applied",
      "size": 4
    }
  ],
  "library": "pandas",
  "docs": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html",
  "lessons": [
    {
      "id": "da-01",
      "title": "Rows, columns and CSV",
      "goal": "Read a table without losing identifiers.",
      "intro": "A shop exports one row per sale. A column describes one attribute across all sales. Before calculating anything, identify what a row represents. Counting sales is different from counting customers.",
      "mechanism": "CSV stores text. DictReader uses the header as keys. Convert amounts before adding them, but leave IDs as text so leading zeros survive. In pandas a DataFrame is a table and a Series is one labeled column.",
      "example": "import csv\nrows=list(csv.DictReader(['id,amount','007,12','008,5']))\nprint(rows[0],sum(int(r['amount']) for r in rows))",
      "trace": "The ID stays 007. Converting amounts yields 17 instead of the joined string 125.",
      "task": "Return integer amounts in row order from dictionaries with an amount field.",
      "starter": "def amounts(rows):\n    pass",
      "hint": "Convert each amount with int.",
      "answer": "def amounts(rows):\n    return [int(r['amount']) for r in rows]",
      "tests": "amounts([]) == []\namounts([{'amount':'02'}]) == [2]\namounts([{'amount':'10'},{'amount':'-2'}]) == [10,-2]",
      "question": "Which value should retain leading zeros?",
      "options": [
        "A customer ID",
        "A number being added",
        "A count of rows"
      ],
      "why": "An identifier is a label even when it contains digits.",
      "native": "import pandas as pd\nfrom io import StringIO\ndf=pd.read_csv(StringIO(\"id,amount\\n007,12\\n008,5\"),dtype={\"id\":\"string\"})\nprint(df.head(),df.shape,df.dtypes)\nassert df.iloc[0][\"id\"]==\"007\"",
      "stretch": "Change the delimiter and inspect what happens to the shape."
    },
    {
      "id": "da-02",
      "title": "Missing values and duplicates",
      "goal": "Distinguish missing data, zero and repeat imports.",
      "intro": "A blank sale amount means unknown. A zero can be a legitimate free item. Replacing every blank with zero changes averages.",
      "mechanism": "Choose a key before removing duplicates. With repeated imports, keep the latest row only when input order really reflects update order. Preserve the raw file for inspection.",
      "example": "rows=[('a',5),('b',None),('a',7),('c',0)]\nlatest=dict(rows)\nprint(latest,[x for x in latest.values() if x is not None])",
      "trace": "The last a replaces 5 with 7. The missing b is excluded while c contributes zero.",
      "task": "Return a dictionary of latest amounts by ID, excluding IDs whose final amount is None.",
      "starter": "def clean(rows):\n    pass",
      "hint": "Collapse by key first. Test against None explicitly.",
      "answer": "def clean(rows):\n    return {k:v for k,v in dict(rows).items() if v is not None}",
      "tests": "clean([]) == {}\nclean([('a',3),('a',None)]) == {}\nclean([('b',0),('a',2)]) == {'b':0,'a':2}",
      "question": "Why is filtering by truthiness risky when removing missing numeric measurements?",
      "options": [
        "It drops zero",
        "It preserves every blank",
        "It sorts IDs"
      ],
      "why": "Zero is false in a Boolean test.",
      "native": "import pandas as pd\ndf=pd.DataFrame({'id':['a','b','a','c'],'amount':[5,None,7,0]})\nlatest=df.drop_duplicates('id',keep='last')\nprint(latest.isna().sum(),latest.dropna(subset=['amount']))",
      "stretch": "Compare removing missing rows before and after resolving duplicates."
    },
    {
      "id": "da-03",
      "title": "Filtering and derived columns",
      "goal": "Calculate revenue for a defined population.",
      "intro": "Each line has a quantity and a price per item. Multiply within each row before combining rows. Use integer cents here to keep the arithmetic exact.",
      "mechanism": "A filter selects rows. A projection selects columns. In pandas a Boolean Series can select matching rows with loc. Keep cancelled orders out of completed revenue.",
      "example": "rows=[(2,350,True),(1,100,False)]\nprint([q*p for q,p,paid in rows if paid])",
      "trace": "Only the first line is paid. Its revenue is 700 cents.",
      "task": "Sum paid line revenue for (quantity,price,paid) rows. Negative quantity represents a return.",
      "starter": "def revenue(rows):\n    pass",
      "hint": "Filter on paid before summing products.",
      "answer": "def revenue(rows):\n    return sum(q*p for q,p,paid in rows if paid)",
      "tests": "revenue([]) == 0\nrevenue([(2,3,True),(5,7,False)]) == 6\nrevenue([(-1,5,True)]) == -5",
      "question": "Why multiply quantity by unit price for each order line before summing revenue?",
      "options": [
        "Prices may differ by row",
        "Every row has one item",
        "Filters change prices"
      ],
      "why": "Multiplying total quantity by total price mixes unrelated lines.",
      "native": "import pandas as pd\ndf=pd.DataFrame({'q':[2,1],'price':[350,100],'paid':[True,False]})\ndf['sales']=df.q*df.price\nprint(df.loc[df.paid,['sales']])\nassert df.loc[df.paid,'sales'].sum()==700",
      "stretch": "Add a refund and explain how gross and net sales differ."
    },
    {
      "id": "da-04",
      "title": "Center and spread",
      "goal": "Choose statistics for skewed observations.",
      "intro": "A typical delivery takes minutes, but one failed delivery takes hours. The arithmetic mean shares the total evenly. The median marks the middle of sorted observations.",
      "mechanism": "Report sample size and spread alongside a center. The interquartile range spans the middle half of the distribution. Investigate extreme values before removing them.",
      "example": "from statistics import mean,median\ntimes=[8,9,10,11,102]\nprint(mean(times),median(times))",
      "trace": "The mean reaches 28 while the median is 10. Only one observation exceeds 11.",
      "task": "Return the median of known values, ignoring None. Return None if all are missing.",
      "starter": "def middle(xs):\n    pass",
      "hint": "Use statistics.median only on a nonempty list.",
      "answer": "def middle(xs):\n    from statistics import median\n    a=[x for x in xs if x is not None]\n    return median(a) if a else None",
      "tests": "middle([None]) == None\nmiddle([0,None,8]) == 4\nmiddle([8,10,102]) == 10",
      "question": "Which statistic resists one very large delay?",
      "options": [
        "Median",
        "Maximum",
        "Range"
      ],
      "why": "The middle position changes little when the largest value grows.",
      "native": "import pandas as pd\ns=pd.Series([8,9,10,11,102])\nprint(s.describe())\nprint('IQR',s.quantile(.75)-s.quantile(.25))",
      "stretch": "Replace 102 with 1002 and predict which summaries change."
    },
    {
      "id": "da-05",
      "title": "Group and aggregate",
      "goal": "Compare stores with different sample sizes.",
      "intro": "Grouping splits records by a key, calculates within groups and combines the summaries. Revenue totals and average order sizes answer different questions.",
      "mechanism": "To recover an overall average, sum the totals and divide by the total count. Averaging group averages gives small groups too much influence when orders are the unit of interest.",
      "example": "rows=[('A',10),('A',20),('B',90)]\nfor k in ['A','B']:\n    xs=[v for name,v in rows if name==k]\n    print(k,len(xs),sum(xs)/len(xs))",
      "trace": "The group means are 15 and 90. The overall mean is 40 rather than 52.5.",
      "task": "Return totals by store for (store,amount) rows.",
      "starter": "def totals(rows):\n    pass",
      "hint": "Use get with a zero default.",
      "answer": "def totals(rows):\n    out={}\n    for k,x in rows: out[k]=out.get(k,0)+x\n    return out",
      "tests": "totals([]) == {}\ntotals([('a',1),('a',2)]) == {'a':3}\ntotals([('a',0),('b',-2)]) == {'a':0,'b':-2}",
      "question": "Which denominator yields mean order value?",
      "options": [
        "Number of orders",
        "Number of stores",
        "Largest store total"
      ],
      "why": "Each observation is one order.",
      "native": "import pandas as pd\ndf=pd.DataFrame({'shop':['A','A','B'],'sale':[10,20,90]})\nprint(df.groupby('shop').sale.agg(['size','sum','mean']))",
      "stretch": "Add five small sales to B. Compare its total and average."
    },
    {
      "id": "da-06",
      "title": "Joining tables safely",
      "goal": "Enrich orders without multiplying revenue.",
      "intro": "A customer table maps an ID to a region. Many orders can belong to one customer. Each order should find at most one customer row.",
      "mechanism": "A left join preserves unmatched orders. A duplicate key on the right can multiply rows. In pandas use validate='many_to_one' to check the assumption, then inspect unmatched records.",
      "example": "orders=[('a',20),('x',7)]\nregions={'a':'East'}\nprint([(regions.get(k,'Unknown'),v) for k,v in orders])",
      "trace": "The second order contributes 7 even though its region is unknown.",
      "task": "Return one region per customer ID, keeping order and using 'Unknown' for an absent key.",
      "starter": "def regions(ids,lookup):\n    pass",
      "hint": "Use lookup.get for every ID.",
      "answer": "def regions(ids,lookup):\n    return [lookup.get(i,'Unknown') for i in ids]",
      "tests": "regions([],{}) == []\nregions([1,1],{1:'A'}) == ['A','A']\nregions([2],{}) == ['Unknown']",
      "question": "What can inflate totals after joining?",
      "options": [
        "Duplicate lookup keys",
        "Selecting fewer display columns",
        "Sorting by ID"
      ],
      "why": "One order can match several lookup rows.",
      "native": "import pandas as pd\norders=pd.DataFrame({'id':['a','x'],'amount':[20,7]})\nusers=pd.DataFrame({'id':['a'],'region':['East']})\njoined=orders.merge(users,how='left',on='id',validate='many_to_one',indicator=True)\nprint(joined)\nassert joined.amount.sum()==27",
      "stretch": "Duplicate a customer row and read the validation error."
    },
    {
      "id": "da-07",
      "title": "Dates and rolling windows",
      "goal": "Smooth a noisy sequence without looking ahead.",
      "intro": "A trailing average uses only the current and earlier observations. Sort by time first. Check for missing dates before calling three observations three days.",
      "mechanism": "A row window counts records. A calendar window counts elapsed time. For irregular events those produce different results. Pick a timezone before creating day boundaries.",
      "example": "x=[2,8,5,11]\nprint([sum(x[i-2:i+1])/3 for i in range(2,len(x))])",
      "trace": "The windows are 2,8,5 and 8,5,11. The first two records lack full history.",
      "task": "Return averages for all full trailing windows of width two.",
      "starter": "def rolling(xs):\n    pass",
      "hint": "Pair each value with its predecessor.",
      "answer": "def rolling(xs):\n    return [(a+b)/2 for a,b in zip(xs,xs[1:])]",
      "tests": "rolling([]) == []\nrolling([2]) == []\nrolling([2,4,8]) == [3,6]",
      "question": "What can leak future observations?",
      "options": [
        "A centered window",
        "A trailing window",
        "Sorting oldest first"
      ],
      "why": "A centered window includes later observations.",
      "native": "import pandas as pd\ns=pd.Series([2,8,5,11],index=pd.to_datetime(['2025-01-01','2025-01-02','2025-01-06','2025-01-07']))\nprint(s.rolling(3).mean(),s.rolling('3D').mean())",
      "stretch": "Explain the difference on January 6."
    },
    {
      "id": "da-08",
      "title": "Visualizing a fair comparison",
      "goal": "Build and interpret a labeled bar chart.",
      "intro": "A store with more visitors can have more purchases and a lower conversion rate. Choose the denominator before choosing a chart. Show both rates and sample sizes.",
      "mechanism": "Use bars with a zero baseline for discrete categories. Use a line for an ordered trend. Keep missing denominators visible. A difference in observed rates alone does not establish a cause.",
      "example": "for shop,buy,visits in [('A',8,20),('B',12,60)]:\n    pct=100*buy/visits\n    print(shop,'#'*round(pct/5),pct,'%')",
      "trace": "B has more buyers but A converts 40% against 20%. Each mark represents five percentage points.",
      "task": "Return conversion percentages for (buyers,visitors) pairs. Use None for zero visitors.",
      "starter": "def rates(rows):\n    pass",
      "hint": "Multiply the ratio by 100.",
      "answer": "def rates(rows):\n    return [100*b/v if v else None for b,v in rows]",
      "tests": "rates([]) == []\nrates([(0,0)]) == [None]\nrates([(8,20),(12,60)]) == [40,20]",
      "question": "What belongs next to a conversion percentage?",
      "options": [
        "Visitor count",
        "Only a decorative icon",
        "A truncated axis"
      ],
      "why": "The denominator helps readers judge how much evidence supports the rate.",
      "native": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf=pd.DataFrame({'buyers':[8,12],'visitors':[20,60]},index=['A','B'])\npct=100*df.buyers/df.visitors\npct.plot.bar(ylabel='Conversion (%)',ylim=(0,100),rot=0,title='Purchases per 100 visitors')\nplt.show()",
      "stretch": "Write a two-sentence finding and name one factor that could explain the gap."
    }
  ],
  "packages": "pandas and matplotlib",
  "nextCourse": "classical"
});
