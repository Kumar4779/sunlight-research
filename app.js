{
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const safe = (u) => (typeof u === 'string' && /^https?:\/\//i.test(u) ? u : null);
const CATS = ['AI Infrastructure & Models', 'Developer Tools & Coding', 'AI Agents & Automation', 'Healthcare & Bio', 'Fintech & Insurance', 'Legal & Compliance', 'Sales, Marketing & CX', 'Security & Defense', 'Robotics & Hardware', 'Voice, Media & Creative', 'Education & Work', 'Data & Analytics', 'Vertical AI (Industry)', 'Other AI'];
const STAGES = ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C', 'Series D', 'Series E+', 'Growth / Late', 'Debt', 'Undisclosed'];
const kc = (c) => { const i = CATS.indexOf(c); return `var(--k${i < 0 ? 13 : i})`; };
const usd = (v) => { if (!v) return '—'; const a = Math.abs(v); if (a >= 1e9) return '$' + (v / 1e9).toFixed(a >= 1e11 ? 0 : 1).replace(/\.0$/, '') + 'B'; if (a >= 1e6) return '$' + (v / 1e6).toFixed(a >= 1e8 ? 0 : 1).replace(/\.0$/, '') + 'M'; return '$' + Math.round(v / 1e3) + 'K'; };
const fmt = (n) => Number(n || 0).toLocaleString('en-US');
const pad = (n) => String(n).padStart(2, '0');
const isoL = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const ago = (n) => isoL(new Date(Date.now() - n * 864e5));
const day = (s) => (s ? new Date(s + 'T00:00:00Z').toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'}) : '—');
const pct = (v) => (v >= 0 ? '+' : '−') + Math.abs(Math.round(v * 100)) + '%';
const median = (a) => { const s = a.filter((x) => x > 0).sort((x, y) => x - y); if (!s.length) return null; const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const sum = (a) => a.reduce((t, r) => t + (r.a || 0), 0);
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const D = {co: [], ro: [], fi: [], yc: [], meta: null, pe: new Set(), byName: new Map(), ready: false};
const invs = (r) => (r.i ? r.i.split(', ') : []);

/* ---------- frontier themes ---------- */
const NN = (() => { const L = [[8, [14, 24, 34]], [24, [8, 18.7, 29.3, 40]], [40, [17, 31]]]; let s = ''; for (let i = 0; i < 2; i++) for (const a of L[i][1]) for (const b of L[i + 1][1]) s += `<path d="M${L[i][0]} ${a}L${L[i + 1][0]} ${b}" stroke-opacity=".5" stroke-width="1.1"/>`; for (const [x, ys] of L) for (const y of ys) s += `<circle cx="${x}" cy="${y}" r="2.8" fill="#fff"/><circle cx="${x}" cy="${y}" r="2.8" fill="currentColor" fill-opacity=".3"/>`; return s; })();
const ICONS = {
  models: NN,
  humanoid: '<rect x="17" y="4" width="14" height="11" rx="4"/><path d="M20.5 9.5h7" stroke-width="2.2"/><path d="M24 15v3"/><path d="M16.5 18h15l-1.8 13.5H18.3z"/><circle cx="24" cy="24" r="2.2" fill="currentColor" fill-opacity=".4"/><path d="M16.5 19.5l-5 8.5 2.5 6M31.5 19.5l5 8.5-2.5 6"/><path d="M20.5 31.5l-1 11M27.5 31.5l1 11M17 43h4.5M26.5 43H31"/>',
  autonomy: '<path d="M5 31v-4.6c0-.9.6-1.7 1.5-2L12 23l4.6-5.3c.8-.9 1.9-1.4 3.1-1.4h8.6c1.2 0 2.3.5 3.1 1.4L36 23l5.5 1.4c.9.3 1.5 1.1 1.5 2V31c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2z"/><path d="M14.5 23l3.4-4h5.1v4zM26 23v-4h4.1l3.4 4z" fill="currentColor" fill-opacity=".2"/><circle cx="14" cy="33" r="3.6" fill="#fff"/><circle cx="34" cy="33" r="3.6" fill="#fff"/><rect x="21" y="13.4" width="6" height="2.9" rx="1"/><path d="M17.5 10.5a9.5 9.5 0 0 1 13 0M14 6.8a15 15 0 0 1 20 0" stroke-opacity=".7"/><path d="M2 40.5h44" stroke-opacity=".35" stroke-dasharray="3 3"/>',
  quantum: '<ellipse cx="24" cy="24" rx="20" ry="7.5"/><ellipse cx="24" cy="24" rx="20" ry="7.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="7.5" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="3.4" fill="currentColor" fill-opacity=".55"/><circle cx="44" cy="24" r="1.8" fill="currentColor"/><circle cx="14" cy="41.3" r="1.8" fill="currentColor"/><circle cx="14" cy="6.7" r="1.8" fill="currentColor"/>',
  compute: '<rect x="12" y="12" width="24" height="24" rx="3.5"/><rect x="18" y="18" width="12" height="12" rx="2" fill="currentColor" fill-opacity=".25"/><path d="M18 12V6M24 12V6M30 12V6M18 42v-6M24 42v-6M30 42v-6M12 18H6M12 24H6M12 30H6M42 18h-6M42 24h-6M42 30h-6"/><path d="M21 24h6M24 21v6" stroke-opacity=".75"/>',
  defense: '<rect x="19" y="20" width="10" height="8" rx="2.5" fill="currentColor" fill-opacity=".22"/><path d="M19 21.5L12.5 15M29 21.5l6.5-6.5M19 26.5L12.5 33M29 26.5l6.5 6.5"/><ellipse cx="11" cy="13.5" rx="7" ry="2"/><ellipse cx="37" cy="13.5" rx="7" ry="2"/><ellipse cx="11" cy="34.5" rx="7" ry="2"/><ellipse cx="37" cy="34.5" rx="7" ry="2"/><circle cx="24" cy="31.5" r="1.8"/>',
  bio: '<path d="M16 4c0 9 16 11 16 20s-16 11-16 20M32 4c0 9-16 11-16 20s16 11 16 20"/><path d="M17 8h14M18 20h12M18 28h12M17 40h14" stroke-opacity=".7"/>',
  agents: '<rect x="4" y="7" width="15" height="11" rx="3.5"/><rect x="29" y="7" width="15" height="11" rx="3.5"/><rect x="16.5" y="31" width="15" height="11" rx="3.5" fill="currentColor" fill-opacity=".22"/><path d="M19 12.5h10M36.5 18l-8 13M11.5 18l8 13"/><path d="M24 19.5l1.3 2.9 2.9 1.3-2.9 1.3-1.3 2.9-1.3-2.9-2.9-1.3 2.9-1.3z" fill="currentColor"/>',
};
const svgI = (k) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ''}</svg>`;
const THEMES = [
  {k: 'models', n: 'Foundation models', s: 'Frontier and open-weight models, reasoning systems, world models and the labs that train them.', col: '#3f9fe0', rx: /foundation models?|frontier (ai )?models?|open[- ]weights?|open[- ]source models?|reasoning models?|world models?|\bai lab\b|ai research lab|large language models?|small language models?|trains? (its own |large |custom )?models/i},
  {k: 'humanoid', n: 'Humanoid & embodied robotics', s: 'General-purpose humanoids, robot foundation models and machines that learn physical work.', col: '#8f7cf0', rx: /humanoid|embodied|\brobots?\b|\brobotic(s)?\b|bipedal|quadruped|exoskeleton|robot arm/i},
  {k: 'autonomy', n: 'Self-driving & autonomy', s: 'Self-driving cars, robotaxis, autonomous trucks and the perception stack behind them.', col: '#2fc0c4', rx: /self[- ]driving|autonomous (vehicles?|driving|trucks?|trucking|cars?|delivery|mobility|navigation|systems?|vessels?|ships?)|robotaxis?|driverless|\badas\b|lidar/i},
  {k: 'quantum', n: 'Quantum computing', s: 'Quantum hardware, error correction and quantum-AI software.', col: '#6f84ff', rx: /quantum/i},
  {k: 'compute', n: 'AI chips & compute', s: 'Accelerators, photonics, inference silicon and the GPU clouds and data centres that run AI.', col: '#e8a63a', rx: /\bchips?\b|chipmaker|semiconductors?|\bgpus?\b|\bsilicon\b|photonic|\basics?\b|inference hardware|data cent(er|re)s?|neocloud|ai cloud|compute (cloud|infrastructure|platform)|supercomput/i},
  {k: 'defense', n: 'Defense, space & drones', s: 'Autonomous defense systems, drones, satellites and space infrastructure.', col: '#f06a45', rx: /defen[cs]e tech|defen[cs]e (startup|company|contractor)|military|national security|\bdrones?\b|\buavs?\b|aerospace|satellites?|spacecraft|\bspace ?(tech|technology|infrastructure|station|launch|economy)|orbital|rockets?|counter-drone|warfighter|\bdod\b|pentagon/i},
  {k: 'bio', n: 'AI for biology', s: 'Drug discovery, protein design, genomics and generative biology.', col: '#4fd19e', rx: /drug discovery|drug development|drug design|proteins?\b|biolog(y|ical)|genomic|therapeutics?|molecul(e|es|ar)|biotech/i},
  {k: 'agents', n: 'Autonomous agents', s: 'AI agents that carry out work end to end across software and services.', col: '#7cc8f0', rx: /\bagents?\b|agentic/i},
];
const THK = Object.fromEntries(THEMES.map((t) => [t.k, t]));
const RPA = /robotic process automation|\brpa\b/i;
function themesOf(text, cat) {
  const out = [];
  for (const t of THEMES) {
    if (t.k === 'humanoid' && RPA.test(text) && !/humanoid|\brobots?\b/i.test(text)) continue;
    if (t.rx.test(text) || (t.k === 'models' && cat === 'AI Infrastructure & Models' && /\bllms?\b|language models?|\bmodels?\b/i.test(text))) out.push(t.k);
  }
  return out;
}

/* ---------- investment strategies ---------- */
const EARLY = new Set(['Pre-seed', 'Seed', 'Series A']), LATE = new Set(['Series C', 'Series D', 'Series E+', 'Growth / Late']);
const DEEP = new Set(['humanoid', 'autonomy', 'quantum', 'compute', 'defense', 'bio', 'models']);
const STRATS = [
  {k: 'frontier', n: 'Frontier venture', col: '#7cc8f0', risk: .92, hor: .88, tags: ['Pre-seed to Series A', '7–10 year horizon', 'Highest risk and dispersion'],
    th: 'Back technical founders building deep technology before the market forms: humanoid robots, autonomy, quantum, new silicon and frontier models. Most will fail; the winners define their categories and return the fund.',
    sig: ['Launched after ChatGPT and still at pre-seed, seed or Series A', 'Works on a frontier theme: robotics, autonomy, quantum, chips, models, defense or biology', 'Ranked by Hot Score: new capital, press, launch buzz and the quality of its backers'],
    era: '1', sort: 'hot', fn: (r) => r.e && (!r.st || EARLY.has(r.st)) && r._t.some((t) => DEEP.has(t))},
  {k: 'growth', n: 'Growth equity in category leaders', col: '#b7a8ff', risk: .44, hor: .5, side: 'l', tags: ['Series C and later', '3–5 year horizon', 'Moderate risk'],
    th: 'Concentrate capital in companies that have already won their category and are scaling revenue. The question shifts from whether it works to how large it can become, and at what entry price.',
    sig: ['A Series C or later round, or $100M or more raised in total', 'Fresh capital in the last 90 days shows insiders doubling down', 'Ranked by total capital raised'],
    era: '', sort: 'raised', fn: (r) => LATE.has(r.st) || (r.tr || 0) >= 1e8},
  {k: 'shovels', n: 'Picks and shovels', col: '#4fd19e', risk: .55, hor: .7, tags: ['All stages', '5–7 year horizon', 'Moderate risk'],
    th: 'Whoever wins at the application layer, someone sells them the compute, the models, the data pipelines and the developer tools. Infrastructure captures value across the whole wave.',
    sig: ['AI chips, compute and foundation-model companies', 'AI infrastructure, developer tools and data platforms', 'Ranked by Hot Score'],
    era: '', sort: 'hot', fn: (r) => r._t.includes('compute') || r._t.includes('models') || ['AI Infrastructure & Models', 'Developer Tools & Coding', 'Data & Analytics'].includes(r.c)},
  {k: 'applied', n: 'Applied AI in regulated industries', col: '#e8a63a', risk: .66, hor: .56, tags: ['Seed to Series B', '4–6 year horizon', 'Moderate to high risk'],
    th: 'Healthcare, finance, law and heavy industry hold the largest budgets and the deepest moats: proprietary data, regulation and trust. AI-native companies that clear those bars can displace incumbents.',
    sig: ['Launched after ChatGPT in healthcare, fintech and insurance, legal, or vertical industry', 'Has raised at least a seed round', 'Ranked by Hot Score'],
    era: '1', sort: 'hot', fn: (r) => r.e && ['Healthcare & Bio', 'Fintech & Insurance', 'Legal & Compliance', 'Vertical AI (Industry)'].includes(r.c) && r.st && r.st !== 'Pre-seed'},
  {k: 'buyout', n: 'Technology private equity', col: '#f06a45', risk: .3, hor: .4, tags: ['Growth and buyout', '3–7 year horizon', 'Lower risk, operational upside'],
    th: 'Large technology investors buy or back established software and infrastructure businesses, then use AI to widen margins and products. Every company here already carries a technology private-equity backer.',
    sig: ['Backed by a technology private-equity firm on the radar', 'Any launch date: mature businesses qualify', 'Ranked by total capital raised'],
    era: '', sort: 'raised', fn: (r) => invs(r).some((x) => D.pe.has(x))},
  {k: 'momentum', n: 'Momentum and follow-on', col: '#6f84ff', risk: .74, hor: .2, tags: ['Any stage', '1–3 year horizon', 'High risk, fast moving'],
    th: 'Follow capital as it concentrates. Companies that just raised, are in the news and are hiring tend to raise again quickly at higher prices. Discipline on entry price is the whole game.',
    sig: ['Raised new capital in the last 90 days', 'Hot Score of 40 or more', 'Ranked by capital raised in the last 90 days'],
    era: '', sort: 'r9', fn: (r) => (r.r9 || 0) > 0 && r.hs >= 40},
];
const SGK = Object.fromEntries(STRATS.map((x) => [x.k, x]));

/* ---------- hero: orbit + neural mesh ---------- */
const SHORT = {models: 'AI models', humanoid: 'Humanoid robotics', autonomy: 'Self-driving', quantum: 'Quantum', compute: 'AI chips', defense: 'Defense & space', bio: 'AI biology', agents: 'AI agents'};
function buildOrbit() {
  const o = $('#orbit'); if (!o) return;
  const A = ['humanoid', 'autonomy', 'quantum'], B = ['compute', 'defense', 'bio', 'agents'];
  const node = (k, a, r) => `<a class="node" href="#frontier" style="--a:${a}deg;--r:var(${r})" aria-label="${esc(THK[k].n)}"><span class="nw"><span class="ni">${svgI(k)}</span><span class="nl">${esc(SHORT[k])}</span></span></a>`;
  o.innerHTML = `<svg class="rings" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" stroke-width=".25"/><circle cx="50" cy="50" r="27" stroke-width=".25" stroke-dasharray="1 1.4"/><circle cx="50" cy="50" r="21" stroke-width=".2" stroke-opacity=".6"/></svg>
  <div class="core"><span style="display:contents">${svgI('models')}</span><span class="cl">AI models</span></div>
  <div class="ring a">${A.map((k, i) => node(k, -90 + i * 120, '--r1')).join('')}</div>
  <div class="ring b">${B.map((k, i) => node(k, -45 + i * 90, '--r2')).join('')}</div>`;
  const fit = () => { const w = o.clientWidth; o.style.setProperty('--r1', (w * .27).toFixed(1) + 'px'); o.style.setProperty('--r2', (w * .47).toFixed(1) + 'px'); };
  new ResizeObserver(fit).observe(o); fit();
}
function heroNet() {
  const c = $('#net'); if (!c || !c.getContext) return;
  const x = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, P = [], on = false, raf = 0;
  const size = () => { const r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; if (!W || !H) return; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); const n = Math.round(Math.min(95, W * H / 12000)); let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; P = Array.from({length: n}, () => ({x: rnd() * W, y: rnd() * H, vx: (rnd() - .5) * .22, vy: (rnd() - .5) * .22, r: 1 + rnd() * 1.4})); };
  const frame = () => {
    raf = 0; if (!W) return;
    x.clearRect(0, 0, W, H);
    for (const p of P) { if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; } }
    const D2 = 140 * 140;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y, d = dx * dx + dy * dy; if (d < D2) { x.strokeStyle = `rgba(31,111,168,${(.22 * (1 - d / D2)).toFixed(3)})`; x.lineWidth = .8; x.beginPath(); x.moveTo(P[i].x, P[i].y); x.lineTo(P[j].x, P[j].y); x.stroke(); } }
    for (const p of P) { x.fillStyle = 'rgba(31,111,168,.45)'; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill(); }
    if (on && !still) raf = requestAnimationFrame(frame);
  };
  new ResizeObserver(() => { size(); if (!raf) frame(); }).observe(c);
  new IntersectionObserver((e) => { on = e[0].isIntersecting && !document.hidden; if (on && !raf) raf = requestAnimationFrame(frame); }).observe(c);
}

/* ---------- loading ---------- */
/* Each dataset is a script (data/<name>.js) that sets window.RADAR[name]; script tags load in the
   sandboxed artifact frame where fetch() of the page's own files may be refused. */
const SIZE = {meta: 2e2, firms: 1.2e4, yc: 2e3, companies: 3.1e6, rounds: 2.0e6};
let got = 0;
const total = Object.values(SIZE).reduce((a, b) => a + b, 0);
function prog(name) { $('#loadbar').style.width = Math.min(100, got / total * 100) + '%'; $('#loadtxt').textContent = `Loading data… ${(got / 1e6).toFixed(1)} of about ${(total / 1e6).toFixed(1)} MB${name ? ' (' + name + ')' : ''}`; }
function get(n) {
  return new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = 'data/' + n + '.js';
    s.onload = () => { const d = window.RADAR && window.RADAR[n]; if (!Array.isArray(d)) { no(new Error(n + '.js loaded but held no data')); return; } got += SIZE[n] || 0; prog(n === 'companies' || n === 'rounds' ? n : ''); ok(d); };
    s.onerror = () => no(new Error(n + '.js could not be loaded'));
    document.body.appendChild(s);
  });
}
prog('');

/* ---------- shared bits ---------- */
const catTag = (c) => `<span class="cat"><i style="background:${kc(c)}"></i>${esc(c || '—')}</span>`;
const score = (v) => `<span class="score">${Math.round(v || 0)}<i><s style="width:${Math.min(100, v || 0)}%"></s></i></span>`;
const pills = (r, n = 3) => { const a = invs(r); if (!a.length) return '<span class="mute">—</span>'; return '<div class="pills">' + a.slice(0, n).map((x) => `<span class="pill${D.pe.has(x) ? ' pe' : ''}">${esc(x)}</span>`).join('') + (a.length > n ? `<span class="pill">+${a.length - n}</span>` : '') + '</div>'; };
const bar = (label, v, max, val, color, attrs = '') => `<div class="bar${attrs ? ' click' : ''}" ${attrs}><span class="lb" title="${esc(label)}">${esc(label)}</span><span class="tr"><b style="width:${max ? Math.max(1.5, v / max * 100) : 0}%;background:${color || 'var(--gl)'}"></b></span><span class="vl">${val}</span></div>`;
const empty = (cols, t) => `<tr><td colspan="${cols}" class="empty wide">${esc(t)}</td></tr>`;
function kpis(ro) {
  const d30 = ago(30), d60 = ago(60);
  const last = ro.filter((r) => r.d >= d30), prev = ro.filter((r) => r.d >= d60 && r.d < d30);
  const u = sum(last), up = sum(prev);
  return {n30: last.length, np: prev.length, nch: prev.length ? last.length / prev.length - 1 : null, u30: u, up, uch: up ? u / up - 1 : null, med: median(last.map((r) => r.a))};
}
const chg = (v, base) => (v == null ? '' : `<span class="${v >= 0 ? 'up' : 'dn'}">${pct(v)}</span> vs prior 30 days (${base})`);
function capByCat(from, to) { const m = new Map(); for (const r of D.ro) if (r.d >= from && (!to || r.d < to)) { const o = m.get(r.c) || {c: r.c, a: 0, n: 0}; o.a += r.a || 0; o.n++; m.set(r.c, o); } return m; }

/* ---------- signals ---------- */
const strength = (n) => `<span class="meter m${n}" aria-hidden="true"><i></i><i></i><i></i></span>${['Weak signal: could be noise', 'Moderate signal', 'Strong signal'][n - 1]}`;
const lvl = (x, a, b) => (Math.abs(x) >= b ? 3 : Math.abs(x) >= a ? 2 : 1);
function dvBars(items, fmtv) {
  const lo = Math.min(0, ...items.map((x) => x.v)), hi = Math.max(0, ...items.map((x) => x.v)), span = (hi - lo) || 1, z = -lo / span * 100;
  return `<div class="dv">${items.map((x) => { const w = Math.abs(x.v) / span * 100, l = x.v >= 0 ? z : z - w; return `<div class="r${x.hi ? ' hi' : ''}${x.mu ? ' mu' : ''}" style="--c:${x.c || 'var(--gl)'}"><span title="${esc(x.l)}">${esc(x.l)}</span><span class="tk" style="--z:${z.toFixed(1)}%"><b style="left:${l.toFixed(1)}%;width:${Math.max(.6, w).toFixed(1)}%"></b></span><em>${x.mu ? '—' : fmtv(x.v)}</em></div>`; }).join('')}</div>`;
}
function signals() {
  const now = ago(0), d182 = ago(182), d365 = ago(365), d547 = ago(547), d730 = ago(730), d90 = ago(90);
  const out = [];
  // 1. momentum: last 6 months vs the 6 before, per technology
  const mo = D.ts.map((t) => { const rs = D.ro.filter((r) => r._t.includes(t.k)); const a = sum(rs.filter((r) => r.d >= d182)), b = sum(rs.filter((r) => r.d >= d365 && r.d < d182)); return {t, a, b, g: b ? a / b - 1 : null, thin: a + b < 3e8 || !b}; });
  const solid = mo.filter((x) => !x.thin).sort((p, q) => q.g - p.g), lead = solid[0], lag = solid[solid.length - 1];
  if (lead) out.push({id: 'momentum', k: 'Momentum', big: lead.g >= 1 ? (lead.g + 1).toFixed(1) + '×' : pct(lead.g), sub: SHORT[lead.t.k] + ', 6 months vs prior 6', up: lead.g >= 0, s: lvl(lead.g, .3, 1),
    h: `${esc(lead.t.n)} is accelerating fastest: ${usd(lead.a)} in the last six months, ${lead.g >= 1 ? (lead.g + 1).toFixed(1) + '× ' : pct(lead.g) + ' on '}the six months before.`,
    p: `Capital raised in the last six months against the six months before, for each frontier technology. ${lag && lag !== lead ? `${esc(SHORT[lag.t.k])} is cooling most (${pct(lag.g)}).` : ''} Technologies with under $300M across both windows are greyed out as too thin to read.`,
    go: `<button class="lnk" type="button" data-thf="${lead.t.k}">See ${esc(SHORT[lead.t.k])} rounds →</button>`,
    v: `<h4>Change in capital raised, last 6 months vs the 6 before</h4>` + dvBars(mo.slice().sort((p, q) => (q.thin ? -9 : q.g) - (p.thin ? -9 : p.g)).map((x) => ({l: SHORT[x.t.k], v: x.thin ? 0 : Math.min(x.g, 4), hi: x === lead, mu: x.thin, c: x.t.k === 'agents' ? '#1d4f91' : x.t.col})), (v) => (v >= 4 ? '>+400%' : pct(v)))});
  // 2. typical round vs headline total
  const months = []; { const dd = new Date(); for (let i = 23; i >= 0; i--) { const x = new Date(dd.getFullYear(), dd.getMonth() - i, 1); months.push(`${x.getFullYear()}-${pad(x.getMonth() + 1)}`); } }
  const byM = new Map(months.map((m) => [m, []])); for (const r of D.ro) if (r.a && byM.has(r.m)) byM.get(r.m).push(r.a);
  const med3 = (ms) => median(ms.flatMap((m) => byM.get(m)));
  const mNow = med3(months.slice(20, 23)), mYr = med3(months.slice(8, 11)), yoy = mYr ? mNow / mYr - 1 : null;
  const r90 = D.ro.filter((r) => r.d >= d90 && r.a).sort((p, q) => q.a - p.a), top5 = sum(r90.slice(0, 5)) / (sum(r90) || 1);
  const last12 = months.slice(12, 23), meds = last12.map((m) => median(byM.get(m))), tots = last12.map((m) => byM.get(m).reduce((t, x) => t + x, 0));
  if (yoy != null) out.push({id: 'typical', k: 'Typical round', big: usd(mNow), sub: `${pct(yoy)} vs a year ago`, up: yoy >= 0, s: lvl(yoy, .15, .4),
    h: top5 > .5 ? `Headlines are driven by mega-rounds: the five biggest deals took ${Math.round(top5 * 100)}% of all capital in the last 90 days.` : `The boom is broad: the five biggest deals took only ${Math.round(top5 * 100)}% of capital in the last 90 days.`,
    p: `Look past the giants: the typical (median) disclosed AI round over the last three months is ${usd(mNow)}, ${yoy >= 0 ? 'up' : 'down'} ${Math.abs(Math.round(yoy * 100))}% on the same months a year ago. That is the number that reflects what most founders can raise.`,
    go: `<a class="lnk" href="#funding">See every round →</a>`,
    v: lineChart(last12, [{vals: tots, col: '#d4d4d0', bars: true, name: 'Total capital (grey bars)'}, {vals: meds, col: '#d99a12', name: 'Median round (gold line)'}])});
  // 3. repeat raisers
  const rep = [];
  for (const [, rs] of D.byName) { const yr = rs.filter((r) => r.d >= d365 && r.a); if (yr.length >= 2) { const days = new Set(yr.map((r) => r.d.slice(0, 7))); if (days.size >= 2) rep.push({n: yr[0].n, rs: yr, t: sum(yr)}); } }
  let prevRep = 0; for (const [, rs] of D.byName) { const yr = rs.filter((r) => r.d >= d730 && r.d < d365 && r.a); if (new Set(yr.map((r) => r.d.slice(0, 7))).size >= 2) prevRep++; }
  rep.sort((p, q) => q.t - p.t);
  if (rep.length) { const ch = prevRep ? rep.length / prevRep - 1 : 1; out.push({id: 'repeat', k: 'Raised twice', big: fmt(rep.length), sub: 'companies in 12 months', up: true, s: rep.length >= 15 ? (ch >= .3 ? 3 : 2) : 1,
    h: `${fmt(rep.length)} AI companies raised two or more rounds in the past 12 months: investors' clearest vote of confidence.`,
    p: `A second round within a year usually means the first money was put to work fast and insiders wanted more. ${prevRep ? `That compares with ${fmt(prevRep)} companies in the year before.` : ''} The chart shows the biggest of them; each dot is a round, sized by amount.`,
    go: `<a class="lnk" href="#companies">See all companies →</a>`,
    v: timeline(rep.slice(0, 7), d365, now)}); }
  // 4. early-stage share (robust to news coverage growth)
  const EARLY = /^(pre-seed|seed|series a)$/i, LATEST = /^(series [b-z]|series e\+|growth)/i;
  const qs = QK; const share = qs.map((q) => { const rs = D.ro.filter((r) => qOf(r.d) === q); const e = rs.filter((r) => EARLY.test(r.s || '')).length, l = rs.filter((r) => LATEST.test(r.s || '')).length; return {q, e, l, sh: e + l ? e / (e + l) : 0}; });
  const recent = (share[6].e + share[7].e) / ((share[6].e + share[6].l + share[7].e + share[7].l) || 1), before = (share[2].e + share[3].e) / ((share[2].e + share[2].l + share[3].e + share[3].l) || 1), pts = (recent - before) * 100;
  out.push({id: 'early', k: 'Early-stage share', big: Math.round(recent * 100) + '%', sub: Math.abs(pts) < 1 ? 'flat on a year ago' : `${pts >= 0 ? '+' : '−'}${Math.abs(Math.round(pts))} pt${Math.abs(Math.round(pts)) === 1 ? '' : 's'} in a year`, up: pts >= 0, s: lvl(pts, 3, 8),
    h: Math.abs(pts) < 3 ? `Early-stage share is holding steady at ${Math.round(recent * 100)}% of staged deals: no shift in the mix yet.` : pts >= 0 ? `A new wave is forming: early rounds are ${Math.round(recent * 100)}% of staged deals, up ${Math.abs(Math.round(pts))} points on a year ago.` : `The market is maturing: early rounds are ${Math.round(recent * 100)}% of staged deals, down ${Math.abs(Math.round(pts))} points on a year ago.`,
    p: `Pre-seed, seed and Series A rounds as a share of all rounds with a disclosed stage, by quarter. We use the share rather than the count because news coverage grows over time; the mix is not fooled by that.`,
    go: `<a class="lnk" href="#funding">See rounds by stage →</a>`,
    v: `<h4>Early-stage share of staged rounds, by quarter</h4>` + stackBars(share)});
  // 5. smart money
  const topVC = D.fi.filter((f) => /^VC/.test(f.t) && !/news/.test(f.t)).sort((p, q) => q.a - p.a).slice(0, 10).map((f) => f.f.toLowerCase());
  const post = D.co.filter((r) => r.e), sm = post.filter((r) => { const inv = String(r.i || '').toLowerCase(); return topVC.some((f) => inv.includes(f)); });
  if (sm.length >= 30) {
    const ow = D.ts.map((t) => { const a = sm.filter((r) => r._t.includes(t.k)).length / sm.length, b = post.filter((r) => r._t.includes(t.k)).length / post.length; return {t, d: (a - b) * 100, a, b}; }).sort((p, q) => q.d - p.d);
    const o = ow[0];
    out.push({id: 'smart', k: 'Smart money', big: SHORT[o.t.k], sub: `${o.d >= 0 ? '+' : '−'}${Math.abs(o.d).toFixed(1)} pts overweight`, up: true, s: lvl(o.d, 2, 5),
      h: `The most active venture firms are leaning into ${esc(o.t.n.toLowerCase())}: ${Math.round(o.a * 100)}% of their AI bets, against ${Math.round(o.b * 100)}% across the market.`,
      p: `We compare the post-ChatGPT AI portfolio of the ten most active venture firms we follow (${fmt(sm.length)} companies) with all ${fmt(post.length)} post-ChatGPT AI startups. Positive means they back that technology more than the market does.`,
      go: `<button class="lnk" type="button" data-th="${o.t.k}">See ${esc(SHORT[o.t.k])} companies →</button>`,
      v: `<h4>Top-10 VCs' mix minus the market's, percentage points</h4>` + dvBars(ow.map((x, i) => ({l: SHORT[x.t.k], v: x.d, hi: i === 0, c: x.t.k === 'agents' ? '#1d4f91' : x.t.col})), (v) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1))});
  }
  return out;
}
function lineChart(keys, series) {
  const W = 600, Hh = 190, n = keys.length, bw = W / n;
  let s = '';
  for (const se of series) {
    const max = Math.max(1, ...se.vals);
    if (se.bars) se.vals.forEach((v, i) => { const h = v / max * (Hh - 10); s += `<rect x="${(i * bw + bw * .2).toFixed(1)}" y="${(Hh - h).toFixed(1)}" width="${(bw * .6).toFixed(1)}" height="${h.toFixed(1)}" fill="${se.col}"><title>${esc(keys[i])}: ${usd(v)} total</title></rect>`; });
    else { const pts = se.vals.map((v, i) => [i * bw + bw / 2, Hh - 8 - v / max * (Hh - 30)]); s += `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('')}" fill="none" stroke="${se.col}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>` + pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#fff" stroke="${se.col}" stroke-width="2" vector-effect="non-scaling-stroke"><title>${esc(keys[i])}: median ${usd(se.vals[i])}</title></circle>`).join(''); }
  }
  const lab = (k) => new Date(k + '-01T00:00:00Z').toLocaleDateString('en-US', {month: 'short', year: '2-digit', timeZone: 'UTC'});
  return `<div class="lc"><div class="lg">${series.map((se) => `<span><i style="background:${se.col}"></i>${esc(se.name)}</span>`).join('')}</div><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" aria-hidden="true">${s}</svg><div class="ax"><span>${lab(keys[0])}</span><span>${lab(keys[Math.floor(n / 2)])}</span><span>${lab(keys[n - 1])}</span></div></div>`;
}
function timeline(rows, from, to) {
  const t0 = Date.parse(from), t1 = Date.parse(to), max = Math.max(...rows.flatMap((r) => r.rs.map((x) => x.a)));
  const lab = (s) => new Date(s + 'T00:00:00Z').toLocaleDateString('en-US', {month: 'short', year: '2-digit', timeZone: 'UTC'});
  return `<h4>Rounds in the last 12 months, biggest repeat raisers</h4><div class="tl">${rows.map((r) => { const idx = coIndex.get(String(r.n).toLowerCase()); return `<div class="r">${idx != null ? `<button type="button" data-co="${idx}">${esc(r.n)}</button>` : `<span>${esc(r.n)}</span>`}<span class="tk">${r.rs.map((x) => { const sz = 8 + 16 * Math.sqrt(x.a / max); return `<i style="left:${((Date.parse(x.d) - t0) / (t1 - t0) * 100).toFixed(1)}%;width:${sz.toFixed(0)}px;height:${sz.toFixed(0)}px" title="${esc(day(x.d))}: ${usd(x.a)}${x.s ? ' ' + esc(x.s) : ''}"></i>`; }).join('')}</span><em>${usd(r.t)}</em></div>`; }).join('')}<div class="ax"><span></span><span><span>${lab(from)}</span><span>${lab(to)}</span></span><span></span></div></div>`;
}
function stackBars(share) {
  return `<div class="sb">${share.map((x, i) => `<div class="c${i >= 6 ? ' hi' : ''}" title="${esc(x.q)}: ${x.e} early, ${x.l} later-stage rounds"><div class="v">${Math.round(x.sh * 100)}%</div><div class="bx"><b style="height:${(x.sh * 100).toFixed(1)}%;background:${i >= 6 ? '#d99a12' : '#e9cf94'}"></b><b style="height:${(100 - x.sh * 100).toFixed(1)}%;background:#ecece9"></b></div><div class="k">${esc(x.q.replace('-', ' '))}</div></div>`).join('')}</div>`;
}
function renderSignals() {
  const S = signals();
  $('#sg-strip').innerHTML = S.map((x) => `<a href="#sig-${x.id}" data-sig="${x.id}"><span>${esc(x.k)}</span><strong>${esc(x.big)}</strong><em class="${x.up ? 'up' : 'dn'}">${esc(x.sub)}</em></a>`).join('');
  $('#sigs').innerHTML = S.map((x, i) => `<article class="sig" id="sig-${x.id}"><div><div class="st"><span class="sn">${pad(i + 1)}</span>${strength(x.s)}</div><h2>${x.h}</h2><p>${x.p}</p>${x.go}</div><div class="sv">${x.v}</div></article>`).join('');
}
document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-sig]'); if (a) { e.preventDefault(); const t = document.getElementById('sig-' + a.dataset.sig); if (t) t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); } });

/* ---------- home ---------- */
function buildNet() {
  for (const e of document.querySelectorAll('[data-icon]')) e.innerHTML = svgI(e.dataset.icon);
  const el = $('#agentnet'); if (!el) return;
  const ring = ['models', 'humanoid', 'autonomy', 'quantum', 'compute', 'defense', 'bio'];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = ring.map((k, i) => { const a = (-90 + i * 360 / ring.length) * Math.PI / 180; return {k, x: 50 + 38 * Math.cos(a), y: 50 + 38 * Math.sin(a)}; });
  let lines = '';
  P.forEach((p, i) => { const q = P[(i + 1) % P.length]; lines += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="var(--line2)" stroke-dasharray="1 1.2" vector-effect="non-scaling-stroke"/>`; });
  P.forEach((p, i) => { const d = `M50 50L${p.x.toFixed(2)} ${p.y.toFixed(2)}`; lines += `<path d="${d}" stroke="${THK[p.k].col}" stroke-opacity=".45" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>`; if (!still) lines += `<circle r=".9" fill="${THK[p.k].col}"><animateMotion dur="${(3 + i * .4).toFixed(1)}s" begin="${(i * .5).toFixed(1)}s" repeatCount="indefinite" path="${d}"/></circle>`; });
  el.innerHTML = `<svg class="lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>` +
    `<button class="nd hub" type="button" data-th="agents" style="left:50%;top:50%;--c:#111"><span class="c">${svgI('agents')}</span><b>AI agents</b></button>` +
    P.map((p) => `<button class="nd" type="button" data-th="${p.k}" style="left:${p.x}%;top:${p.y}%;--c:${THK[p.k].col}"><span class="c">${svgI(p.k)}</span><b>${esc(SHORT[p.k])}</b></button>`).join('');
  for (const e of document.querySelectorAll('[data-icon]')) e.innerHTML = svgI(e.dataset.icon);
}
function renderHome() {
  const post = D.co.filter((r) => r.e);
  const nInv = D.fi.filter((f) => f.a > 0).length;
  $('#h-stats').innerHTML = [[fmt(post.length), 'AI startups launched since ChatGPT'], [usd(sum(D.ro)), 'capital disclosed since ChatGPT'], [fmt(D.ro.length), 'funding rounds tracked'], [fmt(nInv), 'venture, accelerator and private-equity investors followed']].map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('');
  const tile = (t, c) => `<button class="tech" type="button" data-th="${t.k}" style="--c:${c}"><span class="art">${svgI(t.k)}</span><span class="tx"><b>${esc(t.n)}</b><p>${esc(t.s)}</p><span class="k"><span>Raised, last 12 months</span><strong>${usd(t.c12)}</strong></span></span></button>`;
  $('#h-tech').innerHTML = D.ts.filter((t) => t.k !== 'agents').map((t) => tile(t, t.col)).join('') + tile(D.ts.find((x) => x.k === 'agents'), '#111');
  const ag = D.ts.find((x) => x.k === 'agents');
  $('#h-astats').innerHTML = `<div><strong>${fmt(ag.cnt)}</strong><span>agent startups</span></div><div><strong>${usd(ag.c12)}</strong><span>raised, last 12 months</span></div><div><strong>${ag.g == null ? '—' : (ag.g >= 1 ? (ag.g + 1).toFixed(1) + '×' : pct(ag.g))}</strong><span>vs the year before</span></div>`;
  $('#h-aq').innerHTML = qbars(ag.q8, 'var(--ink)') + '<div class="vcap">Capital raised by AI agent startups, last 8 quarters</div>';
  const al = D.co.filter((r) => r.e && r._t.includes('agents')).sort((a, b) => b.hs - a.hs).slice(0, 6);
  $('#h-alist').innerHTML = al.map((r) => `<button type="button" data-co="${r._i}"><span class="mono" style="background:${kc(r.c)}">${esc(initials(r.n))}</span><span><b>${esc(r.n)}</b><div class="one">${esc(r.o || r.c || '')}</div></span><span class="num">${usd(r.tr)}</span></button>`).join('');
}

/* ---------- small visuals ---------- */
const QK = (() => { const out = [], d = new Date(); let y = d.getFullYear(), q = Math.floor(d.getMonth() / 3) - 1; if (q < 0) { q = 3; y--; } for (let i = 0; i < 8; i++) { out.unshift(`${y}-Q${q + 1}`); if (--q < 0) { q = 3; y--; } } return out; })();
const qOf = (d) => (d ? `${d.slice(0, 4)}-Q${Math.floor((+d.slice(5, 7) - 1) / 3) + 1}` : '');
function qSeries(rs) { const m = new Map(QK.map((k) => [k, 0])); for (const r of rs) { const k = qOf(r.d); if (m.has(k)) m.set(k, m.get(k) + (r.a || 0)); } return QK.map((k) => m.get(k)); }
function mSeries(rs, n) { const keys = [], d = new Date(); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); keys.push(`${x.getFullYear()}-${pad(x.getMonth() + 1)}`); } const m = new Map(keys.map((k) => [k, 0])); for (const r of rs) if (m.has(r.m)) m.set(r.m, m.get(r.m) + (r.a || 0)); return keys.map((k) => m.get(k)); }
function qbars(vals, col = 'var(--gl)', h = 44) { const max = Math.max(1, ...vals), n = vals.length, w = n * 10; return `<svg class="qb" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${vals.map((v, i) => { const bh = Math.max(1, v / max * (h - 2)); return `<rect x="${i * 10 + 1.5}" y="${(h - bh).toFixed(1)}" width="7" height="${bh.toFixed(1)}" fill="${col}" fill-opacity="${(.3 + .7 * (i + 1) / n).toFixed(2)}"/>`; }).join('')}</svg>`; }
function sline(vals, col = 'var(--gl)') { const max = Math.max(...vals), min = Math.min(...vals), n = vals.length, w = 100, h = 40; const pts = vals.map((v, i) => [i / (n - 1) * w, h - 3 - (v - min) / ((max - min) || 1) * (h - 8)]); return `<svg class="sl" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${h} ${pts.map((p) => 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')} L${w} ${h}Z" fill="${col}" fill-opacity=".1"/><path d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`; }
function mbars(items) { const max = Math.max(1, ...items.map((x) => x.v)); return `<div class="mbars">${items.map((x) => `<div class="mb${x.hi ? ' hi' : ''}"><span title="${esc(x.l)}">${esc(x.l)}</span><i><b style="width:${Math.max(2, x.v / max * 100)}%${x.c ? ';background:' + x.c : ''}"></b></i><em>${x.t}</em></div>`).join('')}</div>`; }
const initials = (n) => String(n || '?').replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
let heroM = [];
function drawHero() {
  const el = $('#hchart'); if (!el || !heroM.length || !el.clientWidth) return;
  const W = el.clientWidth, H = el.clientHeight || 240, mt = 28, mb = 26, ml = 0, mr = 0, ih = H - mt - mb, n = heroM.length, bw = W / n;
  const max = Math.max(1, ...heroM.map((d) => d.a)), cut = n - 12;
  let s = `<svg role="img" aria-label="AI capital disclosed each month since December 2022">`;
  for (const f of [.5, 1]) { const y = mt + ih - ih * f; s += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="0" y="${y - 6}">${usd(max * f)}</text>`; }
  heroM.forEach((d, i) => { const h = Math.max(1, ih * d.a / max); s += `<rect x="${(i * bw + bw * .18).toFixed(1)}" y="${(mt + ih - h).toFixed(1)}" width="${(bw * .64).toFixed(1)}" height="${h.toFixed(1)}" fill="${i >= cut ? 'var(--gl)' : 'var(--line2)'}"><title>${esc(d.k)}: ${usd(d.a)}</title></rect>`; });
  heroM.forEach((d, i) => { if ((d.k.endsWith('-01') && i > 2) || i === 0) s += `<text x="${(i * bw + bw / 2).toFixed(1)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : 'middle'}">${i === 0 ? 'Dec 2022' : d.k.slice(0, 4)}</text>`; });
  s += `<text x="${W}" y="${mt - 12}" text-anchor="end" style="fill:var(--gl);font-weight:600">Last 12 months: ${usd(sum(heroM.slice(cut)))}</text>`;
  el.innerHTML = s + '</svg>';
}

/* ---------- overview ---------- */
function renderOverview() {
  const post = D.co.filter((r) => r.e);
  const k = kpis(D.ro);
  const cats = [...capByCat(ago(365)).values()].sort((a, b) => b.a - a.a);
  const topCat = cats.find((c) => c.c !== 'Other AI') || cats[0];
  $('#lede').innerHTML = `The radar follows <b>${fmt(post.length)}</b> AI, robotics, autonomy and quantum startups launched since ChatGPT. In the last 30 days, <b>${fmt(k.n30)}</b> AI rounds disclosed <b>${usd(k.u30)}</b>${k.uch == null ? '' : `, ${k.uch >= 0 ? 'up' : 'down'} ${Math.abs(Math.round(k.uch * 100))}% on the month before`}. Over the past year the most money went to <b>${esc(topCat ? topCat.c : '—')}</b>.`;
  { const m = new Map(); for (const r of D.ro) m.set(r.m, (m.get(r.m) || 0) + (r.a || 0)); const out = []; const now = new Date(); let y = 2022, mo = 12; while (y < now.getFullYear() || (y === now.getFullYear() && mo <= now.getMonth() + 1)) { const kk = `${y}-${pad(mo)}`; out.push({k: kk, a: m.get(kk) || 0}); if (++mo > 12) { mo = 1; y++; } } heroM = out; drawHero(); }
  const n7 = D.co.filter((r) => r.nw && r.fs >= ago(7)).length;
  const tot = sum(D.ro);
  $('#figs').innerHTML = [
    ['AI startups since ChatGPT', fmt(post.length), `of ${fmt(D.co.length)} AI companies tracked`],
    ['New on the radar, 7 days', fmt(n7), 'first spotted by the daily crawl'],
    ['Rounds, last 30 days', fmt(k.n30), chg(k.nch, fmt(k.np))],
    ['Capital, last 30 days', usd(k.u30), chg(k.uch, usd(k.up))],
    ['Median round, 30 days', usd(k.med), 'rounds with a disclosed amount'],
    ['Disclosed since ChatGPT', usd(tot), `${fmt(D.ro.length)} rounds tracked`],
  ].map(([a, b, c], i) => `<div class="fig1${i % 2 ? ' icefig' : ''}"><div class="k">${a}</div><div class="v">${b}</div><div class="d">${c}</div></div>`).join('');
  $('#hotcards').innerHTML = post.slice().sort((a, b) => b.hs - a.hs).slice(0, 8).map((r) => `<button class="co" type="button" data-co="${r._i}"><span class="hd"><span class="who"><span class="mono" style="background:${kc(r.c)}">${esc(initials(r.n))}</span><span><b>${esc(r.n)}</b><br>${catTag(r.c)}</span></span>${score(r.hs)}</span><span class="o">${esc(r.o || '')}</span><span class="ft"><span>${r.st ? esc(r.st) + ' · ' + day(r.sd) : 'No round on record'}</span><span class="num">${usd(r.tr)}</span></span></button>`).join('');
  const fmax = Math.max(1, ...D.ts.map((t) => t.c12));
  $('#fstrip').innerHTML = `<div class="row hd"><span></span><span>Technology</span><span class="c">Startups</span><span>Capital, last 12 months</span><span class="c">vs year before</span><span></span></div>` + D.ts.map((t) => `<button class="row" type="button" data-th="${t.k}"><span class="ri" style="color:${t.col}">${svgI(t.k)}</span><b>${esc(t.n)}</b><span class="c">${fmt(t.cnt)}</span><span class="cb"><i><b style="width:${Math.max(1.5, t.c12 / fmax * 100)}%;background:${t.col}"></b></i><span>${usd(t.c12)}</span></span><span class="c">${t.g == null ? '<span class="mute">—</span>' : `<span class="${t.g >= 0 ? 'up' : 'dn'}">${t.g >= 1 ? (t.g + 1).toFixed(1) + '×' : pct(t.g)}</span>`}</span><span class="go">→</span></button>`).join('');
  renderBrief(k);
  const cnt = new Map(); for (const r of post) cnt.set(r.c, (cnt.get(r.c) || 0) + 1);
  const cap = capByCat(ago(365)), cmax = Math.max(1, ...cnt.values());
  $('#cattiles').innerHTML = CATS.filter((c) => cnt.get(c)).sort((a, b) => cnt.get(b) - cnt.get(a)).map((c) => `<button class="tile" type="button" data-cat="${esc(c)}"><span class="t"><i style="background:${kc(c)}"></i>${esc(c)}</span><span class="n">${fmt(cnt.get(c))}</span><span class="s">${cap.get(c) ? usd(cap.get(c).a) + ' raised in 12 months' : 'no disclosed rounds in 12 months'}</span><span class="tb"><b style="width:${Math.max(2, cnt.get(c) / cmax * 100)}%;background:${kc(c)}"></b></span></button>`).join('');
  $('#latest').innerHTML = D.ro.slice(0, 8).map((r) => `<li><span class="mute num">${day(r.d).replace(/, \d{4}$/, '')}</span><span>${coLink(r.n, r.u)}<span class="one" style="margin:0">${esc(r.s || '')}${r.li ? ' · ' + esc(r.li) : ''}</span></span><strong class="num">${usd(r.a)}</strong></li>`).join('');
  const fl = D.fi.filter((f) => f.pc > 0).sort((a, b) => b.pc - a.pc).slice(0, 10);
  $('#topfirms').innerHTML = fl.map((f) => bar(f.f, f.pc, fl[0].pc, `<strong>${fmt(f.pc)}</strong>`, tcol(f.t), `data-firm="${esc(f.f)}" role="button" tabindex="0"`)).join('');
}
function renderBrief(k) {
  const ts = D.ts.slice(), top = ts.sort((a, b) => b.c12 - a.c12)[0];
  const fast = D.ts.filter((t) => t.cp && t.c12 >= 1e9).sort((a, b) => b.g - a.g)[0];
  const big = D.ro.filter((r) => r.d >= ago(30) && r.a).sort((a, b) => b.a - a.a)[0];
  const firm = D.fi.filter((f) => f.pc > 0).sort((a, b) => b.pc - a.pc)[0];
  const yc = D.yc.filter((r) => r.n >= 20), last = yc[yc.length - 1], pre = yc.filter((r) => !r.pc).pop();
  const thl = (t) => `<button class="lnk" type="button" data-th="${t.k}" style="font-size:inherit">${esc(t.n)}</button>`;
  const tl = D.ts.slice().sort((a, b) => b.c12 - a.c12).slice(0, 4);
  const rb = D.ro.filter((r) => r.d >= ago(30) && r.a).sort((a, b) => b.a - a.a).slice(0, 4);
  const fl = D.fi.filter((f) => f.pc > 0).sort((a, b) => b.pc - a.pc).slice(0, 4);
  const m12 = mSeries(D.ro, 12);
  const items = [
    [`<b>${usd(k.u30)} went into ${fmt(k.n30)} AI rounds in the last 30 days</b>${k.uch == null ? '.' : `, ${k.uch >= 0 ? 'up' : 'down'} ${Math.abs(Math.round(k.uch * 100))}% on the month before.`} <span class="mute">The median disclosed round was ${usd(k.med)}.</span>`, qbars(m12) + '<div class="vcap">Capital by month, last 12 months</div>'],
    top ? [`<b>${thl(top)} drew the most capital of any frontier technology</b>: ${usd(top.c12)} over the last 12 months across ${fmt(top.r12.length)} rounds.`, mbars(tl.map((t, i) => ({l: SHORT[t.k], v: t.c12, t: usd(t.c12), hi: i === 0, c: i === 0 ? t.col : ''})))] : null,
    fast ? [`<b>${thl(fast)} is growing fastest</b>, with ${usd(fast.c12)} raised in 12 months, ${(fast.g + 1).toFixed(1)}× the year before.`, mbars([{l: 'Year before', v: fast.cp, t: usd(fast.cp)}, {l: 'Last 12 months', v: fast.c12, t: usd(fast.c12), hi: true, c: fast.col}])] : null,
    big ? [`<b>The largest round this month: ${coLink(big.n, big.u)} raised ${usd(big.a)}</b>${big.s ? ' (' + esc(big.s) + ')' : ''}${big.li ? ', led by ' + esc(big.li) : ''}.`, mbars(rb.map((r, i) => ({l: r.n, v: r.a, t: usd(r.a), hi: i === 0})))] : null,
    firm ? [`<b>${esc(firm.f)} has backed the most post-ChatGPT AI startups</b> on the radar: <button class="lnk" type="button" data-firm="${esc(firm.f)}" style="font-size:inherit">${fmt(firm.pc)} companies</button>.`, mbars(fl.map((f, i) => ({l: f.f, v: f.pc, t: fmt(f.pc), hi: i === 0})))] : null,
    last && pre ? [`<b>AI is now ${Math.round(last.sh * 100)}% of Y Combinator's ${esc(last.bn)} batch</b>, up from ${Math.round(pre.sh * 100)}% before ChatGPT.`, sline(yc.map((r) => r.sh)) + `<div class="vcap">AI share of each YC batch, ${esc(yc[0].b)} to ${esc(last.b)}</div>`] : null,
  ].filter(Boolean);
  $('#brief').innerHTML = items.map(([x, v]) => `<li><span>${x}</span><div class="viz">${v}</div></li>`).join('');
}
function coLink(name, url) {
  const idx = coIndex.get(String(name).toLowerCase());
  if (idx != null) return `<button class="nm" type="button" data-co="${idx}">${esc(name)}</button>`;
  const u = safe(url);
  return u ? `<a class="nm" href="${esc(u)}" target="_blank" rel="noopener">${esc(name)}</a>` : `<b>${esc(name)}</b>`;
}
const coIndex = new Map();
const tcol = (t) => (String(t).startsWith('Accelerator') ? 'var(--k2)' : String(t).startsWith('Private equity') ? 'var(--or)' : 'var(--gl)');

/* ---------- frontier ---------- */
function themeStats() {
  const a = ago(365), b = ago(730);
  return THEMES.map((t, i) => {
    const co = D.co.filter((r) => r._t.includes(t.k)), rs = D.ro.filter((r) => r._t.includes(t.k));
    const r12 = rs.filter((r) => r.d >= a), rp = rs.filter((r) => r.d >= b && r.d < a), c12 = sum(r12), cp = sum(rp);
    return {...t, i, cnt: co.length, post: co.filter((r) => r.e).length, r12, c12, cp, g: cp ? c12 / cp - 1 : null, q8: qSeries(rs), lead: co.slice().sort((x, y) => (y.tr || 0) - (x.tr || 0)).slice(0, 3)};
  });
}
function renderFrontier() {
  $('#fr-grid').innerHTML = D.ts.map((t) => `<article class="fcard"><div class="top2"><span class="ficon" style="color:${t.col};background:color-mix(in srgb,${t.col} 12%,#fff)">${svgI(t.k)}</span><span>${pad(t.i + 1)}${t.g == null ? '' : ' · ' + growth(t.g)}</span></div>
  <h3>${esc(t.n)}</h3><p>${esc(t.s)}</p>
  <div class="fstats"><div><span>Startups</span><strong>${fmt(t.cnt)}</strong></div><div><span>12-mo capital</span><strong>${usd(t.c12)}</strong></div><div><span>12-mo rounds</span><strong>${fmt(t.r12.length)}</strong></div></div>
  <div>${qbars(t.q8, t.col)}<div class="vcap">Capital by quarter, last 8 quarters</div></div>
  <p class="leaders">Most funded: ${t.lead.filter((r) => r.tr).map((r) => `<button type="button" data-co="${r._i}">${esc(r.n)}</button>`).join(', ') || 'no disclosed rounds yet'}</p>
  <div class="acts"><button class="lnk" type="button" data-th="${t.k}">${fmt(t.cnt)} companies →</button><button class="lnk m" type="button" data-thf="${t.k}">Funding rounds</button></div></article>`).join('');
  drawFr();
}
const growth = (g) => (g == null ? '' : g >= 1 ? (g + 1).toFixed(g >= 9 ? 0 : 1) + '× last year' : pct(g) + ' on last year');
function drawFr() {
  const el = $('#fr-map'); if (!el || !D.ts || !el.clientWidth) return;
  const pts = D.ts.filter((t) => t.c12 > 0);
  if (!pts.length) { el.innerHTML = ''; return; }
  const W = el.clientWidth, H = el.clientHeight || 420, ml = 56, mr = 24, mt = 24, mb = 44, iw = W - ml - mr, ih = H - mt - mb;
  const rat = (t) => (t.cp ? t.c12 / t.cp : 32);
  const lx = pts.map((t) => Math.log10(t.c12)), x0 = Math.floor(Math.min(...lx) - .2), x1 = Math.ceil(Math.max(...lx) + .2);
  const ly = pts.map((t) => Math.log2(rat(t))), y0 = Math.min(-1, Math.floor(Math.min(...ly)) - .5), y1 = Math.max(2, Math.ceil(Math.max(...ly)) + .5);
  const X = (v) => ml + iw * (Math.log10(v) - x0) / (x1 - x0), Y = (l) => mt + ih - ih * (l - y0) / (y1 - y0), cmax = Math.max(...pts.map((t) => t.cnt));
  let s = `<svg role="img" aria-label="Frontier themes by capital raised in the last 12 months and its multiple of the year before">`;
  for (let e = x0; e <= x1; e++) s += `<line class="gl" x1="${X(10 ** e)}" x2="${X(10 ** e)}" y1="${mt}" y2="${mt + ih}"/><text x="${X(10 ** e)}" y="${H - 22}" text-anchor="middle">${usd(10 ** e)}</text>`;
  for (let l = Math.ceil(y0); l <= y1; l++) s += `<line class="gl" x1="${ml}" x2="${W - mr}" y1="${Y(l)}" y2="${Y(l)}" ${l === 0 ? 'style="stroke:var(--mute)" stroke-dasharray="4 4"' : ''}/><text x="${ml - 8}" y="${Y(l) + 4}" text-anchor="end">${l < 0 ? '½' + (l < -1 ? '^' + -l : '') : 2 ** l}×</text>`;
  const labs = [];
  for (const t of pts.slice().sort((a, b) => b.cnt - a.cnt)) {
    const cx = X(t.c12), cy = Y(Math.log2(rat(t))), r = 8 + 24 * Math.sqrt(t.cnt / cmax), right = cx < W - 170;
    s += `<g data-th="${t.k}" style="cursor:pointer"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${t.col}" fill-opacity=".28" stroke="${t.col}" stroke-width="1.5"><title>${esc(t.n)}: ${usd(t.c12)} in 12 months, ${t.cp ? growth(t.g) : 'no disclosed rounds the year before'}, ${fmt(t.cnt)} startups</title></circle></g>`;
    labs.push({k: t.k, x: right ? cx + r + 6 : cx - r - 6, y: cy + 4, right});
  }
  labs.sort((a, b) => a.y - b.y);
  for (let i = 0; i < labs.length; i++) for (let j = 0; j < i; j++) { const a = labs[j], b = labs[i]; if (a.right === b.right && Math.abs(a.x - b.x) < 130 && Math.abs(a.y - b.y) < 17) b.y = a.y + 17; }
  for (const l of labs) s += `<text class="lbl" data-th="${l.k}" style="cursor:pointer" x="${l.x}" y="${l.y}" text-anchor="${l.right ? 'start' : 'end'}">${esc(SHORT[l.k])}</text>`;
  s += `<text x="${W - mr}" y="${H - 2}" text-anchor="end" style="font-size:12px">Capital disclosed, last 12 months (log scale) →</text><text transform="translate(14 ${mt + ih / 2}) rotate(-90)" text-anchor="middle" style="font-size:12px">Multiple of the year before</text>`;
  el.innerHTML = s + '</svg>';
}

/* ---------- strategies ---------- */
function renderStrategies() {
  const since = ago(365);
  $('#sg-list').innerHTML = STRATS.map((x, i) => {
    const m = D.co.filter(x.fn), names = new Set(m.map((r) => String(r.n).toLowerCase()));
    const rr = D.ro.filter((r) => r.d >= since && names.has(String(r.n).toLowerCase()));
    const top = m.slice().sort(sorters[x.sort]).slice(0, 5);
    const val = (r) => (x.sort === 'r9' ? usd(r.r9) : x.sort === 'hot' ? `${Math.round(r.hs)} <span class="mute" style="font-weight:400">score</span>` : usd(r.tr));
    return `<article class="strat"><div class="l"><span class="no">${pad(i + 1)}</span><h3>${esc(x.n)}</h3>
    <p class="meta">${x.tags.map(esc).join(' · ')}</p>
    <p class="th">${esc(x.th)}</p>
    <div><h3 style="font-size:14px;margin-bottom:8px">What the screen looks for</h3><ul class="sig">${x.sig.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div><button class="lnk" type="button" data-sg="${x.k}">Run this screen · ${fmt(m.length)} companies →</button></div></div>
    <div class="r"><div class="smini"><div><span>Companies</span><strong>${fmt(m.length)}</strong></div><div><span>Raised, 12 months</span><strong>${usd(sum(rr))}</strong></div><div><span>Median round</span><strong>${usd(median(rr.map((r) => r.a)))}</strong></div></div>
    <div>${qbars(qSeries(D.ro.filter((r) => names.has(String(r.n).toLowerCase()))), x.col)}<div class="vcap">Capital raised by these companies, last 8 quarters</div></div>
    <div><h3 style="font-size:14px;margin-bottom:4px">Top of the screen today</h3><ul class="slist">${top.map((r) => `<li><span><button class="nm" type="button" data-co="${r._i}">${esc(r.n)}</button><div class="one">${esc(r.c || '')}${r.st ? ' · ' + esc(r.st) : ''}</div></span><strong class="num">${val(r)}</strong></li>`).join('') || '<li class="mute">No companies match today.</li>'}</ul></div></div></article>`;
  }).join('');
  drawSg();
}
function drawSg() {
  const el = $('#sg-map'); if (!el || !el.clientWidth) return;
  const W = el.clientWidth, H = el.clientHeight || 320, ml = 28, mr = 16, mt = 16, mb = 34, iw = W - ml - mr, ih = H - mt - mb;
  let s = `<svg role="img" aria-label="Illustrative risk and time horizon of each investment strategy">`;
  for (let i = 0; i <= 4; i++) { const xx = ml + iw * i / 4, yy = mt + ih * i / 4; s += `<line class="gl" x1="${xx}" x2="${xx}" y1="${mt}" y2="${mt + ih}"/><line class="gl" x1="${ml}" x2="${W - mr}" y1="${yy}" y2="${yy}"/>`; }
  s += `<text x="${ml}" y="${H - 10}">Shorter horizon</text><text x="${W - mr}" y="${H - 10}" text-anchor="end">Longer horizon →</text><text transform="translate(${ml - 10} ${mt + ih}) rotate(-90)">Higher risk →</text>`;
  STRATS.forEach((x, i) => { const cx = ml + iw * x.hor, cy = mt + ih * (1 - x.risk), right = x.side !== 'l' && cx < W - 190; s += `<g data-sg="${x.k}" style="cursor:pointer"><circle cx="${cx}" cy="${cy}" r="13" fill="${x.col}" fill-opacity=".25" stroke="${x.col}" stroke-width="1.5"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" style="fill:var(--ink);font-weight:600;font-size:11px">${i + 1}</text><text class="lbl" x="${right ? cx + 19 : cx - 19}" y="${cy + 4}" text-anchor="${right ? 'start' : 'end'}">${esc(x.n)}</text></g>`; });
  el.innerHTML = s + '</svg>';
}

/* ---------- companies ---------- */
const F = {q: '', th: '', sg: '', cat: '', era: '1', src: '', inv: '', stage: '', sort: 'hot', page: 0};
const PER = 50;
const sorters = {
  hot: (a, b) => b.hs - a.hs, r9: (a, b) => (b.r9 || 0) - (a.r9 || 0), raised: (a, b) => (b.tr || 0) - (a.tr || 0), recent: (a, b) => String(b.sd || '').localeCompare(String(a.sd || '')),
  new: (a, b) => String(b.fs || '').localeCompare(String(a.fs || '')), team: (a, b) => (b.ts || 0) - (a.ts || 0), name: (a, b) => String(a.n).localeCompare(String(b.n)),
};
function cMatch(r) {
  if (F.th && !r._t.includes(F.th)) return false;
  if (F.sg && SGK[F.sg] && !SGK[F.sg].fn(r)) return false;
  if (F.cat && r.c !== F.cat) return false;
  if (F.era !== '' && String(r.e || 0) !== F.era) return false;
  if (F.src && !String(r.s || '').includes(F.src)) return false;
  if (F.inv && !invs(r).includes(F.inv)) return false;
  if (F.stage && r.st !== F.stage) return false;
  if (F.q) { const q = F.q.toLowerCase(); if (!`${r.n} ${r.o || ''} ${r.tg || ''} ${r.l || ''} ${r.i || ''}`.toLowerCase().includes(q)) return false; }
  return true;
}
function syncC() { $('#c-q').value = F.q; $('#c-th').value = F.th; $('#c-sg').value = F.sg; $('#c-cat').value = F.cat; $('#c-era').value = F.era; $('#c-src').value = F.src; $('#c-inv').value = F.inv; $('#c-stage').value = F.stage; $('#c-sort').value = F.sort; }
function renderCompanies() {
  const list = D.co.filter(cMatch).sort(sorters[F.sort] || sorters.hot);
  const pages = Math.max(1, Math.ceil(list.length / PER));
  F.page = Math.min(F.page, pages - 1);
  const start = F.page * PER, rows = list.slice(start, start + PER);
  const newest = F.sort === 'new';
  $('#c-title').textContent = newest ? 'Newest on the radar' : F.sg && SGK[F.sg] ? SGK[F.sg].n : F.th ? THK[F.th].n : 'Companies';
  $('#c-sub').textContent = newest ? 'The most recently launched or first-spotted AI startups: new cohorts, new portfolio additions and first funding headlines.' : 'Every AI startup on the radar, ranked by Hot Score. Choose a company for its backers and funding history.';
  const chip = (k, t) => `<span class="chip">${esc(t)}<button type="button" data-clr="${k}" aria-label="Clear ${esc(t)}">×</button></span>`;
  $('#c-count').innerHTML = `<span>${fmt(list.length)} ${list.length === 1 ? 'company matches' : 'companies match'}</span>${F.sg && SGK[F.sg] ? chip('sg', 'Screen: ' + SGK[F.sg].n) : ''}${F.th ? chip('th', THK[F.th].n) : ''}${F.inv ? chip('inv', 'Backed by ' + F.inv) : ''}${F.cat ? chip('cat', F.cat) : ''}`;
  $('#c-body').innerHTML = rows.map((r, i) => {
    const n = start + i + 1, idx = r._i;
    const lr = r.st ? `${esc(r.st)}<div class="one">${day(r.sd)}${r.su ? ' · ' + usd(r.su) : ''}</div>` : '<span class="mute">—</span>';
    return `<tr><td class="r"><span class="rank${n <= 3 && F.sort === 'hot' ? ' t' : ''}">${n}</span></td><td class="wide"><button class="nm" type="button" data-co="${idx}">${esc(r.n)}</button>${r.o ? `<div class="one">${esc(r.o)}</div>` : ''}${r._t.filter((k) => k !== 'agents').length ? `<div class="pills" style="margin-top:6px">${r._t.filter((k) => k !== 'agents').slice(0, 3).map((k) => `<span class="pill th">${esc(SHORT[k])}</span>`).join('')}</div>` : ''}${newest ? `<div class="one">First seen ${day(r.fs)}</div>` : ''}</td><td>${catTag(r.c)}</td><td>${pills(r)}</td><td>${lr}</td><td class="r num">${usd(r.tr)}</td><td class="r">${score(r.hs)}</td></tr>`;
  }).join('') || empty(7, 'No companies match these filters. Try Reset.');
  $('#c-page').textContent = list.length ? `Showing ${fmt(start + 1)}–${fmt(start + rows.length)} of ${fmt(list.length)}` : '';
  $('#c-prev').disabled = F.page === 0; $('#c-next').disabled = F.page >= pages - 1;
}
function goCompanies(patch) { Object.assign(F, {q: '', th: '', sg: '', cat: '', era: '1', src: '', inv: '', stage: '', sort: 'hot'}, patch, {page: 0}); syncC(); if ($('#dlg').open) $('#dlg').close(); if (location.hash !== '#companies') location.hash = 'companies'; else { renderCompanies(); window.scrollTo(0, 0); } }

/* ---------- funding ---------- */
const G = {q: '', th: '', cat: '', stage: '', per: '365', min: 0, page: 0};
function fBase(ignoreCat) { const q = G.q.toLowerCase(); return D.ro.filter((r) => (!G.th || r._t.includes(G.th)) && (ignoreCat || !G.cat || r.c === G.cat) && (!G.stage || r.s === G.stage) && (!G.min || (r.a || 0) >= G.min) && (!q || `${r.n} ${r.h || ''}`.toLowerCase().includes(q))); }
const inPer = (r) => !G.per || r.d >= ago(+G.per);
function renderFunding() {
  const base = fBase(false), rp = base.filter(inPer), rpAll = fBase(true).filter(inPer);
  const perTxt = G.per ? {365: 'last 12 months', 90: 'last 90 days', 30: 'last 30 days'}[G.per] : 'since ChatGPT';
  const top = rp.slice().sort((a, b) => (b.a || 0) - (a.a || 0))[0];
  $('#f-figs').innerHTML = [
    ['Rounds, ' + perTxt, fmt(rp.length), [G.th && THK[G.th].n, G.cat].filter(Boolean).join(' · ') || 'all categories'],
    ['Capital disclosed', usd(sum(rp)), `${fmt(rp.filter((r) => r.a).length)} with an amount`],
    ['Median round', usd(median(rp.map((r) => r.a))), 'disclosed amounts only'],
    ['Largest round', top && top.a ? usd(top.a) : '—', top && top.a ? esc(top.n) + ' · ' + esc(top.s || '') : ''],
  ].map(([a, b, c], i) => `<div class="fig1${i % 2 ? ' icefig' : ''}"><div class="k">${a}</div><div class="v">${b}</div><div class="d">${c}</div></div>`).join('');
  monthChart(base);
  $('#f-catsub').textContent = `Capital disclosed by category, ${perTxt} · round count · choose one to filter`;
  const m = new Map(); for (const r of rpAll) { const o = m.get(r.c) || {c: r.c, a: 0, n: 0}; o.a += r.a || 0; o.n++; m.set(r.c, o); }
  const cl = [...m.values()].sort((a, b) => b.a - a.a), cmax = cl[0] ? cl[0].a : 0;
  $('#f-bycat').innerHTML = cl.map((c) => bar(c.c, c.a, cmax, `<strong>${usd(c.a)}</strong> · ${fmt(c.n)}`, G.cat && G.cat !== c.c ? 'color-mix(in srgb,' + kc(c.c) + ' 35%,transparent)' : kc(c.c), `data-fcat="${esc(c.c)}" role="button" tabindex="0"`)).join('') || '<p class="empty">No rounds in this period.</p>';
  const sm = STAGES.map((s) => { const a = rp.filter((r) => r.s === s); return {s, n: a.length, med: median(a.map((r) => r.a))}; }).filter((x) => x.n);
  const smax = Math.max(0, ...sm.map((x) => x.n));
  $('#f-bystage').innerHTML = sm.map((x) => bar(x.s, x.n, smax, `<strong>${fmt(x.n)}</strong>${x.med ? ' · median ' + usd(x.med) : ''}`, 'var(--k2)')).join('') || '<p class="empty">No rounds in this period.</p>';
  const pages = Math.max(1, Math.ceil(rp.length / PER)); G.page = Math.min(G.page, pages - 1);
  const st = G.page * PER, rows = rp.slice(st, st + PER);
  $('#f-body').innerHTML = rows.map((r) => { const u = safe(r.u); return `<tr><td class="num">${day(r.d)}</td><td class="wide">${coLink(r.n, r.u)}<div class="one">${esc(r.h || '')}</div></td><td class="r num"><strong>${usd(r.a)}</strong></td><td><span class="pill">${esc(r.s || '—')}</span></td><td>${esc(r.li || '—')}</td><td>${catTag(r.c)}</td><td>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(r.p || 'Article')}</a>` : esc(r.p || '—')}</td></tr>`; }).join('') || empty(7, 'No rounds match these filters.');
  $('#f-page').textContent = rp.length ? `Showing ${fmt(st + 1)}–${fmt(st + rows.length)} of ${fmt(rp.length)}` : '';
  $('#f-prev').disabled = G.page === 0; $('#f-next').disabled = G.page >= pages - 1;
}
let monthData = [];
function monthChart(rs) {
  const m = new Map(); for (const r of rs) { const o = m.get(r.m) || {a: 0, n: 0}; o.a += r.a || 0; o.n++; m.set(r.m, o); }
  const out = [], now = new Date(); let y = 2022, mo = 12;
  while (y < now.getFullYear() || (y === now.getFullYear() && mo <= now.getMonth() + 1)) { const k = `${y}-${pad(mo)}`; out.push({k, ...(m.get(k) || {a: 0, n: 0})}); if (++mo > 12) { mo = 1; y++; } }
  monthData = out; drawMonth();
}
function drawMonth() {
  const el = $('#f-month'); if (!el || !monthData.length || !el.clientWidth) return;
  const W = el.clientWidth, H = el.clientHeight || 300, ml = 52, mr = 40, mt = 12, mb = 28, iw = W - ml - mr, ih = H - mt - mb;
  const amax = Math.max(1, ...monthData.map((d) => d.a)), nmax = Math.max(1, ...monthData.map((d) => d.n));
  const nice = (v) => { const p = 10 ** Math.floor(Math.log10(v)); return Math.ceil(v / p / 2) * p * 2; };
  const A = nice(amax), N = nice(nmax), bw = iw / monthData.length;
  let s = `<svg role="img" aria-label="Capital disclosed and number of AI rounds by month since December 2022">`;
  for (let i = 0; i <= 4; i++) { const yy = mt + ih - ih * i / 4; s += `<line class="gl" x1="${ml}" x2="${W - mr}" y1="${yy}" y2="${yy}"/><text x="${ml - 8}" y="${yy + 4}" text-anchor="end">${i ? usd(A * i / 4) : '$0'}</text><text x="${W - mr + 8}" y="${yy + 4}">${fmt(Math.round(N * i / 4))}</text>`; }
  monthData.forEach((d, i) => { const h = ih * d.a / A; s += `<rect x="${(ml + i * bw + bw * .15).toFixed(1)}" y="${(mt + ih - h).toFixed(1)}" width="${(bw * .7).toFixed(1)}" height="${h.toFixed(1)}" rx="2" style="fill:var(--gl)"/>`; });
  s += `<path fill="none" style="stroke:var(--or)" stroke-width="2.5" stroke-linejoin="round" d="${monthData.map((d, i) => `${i ? 'L' : 'M'}${(ml + i * bw + bw / 2).toFixed(1)} ${(mt + ih - ih * d.n / N).toFixed(1)}`).join('')}"/>`;
  const every = Math.ceil(monthData.length / Math.max(2, Math.floor(iw / (W < 520 ? 70 : 60))));
  monthData.forEach((d, i) => { if (i % every === 0) s += `<text x="${ml + i * bw + bw / 2}" y="${H - 8}" text-anchor="middle">${new Date(d.k + '-01T00:00:00Z').toLocaleDateString('en-US', {month: 'short', year: '2-digit', timeZone: 'UTC'}).replace(' ', " '")}</text>`; });
  monthData.forEach((d, i) => { s += `<rect data-mi="${i}" x="${ml + i * bw}" y="${mt}" width="${bw}" height="${ih}" fill="transparent"/>`; });
  el.innerHTML = s + '</svg><div class="tip" hidden></div>';
  const tip = el.querySelector('.tip');
  el.querySelector('svg').addEventListener('mousemove', (ev) => { const i = ev.target.dataset && ev.target.dataset.mi; if (i == null) { tip.hidden = true; return; } const d = monthData[i], r = el.getBoundingClientRect(); tip.innerHTML = `<b>${new Date(d.k + '-01T00:00:00Z').toLocaleDateString('en-US', {month: 'long', year: 'numeric', timeZone: 'UTC'})}</b>${usd(d.a)} disclosed · ${fmt(d.n)} rounds`; tip.hidden = false; let x = ev.clientX - r.left + 14; if (x + tip.offsetWidth > W) x = ev.clientX - r.left - tip.offsetWidth - 14; tip.style.left = x + 'px'; tip.style.top = (ev.clientY - r.top + 12) + 'px'; });
  el.querySelector('svg').addEventListener('mouseleave', () => { tip.hidden = true; });
}

/* ---------- investors ---------- */
const I = {t: '', q: '', sort: 'pc', dir: -1};
const tmatch = (t) => !I.t || (I.t === 'news' ? String(t).includes('from funding news') : String(t).startsWith(I.t));
function named() {
  const since = ago(365), alias = {a16z: 'Andreessen Horowitz', A16z: 'Andreessen Horowitz', Andreessen: 'Andreessen Horowitz', Sequoia: 'Sequoia Capital'}, m = new Map();
  for (const r of D.ro) { if (r.d < since || !r.li) continue; for (let n of String(r.li).split(/,| and | & /)) { n = n.trim().replace(/^(investors? |VC |venture firm )/i, ''); if (n.length < 2 || /^(others|more|existing|new|India|China|Japan|Israel|Europe|US|UK|the)\b/i.test(n)) continue; n = alias[n] || n; m.set(n, (m.get(n) || 0) + 1); } }
  return [...m].map(([f, n]) => ({f, n})).sort((a, b) => b.n - a.n).slice(0, 12);
}
function renderInvestors() {
  const fl = D.fi.filter((f) => f.a > 0 && tmatch(f.t));
  const board = fl.slice().sort((a, b) => b.pc - a.pc).slice(0, 15);
  $('#i-board').innerHTML = board.map((f) => bar(f.f, f.pc, board[0].pc, `<strong>${fmt(f.pc)}</strong>`, tcol(f.t), `data-firm="${esc(f.f)}" role="button" tabindex="0"`)).join('') || '<p class="empty">No investors of this type.</p>';
  const nm = named();
  $('#i-named').innerHTML = nm.map((x) => bar(x.f, x.n, nm[0].n, `<strong>${fmt(x.n)}</strong> rounds`, 'var(--k2)')).join('') || '<p class="empty">No named investors in the last year.</p>';
  const q = I.q.toLowerCase();
  const rows = fl.filter((f) => !q || f.f.toLowerCase().includes(q)).sort((a, b) => { const x = a[I.sort] ?? 0, y = b[I.sort] ?? 0; return (typeof x === 'string' ? x.localeCompare(y) : x - y) * I.dir; });
  $('#i-body').innerHTML = rows.map((f) => `<tr><td class="wide"><button class="nm" type="button" data-firm="${esc(f.f)}">${esc(f.f)}</button></td><td><span class="pill${String(f.t).startsWith('Private equity') ? ' pe' : ''}">${esc(f.t)}</span></td><td class="r num"><strong>${fmt(f.pc)}</strong></td><td class="r num">${fmt(f.a)}</td><td class="r num">${fmt(f.h)}</td><td class="r num">${usd(f.r9)}</td></tr>`).join('') || empty(6, 'No firm matches.');
}

/* ---------- trends ---------- */
let ycRows = [];
function renderTrends() {
  ycRows = D.yc.filter((r) => r.n >= 20);
  const pre = ycRows.filter((r) => !r.pc).pop(), last = ycRows[ycRows.length - 1];
  if (pre && last) $('#t-yct').textContent = `AI went from ${Math.round(pre.sh * 100)}% of a Y Combinator batch before ChatGPT to ${Math.round(last.sh * 100)}% in ${last.bn}`;
  drawYC();
  const now = capByCat(ago(365)), before = capByCat(ago(730), ago(365));
  const rows = CATS.map((c) => ({c, a: (now.get(c) || {}).a || 0, b: (before.get(c) || {}).a || 0})).filter((r) => r.a || r.b).sort((x, y) => y.a - x.a);
  const max = Math.max(1, ...rows.map((r) => Math.max(r.a, r.b)));
  $('#t-mom').innerHTML = rows.map((r) => { const pa = r.a / max * 100, pb = r.b / max * 100, lo = Math.min(pa, pb), hi = Math.max(pa, pb); const ch = r.b ? (r.a / r.b - 1) : null; return `<div class="dumb"><span class="lb" title="${esc(r.c)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(r.c)}</span><span class="tr"><s style="left:${lo}%;width:${hi - lo}%"></s><i style="left:${pb}%;background:var(--mute)"></i><i style="left:${pa}%;background:var(--or)"></i></span><span class="vl num" style="font-size:13px;color:var(--mute)"><strong style="color:var(--ink)">${usd(r.a)}</strong>${ch == null ? '' : ` <span class="${ch >= 0 ? 'up' : 'dn'}">${pct(ch)}</span>`}</span></div>`; }).join('');
  const g = new Map(); for (const r of D.co) { if (!r.e || !r.l) continue; let c = String(r.l).split(',')[0].trim(); if (c === 'New York') c = 'New York City'; if (c === 'SF') c = 'San Francisco'; g.set(c, (g.get(c) || 0) + 1); }
  const gl = [...g].sort((a, b) => b[1] - a[1]).slice(0, 12);
  $('#t-geo').innerHTML = gl.map(([c, n]) => bar(c, n, gl[0][1], `<strong>${fmt(n)}</strong>`, c === 'San Francisco' ? 'var(--or)' : 'var(--gl)')).join('');
}
function drawYC() {
  const el = $('#t-yc'); if (!el || !ycRows.length || !el.clientWidth) return;
  const W = el.clientWidth, H = el.clientHeight || 300, ml = 44, mr = 16, mt = 24, mb = 28, iw = W - ml - mr, ih = H - mt - mb;
  const x = (i) => ml + (ycRows.length < 2 ? iw / 2 : iw * i / (ycRows.length - 1)), y = (v) => mt + ih - ih * v;
  let s = `<svg role="img" aria-label="AI share of each Y Combinator batch since 2020">`;
  for (let i = 0; i <= 4; i++) { const yy = y(i / 4); s += `<line class="gl" x1="${ml}" x2="${W - mr}" y1="${yy}" y2="${yy}"/><text x="${ml - 8}" y="${yy + 4}" text-anchor="end">${i * 25}%</text>`; }
  const fi = ycRows.findIndex((r) => r.pc);
  if (fi > 0) { const xm = (x(fi - 1) + x(fi)) / 2; s += `<line x1="${xm}" x2="${xm}" y1="${mt - 8}" y2="${mt + ih}" style="stroke:var(--or)" stroke-dasharray="4 4"/><text x="${xm - 8}" y="${mt + 8}" text-anchor="end" style="fill:var(--or);font-weight:600">ChatGPT launches</text>`; }
  const pts = ycRows.map((r, i) => [x(i), y(r.sh)]);
  s += `<path d="M${pts[0][0]} ${y(0)} ${pts.map((p) => 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')} L${pts[pts.length - 1][0]} ${y(0)}Z" style="fill:var(--gl);opacity:.14"/>`;
  s += `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')}" fill="none" style="stroke:var(--gl)" stroke-width="2.5"/>`;
  const every = Math.ceil(ycRows.length / Math.max(2, Math.floor(iw / (W < 520 ? 52 : 44))));
  ycRows.forEach((r, i) => { s += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="4.5" style="fill:var(--gl);stroke:var(--card)" stroke-width="2"><title>${esc(r.bn)}: ${Math.round(r.sh * 100)}% AI (${fmt(r.ai)} of ${fmt(r.n)})</title></circle>`; if (i % every === 0 || i === ycRows.length - 1) s += `<text x="${pts[i][0]}" y="${H - 8}" text-anchor="middle">${esc(r.b)}</text>`; });
  const l = pts[pts.length - 1]; s += `<text x="${l[0] - 8}" y="${l[1] - 12}" text-anchor="end" style="fill:var(--ink);font-weight:600">${Math.round(ycRows[ycRows.length - 1].sh * 100)}%</text>`;
  el.innerHTML = s + '</svg>';
}

/* ---------- about + footer ---------- */
function renderAbout() {
  const groups = [['Venture capital', (t) => t === 'VC'], ['Accelerators', (t) => t === 'Accelerator'], ['Technology private equity', (t) => t === 'Private equity'], ['Matched from funding headlines', (t) => String(t).includes('from funding news')]];
  $('#a-firms').innerHTML = groups.map(([g, fn]) => { const n = D.fi.filter((f) => fn(f.t)).map((f) => esc(f.f)).sort(); return n.length ? `<p style="break-inside:avoid;margin-bottom:12px"><strong style="color:var(--ink)">${g}</strong><br>${n.join(', ')}</p>` : ''; }).join('');
  const g = D.meta && D.meta.generated;
  if (g) $('#ft-upd').textContent = `Last refreshed ${new Date(g).toLocaleString('en-US', {month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'})}. Refreshed every day at 05:00.`;
  $('#ft-n').textContent = `${fmt(D.co.length)} companies, ${fmt(D.ro.length)} rounds, ${fmt(D.fi.length)} investors`;
}

/* ---------- dialogs ---------- */
const dlg = $('#dlg');
function openDlg(html) { $('#dlgc').innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button>` + html; if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } } $('#dlgc').scrollTop = 0; dlg.scrollTop = 0; }
function openCo(idx) {
  const r = D.co[idx]; if (!r) return;
  const web = safe(r.w), prof = safe(r.p);
  const rr = (D.byName.get(String(r.n).toLowerCase()) || []);
  const a = invs(r);
  openDlg(`<div><h2 style="font-size:clamp(26px,4vw,34px)">${esc(r.n)}</h2><p style="margin-top:8px;display:flex;flex-wrap:wrap;gap:12px;align-items:center">${catTag(r.c)}<span class="mute" style="font-size:13px">${r.e ? 'Launched after ChatGPT' : 'Earlier or unknown launch'}${r.er ? ' · ' + esc(r.er) : ''}</span></p></div>
  ${r.o ? `<p style="font-size:17px">${esc(r.o)}</p>` : ''}
  <div class="kv"><div><span>Hot score</span><strong>${Math.round(r.hs || 0)}</strong></div><div><span>Total raised</span><strong>${usd(r.tr)}</strong></div><div><span>Last round</span><strong>${esc(r.st || '—')}</strong>${r.sd ? `<span>${day(r.sd)}${r.su ? ' · ' + usd(r.su) : ''}</span>` : ''}</div><div><span>Raised, 90 days</span><strong>${usd(r.r9)}</strong></div><div><span>Team size</span><strong>${r.ts ? fmt(r.ts) : '—'}</strong>${r.h ? '<span>Hiring now</span>' : ''}</div><div><span>News, 30 days</span><strong>${r.nm ? fmt(r.nm) : '0'}</strong>${r.hn ? `<span>Launch HN ${fmt(r.hn)} points</span>` : ''}</div></div>
  <div><h3 style="margin-bottom:10px">Backed by</h3>${a.length ? `<div class="pills">${a.map((x) => `<button class="pill${D.pe.has(x) ? ' pe' : ''}" type="button" data-firm="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : '<p class="mute">No tracked investor yet.</p>'}</div>
  <div><h3 style="margin-bottom:6px">Funding headlines</h3>${rr.length ? `<ul class="rl">${rr.map((x) => { const u = safe(x.u); return `<li><span class="mute num">${day(x.d)}</span><span>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(x.h || x.n)}</a>` : esc(x.h || x.n)}<div class="one">${esc(x.s || '')}${x.p ? ' · ' + esc(x.p) : ''}</div></span><strong class="num">${usd(x.a)}</strong></li>`; }).join('')}</ul>` : '<p class="mute">No funding headline matched to this company.</p>'}</div>
  <div class="kv" style="grid-template-columns:repeat(auto-fit,minmax(12em,1fr))"><div><span>Based in</span><strong style="font-size:15px">${esc(r.l || '—')}</strong></div><div><span>Found via</span><strong style="font-size:15px">${esc(r.s || '—')}${r.co ? ' · ' + esc(r.co) : ''}</strong></div>${r.f ? `<div><span>Founded</span><strong style="font-size:15px">${esc(r.f)}</strong></div>` : ''}</div>
  ${r.tg ? `<p class="mute" style="font-size:14px">${esc(r.tg)}</p>` : ''}
  <div class="cta">${web ? `<a class="btn pri" href="${esc(web)}" target="_blank" rel="noopener">Visit website</a>` : ''}${prof && prof !== web ? `<a class="btn" href="${esc(prof)}" target="_blank" rel="noopener">Investor profile</a>` : ''}</div>`);
}
function openFirm(name) {
  const f = D.fi.find((x) => x.f === name);
  const port = D.co.filter((r) => invs(r).includes(name));
  const post = port.filter((r) => r.e).sort((a, b) => b.hs - a.hs), show = (post.length ? post : port.slice().sort((a, b) => b.hs - a.hs)).slice(0, 24);
  const u = f && safe(f.u);
  const raised = sum(D.ro.filter((r) => r.d >= ago(365) && port.some((p) => p.n.toLowerCase() === String(r.n).toLowerCase())));
  openDlg(`<div><h2 style="font-size:clamp(26px,4vw,34px)">${esc(name)}</h2><p class="mute" style="margin-top:8px">${esc(f ? f.t : 'Investor')}${f && String(f.t).includes('from funding news') ? ' · matched from funding headlines, so counts are a lower bound' : ''}</p></div>
  <div class="kv"><div><span>Post-ChatGPT AI startups</span><strong>${fmt(post.length)}</strong></div><div><span>All AI startups</span><strong>${fmt(port.length)}</strong></div><div><span>In the Hot 100</span><strong>${fmt(f ? f.h : 0)}</strong></div><div><span>Portfolio raised, 12 months</span><strong>${usd(raised)}</strong></div></div>
  <div><h3 style="margin-bottom:10px">${post.length ? 'Hottest post-ChatGPT companies' : 'AI companies'}</h3>${show.length ? `<div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px">${show.map((r) => `<button class="co" type="button" data-co="${r._i}" style="padding:14px;gap:6px"><span class="hd"><b style="font-size:16px">${esc(r.n)}</b>${score(r.hs)}</span>${catTag(r.c)}<span class="ft" style="padding-top:6px"><span>${esc(r.st || '—')}</span><span class="num">${usd(r.tr)}</span></span></button>`).join('')}</div>` : '<p class="mute">No AI company found for this firm yet.</p>'}</div>
  <div class="cta">${port.length ? `<button class="btn pri" type="button" data-goinv="${esc(name)}">See all ${fmt(port.length)} in Companies</button>` : ''}${u ? `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">Firm's portfolio page</a>` : ''}</div>`);
}

/* ---------- routing ---------- */
const VIEWS = ['overview', 'signals', 'insights', 'frontier', 'strategies', 'companies', 'funding', 'investors', 'trends', 'newest', 'about'];
let lastV = '';
function route() {
  let v = location.hash.slice(1); if (!VIEWS.includes(v)) v = 'overview';
  const view = v === 'newest' ? 'companies' : v;
  for (const s of $$('.view')) s.hidden = s.id !== 'v-' + view;
  for (const a of $$('.nav a')) { if (a.dataset.v === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  if (v === 'newest' && F.sort !== 'new') { F.sort = 'new'; F.page = 0; }
  if (v === 'companies' && lastV === 'newest' && F.sort === 'new') { F.sort = 'hot'; F.page = 0; }
  if (lastV && lastV !== v) window.scrollTo(0, 0);
  lastV = v;
  document.body.classList.toggle('home', view === 'overview');
  { const nav = document.querySelector(`.nav a[data-v="${v}"]`); document.title = view === 'overview' || !nav ? 'Sunlight Research' : `${nav.textContent.trim()} · Sunlight Research`; }
  if (dlg.open) dlg.close();
  render(view);
}
function render(view) {
  if (!D.ready) return;
  if (view === 'insights') { renderOverview(); renderHome(); }
  if (view === 'signals') renderSignals();
  if (view === 'frontier') renderFrontier();
  if (view === 'strategies') renderStrategies();
  if (view === 'companies') { syncC(); renderCompanies(); }
  if (view === 'funding') renderFunding();
  if (view === 'investors') renderInvestors();
  if (view === 'trends') renderTrends();
  if (view === 'about') renderAbout();
}
window.addEventListener('hashchange', route);

/* ---------- events ---------- */
document.addEventListener('click', (ev) => {
  const t = ev.target.closest('[data-co],[data-firm],[data-cat],[data-goinv],[data-fcat],[data-close],[data-th],[data-thf],[data-sg],[data-clr]');
  if (!t) return;
  if (t.hasAttribute('data-close')) { dlg.close(); return; }
  if (t.dataset.co != null) openCo(+t.dataset.co);
  else if (t.dataset.firm != null) openFirm(t.dataset.firm);
  else if (t.dataset.cat != null) goCompanies({cat: t.dataset.cat});
  else if (t.dataset.goinv != null) goCompanies({inv: t.dataset.goinv, era: ''});
  else if (t.dataset.th != null) goCompanies({th: t.dataset.th, era: ''});
  else if (t.dataset.thf != null) { Object.assign(G, {q: '', th: t.dataset.thf, cat: '', stage: '', page: 0}); $('#f-q').value = ''; $('#f-th').value = G.th; $('#f-cat').value = ''; $('#f-stage').value = ''; location.hash = 'funding'; }
  else if (t.dataset.sg != null) { const x = SGK[t.dataset.sg]; if (x) goCompanies({sg: x.k, era: x.era, sort: x.sort}); }
  else if (t.dataset.clr != null) { F[t.dataset.clr] = ''; F.page = 0; syncC(); renderCompanies(); }
  else if (t.dataset.fcat != null) { G.cat = G.cat === t.dataset.fcat ? '' : t.dataset.fcat; $('#f-cat').value = G.cat; G.page = 0; renderFunding(); }
});
document.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('.bar[role=button]')) { ev.preventDefault(); ev.target.click(); } });
dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
const cOpt = (sel, list, all) => { sel.innerHTML = `<option value="">${all}</option>` + list.map((x) => `<option>${esc(x)}</option>`).join(''); };
const vOpt = (sel, list, all) => { sel.innerHTML = `<option value="">${all}</option>` + list.map((x) => `<option value="${x.k}">${esc(x.n)}</option>`).join(''); };
vOpt($('#c-th'), THEMES, 'All themes'); vOpt($('#f-th'), THEMES, 'All themes'); vOpt($('#c-sg'), STRATS, 'No screen');
$('#c-sg').addEventListener('change', (ev) => { const x = SGK[ev.target.value]; F.sg = ev.target.value; if (x) { F.era = x.era; F.sort = x.sort; } F.page = 0; syncC(); renderCompanies(); });
cOpt($('#c-cat'), CATS, 'All categories'); cOpt($('#f-cat'), CATS, 'All categories');
$('#c-stage').innerHTML += STAGES.map((x) => `<option>${esc(x)}</option>`).join(''); $('#f-stage').innerHTML += STAGES.map((x) => `<option>${esc(x)}</option>`).join('');
const cset = (k) => (ev) => { F[k] = ev.target.value; F.page = 0; renderCompanies(); };
for (const [id, k] of [['c-th', 'th'], ['c-cat', 'cat'], ['c-era', 'era'], ['c-src', 'src'], ['c-inv', 'inv'], ['c-stage', 'stage'], ['c-sort', 'sort']]) $('#' + id).addEventListener('change', cset(k));
$('#c-q').addEventListener('input', debounce((ev) => { F.q = ev.target.value.trim(); F.page = 0; renderCompanies(); }, 200));
$('#c-reset').addEventListener('click', () => { Object.assign(F, {q: '', th: '', sg: '', cat: '', era: '1', src: '', inv: '', stage: '', sort: location.hash === '#newest' ? 'new' : 'hot', page: 0}); syncC(); renderCompanies(); });
$('#c-prev').addEventListener('click', () => { F.page--; renderCompanies(); $('#c-count').scrollIntoView({block: 'start'}); });
$('#c-next').addEventListener('click', () => { F.page++; renderCompanies(); $('#c-count').scrollIntoView({block: 'start'}); });
const gset = (k) => (ev) => { G[k] = k === 'min' ? +ev.target.value : ev.target.value; G.page = 0; renderFunding(); };
for (const [id, k] of [['f-th', 'th'], ['f-cat', 'cat'], ['f-stage', 'stage'], ['f-per', 'per'], ['f-min', 'min']]) $('#' + id).addEventListener('change', gset(k));
$('#f-q').addEventListener('input', debounce((ev) => { G.q = ev.target.value.trim(); G.page = 0; renderFunding(); }, 200));
$('#f-reset').addEventListener('click', () => { Object.assign(G, {q: '', th: '', cat: '', stage: '', per: '365', min: 0, page: 0}); $('#f-q').value = ''; $('#f-th').value = ''; $('#f-cat').value = ''; $('#f-stage').value = ''; $('#f-per').value = '365'; $('#f-min').value = '0'; renderFunding(); });
$('#f-prev').addEventListener('click', () => { G.page--; renderFunding(); $('#f-body').closest('.tw').scrollIntoView({block: 'start'}); });
$('#f-next').addEventListener('click', () => { G.page++; renderFunding(); $('#f-body').closest('.tw').scrollIntoView({block: 'start'}); });
$('#i-seg').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; I.t = b.dataset.t; for (const x of $$('#i-seg button')) x.setAttribute('aria-pressed', String(x === b)); renderInvestors(); });
$('#i-q').addEventListener('input', debounce((ev) => { I.q = ev.target.value.trim(); renderInvestors(); }, 150));
for (const b of $$('th button[data-s]')) b.addEventListener('click', () => { const k = b.dataset.s; I.dir = I.sort === k ? -I.dir : (k === 'f' ? 1 : -1); I.sort = k; renderInvestors(); });
const roM = new ResizeObserver(() => drawMonth()); roM.observe($('#f-month'));
const roY = new ResizeObserver(() => drawYC()); roY.observe($('#t-yc'));
new ResizeObserver(() => drawFr()).observe($('#fr-map'));
new ResizeObserver(() => drawHero()).observe($('#hchart'));
new ResizeObserver(() => drawSg()).observe($('#sg-map'));

buildNet();
/* ---------- boot ---------- */
route();
(async () => {
  try {
    const [meta, fi, yc] = await Promise.all([get('meta'), get('firms'), get('yc')]);
    const [co, ro] = await Promise.all([get('companies'), get('rounds')]);
    Object.assign(D, {meta: meta[0], fi, yc, co, ro});
    for (const f of fi) if (String(f.t).startsWith('Private equity')) D.pe.add(f.f);
    co.forEach((r, i) => { r._i = i; r._t = themesOf(`${r.n} ${r.o || ''} ${r.tg || ''}`, r.c); const k = String(r.n).toLowerCase(); if (!coIndex.has(k)) coIndex.set(k, i); });
    for (const r of ro) { const i = coIndex.get(String(r.n).toLowerCase()), t = new Set(themesOf(r.h || '', r.c)); if (i != null) for (const k of co[i]._t) t.add(k); r._t = [...t]; }
    for (const r of ro) { const k = String(r.n).toLowerCase(); if (!D.byName.has(k)) D.byName.set(k, []); D.byName.get(k).push(r); }
    const sel = $('#c-inv');
    for (const [label, test] of [['Venture capital', (t) => String(t).startsWith('VC')], ['Accelerators', (t) => String(t).startsWith('Accelerator')], ['Private equity', (t) => String(t).startsWith('Private equity')]]) {
      const names = fi.filter((f) => f.a > 0 && test(f.t)).map((f) => f.f).sort((a, b) => a.localeCompare(b));
      if (names.length) sel.insertAdjacentHTML('beforeend', `<optgroup label="${label}">${names.map((n) => `<option>${esc(n)}</option>`).join('')}</optgroup>`);
    }
    D.ts = themeStats();
    D.ready = true;
    $('#load').style.display = 'none';
    renderAbout();
    route();
  } catch (e) {
    $('#loadtxt').textContent = 'The data could not be loaded: ' + e.message + '. Reload the page to try again.';
    $('#loadtxt').className = 'err';
  }
})();
}
