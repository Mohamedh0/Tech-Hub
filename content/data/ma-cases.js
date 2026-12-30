window.FoundationCases = Object.assign(window.FoundationCases || {}, {
  "ma-01": {
    "title": "Checking signs with a running balance",
    "lesson": "An account starts at −6. A deposit of nine takes it to three. A mistaken charge of five takes it to −2. Reversing that charge means subtracting its signed change, so −2 − (−5) gives three again. Checking the ending balance against the value before the mistaken entry helps distinguish a reversal from a second charge.",
    "question": "Why do −3² and (−3)² differ under conventional precedence?",
    "answer": "The first negates the square of three, giving −9. The second squares the entire signed number, giving nine. Python follows this distinction with the double-star power operator."
  },
  "ma-02": {
    "title": "Combining rates across unequal groups",
    "lesson": "A small class has nine passes out of ten. A larger class has 45 passes out of 90. The pass rates are 90% and 50%. Their simple average is 70%, which weights the two classes equally. For the fraction of all students who passed, combine 54 passes over 100 students. Each student then carries the same weight.",
    "question": "Can averaging the two percentages ever give the overall student rate?",
    "answer": "Yes. Equal class sizes give equal weights. The averages also agree when both rates are identical, even with different class sizes."
  },
  "ma-03": {
    "title": "When an equation becomes an inequality",
    "lesson": "A taxi budget of 26 allows 5 + 3x ≤ 26. Subtracting five and dividing by three gives x ≤ 7. The distance must also be nonnegative. Write the same constraint as 26 − 5 − 3x ≥ 0. After subtracting 21, dividing −3x ≥ −21 by negative three reverses the comparison and again gives x ≤ 7.",
    "question": "Why must the direction reverse?",
    "answer": "On a number line, multiplying by −1 reflects points across zero. Since 2 is less than 7, −2 is greater than −7. Preserving the original direction would make a true statement false."
  },
  "ma-04": {
    "title": "Changing the growth factor",
    "lesson": "A file starts at 12 MB and grows by 50% per cycle. After k cycles its size is 12 × 1.5 raised to the power k, with the exponent applying only to 1.5. To exceed 40 MB compare 1.5 raised to k against 40/12. Three cycles give 40.5 MB while two give 27 MB. Checking the neighboring integers settles the boundary.",
    "question": "If the threshold is exactly 40.5 MB, how many cycles strictly exceed it?",
    "answer": "Three reach equality. A fourth raises the size to 60.75 MB. Strict comparisons need an extra step when the threshold falls exactly on a growth point."
  },
  "ma-05": {
    "title": "Drawing a tariff with a cap",
    "lesson": "Parking costs 5 plus 2 per hour up to a total of 15. Solve 5 + 2x = 15 to locate the corner at five hours. Before then the slope is two. Afterward every additional hour costs zero. From hour four to hour six the bill rises from 13 to 15. The average rate across that interval is one per hour.",
    "question": "Does a slope of one describe either straight segment?",
    "answer": "No. It describes the line joining the interval endpoints. An average over a corner can differ from the rate on both sides."
  },
  "ma-06": {
    "title": "Counting across three lists",
    "lesson": "Three newsletters reach 10, 9 and 8 readers. Pairwise overlaps are 4, 3 and 2, each including the one person on all three lists. Add the list counts to get 27, subtract nine pair overlaps and restore the triple overlap once. The union has 19 readers. The triple reader was counted three times and then removed three times.",
    "question": "If the eligible audience has 25 people, how many received no newsletter?",
    "answer": "Subtract the union size from the audience size. Six people remain, provided all three lists belong to that audience."
  },
  "ma-07": {
    "title": "Selecting a group with one designated role",
    "lesson": "Six volunteers choose a team of three with one leader. Choose the leader first in six ways and two teammates from the other five in ten ways. This gives sixty arrangements. Alternatively choose the three-person group in twenty ways and designate one of its three members as leader. The agreement checks that no order was accidentally assigned to the ordinary members.",
    "question": "How many choices remain if two particular volunteers cannot work together?",
    "answer": "Four possible third members form prohibited teams with that pair. Each team has three possible leaders, so remove twelve arrangements from sixty to leave 48."
  },
  "ma-08": {
    "title": "Choosing under uncertain usage",
    "lesson": "Suppose usage is four units with probability 0.75 and ten with probability 0.25. Plan A costs 24 or 54. Plan B costs 29 or 41. Weight each bill by its probability. A averages 31.5 while B averages 32. A has a slightly lower average, but B has the smaller maximum in these two scenarios. Decide which measure matches the constraint.",
    "question": "Would a hard spending limit of 45 change the choice?",
    "answer": "Yes. Only B stays within the limit in both scenarios. Comparing expected costs alone would hide the possible bill of 54."
  },
  "ma-09": {
    "title": "When changing units changes the nearest neighbor",
    "lesson": "Measure one feature in meters and another in seconds. From the origin, A = (2, 0) and B = (0, 3) have raw distances two and three. Express the first feature in centimeters and A becomes (200, 0). A purely numerical comparison now selects B. Choose meaningful reference scales before combining quantities with unrelated units.",
    "question": "How can scaling keep the choice stable?",
    "answer": "Divide each coordinate by a reference amount expressed in the same units. Dividing two meters by one meter gives the same value as dividing 200 centimeters by 100 centimeters."
  },
  "ma-10": {
    "title": "Separating similarity from magnitude",
    "lesson": "A query vector (1, 0) is compared with candidates (2, 0) and (3, 4). Their dot products are two and three, favoring the second. Divide each dot product by both lengths. The cosine scores become one and 0.6, favoring the first. The rankings differ because only the first candidate points exactly along the query direction.",
    "question": "When might a plain dot product be useful?",
    "answer": "If magnitude encodes a meaningful amount, such as the strength of an applied force, normalizing discards that information. Choose the score according to what a larger input should mean."
  },
  "ma-11": {
    "title": "A rectangular matrix as a receipt calculator",
    "lesson": "Suppose two products cost 5 and 3 and weigh 2 and 4 units. With an input of two and three products, a price row (5, 3) gives 19 and a weight row (2, 4) gives 16. A third row (1, 1) gives the item count five. Three outputs can share the same two inputs even though their units differ.",
    "question": "How would a fixed delivery charge change the calculation?",
    "answer": "Add the fee to the price output only. A separate offset vector such as (6, 0, 0) raises the bill to 25 while leaving weight and count unchanged."
  },
  "ma-12": {
    "title": "Choosing which product to compute first",
    "lesson": "Suppose A is 100 by 2, B is 2 by 100 and C is 100 by 1. Forming AB uses 20,000 scalar multiplications with the usual row-by-column method. Multiplying the result by C adds 10,000. Forming BC first takes 200 and multiplying A by that result takes another 200. Associativity preserves the mathematical answer while changing the work.",
    "question": "Can you swap A and B for the same reason?",
    "answer": "No. Regrouping leaves the order fixed. Swapping them changes which coordinates interact and even changes the intermediate shape from 100 by 100 to 2 by 2."
  },
  "ma-13": {
    "title": "An inverse that amplifies measurement noise",
    "lesson": "Consider a transformation that leaves x unchanged and multiplies y by 0.001. The determinant is 0.001 and the rank is two. Recovering y requires multiplying the measured second coordinate by 1,000. A measurement error of 0.002 becomes an error of two in the recovered value. An inverse can exist and still be sensitive to errors in certain directions.",
    "question": "Is a small determinant alone proof of poor relative conditioning?",
    "answer": "No. Scaling both axes equally by 0.001 gives an even smaller determinant but treats every direction equally. Compare the largest and smallest stretch factors."
  },
  "ma-14": {
    "title": "Recognizing redundant measurements",
    "lesson": "A receipt says two teas and a cake cost 11. A second says four teas and two cakes cost 22. Subtract twice the first equation from the second and every term vanishes. The second measurement adds no information. For any tea price t, the cake price 11 − 2t fits both equations. Nonnegative prices restrict t to the interval from zero to 5.5.",
    "question": "What extra measurement would resolve the prices?",
    "answer": "A different ratio of quantities works. One tea and one cake for seven provides an independent equation and fixes the prices at four and three."
  },
  "ma-15": {
    "title": "Long-run behavior of a two-state process",
    "lesson": "Suppose 80% of users in either of two states stay there each step and 20% switch. Starting from counts (100, 0), expected counts become (80, 20), then (68, 32). The sum stays 100. The difference falls from 100 to 60 to 36. The equal component has eigenvalue one while the imbalance along (1, −1) has eigenvalue 0.6.",
    "question": "What split do the expected counts approach?",
    "answer": "Repeated powers of 0.6 approach zero, so the difference vanishes while the total remains 100. The limiting expected split is (50, 50)."
  },
  "ma-16": {
    "title": "Projecting onto a finite segment",
    "lesson": "A segment runs from (1, 1) to (3, 1). Its direction is (2, 0). For target (5, 4), subtract the first endpoint to obtain (4, 3). The line projection coefficient is 8/4 = 2, placing the foot beyond the segment. Restrict the coefficient to the interval from zero to one. The closest allowed point is the second endpoint (3, 1).",
    "question": "What distance remains after enforcing the segment boundary?",
    "answer": "The displacement is (2, 3). Its length is √13, slightly larger than the distance of three to the unrestricted horizontal line."
  },
  "ma-17": {
    "title": "Drawing without replacement",
    "lesson": "A bag contains three blue and two red tokens. Draw two without replacing the first. To find the probability of at least one red, first count two blues. The first blue has chance 3/5. Given that result, only two blues remain among four tokens. Multiply 3/5 by 2/4 to get 3/10. The complement gives 7/10.",
    "question": "What if the first token is replaced?",
    "answer": "The second blue probability stays 3/5. The complement becomes 1 − 9/25 = 16/25. Replacement changes the second draw even though the first draw is identical."
  },
  "ma-18": {
    "title": "Checking independence from a table",
    "lesson": "Of 100 visits, 30 are returning and 20 convert. Under independence, the probability of converting among returning visitors equals the overall 20%. The expected count is 30 × 0.20 = 6 returning buyers. The sample need not match that expectation exactly. The observed twelve give a conditional rate twice the overall rate. This identifies an association in the observed table. It does not identify which visitor characteristics produced the difference.",
    "question": "Would doubling every count change the observed rates?",
    "answer": "No. Every numerator and denominator doubles together. Independent additional observations could improve precision, while duplicating the original records provides no new evidence."
  },
  "ma-19": {
    "title": "Updating an alert after a second check",
    "lesson": "After one alert the expected numbers of damaged and intact boxes are 18 and 99. Suppose another detector has the same rates and its result is independent of the first given the actual condition. It flags an expected 16.2 damaged boxes and 4.95 intact ones among these. The expected share of true cases among double alerts becomes 16.2/21.15, about 76.6%.",
    "question": "Would running identical deterministic software twice give this improvement?",
    "answer": "No. The same input produces the same result, so the second run contributes no independent evidence. Check the dependence assumption before updating again."
  },
  "ma-20": {
    "title": "A decision with a rare expensive outcome",
    "lesson": "A delivery option costs 3 every time. An alternative costs 1 plus a penalty of 30 with probability 0.05. The alternative has expected cost 1 + 0.05 × 30 = 2.5. It saves half a unit on average but can cost 31 on an individual delivery. A strict spending limit may therefore favor the fixed fee.",
    "question": "At what penalty probability would the two expected costs match?",
    "answer": "Solve 1 + 30p = 3. The threshold is 2/30, about 6.67%. Above it the fixed fee has the lower expected cost."
  },
  "ma-21": {
    "title": "Converting minutes to seconds",
    "lesson": "The waits 1, 5 and 9 minutes become 60, 300 and 540 seconds. The deviations are now −240, zero and 240. Each square grows by 60², so the variance becomes (32/3) × 3600 = 38,400 seconds squared. The standard deviation grows by just 60, to approximately 195.96 seconds. Tracking units helps catch a missing square root.",
    "question": "Does dividing the variance by sixty convert seconds squared to minutes squared?",
    "answer": "Divide by 3,600 instead. Divide a standard deviation expressed in seconds by sixty to express it in minutes."
  },
  "ma-22": {
    "title": "Counting at least two successes",
    "lesson": "For four independent trials with success probability one quarter, zero successes has probability 81/256. Exactly one has four possible positions, each with probability 27/256. Subtract both cases from one. The result for at least two is (256 − 81 − 108)/256 = 67/256. The extra thirteen parts beyond exactly two account for three and four successes.",
    "question": "Can you verify the remaining thirteen parts directly?",
    "answer": "Exactly three successes have four positions for the failure and contribute 12/256. All four succeed with probability 1/256. Their sum is 13/256."
  },
  "ma-23": {
    "title": "Planning for a margin of error",
    "lesson": "Suppose independent observations come from a normal population with known standard deviation twelve. A two-sided 95% interval for the mean has approximate half-width 1.96 × 12/√n. For a half-width of at most three, require √n ≥ 7.84. Squaring gives 61.4656, so plan for 62 observations. Rounding down would miss the precision requirement.",
    "question": "If the spread must be estimated from a small sample, is 1.96 always appropriate?",
    "answer": "No. For an independent normal sample with unknown variance, the usual interval uses the sample standard deviation and a Student t critical value with n − 1 degrees of freedom."
  },
  "ma-24": {
    "title": "Explaining the result to a stakeholder",
    "lesson": "Moving from 40% conversion to 50% gives a ten percentage point gain. Relative to the starting rate that is 10/40 = 25%. Applying the observed difference to 1,000 similar visitors gives an estimate of 100 extra conversions. Scaling the approximate interval gives roughly three to 197 extra expected conversions per thousand. This describes uncertainty in the effect, not a prediction interval for the next thousand visitors.",
    "question": "How should a report describe a 95% confidence procedure?",
    "answer": "Under its assumptions, intervals built this way over repeated samples cover the fixed underlying effect about 95% of the time. A particular realized interval either covers it or misses it."
  },
  "ma-25": {
    "title": "A gap that cannot be filled",
    "lesson": "Consider the function x divided by its absolute value for nonzero x. Every positive input gives one. Every negative input gives −1. Both one-sided limits exist, yet they disagree. No choice of a value at zero can make this function continuous there. Compare this with a removable gap, where both sides approach the same number.",
    "question": "Why might a numerical limit checker miss this problem?",
    "answer": "Sampling only positive steps would always report one. Test both signs and use the formula to check whether each side approaches the same value."
  },
  "ma-26": {
    "title": "A corner with no single tangent slope",
    "lesson": "For f(x) equal to the absolute value of x, the slope from zero to a positive h is one. For a negative h it is −1. The two limits disagree, so the derivative at zero does not exist even though the graph is continuous there. A centered difference gives zero because the sampled heights on both sides match.",
    "question": "Can a centered estimate of zero prove a horizontal tangent?",
    "answer": "No. Check the one-sided slopes or establish differentiability first. At this corner the symmetric calculation hides the disagreement."
  },
  "ma-27": {
    "title": "Differentiating a ratio",
    "lesson": "Suppose a total cost x² + 4 is shared over x positive units. The average cost is x + 4/x. Differentiate each term to obtain 1 − 4/x². This is negative at one, zero at two and positive at three. The derivative changes from negative to positive at two, so the average falls and then rises. The fixed charge is spread across more units as x grows.",
    "question": "Can you recover the same derivative using the quotient rule?",
    "answer": "The numerator becomes 2x × x − (x² + 4). Divide it by x² to get (x² − 4)/x², which simplifies to the same answer."
  },
  "ma-28": {
    "title": "When the rate reverses",
    "lesson": "A pump fills a tank at three liters per minute for four minutes, then drains it at two liters per minute for three minutes. The signed areas are twelve and −6 liters. Net change is six liters, while eighteen liters passed through the pump in either direction. Splitting at the sign change prevents cancellation when total movement is the quantity of interest.",
    "question": "What is the average signed rate across the whole operation?",
    "answer": "Divide the six-liter net increase by seven minutes to get 6/7 liter per minute. Weight each rate by duration before averaging."
  },
  "ma-29": {
    "title": "A stationary point that is neither peak nor valley",
    "lesson": "For f(x, y) = x² − y², the gradient is (2x, −2y). It vanishes at the origin. Move a small distance h along the horizontal axis and the value becomes h², above zero. Move the same distance along the vertical axis and it becomes −h², below zero. This is a saddle point. First derivatives alone cannot classify it as a minimum.",
    "question": "What would ordinary gradient descent do if started exactly at this point?",
    "answer": "With exact arithmetic and no other update terms it stays there. A zero update can indicate a stationary point other than a minimum."
  },
  "ma-30": {
    "title": "Changing the scale of a loss",
    "lesson": "Multiply the original loss by ten. The minimum stays at three, but the derivative becomes 20(w − 3). Reusing a rate of 0.25 gives an error multiplier of 1 − 20 × 0.25 = −4. Every step now quadruples the distance to the target. Dividing the rate by ten restores the earlier update. This matters when switching from an average loss to a sum.",
    "question": "If a sum contains 100 terms, how can you reproduce a mean-loss update?",
    "answer": "Use one hundredth of the mean-loss learning rate for the summed gradient, assuming the same data and plain gradient descent without additional terms."
  },
  "ma-31": {
    "title": "One unusual observation can move the fit",
    "lesson": "Suppose the observations are 1, 2 and 30. A constant model must predict the same number for all three. Squared loss is minimized at their mean of eleven. The squared errors are 100, 81 and 361. At a constant of two the errors are 1, 0 and 784. The larger total at two shows how much the distant value influences the fit. With absolute errors the totals are 38 at eleven and 29 at two.",
    "question": "Should you automatically remove the observation of thirty?",
    "answer": "No. Check for recording mistakes and whether the case belongs to the intended population. Choose the loss according to how the application values large errors."
  },
  "ma-32": {
    "title": "Testing a model on a shifted input range",
    "lesson": "Suppose a real measurement at x = 4 is 12. The exact training line predicts 14, giving a signed error of two and squared error of four. The ten-step model predicts about 13.9863, slightly closer on this particular point. A lower training loss and a better test score need not move together. One observation provides very little evidence about future performance.",
    "question": "How would you choose the number of steps without using the final test set?",
    "answer": "Compare candidates on separate validation data or use cross-validation within the training data. Keep a final test split untouched until the choice is fixed."
  }
});
