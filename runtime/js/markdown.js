// Technical Markdown & Code Highlighting Engine
window.TechMD = (() => {
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightCode(raw, lang) {
    let s = esc(raw);
    const l = (lang || "").toLowerCase();
    if (l === "text" || l === "code" || l === "bash") return s;
    const stash = [];
    const hold = (cls, m) => { const k = `@@H${stash.length}@@`; stash.push(`<span class="${cls}">${m}</span>`); return k; };
    // Stash strings first so URLs ("https://...") and # inside strings are not treated as comments
    s = s.replace(/(&quot;(?:\\.|[^&\n]|&(?!quot;))*?&quot;|&#39;(?:\\.|[^&\n]|&(?!#39;))*?&#39;)/g, m => hold("tok-str", m));
    // Language-aware comments (don't treat C/C++ #include or CLI --flags as comments)
    const isCStyle = ["c", "cpp", "c++", "js", "javascript", "ts", "typescript", "java", "go", "rust", "cuda"].includes(l);
    const isSql = l === "sql" || l === "postgresql" || l === "postgres";
    if (isCStyle) {
      s = s.replace(/(\/\/[^\n]*)/g, m => hold("tok-com", m));
    } else if (isSql) {
      s = s.replace(/(--[^\n]*)/g, m => hold("tok-com", m));
    } else {
      s = s.replace(/(#[^\n]*|\/\/[^\n]*)/g, m => hold("tok-com", m));
    }
    s = s.replace(/\b(def|class|return|import|from|as|if|elif|else|for|while|in|with|async|await|try|except|finally|yield|True|False|None|nonlocal|const|let|var|function|export|new|SELECT|FROM|WHERE|JOIN|INNER|LEFT|ON|GROUP|BY|ORDER|DESC|ASC|LIMIT|OFFSET|CREATE|INDEX|TABLE|WITH|RECURSIVE|UNION|ALL|OVER|PARTITION|ROWS|BETWEEN|PRECEDING|CURRENT|ROW|BEGIN|COMMIT|UPDATE|SET|EXPLAIN|ANALYZE|BUFFERS|INCLUDE|AND|OR|NOT|IN|int|float|void|auto|include|std|fn|struct|alias)\b/g, '<span class="tok-kw">$1</span>');
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    s = s.replace(/@@H(\d+)@@/g, (_, i) => stash[Number(i)]);
    return s;
  }

  function inlineFmt(s) {
    const stash = [];
    const hold = html => { const k = `@@I${stash.length}@@`; stash.push(html); return k; };
    let out = esc(s);
    // Stash inline code spans first so * and ** inside code are never formatted
    out = out.replace(/`([^`]+)`/g, (_, code) => hold(`<code class="inline">${code}</code>`));
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label, url) => hold(`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`));
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    out = out.replace(/@@I(\d+)@@/g, (_, i) => stash[Number(i)]);
    return out;
  }

  // Pipes in code spans and escaped pipes are cell content.
  function tableCells(line) {
    const cells = [''];
    let code = false;
    for (let i = 1; i < line.length - 1; i++) {
      const ch = line[i];
      if (ch === '\\' && line[i+1] === '|') {
        cells[cells.length-1] += '|';
        i++;
      } else if (ch === '|' && !code) cells.push('');
      else {
        if (ch === '`') code = !code;
        cells[cells.length-1] += ch;
      }
    }
    return cells.map(cell => cell.trim());
  }

  function render(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    let html = "", inCode = false, codeLang = "", codeBuf = [], inList = false, listTag = "ul", inTable = false, tableRows = [];
    let inCallout = false, calloutType = "note", calloutLines = [];
    let inQuote = false, quoteLines = [];
    let inQa = false, qaQ = "", qaLines = [];
    const toc = [];

    const flushList = () => { if (inList) { html += `</${listTag}>`; inList = false; } };
    const flushQuote = () => {
      if (!inQuote) return;
      html += `<blockquote>${quoteLines.map(l => `<p>${inlineFmt(l)}</p>`).join("")}</blockquote>`;
      inQuote = false; quoteLines = [];
    };
    const flushCallout = () => {
      if (!inCallout) return;
      const icons = { note: "💡 Mental Model & Intuition", tip: "✅ Senior Engineering Tip", warn: "⚠️ Production Watch-Out" };
      html += `<div class="callout ${calloutType}"><div class="callout-title">${icons[calloutType] || "💡 Note"}</div>${calloutLines.map(l => `<p>${inlineFmt(l)}</p>`).join("")}</div>`;
      inCallout = false; calloutLines = [];
    };
    const flushCode = () => {
      if (!inCode) return;
      const raw = codeBuf.join("\n");
      if (codeLang.toLowerCase() === "mermaid") {
        html += `<div class="mermaid-box"><div class="mermaid">${esc(raw)}</div></div>`;
      } else {
        const id = "cb_" + Math.random().toString(36).slice(2, 8);
        html += `<div class="code-wrap"><div class="code-head"><span>${esc(codeLang)}</span><button class="copy-code" data-copy="${id}">📋 Copy</button></div><pre id="${id}" data-raw="${encodeURIComponent(raw)}">${highlightCode(raw, codeLang)}</pre></div>`;
      }
      inCode = false; codeBuf = [];
    };
    const flushQa = () => {
      if (!inQa) return;
      html += `<details class="qa-card"><summary><span>❓ ${inlineFmt(qaQ)}</span></summary><div class="qa-body">${qaLines.map(l => `<p>${inlineFmt(l)}</p>`).join("")}</div></details>`;
      inQa = false; qaLines = [];
    };
    const flushTable = () => {
      if (!inTable) return;
      const head = tableRows[0], body = tableRows.slice(2);
      html += `<div class="table-wrap"><table><thead><tr>${head.map(c => `<th>${inlineFmt(c)}</th>`).join("")}</tr></thead><tbody>`;
      body.forEach(r => { html += `<tr>${r.map(c => `<td>${inlineFmt(c)}</td>`).join("")}</tr>`; });
      html += `</tbody></table></div>`;
      inTable = false; tableRows = [];
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        flushList(); flushTable(); flushCallout(); flushQuote();
        if (!inCode) { inCode = true; codeLang = line.trim().slice(3).trim() || "text"; codeBuf = []; }
        else flushCode();
        continue;
      }
      if (inCode) { codeBuf.push(line); continue; }
      if (line.trim() === ":::qa" || line.trim().startsWith(":::qa ")) {
        flushList(); flushTable(); flushCallout(); flushQuote();
        inQa = true; qaQ = line.trim().slice(6).trim(); qaLines = [];
        continue;
      }
      if (inQa) {
        if (line.trim() === ":::") flushQa();
        else if (!qaQ && line.trim()) qaQ = line.trim().replace(/^\*\*Q:\s*|\*\*$/g, "");
        else if (line.trim()) qaLines.push(line.trim());
        continue;
      }
      if (line.startsWith("> ")) {
        flushList(); flushTable();
        const body = line.slice(2).trim();
        const cm = body.match(/^\[!(NOTE|TIP|WARNING)\]$/i);
        if (cm) {
          flushCallout(); flushQuote(); inCallout = true;
          const k = cm[1].toUpperCase();
          calloutType = k === "TIP" ? "tip" : k === "WARNING" ? "warn" : "note";
        } else if (inCallout) calloutLines.push(body);
        else { inQuote = true; quoteLines.push(body); }
        continue;
      } else {
        if (inCallout) flushCallout();
        if (inQuote) flushQuote();
      }

      if (line.trim().startsWith("|") && line.trim().endsWith("|")) { flushList(); inTable = true; tableRows.push(tableCells(line.trim())); continue; }
      else flushTable();
      if (!line.trim()) { flushList(); continue; }
      if (line.trim() === "---") { flushList(); html += "<hr/>"; continue; }

      const hm = line.match(/^(#{1,6})\s+(.*)$/);
      if (hm) {
        flushList();
        const lvl = hm[1].length, text = hm[2].trim();
        const slug = "h_" + text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "_" + i;
        if (lvl === 2 || lvl === 3) toc.push({ lvl, text, slug });
        html += `<h${lvl} id="${slug}">${inlineFmt(text)}</h${lvl}>`;
        continue;
      }
      const ulm = line.match(/^\s*[-*]\s+(.*)$/);
      if (ulm) { if (!inList || listTag !== "ul") { flushList(); html += "<ul>"; inList = true; listTag = "ul"; } html += `<li>${inlineFmt(ulm[1])}</li>`; continue; }
      const olm = line.match(/^\s*\d+\.\s+(.*)$/);
      if (olm) { if (!inList || listTag !== "ol") { flushList(); html += "<ol>"; inList = true; listTag = "ol"; } html += `<li>${inlineFmt(olm[1])}</li>`; continue; }
      flushList(); html += `<p>${inlineFmt(line)}</p>`;
    }
    flushCode(); flushQa(); flushList(); flushTable(); flushCallout(); flushQuote();
    return { html, toc };
  }

  return { esc, highlightCode, inlineFmt, render };
})();
