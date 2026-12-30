TechHub.labs.gpucalc = function gpucalc() {
  function renderGpuRoofline(stage) {
    stage.innerHTML = `
      <h1 style="margin-bottom:6px;">🧮 GPU & LLM Roofline Studio (Modular Handbook)</h1>
      <p style="color:var(--muted); margin-bottom:16px;">Model VRAM, KV-Cache, Quantization & watch your workload's live dot move across the hardware <strong>Roofline Plot</strong> (Memory-Bandwidth-Bound vs Compute-Bound).</p>
      <div class="card">
        <div class="calc-grid">
          <div><label style="font-size:0.81rem; font-weight:700;">Model Size: <span id="v-p">8B</span></label><input type="range" id="in-p" min="1" max="70" value="8" style="width:100%;" /></div>
          <div><label style="font-size:0.81rem; font-weight:700;">Quantization</label>
            <select id="in-q" style="width:100%; margin-top:4px;">
              <option value="2.0">FP16 / BF16 (2 B/param)</option>
              <option value="1.0">FP8 / INT8 (1 B/param)</option>
              <option value="0.55" selected>INT4 AWQ / GGUF (0.55 B/param)</option>
            </select>
          </div>
          <div><label style="font-size:0.81rem; font-weight:700;">Batch Size (Concurrent Users): <span id="v-b">8</span></label><input type="range" id="in-b" min="1" max="256" value="8" style="width:100%;" /></div>
          <div><label style="font-size:0.81rem; font-weight:700;">Target GPU (VRAM / BW / Peak TF)</label>
            <select id="in-g" style="width:100%; margin-top:4px;">
              <option value="24,300,121" selected>NVIDIA L4 (24 GB · 300 GB/s · 121 TF)</option>
              <option value="24,1008,330">RTX 4090 (24 GB · 1008 GB/s · 330 TF)</option>
              <option value="48,864,362">NVIDIA L40S (48 GB · 864 GB/s · 362 TF)</option>
              <option value="80,3350,989">NVIDIA H100 SXM (80 GB · 3350 GB/s · 989 TF)</option>
            </select>
          </div>
        </div>
        <div class="dts-stage" style="padding:12px;"><svg id="rf-svg" class="dts-svg" viewBox="0 0 820 230"></svg></div>
        <div class="metric-grid" id="llm-out"></div>
        <div id="llm-note" style="margin-top:14px; padding:12px 14px; border-radius:10px; font-size:0.89rem;"></div>
      </div>
    `;
    function calc() {
      const P = Number(document.getElementById("in-p").value);
      const bytes = Number(document.getElementById("in-q").value);
      const batch = Number(document.getElementById("in-b").value);
      const [vram, bw, peakTf] = document.getElementById("in-g").value.split(",").map(Number);
      document.getElementById("v-p").textContent = `${P}B`;
      document.getElementById("v-b").textContent = batch;

      const weightGb = P * bytes;
      const kvGb = batch * (P * 0.03);
      const totalGb = weightGb + kvGb + 1.2;
      const gpus = Math.ceil(totalGb / (vram * 0.9));
      const ridge = (peakTf * 1000) / bw; // FLOPs / Byte
      // Decode arithmetic intensity scales linearly with batch & inversely with bytes/param
      const intensity = (2 * batch) / bytes;
      const attainedTf = Math.min(peakTf, (bw * intensity) / 1000);
      const isMemBound = intensity < ridge;
      const tokPerSecUser = Math.max(4, Math.round((bw * 0.65 * gpus) / Math.max(0.5, weightGb) / Math.pow(batch, 0.35)));

      // Draw Log-Scale SVG Roofline Plot
      const xMap = val => 70 + (Math.log10(Math.max(0.5, Math.min(2000, val))) - Math.log10(0.5)) / (Math.log10(2000) - Math.log10(0.5)) * 710;
      const yMinLog = Math.log10(0.1), yMaxLog = Math.log10(1500);
      const yMap = tf => 195 - ((Math.log10(Math.max(0.1, Math.min(1500, tf))) - yMinLog) / (yMaxLog - yMinLog)) * 162;
      const rx = xMap(ridge), ry = yMap(peakTf), px = xMap(intensity), py = yMap(attainedTf);

      document.getElementById("rf-svg").innerHTML = `
        <line x1="70" y1="195" x2="785" y2="195" stroke="#334155" stroke-width="1.5"/>
        <line x1="70" y1="22" x2="70" y2="195" stroke="#334155" stroke-width="1.5"/>
        <path d="M 70 ${yMap((bw*0.5)/1000)} L ${rx} ${ry} L 785 ${ry}" fill="none" stroke="#60a5fa" stroke-width="3"/>
        <line x1="${rx}" y1="${ry}" x2="${rx}" y2="195" stroke="#94a3b8" stroke-dasharray="4 4"/>
        <text x="${rx}" y="213" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="JetBrains Mono">Ridge I* = ${Math.round(ridge)} FLOP/B</text>
        <text x="775" y="${ry - 8}" text-anchor="end" fill="#60a5fa" font-size="10.5" font-weight="700">Compute Roof (${peakTf} TFLOPs)</text>
        <text x="82" y="38" fill="#cbd5e1" font-size="10.5" font-weight="700">Performance (TFLOPs/s)</text>
        <text x="430" y="226" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Arithmetic Intensity (FLOPs / Byte — log scale)</text>
        <circle cx="${px}" cy="${py}" r="11" fill="${isMemBound ? 'rgba(251,191,36,0.28)' : 'rgba(52,211,153,0.28)'}"/>
        <circle cx="${px}" cy="${py}" r="5.5" fill="${isMemBound ? '#fbbf24' : '#34d399'}" stroke="#fff" stroke-width="2"/>
        <text x="${Math.min(680, px + 14)}" y="${Math.max(36, py - 8)}" fill="${isMemBound ? '#fbbf24' : '#34d399'}" font-size="11" font-weight="700">You: I=${intensity.toFixed(1)} (${isMemBound ? 'Memory-Bound' : 'Compute-Bound'})</text>
      `;

      document.getElementById("llm-out").innerHTML = `
        <div class="metric-tile"><small>Weights VRAM</small><strong>${weightGb.toFixed(1)} GB</strong></div>
        <div class="metric-tile"><small>Est. KV-Cache</small><strong>${kvGb.toFixed(1)} GB</strong></div>
        <div class="metric-tile"><small>Total VRAM</small><strong>${totalGb.toFixed(1)} GB</strong></div>
        <div class="metric-tile"><small>GPUs Needed</small><strong>${gpus}× GPU</strong></div>
        <div class="metric-tile"><small>Est. Decode/User</small><strong>~${tokPerSecUser} tok/s</strong></div>
        <div class="metric-tile"><small>Roofline Regime</small><strong style="font-size:1.05rem; color:${isMemBound?'var(--warn)':'var(--ok)'};">${isMemBound?'Memory-Bound':'Compute-Bound'}</strong></div>
      `;
      const note = document.getElementById("llm-note");
      note.style.background = isMemBound ? "var(--warn-soft)" : "var(--ok-soft)";
      note.innerHTML = isMemBound
        ? `<strong>⚡ Memory-Bandwidth-Bound (I = ${intensity.toFixed(1)} < Ridge ${Math.round(ridge)}):</strong> Increase batch size via <strong>vLLM Continuous Batching</strong> or quantize weights (INT4/FP8) to move right along the Roofline!`
        : `<strong>✅ Compute-Bound (I = ${intensity.toFixed(1)} ≥ Ridge ${Math.round(ridge)}):</strong> Tensor Cores are saturated! Optimize via FP8/BF16 Tensor Cores, FlashAttention, or Tensor Parallelism (${gpus}× GPUs).`;
    }
    ["in-p","in-q","in-b","in-g"].forEach(id => document.getElementById(id).oninput = calc);
    calc();
  }

  return { render: renderGpuRoofline };
};
