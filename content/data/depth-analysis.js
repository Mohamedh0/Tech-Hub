window.LessonDepth = window.LessonDepth || {};
Object.assign(window.LessonDepth, {
  "da-01": {
    "terms": [["CSV","A text format where rows are records and commas usually separate fields. Quoting lets one field contain a comma."],["Schema","The expected column names, types and rules for valid data."]],
    "guide": "Imagine opening a spreadsheet of book sales. Read the header first, then read one row aloud as a sentence. “Customer 007 bought two books at 12 each.” The customer column identifies someone, quantity counts items and price measures money per item. Write down the units before choosing a calculation. In pandas, inspect the first rows with head(), then check dtypes to see how each column was interpreted.",
    "title": "Streaming a large file without bias",
    "theory": "A file can exceed memory even when the final report fits on one page. Read it in chunks and keep a small summary. Counts and sums combine by addition. For a mean, keep both the sum of known values and their count. Combining chunk means equally assumes every chunk contains the same number of valid observations. A final short chunk or missing values can quietly break that assumption.",
    "question": "One chunk contains 10, 20 and 30. The next contains 100 and a missing entry. What is the mean of the known values across the file?",
    "result": 40,
    "reason": "The first chunk contributes 60 across three rows. The second contributes 100 across one. The combined mean is 160 divided by 4. Averaging 20 and 100 would give the last observation half the influence.",
    "program": "chunks = [[10,20,30],[100,None]]\ntotal = count = 0\nfor chunk in chunks:\n    valid = [x for x in chunk if x is not None]\n    total += sum(valid)\n    count += len(valid)\nanswer = total / count\nprint(answer)"
  },
  "da-02": {
    "terms": [["Null","A marker for a value that is absent or unknown."],["Duplicate key","An identifier or combination of identifiers that occurs more than once where uniqueness was expected."]],
    "guide": "Start with an untouched copy. Mark which fields are missing, then count how many rows share an ID. Suppose the records for A show 20 at 09:00 and a blank at 10:00. A blank might mean the sale was cancelled, or it might mean that the update omitted an unchanged field. Resolve that distinction with the data owner before choosing a cleaning rule.",
    "title": "Bound an estimate when values are missing",
    "theory": "Missingness can depend on the missing value itself. People with very long delivery times may be more likely to leave a survey unanswered. An observed average then describes respondents. If the response scale has known limits, put every missing score at the bottom and then at the top. The resulting interval states exactly how far the population mean could move without making an assumption about who replied.",
    "question": "Four people were asked for ratings from 0 to 10. Two replied with 6 and 8. What is the largest possible mean for all four?",
    "result": 8.5,
    "reason": "The two missing responses can contribute at most 20. The upper bound is (14 + 20) / 4. Assigning both zero gives a lower bound of 3.5. The observed mean of 7 sits inside this range.",
    "program": "ratings = [6,8,None,None]\nknown = sum(x for x in ratings if x is not None)\nmissing = ratings.count(None)\nprint('Lower bound', known / len(ratings))\nanswer = (known + 10*missing) / len(ratings)\nprint(answer)"
  },
  "da-03": {
    "terms": [["Boolean mask","A sequence of true or false decisions, one for each row to select."],["Derived column","A new field calculated from existing fields, such as quantity times unit price."]],
    "guide": "Think of a filter as a yes-or-no question beside every row. For three orders with states paid, pending and paid, the answers are True, False and True. Select the two paid rows and create a new column by multiplying quantity by unit price. Keep the operands as columns so you can trace a surprising total back to one order.",
    "title": "Rounding and reconciliation",
    "theory": "A discount or tax can create fractions of a cent even when the inputs are integers. The moment at which you round becomes part of the report definition. A checkout system might round tax on each line while a finance report rounds the invoice total. Both can apply the same percentage and still disagree. Use an explicit rounding policy and reconcile at the level used by the source.",
    "question": "Three items each cost 5 cents. Tax is 10%, with half cents rounded up. How many cents higher is the sum of individually rounded taxes than the rounded invoice tax?",
    "result": 1,
    "reason": "Each item incurs 0.5 cent, rounded to 1. Three lines produce 3 cents. On the whole invoice, 1.5 rounds to 2. The example uses integer arithmetic for nonnegative amounts so the rounding policy is visible.",
    "program": "prices = [5,5,5]\ndef tax(cents):\n    return (cents * 10 + 50) // 100\nline_tax = sum(tax(x) for x in prices)\ninvoice_tax = tax(sum(prices))\nanswer = line_tax - invoice_tax\nprint(answer)"
  },
  "da-04": {
    "terms": [["Percentile","A value marking a chosen position in sorted data. The 50th percentile is the median."],["Interquartile range","The difference between the 75th and 25th percentiles, measured in the original units."]],
    "guide": "Sort the values before finding the middle. With 2, 4, 6 and 40 there are two middle positions, so the median is (4 + 6) / 2 = 5. The mean is 13. If you promise to deliver a typical order, 5 gives one useful summary. If you must pay for every minute worked, the total behind the mean is more relevant.",
    "title": "Measure spread with median absolute deviation",
    "theory": "A robust center is only half the story. Subtract the median from every observation, take the absolute distances and find their median. This raw median absolute deviation, or MAD, measures a typical departure in the original units. It resists isolated extremes. It can also be zero when many readings coincide, so dividing by MAD requires an explicit zero-spread policy.",
    "question": "What is the raw MAD for 2, 4, 5, 7 and 100?",
    "result": 2,
    "reason": "The center is 5. The distances are 3, 1, 0, 2 and 95. Sorted, the middle distance is 2. Increasing the final observation changes the range dramatically but leaves this MAD unchanged.",
    "program": "from statistics import median\nx = [2,4,5,7,100]\ncenter = median(x)\ndistances = [abs(v-center) for v in x]\nprint(sorted(distances))\nanswer = median(distances)\nprint(answer)"
  },
  "da-05": {
    "terms": [["Aggregation","Reducing many observations to a summary like a count, sum or mean."],["Weight","How much influence a value has on a combined estimate."]],
    "guide": "Write the name of one store above each group of orders. Within a store, count the orders, total their amounts and divide to get the average. A grouped table has one row per store. If you want each original order beside its store average, use a group transformation that returns one value for every original row.",
    "title": "How a trend can reverse after aggregation",
    "theory": "A store can outperform another in every customer segment yet look worse overall. This is Simpson’s paradox. The aggregate weights each segment by its share of traffic. To compare performance under a common mix, choose the same segment weights for both stores. Report the actual mix as well. The adjusted rate answers a hypothetical question and does not establish a causal effect.",
    "question": "A converts 9 of 10 returning customers and 18 of 90 new customers. B converts 72 of 90 returning and 1 of 10 new. With a 50/50 mix for each store, how many percentage points does A lead by?",
    "result": 10,
    "reason": "A’s observed rate is 27% versus B’s 73%. Within segments A leads 90 to 80 and 20 to 10. Equal weighting gives 55% versus 45%. The large shift comes from the different shares of returning customers.",
    "program": "a = [9/10,18/90]\nb = [72/90,1/10]\ndef adjusted(rates):\n    return sum(rates) / len(rates)\nanswer = round(100*(adjusted(a)-adjusted(b)), 6)\nprint(answer)"
  },
  "da-06": {
    "terms": [["Join key","One or more columns used to determine which records match across tables."],["Cardinality","Here, the number of matching rows allowed on each side of a join, such as many orders to one customer."]],
    "guide": "Draw an arrow from each order’s customer ID to its matching customer record. Zero arrows indicate missing information. One arrow gives one enriched order. Two arrows copy the same order twice. An inner join drops the zero-arrow orders. A left join retains them with missing customer fields, which makes unmatched records easy to audit.",
    "title": "Predict join size before allocating memory",
    "ref": "https://pandas.pydata.org/docs/user_guide/merging.html",
    "theory": "For one matching key, every left row pairs with every right row. Multiply the two frequencies, then sum across keys. For a left join replace a right frequency of zero with one. This estimate can expose a large many-to-many expansion before a costly merge. In pandas, null keys can match each other, so inspect or separate them if unknown identities must remain unrelated.",
    "question": "The left table has three A rows, two B rows and one C. The right has two A rows and four B rows. How many rows will a left join produce?",
    "result": 15,
    "reason": "A contributes 3 × 2 = 6. B contributes 2 × 4 = 8. C is unmatched but still contributes one output row. An inner join would return 14.",
    "program": "from collections import Counter\nleft = Counter('AAABBC')\nright = Counter('AABBBB')\nanswer = sum(n*max(1,right[k]) for k,n in left.items())\nprint(answer)"
  },
  "da-07": {
    "terms": [["Timestamp","A recorded date and time. Its timezone determines which instant it describes."],["Window","The subset of observations used to compute one local statistic."]],
    "guide": "Turn date strings into timestamps, sort each store’s events and draw the interval you want on a timeline. A three-row window starting with Monday, Tuesday and Saturday includes all three observations. A three-day window ending Saturday excludes Monday and Tuesday. Record which interpretation the report uses before calculating it.",
    "title": "Build a forecast without future information",
    "ref": "https://pandas.pydata.org/docs/user_guide/window.html",
    "theory": "A feature for predicting today’s demand must be available before the prediction deadline. If today’s total only arrives at closing, a trailing mean including today leaks the answer. For a regular daily series, shift the observed totals one day before computing a rolling statistic. For irregular records, use time boundaries and availability timestamps. A late correction may have an old event date and a new publication date.",
    "question": "On four consecutive days sales were 10, 14, 18 and 90. Before day four opens, what is the three-day average you may use to predict it?",
    "result": 14,
    "reason": "Only the first three totals are known. Their sum is 42. Including the fourth total would raise the average to about 40.67 and make historical prediction quality look unrealistically good.",
    "program": "sales = [10,14,18,90]\nday = 3\nhistory = sales[day-3:day]\nprint('Available', history)\nanswer = sum(history)/len(history)\nprint(answer)"
  },
  "da-08": {
    "terms": [["Percentage point","The unit for subtracting percentages. Going from 20% to 25% is a rise of five points."],["Standard error","An estimate of how much a statistic would vary across repeated samples."]],
    "guide": "Choose the comparison before drawing. A bar at 40% could mean 2 purchases from 5 visits or 400 from 1,000. Label the numerator and denominator, keep the scale consistent and give the chart a title stating what each mark measures. Check that both groups use the same definition of a visit and the same observation period.",
    "title": "Show uncertainty beside the point estimate",
    "theory": "For independent yes-or-no observations, an approximate standard error of a sample proportion p is √(p(1−p)/n). This describes sampling variation under a model. Larger samples narrow it, but they cannot repair biased collection. For very small samples or proportions near zero or one, a Wilson interval is generally more informative than a symmetric normal interval. Repeat visits by the same user can also break independence.",
    "question": "Both groups convert at 40%. One has 25 independent visits and the other 400. By what factor is the smaller group’s estimated standard error larger?",
    "result": 4,
    "reason": "The p terms cancel. The ratio is √(400/25) = 4. A sixteenfold increase in observations reduces this standard error to one quarter. Report both rates and denominators so readers can see the difference.",
    "program": "from math import sqrt\ndef se(p,n):\n    return sqrt(p*(1-p)/n)\nprint('Standard errors',se(.4,25),se(.4,400))\nanswer = se(.4,25)/se(.4,400)\nprint(answer)"
  }
});
