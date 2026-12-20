// 知識ネットワーク：#/kmap/<中単元>[/<強調する知識id>]  #/kmap/*（全体）
// 前提→発展の矢印で結んだ図。依存の深さで左から右へ列に並べる（決まった配置）。色＝習熟度。ドラッグで移動、ホイール/ボタンで拡大。
import { stats } from "../core/mastery.js";
import { KN, esc, title, kind, unitOf, mcls, MLEGEND, LEVEL } from "../ui/kn.js";

const NW = 156, NH = 36, CW = 210, RH = 50;
const short = (s, n = 11) => { s = String(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; };

/** 依存の深さで列を決め、重心法で列内の順を整える（決定的） */
export function layout(ids, edges) {
  const set = new Set(ids), E = edges.filter(e => set.has(e.from) && set.has(e.to));
  const inc = new Map(ids.map(i => [i, []])), out = new Map(ids.map(i => [i, []]));
  E.forEach(e => { inc.get(e.to).push(e.from); out.get(e.from).push(e.to); });
  const indeg = new Map(ids.map(i => [i, inc.get(i).length])), depth = new Map();
  const q = ids.filter(i => !indeg.get(i)); q.forEach(i => depth.set(i, 0));
  for (let h = 0; h < q.length; h++) { const v = q[h]; out.get(v).forEach(w => { depth.set(w, Math.max(depth.get(w) || 0, depth.get(v) + 1)); indeg.set(w, indeg.get(w) - 1); if (!indeg.get(w)) q.push(w); }); }
  // 循環に入ったものは、決まっている前提の最大＋1
  ids.forEach(i => { if (!depth.has(i)) depth.set(i, 0); });
  ids.forEach(i => { if (q.includes(i)) return; const d = Math.max(0, ...inc.get(i).filter(p => q.includes(p)).map(p => depth.get(p) + 1)); depth.set(i, d); });
  const cols = []; ids.forEach(i => { const d = depth.get(i); (cols[d] = cols[d] || []).push(i); });
  for (let c = 0; c < cols.length; c++) if (!cols[c]) cols[c] = [];
  const pos = new Map(); cols.forEach(col => col.forEach((i, k) => pos.set(i, k)));
  for (let pass = 0; pass < 4; pass++) {
    const fwd = pass % 2 === 0;
    const range = fwd ? cols.map((_, c) => c).slice(1) : cols.map((_, c) => c).reverse().slice(1);
    range.forEach(c => {
      const nb = i => (fwd ? inc : out).get(i).filter(j => pos.has(j) && depth.get(j) !== c);
      const bc = i => { const l = nb(i); return l.length ? l.reduce((s, j) => s + pos.get(j), 0) / l.length : pos.get(i); };
      const sc = new Map(cols[c].map(i => [i, bc(i)]));
      cols[c].sort((a, b) => sc.get(a) - sc.get(b) || (a < b ? -1 : 1));
      cols[c].forEach((i, k) => pos.set(i, k));
    });
  }
  const maxRows = Math.max(1, ...cols.map(c => c.length));
  const xy = new Map();
  cols.forEach((col, c) => { const off = (maxRows - col.length) / 2; col.forEach((i, k) => xy.set(i, { x: c * CW, y: (k + off) * RH })); });
  return { xy, E, W: Math.max(1, cols.length) * CW - (CW - NW), H: maxRows * RH - (RH - NH), cols: cols.length };
}

export default {
  title: "知識ネットワーク",
  async render(el, arg) {
    const K = await KN();
    if (!K.NODES.length) {
      el.innerHTML = `<div class="eyebrow">KNOWLEDGE MAP</div><h1>知識ネットワーク</h1><div class="callout warm">知識データを準備中です。準備ができると、知識どうしの前提関係が図で見られます。</div>`;
      return;
    }
    const parts = (arg || "").split("/");
    const mids = K.tree.flatMap(M => M.middles.map(m => ({ key: m.middle, major: M.major, n: m.nodes.length })));
    let unit = parts[0] || sessionStorage.getItem("kmap-unit") || mids[0].key;
    if (unit !== "*" && !mids.some(m => m.key === unit)) unit = mids[0].key;
    const focus = parts[1] || "";
    sessionStorage.setItem("kmap-unit", unit);
    const inUnit = unit === "*" ? K.NODES : K.NODES.filter(n => unitOf(n).middle === unit);
    const own = new Set(inUnit.map(n => n.id));
    // 単元外の前提・発展（1段だけ）を薄く表示
    const ghost = new Set();
    if (unit !== "*") K.edges.forEach(e => { if (own.has(e.to) && !own.has(e.from)) ghost.add(e.from); if (own.has(e.from) && !own.has(e.to)) ghost.add(e.to); });
    const ghostList = [...ghost].slice(0, 40);
    const ids = inUnit.map(n => n.id).concat(ghostList);
    const L = layout(ids, K.edges);
    const M = new Map(ids.map(i => [i, stats(i)]));
    const pad = 30;
    const edgeSVG = L.E.map(e => { const a = L.xy.get(e.from), b = L.xy.get(e.to); const x1 = a.x + NW, y1 = a.y + NH / 2, x2 = b.x, y2 = b.y + NH / 2, mx = (x1 + x2) / 2;
      return `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 4},${y2}" data-f="${esc(e.from)}" data-t="${esc(e.to)}" class="${ghost.has(e.from) || ghost.has(e.to) ? "gh" : ""}" marker-end="url(#ar)"/>`; }).join("");
    const nodeSVG = ids.map(i => { const n = K.byId.get(i), p = L.xy.get(i), m = M.get(i), g = ghost.has(i);
      return `<g class="kn m-${mcls(m)} ${g ? "gh" : ""} ${i === focus ? "focus" : ""}" data-id="${esc(i)}" transform="translate(${p.x},${p.y})" tabindex="0" role="link" aria-label="${esc(title(n))}">
        <rect width="${NW}" height="${NH}" rx="${kind(n) === "k" ? 8 : 18}"/><text x="${NW / 2}" y="${NH / 2 + 5}" text-anchor="middle">${esc(short(title(n)))}</text><title>${esc(title(n))}（${LEVEL[kind(n)] || ""}${g ? "・" + esc(unitOf(n).middle) : ""}）</title></g>`; }).join("");
    el.innerHTML = `<div class="eyebrow">KNOWLEDGE MAP</div><h1>知識ネットワーク</h1>
      <p class="lead">左が土台（前提）、右へ行くほどそれを使う知識です。色は習熟度。点線の知識は別の単元のつながり。</p>
      <div class="row"><select id="unit" aria-label="単元"><option value="*" ${unit === "*" ? "selected" : ""}>全体（${K.NODES.length}件・重い）</option>${mids.map(m => `<option value="${esc(m.key)}" ${m.key === unit ? "selected" : ""}>${esc(m.major)} / ${esc(m.key)}（${m.n}）</option>`).join("")}</select>
        <span class="grow"></span><div class="seg"><button id="zo" aria-label="縮小">－</button><button id="fit">全体</button><button id="zi" aria-label="拡大">＋</button></div></div>
      <div class="kmap-legend">${MLEGEND.map(([c, t]) => `<span><i class="m-${c}"></i>${t}</span>`).join("")}<span><i class="sq"></i>個別知識</span><span><i class="rd"></i>技能・能力</span></div>
      <div class="kmapbox" id="box"><svg id="svg" role="img" aria-label="知識の前提関係の図"><defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="arh"/></marker></defs>
        <g id="edges">${edgeSVG}</g><g id="nodes">${nodeSVG}</g></svg></div>
      <p class="muted" style="font-size:12.5px">${inUnit.length}件の知識・前提の矢印 ${L.E.length}本。ドラッグで移動、ホイールかボタンで拡大・縮小、知識を押すとその知識のページへ。</p>`;
    el.querySelector("#unit").onchange = e => { location.hash = "#/kmap/" + encodeURIComponent(e.target.value); };
    const svg = el.querySelector("#svg"), box = el.querySelector("#box");
    const full = { x: -pad, y: -pad, w: L.W + pad * 2, h: L.H + pad * 2 };
    let vb = { ...full };
    const apply = () => svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const fit = (whole) => {
      const r = box.getBoundingClientRect(), ar = r.width / Math.max(1, r.height);
      vb = { ...full };
      if (whole === true) { if (vb.w / vb.h > ar) vb.h = vb.w / ar; else vb.w = vb.h * ar; vb.x = full.x - (vb.w - full.w) / 2; vb.y = full.y - (vb.h - full.h) / 2; apply(); return; }
      // 全体が入る倍率。ただし文字が読める倍率（0.8倍）より小さくはしない（はみ出た分はドラッグで見る）
      const k = Math.max(0.7, Math.min(1.2, r.width / full.w, r.height / full.h));
      vb.w = r.width / k; vb.h = r.height / k;
      vb.x = vb.w > full.w ? full.x - (vb.w - full.w) / 2 : full.x;
      vb.y = full.y + (full.h - vb.h) / 2;
      apply();
    };
    const zoom = (f, cx, cy) => {
      const nw = Math.max(150, Math.min(full.w * 3 + 2000, vb.w * f)), nh = nw * vb.h / vb.w;
      cx = cx ?? vb.x + vb.w / 2; cy = cy ?? vb.y + vb.h / 2;
      vb = { x: cx - (cx - vb.x) * nw / vb.w, y: cy - (cy - vb.y) * nh / vb.h, w: nw, h: nh }; apply();
    };
    fit();
    if (focus && L.xy.has(focus)) { const p = L.xy.get(focus); vb.x = p.x + NW / 2 - vb.w / 2; vb.y = p.y - vb.h / 2; apply(); }
    el.querySelector("#zi").onclick = () => zoom(0.75); el.querySelector("#zo").onclick = () => zoom(1.33); el.querySelector("#fit").onclick = () => fit(true);
    const toSvg = (cx, cy) => { const r = svg.getBoundingClientRect(); return { x: vb.x + (cx - r.left) / r.width * vb.w, y: vb.y + (cy - r.top) / r.height * vb.h }; };
    svg.addEventListener("wheel", e => { e.preventDefault(); const p = toSvg(e.clientX, e.clientY); zoom(e.deltaY > 0 ? 1.15 : 0.87, p.x, p.y); }, { passive: false });
    let drag = null;
    svg.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, vb: { ...vb }, moved: false, id: e.pointerId }; });
    svg.addEventListener("pointermove", e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; try { svg.setPointerCapture(drag.id); } catch {} }
      if (!drag.moved) return;
      const r = svg.getBoundingClientRect(); vb.x = drag.vb.x - dx / r.width * vb.w; vb.y = drag.vb.y - dy / r.height * vb.h; apply();
    });
    const up = e => {
      if (drag && !drag.moved) { const g = e.target.closest && e.target.closest("g.kn"); if (g) location.hash = "#/units/" + encodeURIComponent(g.dataset.id); }
      drag = null;
    };
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", () => { drag = null; });
    svg.addEventListener("keydown", e => { const g = e.target.closest("g.kn"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = "#/units/" + encodeURIComponent(g.dataset.id); } });
    // つながりの強調
    const edges = [...svg.querySelectorAll("#edges path")];
    const hl = id => edges.forEach(p => p.classList.toggle("hl", !!id && (p.dataset.f === id || p.dataset.t === id)));
    svg.addEventListener("pointerover", e => { const g = e.target.closest("g.kn"); hl(g ? g.dataset.id : null); });
    svg.addEventListener("focusin", e => { const g = e.target.closest("g.kn"); hl(g ? g.dataset.id : null); });
    if (focus) hl(focus);
  },
};
