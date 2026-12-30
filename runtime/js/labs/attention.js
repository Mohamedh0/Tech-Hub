TechHub.labs.attention = function attention() {
  let attnQuery = 7, attnCausal = true, attnTemp = 1.0;
  const ATTN_TOKENS = ["The", "animal", "didn't", "cross", "the", "street", "because", "it", "was", "tired"];
  // Pedagogical Q·K^T raw affinity matrix highlighting coreference ("it" -> "animal", "tired" -> "animal"/"it")
  const ATTN_RAW = [
    [1.8, 0.9, 0.2, 0.1, 0.4, 0.2, 0.1, 0.2, 0.1, 0.1],
    [0.8, 2.4, 0.5, 0.7, 0.2, 0.4, 0.3, 1.4, 0.4, 1.1],
    [0.2, 0.8, 2.1, 1.6, 0.2, 0.3, 0.6, 0.4, 0.5, 0.4],
    [0.1, 1.1, 1.5, 2.2, 0.4, 1.7, 0.5, 0.6, 0.2, 0.3],
    [0.4, 0.2, 0.1, 0.4, 1.8, 1.5, 0.1, 0.1, 0.1, 0.1],
    [0.2, 0.5, 0.3, 1.6, 1.1, 2.5, 0.4, 0.7, 0.2, 0.2],
    [0.2, 0.6, 0.9, 0.9, 0.2, 0.5, 2.0, 1.0, 0.5, 0.9],
    [0.3, 3.2, 0.4, 0.6, 0.2, 1.1, 0.7, 1.9, 0.9, 2.3], // "it" attends strongly to "animal" (and "tired" if unmasked!)
    [0.1, 0.9, 0.6, 0.3, 0.1, 0.3, 0.5, 1.8, 2.0, 1.4],
    [0.1, 2.6, 0.5, 0.4, 0.1, 0.2, 0.8, 2.4, 1.2, 2.1]  // "tired" attends strongly to "animal" & "it"!
  ];

  function renderAttentionLab(stage) {
    const W = 860, startX = 46, gap = 82;

    stage.innerHTML = `
      <h1 style="margin-bottom:6px;">🧠 Interactive Transformer Self-Attention Visualizer</h1>
      <p style="color:var(--muted); margin-bottom:14px;">Click any token to set it as the <strong>Query (Q)</strong>, toggle the <strong>Causal Mask</strong> (Decoder GPT/Llama vs Encoder BERT), and adjust temperature to watch <code>softmax(Q·Kᵀ / √d_k)</code> redistribute live!</p>
      <div class="card" style="display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; padding:13px 16px;">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <button class="btn sm ${attnCausal?"primary":""}" id="at-causal">${attnCausal ? "🔒 Causal Mask ON (Decoder: GPT / Llama)" : "🔓 Bidirectional (Encoder: BERT)"}</button>
          <span style="font-size:0.82rem; font-weight:600;">Softmax Temp: <strong id="at-tv">${attnTemp.toFixed(1)}</strong></span>
          <input type="range" id="at-t" min="0.3" max="2.5" step="0.1" value="${attnTemp}" style="width:120px;" />
        </div>
        <span class="chip purple" id="at-active-chip">Active Query: "${ATTN_TOKENS[attnQuery]}" (pos ${attnQuery})</span>
      </div>

      <div class="dts-stage">
        <svg id="at-svg" class="dts-svg" viewBox="0 0 ${W} 255" xmlns="http://www.w3.org/2000/svg"></svg>
      </div>

      <div class="card">
        <h3 style="margin-bottom:6px;">What This Proves About Transformers</h3>
        <p style="color:var(--ink-2); font-size:0.9rem;">
          Click <strong>"it"</strong> (pos 7): under <strong>Causal Mask ON</strong> (GPT/Llama), <code>"it"</code> cannot see future tokens (<code>was</code>, <code>tired</code> are masked to <code>-∞ → 0%</code>) and resolves its meaning by attending strongly to <strong>"animal"</strong>! Toggle <strong>Bidirectional (BERT)</strong> to see <code>"it"</code> simultaneously attend to both <strong>"animal"</strong> and <strong>"tired"</strong>!
        </p>
      </div>
    `;

    function updateAttention() {
      const rawRow = ATTN_RAW[attnQuery];
      const masked = rawRow.map((v, j) => (attnCausal && j > attnQuery) ? -Infinity : v / attnTemp);
      const maxV = Math.max(...masked.filter(isFinite));
      const exps = masked.map(v => isFinite(v) ? Math.exp(v - maxV) : 0);
      const sumE = exps.reduce((a, b) => a + b, 0) || 1;
      const weights = exps.map(e => e / sumE);
      const qX = startX + attnQuery * gap;

      const causalBtn = document.getElementById("at-causal");
      causalBtn.className = `btn sm ${attnCausal ? "primary" : ""}`;
      causalBtn.textContent = attnCausal ? "🔒 Causal Mask ON (Decoder: GPT / Llama)" : "🔓 Bidirectional (Encoder: BERT)";
      document.getElementById("at-tv").textContent = attnTemp.toFixed(1);
      document.getElementById("at-active-chip").textContent = `Active Query: "${ATTN_TOKENS[attnQuery]}" (pos ${attnQuery})`;

      const svg = document.getElementById("at-svg");
      svg.innerHTML = `
        ${ATTN_TOKENS.map((_tok, j) => {
          const kX = startX + j * gap;
          const w = weights[j];
          if (w <= 0.01) return "";
          const midX = (qX + kX) / 2;
          const arcH = Math.max(36, Math.abs(kX - qX) * 0.34);
          const yTop = 165 - arcH;
          return `<path d="M ${qX} 165 Q ${midX} ${yTop} ${kX} 165" fill="none" stroke="#60a5fa" stroke-opacity="${Math.min(1, 0.15 + w * 1.4)}" stroke-width="${(1.2 + w * 9).toFixed(1)}" />`;
        }).join("")}
        ${ATTN_TOKENS.map((tok, j) => {
          const x = startX + j * gap;
          const isQ = j === attnQuery;
          const isMasked = attnCausal && j > attnQuery;
          const pct = Math.round(weights[j] * 100);
          const fill = isQ ? "#1d4ed8" : (isMasked ? "#0f172a" : `rgba(37,99,235,${(0.12 + weights[j] * 0.78).toFixed(2)})`);
          const stroke = isQ ? "#93c5fd" : (isMasked ? "#1e293b" : "#3b82f6");
          return `
            <g class="dts-node ${isMasked?"skipped":""}" data-tok="${j}" transform="translate(${x - 35}, 168)">
              <rect width="70" height="44" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${isQ?2.5:1.5}" />
              <text x="35" y="20" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">${tok}</text>
              <text x="35" y="36" text-anchor="middle" fill="${isMasked?'#64748b':'#93c5fd'}" font-size="10" font-family="JetBrains Mono">${isMasked ? "-∞" : pct + "%"}</text>
            </g>
          `;
        }).join("")}
      `;
      svg.querySelectorAll("[data-tok]").forEach(g => g.onclick = () => { attnQuery = Number(g.dataset.tok); updateAttention(); });
    }

    document.getElementById("at-causal").onclick = () => { attnCausal = !attnCausal; updateAttention(); };
    document.getElementById("at-t").oninput = e => { attnTemp = Number(e.target.value); updateAttention(); };
    updateAttention();
  }

  return { render: renderAttentionLab };
};
