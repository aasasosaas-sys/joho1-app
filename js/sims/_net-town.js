// ネットワーク系シミュ（net-*）の共通部品：街の地図（道路・家・ルーター交差点・ビル）と、時刻で決まる移動体。
// シミュとしては開かない補助モジュール（ファイル名が _ で始まるので #/sim/ からは読み込めない）。
import { tween } from "../core/stage.js";
import { char } from "../core/chars.js";

export const NS = "http://www.w3.org/2000/svg";
export function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// スコープ付きスタイル（共通CSSは編集しないため、ここで最小限だけ足す）
export function injectStyle() {
  if (document.getElementById("netsim-style")) return;
  const s = document.createElement("style"); s.id = "netsim-style";
  s.textContent = `
  .netsim .seg button{min-height:44px}
  .netsim .btn.sm{min-height:44px}
  .netsim .net-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;margin:8px 0}
  .netsim .net-kpi>div{background:var(--surface);padding:8px 10px}
  .netsim .net-kpi b{display:block;font-size:1.15rem;line-height:1.3;font-family:var(--mono)}
  .netsim .net-kpi span{font-size:12px;color:var(--ink2)}
  .netsim .road{cursor:default}
  .netsim .road.click{cursor:pointer}
  .netsim .road.click:hover .road-base{stroke:var(--warm)}
  .netsim table.rt{border-collapse:collapse;font-size:13.5px;width:100%}
  .netsim table.rt td,.netsim table.rt th{border:1px solid var(--line);padding:4px 8px;text-align:left}
  .netsim table.rt tr.hit td{background:var(--hl)}
  .netsim .hdr{display:inline-block;font-family:var(--mono);font-size:12.5px;border:1px solid var(--line);border-radius:6px;padding:1px 6px;margin:2px;background:var(--surface2)}
  `;
  document.head.appendChild(s);
}

/**
 * 街の地図を描く。
 * nodes: { id: {x,y,kind:'house'|'router'|'server'|'dns'|'pc', label, sub} }
 * links: [[a,b], ...]  （道路）
 * 戻り値: { g: {roads, nodes, actors, top}, roads: Map("a-b" → {g, base}), nodeEls, P(id) }
 */
export function drawTown(svg, nodes, links, o = {}) {
  const gBlocks = el("g", {}, svg), gRoads = el("g", {}, svg), gOver = el("g", {}, svg), gNodes = el("g", {}, svg), gAct = el("g", {}, svg), gTop = el("g", {}, svg);
  // 背景の街区（ただの地面。意味はない）
  (o.blocks || []).forEach(b => el("rect", { x: b[0], y: b[1], width: b[2], height: b[3], rx: 10, fill: "var(--surface2)", opacity: .55 }, gBlocks));
  const roads = new Map();
  links.forEach(([a, b]) => {
    const A = nodes[a], B = nodes[b];
    const g = el("g", { class: "road", "data-link": a + "-" + b }, gRoads);
    el("line", { x1: A.x, y1: A.y, x2: B.x, y2: B.y, stroke: "transparent", "stroke-width": 30 }, g); // タップしやすい当たり判定
    const base = el("line", { class: "road-base", x1: A.x, y1: A.y, x2: B.x, y2: B.y, stroke: "var(--line)", "stroke-width": 16, "stroke-linecap": "round" }, g);
    const mid = el("line", { x1: A.x, y1: A.y, x2: B.x, y2: B.y, stroke: "var(--surface)", "stroke-width": 1.5, "stroke-dasharray": "6 7" }, g);
    const x = el("text", { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 + 6, "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "var(--ng)", style: "display:none" }, g); x.textContent = "✕";
    roads.set(a + "-" + b, { g, base, mid, x, a, b }); roads.set(b + "-" + a, roads.get(a + "-" + b));
  });
  const nodeEls = {};
  for (const id in nodes) {
    const n = nodes[id]; const g = el("g", { transform: `translate(${n.x} ${n.y})`, "data-node": id }, gNodes);
    if (n.kind === "router") {
      el("circle", { r: 24, fill: "var(--surface)", stroke: "var(--line)", "stroke-width": 3 }, g);
      const c = char("router", { size: 40, title: "ルーター " + (n.label || id) }); c.setAttribute("x", -20); c.setAttribute("y", -26); g.appendChild(c);
      label(g, n.label || id, 0, 40, 17, 700);
    } else if (n.kind === "house" || n.kind === "pc") {
      el("path", { d: "M-24 -2 L0 -24 L24 -2 Z", fill: "var(--warm)", opacity: .85 }, g);
      el("rect", { x: -19, y: -3, width: 38, height: 26, rx: 3, fill: "var(--surface)", stroke: "var(--ink2)", "stroke-width": 1.5 }, g);
      el("rect", { x: -12, y: 2, width: 24, height: 14, rx: 2, fill: "var(--info-soft)", stroke: "var(--info)", "stroke-width": 1.2 }, g); // 画面（PC）
      label(g, n.label || id, 0, 42, 17, 700);
    } else { // server / dns: ビル＋キャラ
      el("rect", { x: -30, y: -30, width: 60, height: 56, rx: 6, fill: "var(--surface)", stroke: "var(--ink2)", "stroke-width": 1.5 }, g);
      const c = char(n.kind === "dns" ? "dns" : "server", { size: 42 }); c.setAttribute("x", -21); c.setAttribute("y", -30); g.appendChild(c);
      label(g, n.label || id, 0, 45, 17, 700);
    }
    if (n.sub) label(g, n.sub, 0, (n.kind === "router" ? 57 : 61), 14, 400, "var(--ink2)", "mono");
    nodeEls[id] = g;
  }
  return { gRoads, gOver, gNodes, gAct, gTop, roads, nodeEls, P: id => nodes[id] };
}
export function label(parent, text, x, y, size = 13, weight = 400, fill = "var(--ink)", font) {
  const t = el("text", { x, y, "text-anchor": "middle", "font-size": size, "font-weight": weight, fill, "font-family": font === "mono" ? "var(--mono)" : null, "paint-order": "stroke", stroke: "var(--surface)", "stroke-width": 3, "stroke-linejoin": "round" }, parent);
  t.textContent = text; return t;
}

/** 運ばれる物（キャラ＋番号バッジ＋小さな札）を中心(0,0)基準の g で返す */
export function actor(parent, kind, o = {}) {
  const g = el("g", { class: "actor" }, parent);
  const s = o.size || 34;
  const c = char(kind, { size: s, mood: o.mood, title: o.title }); c.setAttribute("x", -s / 2); c.setAttribute("y", -s * 0.85); g.appendChild(c);
  if (o.badge != null) {
    const b = el("g", { transform: `translate(${-s * 0.42} ${-s * 0.7})` }, g);
    const bw = Math.max(20, String(o.badge).length * 8.5 + 8);
    el("rect", { x: -bw / 2, y: -10, width: bw, height: 20, rx: 10, fill: o.badgeFill || "var(--ink)" }, b);
    const t = el("text", { y: 4.5, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: "var(--surface)", "font-family": "var(--mono)" }, b); t.textContent = o.badge;
    g._badge = t;
  }
  if (o.tag) { const t = label(g, o.tag, 0, s * 0.36, 13, 700, o.tagFill || "var(--ink)", "mono"); g._tag = t; }
  g.style.display = "none";
  return g;
}
export function place(g, x, y, show = true) { g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); g.style.display = show ? "" : "none"; }

/**
 * 経路を時刻つきの通過点にする。
 * path: ノードidの配列, t0: 出発時刻, opt: { speed: 1時間単位あたりの距離(px), proc: ルーターでの処理時間, wait: id → 追加待ち時間, offset: id → [dx,dy] 待つ位置のずれ }
 * 戻り値: [{t,x,y}]（同じ地点に留まる区間も点として入る）
 */
export function schedule(nodes, path, t0, opt = {}) {
  const speed = opt.speed || 160, proc = opt.proc ?? 0.12;
  const pts = []; let t = t0;
  path.forEach((id, i) => {
    const n = nodes[id];
    if (i > 0) { const p = nodes[path[i - 1]]; t += Math.hypot(n.x - p.x, n.y - p.y) / speed; }
    const off = (opt.offset && opt.offset(id)) || [0, 0];
    pts.push({ t, x: n.x + off[0], y: n.y + off[1], id });
    if (i > 0 && i < path.length - 1) {
      const w = proc + ((opt.wait && opt.wait(id, t)) || 0);
      if (w > 0) { t += w; pts.push({ t, x: n.x + off[0], y: n.y + off[1], id }); }
    }
  });
  return pts;
}
/** 通過点列 pts の時刻 t における位置 */
export function posAt(pts, t) {
  if (!pts.length) return null;
  if (t <= pts[0].t) return { x: pts[0].x, y: pts[0].y, k: 0 };
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i].t) { const a = pts[i - 1], b = pts[i], d = b.t - a.t || 1, p = (t - a.t) / d; return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, k: i }; }
  }
  const z = pts[pts.length - 1]; return { x: z.x, y: z.y, k: pts.length };
}

/**
 * 時刻で状態が決まるアニメを stage のステップ列にする。
 * marks: [{label, t}]（t は昇順）。draw(t) は冪等（その時刻の状態を描くだけ）。
 * 1時間単位 = unitMs ミリ秒で再生。
 */
export function timeSteps(stage, marks, draw, unitMs = 650) {
  let prev = 0;
  return marks.map(m => {
    const t0 = prev, t1 = m.t; prev = m.t;
    return {
      label: m.label,
      run: async () => { if (m.before) m.before(); await tween(Math.max(250, (t1 - t0) * unitMs), p => draw(t0 + (t1 - t0) * p), stage); draw(t1); },
      snap: () => { if (m.before) m.before(); draw(t1); },
    };
  });
}

export function waitDone(stage) { return new Promise(res => { const t = setInterval(() => { if (stage.steps.length && stage.i >= stage.steps.length && !stage.playing) { clearInterval(t); res(); } }, 300); }); }

/** 区切りボタン群（seg）: opts [[value,label]], onChange(value) */
export function seg(host, opts, cur, onChange, aria) {
  const d = document.createElement("div"); d.className = "seg"; d.setAttribute("role", "group"); if (aria) d.setAttribute("aria-label", aria);
  opts.forEach(([v, t]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.dataset.v = v; b.setAttribute("aria-pressed", String(v === cur)); d.appendChild(b); });
  d.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; [...d.children].forEach(x => x.setAttribute("aria-pressed", String(x === b))); onChange(b.dataset.v); });
  host.appendChild(d); return d;
}
