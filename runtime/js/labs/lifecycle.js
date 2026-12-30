TechHub.labs.lifecycle = function lifecycle({ esc }) {
  let lcStepPos = 0, lcPlaying = false, lcRaf = null, lcTimer = null, lcMode = "miss", lcSpeed = 1;
  const DTS_NODES = [
    { id:"client", x:28,  y:148, w:120, h:56, icon:"💻", title:"Client Browser", sub:"HTTPS / HTTP3" },
    { id:"dns",    x:194, y:32,  w:128, h:54, icon:"📡", title:"DNS / Anycast", sub:"A 104.21.48.9" },
    { id:"cdn",    x:194, y:148, w:128, h:56, icon:"🛡️", title:"CDN & Edge WAF", sub:"TLS 1.3 + DDoS" },
    { id:"lb",     x:368, y:148, w:134, h:56, icon:"⚖️", title:"L7 LB + Limiter", sub:"Token Bucket" },
    { id:"api",    x:548, y:148, w:134, h:56, icon:"⚙️", title:"Stateless API", sub:"AuthN / Service" },
    { id:"redis",  x:730, y:34,  w:138, h:54, icon:"⚡", title:"Redis Cluster", sub:"Cache-Aside" },
    { id:"db",     x:730, y:148, w:138, h:56, icon:"🗄️", title:"PostgreSQL", sub:"Pool + B-Tree" },
    { id:"kafka",  x:730, y:262, w:138, h:54, icon:"📨", title:"Kafka Outbox", sub:"Async Workers" },
    { id:"otel",   x:368, y:266, w:146, h:52, icon:"📊", title:"OTel & Metrics", sub:"p95 + Trace ID" }
  ];
  const DTS_EDGES = {
    "client-dns":  "M 88 148 Q 114 60 194 59",
    "client-cdn":  "M 148 176 L 194 176",
    "cdn-lb":      "M 322 176 L 368 176",
    "lb-api":      "M 502 176 L 548 176",
    "api-redis":   "M 615 148 Q 650 62 730 61",
    "api-db":      "M 682 176 L 730 176",
    "db-kafka":    "M 799 204 L 799 262",
    "api-otel":    "M 615 204 Q 580 292 514 292",
    "otel-client": "M 368 292 Q 88 292 88 204",
    "lb-client":   "M 435 204 Q 260 258 110 204"
  };
  const DTS_SCENARIOS = {
    hit: {
      label: "✅ Redis Cache Hit (~26 ms)",
      hops: [
        { node:"dns",    edge:"client-dns",  ms:8,  layer:"DNS",      title:"1. DNS Resolution (Anycast)", desc:"Resolves api.techhub.eu to nearest Frankfurt/Amsterdam Edge PoP IP via recursive DNS.", watch:"Balanced TTL (300s) avoids lookup overhead while allowing fast failover.", pkt:"QUERY  A api.techhub.eu\nANSWER 104.21.48.9 (TTL 300s · FRA Edge PoP)" },
        { node:"cdn",    edge:"client-cdn",  ms:14, layer:"Edge/TLS", title:"2. TCP + TLS 1.3 + Edge WAF", desc:"1-RTT TCP + 1-RTT TLS 1.3; Edge WAF inspects headers for SQLi/bots before origin.", watch:"Reuse connections with Keep-Alive / HTTP/2 multiplexing!", pkt:"TLSv1.3 TLS_AES_256_GCM_SHA384\nGET /v1/products/42 HTTP/2  [WAF: PASS]" },
        { node:"lb",     edge:"cdn-lb",      ms:2,  layer:"Ingress",  title:"3. L7 Load Balancer & Token Bucket", desc:"Passes Redis Lua Token Bucket and routes to healthy stateless api-pod-03.", watch:"App servers stay stateless so Kubernetes scales pods effortlessly.", pkt:"RateLimit-Remaining: 98/100 -> Upstream: api-pod-03 (Least-Conn)" },
        { node:"api",    edge:"lb-api",      ms:1,  layer:"App",      title:"4. AuthN & AuthZ Middleware", desc:"Verifies JWT signature & extracts verified tenant_id in <1 ms.", watch:"Never trust tenant_id from request JSON body — read only from verified JWT!", pkt:"JWT Verified: sub=usr_81, tenant_id=t_7, role=engineer" },
        { node:"redis",  edge:"api-redis",   ms:1,  layer:"Cache",    title:"5. Redis Cache HIT (<1 ms!)", desc:"Hot key found in RAM! PostgreSQL is completely bypassed.", watch:"Prevent Cache Stampedes with singleflight coalescing + jittered TTLs.", pkt:"REDIS GET prod:t_7:42 -> HIT! {\"id\":42,\"price\":2900} (0.6 ms)" },
        { node:"otel",   edge:"api-otel",    ms:0,  layer:"Egress",   title:"6. Brotli + OTel Trace & Metrics", desc:"Compresses JSON, records p95 histogram & distributed trace_id.", watch:"Always alert on p95/p99 latency — averages hide tail disasters!", pkt:"HTTP/2 200 OK  content-encoding: br  X-Cache: HIT  total: 26 ms" },
        { node:"client", edge:"otel-client", ms:0,  layer:"Client",   title:"7. Browser Renders Response", desc:"Client receives payload in 26 ms end-to-end with zero disk I/O!", watch:"Set Cache-Control: private, no-store on sensitive user payloads.", pkt:"Client Received 200 OK (26 ms RTT)" }
      ]
    },
    miss: {
      label: "🔄 Cache Miss → SQL (~42 ms)",
      hops: [
        { node:"dns",    edge:"client-dns",  ms:8,  layer:"DNS",      title:"1. DNS Resolution", desc:"Maps api.techhub.eu to nearest Edge PoP.", watch:"Use multi-region health-checked DNS.", pkt:"QUERY A api.techhub.eu -> 104.21.48.9" },
        { node:"cdn",    edge:"client-cdn",  ms:14, layer:"Edge/TLS", title:"2. TLS 1.3 + WAF", desc:"Encrypted HTTP/2 stream passes Edge WAF.", watch:"Never cache private API data on public CDN!", pkt:"GET /v1/orders/901 HTTP/2 [TLS 1.3 · WAF PASS]" },
        { node:"lb",     edge:"cdn-lb",      ms:2,  layer:"Ingress",  title:"3. L7 Load Balancer", desc:"Passes Token Bucket; forwards to api-pod-02.", watch:"Use Least-Connections for mixed-latency APIs.", pkt:"RateLimit: 97/100 -> api-pod-02" },
        { node:"api",    edge:"lb-api",      ms:1,  layer:"App",      title:"4. AuthN / AuthZ Check", desc:"Validates JWT & authorizes tenant_id=7.", watch:"Enforce tenant_id inside SQL WHERE predicates.", pkt:"JWT OK: tenant_id=7, scopes=[orders:read]" },
        { node:"redis",  edge:"api-redis",   ms:1,  layer:"Cache",    title:"5. Redis Cache MISS", desc:"Key not in Redis — falls through to PostgreSQL.", watch:"Coalesce concurrent misses with singleflight!", pkt:"REDIS GET order:t_7:901 -> (nil) CACHE MISS" },
        { node:"db",     edge:"api-db",      ms:14, layer:"Storage",  title:"6. PostgreSQL Composite Index Scan", desc:"Executes parameterized SQL over PgBouncer hitting Index-Only Scan + populates Redis.", watch:"Audit with EXPLAIN (ANALYZE, BUFFERS) to catch Seq Scans & N+1!", pkt:"SELECT id, total_cents FROM orders WHERE id=$1 AND tenant_id=$2;\nPlan: Index Only Scan (shared hit=4, 13.8 ms) -> SET Redis TTL 312s" },
        { node:"otel",   edge:"api-otel",    ms:2,  layer:"Egress",   title:"7. Emit OTel Span", desc:"Records cache_miss=true & full latency breakdown.", watch:"Alert if cache hit ratio drops below 80%.", pkt:"HTTP/2 200 OK  X-Cache: MISS  total: 42 ms" },
        { node:"client", edge:"otel-client", ms:0,  layer:"Client",   title:"8. Response Delivered", desc:"Browser renders order; subsequent reads hit Redis in 26 ms!", watch:"Warm critical keys before high-traffic launches.", pkt:"Client Received 200 OK (42 ms total)" }
      ]
    },
    write: {
      label: "⚡ Write + Outbox (~47 ms)",
      hops: [
        { node:"dns",    edge:"client-dns",  ms:8,  layer:"DNS",      title:"1. DNS Resolution", desc:"Maps domain to Edge PoP.", watch:"Monitor global DNS p95.", pkt:"QUERY A api.techhub.eu -> 104.21.48.9" },
        { node:"cdn",    edge:"client-cdn",  ms:14, layer:"Edge/TLS", title:"2. TLS 1.3 + POST Inspection", desc:"POST /v1/orders bypasses CDN cache and passes WAF.", watch:"Always require Idempotency-Key on write mutations!", pkt:"POST /v1/orders  Idempotency-Key: idem_99f1c2" },
        { node:"lb",     edge:"cdn-lb",      ms:2,  layer:"Ingress",  title:"3. L7 LB + Write Limiter", desc:"Applies dedicated write Token Bucket.", watch:"Separate read & write rate-limit tiers.", pkt:"Write-Bucket: 19/20 -> api-pod-01" },
        { node:"api",    edge:"lb-api",      ms:1,  layer:"App",      title:"4. Schema & Idempotency Check", desc:"Pydantic validates JSON; checks idempotency key.", watch:"Prevents double-charging when mobile networks retry!", pkt:"Pydantic OK · idem_99f1c2 is NEW" },
        { node:"db",     edge:"api-db",      ms:16, layer:"Storage",  title:"5. ACID TX: Orders + Outbox + WAL", desc:"Inserts order + outbox_events in ONE atomic Postgres TX + WAL fsync().", watch:"NEVER dual-write DB + Kafka separately!", pkt:"BEGIN;\nINSERT INTO orders (...) VALUES (902, 7, 'idem_99f1c2');\nINSERT INTO outbox_events (topic, payload) VALUES ('order.created', '{\"id\":902}');\nCOMMIT; -- WAL fsync (15.4 ms)" },
        { node:"kafka",  edge:"db-kafka",    ms:4,  layer:"Async",    title:"6. CDC Relay → Kafka Partition", desc:"Debezium tails Postgres WAL & publishes to Kafka for Email, Billing & Analytics!", watch:"Consumers must be idempotent (at-least-once delivery).", pkt:"KAFKA PUBLISH topic=order.created key=t_7 offset=481920" },
        { node:"otel",   edge:"api-otel",    ms:2,  layer:"Egress",   title:"7. Return 201 Created Immediately", desc:"Returns 201 without waiting for slow emails or PDF receipts!", watch:"Decoupling side effects keeps checkout p95 < 100 ms.", pkt:"HTTP/2 201 Created {\"order_id\":902} total: 47 ms" },
        { node:"client", edge:"otel-client", ms:0,  layer:"Client",   title:"8. Instant Confirmation", desc:"User sees Order Confirmed in 47 ms while async workers finish background jobs.", watch:"Expose job status polling or SSE for long tasks.", pkt:"Client Received 201 Created (47 ms)" }
      ]
    },
    ratelimit: {
      label: "🛡️ Rate Limited 429 (~18 ms)",
      hops: [
        { node:"dns",    edge:"client-dns",  ms:6,  layer:"DNS",      title:"1. DNS Resolution", desc:"Burst bot script resolves domain.", watch:"Anycast absorbs volumetric floods.", pkt:"QUERY A api.techhub.eu -> 104.21.48.9" },
        { node:"cdn",    edge:"client-cdn",  ms:10, layer:"Edge/TLS", title:"2. Reused TLS Stream", desc:"Bot fires 120th request in 1 second.", watch:"Block abusive ASNs at Edge WAF.", pkt:"POST /v1/llm/chat HTTP/2 [Req #120 in 1s]" },
        { node:"lb",     edge:"cdn-lb",      ms:2,  layer:"Ingress",  title:"3. Token Bucket Exhausted → HTTP 429", desc:"Redis Lua script returns 0 tokens! LB rejects immediately — protecting API, DB & GPU fleet!", watch:"Return Retry-After so clients back off with jitter!", pkt:"REDIS LUA token_bucket -> ALLOWED=FALSE\nHTTP/2 429 Too Many Requests  Retry-After: 4" },
        { node:"client", edge:"lb-client",   ms:0,  layer:"Client",   title:"4. Fast Fail Back to Client", desc:"Blocked in 18 ms with ZERO wasted SQL queries or expensive LLM tokens!", watch:"Rate-limit by both IP and verified tenant_id.", pkt:"Client Received 429 (API & GPU 100% protected!)" }
      ]
    }
  };

  function animateOrb(pathEl, orbEl, haloEl, durMs) {
    if (lcRaf) cancelAnimationFrame(lcRaf);
    if (!pathEl || !orbEl) return;
    const len = pathEl.getTotalLength(), t0 = performance.now();
    (function frame(now) {
      const t = Math.min(1, (now - t0) / durMs);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pt = pathEl.getPointAtLength(ease * len);
      orbEl.setAttribute("cx", pt.x); orbEl.setAttribute("cy", pt.y);
      haloEl.setAttribute("cx", pt.x); haloEl.setAttribute("cy", pt.y);
      if (t < 1) lcRaf = requestAnimationFrame(frame);
    })(t0);
  }

  function stopLifecycle() {
    if (lcTimer) { clearTimeout(lcTimer); lcTimer = null; }
    if (lcRaf) { cancelAnimationFrame(lcRaf); lcRaf = null; }
    lcPlaying = false;
  }

  function renderLifecycle(stage) {
    if (lcTimer) { clearTimeout(lcTimer); lcTimer = null; }
    if (lcRaf) { cancelAnimationFrame(lcRaf); lcRaf = null; }
    const sc = DTS_SCENARIOS[lcMode];
    if (lcStepPos >= sc.hops.length) lcStepPos = 0;
    const cur = sc.hops[lcStepPos];
    const usedNodes = new Set(["client", ...sc.hops.map(h => h.node)]);
    const visitedNodes = new Set(["client", ...sc.hops.slice(0, lcStepPos).map(h => h.node)]);
    const visitedEdges = new Set(sc.hops.slice(0, lcStepPos).map(h => h.edge));
    let cumMs = 0; for (let i = 0; i <= lcStepPos; i++) cumMs += sc.hops[i].ms;
    const totalMs = sc.hops.reduce((a, h) => a + h.ms, 0);
    const isBlocked = lcMode === "ratelimit" && (cur.node === "lb" || cur.node === "client");

    stage.innerHTML = `
      <h1 style="margin-bottom:6px;">🌐 Animated Request Lifecycle Studio</h1>
      <p style="color:var(--muted); margin-bottom:14px;">Inspired by <strong>Designed to Scale</strong>: watch a live packet travel across 9 distributed layers with real wire payloads.</p>
      <div class="card" style="padding:12px 14px; display:flex; flex-wrap:wrap; gap:9px; align-items:center; justify-content:space-between; margin-bottom:12px;">
        <div style="display:flex; gap:7px; flex-wrap:wrap;">
          ${Object.entries(DTS_SCENARIOS).map(([k, v]) => `<button class="btn sm ${k===lcMode?"primary":""}" data-sc="${k}">${v.label}</button>`).join("")}
        </div>
        <div style="display:flex; gap:6px; align-items:center;">
          <button class="btn sm ${lcPlaying?"danger":"ok"}" id="lc-play">${lcPlaying ? "⏸ Pause" : "▶ Play"}</button>
          <button class="btn sm" id="lc-speed">${lcSpeed}×</button>
          <button class="btn sm" id="lc-p" ${lcStepPos===0?"disabled":""}>←</button>
          <button class="btn sm" id="lc-n" ${lcStepPos===sc.hops.length-1?"disabled":""}>→</button>
        </div>
      </div>
      <div class="dts-stage">
        <svg class="dts-svg" viewBox="0 0 900 342" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="glow"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          ${Object.entries(DTS_EDGES).map(([eid, d]) => {
            const cls = eid === cur.edge ? (isBlocked ? "blocked" : "active") : (visitedEdges.has(eid) ? "visited" : "");
            return `<path id="edge_${eid}" class="dts-edge ${cls}" d="${d}" />`;
          }).join("")}
          ${DTS_NODES.map(n => {
            const skipped = !usedNodes.has(n.id), isAct = n.id === cur.node, isVis = visitedNodes.has(n.id);
            const cls = skipped ? "skipped" : (isAct ? (isBlocked ? "blocked" : "active") : (isVis ? "visited" : ""));
            return `<g class="dts-node ${cls}" data-node="${n.id}" transform="translate(${n.x},${n.y})"><rect class="box" width="${n.w}" height="${n.h}"/><text class="n-title" x="11" y="24">${n.icon} ${n.title}</text><text class="n-sub" x="11" y="42">${n.sub}</text></g>`;
          }).join("")}
          <circle id="dts-halo" r="13" fill="${isBlocked ? "rgba(244,63,94,0.28)" : "rgba(59,130,246,0.32)"}" cx="88" cy="176" />
          <circle id="dts-orb" r="6.5" fill="${isBlocked ? "#fb7185" : "#60a5fa"}" stroke="#fff" stroke-width="2" filter="url(#glow)" cx="88" cy="176" />
        </svg>
      </div>
      <div class="card">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div style="display:flex; gap:7px; flex-wrap:wrap;"><span class="chip">Hop ${lcStepPos+1}/${sc.hops.length}</span><span class="chip purple">${cur.layer}</span><span class="chip ${isBlocked?"danger":"ok"}">Cumulative: ${cumMs} / ${totalMs} ms</span></div>
          <span style="font-size:0.76rem; color:var(--muted);">Click any node in the diagram to jump</span>
        </div>
        <div class="pbar ${isBlocked?"":"ok"}" style="margin-bottom:13px;"><div style="width:${Math.round(((lcStepPos+1)/sc.hops.length)*100)}%"></div></div>
        <h2 style="margin-bottom:6px;">${cur.title}</h2>
        <p style="color:var(--ink-2);">${cur.desc}</p>
        <div class="dts-packet-box"><strong>📦 Wire Packet Inspector:</strong>\n${esc(cur.pkt)}</div>
        <div class="callout warn" style="margin:12px 0 0;"><div class="callout-title">⚠️ Production Watch-Out</div><p>${cur.watch}</p></div>
      </div>
    `;
    animateOrb(document.getElementById("edge_" + cur.edge), document.getElementById("dts-orb"), document.getElementById("dts-halo"), Math.round(760 / lcSpeed));
    stage.querySelectorAll("[data-sc]").forEach(b => b.onclick = () => { lcMode = b.dataset.sc; lcStepPos = 0; lcPlaying = false; renderLifecycle(stage); });
    stage.querySelectorAll("[data-node]").forEach(g => g.onclick = () => { const i = sc.hops.findIndex(h => h.node === g.dataset.node); if (i >= 0) { lcStepPos = i; lcPlaying = false; renderLifecycle(stage); } });
    document.getElementById("lc-p").onclick = () => { if (lcStepPos > 0) { lcStepPos--; lcPlaying = false; renderLifecycle(stage); } };
    document.getElementById("lc-n").onclick = () => { if (lcStepPos < sc.hops.length - 1) { lcStepPos++; lcPlaying = false; renderLifecycle(stage); } };
    document.getElementById("lc-speed").onclick = () => { lcSpeed = lcSpeed === 1 ? 1.75 : (lcSpeed === 1.75 ? 0.6 : 1); renderLifecycle(stage); };
    document.getElementById("lc-play").onclick = () => { lcPlaying = !lcPlaying; if (lcPlaying && lcStepPos === sc.hops.length - 1) lcStepPos = 0; renderLifecycle(stage); };
    if (lcPlaying) lcTimer = setTimeout(() => { if (lcStepPos < sc.hops.length - 1) { lcStepPos++; renderLifecycle(stage); } else { lcPlaying = false; renderLifecycle(stage); } }, Math.round(1450 / lcSpeed));
  }

  return { render: renderLifecycle, stop: stopLifecycle };
};
