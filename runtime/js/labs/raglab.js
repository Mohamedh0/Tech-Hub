TechHub.labs.raglab = function raglab({ esc }) {
  function render(stage) {
    stage.innerHTML = `
      <section class="fusion">
        <h2>1. Start with a question</h2>
        <p class="query">“I saw error E42 after paying twice. How can I get my money back?”</p>
        <p>These two example lists are already ranked. Keyword search (BM25) rewards matching terms like E42. Vector search looks for similar meaning, such as “money back” and “refund”. This lab combines the lists. It does not run a search engine.</p>
        <div class="pair">
          <div><label for="r-bm">Keyword results · best first</label>
          <input id="r-bm" value="Error-code glossary, Refund policy, Payment log" /></div>
          <div><label for="r-vc">Meaning results · best first</label>
          <input id="r-vc" value="Refund policy, Duplicate charges, Billing FAQ" /></div>
        </div>
        <p>Separate titles with commas. Use the same title in both lists for the same page. Repeats within one list count only once.</p>
        <h2>2. Combine the ranks</h2>
        <p>Reciprocal rank fusion (RRF) gives a page <strong>1 / (k + rank)</strong> for each list it appears in. Ranks start at 1. A missing page gets zero from that list. Add both contributions and sort from highest to lowest.</p>
        <label for="r-k">Ranking constant k <output id="k-value"></output></label>
        <input id="r-k" type="range" min="0" max="100" step="1" value="60"/>
        <p>Lower k rewards first place more strongly. Larger k narrows the gap between nearby ranks. Scores are relative, not probabilities.</p>
        <h2>3. Inspect the combined results</h2>
        <p>Blue shows keyword points and green shows meaning points. Bars are relative to the top score. Ties retain input order.</p>
        <div id="r-out" aria-live="polite"></div>
        <details><summary>Try a change</summary><p>Remove Refund policy from the keyword list. It loses one contribution and now ties the glossary. Add it back and set k to zero. Its two contributions become 1/2 and 1, for a total of 1.5. Reset restores the example.</p></details>
      </section>`;
    const get = (id) => stage.querySelector('#' + id);
    const list = (id) => [
      ...new Set(
        get(id)
          .value.split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    ];
    function run() {
      const k = Number(get('r-k').value);
      get('k-value').textContent = ' = ' + k;
      const scores = new Map();
      [list('r-bm'), list('r-vc')].forEach((names, source) =>
        names.forEach((name, i) => {
          if (!scores.has(name)) scores.set(name, { name, rank: [0, 0], parts: [0, 0], total: 0 });
          const item = scores.get(name);
          item.rank[source] = i + 1;
          item.parts[source] = 1 / (k + i + 1);
          item.total += item.parts[source];
        }),
      );
      const rows = [...scores.values()].sort((a, b) => b.total - a.total);
      const term = (r) => (r ? '1 / (' + k + ' + ' + r + ')' : '0');
      get('r-out').innerHTML = rows.length
        ? rows
            .map(
              ({ name, rank, parts, total }, i) =>
                `<article class="result">
          <strong>#${i + 1} · ${esc(name)}</strong>
          <div class="bars" aria-hidden="true">${parts.map((p) => '<i style="width:' + (100 * p) / rows[0].total + '%"></i>').join('')}</div>
          <div class="pair">${rank.map((rank, j) => '<span>' + (j ? 'Meaning' : 'Keyword') + (rank ? ' #' + rank + ' → ' + parts[j].toFixed(5) : ' absent → 0') + '</span>').join('')}</div>
          <code>${term(rank[0])} + ${term(rank[1])} ≈ ${total.toFixed(5)}</code>
        </article>`,
            )
            .join('')
        : '<p>Enter a page title in either list to begin.</p>';
    }
    stage.querySelectorAll('input').forEach((input) => input.addEventListener('input', run));
    run();
  }
  return { render };
};
