(()=>{
  const {register,seq,sum,avg,fmt,plot,table,bars}=VisualLessons;
  register("da-01",
    "What does one row represent?",
    "Order 007 contains two products. The warehouse export repeats the order ID on two lines, while the payment export records one payment. Grouping by order before calculating average order value prevents large baskets from receiving extra weight. Compare the sum of line amounts with the payment total as a reconciliation check.",
    "A unique line number can repeat across orders. Verify the pair of order ID and line number before dropping any records.",
    [["Lines imported",1,5,2]],
    "Load exactly three distinct orders from four lines.",
    n=>{
      const rows=[['007',1,12],['007',2,5],['008',1,9],['009',1,4],['009',2,7]].slice(0,n),k=new Set(rows.map(r=>r[0])).size,t=sum(rows.map(r=>r[2]));
      return [table(['Order','Line','Amount'],rows,n-1),{Orders:k,Revenue:t,'Mean per order':t/k},n+' lines describe '+k+' orders. Dividing by lines would give '+fmt(t/n)+' per line.',n===4];
    });

  register("da-02",
    "Missing is not zero",
    "Consider three replies to a customer survey on a 0–10 scale, scoring 0, 6 and 9. Their mean is 5. If two people skip the question, reporting a mean of 3 assumes both would have given the lowest rating. Show the response count alongside any estimate.",
    "Removing missing observations can also bias estimates if dissatisfied customers respond less often. Compare response rates across customer groups.",
    [["Skipped replies",0,7,1]],
    "Make the zero-filled average equal to 3.",
    n=>[bars(['Observed mean','Fill with zero'],[5,15/(3+n)],5),{'Replies':3,'Invited':3+n,'Response %':300/(3+n)},'The numerator stays at 15. Filling blanks increases the denominator from 3 to '+(3+n)+'.',n===2]);

  register("da-03",
    "How a return changes revenue",
    "A customer buys three books at 12 each, then returns one. The return has negative quantity and the original price. A second order for 20 is still pending. Filtering for settled transactions before multiplying yields 36 − 12 = 24. Keep returns in a separate column when a reader needs to see gross and net sales together.",
    "If refunds are already negative amounts, reversing the sign a second time turns refunds into income.",
    [["Books sold",1,6,3],["Books returned",0,3,1]],
    "Find a valid sale with net revenue of 48 and at least one return.",
    (q,r)=>[table(['Event','Units','Price','Settled'],[['Sale',q,12,q*12],['Return',-r,12,-12*r],['Pending',1,20,0]],1),{Gross:q*12,Refund:r*12,Net:(q-r)*12},r>q?'Check the source. Returns exceed sales for this order.':'Pending sales contribute zero until settlement. Net = ('+q+' − '+r+') × 12.',q-r===4&&r>0]);

  register("da-04",
    "How much can one delay move the mean?",
    "Four orders arrive in 8, 9, 10 and 11 minutes. A fifth order takes 102 minutes. The sum increases to 140, so the mean becomes 28. The third sorted observation is still 10. A dispatcher estimating workload may care about the mean while a shopper asking about a typical order may prefer the median.",
    "Check whether a long delay is real before excluding it. A delivery outage can be the most useful observation in the dataset.",
    [["Last delivery (min)",12,152,102]],
    "Move the mean to twice the median.",
    n=>[bars(['A','B','C','D','E'],[8,9,10,11,n]),{'Mean (min)':(38+n)/5,Median:10,Range:n-8},'Each extra minute on E raises the mean by 0.2 minutes. The middle observation stays at 10.',n===62]);

  register("da-05",
    "Whose average counts?",
    "Store A has two orders totaling 30. Store B averages 90 per order. With one B order, all three orders together average 40. With two B orders, the stores have equal weight and the simple average of store means becomes valid. Decide whether the report describes the typical store or the typical order.",
    "Averages of averages require the original counts. Keep both sum and size when exporting grouped data.",
    [["Orders at B",1,10,1]],
    "Make both averaging methods agree.",
    n=>[bars(['Store A','Store B','All orders'],[15,90,(30+90*n)/(2+n)],90),{'Equal stores':52.5,'Equal orders':(30+90*n)/(2+n)},'Store B contributes '+n+' of '+(2+n)+' orders. The store-level calculation always gives B half the weight.',n===2]);

  register("da-06",
    "Audit a join",
    "An order for 20 belongs to customer A. If the customer table has two rows for A, a join creates two copies worth 40. A second order for 7 has no matching customer. Keeping this row preserves the original population, but only a unique lookup prevents inflation.",
    "A historical customer table may intentionally contain multiple versions. Join using the version valid on the order date instead of arbitrarily keeping the last row.",
    [["Matches for A",0,4,2]],
    "Preserve revenue of 27 and match exactly one customer for A.",
    n=>{
      const rows=seq(Math.max(1,n),i=>['A',n?'Match '+(i+1):'Unknown',20]).concat([['X','Unknown',7]]);
      return [table(['Order owner','Lookup','Amount'],rows),{'Before':27,'After':sum(rows.map(row=>row[2])),'Extra rows':rows.length-2},n===0?'A left join retains unmatched rows. Revenue alone cannot confirm lookup coverage.':n===1?'One match keeps the original amount. X remains unmatched.':'The same order has been copied '+n+' times.',n===1];
    });

  register("da-07",
    "Smooth a spike without using tomorrow",
    "Daily orders jump from 6 to 24 on day four. A trailing three-day window at that point averages 4, 6 and 24. The spike also affects the following two estimates before leaving the window. Longer windows reduce short-lived variation but delay the response to a real shift.",
    "A missing day may mean a closed store or a failed export. Check the calendar before replacing missing days with zero.",
    [["Window (days)",1,5,2]],
    "Choose the shortest window that brings the day-four average below 12.",
    n=>{
     const x=[5,4,6,24,7,8,6,5],a=x.map((_,i)=>i+1<n?null:avg(x.slice(i+1-n,i+1)));
     return [plot(seq(8,i=>i+1),[['Orders per day',x],['Trailing mean',a]],3),{'Day 4 mean':a[3]??'No full window','First estimate':'Day '+n},'A full window needs '+n+' observations. The first '+(n-1)+' days have insufficient history.',n===3];
    });

  register("da-08",
    "Compare rates on a common scale",
    "A receives 20 visits and makes 8 sales. B makes 12 sales. If B receives 60 visits its conversion rate is 20%, half of A’s 40%. The gap is 20 percentage points. Relative to B, A’s rate is 100% higher. Name the denominator whenever you describe a relative change.",
    "Visitor intent, traffic source and repeated visits can differ. A comparison of two stores cannot tell you what would happen if one copied the other.",
    [["Visitors at B",15,90,60]],
    "Find the visit count that gives both stores the same rate.",
    n=>[bars(['A · 8 sales','B · 12 sales'],[40,1200/n],100),{'A (%)':40,'B (%)':1200/n,'Gap (points)':40-1200/n},'Both bars use a 0–100% scale. B needs '+n+' visits for 12 sales in this scenario.',n===30]);
})();
